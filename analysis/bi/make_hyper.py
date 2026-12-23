#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""把 ops_data/receivable.csv 做成 Tableau 的擷取檔（.hyper）。

Tableau Public 只收擷取。這裡直接呼叫 Tableau Public 安裝時附的 hyperapi.dll，不用另外裝套件。
"""
import ctypes as C
import csv
import os
from pathlib import Path

HERE = Path(__file__).resolve().parent
CSV = HERE / "ops_data" / "receivable.csv"
OUT = HERE / "tableau" / "receivable.hyper"
TYPES = {"快照月": "bigint", "開票月": "bigint", "金額": "bigint"}


def tableau_bin():
    found = sorted(Path("C:/Program Files/Tableau").glob("Tableau Public */bin/hyperapi.dll"))
    if not found:
        raise SystemExit("找不到 Tableau Public 的 hyperapi.dll")
    return found[-1].parent


def main():
    b = tableau_bin()
    os.add_dll_directory(str(b))
    d = C.CDLL(str(b / "hyperapi.dll"))
    P = C.c_void_p

    def fn(name, *args, res=P):
        f = getattr(d, name)
        f.argtypes, f.restype = args, res
        return f

    class Value(C.Union):
        _fields_ = [("i", C.c_int), ("u", C.c_uint32), ("s", C.c_char_p), ("p", P)]

    class Field(C.Structure):
        _fields_ = [("discriminator", C.c_int), ("value", Value)]
    get = fn("hyper_error_get_field", P, C.c_int, res=Field)

    def ok(err):
        if err:
            msg = []
            for key in range(8):
                f = get(err, key)
                if (f.value.p or 0) > 0xFFFFFFFF:
                    msg.append(f.value.s.decode("utf-8", "replace"))
            raise SystemExit("Hyper 出錯：" + "；".join(msg))

    ip, inst, cp, con = P(), P(), P(), P()
    ok(fn("hyper_create_instance_parameters", C.POINTER(P), C.c_bool)(C.byref(ip), True))
    ok(fn("hyper_parameters_set", P, C.c_char_p, C.c_char_p)(ip, b"log_config", b""))
    # telemetry = 0：不傳使用資料
    ok(fn("hyper_instance_create", C.c_char_p, C.c_int, P, C.POINTER(P))(
        str(b / "hyper").encode(), 0, ip, C.byref(inst)))
    ok(fn("hyper_create_connection_parameters", P, C.POINTER(P))(inst, C.byref(cp)))
    ok(fn("hyper_connect", P, C.POINTER(P), C.c_int)(cp, C.byref(con), 0))
    run = fn("hyper_execute_command", P, C.c_char_p, C.POINTER(C.c_int))

    def sql(q):
        n = C.c_int()
        ok(run(con, q.encode("utf-8"), C.byref(n)))
        return n.value

    OUT.parent.mkdir(exist_ok=True)
    OUT.unlink(missing_ok=True)
    with open(CSV, encoding="utf-8-sig", newline="") as f:
        cols, *rows = csv.reader(f)
    db = OUT.as_posix()
    sql(f"CREATE DATABASE \"{db}\"")
    sql(f"ATTACH DATABASE \"{db}\" AS x")
    sql('CREATE SCHEMA x."Extract"')
    sql('CREATE TABLE x."Extract"."Extract" (' + ", ".join(f'"{c}" {TYPES.get(c, "text")}' for c in cols) + ")")
    q = lambda c, v: "NULL" if v == "" else v if c in TYPES else "'" + v.replace("'", "''") + "'"
    n = 0
    for k in range(0, len(rows), 300):
        n += sql('INSERT INTO x."Extract"."Extract" VALUES ' + ", ".join(
            "(" + ", ".join(q(c, v) for c, v in zip(cols, r)) + ")" for r in rows[k:k + 300]))
    sql("DETACH DATABASE x")
    fn("hyper_disconnect", P, res=None)(con)
    fn("hyper_instance_close", P, res=None)(inst)
    print(f"寫好 {OUT.name}：{n} 列，{OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
