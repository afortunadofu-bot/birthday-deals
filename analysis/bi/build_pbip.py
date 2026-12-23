"""產生公司營運的 Power BI 專案（PBIP）：語意模型 + 一頁報表。主題：毛利率從哪個月、哪個產品開始掉。

假設公司，資料全部是模擬的，跟 Excel 營運儀表板同一份。先跑 export_ops.py 產生 ops_data/*.csv，
再跑這支，用 Power BI Desktop 打開 powerbi/company_ops.pbip。
"""
import json
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "ops_data"
OUT = HERE / "powerbi"
NAME = "company_ops"

S, I, D = "string", "int64", "double"
# 資料表: (CSV, 欄位)
TABLES = {
    "營收": ("revenue", [("月", I), ("產品線", S), ("目標營收", D), ("目標毛利", D), ("實際營收", D), ("實際毛利", D)]),
    "費用": ("expense", [("月", I), ("部門", S), ("科目", S), ("預算", D), ("實際", D)]),
    "人力": ("headcount", [("月", I), ("部門", S), ("編制", I), ("在職", I)]),
    "月份": ("months", [("月", I), ("月份", S), ("季", S)]),
}
MTYPE = {S: "type text", I: "Int64.Type", D: "type number"}
T = "營收"  # 量值都放這張表


def rd(col, *accounts):
    """研發部門的人事、外包"""
    acc = ", ".join(f'"{a}"' for a in accounts)
    return f"""CALCULATE ( SUM ( '費用'[{col}] ), '費用'[部門] = "研發", '費用'[科目] IN {{ {acc} }} )"""


MEASURES = {
    "營收達成": ("DIVIDE ( SUM ( '營收'[實際營收] ), SUM ( '營收'[目標營收] ) )", "0%"),
    "實際利益": ("SUM ( '營收'[實際毛利] ) - SUM ( '費用'[實際] )", "#,0"),
    "目標利益": ("SUM ( '營收'[目標毛利] ) - SUM ( '費用'[預算] )", "#,0"),
    "利益達成": ("DIVIDE ( [實際利益], [目標利益] )", "0%"),
    "實際毛利率": ("DIVIDE ( SUM ( '營收'[實際毛利] ), SUM ( '營收'[實際營收] ) )", "0.0%"),
    "目標毛利率": ("DIVIDE ( SUM ( '營收'[目標毛利] ), SUM ( '營收'[目標營收] ) )", "0.0%"),
    "毛利率差": ("( [實際毛利率] - [目標毛利率] ) * 100", "0.0;-0.0;0.0"),
    # 毛利差額拆兩半：賣多賣少，和每賣一元賺多少
    "賣多賣少": ("SUMX ( VALUES ( '營收'[產品線] ), CALCULATE ( ( SUM ( '營收'[實際營收] ) - SUM ( '營收'[目標營收] ) ) * [目標毛利率] ) )",
             "+#,0;-#,0;0"),
    "毛利率高低": ("SUMX ( VALUES ( '營收'[產品線] ), CALCULATE ( SUM ( '營收'[實際毛利] ) - SUM ( '營收'[實際營收] ) * [目標毛利率] ) )",
              "+#,0;-#,0;0"),
    "研發人事": (rd("實際", "人事"), "#,0"),
    "研發外包": (rd("實際", "外包"), "#,0"),
    "研發多花": (rd("實際", "人事", "外包") + " - " + rd("預算", "人事", "外包"), "+#,0;-#,0;0"),
    "研發每月預算": ("DIVIDE ( " + rd("預算", "人事", "外包") + ", DISTINCTCOUNT ( '費用'[月] ) )", "#,0"),
    "差距底色": ('VAR g = [毛利率差] RETURN SWITCH ( TRUE (), g <= -4, "#E4572E", g <= -2.5, "#F08F72", g <= -1, "#F6C1AF", "#F3F5F8" )', None),
    "差距字色": ('IF ( [毛利率差] <= -4, "#FFFFFF", "#1B2A41" )', None),
}


def m_expr(csv, cols):
    path = str(DATA / f"{csv}.csv").replace('"', '""')
    conv = ", ".join(f'{{"{c}", {MTYPE[t]}}}' for c, t in cols)
    return [
        "let",
        f'    Source = Csv.Document(File.Contents("{path}"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),',
        "    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),",
        # 檔案開頭的 BOM 可能黏在第一個欄名上
        '    Names = Table.TransformColumnNames(Headers, each Text.Trim(Text.Replace(_, Character.FromNumber(65279), ""))),',
        f'    Final = Table.TransformColumnTypes(Names, {{{conv}}}, "en-US")',
        "in",
        "    Final",
    ]


