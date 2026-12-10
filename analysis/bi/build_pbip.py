"""產生壽星日優惠的 Power BI 專案（PBIP）：語意模型 + 一頁報表。

先跑 export_bi.py 產生 data/*.csv，再跑這支，用 Power BI Desktop 打開
powerbi/birthday_offers.pbip。
"""
import json
import uuid
from pathlib import Path

HERE = Path(__file__).resolve().parent
DATA = HERE / "data"
OUT = HERE / "powerbi"
NAME = "birthday_offers"

S, I, D = "string", "int64", "double"
TABLES = {
    "offers": [("offer_id", S), ("品牌", S), ("類別", S), ("入會方式", S), ("入會費用", S),
               ("需提前天數", I), ("當天可辦", S), ("優惠型態", S), ("面額", D), ("全台連鎖", S),
               ("來源等級", S), ("期限類型", S), ("回報次數", I), ("成功率", D), ("收藏次數", I),
               ("留言數", I)],
    "offer_county": [("offer_id", S), ("縣市", S), ("涵蓋方式", S)],
    "counties": [("縣市", S), ("區域", S), ("排序", I)],
}
MTYPE = {S: "type text", I: "Int64.Type", D: "type number"}

MEASURES = {
    "優惠數": ("COUNTROWS ( offers )", "#,0"),
    "免費占比": ("DIVIDE ( CALCULATE ( [優惠數], offers[優惠型態] IN { \"免費（有低消）\", \"免費（無低消）\" } ), [優惠數] )", "0.0%"),
    "當天可辦占比": ("DIVIDE ( CALCULATE ( [優惠數], offers[當天可辦] = \"是\" ), CALCULATE ( [優惠數], offers[當天可辦] <> \"未知\" ) )", "0.0%"),
    "平均成功率": ("DIVIDE ( AVERAGE ( offers[成功率] ), 100 )", "0.0%"),
    "回報次數合計": ("SUM ( offers[回報次數] )", "#,0"),
}


def m_expr(table, cols):
    path = str(DATA / f"{table}.csv").replace('"', '""')
    conv = ", ".join(f'{{"{c}", {MTYPE[t]}}}' for c, t in cols)
    return [
        "let",
        f'    Source = Csv.Document(File.Contents("{path}"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),',
        "    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),",
        # 檔案開頭的 BOM 可能黏在第一個欄名上
        '    Names = Table.TransformColumnNames(Headers, each Text.Trim(Text.Replace(_, Character.FromNumber(65279), ""))),',
        "    Nulls = Table.ReplaceValue(Names, \"\", null, Replacer.ReplaceValue, Table.ColumnNames(Names)),",
        f'    Typed = Table.TransformColumnTypes(Nulls, {{{conv}}}, "en-US"),',
        f'    Clean = Table.SelectRows(Typed, each [{cols[0][0]}] <> null)',
        "in",
        "    Clean",
    ]


def model():
    tables = []
    for t, cols in TABLES.items():
        tcols = []
        for c, ty in cols:
            col = {"name": c, "dataType": ty, "sourceColumn": c, "summarizeBy": "none"}
            if t == "counties" and c == "縣市":
                col["sortByColumn"] = "排序"
            if t == "counties" and c == "排序":
                col["isHidden"] = True
            tcols.append(col)
        tab = {"name": t, "columns": tcols,
               "partitions": [{"name": t, "mode": "import",
                               "source": {"type": "m", "expression": m_expr(t, cols)}}]}
        if t == "offers":
            tab["measures"] = [{"name": n, "expression": e, "formatString": f}
                               for n, (e, f) in MEASURES.items()]
        tables.append(tab)
    return {
        "compatibilityLevel": 1567,
        "model": {
            "culture": "zh-TW",
            "defaultPowerBIDataSourceVersion": "powerBI_V3",
            "tables": tables,
            "relationships": [
                {"name": "oc_offer", "fromTable": "offer_county", "fromColumn": "offer_id",
                 "toTable": "offers", "toColumn": "offer_id", "crossFilteringBehavior": "bothDirections"},
                {"name": "oc_county", "fromTable": "offer_county", "fromColumn": "縣市",
                 "toTable": "counties", "toColumn": "縣市"},
            ],
            "annotations": [{"name": "PBI_QueryOrder", "value": json.dumps(list(TABLES))}],
        },
    }


# ---------- 報表（PBIR 格式：每頁、每個圖表各一個 JSON） ----------
SCH = "https://developer.microsoft.com/json-schemas/fabric/item/report"
THEME = "CY26SU11"
PAGE = "overview"
GOLD = "#A87B22"


def lit(v):
    return {"expr": {"Literal": {"Value": v}}}


