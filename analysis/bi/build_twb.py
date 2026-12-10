"""產生壽星日優惠的 Tableau 活頁簿（.twb）：四張工作表 + 一個儀表板。

先跑 export_bi.py 產生 data/*.csv，再跑這支，用 Tableau Public 打開
tableau/birthday_offers.twb。
"""
from pathlib import Path
from xml.sax.saxutils import quoteattr

HERE = Path(__file__).resolve().parent
DATA = (HERE / "data").as_posix()
OUT = HERE / "tableau" / "birthday_offers.twb"

DS_O, DS_C = "federated.offers0", "federated.county0"

OFFER_COLS = [("offer_id", "string"), ("品牌", "string"), ("類別", "string"), ("入會方式", "string"),
              ("入會費用", "string"), ("需提前天數", "integer"), ("當天可辦", "string"), ("優惠型態", "string"),
              ("面額", "real"), ("全台連鎖", "string"), ("來源等級", "string"), ("期限類型", "string"),
              ("回報次數", "integer"), ("成功率", "real"), ("收藏次數", "integer"), ("留言數", "integer")]
COUNTY_COLS = [("offer_id", "string"), ("縣市", "string"), ("涵蓋方式", "string")]

GOLD = "#a87b22"


def a(v):
    return quoteattr(str(v))


def datasource(name, caption, fname, cols, calcs=""):
    conn = f"textscan.{caption}"
    cdefs = "".join(f"<column datatype={a(t)} name={a(c)} ordinal={a(i)} />" for i, (c, t) in enumerate(cols))
    meta = "".join(
        f"<column caption={a(c)} datatype={a(t)} name={a('[' + c + ']')} "
        f"role={a('measure' if t in ('integer', 'real') and c != 'offer_id' else 'dimension')} "
        f"type={a('quantitative' if t in ('integer', 'real') and c != 'offer_id' else 'nominal')} />"
        for c, t in cols)
    return f"""
    <datasource caption={a(caption)} inline='true' name={a(name)} version='18.1'>
      <connection class='federated'>
        <named-connections>
          <named-connection caption={a(caption)} name={a(conn)}>
            <connection class='textscan' directory={a(DATA)} filename={a(fname)} password='' server='' />
          </named-connection>
        </named-connections>
        <relation connection={a(conn)} name={a(fname)} table={a('[' + fname.replace('.', '#') + ']')} type='table'>
          <columns character-set='UTF-8' header='yes' locale='zh_TW' separator=','>{cdefs}</columns>
        </relation>
      </connection>
      {meta}{calcs}
    </datasource>"""


CALC_O = (
    "<column caption='免費占比' datatype='real' default-format='p0.0%' name='[Calc_free]' role='measure' type='quantitative'>"
    "<calculation class='tableau' formula='SUM(IF CONTAINS([優惠型態], &quot;免費&quot;) THEN 1 ELSE 0 END) / COUNT([offer_id])' />"
    "</column>"
    "<column caption='平均成功率' datatype='real' default-format='p0.0%' name='[Calc_sr]' role='measure' type='quantitative'>"
    "<calculation class='tableau' formula='AVG([成功率]) / 100' />"
    "</column>"
)


def dep(ds, dims=(), cnt=False, cntd=False, calcs=()):
    cols, inst = [], []
    for d in dims:
        cols.append(f"<column datatype='string' name={a('[' + d + ']')} role='dimension' type='nominal' />")
        inst.append(f"<column-instance column={a('[' + d + ']')} derivation='None' name={a('[none:' + d + ':nk]')} pivot='key' type='nominal' />")
    if cnt or cntd:
        cols.append("<column datatype='string' name='[offer_id]' role='dimension' type='nominal' />")
        der, nm = ("CountD", "ctd") if cntd else ("Count", "cnt")
        inst.append(f"<column-instance column='[offer_id]' derivation={a(der)} name={a('[' + nm + ':offer_id:qk]')} pivot='key' type='quantitative' />")
    for c in calcs:
        cols.append(c)
    return f"<datasource-dependencies datasource={a(ds)}>{''.join(cols)}{''.join(inst)}</datasource-dependencies>"


def sheet(name, ds, caption_ds, dep_xml, mark, rows="", cols="", encodings="", sort=""):
    return f"""
    <worksheet name={a(name)}>
      <layout-options><title><formatted-text><run fontsize='12' bold='true'>{name}</run></formatted-text></title></layout-options>
      <table>
        <view>
          <datasources><datasource caption={a(caption_ds)} name={a(ds)} /></datasources>
          {dep_xml}
          {sort}
          <aggregation value='true' />
        </view>
        <style />
        <panes>
          <pane selection-relaxation-option='selection-relaxation-allow'>
            <view><breakdown value='auto' /></view>
            <mark class={a(mark)} />
            {('<encodings>' + encodings + '</encodings>') if encodings else ''}
            <style><style-rule element='mark'><format attr='mark-color' value={a(GOLD)} /></style-rule></style>
          </pane>
        </panes>
        <rows>{rows}</rows>
        <cols>{cols}</cols>
      </table>
    </worksheet>"""