def model():
    tables = []
    for t, (csv, cols) in TABLES.items():
        tcols = []
        for c, ty in cols:
            col = {"name": c, "dataType": ty, "sourceColumn": c, "summarizeBy": "none"}
            if c == "月份":
                col["sortByColumn"] = "月"
            if t != "月份" and c == "月":
                col["isHidden"] = True
            tcols.append(col)
        tab = {"name": t, "columns": tcols,
               "partitions": [{"name": t, "mode": "import",
                               "source": {"type": "m", "expression": m_expr(csv, cols)}}]}
        if t == T:
            tab["measures"] = [{"name": n, "expression": e, **({"formatString": f} if f else {})}
                               for n, (e, f) in MEASURES.items()]
        tables.append(tab)
    return {
        "compatibilityLevel": 1567,
        "model": {
            "culture": "zh-TW",
            "defaultPowerBIDataSourceVersion": "powerBI_V3",
            "tables": tables,
            "relationships": [{"name": f"m_{i}", "fromTable": t, "fromColumn": "月", "toTable": "月份", "toColumn": "月"}
                              for i, t in enumerate(("營收", "費用", "人力"))],
            "annotations": [{"name": "PBI_QueryOrder", "value": json.dumps(list(TABLES), ensure_ascii=False)}],
        },
    }


# ---------- 報表（PBIR 格式：每頁、每個圖表各一個 JSON） ----------
SCH = "https://developer.microsoft.com/json-schemas/fabric/item/report"
THEME = "CY26SU11"
PAGE = "overview"
W, H = 1280, 860
INK, MUTED, LINE, BG = "#1B2A41", "#5E6B7D", "#E3E8EE", "#F3F5F8"
HOT, HOT2, GREY, GREY2 = "#E4572E", "#F6C1AF", "#A9B4C2", "#DCE2E9"
FONT = "Microsoft JhengHei UI"
CUSTOM = "CompanyOps.json"


def lit(v):
    return {"expr": {"Literal": {"Value": v}}}


def txt(v):
    return lit("'" + v.replace("'", "''") + "'")


def num(v):
    return lit(f"{v}D")


def color(c):
    return {"solid": {"color": txt(c)}}


def fld(tbl, kind, prop):
    return {kind: {"Expression": {"SourceRef": {"Entity": tbl}}, "Property": prop}}


YES, NO = lit("true"), lit("false")
one = lambda **p: [{"properties": p}]


def card_box(title=None, sub=None):
    """白底圓角卡片；標題寫結論，副標寫怎麼看。"""
    o = {"background": one(show=YES, color=color("#FFFFFF"), transparency=num(0)),
         "border": one(show=YES, color=color(LINE), radius=num(10)),
         "dropShadow": one(show=NO), "visualHeader": one(show=NO),
         "padding": one(top=num(10), bottom=num(6), left=num(16), right=num(16)),
         "title": one(show=NO)}
    if title:
        o["title"] = one(show=YES, text=txt(title), fontSize=num(15), bold=YES,
                         fontColor=color(INK), fontFamily=txt(FONT), titleWrap=YES)
    if sub:
        o["subTitle"] = one(show=YES, text=txt(sub), fontSize=num(11), fontColor=color(MUTED),
                            fontFamily=txt(FONT), titleWrap=YES)
    return o


def visual(name, vtype, pos, roles, box, objects=None, sort=None):
    qs = {}
    for role, items in roles.items():
        projs = []
        for tbl, kind, prop in items:
            p = {"field": fld(tbl, kind, prop), "queryRef": f"{tbl}.{prop}", "nativeQueryRef": prop}
            if kind == "Column":
                p["active"] = True
            projs.append(p)
        qs[role] = {"projections": projs}
    q = {"queryState": qs}
    if sort:
        q["sortDefinition"] = {"sort": [{"field": fld(T, "Measure", sort), "direction": "Descending"}],
                               "isDefaultSort": True}
    return name, pos, {"visualType": vtype, "query": q, "drillFilterOtherVisuals": True,
                       "visualContainerObjects": box, "objects": objects or {}}


