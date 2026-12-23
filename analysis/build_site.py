#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""產生整個作品集站到 ../docs/（GitHub Pages 的來源）。

    python build_db.py && python build_site.py

頁面：
    index.html           首頁：定位、三個案例、怎麼做分析
    birthday-deals.html  壽星日：有真實資料的旗艦案例
    bandary.html         Bandary 聽團曆
    relatestats.html     RelateStats
    sql-report.html      九題 SQL 報告（由 report.py 產生，這裡順便叫它跑）

寫這支程式的規矩：**頁面上每一個數字都要有出處。**
算得出來的就從 analysis.db 查；只有我手上沒有、要等資料的，
用 th.pending() 寫出它的資料來源，不要先填一個看起來合理的數字。
"""

import os
import sqlite3
import subprocess
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import charts as ch
import theme as th
import diagrams as dg

HERE = Path(__file__).resolve().parent
# 作品集的產出位置＝個人網頁 repo 的 work/。
# 個人網頁是門面，作品集從它的漢堡選單點進去，所以兩個放同一個站、同一個 repo。
# 這支程式還是留在壽星日這邊，因為它要讀 analysis.db、../ml、../geo。
# 要換地方輸出就設環境變數 PORTFOLIO_OUT。
SITE_REPO = Path(os.environ.get("PORTFOLIO_OUT")
                 or HERE.parent.parent.parent / "celine.fu")
DOCS = SITE_REPO / "work"
# 舊網址（壽星日 repo 的 Pages）留轉址頁，之前發出去的連結才不會壞
OLD_DOCS = HERE.parent / "docs"
DB = HERE / "analysis.db"
TPE = timezone(timedelta(hours=8))
TODAY = datetime.now(TPE)
STAMP = f"{TODAY:%Y-%m-%d}"

SITE_URL = "https://birthdaydeals.celine-fu-work.workers.dev/"


def q(con, sql):
    cur = con.execute(sql)
    cols = [d[0] for d in cur.description]
    return [dict(zip(cols, r)) for r in cur.fetchall()]


def one(con, sql):
    return con.execute(sql).fetchone()[0]


# ───────────────────────── 首頁 ─────────────────────────

def home(f):
    # 第一次點進來的人要先知道：這是誰的、在分析什麼、怎麼讀
    intro = th.card("這裡是什麼", f"""
  <p class="lede">我下班做了三個產品：生日優惠網站「壽星日」、聽團記錄 App「Bandary」、
    不連網的社交分析 App「RelateStats」。這裡用它們的真實資料做分析，另外兩份用的是工作上的工程案。
    Excel、Power BI、Tableau 三個營運儀表板是同一間假設的公司，資料是模擬的。</p>
  <p>每一份都從一個實際的問題開始，照同一個順序寫：<b>想知道什麼 → 資料從哪來 →
    怎麼算 → 算出什麼 → 因此改了什麼</b>。SQL 和程式都附上，沒做起來的部分也寫了。</p>
  <p class="note">只想看結論，每張卡片下面那三行就是。想看我做過的事和結果，
    到<a href="../">個人網頁</a>。</p>
""")

    cases = "".join([
        th.case_card(
            "birthday-deals.html", "壽星日 Birthday Deals",
            "想知道：581 筆生日優惠裡，哪些真的拿得到、大家最想要哪一類、網站跑不跑得起來？",
            [f'供給面：{f["n_offers"]} 筆優惠的價值、門檻、縣市覆蓋，九支 SQL 問完',
             "資料治理：只有 12% 有品牌官方來源，推導出自動下架的需求",
             "成本分析：資料庫流量超額，拆解成因之後一天少 25% 的量"],
            "有真實資料"),
        th.case_card(
            "sql-report.html", "SQL 十一題：壽星日資料",
            "想知道：同一份優惠資料，用 SQL 一題一題問，能問出什麼？",
            ["每一題附完整查詢：CTE、window function，中位數與相關係數自己寫",
             "哪一類最大方、多少優惠其實當天辦來不及、住不同縣市差多少",
             "資料本身有多可信：只有 12% 有品牌官方來源"],
            "SQL"),
        th.case_card(
            "ops-dashboard.html", "Excel 營運儀表板",
            "想知道：營收明明達標，為什麼賺的錢變少？",
            ["營收達成 103%，營業利益只有目標的 78%",
             "一路拆到原因：低毛利的賣多、研發缺人改用外包、兩個客戶拖款",
             "換月份、換資料都會重算，Excel 檔可以下載（假設公司、模擬資料）"],
            "儀表板"),
        th.case_card(
            "bi-dashboards.html", "Power BI 與 Tableau 儀表板",
            "想知道：毛利率從哪個月、哪個產品開始掉？誰欠錢、欠多久？",
            ["Power BI：毛利率從 3 月的 42.2% 掉到 11 月的 35.3%，問題在硬體和專案導入",
             "Tableau：逾期的 2,237 萬裡，84% 是兩個客戶欠的",
             "跟 Excel 那份是同一間公司，數字對得起來（假設公司、模擬資料）"],
            "儀表板"),
        th.case_card(
            "bandary.html", "Bandary 聽團曆",
            "想知道：一個不定期才會打開的聽團記錄 App，該看哪些數字才知道它有沒有用？",
            ["已上架 Google Play，版本 1.117.2",
             "要衡量的是記錄行為會不會持續，下載數沒有意義",
             "指標框架先定好，來源指到 Play Console 與 Firebase 事件"],
            "指標框架"),
        th.case_card(
            "relatestats.html", "RelateStats",
            "想知道：一個刻意不連網、收不到任何使用資料的 App，怎麼判斷做得好不好？",
            ["刻意不要 INTERNET 權限，所以產品端一筆遙測都收不到",
             "拿不到行為資料的產品，怎麼知道做得好不好",
             "只能靠 Play Console、評論與許願板"],
            "沒有遙測的案例"),
    ])
    work = th.case_card(
        "billing-forecast.html", "機電工程請款預估與現金流",
        "想知道：一件 4,242 萬的機電工程案，帳上的錢到底是賺的，還是先墊出去的？",
        ["手上 528 萬看起來是賺的，扣掉預收訂金與兩邊卡住的保留款，實質是 −51 萬",
         "每收 100 元的估驗要付出去 86 元。施工期墊的錢，其實是在還簽約時收的訂金",
         "順便抓出四個待確認：240 萬間接工程費沒進任何一期、保留款被雙扣 59,728 等"],
        "本業・真實專案（已去識別化）") + th.case_card(
        "staffing-model.html", "工務所人力編制試算",
        "想知道：一個工務所到底要配幾個人？把職務拆成工時再回推。",
        ["編制在業界多半靠經驗喊，喊少了做不完、喊多了成本吃掉利潤",
         "一人月以 150 小時計（名目 176 扣掉交通、等待、會議與請假）",
         "現場人力的尖峰在結構期、行政文件的尖峰在裝修期。兩條曲線不同步"],
        "本業・自己做的試算模型")

    projects = "".join([
        th.case_card(
            "ml-autofill.html", "投稿欄位自動預填",
            "想知道：使用者投稿一段文字，能不能讓模型先把三個欄位填好，審稿的人只要確認？",
            ["優惠型態：準確率 81.7%，六成的投稿可以自動填、其中 92.4% 正確",
             "入會方式做不起來：優惠文字裡根本沒寫怎麼入會，所以只敢填一成",
             "類別的瓶頸是分類法：把餐飲細類合併，準確率從 57.8% 跳到 69.5%"],
            "機器學習／文字分類"),
        th.case_card(
            "venue-clusters.html", "自動找出商圈",
            "想知道：只有 21,209 家店的座標，能不能自動圈出商圈，而且跟人工圈的對得上？",
            ["對上人工商圈 79.7%，另外補出台中、台南、彰化這些手工沒做到的",
             "對不上的 30 個全是郊區購物中心，那是方法的邊界",
             "BallTree 比暴力法快 21 倍，才掃得完 12 組參數"],
            "非監督學習／空間索引"),
    ])

    body = (intro
            + th.card("自己做的產品", cases)
            + th.card("機器學習與空間分析（用壽星日和好康地圖的資料）", projects)
            + th.card("本業的工程案", work)
            + tools_card("index.html")
            + links_card("index.html"))

    return th.page(
        filename="index.html",
        title="分析筆記",
        lead="三個自己做的產品、兩個本業工程案，用真實資料做的分析，再加一間假設公司的營運儀表板。",
        desc="傅聖嵐的分析筆記：壽星日、Bandary、RelateStats、商圈分群、文字分類、"
             "請款預估的 SQL、模型與圖表。",
        meta=f"內容更新 {STAMP}",
        body=body,
    )


# ────────────────────── 壽星日案例 ──────────────────────

def birthday_deals(con, f):
    county = q(con, """
        select c.name as county,
               (select count(*) from v_offer_county v where v.county = c.name) as n_offers
          from counties c order by n_offers desc, c.order_no""")
    tier = q(con, """
        select case best_source_tier
                 when 1 then '1 品牌官方' when 2 then '2 新聞媒體'
                 when 3 then '3 部落格懶人包' when 4 then '4 社群貼文'
                 else '未標註' end as tier_label,
               count(*) as n
          from offers group by best_source_tier order by coalesce(best_source_tier, 9)""")

    intro = f"""
  <p class="lede">壽星日收台灣各品牌的生日優惠，可以篩選、收藏、記錄自己省下多少。
    2026 年 8 月開站，到現在 200 多個版本。企劃、開發、資料整理、分析都是我一個人。</p>
  <p>這一頁講的是分析的部分：這個產品該看哪些數字、我實際算出了什麼、
    算完之後改了什麼。完整的 SQL 跟圖表在
    <a href="sql-report.html">九題報告</a>那一頁。</p>
