"""重算十六点缺失对界的补充分支。固定源包及每次代码替换都要通过校验。"""

import argparse
import tempfile
import sys
import subprocess

from pair_engine import Tools, options, replace, require


def universal(t):
    # 从任意更多的边删除到 37 条。此处只允许用缺失边出现即可触发的禁形。
    s = t.read("h53-top34/r34.cpp")
    s = replace(s, ("min(prev,3+r);d>=3", "min(prev,r);d>=0"),
                ("2*E-36", "2*E"), ("lists(0,11", "lists(0,10"),
                ("if(bad_five(g.data(),N))return;", ""))
    require(s.count("(d-3)") == 2, "度数递归不匹配")
    t.build("univ", s.replace("(d-3)", "d"))
    rows, records = t.run("univ", 37)
    require(not rows and not records, "十二点有未排除的 37 边图")
    print("十二点 37 边，在全体度数不超过十的条件下无候选。", flush=True)


def at_least(t, q):
    # 至少 53 条边，故 left 为负数仍可继续，且须接受超额解。
    s = t.read("h53-top38/r38.cpp")
    t.build("core", replace(s, ("loD=E-33", "loD=E-" + str(q-3))))
    s = t.read("h53-top38/e38.cpp")
    s = replace(s, ("if(!left){", "if(left<=0){"), ("min(prev,left)", "prev"),
                ("||left<d+pc(t)", ""))
    t.build("extend", s)
    cores, _ = t.run("core", q)
    n = {39: 574, 38: 30065}[q]
    require(len(cores.splitlines()) == n, ("十三点核心计数", q))
    rows, _ = t.run("extend", q, stdin=cores)
    stat = rows.splitlines()[-1].decode()
    require(stat.startswith(f"E13 {q} rows {n} visits ") and " survivors " in stat, stat)
    finish(t, rows, (1, 1, 1, 1) if q == 38 else (0, 0, 0, 0), f"十三点极值 {q}，总数至少 53，核心 {n}")


def exact54(t, k):
    case = {14: "regular14", 12: "mid33", 13: "mid32"}[k]
    stem = "h53-" + case
    t.build("core", t.read(f"{stem}/r{k}.cpp"))
    # 十四点 43 边，十二点 33 边，十三点 37 边且十二点至多 32 边。
    changes = {
        14: [("int e=10-b-d;", "if(d!=5||!b)continue;int e=11-b-d;"),
             ("ed(a,16)==53", "ed(a,16)==54")],
        12: [("53-left", "54-left"), ("53-E", "54-E")],
        13: [("11-d-b-pc(z)", "12-d-b-pc(z)"), ("r,16,53", "r,16,54"),
             ("ed(r,16)==53", "ed(r,16)==54")],
    }
    t.build("extend", replace(t.read(f"{stem}/ex{k}.cpp"), *changes[k]))
    cores, _ = t.run("core")
    n = {14: 1190, 12: 21497, 13: 477796}[k]
    require(len(cores.splitlines()) == n, ("核心计数", k))
    rows, _ = t.run("extend", stdin=cores)
    counts = {14: (682, 483, 222, 0), 12: (462, 327, 139, 0), 13: (52, 45, 16, 0)}
    finish(t, rows, counts[k], f"总数 54，{k} 点核心 {n}")


def finish(t, rows, counts, label):
    n = sum(row.startswith(b"SURVIVOR ") for row in rows.splitlines())
    survivors, log = t.run("post", stdin=rows)
    a, b, c, d, _, _ = map(int, log[-1].split())
    require((a, b, c, d) == counts and a == n and d == len(survivors.splitlines()), (label, n, log[-1]))
    print(f"{label}，标号图 {a}，同构类 {b}，闭包后 {c}，奇偶检查后 {d}。", flush=True)
    if d:
        forced, _ = t.run("export", stdin=survivors)
        cells, _ = t.run("cell", stdin=survivors)
        for name, content in zip(("left", "forced", "cells"), (survivors, forced, cells)):
            (t.root / name).write_bytes(content)
        # 仅改变总边数的输入检查，保留单元传播和双选枚举的全部约束。
        src = t.read("h52-binary-split/split.py")
        src = replace(src, ("len(G)==68", "len(G)==67"), ("i+16)", "i)"))
        (t.root / "split.py").write_text(src, encoding="utf-8")
        p = subprocess.run([sys.executable, "-B", "split.py", "left", "forced", "cells"],
                           cwd=t.root, capture_output=True, check=True, text=True)
        require(p.stdout.count("graph ") == d and p.stdout.count("- cell") == d,
                ("尚有未排除的图", p.stdout))
        print(f"单元一致性排除 {d} 类。", flush=True)


def main():
    args = options(argparse.ArgumentParser(description=__doc__))
    with tempfile.TemporaryDirectory() as directory:
        t = Tools(directory, args.cxx, args.msvc)
        universal(t)
        t.post(export=True)
        for k in (14, 12, 13):
            exact54(t, k)
        for q in (39, 38):
            at_least(t, q)


if __name__ == "__main__":
    main()