def textbox(name, pos, runs):
    tr = [{"value": t, "textStyle": {"fontSize": sz, "color": c, "fontFamily": FONT,
                                      **({"fontWeight": "bold"} if bold else {})}} for t, sz, c, bold in runs]
    return name, pos, {"visualType": "textbox", "drillFilterOtherVisuals": True,
                       "objects": {"general": [{"properties": {"paragraphs": [{"textRuns": tr}]}}]},
                       "visualContainerObjects": {"background": one(show=NO), "border": one(show=NO),
                                                  "visualHeader": one(show=NO)}}


def series(m, **p):
    return {"properties": p, "selector": {"metadata": f"{T}.{m}"}}


def cat_axis(size=12):
    return one(show=YES, showAxisTitle=NO, fontSize=num(size), labelColor=color(INK), fontFamily=txt(FONT),
               maxMarginFactor=num(45), innerPadding=num(32))


HIDE_Y = one(show=NO, showAxisTitle=NO, gridlineShow=NO)
LEGEND = one(show=YES, position=txt("Top"), showTitle=NO, fontSize=num(11), labelColor=color(MUTED),
             fontFamily=txt(FONT))


def visuals():
    M = lambda m: (T, "Measure", m)
    MONTH = ("月份", "Column", "月份")
    lab = lambda **k: one(show=YES, fontSize=num(11), color=color(INK), fontFamily=txt(FONT), **k)
    vs = [
        textbox("title", (14, 6, 850, 52), [("營收達標，毛利率卻從 4 月開始一路往下掉", "22pt", INK, True)]),
        textbox("subtitle", (14, 48, 850, 36),
                [("假設公司 2026 年 1–11 月，單位：萬元，資料全部是模擬的　", "12pt", MUTED, False),
                 ("■", "12pt", HOT, True), (" 橘色＝要注意的地方", "12pt", MUTED, False)]),
        visual("quarter", "slicer", (884, 18, 376, 56), {"Values": [("月份", "Column", "季")]},
               {**card_box(), "padding": one(top=num(6), bottom=num(4), left=num(6), right=num(6))},
               {"data": one(mode=txt("Basic")), "general": one(orientation=num(1)), "header": one(show=NO),
                "selection": one(selectAllCheckboxEnabled=NO, singleSelect=NO),
                "items": one(textSize=num(11), fontColor=color(INK), background=color("#FFFFFF"),
                             fontFamily=txt(FONT))}),
    ]
    cards = [("營收達成", "營收達成率", INK), ("利益達成", "營業利益達成率", HOT),
             ("毛利率差", "毛利率比目標差幾個百分點", HOT), ("研發多花", "研發比預算多花（萬）", HOT)]
    for i, (m, t, c) in enumerate(cards):
        vs.append(visual(f"card{i}", "cardVisual", (20 + i * 313, 88, 301, 92), {"Data": [M(m)]},
                         {**card_box(), "padding": one(top=num(2), bottom=num(0), left=num(8), right=num(8))},
                         {"value": [{"properties": dict(fontSize=num(26), bold=YES, fontColor=color(c),
                                                        fontFamily=txt(FONT), labelDisplayUnits=num(1),
                                                        horizontalAlignment=txt("left")),
                                     "selector": {"id": "default"}}],
                          "label": [{"properties": dict(show=YES, text=txt(t), fontSize=num(12),
                                                        fontColor=color(MUTED), fontFamily=txt(FONT),
                                                        position=txt("belowValue"),
                                                        horizontalAlignment=txt("left")),
                                     "selector": {"metadata": f"{T}.{m}"}}],
                          "outline": [{"properties": {"show": NO}, "selector": {"id": "default"}}]}))
    cell = {"data": [{"dataViewWildcard": {"matchingOption": 1}}], "metadata": f"{T}.毛利率差"}
    by = lambda m: {"solid": {"color": {"expr": fld(T, "Measure", m)}}}
    vs += [
        visual("margin", "lineChart", (20, 190, 615, 334), {"Category": [MONTH], "Y": [M("實際毛利率"), M("目標毛利率")]},
               card_box("3 月還有 42.2%，11 月只剩 35.3%", "每月毛利率；灰線＝目標 42.2%，縱軸從 34% 開始"),
               {"categoryAxis": cat_axis(11), "legend": one(show=NO),
                "valueAxis": one(show=NO, start=num(0.34), end=num(0.435), gridlineShow=NO, showAxisTitle=NO),
                "lineStyles": one(strokeWidth=num(3), showMarker=YES, markerSize=num(6))
                + [series("目標毛利率", strokeWidth=num(2), showMarker=NO)],
                "dataPoint": [series("實際毛利率", fill=color(HOT)), series("目標毛利率", fill=color(GREY))],
                "labels": lab(labelPrecision=num(1)) + [series("實際毛利率", showSeries=YES),
                                                        series("目標毛利率", showSeries=NO)]}),
        visual("heat", "pivotTable", (645, 190, 615, 334),
               {"Rows": [(T, "Column", "產品線")], "Columns": [MONTH], "Values": [M("毛利率差")]},
               card_box("硬體和專案導入一路變差，另外兩條守得住", "毛利率跟目標差幾個百分點，負數是比目標低"),
               {"grid": one(gridVertical=YES, gridVerticalColor=color("#FFFFFF"), gridVerticalWeight=num(3),
                            gridHorizontal=YES, gridHorizontalColor=color("#FFFFFF"), gridHorizontalWeight=num(3),
                            rowPadding=num(13), outlineWeight=num(0), textSize=num(11)),
                "columnHeaders": one(fontSize=num(10), fontColor=color(MUTED), backColor=color("#FFFFFF"),
                                     fontFamily=txt(FONT), alignment=txt("Center"), autoSizeColumnWidth=NO),
                "rowHeaders": one(fontSize=num(12), fontColor=color(INK), backColor=color("#FFFFFF"),
                                  fontFamily=txt(FONT), showExpandCollapseButtons=NO),
                "values": one(fontSize=num(11), fontFamily=txt(FONT), backColorPrimary=color("#FFFFFF"),
                              backColorSecondary=color("#FFFFFF"))
                + [{"properties": {"backColor": by("差距底色"), "fontColor": by("差距字色")}, "selector": cell}],
                "columnFormatting": [{"properties": {"alignment": txt("Center")},
                                      "selector": {"metadata": f"{T}.毛利率差"}}],
                "columnWidth": [{"properties": {"value": num(42)}, "selector": {"metadata": f"{T}.毛利率差"}},
                                {"properties": {"value": num(92)}, "selector": {"metadata": f"{T}.產品線"}}],
                "subTotals": one(rowSubtotals=NO, columnSubtotals=NO)}),
        visual("why", "clusteredBarChart", (20, 534, 615, 310),
               {"Category": [(T, "Column", "產品線")], "Y": [M("賣多賣少"), M("毛利率高低")]},
               card_box("軟體是賣太少，硬體是多賣的都賠在毛利率", "毛利比目標多或少幾萬，拆成兩個原因"),
               {"categoryAxis": cat_axis(), "legend": LEGEND,
                "valueAxis": one(show=NO, start=num(-360), end=num(260), gridlineShow=NO, showAxisTitle=NO),
                "dataPoint": [series("賣多賣少", fill=color(GREY)), series("毛利率高低", fill=color(HOT))],
                "labels": lab()}, "賣多賣少"),
        visual("rd", "columnChart", (645, 534, 615, 310),
               {"Category": [MONTH], "Y": [M("研發人事"), M("研發外包")]},
               card_box("研發少 5 人改用外包，每月反而多花近 20 萬", "研發的人事＋外包（萬）；虛線＝每月預算 190"),
               {"categoryAxis": cat_axis(11), "legend": LEGEND,
                "valueAxis": one(show=NO, start=num(0), end=num(225), gridlineShow=NO, showAxisTitle=NO),
                "dataPoint": [series("研發人事", fill=color(GREY2)), series("研發外包", fill=color(HOT))],
                "labels": lab() + [series("研發人事", showSeries=YES, color=color(INK)),
                                   series("研發外包", showSeries=YES, color=color("#FFFFFF"))],
                "y1AxisReferenceLine": [{"properties": dict(
                    show=YES, displayName=txt("每月預算"), value={"expr": fld(T, "Measure", "研發每月預算")},
                    lineColor=color(INK), style=txt("dashed"), width=num(1), transparency=num(0),
                    dataLabelShow=NO), "selector": {"id": "1"}}]}),
    ]
    return vs