"""

    frame = th.metric_table([
        ("供給：優惠數", "approved 狀態的優惠筆數",
         f'{f["n_offers"]} 筆（{f["data_date"]}）'),
        ("供給：縣市覆蓋", "每個縣市拿得到幾筆（含全台連鎖）",
         f'{county[0]["n_offers"]} ↔ {county[-1]["n_offers"]} 筆'),
        ("供給：能當天用的比例", "免費入會且不用提前登錄的占比",
         f'{f["walk_in_pct"]}%'),
        ("品質：官方來源比例", "最佳來源是品牌官方的占比", f'{f["official_pct"]}%'),
        ("品質：複查延遲", "今天減去 last_checked", f'{f["stale"]} 天'),
        ("品質：過期未下架", "validity_type=fixed 且 valid_until 已過",
         f'{f["expired"]} / {f["n_fixed"]} 筆'),
        ("需求：回報使用", "回報「我用過了」的次數（offer_stats）", f["d_reports"]),
        ("需求：兌換成功率", "回報成功 ÷ 全部回報", f["d_success"]),
        ("需求：收藏", "被加進願望清單的次數（wishlist_counts）", f["d_wishes"]),
        ("需求：留言", "每筆優惠底下的留言數", f["d_comments"]),
        ("需求：到站與漏斗", "site_events 的 pageview → 點開 → 外連，以 session 去重",
         th.pending("站內事件表（管理員限定）")),
        ("成本：Egress", "Supabase 每月送出的位元組", "上一個週期超過 5 GB 額度"),
        ("成本：固定成本", "快取過期回源一輪的量 × 一天幾輪 × 幾個機房",
         "約 180 KB／輪"),
    ])

    supply = f"""
  <p>完整的九題在<a href="sql-report.html">報告那一頁</a>，這裡只留跟產品決策有關的三個。</p>
  <h3>住在哪裡，差 {round(county[0]["n_offers"] / county[-1]["n_offers"], 1)} 倍</h3>
  <p>住{th.esc(county[0]["county"])}的壽星有 {county[0]["n_offers"]} 個優惠可選，
     最少的縣市只有 {county[-1]["n_offers"]} 個，而且那些全部是全台連鎖，
     等於這些縣市完全沒有本地品牌的生日優惠可拿。這是供給的缺口，
     要去找店家談，改演算法補不起來。</p>
  {ch.hbar(county, label="county", value="n_offers", row_h=22, bar_h=13, label_w=76,
           title="各縣市可用生日優惠數")}
  <h3>一半的優惠，生日當天才查就來不及</h3>
  <p>{f["walk_in_pct"]}% 的優惠是當天辦會員當天就能領，其餘要提前登錄，
     還有 {f["unknown_advance"]} 筆品牌根本沒寫要多久。對一個「生日當天才會被打開」的產品來說，
     這直接決定了要不要做提前提醒，答案是要。</p>
  <h3>只有 {f["official_pct"]}% 的優惠有品牌官方背書</h3>
  <p>其餘的最佳來源是部落格懶人包或社群貼文。這類資料本來就長這樣，所以產品要承認它：來源分級顯示在卡片上、
     使用者可以回報有沒有用、過期的自己下架。</p>
  {ch.hbar(tier, label="tier_label", value="n", label_w=150,
           title="優惠的最佳來源可信度分佈")}
"""

    cost = """
  <p>2026 年 10 月，Supabase 的免費額度（Egress 5 GB／月）被判超額，整個專案被停權，
    登入、收藏、回報、投稿全部不能用。這一段是把它當成一個分析題來處理的過程。</p>
  <h3>先分清楚是事故還是日常</h3>
  <p>逐日看 log 的量：9/20～9/28 是 70～110 MB／天，9/30 之後跳到 450～540，
     10/04 最高 830 MB。對得上 10/02～10/04 的資料庫事故：
     掃全表的查詢把 API 打到一直回 522。修好的隔天就掉回來了。
     <b>所以超額來自一次事故，日常流量撐得住</b>，這個結論決定了後面要做什麼：
     要防的是下一次事故，流量成長還不用擔心。</p>
  <h3>量每一條路徑到底吐出多少位元組</h3>
  <p>不猜，實際量。優惠清單壓縮後一次 128 KB、<code>/board</code> 合計 33 KB、
     <code>/stats</code> 約 1 KB，一輪回源約 180 KB。快取 30 分鐘一輪，
     一天 48 輪，一個機房一個月約 0.26 GB。Cloudflare 是每個機房各一份快取，
     三四個機房就是一個月 1.1～1.4 GB 的固定成本。<b>這部分跟有幾個使用者完全無關</b>，
     是先要認的帳。</p>
  <h3>照「真的會發生」排，不照「砍得最多」排</h3>
  <p>有一條原本以為很肥的查詢，實際量完壓縮後只有 354 bytes，就放掉不做了。
     實際做了三件事：快取 10 分鐘拉到 30 分鐘（上游請求一天 144 → 48 次，
     每個機房每月 0.6 → 0.2 GB）、優惠清單從 <code>select=*</code> 改成逐欄點名
     （146 → 128 KB，砍掉五個前端根本沒在讀的欄位）、
     還有一批把請求數減半的改動（每天的量 115 → 85 MB，約少 25%）。</p>
  <h3>回頭看有沒有用</h3>
  <p>用量頁從 1.284 GB 掉到 0.896 GB，跟自己算的對得起來。
     但這次仍然被停權，因為被判的是上一個計費週期，事故那三天就在裡面。
     所以同一批分析也產出了一條維運規則：<b>加新的 RPC 或 view 的時候要特別小心</b>，
     走快取的有擋，前端直接打的沒有。</p>
  <p class="note">數字出處：repo 裡的 <code>SUPABASE-流量.md</code>，2026-10-20 實測。</p>
"""

    q10 = q(con, (HERE / "queries" / "10_demand_vs_supply.sql").read_text(encoding="utf-8"))
    short = [r for r in q10 if (r["gap"] or 0) > 0]
    over = [r for r in q10 if (r["gap"] or 0) < 0]
    # 用百分點挑「缺口最大」會偏袒本來就大的類別（餐廳佔四成，差 6pp 其實只差 1.15 倍），
    # 所以標題改用需求／供給的倍數，圖還是畫百分點。
    top_short = max(short, key=lambda r: (r["wish_share"] or 0) / (r["supply_share"] or 1))
    top_over = over[-1]
    drink = next((r for r in q10 if r["category"] == "飲料"), None)
    users = f"""
  <p>收藏、回報、留言這三種行為，每筆優惠的彙總在線上四支公開 view 裡就拿得到
    （<code>offers_public</code>、<code>wishlist_counts</code> 等），不需要管理員權限。
    目前累積 {f["d_wishes"]}收藏、{f["d_reports"]}回報，
    {f["n_reported"]} 筆優惠至少有一個人回報用過。</p>
  <h3>做最多的類別，跟最多人想要的類別不一樣</h3>
  <p>把每個類別的<b>供給占比</b>（優惠數）減掉<b>需求占比</b>（收藏數），
    就看得出選題有沒有押對。正的是想要的人比供給多，負的是做太多。</p>
  {ch.diverging_hbar(q10, label="category", value="gap", unit=" pp", label_w=84,
                     pos_note="供給不足（該補）", neg_note="供給過剩",
                     title="各類別的需求占比減供給占比")}
  <p><b>{th.esc(top_short["category"])}是最明顯的缺口</b>：只佔 {top_short["supply_share"]}%
    的優惠數，卻吃掉 {top_short["wish_share"]}% 的收藏，需求是供給的
    {round((top_short["wish_share"] or 0) / (top_short["supply_share"] or 1), 1)} 倍。飲料是另一種缺口：供給 {drink["supply_share"]}%，
    收藏沒有特別多，<b>回報占比卻有 {drink["report_share"]}%</b>，
    是最常真的被拿去用的類別。反過來 {th.esc(top_over["category"])} 供給
    {top_over["supply_share"]}%、收藏只有 {top_over["wish_share"]}%，
    下一批不用再往那邊找。</p>
  <p>這跟我自己對使用者的判斷對得上（上班族、愛「賺到」的感覺、
    會收專櫃滿額禮跟美妝的買多折），差別是現在有數字撐著。</p>
  <h3>兌換成功率 {f["d_success"]}，維運清單只有四筆</h3>
  <p>回報「我用過了」的時候可以標成功或失敗。整體成功率 {f["d_success"]}，
    回報三次以上、成功率低於 80% 的只有 4 筆，都是資料寫錯或品牌偷改規則，
    排進下一輪複查就好。這個數字比我預期的高，人工整理的品質還算可以。</p>
  <h3>為什麼這裡沒有漏斗與回訪</h3>
  <p>漏斗（到站 → 點開 → 外連 → 回報）跟回訪算得出來，但要用管理員限定的事件表
    <code>site_events</code>，anon key 讀不到，所以不在這份公開報告裡。
    回訪對這個產品特別重要：生日一年一次，要看的是「隔年還會不會回來」，
    次日留存在這裡沒有意義。</p>
  <p class="note">公開的只有彙總。個人層級的事件不離開資料庫，也不進版控。</p>
"""

    decisions = th.timeline([
        ("v129", "快取 10 分鐘 → 30 分鐘",
         "成本分析的直接結果：上游請求一天 144 → 48 次。代價是新優惠最多晚 30 分鐘出現，"
         "對一個「一年用一次」的產品可以接受。"),
        ("v132", "優惠清單從 <code>select=*</code> 改成逐欄點名",
         "量完才發現有五個欄位前端一個都沒讀。146 → 128 KB。"
         "順手加了一條測試：view 以後加欄位沒跟著改，測試就會紅。"),
        ("v133", "標「全台」但其實沒那麼全台的，改成實際有分店的縣市",
         "門市資料跟優惠的 regions 欄位對不起來，是縣市覆蓋那一題算出來的。"
         "影響的是使用者在自己縣市看到的清單準不準。"),
        ("v144", "自動上架：老手的新投稿不用再等審核",
         "投稿審核是人工瓶頸。先看投稿者過去的紀錄，再決定要不要擋。"),
        ("v167", "「我省下多少」收成一個數字，排到「我送出過的」前面",
         "這個產品最重要的是「幫你算省下多少」，版面要讓它第一眼就看得到。"),
        ("v168–v172", "資料庫停掉時，自動掛「系統更新中」、錯誤訊息一律中文",
         "停權期間使用者看到的是英文錯誤。可靠性也是產品的一部分："
         "壞掉的時候要壞得像話。"),
    ])

    todo = """
  <ul class="plain">
    <li><b>這份報告不含漏斗與回訪。</b>「到站 → 點開 → 外連 → 回報」這條路徑
      與隔年的回訪率，要用管理員限定的事件表才算得出來，不在這份公開報告的範圍。</li>
    <li><b>門市資料只蓋到 117 個品牌。</b>Google Places 那份是 2026-09 抓的，
      之後新增的品牌沒有門市數，所以 Q7 的散佈圖只有那批老品牌。</li>
    <li><b>縣市覆蓋沒有按人口標準化。</b>手上沒有可引用的人口資料，所以先不換算。</li>
  </ul>