def fld(tbl, kind, prop):
    return {kind: {"Expression": {"SourceRef": {"Entity": tbl}}, "Property": prop}}


def container_objs(text):
    return {"title": [{"properties": {"show": lit("true"), "text": lit("'" + text + "'"),
                                      "fontSize": lit("12D"), "bold": lit("true")}}]}


def visual(name, vtype, pos, roles, ttl=None, sort_measure=None, objects=None):
    """roles: {角色: [(表, 'Column'|'Measure', 欄位)]}"""
    qs = {}
    for role, items in roles.items():
        projs = []
        for tbl, kind, prop in items:
            p = {"field": fld(tbl, kind, prop), "queryRef": f"{tbl}.{prop}", "nativeQueryRef": prop}
            if kind == "Column" and vtype not in ("card",):
                p["active"] = True
            projs.append(p)
        qs[role] = {"projections": projs}
    q = {"queryState": qs}
    if sort_measure:
        q["sortDefinition"] = {"sort": [{"field": fld("offers", "Measure", sort_measure),
                                         "direction": "Descending"}], "isDefaultSort": True}
    v = {"visualType": vtype, "query": q, "drillFilterOtherVisuals": True}
    if ttl:
        v["visualContainerObjects"] = container_objs(ttl)
    if objects:
        v["objects"] = objects
    return name, pos, v


def textbox(name, pos, text, size="20pt", bold=True):
    style = {"fontSize": size}
    if bold:
        style["fontWeight"] = "bold"
    v = {"visualType": "textbox", "drillFilterOtherVisuals": True, "objects": {
        "general": [{"properties": {"paragraphs": [{"textRuns": [{"value": text, "textStyle": style}]}]}}]}}
    return name, pos, v


def bar_color():
    return {"dataPoint": [{"properties": {"fill": {"solid": {"color": lit(f"'{GOLD}'")}}}}],
            "labels": [{"properties": {"show": lit("true")}}]}


def visuals():
    M = lambda m: ("offers", "Measure", m)
    vs = [
        textbox("title", (20, 10, 760, 50), "壽星日優惠總覽"),
        textbox("subtitle", (20, 55, 900, 30), "581 筆生日優惠，資料來自壽星日（使用者回報與收藏）", "11pt", False),
        visual("region", "slicer", (1000, 10, 260, 75), {"Values": [("counties", "Column", "區域")]}, "區域",
               objects={"data": [{"properties": {"mode": lit("'Dropdown'")}}]}),
    ]
    cards = [("優惠數", "優惠數"), ("免費占比", "免費（含有低消）的比例"),
             ("當天可辦占比", "生日當天就能辦會員"), ("平均成功率", "使用者回報成功率")]
    for i, (m, t) in enumerate(cards):
        vs.append(visual(f"card{i}", "card", (20 + i * 312, 95, 300, 110), {"Values": [M(m)]}, t))
    vs += [
        visual("bycat", "clusteredBarChart", (20, 220, 400, 480),
               {"Category": [("offers", "Column", "類別")], "Y": [M("優惠數")]}, "各類別優惠數",
               sort_measure="優惠數", objects=bar_color()),
        visual("bycounty", "clusteredBarChart", (436, 220, 400, 480),
               {"Category": [("counties", "Column", "縣市")], "Y": [M("優惠數")]}, "各縣市可用的優惠數",
               sort_measure="優惠數", objects=bar_color()),
        visual("bytype", "donutChart", (852, 220, 408, 230),
               {"Category": [("offers", "Column", "優惠型態")], "Y": [M("優惠數")]}, "優惠型態"),
        visual("bymember", "clusteredColumnChart", (852, 465, 408, 235),
               {"Category": [("offers", "Column", "入會方式")], "Y": [M("優惠數")]}, "要怎麼入會",
               sort_measure="優惠數", objects=bar_color()),
    ]
    import os
    keep = os.environ.get("PBI_KEEP")
    if keep is not None:
        vs = vs[:int(keep)]
    return vs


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
        "themeCollection": {"baseTheme": {"name": THEME, "reportVersionAtImport": ver, "type": "SharedResources"}},
        "resourcePackages": [{"name": "SharedResources", "type": "SharedResources",
                              "items": [{"name": THEME, "path": f"BaseThemes/{THEME}.json", "type": "BaseTheme"}]}],
    })
    write(d / "pages" / "pages.json", {"$schema": f"{SCH}/definition/pagesMetadata/1.0.0/schema.json",
                                       "pageOrder": [PAGE], "activePageName": PAGE})
    write(d / "pages" / PAGE / "page.json", {"$schema": f"{SCH}/definition/page/2.0.0/schema.json",
                                              "name": PAGE, "displayName": "總覽", "displayOption": "FitToPage",
                                              "height": 720, "width": 1280})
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
