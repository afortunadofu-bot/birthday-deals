#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把作品集要展示的部分同步到公開的 birthday-deals repo（2026-12-21 起）。

為什麼有這支：celine 要護城河——網站程式（template.html、Worker、SQL）不能再公開。
原本的 repo 改名 birthday-deals-app、轉私人，完整歷史都在那裡；
公開的 birthday-deals 改成「作品集展示用」，只放：

    analysis/  docs/（舊作品集網址的轉址頁，GitHub Pages）  ml/  geo/  redact/

這樣作品集裡所有 github.com/afortunadofu-bot/birthday-deals/... 的連結、
afortunadofu-bot.github.io/birthday-deals/ 的舊網址都還打得開。

規則：
  - 只拿私人 repo **已經 commit 的內容**（git archive HEAD），別的工作做到一半的不會被帶出去。
  - 列出全部品牌的資料檔（FULL_DATA）只放前 30 筆範例——整份品牌名單就是護城河。
  - 公開 repo 是這支專用的：整個資料夾照這裡的結果覆蓋（.git 除外），然後 commit、push。
  - 公開 repo 沒有歷史可以回頭翻：每次同步就是一個新的 commit，只看得到這幾個資料夾。

    python sync_showcase.py           # 同步 + push
    python sync_showcase.py --dry     # 只產出到本機資料夾，不 commit
"""

import argparse
import csv
import io
import shutil
import subprocess
import sys
import tarfile
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent                                   # .../birthday deals/claude（私人 repo）
SHOWCASE = REPO.parent.parent / "birthday-deals-showcase"   # .../9私/birthday-deals-showcase
REMOTE = "https://github.com/afortunadofu-bot/birthday-deals.git"
PATHS = ["analysis", "docs", "ml", "geo", "redact"]
SAMPLE_N = 30
# 這幾個檔列出全部品牌（品牌、優惠型態、面額、入會方式、縣市…），公開版只放範例
FULL_DATA = [
    "analysis/bi/data/offers.csv",
    "analysis/bi/data/offers_flat.csv",
    "analysis/bi/data/offer_county.csv",
    "analysis/data/store_counts.csv",
]
CO_AUTHOR = "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"

README = """# 壽星日 Birthday Deals：分析與作品集

這個 repo 放的是 [壽星日](https://birthdaydeals.celine-fu-work.workers.dev)（台灣生日優惠整理站）
的**分析、機器學習、地圖分群**程式，給作品集引用：

| 資料夾 | 內容 |
| --- | --- |
| `analysis/` | SQL 分析、BI 儀表板（Power BI／Tableau）、作品集頁面的產生器 |
| `ml/` | 投稿欄位自動預填（文字分類），見 `ml/MODEL_CARD.md` |
| `geo/` | 從分店座標自動找出商圈 |
| `redact/` | 外部文件去識別化工具 |
| `docs/` | 舊作品集網址的轉址頁（作品集已搬到 https://afortunadofu-bot.github.io/celine.fu/work/） |

**網站本身的程式碼不公開。** `analysis/bi/data/` 等資料檔只放 30 筆範例，
完整的優惠資料屬於壽星日（見網站的[服務條款](https://birthdaydeals.celine-fu-work.workers.dev/terms.html)）。

作品集：https://afortunadofu-bot.github.io/celine.fu/work/
"""


def run(cmd, cwd, check=True):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, encoding="utf-8")
    if check and r.returncode:
        sys.exit(f"失敗：{' '.join(cmd)}\n{r.stdout}\n{r.stderr}")
    return r


def sample_csv(data: bytes, keep_ids=None):
    """表頭＋前 SAMPLE_N 筆。keep_ids 有給就只留那些 offer_id 的列（讓幾個檔對得起來）。"""
    text = data.decode("utf-8-sig")
    rows = list(csv.reader(io.StringIO(text)))
    head, body = rows[0], rows[1:]
    if keep_ids is not None and "offer_id" in head:
        i = head.index("offer_id")
        picked = [r for r in body if r and r[i] in keep_ids]
        body = picked if picked else body[:SAMPLE_N]   # 編號體系不同（例如用代號）就直接取前幾筆
    else:
        body = body[:SAMPLE_N]
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\n")
    w.writerow(head)
    w.writerows(body)
    return ("\ufeff" + out.getvalue()).encode("utf-8"), body, head


def build(dest: Path):
    """把私人 repo HEAD 的 PATHS 展開到 dest（dest 原本的東西除了 .git 全部清掉）。"""
    dest.mkdir(parents=True, exist_ok=True)
    for p in dest.iterdir():
        if p.name == ".git":
            continue
        shutil.rmtree(p) if p.is_dir() else p.unlink()

    tar = subprocess.run(["git", "archive", "--format=tar", "HEAD"] + PATHS,
                         cwd=REPO, capture_output=True, check=True).stdout
    full = {}
    with tarfile.open(fileobj=io.BytesIO(tar)) as tf:
        for m in tf.getmembers():
            if not m.isfile():
                continue
            data = tf.extractfile(m).read()
            if m.name in FULL_DATA:
                full[m.name] = data
                continue
            out = dest / m.name
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(data)

    # 範例：先從 offers.csv 挑 30 筆，其他以 offer_id 為準的檔跟著同一批
    keep = None
    if "analysis/bi/data/offers.csv" in full:
        b, body, head = sample_csv(full.pop("analysis/bi/data/offers.csv"))
        keep = {r[head.index("offer_id")] for r in body}
        (dest / "analysis/bi/data").mkdir(parents=True, exist_ok=True)
        (dest / "analysis/bi/data/offers.csv").write_bytes(b)
    for name, data in full.items():
        b, _, _ = sample_csv(data, keep if name.startswith("analysis/bi/data/") else None)
        (dest / name).parent.mkdir(parents=True, exist_ok=True)
        (dest / name).write_bytes(b)
    if full or keep:
        (dest / "analysis/bi/data/README.md").write_text(
            f"# 範例資料\n\n公開版只放 {SAMPLE_N} 筆優惠的範例，欄位跟完整資料一樣。\n"
            "完整資料屬於壽星日，不公開。\n", encoding="utf-8")

    (dest / "README.md").write_text(README, encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("-m", "--message", default="同步作品集展示內容")
    args = ap.parse_args()

    build(SHOWCASE)
    print(f"展示版產出到 {SHOWCASE}")
    if args.dry:
        return

    if not (SHOWCASE / ".git").exists():
        run(["git", "init", "-q", "-b", "main"], SHOWCASE)
        run(["git", "remote", "add", "origin", REMOTE], SHOWCASE)
    run(["git", "add", "-A"], SHOWCASE)
    if not run(["git", "status", "--porcelain"], SHOWCASE).stdout.strip():
        print("展示版沒有異動，不用推。")
        return False
    run(["git", "commit", "-q", "-m", args.message, "-m", CO_AUTHOR], SHOWCASE)
    run(["git", "push", "-q", "-u", "origin", "main"], SHOWCASE)
    print("展示版已推上 " + REMOTE.replace(".git", ""))
    return True


if __name__ == "__main__":
    main()
