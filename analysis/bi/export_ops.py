"""把 Excel 營運儀表板的同一份模擬資料匯出成 CSV，給 Power BI 和 Tableau 用。

假設公司，資料全部是模擬的。應收帳款多做一層「每個月底長什麼樣子」，才看得出逾期怎麼累積。
"""
import calendar
import csv
import datetime as dt
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE / "excel"))
from build_ops import LAST, YEAR, simulate  # noqa: E402

OUT = HERE / "ops_data"


def month_end(m):
    return dt.date(YEAR, m, calendar.monthrange(YEAR, m)[1])


def snapshots(inv):
    for m in range(1, LAST + 1):
        end = month_end(m)
        for no, cust, issue, due, amt, paid in inv:
            if issue > end:
                continue
            days, age, over = (end - due).days, "", "否"
            if paid and paid <= end:
                state = "晚付才收到" if (paid - due).days > 10 else "已收"
            elif days > 0:
                state, over = "逾期未收", "是"
                age = ("1–30 天" if days <= 30 else "31–60 天" if days <= 60 else "61–90 天" if days <= 90 else "超過 90 天")
            else:
                state = "未到期"
            yield [m, no, cust, issue.month, amt, state, over, age, cust if cust in ("客戶 C", "客戶 G") else "其他客戶"]


def save(name, head, rows):
    rows = list(rows)
    with open(OUT / name, "w", encoding="utf-8-sig", newline="") as f:
        csv.writer(f).writerows([head, *rows])
    print(name, len(rows), "列")


def main():
    OUT.mkdir(exist_ok=True)
    rev, exp, inv, hc = simulate()
    done = lambda rows: [r for r in rows if r[0] <= LAST]
    save("revenue.csv", ["月", "產品線", "目標營收", "目標毛利", "實際營收", "實際毛利"], done(rev))
    save("expense.csv", ["月", "部門", "科目", "預算", "實際"], done(exp))
    save("headcount.csv", ["月", "部門", "編制", "在職"], hc)
    save("months.csv", ["月", "月份", "季"], [[m, f"{m}月", f"第 {(m + 2) // 3} 季"] for m in range(1, LAST + 1)])
    save("receivable.csv", ["快照月", "發票", "客戶", "開票月", "金額", "狀態", "逾期", "帳齡", "欠款人"], snapshots(inv))


if __name__ == "__main__":
    main()
