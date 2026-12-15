"""为十一点的七个直接归结证明准备本地提示。只依赖 Python 标准库和 CaDiCaL。

这个程序无权在 Lean 中断言求解结果。每个初始子句和每一步归结都另由内核检查。
"""
from __future__ import annotations

import argparse
from array import array
from hashlib import sha256
import os
from pathlib import Path
import shutil
import struct
import subprocess
import sys
import tempfile

PROJECT = Path(__file__).resolve().parents[1]
FORMULA = PROJECT.parents[1] / "experiments" / "three_point_balls" / "direct_sat.py"
BUDGET = 150_000
U16 = struct.Struct("<H")
U32 = struct.Struct("<I")


def integer(data: bytes, i: int) -> tuple[int, int]:
    x = data[i]
    i += 1
    if x >= 128:
        x &= 127
        shift = 7
        while True:
            t = data[i]
            i += 1
            x |= (t & 127) << shift
            if t < 128:
                break
            shift += 7
    return (-(x >> 1) if x & 1 else x >> 1), i


def sequence(data: bytes, i: int) -> tuple[array, int]:
    out = array("i")
    while data[i] != 0:
        x, i = integer(data, i)
        out.append(x)
    return out, i+1


def parse(cnf: Path, trace: Path):
    # 编号从一开始。保留随机访问偏移量，避免同时装入所有提示。
    clauses = [array("i")]
    with cnf.open("rb") as f:
        _, _, n, length = f.readline().split()
        for line in f:
            clauses.append(array("i", map(int, line.split()[:-1])))
        if int(length) != len(clauses)-1:
            raise ValueError("输入子句数不符")
    start = len(clauses)
    data = trace.read_bytes()
    pos = array("Q", [0]) * start
    i = 0
    while i < len(data):
        op = data[i]
        i += 1
        if op == ord("d"):
            i = data.index(b"\0", i)+1
            continue
        if op != ord("a"):
            raise ValueError("不支持的证明格式")
        index, i = integer(data, i)
        if index < len(pos):
            raise ValueError("子句编号必须递增")
        pos.extend([0] * (index-len(pos)))
        pos.append(i)
        j = data.index(b"\0", i)+1
        if j == i+1:
            break
        i = data.index(b"\0", j)+1
    if len(pos) == start or data[pos[-1]] != 0:
        raise ValueError("未给出空子句")
    live = bytearray(len(pos))
    live[-1] = 1
    for index in range(len(pos)-1, start-1, -1):
        if live[index]:
            j = data.index(b"\0", pos[index])+1
            hint, _ = sequence(data, j)
            for k in hint:
                if not 0 < k < index:
                    raise ValueError("证明不属于正向单位传播格式")
                live[k] = 1
    clauses.extend([None]*(len(pos)-start))
    links = [None]*len(pos)
    marks = [0]*(int(n)+1)
    for index in range(start, len(pos)):
        if not live[index]:
            continue
        goal, j = sequence(data, pos[index])
        hint, _ = sequence(data, j)
        # 先假设目标子句为假，沿提示做单位传播。
        known = list(goal)
        for x in goal:
            marks[abs(x)] = -x
        forward = []
        for k in hint:
            v = 0
            for x in clauses[k]:
                y = marks[abs(x)]
                if y == x or (y == 0 and v):
                    break
                if y == 0:
                    v = x
            else:
                if not v:
                    break
                marks[abs(v)] = v
                known.append(v)
                forward.append((v, k))
        else:
            raise ValueError(f"第 {index} 行提示未导致矛盾")
        # 回溯依赖，只保留真正使用的归结。求得的子句可能严格小于原目标。
        chain = array("I", [k])
        active = set(clauses[k])
        for v, k in reversed(forward):
            if -v in active:
                active.remove(-v)
                active.update(clauses[k])
                active.remove(v)
                chain.append(k)
        if not active.issubset(goal):
            raise ValueError(f"第 {index} 行归结越界")
        clauses[index] = array("i", (v for v in goal if v in active))
        links[index] = chain
        for v in known:
            marks[abs(v)] = 0
        if not active:
            last = index
            break
    else:
        raise ValueError("回代未得到空子句")
    live = bytearray(last+1)
    live[-1] = 1
    for i in range(last, start-1, -1):
        if live[i]:
            for k in links[i]:
                live[k] = 1
    return clauses, links, live