"""

    body = (th.card("", intro)
            + th.card("這個產品該看哪些數字", frame)
            + th.card("分析一：供給面", supply)
            + th.card("分析二：成本與可靠性", cost)
            + th.card("分析三：使用者行為", users)
            + th.card("決策紀錄（節錄）", decisions)
            + code_card("程式碼：供需落差這一題怎麼查",
                        "analysis/queries/10_demand_vs_supply.sql",
                        "十一題裡跟「下一批該做什麼」最有關的一題：大家收藏的類別，跟我們做最多的類別是不是同一批。兩邊都換成占比再相減，才不會被「餐廳本來就多」蓋過去。其他十題在 SQL 報告。")
            + tools_card("birthday-deals.html")
            + links_card("birthday-deals.html")
            + th.card("這份分析的邊界", todo))

    return th.page(
        filename="birthday-deals.html",
        title="壽星日 Birthday Deals",
        lead="台灣各品牌的生日優惠，可以篩選、收藏、記錄自己省下多少。",
        desc="壽星日的產品分析案例：指標框架、供給面分析、資料治理、成本分析與決策紀錄。",
        meta=f'<a class="live-btn" href="{SITE_URL}">開啟線上產品 ↗</a>　'
             f"2026-08 開站，200 多個版本　·　角色：企劃／開發／分析　·　更新 {STAMP}",
        body=body,
    )


# ─────────────────────── Bandary ───────────────────────

def bandary():
    intro = """
  <p class="lede">Bandary 聽團曆是給台灣聽團仔的演出記錄 App：追蹤看過的場次、
    每日選歌、倒數即將到來的演出，還有免費活動共享、好友日曆、Google 日曆匯入。
    已經在 Google Play 上架，版本 1.117.2。</p>
  <p>跟壽星日一樣是一個人做完：企劃、Android 開發、雲端設定、上架。
    這一頁講的是「這個產品要怎麼知道做得好不好」。</p>
"""
    work = f"""
  {th.stats([
      th.stat("已上架", "1.121.2", "Google Play，2026-05 開始做"),
      th.stat("程式規模", "59,526 行", "197 個 Kotlin 檔（2026-11-25 實測）"),
      th.stat("回饋管道", "App 內建", "表單直接寫進 Firestore，含 1–5 星滿意度"),
      th.stat("後台", "自己做的", "使用者數、活躍度、Pro 轉換、內容統計"),
  ])}
  <h3>回饋是自己收的，沒有等 Play 評論</h3>
  <p>Play 的評論量少又慢，而且只有已經很不爽或很喜歡的人會留。所以 App 裡做了
    「我的 → 支持與回饋 → 意見回饋」，送出直接寫進 Firestore 的
    <code>feedback</code>：分類（bug／功能／其他）、內容、<b>1–5 星滿意度</b>、
    選填聯絡方式。滿意度那一欄是後來補的。沒有它，回饋只能讀不能算。</p>
  <p>收集方式跟統計口徑寫在 <code>docs/USER_FEEDBACK.md</code>：
    平均滿意度怎麼算、NPS 近似值怎麼換算、每期要更新哪幾節，
    還有一張「使用者說了什麼 → 哪一版改了什麼 → 之後反應」的迭代表，
    每一期更新時照同一個口徑往下接。</p>
  <h3>App 以外的產出</h3>
  <ul class="plain">
    <li><code>PORTFOLIO.md</code>　產品定位、功能總覽、架構、技術決策、專案數據</li>
    <li><code>USER_FEEDBACK.md</code>　回饋收集與滿意度追蹤的方法</li>
    <li><code>ROADMAP.md</code>　功能排序</li>
    <li><code>PLAY_STORE_COPY.md</code>、<code>COPY_GUIDE.md</code>　商店文案與全站文案規範</li>
    <li><code>CONSOLE_SETUP.md</code>、<code>PLAY_RELEASE.md</code>　雲端設定與上架流程</li>
  </ul>
  <p class="note">App 連結：<a href="https://play.google.com/store/apps/details?id=com.bandary.app">Google Play</a></p>
"""

    frame = th.metric_table([
        ("核心行為", "有沒有真的拿它記錄演出（新增場次的人數／頻率）",
         th.pending("Firebase 事件")),
        ("啟用", "安裝後七天內至少記錄過一場的比例", th.pending("Firebase 事件")),
        ("留存", "看團是不定期的事，要看「月活」跟「有演出那週的回訪」",
         th.pending("Play Console")),
        ("社群功能", "好友日曆、免費活動共享的使用比例",
         th.pending("Firebase 事件")),
        ("匯入", "Google 日曆匯入的成功率與失敗原因", th.pending("Firebase 事件")),
        ("下載與評分", "Play Console 的安裝數、解除安裝率、評分",
         th.pending("Play Console")),
    ])
    why = """
  <p>這個產品看下載數沒什麼用。聽團是不定期的事：有人一個月跑三場，
    有人半年一場，所以「日活」「次日留存」這種通用指標會把它判死。
    要看的是<b>有演出的那一週會不會回來</b>，以及<b>記錄這件事會不會持續</b>。</p>
  <p>它有 Firebase（Firestore ＋ Functions），所以跟 RelateStats 不一樣，
    行為資料是拿得到的，只是還沒有把它接成一套固定在看的指標。</p>
"""
    loop = dg.flow([
        ("App 內意見回饋", "我的 → 支持與回饋"),
        ("寫進 Firestore", "分類、內容、1–5 星滿意度、選填聯絡方式"),
        ("固定口徑統計", "USER_FEEDBACK.md：平均滿意度、NPS 近似值", "hi"),
        ("迭代表", "使用者說了什麼 → 哪一版改了什麼 → 之後反應"),
    ], caption="回饋從 App 一路走到下一版的路徑。有了滿意度那一欄，回饋就能算平均。")
    rhythm = dg.dots([("常跑的人", [1, 5, 9, 14, 18, 22]), ("偶爾看的人", [3, 20])], 24,
                     ["第 1 月", "第 2 月", "第 3 月", "第 4 月", "第 5 月", "第 6 月"],
                     caption="示意：每一點是一場演出。用日活、次日留存看，第二個人幾乎每天都算流失，但他只是半年才看兩次團。")
    body = (th.card("", intro)
            + th.card("已經做出來的東西", work + loop)
            + th.card("要衡量什麼", frame)
            + th.card("為什麼不看下載數", why + rhythm)
            + tools_card("bandary.html")
            + links_card("bandary.html"))
    return th.page(
        filename="bandary.html",
        title="Bandary 聽團曆",
        lead="台灣聽團仔的演出記錄：追場次、每日選歌、好友日曆、免費活動共享。",
        desc="Bandary 聽團曆的產品分析：為什麼不看下載數、該衡量什麼、資料從哪裡來。",
        meta=f"Google Play 已上架　·　版本 1.117.2　·　角色：企劃／開發／上架　·　更新 {STAMP}",
        body=body,
    )


# ───────────────────── RelateStats ─────────────────────

def relatestats():
    intro = """
  <p class="lede">RelateStats 把你在通訊軟體上對每個人投入的注意力停留時間與互動頻率
    算成數字，做社交人格與數位健康分析。不 root、不碰任何資料庫，
    只靠通知監聽與無障礙服務兩個引擎。已在 Google Play 上架。</p>
"""
    work = f"""
  {th.stats([
      th.stat("已上架", "1.1.12", "Google Play，versionCode 119"),
      th.stat("程式規模", "16,513 行", "Kotlin + Compose（2026-11-25 實測）"),
      th.stat("網路權限", "沒有", "連 INTERNET 都沒宣告"),
      th.stat("隱私權政策", "公開頁", "另開一個 repo 放，App 內可直接開"),
  ])}
  <h3>一條規則，牽動五份文件</h3>
  <p>「資料傳不出這支手機」是同時寫在五個地方的承諾：</p>
  <ul class="plain">
    <li>隱私權政策（<code>docs/privacy-policy.html</code>，另有公開網頁版）</li>
    <li>Play Console 的資料安全性（Data safety）申報</li>
    <li>無障礙 API 使用聲明（這支 App 靠無障礙服務讀通知）</li>
    <li>商店的簡短說明與完整說明</li>
    <li>App 內的權限揭露對話框</li>
  </ul>
  <p>所以開發守則裡直接寫死：<b>不要加 <code>INTERNET</code> 權限</b>。
    加了，這五個地方全部要重寫、重新申報。代價是上面那張表：
    產品端一筆遙測都收不到。</p>
  <h3>許願板只好做成外部網頁</h3>
  <p>使用者想要「看別人許了什麼願、互相投票」。做在 App 裡就要連線，
    而且 Play 對使用者自建內容另有要求（檢舉、封鎖、審核），沒做會被拒。
    最後的解法是：許願板是一個<b>一般網頁</b>，App 只丟一個
    <code>ACTION_VIEW</code> 給瀏覽器，跟開隱私權政策同一條路，App 本身完全不連線。</p>
  <p>這是一個約束一路往下傳的實例：一句承諾 → 五份文件 → 一個不能做在 App 裡的功能
    → 一個繞道的設計。寫在 <code>docs/WISHLIST.md</code>。</p>
  <p class="note">App 連結：<a href="https://play.google.com/store/apps/details?id=com.relatestats.app">Google Play</a>　·　
    <a href="https://afortunadofu-bot.github.io/relatestats-privacy/">隱私權政策</a></p>
"""

    decision = """
  <p>這個 App 的開發守則裡有一條寫死的硬規則：<b>不要加 <code>INTERNET</code> 權限。</b>
    因為「資料傳不出手機」是隱私權政策、資料安全性表單、無障礙服務聲明三份文件的共同前提，
    加了就要三份一起重寫。連雲端備份都因此繞開 Google 登入＋Drive API，
    改走系統檔案選擇器，讓使用者自己決定要不要把檔案丟上雲端。</p>
  <p>這個決定有代價，而且剛好落在我最在意的地方：
    <b>產品端一筆遙測都收不到。</b>沒有事件、沒有漏斗、沒有留存曲線，
    連「有多少人真的開了通知存取」都不知道。</p>
