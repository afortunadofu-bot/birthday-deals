"""把全部分店做成一個靜態檔 stores.json，跟網站一起上傳（v210）。

    python build_stores.py          # 重抓一次
    python build_stores.py --check  # 只看現在那份多舊、幾家

為什麼：Supabase 11/30 起把「經過 Cloudflare Worker 的流量」也算進 Egress，
12/4～12/6 一天 240 MB，一個月會超過免費的 5 GB（寬限期已經過了，超過就整站停）。
地圖的分店格子（/tile）是大頭之一：台灣人拖過的格子很多、Cloudflare 每個機房各存各的，
一天上千次；查 5 公里以上（超過 16 格）時，每個人還會直接打 Supabase 現查。
分店一個月才匯入一次，根本不用每次問資料庫——做成靜態檔，Cloudflare 送，不算 Supabase 的流量。

只用公開的 anon key（config.js 那一把），讀的跟網站上任何訪客讀得到的一樣：
沒被隱藏的分店、而且優惠是已上架的。跑一次大約向 Supabase 拿 1～2 MB。
分店有變（匯入新的、隱藏了幾家）再跑一次就好；publish.py 會在這份超過 7 天時自動重跑。
"""
import datetime
import gzip
import io
import json
import os
import re
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'stores.json')
BASE = 'https://lgshwappyjgnzfkwncjk.supabase.co/rest/v1'
PAGE = 1000


def anon_key():
    cfg = open(os.path.join(HERE, 'config.js'), encoding='utf-8').read()
    m = re.search(r'anonKey:\s*"([^"]+)"', cfg)
    if not m:
        sys.exit('config.js 裡找不到 anonKey')
    return m.group(1)


def get(url, key):
    req = urllib.request.Request(url, headers={
        'apikey': key, 'Authorization': f'Bearer {key}',
        'Accept': 'application/json', 'Accept-Encoding': 'gzip'})
    with urllib.request.urlopen(req, timeout=60) as r:
        raw = r.read()
        if r.headers.get('Content-Encoding') == 'gzip':
            raw = gzip.decompress(raw)
        return json.loads(raw.decode('utf-8')), len(raw)


def build():
    key = anon_key()
    rows, offset, wire = [], 0, 0
    sel = 'id,offer_id,name,lat,lng,offers!inner(status)'
    while True:
        url = (f'{BASE}/offer_stores?select={sel}&hidden=eq.false&offers.status=eq.approved'
               f'&order=id.asc&limit={PAGE}&offset={offset}')
        page, n = get(url, key)
        wire += n
        rows += page
        if len(page) < PAGE:
            break
        offset += PAGE
    out = {
        'v': datetime.datetime.now(datetime.timezone.utc).isoformat(timespec='seconds'),
        # 不放 place_id、地址：前端用不到（Google 地圖改用分店名稱找），拿掉之後 gzip 從 650 KB 降到 300 KB
        # 座標到小數 5 位（約 1 公尺）就夠
        'cols': ['store_id', 'offer_id', 'lat', 'lng', 'name'],
        'rows': [[r['id'], r['offer_id'], round(r['lat'], 5), round(r['lng'], 5), r['name']]
                 for r in rows if r.get('lat') is not None and r.get('lng') is not None],
    }
    body = json.dumps(out, ensure_ascii=False, separators=(',', ':'))
    with io.open(OUT, 'w', encoding='utf-8', newline='\n') as f:
        f.write(body)
    gz = len(gzip.compress(body.encode('utf-8')))
    print(f'stores.json：{len(out["rows"])} 家，{len(body.encode("utf-8")) // 1024} KB（gzip 約 {gz // 1024} KB）')


def check():
    if not os.path.isfile(OUT):
        print('還沒有 stores.json')
        return
    d = json.load(open(OUT, encoding='utf-8'))
    age = datetime.datetime.now(datetime.timezone.utc) - datetime.datetime.fromisoformat(d['v'])
    print(f'stores.json：{len(d["rows"])} 家，{age.days} 天前產生（{d["v"]}）')


if __name__ == '__main__':
    check() if '--check' in sys.argv else build()