def theme():
    return {"name": "CompanyOps", "dataColors": [HOT, "#1F6FB5", GREY, HOT2, GREY2, INK],
            "background": "#FFFFFF", "foreground": INK, "tableAccent": HOT,
            "textClasses": {k: {"fontFace": FONT, "color": INK} for k in ("label", "callout", "title", "header")}}


def write_report(rp):
    import shutil, subprocess
    d = rp / "definition"
    if d.exists():
        shutil.rmtree(d)
    old = rp / "report.json"
    if old.exists():
        old.unlink()
    ver = {"visual": "2.0.0", "page": "2.0.0", "report": "3.0.0"}
    write(rp / "definition.pbir", {"$schema": f"{SCH}/definitionProperties/2.0.0/schema.json", "version": "4.0",
                                   "datasetReference": {"byPath": {"path": f"../{NAME}.SemanticModel"}}})
    write(d / "version.json", {"$schema": f"{SCH}/definition/versionMetadata/1.0.0/schema.json", "version": "2.0.0"})
    write(d / "report.json", {
        "$schema": f"{SCH}/definition/report/3.0.0/schema.json",
        "themeCollection": {"baseTheme": {"name": THEME, "reportVersionAtImport": ver, "type": "SharedResources"},
                            "customTheme": {"name": CUSTOM, "reportVersionAtImport": ver,
                                            "type": "RegisteredResources"}},
        "resourcePackages": [{"name": "RegisteredResources", "type": "RegisteredResources",
                              "items": [{"name": CUSTOM, "path": CUSTOM, "type": "CustomTheme"}]},
                             {"name": "SharedResources", "type": "SharedResources",
                              "items": [{"name": THEME, "path": f"BaseThemes/{THEME}.json", "type": "BaseTheme"}]}],
    })
    write(d / "pages" / "pages.json", {"$schema": f"{SCH}/definition/pagesMetadata/1.0.0/schema.json",
                                       "pageOrder": [PAGE], "activePageName": PAGE})
    write(d / "pages" / PAGE / "page.json", {"$schema": f"{SCH}/definition/page/2.0.0/schema.json",
                                              "name": PAGE, "displayName": "總覽", "displayOption": "FitToPage",
                                              "height": H, "width": W,
                                              "objects": {"background": one(color=color(BG), transparency=num(0)),
                                                          "outspace": one(color=color(BG), transparency=num(0))}})
    write(rp / "StaticResources" / "RegisteredResources" / CUSTOM, theme())
    for z, (name, (x, y, w, h), v) in enumerate(visuals()):
        write(d / "pages" / PAGE / "visuals" / name / "visual.json", {
            "$schema": f"{SCH}/definition/visualContainer/2.0.0/schema.json", "name": name,
            "position": {"x": x, "y": y, "z": z * 1000, "height": h, "width": w, "tabOrder": z * 1000},
            "visual": v})
    # 主題檔：從 Power BI Desktop 安裝目錄複製
    loc = subprocess.run(["powershell", "-NoProfile", "-Command",
                          "(Get-AppxPackage -Name Microsoft.MicrosoftPowerBIDesktop).InstallLocation"],
                         capture_output=True, text=True).stdout.strip()
    src = Path(loc) / "bin" / "WebView2Resources" / "minerva" / "sharedresources" / "BaseThemes" / f"{THEME}.json"
    dst = rp / "StaticResources" / "SharedResources" / "BaseThemes" / f"{THEME}.json"
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(src, dst)

def platform(kind):
    return {"$schema": "https://developer.microsoft.com/json-schemas/fabric/gitIntegration/platformProperties/2.0.0/schema.json",
            "metadata": {"type": kind, "displayName": NAME},
            "config": {"version": "2.0", "logicalId": str(uuid.uuid5(uuid.NAMESPACE_URL, NAME + kind))}}


def write(p, obj):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(json.dumps(obj, ensure_ascii=False, indent=2), encoding="utf-8")


def main():
    sm, rp = OUT / f"{NAME}.SemanticModel", OUT / f"{NAME}.Report"
    write(OUT / f"{NAME}.pbip", {"version": "1.0", "artifacts": [{"report": {"path": f"{NAME}.Report"}}],
                                  "settings": {"enableAutoRecovery": True}})
    write(sm / "definition.pbism", {"version": "1.0", "settings": {}})
    write(sm / "model.bim", model())
    write(sm / ".platform", platform("SemanticModel"))
    write_report(rp)
    write(rp / ".platform", platform("Report"))
    print("寫好", OUT / f"{NAME}.pbip")


if __name__ == "__main__":
    main()
