#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""產生 Tableau 儀表板 tableau/company_ops.twbx。主題：誰欠錢、欠多久。

假設公司，資料全部是模擬的，跟 Excel 營運儀表板同一份。先跑 export_ops.py、make_hyper.py。
datasource.xml 是 Tableau 自己寫出來的資料來源定義，欄位換成應收帳款。
"""
import uuid
import zipfile
from pathlib import Path
from xml.etree import ElementTree
from xml.sax.saxutils import escape, quoteattr

HERE = Path(__file__).resolve().parent
OUT = HERE / "tableau"
DS = "federated.0f5ve490w1sali16fpf5l0ktbiz8"
FONT = "Microsoft JhengHei UI"
W, H = 1280, 800
BG, INK, MUTED, HOT = "#F3F5F8", "#1B2A41", "#5E6B7D", "#E4572E"
HOT2, BLUE, GREY = "#F6C1AF", "#B9D3EA", "#E3E8EE"
# 維度的顏色固定，換篩選也不會變
PALETTE = {"狀態": {"逾期未收": HOT, "晚付才收到": HOT2, "未到期": BLUE, "已收": GREY},
           "欠款人": {"客戶 C": HOT, "客戶 G": "#F08F72", "其他客戶": "#C3CCD7"},
           "帳齡": {"超過 90 天": "#B5371A", "61–90 天": HOT, "31–60 天": "#F08F72", "1–30 天": HOT2}}
MANIFEST = """AccessibleZoneTabOrder AnimationOnByDefault AutoCreateAndUpdateDSDPhoneLayouts IntuitiveSorting
IntuitiveSorting_SP2 MarkAnimation ObjectModelEncapsulateLegacy ObjectModelExtractV2 ObjectModelTableType
SchemaViewerObjectModel SetMembershipControl SheetIdentifierTracking VConnDownstreamExtractsWithWarnings
WindowsPersistSimpleIdentifiers""".split()

NOW = "[快照月] = 11"
OWE = f'SUM(IF {NOW} AND [逾期] = "是" THEN [金額] END)'
# key: (名稱, 型別, 角色, 格式, 公式)
CALC = {
    "snap": ("月底", "integer", "dimension", 'c0"月"', "[快照月]"),
    "issue": ("開票月份", "integer", "dimension", 'c0"月"', "[開票月]"),
    "now": ("最新月底", "string", "dimension", None, f'IF {NOW} THEN "是" ELSE "否" END'),
    "amt": ("發票金額", "integer", "measure", "n#,##0;-#,##0", "SUM([金額])"),
    "over": ("逾期金額", "integer", "measure", "n#,##0;-#,##0", 'SUM(IF [逾期] = "是" THEN [金額] END)'),
    "rank": ("排序用", "integer", "measure", None, f"IFNULL({OWE}, 0) * 1000 + SUM(IF {NOW} THEN [金額] END)"),
    "k1": ("還沒收到的錢", "integer", "measure", "n#,##0;-#,##0",
           f'SUM(IF {NOW} AND ([狀態] = "未到期" OR [逾期] = "是") THEN [金額] END)'),
    "k2": ("逾期未收", "integer", "measure", "n#,##0;-#,##0", OWE),
    "k3": ("客戶 C、G 占逾期", "real", "measure", "p0%",
           f'SUM(IF {NOW} AND [逾期] = "是" AND [欠款人] <> "其他客戶" THEN [金額] END) / {OWE}'),
    "k4": ("逾期超過 60 天", "integer", "measure", "n#,##0;-#,##0",
           f'SUM(IF {NOW} AND ([帳齡] = "61–90 天" OR [帳齡] = "超過 90 天") THEN [金額] END)'),
}


def cid(k):
    return f"Calculation_9900{list(CALC).index(k):04d}"


def inst(k):
    """欄位實例名稱（不含資料來源）"""
    if k in CALC:
        _, dt, role, *_ = CALC[k]
        return f"[usr:{cid(k)}:qk]" if role == "measure" else f"[none:{cid(k)}:{'ok' if dt == 'integer' else 'nk'}]"
    return f"[none:{k}:nk]"


def ref(k):
    return f"[{DS}].{inst(k)}"


def calc_col(k):
    cap, dt, role, fmt, f = CALC[k]
    typ = "quantitative" if role == "measure" else "ordinal" if dt == "integer" else "nominal"
    df = f" default-format={quoteattr(fmt)}" if fmt else ""
    return (f"<column caption='{cap}' datatype='{dt}'{df} name='[{cid(k)}]' role='{role}' type='{typ}'>"
            f"<calculation class='tableau' formula={quoteattr(f)} /></column>")


def deps(keys):
    out, plain = [], {"發票", "客戶", "狀態", "逾期", "帳齡", "欠款人"}
    for k in keys:
        if k in CALC:
            out.append(calc_col(k))
    out += [f"<column datatype='integer' name='[{p}]' role='measure' type='quantitative' />" for p in ("快照月", "開票月", "金額")]
    out += [f"<column datatype='string' name='[{p}]' role='dimension' type='nominal' />" for p in sorted(plain)]
    for k in keys:
        if k in CALC:
            _, dt, role, *_ = CALC[k]
            typ = "quantitative" if role == "measure" else "ordinal" if dt == "integer" else "nominal"
            out.append(f"<column-instance column='[{cid(k)}]' derivation='{'User' if role == 'measure' else 'None'}' "
                       f"name='{inst(k)}' pivot='key' type='{typ}' />")
        else:
            out.append(f"<column-instance column='[{k}]' derivation='None' name='{inst(k)}' pivot='key' type='nominal' />")
    return f"<datasource-dependencies datasource='{DS}'>{''.join(out)}</datasource-dependencies>"


def run(text, size, color=INK, bold=False, field=False):
    b = " bold='true'" if bold else ""
    body = f"<![CDATA[<{text}>]]>" if field else escape(text)
    return f"<run{b} fontcolor='{color}' fontname='{FONT}' fontsize='{size}'>{body}</run>"


CENTER = ("<style-rule element='cell'><format attr='text-align' value='center' />"
          "<format attr='vertical-align' value='center' /></style-rule>")
NL = "<run>Æ&#10;</run>"


def sheet(name, keys, mark, rows="", cols="", enc="", label="", style="", mark_style="", extra="", color_style="",
          exclude={"now": "否"}):
    keys = list(dict.fromkeys(keys + list(exclude)))
    flt = "".join(
        f"<filter class='categorical' column='{ref(c)}'>"
        "<groupfilter function='except' user:ui-domain='database' user:ui-enumeration='exclusive' "
        f"user:ui-marker='enumerate'><groupfilter function='level-members' level='{inst(c)}' />"
        f"<groupfilter function='member' level='{inst(c)}' member='&quot;{v}&quot;' /></groupfilter></filter>"
        for c, v in exclude.items())
    sl = f"<slices>{''.join(f'<column>{ref(c)}</column>' for c in exclude)}</slices>" if exclude else ""
    lab = f"<customized-label><formatted-text>{label}</formatted-text></customized-label>" if label else ""
    off = "".join(f"<style-rule element='{e}'><format attr='line-visibility' scope='{s}' value='off' />"
                  f"<format attr='stroke-size' scope='{s}' value='0' /></style-rule>"
                  for e in ("gridline", "zeroline", "table-div", "header-div") for s in ("rows", "cols"))
    return f"""<worksheet name='{name}'><table><view>