def worksheets():
    O, C = f"[{DS_O}]", f"[{DS_C}]"
    cnt = f"{O}.[cnt:offer_id:qk]"
    out = []
    out.append(sheet("各類別優惠數", DS_O, "offers", dep(DS_O, ["類別"], cnt=True), "Bar",
                     rows=f"{O}.[none:類別:nk]", cols=cnt,
                     sort=f"<sort class='computed' column={a(O + '.[none:類別:nk]')} direction='DESC' using={a(cnt)} />"))
    ctd = f"{C}.[ctd:offer_id:qk]"
    out.append(sheet("各縣市可用的優惠數", DS_C, "offer_county", dep(DS_C, ["縣市"], cntd=True), "Bar",
                     rows=f"{C}.[none:縣市:nk]", cols=ctd,
                     sort=f"<sort class='computed' column={a(C + '.[none:縣市:nk]')} direction='DESC' using={a(ctd)} />"))
    out.append(sheet("優惠型態", DS_O, "offers", dep(DS_O, ["優惠型態"], cnt=True), "Pie",
                     encodings=f"<color column={a(O + '.[none:優惠型態:nk]')} /><wedge-size column={a(cnt)} />"
                               f"<text column={a(O + '.[none:優惠型態:nk]')} />"))
    calc_dep = [
        "<column caption='免費占比' datatype='real' default-format='p0.0%' name='[Calc_free]' role='measure' type='quantitative'>"
        "<calculation class='tableau' formula='SUM(IF CONTAINS([優惠型態], &quot;免費&quot;) THEN 1 ELSE 0 END) / COUNT([offer_id])' /></column>",
        "<column caption='平均成功率' datatype='real' default-format='p0.0%' name='[Calc_sr]' role='measure' type='quantitative'>"
        "<calculation class='tableau' formula='AVG([成功率]) / 100' /></column>",
        "<column-instance column='[Calc_free]' derivation='User' name='[usr:Calc_free:qk]' pivot='key' type='quantitative' />",
        "<column-instance column='[Calc_sr]' derivation='User' name='[usr:Calc_sr:qk]' pivot='key' type='quantitative' />",
    ]
    out.append(sheet("重點數字", DS_O, "offers", dep(DS_O, [], cnt=True, calcs=calc_dep), "Text",
                     cols="", rows="",
                     encodings=f"<text column={a(cnt)} /><text column={a(O + '.[usr:Calc_free:qk]')} />"
                               f"<text column={a(O + '.[usr:Calc_sr:qk]')} />"))
    return "".join(out)


def zone(zid, name, x, y, w, h):
    return f"<zone h='{h}' id='{zid}' name={a(name)} w='{w}' x='{x}' y='{y}' />"


def dashboard():
    zs = "".join([
        f"<zone h='8000' id='3' type-v2='text' w='98000' x='1000' y='1000'><formatted-text>"
        f"<run fontsize='20' bold='true'>壽星日優惠總覽</run><run>&#10;</run>"
        f"<run fontsize='10'>581 筆生日優惠，資料來自壽星日（使用者回報與收藏）</run></formatted-text></zone>",
        zone(4, "重點數字", 1000, 10000, 98000, 14000),
        zone(5, "各類別優惠數", 1000, 25000, 32000, 74000),
        zone(6, "各縣市可用的優惠數", 34000, 25000, 32000, 74000),
        zone(7, "優惠型態", 67000, 25000, 32000, 74000),
    ])
    return f"""
  <dashboards>
    <dashboard name='壽星日優惠總覽'>
      <style />
      <size maxheight='760' maxwidth='1280' minheight='760' minwidth='1280' />
      <zones>
        <zone h='100000' id='2' type-v2='layout-basic' w='100000' x='0' y='0'>{zs}</zone>
      </zones>
    </dashboard>
  </dashboards>"""


SHEETS = ["各類別優惠數", "各縣市可用的優惠數", "優惠型態", "重點數字"]


def windows():
    cards = ("<cards><edge name='left'><strip size='160'><card type='pages' /><card type='filters' />"
             "<card type='marks' /></strip></edge><edge name='top'><strip size='2147483647'>"
             "<card type='columns' /></strip><strip size='2147483647'><card type='rows' /></strip>"
             "<strip size='31'><card type='title' /></strip></edge></cards>")
    out = "".join(f"<window class='worksheet' hidden='true' maximized='true' name={a(n)}>{cards}</window>"
                  for n in SHEETS)
    vps = "".join(f"<viewpoint name={a(n)} />" for n in SHEETS)
    out += (f"<window class='dashboard' maximized='true' name='壽星日優惠總覽'>"
            f"<viewpoints>{vps}</viewpoints><active id='-1' /></window>")
    return out


def main():
    xml = f"""<?xml version='1.0' encoding='utf-8' ?>
<workbook original-version='18.1' source-build='2025.1.0' source-platform='win' version='18.1' xmlns:user='http://www.tableausoftware.com/xml/user'>
  <preferences />
  <datasources>{datasource(DS_O, 'offers', 'offers.csv', OFFER_COLS, CALC_O)}{datasource(DS_C, 'offer_county', 'offer_county.csv', COUNTY_COLS)}
  </datasources>
  <worksheets>{worksheets()}
  </worksheets>{dashboard()}
  <windows>{windows()}
  </windows>
</workbook>
"""
    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(xml, encoding="utf-8")
    print("寫好", OUT)


if __name__ == "__main__":
    main()