"""
    howto = """
  <p>收不到行為資料的產品還是衡量得了，只是要換一套來源。這個 App 的指標只能長這樣：</p>
"""
    frame = th.metric_table([
        ("安裝後有沒有留下來", "Play Console 的安裝數 vs 解除安裝數",
         th.pending("Play Console")),
        ("權限開通率（間接）", "開不了權限的人多半會留負評或寄信，用評論內容分類估",
         th.pending("Play 商店評論")),
        ("使用者實際要什麼", "許願板（WISHLIST）的投票與留言",
         th.pending("App 內許願板")),
        ("版本健康度", "當機率、ANR（Play Console 提供，不需要遙測）",
         th.pending("Play Console")),
        ("口碑", "評分與評論的主題分布", th.pending("Play 商店評論")),
    ])
    tradeoff = """
  <p>我覺得值得，原因有兩個。</p>
  <ul class="plain">
    <li><b>它讀的是通知內容。</b>使用者要先信得過，才會開那兩個權限。
      「沒有網路權限」是我唯一拿得出來的證據，隱私政策寫再多都比不上。</li>
    <li><b>少掉的資料大多能從別處補。</b>當機率、評論、許願板都拿得到，
      只是慢一點、粗一點。拿不到的是使用者用了多久才放棄。</li>
  </ul>
  <p>如果哪天要補回量測，只能讓使用者自己選擇送出去識別化的統計，而且預設關閉。
    這要改三份文件，不會輕易做。</p>
"""
    body = (th.card("", intro)
            + th.card("已經做出來的東西", work)
            + th.card("產品決策：不要網路權限", decision + dg.flow([
                ("一句承諾", "資料傳不出這支手機", "hi"),
                ("五份文件", "隱私權政策、Data safety、無障礙聲明、商店說明、權限對話框"),
                ("一條規則", "不加 INTERNET 權限"),
                ("一個繞道", "許願板做成外部網頁，App 只丟 ACTION_VIEW"),
            ], caption="一個約束一路往下傳：改任何一格，前面幾格都要跟著重寫。"))
            + th.card("那要怎麼知道做得好不好", howto + dg.compare(
                ("拿得到（慢一點、粗一點）", ["安裝數與解除安裝數", "當機率、ANR", "商店評分與評論", "許願板的投票與留言"], "ok"),
                ("拿不到", ["App 內事件與漏斗", "留存曲線", "權限實際開通率", "用了多久才放棄"], "no"),
                caption="沒有遙測時，資料來源換成 Play Console、評論和許願板。") + frame)
            + tools_card("relatestats.html")
            + links_card("relatestats.html")
            + th.card("值得嗎", tradeoff))
    return th.page(
        filename="relatestats.html",
        title="RelateStats",
        lead="把花在通訊軟體上的注意力算成數字，而且資料刻意不離開手機。",
        desc="RelateStats 的產品分析：不要網路權限這個決策的代價，以及收不到遙測時怎麼衡量產品。",
        meta=f"Google Play 已上架　·　v2.1　·　角色：企劃／開發／上架　·　更新 {STAMP}",
        body=body,
    )


# ───────────────────── ML：投稿欄位自動預填 ─────────────────────

ML_METRICS = HERE.parent / "ml" / "metrics.json"


def ml_autofill():
    """讀 ../ml/metrics.json 產出案例頁；還沒訓練過就不產這一頁。"""
    if not ML_METRICS.exists():
        return None
    import json
    m = json.loads(ML_METRICS.read_text(encoding="utf-8"))
    tasks = {x["task"]: x for x in m["tasks"]}
    ab = {a["task"]: a for a in m.get("ablations", [])}
    ft, mt, cat = tasks["free_tier"], tasks["membership_type"], tasks["category"]

    intro = f"""
  <p class="lede">壽星日的優惠有一部分是使用者投稿的。送進來是一段自由文字，
    但資料庫裡「優惠型態／入會方式／類別」三欄是編碼過的選項，現在靠人一筆一筆判斷。
    這個模型只做一件事：<b>把有把握的那幾欄先填好</b>，其餘留白。</p>
  <p>訓練資料是 {ft["n"]} 筆已經標好的優惠，輸入只用投稿當下就有的東西：
    品牌名、優惠內容、條件。五折交叉驗證，所有數字都是 out-of-fold 算的。</p>
"""

    rows = []
    for x in (ft, mt, cat):
        op = x.get("operating_point") or {}
        rows.append(
            f'<tr><th scope="row">{th.esc(x["title"])}</th>'
            f'<td>{x["n"]} 筆 / {x["n_classes"]} 類</td>'
            f'<td>{x["baseline_accuracy"]}%</td>'
            f'<td><b>{x["accuracy"]}%</b></td>'
            f'<td>{x["macro_f1"]}</td>'
            f'<td>{op.get("coverage", "—")}%</td>'
            f'<td>{op.get("accuracy", "—")}%</td></tr>')
    table = ('<table class="metrics"><thead><tr><th>欄位</th><th>資料</th>'
             '<th>baseline</th><th>準確率</th><th>macro-F1</th>'
             '<th>自動填覆蓋率</th><th>自動填準確率</th></tr></thead>'
             f'<tbody>{"".join(rows)}</tbody></table>')

    lift = [{"t": x["title"], "lift": round(x["accuracy"] - x["baseline_accuracy"], 1)}
            for x in (ft, mt, cat)]
    result = f"""
  <p>baseline 是「永遠猜最大宗的那一類」。581 筆是小資料，不先釘住這條線，
    很容易把「猜對多數類」當成學會了。三個任務都贏過 baseline，但贏的幅度差很多。</p>
  {table}
  <p class="caption">比 baseline 多出來的百分點</p>
  {ch.hbar(lift, label="t", value="lift", unit=" pp", label_w=84,
           title="三個任務比 baseline 進步多少")}
  <p>模型本身是字元 n-gram TF-IDF ＋ 羅吉斯迴歸（平衡類別）。
    比過 ComplementNB 跟校準過的線性 SVM，三個任務都是這組 macro-F1 最高。
    不斷詞是有理由的：中文斷詞器對「大麥克或勁辣雞腿堡＋小薯$89」這種混了品名、
    數字、符號的句子常切壞，字元 2–4 gram 反而穩。</p>
"""

    intro += dg.flow([
        ("使用者投稿", "品牌名、優惠內容、條件"),
        ("字元 2–4 gram", "TF-IDF，不斷詞"),
        ("羅吉斯迴歸", "平衡類別，三個欄位各一個模型"),
        ("信心夠高嗎？", "超過門檻才填", "hi"),
    ], end=[("自動預填", "有把握的那幾欄"), ("留白給人", "沒把握的照舊人工判斷", "mute")],
       caption="模型只負責有把握的部分，其餘照原本的人工流程。")
    op = ft["operating_point"]
    pts = [{"cov": c["coverage"], "acc": c["accuracy"], "th": f'門檻 {c["threshold"]}'}
           for c in ft["coverage"] if c["accuracy"] is not None]
    tradeoff = f"""
  <p>模型不需要每一筆都答。只要「有把握的那些」夠準，就可以自動預填，
    其餘留白給人。所以要挑的是<b>門檻</b>：信心超過多少才敢填。</p>
  <p class="caption">優惠型態：每一點是一個信心門檻，橫軸是會自動填的比例，
    縱軸是這些自動填的準確率</p>
  {ch.scatter(pts, x="cov", y="acc", name="th", log_x=False, tip="覆蓋 {x}%、準確 {y}%",
              xlabel="覆蓋率（%）", ylabel="準確率（%）",
              xticks=[0, 20, 40, 60, 80, 100],
              annotate=[(f'門檻 {op["threshold"]}', -9, -8)],
              title="覆蓋率與準確率的取捨")}
  <p>選的是<b>門檻 {op["threshold"]}：{op["coverage"]}% 的投稿會被自動填，
    這些填的 {op["accuracy"]}% 是對的。</b>挑法是「自動填的至少九成正確之下，
    覆蓋率最大」。九成是自己定的：預填錯一欄，代價只是審稿的人改回來；
    如果這個欄位錯了會直接影響使用者，門檻要再拉高。</p>
  <p>另外兩個欄位用同一條規則挑，結果是入會方式只敢填 {mt["operating_point"]["coverage"]}%、
    類別只敢填 {cat["operating_point"]["coverage"]}%。這就是下一節的事。</p>
"""

    cm_rows = []
    for lab, row in zip(cat["labels"], cat["confusion"]):
        d = {"真實": lab}
        d.update({c: n for c, n in zip(cat["labels"], row)})
        cm_rows.append(d)
    honest = f"""
  <h3>入會方式這個任務，不該用這組特徵做</h3>
  <p>準確率 {mt["accuracy"]}%，比 baseline 的 {mt["baseline_accuracy"]}% 好，
    但按門檻只敢自動填 {mt["operating_point"]["coverage"]}%，九成的投稿還是得人填。
    原因很單純：<b>優惠文字裡通常根本沒寫怎麼入會</b>，模型只能從品牌名猜。</p>
  <p>要證明這點可以做個反面實驗：把 <code>membership</code> 那欄自由文字
    （「麥當勞 APP 會員」）也餵進去，準確率立刻從 {ab["membership_type"]["before"]["accuracy"]}%
    跳到 {ab["membership_type"]["after"]["accuracy"]}%。但這是作弊：那一欄跟答案是
    同一個人在同一個畫面填的，投稿當下還不存在。
    <b>會跳 {round(ab["membership_type"]["after"]["accuracy"] - ab["membership_type"]["before"]["accuracy"], 1)}
    個百分點，正好說明這個資訊只能從別的地方來</b>，例如品牌官網或同集團既有品牌。</p>
  <h3>瓶頸出在分類法</h3>
  <p>類別只有 {cat["accuracy"]}%。看混淆矩陣就知道錯在哪：火鍋、燒肉、速食、甜點
    全部往「餐廳」跑。這四類意思互相重疊，燒肉店也是餐廳，人在標的時候也會猶豫。</p>
  <p>把餐廳／火鍋／燒肉／速食合併成「餐飲」再分一次，準確率從
    {ab["category"]["before"]["accuracy"]}% 跳到 {ab["category"]["after"]["accuracy"]}%。
    <b>那 {round(ab["category"]["after"]["accuracy"] - ab["category"]["before"]["accuracy"], 1)}
    個百分點要算在分類法頭上。</b>
    產品上的選擇因此變成：要嘛接受細類只能半自動，要嘛重新設計分類（例如主類＋子標籤）。</p>
  <p class="caption">類別的混淆矩陣（橫軸是模型猜的，直軸是實際的；對角線才是對的）</p>
  {ch.heat_table(cm_rows, row_label="真實", cols=[(c, c) for c in cat["labels"]])}
