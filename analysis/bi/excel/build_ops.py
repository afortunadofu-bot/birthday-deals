#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""產生 Excel 營運儀表板 ops-dashboard.xlsx（假設公司，資料全部是模擬的）。

    python build_ops.py <暫存資料夾>   # 產生 → 用 Excel 重算四個月份並檢查錯誤 → 把算好的值寫回檔案

儀表板上的數字、標題都是公式，換月份或把自己的資料貼進「資料_」分頁就會跟著變。
"""
import calendar
import datetime as dt
import os
import random
import sys
from pathlib import Path

import xlsxwriter
from xlsxwriter.utility import xl_col_to_name, xl_rowcol_to_cell as rc

HERE = Path(__file__).resolve().parent
SITE = HERE.parents[3].parent / "celine.fu" / "work"
OUT = SITE / "files" / "ops-dashboard.xlsx"
FONT = "Microsoft JhengHei"
BG, INK, MUTED, LINE = "#F3F5F8", "#1B2A41", "#5E6B7D", "#E3E8EE"
HOT, BLUE, NAVY, GREY = "#E4572E", "#7DAFD8", "#1B5C97", "#C3CCD7"
YEAR, LAST = 2026, 11

# ───────── 模擬資料 ─────────
PROD = {  # 月目標營收(萬)、目標毛利率
    "硬體設備": (800, .22), "軟體訂閱": (500, .72), "專案導入": (450, .38), "維護服務": (250, .55)}
DEPT = {"業務": {"人事": 110, "外包": 0, "廣告行銷": 0, "其他": 20}, "行銷": {"人事": 50, "外包": 10, "廣告行銷": 60, "其他": 0},
        "研發": {"人事": 170, "外包": 20, "廣告行銷": 0, "其他": 10}, "客服營運": {"人事": 70, "外包": 5, "廣告行銷": 0, "其他": 5},
        "管理": {"人事": 50, "外包": 0, "廣告行銷": 0, "其他": 40}}
ACC = ["人事", "外包", "廣告行銷", "其他"]
HEAD = {"業務": 16, "行銷": 7, "研發": 22, "客服營運": 14, "管理": 7}
SEASON = [.9, .8, 1, .98, 1, 1.02, 1, 1, 1.04, 1.06, 1.1, 1.1]
CUST = {"客戶 A": .16, "客戶 B": .13, "客戶 C": .12, "客戶 D": .10, "客戶 E": .09, "客戶 F": .08, "客戶 G": .08,
        "客戶 H": .07, "客戶 I": .06, "客戶 J": .05, "客戶 K": .04, "客戶 L": .02}


def simulate():
    r = random.Random(7)
    rev, exp, inv, hc = [], [], [], []
    for m in range(1, 13):
        t = max(0, m - 3) / 8          # 第一季大致照計畫，之後慢慢偏掉
        n = lambda s: 1 + r.uniform(-s, s)
        act = {"硬體設備": (1 + .24 * t, .22 - .045 * t), "軟體訂閱": (1 - .17 * t, .72 - .01 * t),
               "專案導入": (1 + .03 * t, .38 - .06 * t), "維護服務": (1.02, .55)}
        total = 0
        for p, (tr, tg) in PROD.items():
            target = round(tr * SEASON[m - 1])
            a = c = None
            if m <= LAST:
                a = round(target * act[p][0] * n(.025))
                c = round(a * (1 - act[p][1] * n(.015)))
                total += a
            rev.append([m, p, target, round(target * tg), a, None if a is None else a - c])
        staff = {"業務": 16, "行銷": 7, "研發": 22 - min(5, max(0, m - 3)), "客服營運": 14 - (m > 7), "管理": 7}
        for d, accs in DEPT.items():
            if m <= LAST:
                hc.append([m, d, HEAD[d], staff[d]])
            for a, b in accs.items():
                if not b:
                    continue
                v = None
                if m <= LAST:
                    v = b * n(.02)
                    if a == "人事":
                        v = b * staff[d] / HEAD[d] * n(.01)
                    if d == "研發" and a == "外包":
                        v += 11.5 * (HEAD[d] - staff[d])
                    if a == "廣告行銷":
                        v += 14 * t
                    v = round(v, 1)
                exp.append([m, d, a, b, v])
        if m <= LAST:
            left = total
            for i, (cst, sh) in enumerate(CUST.items()):
                amt = left if i == len(CUST) - 1 else round(total * sh * n(.08))
                left -= amt
                if i == len(CUST) - 1 and amt < 10:      # 尾差太小或變負數時，從最大的客戶挪一點過來
                    inv[-i][4] -= 20 - amt
                    amt = 20
                issue = dt.date(YEAR, m, calendar.monthrange(YEAR, m)[1])
                due = issue + dt.timedelta(60)
                late = r.randint(-12, 0)
                if cst == "客戶 C" and m >= 5:
                    late = 400
                elif cst == "客戶 G" and m >= 6:
                    late = 400
                elif r.random() < .07:
                    late = r.randint(12, 40)
                pay = due + dt.timedelta(late)
                inv.append([f"INV-{m:02d}{i + 1:02d}", cst, issue, due, amt,
                            pay if pay <= dt.date(YEAR, LAST, 30) else None])
    return rev, exp, inv, hc


def build(path, cache=None):
    cache = cache or {}
    rev, exp, inv, hc = simulate()
    wb = xlsxwriter.Workbook(str(path))
    wb.set_properties({"title": "營運儀表板（模擬資料）", "author": "", "comments": "假設公司，資料全部是模擬的"})
    _f = {}

    def F(**k):
        k.setdefault("font_name", FONT)
        k.setdefault("font_size", 10)
        k.setdefault("font_color", INK)
        k.setdefault("valign", "vcenter")
        key = tuple(sorted(k.items()))
        if key not in _f:
            _f[key] = wb.add_format(k)
        return _f[key]

    names = ["儀表板", "改善試算", "使用說明", "計算", "資料_營收", "資料_費用", "資料_應收", "資料_人力"]
    S = {n: wb.add_worksheet(n) for n in names}

    def put(sh, cell, formula, fmt):
        """寫公式；第二輪帶入 Excel 算好的值，沒開 Excel 的預覽也看得到數字"""
        S[sh].write_formula(cell, formula, fmt, cache.get((sh, cell), 0))

    # ── 資料分頁 ──
    def table(sh, heads, rows, fmts, widths, note):
        ws = S[sh]
        ws.write(0, 0, note, F(font_color=MUTED))
        for j, h in enumerate(heads):
            ws.write(2, j, h, F(bold=True, bg_color=NAVY, font_color="#FFFFFF"))
            ws.set_column(j, j, widths[j])
        for i, row in enumerate(rows):
            for j, v in enumerate(row):
                f = F(num_format=fmts[j], font_color="#0000FF") if fmts[j] else F(font_color="#0000FF")
                if v is None:
                    ws.write_blank(3 + i, j, None, f)
                elif isinstance(v, dt.date):
                    ws.write_datetime(3 + i, j, dt.datetime.combine(v, dt.time()), f)
                else:
                    ws.write(3 + i, j, v, f)
        ws.freeze_panes(3, 0)
        ws.autofilter(2, 0, 2 + len(rows), len(heads) - 1)
        ws.set_tab_color(GREY)

    sim = "模擬資料，單位：萬元。藍字是輸入值，直接換成自己公司的資料就能用（公式讀到第 1000 列）。"
    table("資料_營收", ["月份", "產品線", "目標營收", "目標毛利", "實際營收", "實際毛利"], rev, ["0", "", "#,##0", "#,##0", "#,##0", "#,##0"],
          [8, 14, 12, 12, 12, 12], sim)
    table("資料_費用", ["月份", "部門", "科目", "預算", "實際"], exp, ["0", "", "", "#,##0.0", "#,##0.0"], [8, 14, 14, 12, 12], sim)
    table("資料_應收", ["發票", "客戶", "開票日", "到期日", "金額", "收款日"], inv,
          ["", "", "yyyy/m/d", "yyyy/m/d", "#,##0", "yyyy/m/d"], [12, 14, 12, 12, 12, 12], sim + "收款日空白＝還沒收到。")
    table("資料_人力", ["月份", "部門", "編制", "在職"], hc, ["0", "", "0", "0"], [8, 14, 10, 10], sim)

    def nm(n, sh, col):
        wb.define_name(n, f"='{sh}'!${col}$4:${col}$1000")
    for n, sh, col in [("營_月", "資料_營收", "A"), ("營_線", "資料_營收", "B"), ("營_目標", "資料_營收", "C"), ("營_目標毛利", "資料_營收", "D"),
                       ("營_實際", "資料_營收", "E"), ("營_實際毛利", "資料_營收", "F"),
                       ("費_月", "資料_費用", "A"), ("費_部門", "資料_費用", "B"), ("費_科目", "資料_費用", "C"), ("費_預算", "資料_費用", "D"),
                       ("費_實際", "資料_費用", "E"), ("應_客戶", "資料_應收", "B"), ("應_開票", "資料_應收", "C"), ("應_到期", "資料_應收", "D"),
                       ("應_金額", "資料_應收", "E"), ("應_收款", "資料_應收", "F"),
                       ("人_月", "資料_人力", "A"), ("人_部門", "資料_人力", "B"), ("人_編制", "資料_人力", "C"), ("人_在職", "資料_人力", "D")]:
        nm(n, sh, col)

    # ── 計算 ──
    c = S["計算"]
    c.set_tab_color(GREY)
    c.set_column(0, 0, 20)
    c.set_column(1, 12, 13)
    N0, P1, T = F(num_format="#,##0"), F(num_format="0.0%"), F()
    H = F(bold=True, bg_color=LINE)

    def head(r, labels):
        for j, x in enumerate(labels):
            c.write(r - 1, j, x, H)

    def lab(cell, v):
        c.write(cell, v, F(font_color="#0000FF"))
    k = lambda cell, f, fmt=N0: put("計算", cell, f, fmt)
    c.write("A1", "這一頁是中間計算，藍字的產品線、部門、科目名稱要跟資料分頁一致。", F(font_color=MUTED))
    c.write("A2", "看到幾月", T); k("B2", "='儀表板'!$AC$2", F(num_format="0"))
    c.write("A3", "截止日", T); k("B3", f"=EOMONTH(DATE({YEAR},B2,1),0)", F(num_format="yyyy/m/d"))
    wb.define_name("月", "='計算'!$B$2")
    wb.define_name("截止", "='計算'!$B$3")

    # 每月
    head(5, ["月份", "目標營收", "實際營收", "達標"])
    for m in range(1, 13):
        r = 5 + m
        c.write(f"A{r}", f"{m}月", T)
        k(f"B{r}", f"=SUMIFS(營_目標,營_月,{m})")
        k(f"C{r}", f"=IF({m}>月,NA(),SUMIFS(營_實際,營_月,{m}))")
        k(f"D{r}", f"=IF({m}>月,0,IF(C{r}>=B{r},1,0))")
    # 產品線 20-24
    head(19, ["產品線", "目標營收", "目標毛利", "實際營收", "實際毛利", "營收達成", "目標毛利率", "實際毛利率", "毛利差額", "毛利率拉低的錢"])
    for i, p in enumerate(PROD):
        r = 20 + i
        lab(f"A{r}", p)
        for col, src in zip("BCDE", ["營_目標", "營_目標毛利", "營_實際", "營_實際毛利"]):
            k(f"{col}{r}", f'=SUMIFS({src},營_線,$A{r},營_月,"<="&月)')
    c.write("A24", "合計", T)
    for col in "BCDE":
        k(f"{col}24", f"=SUM({col}20:{col}23)")
    for r in range(20, 25):
        k(f"F{r}", f"=IF(B{r}=0,0,D{r}/B{r})", P1); k(f"G{r}", f"=IF(B{r}=0,0,C{r}/B{r})", P1)
        k(f"H{r}", f"=IF(D{r}=0,0,E{r}/D{r})", P1); k(f"I{r}", f"=E{r}-C{r}")
        k(f"J{r}", f"=D{r}*(H{r}-G{r})" if r < 24 else "=SUM(J20:J23)")
    # 部門 28-33
    head(27, ["部門", "預算", "實際", "差額", "超支", "省下", "外包預算", "外包實際", "編制", "在職", "缺人", "外包多花"])
    for i, d in enumerate(DEPT):
        r = 28 + i
        lab(f"A{r}", d)
        k(f"B{r}", f'=SUMIFS(費_預算,費_部門,$A{r},費_月,"<="&月)')
        k(f"C{r}", f'=SUMIFS(費_實際,費_部門,$A{r},費_月,"<="&月)')
        k(f"G{r}", f'=SUMIFS(費_預算,費_部門,$A{r},費_科目,$A$38,費_月,"<="&月)')
        k(f"H{r}", f'=SUMIFS(費_實際,費_部門,$A{r},費_科目,$A$38,費_月,"<="&月)')
        k(f"I{r}", f"=SUMIFS(人_編制,人_部門,$A{r},人_月,月)"); k(f"J{r}", f"=SUMIFS(人_在職,人_部門,$A{r},人_月,月)")
    c.write("A33", "合計", T)
    for col in "BCGHIJ":
        k(f"{col}33", f"=SUM({col}28:{col}32)")
    for r in range(28, 34):
        k(f"D{r}", f"=C{r}-B{r}"); k(f"E{r}", f"=IF(D{r}>0,D{r},0)"); k(f"F{r}", f"=IF(D{r}<0,D{r},0)")
        k(f"K{r}", f"=I{r}-J{r}"); k(f"L{r}", f"=H{r}-G{r}")
    # 科目 37-40
    head(36, ["科目", "預算", "實際", "差額", "超支最多部門的差額"])
    for i, a in enumerate(ACC):
        r = 37 + i
        lab(f"A{r}", a)
        k(f"B{r}", f'=SUMIFS(費_預算,費_科目,$A{r},費_月,"<="&月)'); k(f"C{r}", f'=SUMIFS(費_實際,費_科目,$A{r},費_月,"<="&月)')
        k(f"D{r}", f"=C{r}-B{r}")
        k(f"E{r}", f'=SUMIFS(費_實際,費_科目,$A{r},費_部門,$B$72,費_月,"<="&月)-SUMIFS(費_預算,費_科目,$A{r},費_部門,$B$72,費_月,"<="&月)')
    # 利益橋 44-51
    head(43, ["項目", "金額", "累計", "底", "總數", "增加", "減少", "標籤"])
    br = [("目標利益", "=C24-B33"), ("營收多做", "=(D24-B24)*G24"), ("產品組合", "=SUMPRODUCT(D20:D23,G20:G23)-D24*G24"),
          ("毛利率", "=J24"), ("人事＋外包", "=-(D37+D38)"), ("廣告行銷", "=-D39"), ("其他費用", "=-D40"), ("實際利益", "=E24-C33")]
    for i, (a, f) in enumerate(br):
        r = 44 + i
        c.write(f"A{r}", a, T); k(f"B{r}", f)
        if i in (0, 7):
            k(f"C{r}", f"=B{r}"); k(f"D{r}", "=0"); k(f"E{r}", f"=B{r}"); k(f"F{r}", "=0"); k(f"G{r}", "=0")
            k(f"H{r}", f'=TEXT(B{r},"#,##0")', T)
        else:
            k(f"C{r}", f"=C{r - 1}+B{r}"); k(f"D{r}", f"=MIN(C{r - 1},C{r})"); k(f"E{r}", "=0")
            k(f"F{r}", f"=MAX(B{r},0)"); k(f"G{r}", f"=MAX(-B{r},0)"); k(f"H{r}", f'=TEXT(B{r},"+#,##0;-#,##0;0")', T)
    c.write("A52", "檢查（要是 0）", T); k("B52", "=ROUND(C50-B51,6)")
    # 帳齡 56-60
    head(55, ["帳齡", "金額", "起（天）", "迄（天）"])
    for i, (a, lo, hi) in enumerate([("未到期", -9999, 0), ("1–30 天", 1, 30), ("31–60 天", 31, 60), ("61–90 天", 61, 90), ("超過 90 天", 91, 9999)]):
        r = 56 + i
        c.write(f"A{r}", a, T); c.write(f"C{r}", lo, T); c.write(f"D{r}", hi, T)
        cond = f'應_開票,"<="&截止,應_到期,"<="&(截止-C{r}),應_到期,">="&(截止-D{r})'
        k(f"B{r}", f'=SUMIFS(應_金額,{cond})-SUMIFS(應_金額,{cond},應_收款,"<="&截止)')
    c.write("A61", "應收合計", T); k("B61", "=SUM(B56:B60)")
    c.write("A62", "逾期合計", T); k("B62", "=SUM(B57:B60)")
    # 客戶逾期 F55:H67
    for j, x in enumerate(["客戶", "逾期金額", "排序用"]):
        c.write(54, 5 + j, x, H)
    for i, cu in enumerate(CUST):
        r = 56 + i
        lab(f"F{r}", cu)
        cond = f'應_客戶,$F{r},應_開票,"<="&截止,應_到期,"<"&截止'
        k(f"G{r}", f'=SUMIFS(應_金額,{cond})-SUMIFS(應_金額,{cond},應_收款,"<="&截止)'); k(f"H{r}", f"=G{r}+ROW()/1000000")
    # 找重點 70-
    head(69, ["找出重點", "結果", "金額"])
    pick = [(70, "營收達成最高的產品", "=INDEX(A20:A23,MATCH(MAX(F20:F23),F20:F23,0))", None),
            (71, "毛利率最低的產品", "=INDEX(A20:A23,MATCH(MIN(H20:H23),H20:H23,0))", None),
            (72, "超支最多的部門", "=INDEX(A28:A32,MATCH(MAX(D28:D32),D28:D32,0))", "=MAX(D28:D32)"),
            (73, "它超支最多的科目", "=INDEX(A37:A40,MATCH(MAX(E37:E40),E37:E40,0))", "=MAX(E37:E40)"),
            (74, "利益最大的缺口", "=INDEX(A45:A50,MATCH(MIN(B45:B50),B45:B50,0))", "=MIN(B45:B50)"),
            (75, "毛利率拖累最多的產品", "=INDEX(A20:A23,MATCH(MIN(J20:J23),J20:J23,0))", "=MIN(J20:J23)"),
            (76, "缺人最多的部門", "=INDEX(A28:A32,MATCH(MAX(K28:K32),K28:K32,0))", "=MAX(K28:K32)"),
            (77, "逾期第一名", "=INDEX(F56:F67,MATCH(LARGE(H56:H67,1),H56:H67,0))", "=LARGE(G56:G67,1)"),
            (78, "逾期第二名", "=INDEX(F56:F67,MATCH(LARGE(H56:H67,2),H56:H67,0))", "=LARGE(G56:G67,2)"),
            (79, "毛利率拖累最多：差幾個百分點", "=(INDEX(G20:G23,MATCH(B75,A20:A23,0))-INDEX(H20:H23,MATCH(B75,A20:A23,0)))*100", None),
            (80, "缺人最多部門的外包多花", "=INDEX(L28:L32,MATCH(B76,A28:A32,0))", None),
            (81, "缺一個人，外包每月多花", '=IFERROR(B80/(SUMIFS(人_編制,人_部門,B76,人_月,"<="&月)-SUMIFS(人_在職,人_部門,B76,人_月,"<="&月)),0)', None),
            (82, "自己請一個人，每月人事費", '=IFERROR(SUMIFS(費_預算,費_部門,B76,費_科目,A37,費_月,"<="&月)/SUMIFS(人_編制,人_部門,B76,人_月,"<="&月),0)', None),
            (83, "用外包頂比自己請多付的", '=B80-B82*(SUMIFS(人_編制,人_部門,B76,人_月,"<="&月)-SUMIFS(人_在職,人_部門,B76,人_月,"<="&月))', None)]
    for r, a, f, g in pick:
        c.write(f"A{r}", a, T); k(f"B{r}", f, F(num_format="#,##0.0"))
        if g:
            k(f"C{r}", g)

    # ── 儀表板 ──
    d = S["儀表板"]
    d.hide_gridlines(2)
    d.set_tab_color(HOT)
    d.set_column_pixels(0, 60, 64, F(bg_color=BG))
    d.set_column_pixels(0, 0, 20, F(bg_color=BG))
    for q in range(6):
        d.set_column_pixels(1 + q * 5, 4 + q * 5, 53, F(bg_color=BG))
        d.set_column_pixels(5 + q * 5, 5 + q * 5, 14, F(bg_color=BG))
    hs = [12, 44, 24, 10, 28, 46, 28, 12, 34, 22] + [21] * 12 + [12, 34, 22] + [25] * 9 + [12, 34] + [32] * 3 + [28]
    for i, h in enumerate(hs):
        d.set_row_pixels(i, h, F(bg_color=BG))
    X = lambda q: 1 + q * 5                     # 第 q 張卡的起始欄
    W = dict(bg_color="#FFFFFF")

    def fill(r0, r1, q0, q1):
        for r in range(r0, r1 + 1):
            for col in range(X(q0), X(q1) + 4):
                d.write_blank(r, col, None, F(**W))

    def merge(r, c0, c1, formula, **fmt):
        f = F(**fmt)
        d.merge_range(r, c0, r, c1, "", f)
        if str(formula).startswith("="):
            put("儀表板", rc(r, c0), formula, f)
        else:
            d.write(r, c0, formula, f)

    merge(1, 1, 23, '="營收達成 "&TEXT(計算!F24,"0%")&IF(計算!B51>=計算!B44,"，營業利益也達標","，營業利益卻只有目標的 "&TEXT(計算!B51/計算!B44,"0%"))',
          font_size=22, bold=True, bg_color=BG)
    merge(2, 1, 23, f'="假設公司 {YEAR} 年 1–"&月&" 月累計，單位：萬元。橘色＝要注意的地方。資料全部是模擬的。"', font_size=11, font_color=MUTED, bg_color=BG)
    merge(1, 24, 27, "看到幾月 ▸", font_size=12, font_color=MUTED, align="right", bg_color=BG)
    d.write("AC2", LAST, F(font_size=18, bold=True, align="center", bg_color="#FFF6D6", border=1, border_color="#E2C866", font_color="#0000FF"))
    d.data_validation("AC2", {"validate": "list", "source": [str(i) for i in range(1, LAST + 1)],
                              "input_title": "換月份", "input_message": "選 1–11，整頁一起更新"})
    kp = [("營收達成率", "=計算!F24", "0%", '="目標 "&TEXT(計算!B24,"#,##0")&"，實際 "&TEXT(計算!D24,"#,##0")', "<1"),
          ("營業利益達成率", "=計算!B51/計算!B44", "0%", '="目標 "&TEXT(計算!B44,"#,##0")&"，實際 "&TEXT(計算!B51,"#,##0")', "<1"),
          ("毛利率", "=計算!H24", "0.0%", '="目標 "&TEXT(計算!G24,"0.0%")&"，差 "&TEXT((計算!H24-計算!G24)*100,"+0.0;-0.0")&" 個百分點"', "gm"),
          ("費用用掉預算的", "=計算!C33/計算!B33", "0%", '=IF(計算!D33>0,"超支 ","省下 ")&TEXT(ABS(計算!D33),"#,##0")', ">1"),
          ("應收帳款逾期占比", "=計算!B62/計算!B61", "0%", '="應收 "&TEXT(計算!B61,"#,##0")&"，逾期 "&TEXT(計算!B62,"#,##0")', ">.1"),
          ("人力到位率", "=計算!J33/計算!I33", "0%", '="編制 "&計算!I33&" 人，缺 "&計算!K33&" 人"', "<.95")]
    for q, (t, f, nf, note, rule) in enumerate(kp):
        x = X(q)
        merge(4, x, x + 3, t, font_size=11, font_color=MUTED, indent=1, **W)
        merge(5, x, x + 3, f, font_size=26, bold=True, num_format=nf, align="left", indent=1, **W)
        merge(6, x, x + 3, note, font_size=10, font_color=MUTED, indent=1, valign="top", **W)
        cell = rc(5, x, True, True)
        crit = f"={cell}<計算!$G$24-0.005" if rule == "gm" else f"={cell}{rule}"
        d.conditional_format(5, x, 5, x, {"type": "formula", "criteria": crit, "format": wb.add_format({"font_color": HOT})})

    def section(r, q0, q1, title, sub):
        merge(r, X(q0), X(q1) + 3, title, font_size=14, bold=True, indent=1, **W)
        merge(r + 1, X(q0), X(q1) + 3, sub, font_size=10, font_color=MUTED, indent=1, valign="top", **W)

    fill(10, 21, 0, 2); fill(10, 21, 3, 5); fill(25, 33, 0, 1); fill(25, 33, 2, 3); fill(25, 33, 4, 5)
    section(8, 0, 2, '="營收 "&月&" 個月裡有 "&SUM(計算!D6:D17)&" 個月達標"', "長條＝實際，黑線＝目標")
    section(8, 3, 5, '=IF(計算!B51>=計算!B44,"利益比目標多 ","利益比目標少 ")&TEXT(ABS(計算!B51-計算!B44),"#,##0")&" 萬，拉低最多的是「"&計算!B74&"」"',
            "從目標走到實際。產品組合＝低毛利的賣多、高毛利的賣少")
    section(23, 0, 1, '=IF(計算!B70=計算!B71,"賣最超標的「"&計算!B70&"」，毛利率最低","「"&計算!B70&"」達成最高，「"&計算!B71&"」毛利率最低")', "各產品線的營收達成與毛利")
    section(23, 2, 3, '="「"&計算!B72&"」超支最多，主要是"&計算!B73', "各部門費用跟預算的差額")
    section(23, 4, 5, '=IF(計算!B62<1,"目前沒有逾期帳款","逾期有 "&TEXT((計算!C77+計算!C78)/計算!B62,"0%")&" 是"&計算!B77&"、"&計算!B78&" 欠的")', "應收帳款依逾期天數分")

    # 產品線表格
    cols = [(1, 2, "產品線", "left"), (3, 4, "營收達成", "right"), (5, 7, "毛利率", "right"), (8, 9, "毛利差額", "right")]
    for a, b, t, al in cols:
        merge(25, a, b, t, font_color=MUTED, align=al, bottom=1, bottom_color=LINE, indent=1, **W)
    for i in range(5):
        r, s = 26 + i, 20 + i
        bold = i == 4
        base = dict(font_size=11, bold=bold, **W)
        if i == 3:
            base.update(bottom=1, bottom_color=LINE)
        merge(r, 1, 2, f"=計算!A{s}", align="left", indent=1, **base)
        merge(r, 3, 4, f"=計算!F{s}", num_format="0%", align="right", indent=1, **base)
        merge(r, 5, 7, f'=TEXT(計算!H{s},"0.0%")&"（"&TEXT((計算!H{s}-計算!G{s})*100,"+0.0;-0.0;0.0")&"）"', align="right", indent=1, **base)
        merge(r, 8, 9, f"=計算!I{s}", num_format="+#,##0;-#,##0;0", align="right", indent=1, **base)
        d.conditional_format(r, 3, r, 3, {"type": "formula", "criteria": f"=$D${r + 1}<0.95", "format": wb.add_format({"font_color": HOT})})
        d.conditional_format(r, 5, r, 5, {"type": "formula", "criteria": f"=計算!$H${s}<計算!$G${s}-0.015", "format": wb.add_format({"font_color": HOT})})
        d.conditional_format(r, 8, r, 8, {"type": "formula", "criteria": f"=$I${r + 1}<0", "format": wb.add_format({"font_color": HOT})})
    merge(32, 1, 9, "毛利率括號裡是跟目標差幾個百分點", font_color=MUTED, indent=1, **W)

    AX = {"num_font": {"name": FONT, "size": 10, "color": MUTED}, "line": {"color": LINE}, "major_tick_mark": "none"}
    HIDE = {"visible": False, "major_gridlines": {"visible": False}}

    def style(ch, w, h):
        ch.set_legend({"none": True}); ch.set_chartarea({"border": {"none": True}, "fill": {"color": "#FFFFFF"}})
        ch.set_plotarea({"fill": {"none": True}}); ch.set_size({"width": w, "height": h})
    LB = lambda color=INK, **e: {"value": True, "font": {"name": FONT, "size": 10, "color": color}, **e}

    a = wb.add_chart({"type": "column"})
    a.add_series({"categories": "=計算!$A$6:$A$17", "values": "=計算!$C$6:$C$17", "fill": {"color": BLUE}, "gap": 45,
                  "data_labels": LB(num_format="#,##0;;", position="inside_base")})
    ln = wb.add_chart({"type": "line"})
    ln.add_series({"categories": "=計算!$A$6:$A$17", "values": "=計算!$B$6:$B$17", "line": {"color": INK, "width": 2}})
    a.combine(ln)
    a.set_x_axis(AX); a.set_y_axis({**HIDE, "min": 0}); a.show_na_as_empty_cell()
    style(a, 660, 250)
    d.insert_chart(10, 1, a, {"x_offset": 6, "y_offset": 0, "object_position": 2})

    b = wb.add_chart({"type": "column", "subtype": "stacked"})
    cat = "=計算!$A$44:$A$51"
    lbl = lambda rows: [{"value": f"=計算!$H${r}"} if r in rows else {"delete": True} for r in range(44, 52)]
    b.add_series({"categories": cat, "values": "=計算!$D$44:$D$51", "fill": {"none": True}, "border": {"none": True}, "gap": 40})
    for col, color in (("E", NAVY), ("F", BLUE), ("G", HOT)):
        b.add_series({"categories": cat, "values": f"=計算!${col}$44:${col}$51", "fill": {"color": color}})
    top = wb.add_chart({"type": "line"})
    top.add_series({"categories": cat, "values": "=計算!$I$44:$I$51", "line": {"none": True}, "marker": {"type": "none"},
                    "data_labels": LB(position="above", custom=[{"value": f"=計算!$H${r}"} for r in range(44, 52)])})
    c.write("I43", "標籤高度", H)
    for r in range(44, 52):
        k(f"I{r}", f"=D{r}+E{r}+F{r}+G{r}")
    b.combine(top)
    b.set_x_axis(AX); b.set_y_axis({**HIDE, "min": 0})
    style(b, 660, 250)
    d.insert_chart(10, X(3), b, {"x_offset": 6, "y_offset": 0, "object_position": 2})

    e = wb.add_chart({"type": "bar"})
    for col, color in (("E", HOT), ("F", GREY)):
        e.add_series({"categories": "=計算!$A$28:$A$32", "values": f"=計算!${col}$28:${col}$32", "fill": {"color": color}, "gap": 45, "overlap": 100,
                      "data_labels": LB(num_format="+#,##0;-#,##0;;", position="outside_end")})
    e.set_y_axis({**AX, "reverse": True, "label_position": "low", "major_gridlines": {"visible": False}}); e.set_x_axis(HIDE)
    style(e, 432, 222)
    d.insert_chart(25, X(2), e, {"x_offset": 6, "y_offset": 0, "object_position": 2})

    g = wb.add_chart({"type": "column"})
    g.add_series({"categories": "=計算!$A$56:$A$60", "values": "=計算!$B$56:$B$60", "gap": 45, "fill": {"color": GREY},
                  "points": [{"fill": {"color": GREY}}, {"fill": {"color": "#F6C1AF"}}, {"fill": {"color": "#F6C1AF"}}, {"fill": {"color": HOT}}, {"fill": {"color": HOT}}],
                  "data_labels": LB(num_format="#,##0")})
    g.set_x_axis(AX); g.set_y_axis({**HIDE, "min": 0})
    style(g, 432, 222)
    d.insert_chart(25, X(4), g, {"x_offset": 6, "y_offset": 0, "object_position": 2})

    # 要決定的三件事
    merge(35, 1, X(3) + 3, "這個月要決定的三件事", font_size=14, bold=True, indent=1, **W)
    d.write_blank(35, X(3) + 4, None, F(**W))
    merge(35, X(4), X(4) + 3, "影響金額（萬）", font_color=MUTED, align="right", indent=1, **W)
    d.write_blank(35, X(4) + 4, None, F(**W))
    merge(35, X(5), X(5) + 3, "誰來決定", font_color=MUTED, indent=2, **W)
    todo = [('=IF(計算!C75<-0.5,"「"&計算!B75&"」毛利率比目標低 "&TEXT(計算!B79,"0.0")&" 個百分點，要不要調報價、停掉折扣","各產品線毛利率都守住了")', "=MAX(-計算!C75,0)", "業務主管"),
            ('=IF(計算!C76>0,"「"&計算!B76&"」缺 "&計算!C76&" 人，用外包頂每人每月要 "&TEXT(計算!B81,"0.0")&" 萬，自己請只要 "&TEXT(計算!B82,"0.0")&" 萬，要不要補人","目前沒有缺人的部門")', "=MAX(計算!B83,0)*(計算!C76>0)", "部門主管、人資"),
            ('=IF(計算!B62>=1,計算!B77&"、"&計算!B78&" 逾期未付，卡住的是現金，要不要先停止出貨、改成預付","目前沒有逾期帳款")', "=IF(計算!B62>=1,計算!C77+計算!C78,0)", "財務、業務主管")]
    for i, (t, amt, who) in enumerate(todo):
        r = 36 + i
        z = dict(font_size=11, top=1, top_color=LINE, **W)
        merge(r, 1, X(3) + 3, t, indent=1, **z)
        d.write_blank(r, X(3) + 4, None, F(**z))
        merge(r, X(4), X(4) + 3, amt, num_format="#,##0", align="right", indent=1, **{**z, "bold": True})
        d.write_blank(r, X(4) + 4, None, F(**z))
        merge(r, X(5), X(5) + 3, who, indent=2, **z)
    d.set_landscape(); d.set_paper(9); d.fit_to_pages(1, 1); d.print_area(0, 0, 39, 30); d.set_margins(.2, .2, .2, .2)
    d.freeze_panes(3, 0)

    # ── 改善試算 ──
    w = S["改善試算"]
    w.hide_gridlines(2); w.set_tab_color(HOT)
    w.set_column_pixels(0, 0, 20); w.set_column_pixels(1, 1, 330); w.set_column_pixels(2, 3, 120); w.set_column_pixels(4, 4, 470)
    ww = lambda cell, v, **f: w.write(cell, v, F(**f))
    wp = lambda cell, f, **fm: put("改善試算", cell, f, F(**fm))
    w.set_row_pixels(1, 40)
    wp("B2", '="照下面的假設做，每個月利益可以多 "&TEXT(C15,"#,##0")&" 萬"&IF(C16>=1,"，補上缺口的 "&TEXT(C15/C16,"0%"),"")', font_size=20, bold=True)
    ww("B3", "黃底是可以改的假設，其他都會自動重算。數字以儀表板選的月份為準。", font_color=MUTED)
    for j, x in enumerate(["假設", "數值", "單位", "說明"]):
        w.write(4, 1 + j, x, F(bold=True, bg_color=NAVY, font_color="#FFFFFF"))
    yel = dict(bg_color="#FFF6D6", font_color="#0000FF", border=1, border_color=LINE, align="right")
    for r, (t, v, nf, u, note) in enumerate([
            ("拖累最多的產品，毛利率拉回", 2, "0.0", "百分點", '="目前「"&計算!B75&"」比目標低 "&TEXT(計算!B79,"0.0")&" 個百分點"'),
            ("缺人最多的部門，補回", 3, "0", "人", '="目前「"&計算!B76&"」缺 "&計算!C76&" 人"'),
            ("前兩大欠款客戶，收回", .6, "0%", "比例", '="目前"&計算!B77&"、"&計算!B78&" 合計欠 "&TEXT(計算!C77+計算!C78,"#,##0")&" 萬"'),
            ("超支最多的部門以外，費用壓回預算", .5, "0%", "超支的比例", '="其他部門合計超支 "&TEXT(SUM(計算!E28:E32)-計算!C72,"#,##0")&" 萬"')], 6):
        ww(f"B{r}", t, font_size=11); w.write(f"C{r}", v, F(num_format=nf, **yel)); ww(f"D{r}", u, font_color=MUTED); wp(f"E{r}", note, font_color=MUTED)
    for j, x in enumerate(["每個月的效果", "萬元", "", "怎麼算"]):
        w.write(10, 1 + j, x, F(bold=True, bg_color=NAVY, font_color="#FFFFFF"))
    for r, (t, f, note) in enumerate([
            ("毛利率拉回", "=INDEX(計算!D20:D23,MATCH(計算!B75,計算!A20:A23,0))/月*C6/100", "這個產品平均每月營收 × 拉回的百分點"),
            ("補人、減少外包", "=IF(計算!C76>0,MIN(C7,計算!C76)*(計算!B81-計算!B82),0)",
             "每少一人平均多花的外包費 − 一個人的人事費"),
            ("費用壓回預算", "=(SUM(計算!E28:E32)-計算!C72)/月*C9", "其他部門每月平均超支 × 壓回比例")], 12):
        ww(f"B{r}", t, font_size=11); wp(f"C{r}", f, num_format="#,##0.0;-#,##0.0;0", font_size=11, align="right"); ww(f"E{r}", note, font_color=MUTED)
    ww("B15", "每月利益合計", font_size=11, bold=True, top=1); wp("C15", "=SUM(C12:C14)", num_format="#,##0.0;-#,##0.0;0", font_size=11, bold=True, top=1, align="right")
    ww("B16", "目前平均每月少賺", font_size=11); wp("C16", "=MAX(0,計算!B44-計算!B51)/月", num_format="#,##0.0", font_size=11, align="right")
    ww("B17", "另外一次收回的現金", font_size=11, bold=True); wp("C17", "=(計算!C77+計算!C78)*C8", num_format="#,##0", font_size=11, bold=True, align="right")
    ww("E17", "收款改善的是現金，不會增加利益，所以分開算", font_color=MUTED)
    h = wb.add_chart({"type": "bar"})
    h.add_series({"categories": "=改善試算!$B$12:$B$14", "values": "=改善試算!$C$12:$C$14", "fill": {"color": BLUE}, "gap": 50, "data_labels": LB(num_format="#,##0.0")})
    h.set_y_axis({**AX, "reverse": True, "major_gridlines": {"visible": False}}); h.set_x_axis(HIDE); style(h, 1040, 200)
    w.insert_chart(18, 1, h, {"object_position": 2})
    w.set_landscape(); w.set_paper(9); w.fit_to_pages(1, 1); w.print_area(0, 0, 28, 4)

    # ── 使用說明 ──
    u = S["使用說明"]
    u.hide_gridlines(2); u.set_column_pixels(0, 0, 20); u.set_column_pixels(1, 1, 130); u.set_column_pixels(2, 5, 220)
    u.write("B2", "換成自己公司的資料", F(font_size=18, bold=True))
    for i, t in enumerate(["1. 把四張「資料_」分頁的藍字換成自己的資料，欄位順序不要動，單位一致就好。",
                           "2. 「計算」分頁的藍字（產品線、部門、科目、客戶名稱）改成跟資料一樣的名稱。",
                           "3. 回到「儀表板」選月份，數字、圖和標題都會跟著變。",
                           "4. 資料全部是模擬的，不是任何一家真實公司的數字。"]):
        u.write(3 + i, 1, t, F(font_size=11))
    for j, x in enumerate(["產業", "產品線換成", "部門換成", "應收帳款換成", "最常想問的事"]):
        u.write(8, 1 + j, x, F(bold=True, bg_color=NAVY, font_color="#FFFFFF"))
    for i, row in enumerate([("零售、餐飲", "品類或門市", "門市、總部", "供應商帳款或庫存天數", "哪幾家店業績好卻不賺錢"),
                             ("工程、營造", "工程案", "工務所", "業主計價款", "哪個案子追加成本沒請到款"),
                             ("軟體、訂閱", "方案", "產品、業務、客服", "年約應收", "新客補不補得上流失"),
                             ("製造", "產品系列", "產線", "客戶貨款", "接單變多，毛利為什麼變薄"),
                             ("行銷、顧問", "客戶專案", "各組別", "專案尾款", "哪些案子投入的人力超過報價")]):
        for j, x in enumerate(row):
            u.write(9 + i, 1 + j, x, F(font_size=11, bottom=1, bottom_color=LINE, text_wrap=True))
    d.activate()
    wb.close()


def excel(path, months=(11,)):
    """用真的 Excel 重算，回傳公式的值；順便檢查錯誤"""
    import win32com.client as w32
    x = w32.DispatchEx("Excel.Application")
    x.Visible = False
    x.DisplayAlerts = False
    try:
        wb = x.Workbooks.Open(str(path), ReadOnly=True)
        out = {}
        for m in months:
            wb.Sheets("儀表板").Range("AC2").Value = m
            x.CalculateFull()
            vals, errs = {}, []
            for n in ("儀表板", "計算", "改善試算"):
                rg = wb.Sheets(n).UsedRange
                r0, c0 = rg.Row, rg.Column
                V, Fm = rg.Value2, rg.Formula
                for i, row in enumerate(Fm):
                    for j, f in enumerate(row):
                        if isinstance(f, str) and f.startswith("="):
                            v = V[i][j]
                            cell = rc(r0 - 1 + i, c0 - 1 + j)
                            if isinstance(v, int) and v < -2146826200:
                                if not (n == "計算" and cell.startswith("C")):
                                    errs.append((n, cell, f))
                                v = "#N/A"
                            vals[(n, cell)] = v
            out[m] = (vals, errs)
        wb.Close(False)
        return out
    finally:
        x.Quit()


if __name__ == "__main__":
    OUT.parent.mkdir(exist_ok=True)
    tmp = Path(sys.argv[1])
    build(tmp / "pass1.xlsx")
    res = excel(tmp / "pass1.xlsx", (1, 4, 8, 11))
    for m, (v, e) in res.items():
        print(m, v[("儀表板", "B2")], "｜檢查", v[("計算", "B52")], "｜錯誤", e[:5])
    v = res[11][0]
    print([v[("計算", f"B{r}")] for r in range(80, 84)], [v[("改善試算", x)] for x in ("B2", "C12", "C13", "C14", "C16", "C17")])
    build(OUT, v)
    print("\n寫好", OUT)
    sys.stdout.flush()
    os._exit(0)            # Excel 的 COM 物件在正常收尾時會卡很久，檔案都寫完了就直接結束