<datasources><datasource caption='receivable' name='{DS}' /></datasources>
{deps(keys)}{flt}{extra}{sl}<aggregation value='true' /></view>
<style><style-rule element='worksheet'><format attr='font-family' value='{FONT}' />
<format attr='display-field-labels' scope='rows' value='false' /><format attr='display-field-labels' scope='cols' value='false' /></style-rule>
{off}{f"<style-rule element='mark'>{color_style}</style-rule>" if color_style else ""}{style}</style>
<panes><pane selection-relaxation-option='selection-relaxation-allow'><view><breakdown value='auto' /></view>
<mark class='{mark}' /><encodings>{enc}</encodings>{lab}
<style><style-rule element='mark'><format attr='mark-labels-show' value='true' /><format attr='mark-labels-cull' value='false' />{mark_style}</style-rule></style>
</pane></panes><rows>{rows}</rows><cols>{cols}</cols></table>
<simple-id uuid='{{{str(uuid.uuid5(uuid.NAMESPACE_URL, name)).upper()}}}' /></worksheet>"""


def hide(*ks):
    return "<style-rule element='label'>" + "".join(
        f"<format attr='display' field='{ref(k)}' value='false' />" for k in ks) + "</style-rule>"


def kpi(name, k, caption, color=INK):
    return sheet(name, [k], "Text", enc=f"<text column='{ref(k)}' />", exclude={},
                 label=run(ref(k), 24, color, True, True) + NL + run(caption, 10, MUTED),
                 style="<style-rule element='cell'><format attr='text-align' value='left' /></style-rule>")


def axis_off(k, scope):
    return (f"<style-rule element='axis'><format attr='display' class='0' field='{ref(k)}' scope='{scope}' "
            "value='false' /></style-rule>")


def sort_by(k, m):
    return f"<sort class='computed' column='{ref(k)}' direction='DESC' using='{ref(m)}' />"


def manual(k, items):
    return (f"<sort class='manual' column='{ref(k)}' direction='ASC'><dictionary>"
            + "".join(f"<bucket>&quot;{i}&quot;</bucket>" for i in items) + "</dictionary></sort>")


SHEETS = [
    kpi("K1", "k1", "還沒收到的錢（萬）"),
    kpi("K2", "k2", "已經逾期（萬）", HOT),
    kpi("K3", "k3", "逾期的錢，是客戶 C、G 欠的", HOT),
    kpi("K4", "k4", "逾期超過 60 天（萬）", HOT),
    sheet("發票", ["客戶", "issue", "狀態", "amt", "rank"], "Square", ref("客戶"), ref("issue"),
          enc=f"<color column='{ref('狀態')}' /><text column='{ref('amt')}' />",
          extra=sort_by("客戶", "rank"), style=CENTER,
          mark_style="<format attr='size' value='1.9' /><format attr='has-stroke' value='true' />"
                     "<format attr='stroke-color' value='#FFFFFF' />"),
    sheet("累積", ["snap", "欠款人", "over"], "Bar", ref("over"), ref("snap"),
          enc=f"<color column='{ref('欠款人')}' /><text column='{ref('over')}' />",
          extra=manual("欠款人", ["其他客戶", "客戶 G", "客戶 C"]), style=axis_off("over", "rows"), exclude={"逾期": "否"}),
    sheet("帳齡", ["客戶", "帳齡", "逾期", "over"], "Bar", ref("客戶"), ref("over"),
          enc=f"<color column='{ref('帳齡')}' /><text column='{ref('over')}' />",
          extra=sort_by("客戶", "over") + manual("帳齡", ["1–30 天", "31–60 天", "61–90 天", "超過 90 天"]),
          style=axis_off("over", "cols"), exclude={"now": "否", "逾期": "否"}),
]
NAMES = ["K1", "K2", "K3", "K4", "發票", "累積", "帳齡"]
DASH = "誰欠錢欠多久"
_id = [10]


def zone(x, y, w, h, attrs="", body="", bg="#FFFFFF", pad=0):
    _id[0] += 1
    back = f"<format attr='background-color' value='{bg}' />" if bg else ""
    return (f"<zone h='{round(h / H * 1e5)}' id='{_id[0]}' {attrs} w='{round(w / W * 1e5)}' "
            f"x='{round(x / W * 1e5)}' y='{round(y / H * 1e5)}'>{body}<zone-style>"
            "<format attr='border-color' value='#000000' /><format attr='border-style' value='none' />"
            f"<format attr='border-width' value='0' /><format attr='margin' value='0' /><format attr='padding' value='{pad}' />"
            f"{back}</zone-style></zone>")


def text(x, y, w, h, runs, bg=None, pad=0):
    return zone(x, y, w, h, "type-v2='text'", f"<formatted-text>{runs}</formatted-text>", bg, pad)


def card(name, x, y, w, h, title, sub):
    return [zone(x, y, w, h, "type-v2='empty'"),
            text(x + 14, y + 8, w - 28, 28, run(title, 13, INK, True)),
            text(x + 14, y + 36, w - 28, 24, sub),
            zone(x + 12, y + 66, w - 24, h - 76, f"name='{name}' show-title='false'")]


def legend(k, items, lead=""):
    """圖例寫在副標，不另外占位置"""
    return run(lead, 10, MUTED) + "".join(run("■ ", 10, PALETTE[k][i]) + run(i + "　", 10, MUTED) for i in items)


def build():
    z = [text(20, 12, 1240, 46, run("兩個客戶從五、六月起就沒付款，逾期的錢 84% 卡在他們", 22, INK, True)),
         text(20, 56, 1240, 26, run("假設公司 2026 年 11 月底的應收帳款，單位：萬元，資料全部是模擬的", 11, MUTED))]
    for i in range(4):
        x = 20 + i * 313
        z += [zone(x, 92, 301, 84, "type-v2='empty'"), zone(x + 14, 98, 275, 72, f"name='K{i + 1}' show-title='false'")]
    z += card("發票", 20, 188, 640, 596, "客戶 C、G 的發票到期就變橘，其他客戶大多準時付",
              legend("狀態", ["逾期未收", "晚付才收到", "未到期", "已收"], "一格一張發票，橫軸是開票月份　"))
    z += card("累積", 672, 188, 588, 293, "逾期從 6 月的 113 萬，五個月堆到 2,237 萬",
              legend("欠款人", ["客戶 C", "客戶 G", "其他客戶"], "每個月底的逾期金額　"))
    z += card("帳齡", 672, 491, 588, 293, "客戶 C 的欠款，四成已經拖超過 90 天",
              legend("帳齡", ["1–30 天", "31–60 天", "61–90 天", "超過 90 天"], "逾期幾天　"))
    dash = (f"<dashboard name='{DASH}'><style><style-rule element='table'><format attr='background-color' value='{BG}' /></style-rule></style>"
            f"<size maxheight='{H}' maxwidth='{W}' minheight='{H}' minwidth='{W}' />"
            f"<zones><zone h='100000' id='4' type-v2='layout-basic' w='100000' x='0' y='0'>{''.join(z)}"
            f"<zone-style><format attr='background-color' value='{BG}' /></zone-style></zone></zones>"
            f"<simple-id uuid='{{{str(uuid.uuid5(uuid.NAMESPACE_URL, DASH)).upper()}}}' /></dashboard>")
    ds = (OUT / "datasource.xml").read_text(encoding="utf-8")
    ds = ds.replace("<aliases enabled='yes' />", "<aliases enabled='yes' />" + "".join(map(calc_col, CALC)), 1)
    pal = "<style><style-rule element='mark'>" + "".join(
        f"<encoding attr='color' field='{inst(d)}' type='palette'>"
        + "".join(f"<map to='{c}'><bucket>&quot;{v}&quot;</bucket></map>" for v, c in m.items()) + "</encoding>"
        for d, m in PALETTE.items()) + "</style-rule></style>"
    kind_ci = "".join(f"<column-instance column='[{d}]' derivation='None' name='{inst(d)}' pivot='key' type='nominal' />" for d in PALETTE)
    k = ds.index("<extract ")
    ds = ds[:k] + kind_ci + ds[k:]
    k = ds.index("</extract>") + len("</extract>")
    tail = ds[k:]
    j = tail.index("</layout>") + 9 if "</layout>" in tail else tail.index("/>", tail.index("<layout")) + 2 if "<layout" in tail else 0
    ds = ds[:k] + tail[:j] + pal + tail[j:]
    cards = ("<cards><edge name='left'><strip size='160'><card type='pages' /><card type='filters' /><card type='marks' /></strip></edge>"
             "<edge name='top'><strip size='2147483647'><card type='columns' /></strip><strip size='2147483647'><card type='rows' /></strip></edge></cards>")
    wins = "".join(f"<window class='worksheet' name='{n}'>{cards}</window>" for n in NAMES)
    wins += (f"<window class='dashboard' maximized='true' name='{DASH}'><viewpoints>"
             + "".join(f"<viewpoint name='{n}'><zoom type='entire-view' /></viewpoint>" for n in NAMES)
             + "</viewpoints><active id='-1' /></window>")
    xml = ("<?xml version='1.0' encoding='utf-8' ?>\n"
           "<workbook original-version='18.1' source-build='2026.3.2 (20263.26.1120.1648)' source-platform='win' version='18.1' "
           "xmlns:user='http://www.tableausoftware.com/xml/user'>\n"
           f"<document-format-change-manifest>{''.join(f'<{m} />' for m in MANIFEST)}</document-format-change-manifest>\n"
           f"<datasources>{ds}</datasources>\n<worksheets>{''.join(SHEETS)}</worksheets>\n"
           f"<dashboards>{dash}</dashboards>\n<windows source-height='37'>{wins}</windows>\n</workbook>\n")
    raw = xml.encode("utf-8")
    ElementTree.fromstring(raw)  # 先確認 XML 沒寫壞
    out = OUT / "company_ops.twbx"
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("company_ops.twb", raw)
        zf.write(OUT / "receivable.hyper", "Data/Extracts/receivable.hyper")
    print("寫好", out.name)


if __name__ == "__main__":
    build()