"""

    use = """
  <ul class="plain">
    <li><b>預填，不自動送出。</b>模型填好的欄位還是要人按確認。信心低於門檻的留白，
      不要填一個「看起來合理」的值，審稿的人會照單全收。</li>
    <li><b>把信心值留在資料庫裡。</b>之後可以回頭算「模型填的 vs 人改掉的」，
      這才是上線後的實際表現，比交叉驗證的分數可靠。</li>
    <li><b>定期重訓。</b>資料每個月都在長，重訓一次 20 秒。</li>
    <li><b>不要拿去跑別的網站的優惠。</b>訓練資料全部是壽星日自己的寫法。</li>
  </ul>
  <p class="note">完整的限制與不該拿它做什麼，寫在
    <a href="https://github.com/afortunadofu-bot/birthday-deals/blob/main/ml/MODEL_CARD.md">model
    card</a>。程式在 <code>ml/</code>：<code>dataset.py</code>、<code>train.py</code>、
    <code>predict.py</code>，裝好 scikit-learn 就能重跑。</p>
"""

    body = (th.card("", intro)
            + th.card("結果：三個任務，差很多", result)
            + th.card("要挑的是門檻", tradeoff)
            + th.card("兩件做不起來的事，以及為什麼", honest)
            + code_card("程式碼：模型怎麼挑、門檻怎麼定",
                        "ml/train.py",
                        "文字先切成 2 到 4 個字的片段（中文不用斷詞），五種模型放同一條管線比；最後一段把信心門檻從 0 拉到 0.95，看每個門檻能自動填幾成、填對幾成。",
                        funcs=["vec", "candidates", "coverage_curve"])
            + tools_card("ml-autofill.html")
            + links_card("ml-autofill.html")
            + th.card("產品上怎麼用", use))
    return th.page(
        filename="ml-autofill.html",
        title="投稿欄位自動預填",
        lead="三個原本要人判斷的欄位交給分類器，沒把握的留白。其中兩個做不起來，這頁也寫了原因。",
        desc="用 581 筆已標註的生日優惠訓練文字分類器，做投稿審核的欄位預填；"
             "含 baseline 對照、信心門檻與覆蓋率取捨、兩個消融實驗。",
        meta=f"資料 {ft['n']} 筆　·　scikit-learn ＋ 五折交叉驗證　·　更新 {STAMP}",
        body=body,
    )


# ───────────────────── 商圈自動分群（好康地圖的 OSM 店家）─────────────────────

GEO_METRICS = HERE.parent / "geo" / "metrics.json"


def venue_clusters():
    if not GEO_METRICS.exists():
        return None
    import json
    g = json.loads(GEO_METRICS.read_text(encoding="utf-8"))
    ch_sel = g["chosen"]
    b = g["benchmark"]

    intro = f"""
  <p class="lede">好康地圖收的是全台的優惠，而使用者想知道的是「我附近有什麼」。
    壽星日那邊已經有 {g["n_manual"]} 個<b>人工</b>圈出來的商圈，名字、中心點、半徑
    都是一個一個手工定的，但手工只做得動雙北跟幾個大城市。</p>
  <p>這一題：拿 {g["n_stores"]:,} 家店的座標自動分群，看能不能長出商圈，
    再用那 {g["n_manual"]} 個人工商圈當對照組驗收。非監督學習沒有標準答案，
    手上剛好有人工圈的商圈，就拿來對。</p>
"""

    grid_rows = "".join(
        f'<tr><th scope="row">{r["eps_m"]} m / {r["min_samples"]}</th>'
        f'<td>{r["n_clusters"]}</td><td>{r["store_coverage"]}%</td>'
        f'<td>{r["manual_recall"]}%</td><td>{r["median_stores"]}</td></tr>'
        for r in g["grid"])
    method = f"""
  <p>DBSCAN，距離用 haversine（球面距離，沒有把經緯度當平面座標），
    底層走 BallTree。兩個參數要掃：<code>eps</code> 是「多近算鄰居」，
    <code>min_samples</code> 是「幾家店才算一群」。</p>
  <p>另外加一條領域規則：<b>一個商圈至少要有 {g["min_brands"]} 個不同品牌</b>。
    只看密度會把同一條街的五家 50嵐 當成商圈，但那是展店策略，不是商圈。</p>
  <table class="metrics"><thead><tr><th>eps / min_samples</th><th>群數</th>
    <th>收進多少店</th><th>對上人工商圈</th><th>每群中位店數</th></tr></thead>
    <tbody>{grid_rows}</tbody></table>
  <p><b>半徑放大，反而對不上。</b>eps 從 150 m 拉到 300 m，收進的店從 50% 升到 78%，
    但對上人工商圈的比例從 79.7% 掉到 33.8%，因為相鄰的街區被黏成一大塊，
    重心飄離原本的商圈中心。半徑要取中間，太大太小都不行。</p>
  <p>最後選 <b>eps = {ch_sel["eps_m"]} m、min_samples = {ch_sel["min_samples"]}</b>：
    對上人工的比例最高，同分再取收進最多店家的。
    沒有用 silhouette 挑參數，它只看分得乾不乾淨，不管分出來的是不是商圈。</p>
"""

    method = dg.flow([
        (f"{g['n_stores']:,} 家店", "經緯度座標"),
        ("DBSCAN", "haversine 球面距離，BallTree 加速"),
        (f"至少 {g['min_brands']} 個品牌", "同一品牌連開幾家不算商圈", "hi"),
        (f"對照 {g['n_manual']} 個人工商圈", "對得上的比例最高的參數勝出"),
    ], caption="非監督學習沒有標準答案，所以拿手工圈好的商圈當驗收標準。") + method
    tiles = th.stats([
        th.stat("自動找到的商圈", f'{g["n_clusters"]:,} 個', f'人工有 {g["n_manual"]} 個'),
        th.stat("對上人工商圈", f'{g["manual_recall"]}%',
                f'{g["manual_hit"]} / {g["n_manual"]} 個'),
        th.stat("收進的店家", f'{g["store_coverage"]}%',
                f'{g["n_stores"]:,} 家裡的一半'),
        th.stat("silhouette", f'{g["silhouette"]}', "分群本身的緊密程度"),
    ])
    county = [{"c": r["county"], "gap": r["gap"]} for r in g["counties"][:14]]
    result = f"""
  {tiles}
  <p class="caption">自動商圈數減人工商圈數，各縣市</p>
  {ch.hbar(county, label="c", value="gap", label_w=76, row_h=24, bar_h=14,
           title="自動比人工多找到幾個商圈")}
  <p><b>人工漏掉的全在雙北以外。</b>台中人工只有
    {next(r["manual"] for r in g["counties"] if r["county"] == "台中市")} 個、
    自動找到 {next(r["auto"] for r in g["counties"] if r["county"] == "台中市")} 個；
    台南 {next(r["manual"] for r in g["counties"] if r["county"] == "台南市")} 對
    {next(r["auto"] for r in g["counties"] if r["county"] == "台南市")}。
    自動化要補的就是這一塊，那 {g["n_manual"]} 個手工圈的照樣留著。</p>
"""

    miss_rows = "".join(
        f'<tr><th scope="row">{th.esc(m["name"])}</th><td>{th.esc(m["county"])}</td>'
        f'<td>{m["distance_m"]:,} m</td></tr>' for m in g["misses"][:8])
    limits = f"""
  <p>{g["manual_miss"]} 個人工商圈沒被對上。把它們列出來之後，型態很一致：</p>
  <table class="metrics"><thead><tr><th>人工商圈</th><th>縣市</th>
    <th>最近的自動群有多遠</th></tr></thead><tbody>{miss_rows}</tbody></table>
  <p><b>幾乎全是郊區的大型購物中心</b>（Outlet、夢時代、萬家福、秀泰）。
    它們周圍沒有密集的店家，密度法當然抓不到：一棟樓裡有五十家店，
    在地圖上只是一個點。</p>
  <p>所以結論是<b>商圈有兩種</b>：街區型（靠密度）
    跟單點型（一棟建築就是一個商圈）。後者要用別的訊號，例如 OSM 的
    <code>shop=mall</code> 標籤或樓地板面積，密度分群本來就不該處理它。</p>