def emit(dest: Path, clauses, links, live):
    # 块零是公式中实际用到的输入，其余块之间只允许向前引用。
    index = array("I", [0])*len(live)
    counts = [0]
    out = None
    steps = 0
    serial = 0
    total = 0
    with (dest/"terms").open("wb") as terms, (dest/"inputs").open("wb") as inputs:
        for k, on in enumerate(live):
            if not on:
                continue
            index[k] = serial
            serial += 1
            c = clauses[k]
            terms.write(struct.pack(f"<{len(c)+1}H", len(c), *(2*abs(x)+(x<0) for x in c)))
            chain = links[k]
            if chain is None:
                inputs.write(U32.pack(k))
            else:
                if out is None or steps >= BUDGET:
                    if out is not None:
                        out.close()
                    out = (dest/f"{len(counts)}.trace").open("wb")
                    counts.append(0)
                    steps = 0
                out.write(U16.pack(len(chain)))
                out.write(struct.pack(f"<{len(chain)}I", *(index[x] for x in chain)))
                steps += len(chain)-1
                total += len(chain)-1
            counts[-1] += 1
    out.close()
    (dest/"parts").write_bytes(struct.pack(f"<{len(counts)}I", *counts))
    return counts, total


def digest(dest: Path) -> str:
    h = sha256()
    for p in sorted(dest.iterdir()):
        if p.name in {"terms", "parts", "inputs"} or p.suffix == ".trace":
            h.update(p.name.encode("ascii")+b"\0")
            h.update(p.read_bytes())
    return h.hexdigest()


def prepare(m: int, args) -> None:
    folder = args.cache / str(m)
    args.cache.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.cache) as td:
        work = Path(td)
        cnf, trace = work/"formula.cnf", work/"proof.lrat"
        subprocess.run([sys.executable, "-B", str(FORMULA), str(m), str(cnf)],
                       check=True, stdout=subprocess.DEVNULL)
        if args.lrat:
            trace = args.lrat
        else:
            r = subprocess.run([args.cadical, "--lrat", "--binary", str(cnf), str(trace)],
                               stdout=subprocess.DEVNULL)
            if r.returncode != 20:
                raise RuntimeError(f"分支 {m} 求解器返回 {r.returncode}")
        data = work/"data"
        data.mkdir()
        counts, steps = emit(data, *parse(cnf, trace))
        signature = digest(data)
        print(f"分支 {m}，输入 {counts[0]}，归结 {steps}，批数 {len(counts)-1}，摘要 {signature}",
              flush=True)
        # 最后写入分块索引，避免中断后把部分文件误认为完整缓存。
        folder.mkdir(exist_ok=True)
        for p in data.iterdir():
            if p.name != "parts":
                os.replace(p, folder/p.name)
        os.replace(data/"parts", folder/"parts")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("m", nargs="?", type=int, choices=range(3, 10), help="最大棱链接数")
    p.add_argument("--cadical", default=shutil.which("cadical") or "cadical", help="求解器路径")
    p.add_argument("--lrat", type=Path, help="复用指定分支的二进制 LRAT 提示")
    p.add_argument("--cache", type=Path, default=PROJECT/".lake"/"eleven", help="本地生成目录")
    args = p.parse_args()
    if args.m is None and args.lrat:
        p.error("复用提示时请给出分支编号")
    for m in range(3, 10) if args.m is None else [args.m]:
        prepare(m, args)


if __name__ == "__main__":
    main()
