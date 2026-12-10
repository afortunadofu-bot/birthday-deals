#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 analysis.db 整理成 Power BI 與 Tableau 共用的三張表（星狀結構）。

    python bi/export_bi.py

  data/offers.csv        一筆優惠一列：品牌、類別、入會方式、提前天數、面額、來源等級，
                         加上需求面（回報數、成功率、收藏數）
  data/offer_county.csv  優惠 × 縣市（全台連鎖展開成 22 縣市；via 標出是哪一種）
  data/counties.csv      縣市與區域（北中南東離島）

都是彙總後的公開資料，沒有任何個人層級的紀錄。
"""

import csv
import sqlite3
from pathlib import Path

HERE = Path(__file__).resolve().parent
DB = HERE.parent / "analysis.db"
OUT = HERE / "data"

COST = {"free": "免費", "spend": "要先消費", "tier": "要達會員等級"}
MEMB = {"app": "App 會員", "brand": "品牌會員", "card": "會員卡", "line": "LINE 好友",
        "none": "不用入會", "ocard": "OCard", "tier": "會員等級"}
TIER = {1: "品牌官方", 2: "新聞媒體", 3: "部落格", 4: "社群貼文", 5: "其他"}
TYPE = {"bogo": "買一送一", "discount": "折扣", "free_min": "免費（有低消）",
        "free_no_min": "免費（無低消）", "unknown": "未知"}
VALID = {"fixed": "限期檔期", "rolling": "每年都有"}


def main():
    OUT.mkdir(exist_ok=True)
    con = sqlite3.connect(DB)
    rows = con.execute("""
        select o.id, o.brand, o.category, o.membership_type, o.membership_cost,
               o.advance_days, o.free_tier, o.value_twd, o.is_nationwide,
               o.best_source_tier, o.validity_type,
               coalesce(d.report_count, 0), d.success_rate,
               coalesce(d.wish_count, 0), coalesce(d.comment_count, 0)
          from offers o left join offer_demand d on d.offer_id = o.id
         order by o.id""").fetchall()
    head = ["offer_id", "品牌", "類別", "入會方式", "入會費用", "需提前天數", "當天可辦",
            "優惠型態", "面額", "全台連鎖", "來源等級", "期限類型",
            "回報次數", "成功率", "收藏次數", "留言數"]
    with open(OUT / "offers.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(head)
        for (oid, brand, cat, mt, mc, adv, ft, val, nat, tier, vt,
             rep, sr, wish, com) in rows:
            w.writerow([oid, brand, cat, MEMB.get(mt, mt or "未知"), COST.get(mc, mc or "未知"),
                        "" if adv is None else adv,
                        "是" if adv == 0 else ("否" if adv is not None else "未知"),
                        TYPE.get(ft, "未知"), "" if val is None else val, "是" if nat else "否",
                        TIER.get(tier, "沒有來源"), VALID.get(vt, ""),
                        rep, "" if sr is None else round(sr, 1), wish, com])

    with open(OUT / "offer_county.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["offer_id", "縣市", "涵蓋方式"])
        for oid, county, via in con.execute(
                "select offer_id, county, via from v_offer_county order by offer_id, county"):
            w.writerow([oid, county, "全台連鎖" if via == "nationwide" else "有標縣市"])

    with open(OUT / "counties.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.writer(f)
        w.writerow(["縣市", "區域", "排序"])
        for r in con.execute("select name, area, order_no from counties order by order_no"):
            w.writerow(r)
    con.close()
    write_flat()
    for p in sorted(OUT.glob("*.csv")):
        n = sum(1 for _ in open(p, encoding="utf-8-sig")) - 1
        print(f"{p.name}: {n} 列")


def write_flat():
    """給 Tableau 用的單一張表：一列＝一筆優惠 × 一個縣市，數量一律用不重複的 offer_id 算。
    沒標縣市的優惠也留一列，總數才對得上。依 offer_id 反向排序，讓英文編號排在前面，
    Tableau 讀檔時才會把這欄判成文字（只看到數字會判成整數，英文編號就變成空值）。"""
    rd = lambda n: list(csv.DictReader(open(OUT / n, encoding="utf-8-sig")))
    offers = {r["offer_id"]: r for r in rd("offers.csv")}
    region = {r["縣市"]: r["區域"] for r in rd("counties.csv")}
    rows, seen = [], set()
    for r in rd("offer_county.csv"):
        o = offers.get(r["offer_id"])
        if o:
            seen.add(r["offer_id"])
            rows.append({**o, "縣市": r["縣市"], "區域": region.get(r["縣市"], ""), "涵蓋方式": r["涵蓋方式"]})
    for oid, o in offers.items():
        if oid not in seen:
            rows.append({**o, "縣市": "（未標縣市）", "區域": "（未標縣市）", "涵蓋方式": "未標"})
    rows.sort(key=lambda x: x["offer_id"], reverse=True)
    cols = list(next(iter(offers.values()))) + ["縣市", "區域", "涵蓋方式"]
    with open(OUT / "offers_flat.csv", "w", encoding="utf-8-sig", newline="") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)


if __name__ == "__main__":
    main()