"""

    perf = f"""
  <p>分群之前要先算鄰居。{b["n"]:,} 家店兩兩比是 {b["n"] ** 2 // 2 // 1000000} 百萬次
    距離計算，暴力法 O(n²)；BallTree 把空間切成巢狀的球，查詢降到 O(log n)。</p>
  {th.stats([
      th.stat("暴力法", f'{b["brute_estimated_s"]} 秒',
              f'用 {b["brute_subset_n"]:,} 家的子集實測 {b["brute_subset_s"]} 秒再換算'),
      th.stat("BallTree", f'{round(b["balltree_build_s"] + b["balltree_query_s"], 1)} 秒',
              f'建樹 {b["balltree_build_s"]} 秒＋查詢 {b["balltree_query_s"]} 秒'),
      th.stat("快了", f'{b["speedup"]} 倍', f'每家店找最近的 {b["k"]} 家', "good"),
  ])}
  <p>參數要掃 12 組，每一組都要重算一次鄰居。
    用暴力法這一題要跑十分鐘以上，用 BallTree 是 24 秒。
    跑得快，才有辦法多試幾組參數。</p>
"""

    use = """
  <ul class="plain">
    <li><b>先補六都以外。</b>雙北的人工商圈已經夠細，自動分群派得上用場的是台中、台南、
      彰化、新竹這些手工還沒做到的地方。</li>
    <li><b>自動的只當草稿。</b>名字還是要人取，
      「台北市第 17 群」沒有人看得懂，「中山站・南京西路」才有用。</li>
    <li><b>郊區購物中心另外處理。</b>那 {miss} 個對不上的不要硬塞進密度分群，
      用 OSM 的 mall 標籤直接建一個點。</li>
  </ul>
  <p class="note">店家資料來自 OpenStreetMap（© OpenStreetMap contributors，ODbL），
    由好康地圖的 <code>crawler/osm_stores.py</code> 抓取；這一頁只放彙總與群中心，
    不重新散布原始資料。程式在 <code>geo/</code>。</p>
"""
    use = use.replace("{miss}", str(g["manual_miss"]))

    body = (th.card("", intro)
            + th.card("方法與參數", method)
            + th.card("結果", result)
            + th.card("對不上的那些，才是重點", limits)
            + th.card("資料結構：為什麼不能用暴力法", perf)
            + code_card("程式碼：分群和驗收",
                        "geo/cluster.py",
                        "經緯度直接用 haversine 距離跑 DBSCAN；驗收時拿每個人工商圈去找最近的自動群，中心點落在半徑加 250 公尺內才算找到。",
                        funcs=["run_dbscan", "match_to_manual"])
            + tools_card("venue-clusters.html")
            + links_card("venue-clusters.html")
            + th.card("產品上怎麼用", use))
    return th.page(
        filename="venue-clusters.html",
        title="自動找出商圈",
        lead=f'{g["n_stores"]:,} 家店的座標分群，跟 {g["n_manual"]} 個人工商圈對照。',
        desc="用 DBSCAN 在 21,209 家店的座標上自動長出商圈，以 148 個人工商圈驗收，"
             "並比較 BallTree 與暴力法的效能。",
        meta=f'資料：OpenStreetMap 店家 {g["n_stores"]:,} 家（ODbL）＋'
             f'壽星日人工商圈 {g["n_manual"]} 個　·　更新 {STAMP}',
        body=body,
    )


def write_stats(con, f):
    """吐一份 stats.json 給其他兩個站（個人網頁、小數據所品牌頁）抓。

    三個站都在 afortunadofu-bot.github.io 底下，同源，所以它們可以直接 fetch
    這一份，不需要 CORS、不需要後端。數字只有這裡算一次，其他站不要再自己寫死——
    寫死的數字一定會過期，而過期的數字比沒有數字糟。"""
    import json
    ml = {}
    if ML_METRICS.exists():
        m = json.loads(ML_METRICS.read_text(encoding="utf-8"))
        best = max(m["tasks"], key=lambda x: x["accuracy"])
        ml = {"best_task": best["title"], "accuracy": best["accuracy"],
              "baseline": best["baseline_accuracy"],
              "autofill_coverage": (best.get("operating_point") or {}).get("coverage")}
    geo = {}
    if GEO_METRICS.exists():
        g = json.loads(GEO_METRICS.read_text(encoding="utf-8"))
        geo = {"stores": g["n_stores"], "auto_venues": g["n_clusters"],
               "manual_venues": g["n_manual"], "manual_recall": g["manual_recall"]}
    stats = {
        "updated": STAMP,
        "source": "https://afortunadofu-bot.github.io/birthday-deals/",
        "note": "由 analysis/build_site.py 產生，請用 fetch 讀，不要抄成寫死的數字",
        "products": 3,
        "offers": f["n_offers"],
        "offer_data_date": f["data_date"],
        "wishes": one(con, "select coalesce(sum(wish_count),0) from offer_demand"),
        "reports": one(con, "select coalesce(sum(report_count),0) from offer_demand"),
        "success_rate": one(con, "select cast(avg(success_rate) as integer) from offer_demand"),
        "counties": one(con, "select count(*) from counties"),
        "ml": ml,
        "geo": geo,
        "pages": [{"title": t, "url": f"https://afortunadofu-bot.github.io/birthday-deals/{h}"}
                  for h, t in th.NAV],
    }
    (DOCS / "stats.json").write_text(
        json.dumps(stats, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"寫好 docs/stats.json（{len(stats['pages'])} 頁、更新 {STAMP}）")
    return stats




def write_redirects(names):
    """舊網址 /birthday-deals/<頁> → 新網址 /celine.fu/work/<頁>。

    之前貼出去的連結不能壞，所以每一頁都留一個轉址檔，不是只轉首頁。"""
    base = "https://afortunadofu-bot.github.io/celine.fu/work/"
    OLD_DOCS.mkdir(exist_ok=True)
    tpl = """<!doctype html>
<html lang="zh-Hant"><head><meta charset="utf-8">
<link rel="canonical" href="{t}">
<meta http-equiv="refresh" content="0; url={t}">
<meta name="robots" content="noindex, follow">
<title>作品集搬家了</title>
<style>body{{margin:0;min-height:100vh;display:grid;place-items:center;
background:#f9f9f7;color:#0b0b0b;font:15px/1.8 system-ui,-apple-system,
"Noto Sans TC",sans-serif;padding:24px;text-align:center}}a{{color:#2a78d6}}</style>
</head><body><div>
<p>作品集搬到個人網站底下了。</p>
<p><a href="{t}">前往新的網址 →</a></p>
<script>location.replace("{t}");</script>
</div></body></html>
"""
    for name in names:
        target = base + ("" if name == "index.html" else name)
        (OLD_DOCS / name).write_text(tpl.format(t=target), encoding="utf-8")
    print(f"舊網址留了 {len(names)} 個轉址頁 → {OLD_DOCS.name}/")


# ─────────────────── Power BI 與 Tableau ───────────────────

def bi_dashboards():
    """Power BI、Tableau：跟 Excel 同一間假設公司。資料由 bi/export_ops.py 匯出。"""
    intro = """
  <p class="lede">同一間假設的公司，三個工具各回答一個問題。Excel 那頁看利益為什麼少了，
    這裡用 Power BI 看毛利率從哪個月、哪個產品開始掉，用 Tableau 看誰欠錢、欠多久。</p>
  <p class="note">公司是假設的，資料全部是模擬的，問題也是我刻意放進去的。單位都是萬元。</p>
"""
    pbi = """
  <figure class="shot"><img src="img/bi/powerbi.jpg" alt="Power BI 儀表板：營收達標，毛利率卻從 4 月開始一路往下掉，附每月毛利率、各產品線跟目標的差距、毛利差額的原因和研發費用" loading="lazy">
    <figcaption>Power BI Desktop 畫面，1–11 月。右上角可以選季度，所有圖一起連動。</figcaption></figure>
  <p><b>看到什麼</b></p>
  <ul>
    <li>營收每個月都差不多達標，毛利率卻從 3 月的 42.2% 掉到 11 月的 35.3%。只看營收，要到年底才會發現。</li>
    <li>四條產品線裡，變差的是硬體和專案導入。11 月分別比目標低 4.6 和 5.9 個百分點，維護幾乎沒動。</li>
    <li>軟體訂閱是賣得不夠，少賺 296 萬。硬體多賣賺到的 197 萬，被變低的毛利率吃掉 198 萬，等於白忙。</li>
    <li>研發缺 5 人，用外包補，8 月起每個月多花將近 20 萬。</li>
  </ul>
  <p><b>可以接著決定</b>：硬體和專案導入的報價要不要重談，軟體訂閱要不要加業務人力，研發的缺要不要趕快補。</p>
"""
    tab = """
  <figure class="shot"><img src="img/bi/tableau.jpg" alt="Tableau 儀表板：兩個客戶從五、六月起就沒付款，逾期的錢 84% 卡在他們，附每張發票的付款狀態、每月底逾期金額和帳齡" loading="lazy">
    <figcaption>Tableau Public 畫面，11 月底的應收帳款。</figcaption></figure>
  <p><b>看到什麼</b></p>
  <ul>
    <li>還沒收到的錢有 6,854 萬，其中 2,237 萬已經逾期，84% 是客戶 C 和 G 欠的。</li>
    <li>左邊一格是一張發票。C 從 5 月、G 從 6 月開立的發票起，到期的一張都沒付。其他客戶偶爾晚付，但目前只剩 A 有一張還沒收到。</li>
    <li>逾期金額 6 月底只有 113 萬，五個月後變成 2,237 萬。</li>
    <li>客戶 C 欠的 1,201 萬，四成已經拖超過 90 天。</li>
  </ul>
  <p>A 那張 366 萬才剛逾期，不到 30 天。金額大，但跟 C、G 是兩回事，先打電話問就好。</p>
  <p><b>可以接著決定</b>：C 和 G 要不要先停止出貨、改成收現，由誰去談。</p>
"""
    use = """
  <p>這兩頁用到的欄位，一般公司的會計和業務系統裡都有。換成別家公司時，要對應的是這些：</p>
  <table class="metrics"><thead><tr><th>儀表板</th><th>需要的資料</th><th>換個產業可以看</th></tr></thead><tbody>
    <tr><th scope="row">毛利率</th><td>每月各產品的營收、毛利、目標，各部門的預算和實際花費</td><td>門市、工程案、客戶專案，哪一個從什麼時候開始變薄</td></tr>
    <tr><th scope="row">應收帳款</th><td>發票的客戶、開票日、金額、收款日</td><td>工程請款、經銷商貨款、訂閱續約款，誰固定晚付</td></tr>
  </tbody></table>
"""
    how = """
  <p>模擬資料跟 <a href="ops-dashboard.html">Excel 營運儀表板</a>是同一份，由 <code>bi/export_ops.py</code> 匯出，
    所以三邊的營收、利益、逾期金額都一樣。</p>
  <p><b>Power BI</b>：營收、費用、人力三張表，都用「月」連到同一張月份表，選一次季度就能一起篩。
    毛利為什麼少了，用兩個 DAX 量值拆開，一個是賣多賣少，一個是每賣一元賺多少：</p>
  <pre><code>賣多賣少 =
SUMX (
    VALUES ( '營收'[產品線] ),
    CALCULATE ( ( SUM ( '營收'[實際營收] ) - SUM ( '營收'[目標營收] ) ) * [目標毛利率] )
)

毛利率高低 =
SUMX (
    VALUES ( '營收'[產品線] ),
    CALCULATE ( SUM ( '營收'[實際毛利] ) - SUM ( '營收'[實際營收] ) * [目標毛利率] )
)</code></pre>
  <p>一定要先一個產品一個產品算再加總。直接用全公司的毛利率算，會把「低毛利的賣比較多」誤認成「毛利率變差」。</p>
  <p><b>Tableau</b>：資料是每張發票在每個月底各一列，記錄當時收到沒、逾期幾天。
    同一張發票會出現很多次，所以除了「每月底逾期」那張圖，其他都只看 11 月底，才不會重複加總。</p>
  <p>兩份檔案都是用 Python 產生的（<code>bi/build_pbip.py</code>、<code>bi/build_twb.py</code>），
    再用 Power BI Desktop 和 Tableau Public 打開，核對數字和畫面。</p>
"""
    return th.page(
        filename="bi-dashboards.html",
        title="Power BI 與 Tableau 儀表板",
        lead="毛利率從哪個月開始掉、是哪個產品；誰欠錢、欠多久。同一間假設公司，兩個儀表板。",
        desc="用 Power BI 看毛利率從哪個月、哪個產品開始掉，用 Tableau 看誰欠錢、欠多久。"
             "附 DAX 量值、資料模型和做法。假設公司，模擬資料。",
        meta=f"資料：假設公司，全部模擬　·　更新 {STAMP}",
        body=(th.card("", intro) + th.card("Power BI：毛利率從哪裡開始掉", pbi)
              + th.card("Tableau：誰欠錢、欠多久", tab) + th.card("換成別家公司", use)
              + th.card("怎麼做的", how)
              + tools_card("bi-dashboards.html") + links_card("bi-dashboards.html")),
    )


def ops_dashboard():
    """Excel 營運儀表板：假設公司、模擬資料。檔案由 bi/excel/build_ops.py 產生。"""
    intro = """
  <p class="lede">營收達標，錢卻變少，這種事哪個產業都會遇到。我假設一間公司，
    用 Excel 做一頁營運儀表板，讓主管從結果一路看到原因，再看到這個月要決定什麼。</p>
  <p class="note">公司是假設的，資料全部是模擬的，問題也是我刻意放進去的。單位都是萬元。</p>
  <p><a href="files/ops-dashboard.xlsx" download>下載 Excel 檔</a>，右上角可以換月份。</p>
"""
    dash = """
  <figure class="shot"><img src="img/bi/excel-ops.jpg" alt="Excel 營運儀表板：營收達成 103%，營業利益只有目標的 78%，下面是每月營收、利益拆解、產品線、部門費用、應收帳款和要決定的三件事" loading="lazy">
    <figcaption>1–11 月累計。橘色只用在要注意的地方，標題也是公式，換月份會跟著改寫。</figcaption></figure>
"""
    why = """
  <p>只看營收會以為今年很好，11 個月裡 10 個月達標。可是營業利益比目標少 521 萬，往下拆：</p>
  <table class="metrics"><thead><tr><th>原因</th><th>影響利益</th><th>怎麼看出來的</th></tr></thead><tbody>
    <tr><th scope="row">產品組合</th><td>−301 萬</td><td>毛利率 22% 的硬體賣到目標的 110%，毛利率 72% 的軟體訂閱只有 92%</td></tr>
    <tr><th scope="row">毛利率</th><td>−342 萬</td><td>硬體低了 2.1 個百分點，專案導入低了 2.7 個百分點</td></tr>
    <tr><th scope="row">人事＋外包</th><td>−95 萬</td><td>研發缺 5 人，人事費省下來，外包花得更多</td></tr>
    <tr><th scope="row">廣告行銷、其他</th><td>−58 萬</td><td>幾乎都是廣告超支</td></tr>
    <tr><th scope="row">營收多做</th><td>＋275 萬</td><td>多賣的補不回上面這些</td></tr>
  </tbody></table>
  <p>人事和外包要合在一起看。分開看，外包超支 344 萬是最大的洞；
    但缺人的同時人事費也少付了 249 萬，真正多花的是 95 萬。</p>
"""
    act = """
  <p>每張圖最後都要能接到一個決定，所以儀表板最下面固定放三件事，附金額和該找誰：</p>
  <ul>
    <li><b>硬體報價</b>：毛利率比目標低 2.1 個百分點，少賺 198 萬，要不要停掉折扣。</li>
    <li><b>研發補人</b>：缺一個人，外包每月多花 11.5 萬，自己請是 7.7 萬。</li>
    <li><b>催款</b>：逾期的錢有 84% 是同樣兩個客戶欠的，共 1,871 萬。</li>
  </ul>
  <figure class="shot"><img src="img/bi/excel-whatif.jpg" alt="改善試算：毛利率拉回、補人、費用壓回預算，每個月利益可以多 32 萬" loading="lazy">
    <figcaption>第二頁是試算。黃底的假設可以改，下面馬上算出每個月能多賺多少。</figcaption></figure>
  <p>照預設的假設，每個月可以多 32 萬，補上缺口的 66%。收回欠款改善的是現金，不是利益，所以分開列。</p>
"""
    use = """
  <p>四張資料表是營收、費用、應收帳款、人力，大部分公司都有。換成別的產業，改的是名稱：</p>
  <table class="metrics"><thead><tr><th>產業</th><th>產品線換成</th><th>部門換成</th><th>最常想問的事</th></tr></thead><tbody>
    <tr><th scope="row">零售、餐飲</th><td>品類或門市</td><td>門市、總部</td><td>哪幾家店業績好卻不賺錢</td></tr>
    <tr><th scope="row">工程、營造</th><td>工程案</td><td>工務所</td><td>哪個案子追加成本沒請到款</td></tr>
    <tr><th scope="row">軟體、訂閱</th><td>方案</td><td>產品、業務、客服</td><td>新客補不補得上流失</td></tr>
    <tr><th scope="row">製造</th><td>產品系列</td><td>產線</td><td>接單變多，毛利為什麼變薄</td></tr>
    <tr><th scope="row">行銷、顧問</th><td>客戶專案</td><td>各組別</td><td>哪些案子投入的人力超過報價</td></tr>
  </tbody></table>
"""
    how = """
  <p>儀表板上的數字全部是公式，沒有巨集。加總用 <code>SUMIFS</code>，找最嚴重的產品、部門、客戶用
    <code>INDEX</code>＋<code>MATCH</code>。利益拆解最後會回頭核對，每一段加起來要剛好等於實際利益，差額要是 0。</p>
  <pre><code>營收多做 = (實際營收 − 目標營收) × 目標毛利率
產品組合 = 各產品實際營收 × 各自的目標毛利率 − 總營收 × 整體目標毛利率
毛利率   = 各產品實際營收 × (實際毛利率 − 目標毛利率)</code></pre>
  <p>帳齡以選的月份月底為準：開票日在月底以前、收款日空白或在月底以後，才算還沒收到。
    所以切回 8 月，看到的是 8 月底當時的欠款。</p>
"""
    return th.page(
        filename="ops-dashboard.html",
        title="Excel 營運儀表板",
        lead="營收達成 103%，營業利益卻只有目標的 78%。錢少在哪裡、這個月要決定什麼。",
        desc="用 Excel 做的公司營運儀表板：營收、毛利、費用、應收帳款、人力放在一頁，"
             "拆出利益沒達標的原因，附改善試算與可下載的檔案。假設公司，模擬資料。",
        meta=f"資料：假設公司，全部模擬　·　更新 {STAMP}",
        body=(th.card("", intro) + th.card("儀表板", dash) + th.card("錢少在哪裡", why)
              + th.card("這個月要決定什麼", act) + th.card("換成別家公司", use) + th.card("怎麼做的", how)
              + tools_card("ops-dashboard.html") + links_card("ops-dashboard.html")),
    )


# ───────────────── 用到的技能與工具 ─────────────────
# 用人主管掃一頁的時間大概五秒，所以每一頁都要有這一塊：
# 這份分析實際動用了什麼能力、什麼軟體。寫實際用到的，沒用到的不要列。

TOOLS = {
    "birthday-deals.html": [
        ("SQL", "把 581 筆優惠放進資料庫，一題一題問：哪一類最划算、多少要提前辦、各縣市差多少"),
        ("Python", "把網站的原始資料整理成可以分析的表格，再自動產出這幾頁"),
        ("指標設計", "決定要看哪些數字：有多少優惠（供給）、大家用不用（需求）、資料可不可信（品質）、跑不跑得起來（成本）"),
        ("成本分析", "資料庫流量超額時，量出每個功能各用掉多少，先砍最大的那一個"),
        ("資料治理", "優惠來源分等級、過期自動下架，都是從分析結果訂出來的規則"),
        ("圖表", "這頁的圖都是自己畫的，沒用現成套件"),
    ],
    "ml-autofill.html": [
        ("機器學習", "訓練一個看優惠文字、猜三個欄位的模型（scikit-learn）"),
        ("模型評估", "資料分五份輪流測，跟「全部猜最常見那一類」的笨方法比，確定模型真的有學到東西"),
        ("上線判斷", "挑一個門檻，讓自動填的欄位至少九成是對的，其餘留給人填"),
        ("找出做不起來的原因", "做兩個對照實驗，查出兩個欄位做不起來是資料本身的問題，換模型沒用"),
    ],
    "venue-clusters.html": [
        ("分群", "用店家的經緯度，把靠得近、品牌又夠多的店圈成商圈（DBSCAN）"),
        ("加速", "用空間索引找鄰居，21,209 家店從 55.5 秒降到 2.6 秒，才有辦法多試幾組參數"),
        ("驗收", "拿人工圈好的 148 個商圈當標準答案，算自動找到幾成"),
        ("規則", "一個商圈至少三個不同品牌，排掉「同一條街五家同品牌」的假商圈"),
    ],
    "billing-forecast.html": [
        ("財務模型", "把請款、預收訂金、保留款逐期攤開，算出手上的錢到底是賺的還是墊的"),
        ("成本分析", "23 家下包各自的毛利，跟預算版本比差在哪"),
        ("風險", "標出哪幾個月要先墊錢，順便抓出四個帳對不起來的地方"),
        ("去識別化", "公司名換成代號、單據編號拿掉，金額保留原數字"),
    ],
    "sql-report.html": [
        ("SQL", "十一個問題，每一題都附完整查詢；中位數、四分位、相關係數這些 SQLite 沒有的，自己寫"),
        ("資料治理", "優惠來源分等級、多久沒複查、過期自動下架的規則，從這裡的結果訂出來"),
        ("Python", "跑查詢、畫圖、產生這一頁"),
    ],
    "bandary.html": [
        ("指標設計", "聽團不是天天的事，所以不看日活，改看有演出的那一週會不會回來"),
        ("回饋機制", "App 裡的意見回饋表單和滿意度評分，資料存在 Firebase"),
        ("App 開發", "Kotlin、Jetpack Compose、Firebase、Google 日曆串接"),
    ],
    "relatestats.html": [
        ("產品取捨", "為了隱私不讓 App 連網，代價是收不到任何使用資料"),
        ("替代的衡量方式", "改看 Google Play 後台、使用者評論和許願板投票"),
        ("上架法遵", "資料安全申報、無障礙權限說明、隱私權政策三份文件要說法一致"),
        ("App 開發", "Kotlin、Jetpack Compose，所有資料只存在手機裡"),
    ],
    "ops-dashboard.html": [
        ("Excel", "多條件加總公式、圖表、條件格式、下拉選單、情境試算"),
        ("財務分析", "營收、毛利、費用、應收帳款連在一起看，拆出利益差在哪"),
        ("Python", "產生模擬資料和 Excel 檔，再用 Excel 重算核對"),
    ],
    "bi-dashboards.html": [
        ("Power BI", "資料模型與關聯、DAX 量值、條件格式、季度篩選連動"),
        ("Tableau", "發票付款狀態圖、帳齡分析、組儀表板"),
        ("財務分析", "毛利差額拆成賣多賣少和毛利率高低，應收帳款看帳齡"),
        ("Python", "產生模擬資料和兩份專案檔"),
    ],
    "index.html": [
        ("SQL", "從資料庫問問題、算統計"),
        ("Python", "整理資料、訓練模型、自動產生這個網站"),
        ("機器學習", "文字分類、地理位置分群，都跟「什麼都不做」的基準比過"),
        ("指標設計", "先決定看哪些數字，每個數字都要拿得去做決定"),
        ("財務分析", "工程案的請款、現金流和毛利"),
        ("報表工具", "Power BI、Tableau 各做過一個儀表板"),
    ],
}



def code_card(title, rel, note, funcs=None, gh=None):
    """把原始檔裡的關鍵片段直接放進筆記（建置時從檔案抽，不會跟程式脫節）。funcs 給函式名就只抽那幾個。"""
    import ast, html
    src = (HERE.parent / rel).read_text(encoding="utf-8")
    if funcs:
        tree = ast.parse(src); lines = src.splitlines(); parts = []
        for name in funcs:
            n = next(x for x in tree.body if isinstance(x, ast.FunctionDef) and x.name == name)
            parts.append("\n".join(lines[n.lineno - 1:n.end_lineno]))
        code = "\n\n\n".join(parts)
    else:
        code = src.strip()
    url = gh or f"{GH}/birthday-deals/blob/main/{rel}"
    return th.card(title, f"<p>{note}</p><pre><code>{html.escape(code)}</code></pre>"
                          f'<p class="note">檔案：<a href="{url}"><code>{rel}</code> ↗</a></p>')

def tools_card(page):
    rows = TOOLS.get(page)
    if not rows:
        return ""
    body = "".join(
        f'<tr><th scope="row">{th.esc(k)}</th><td>{th.esc(v)}</td></tr>' for k, v in rows)
    return th.card("用到的技能",
                   f'<table class="tools"><tbody>{body}</tbody></table>')


GH = "https://github.com/afortunadofu-bot"

LINKS = {
    "index.html": [
        ("個人網頁", "../"),
        ("小數據所品牌頁", "https://afortunadofu-bot.github.io/celinefubrandpage/"),
        ("壽星日（線上站）", "https://birthdaydeals.celine-fu-work.workers.dev/"),
        ("好康地圖（線上站）", "https://tw-deals.pages.dev/"),
        ("這個站的原始碼", GH + "/birthday-deals/tree/main/analysis"),
    ],
    "birthday-deals.html": [
        ("壽星日（線上站）", "https://birthdaydeals.celine-fu-work.workers.dev/"),
        ("十一題 SQL 報告", "sql-report.html"),
        ("ETL 與查詢的原始碼", GH + "/birthday-deals/tree/main/analysis"),
        ("產品原始碼", GH + "/birthday-deals"),
    ],
    "sql-report.html": [
        ("壽星日（線上站）", "https://birthdaydeals.celine-fu-work.workers.dev/"),
        ("十一支查詢", GH + "/birthday-deals/tree/main/analysis/queries"),
        ("ETL 與分析庫 schema", GH + "/birthday-deals/tree/main/analysis"),
    ],
    "ml-autofill.html": [
        ("Model card（弱點與不該拿它做什麼）", GH + "/birthday-deals/blob/main/ml/MODEL_CARD.md"),
        ("訓練與預測程式", GH + "/birthday-deals/tree/main/ml"),
        ("訓練資料來自壽星日", "https://birthdaydeals.celine-fu-work.workers.dev/"),
    ],
    "venue-clusters.html": [
        ("好康地圖（店家資料來源）", "https://tw-deals.pages.dev/"),
        ("分群與效能對照的程式", GH + "/birthday-deals/tree/main/geo"),
        ("說明與授權（OpenStreetMap ODbL）", GH + "/birthday-deals/blob/main/geo/README.md"),
    ],
    "ops-dashboard.html": [
        ("下載 Excel 檔", "files/ops-dashboard.xlsx"),
        ("Power BI 與 Tableau 儀表板", "bi-dashboards.html"),
        ("機電工程請款預估與現金流", "billing-forecast.html"),
    ],
    "bi-dashboards.html": [
        ("Excel 營運儀表板", "ops-dashboard.html"),
        ("匯出資料與產生專案檔的程式", GH + "/birthday-deals/tree/main/analysis/bi"),
        ("機電工程請款預估與現金流", "billing-forecast.html"),
    ],
    "bandary.html": [
        ("Google Play", "https://play.google.com/store/apps/details?id=com.bandary.app"),
        ("原始碼（公開快照）", GH + "/bandary-app"),
    ],
    "relatestats.html": [
        ("Google Play", "https://play.google.com/store/apps/details?id=com.relatestats.app"),
        ("隱私權政策", "https://afortunadofu-bot.github.io/relatestats-privacy/"),
        ("原始碼", GH + "/RelateStats"),
    ],
}


def links_card(page):
    rows = LINKS.get(page)
    if not rows:
        return ""
    items = "".join(f'<li><a href="{th.esc(u)}">{th.esc(n)}</a></li>' for n, u in rows)
    return th.card("連結", f'<ul class="links">{items}</ul>')


# ─────────────────────── 組裝 ───────────────────────

def main():
    if not DB.exists():
        sys.exit("找不到 analysis.db，先跑 python build_db.py")
    con = sqlite3.connect(DB)
    n_offers = one(con, "select count(*) from offers")
    f = {
        "n_offers": n_offers,
        "commits": 188,
        "first_day": "2026-08",
        "walk_in_pct": round(100 * one(
            con, "select count(*) from offers where membership_cost='free'"
                 " and coalesce(advance_days, 999) = 0") / n_offers),
        "unknown_advance": one(con, "select count(*) from offers where advance_days is null"),
        "official_pct": round(100 * one(
            con, "select count(*) from offers where best_source_tier = 1") / n_offers),
        "stale": one(con, "select cast(julianday('now') - julianday(max(last_checked))"
                          " as integer) from offers"),
        "expired": one(con, "select count(*) from offers where validity_type='fixed'"
                            " and valid_until is not null"
                            " and julianday(valid_until) < julianday('now')"),
        "n_fixed": one(con, "select count(*) from offers where validity_type='fixed'"),
        "data_date": one(con, "select max(last_checked) from offers") or STAMP,
    }
    # 需求面：有 --live 抓回來才有，沒有就讓頁面顯示來源，不要填 0 冒充
    n_demand = one(con, "select count(*) from offer_demand")
    if n_demand:
        f["d_reports"] = f'{one(con, "select coalesce(sum(report_count),0) from offer_demand"):,} 次'
        f["d_success"] = f'{one(con, "select cast(avg(success_rate) as integer) from offer_demand")}%'
        f["d_wishes"] = f'{one(con, "select coalesce(sum(wish_count),0) from offer_demand"):,} 次'
        f["d_comments"] = f'{one(con, "select coalesce(sum(comment_count),0) from offer_demand"):,} 則'
        f["n_reported"] = one(con, "select count(*) from offer_demand"
                                   " where coalesce(report_count,0) > 0")
    else:
        for k in ("d_reports", "d_success", "d_wishes", "d_comments"):
            f[k] = th.pending("站內事件表")
        f["n_reported"] = 0

    DOCS.mkdir(exist_ok=True)
    (DOCS / ".nojekyll").write_text("", encoding="utf-8")
    print("--- 九題報告 ---", flush=True)
    subprocess.run([sys.executable, "-X", "utf8", str(HERE / "report.py")], check=True)
    print("--- 作品集頁面 ---", flush=True)
    pages = {
        "index.html": home(f),
        "birthday-deals.html": birthday_deals(con, f),
        "bandary.html": bandary(),
        "relatestats.html": relatestats(),
    }
    for name, page in (("ml-autofill.html", ml_autofill()),
                       ("venue-clusters.html", venue_clusters()),
                       ("bi-dashboards.html", bi_dashboards()),
                       ("ops-dashboard.html", ops_dashboard())):
        if page:
            pages[name] = page
    for name, doc in pages.items():
        (DOCS / name).write_text(doc, encoding="utf-8")
        print(f"寫好 docs/{name}（{len(doc):,} 字元）")
    write_stats(con, f)
    write_redirects(list(pages) + ["sql-report.html", "billing-forecast.html",
                                   "staffing-model.html"])
    con.close()


if __name__ == "__main__":
    main()
