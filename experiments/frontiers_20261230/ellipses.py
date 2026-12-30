"""重放七点或八点的整数证书。按参数在临时目录中执行所列原档脚本。"""
import argparse
import json
import os
import shutil
import subprocess
import sys
import tempfile
from collections import Counter
from fractions import Fraction as Q
from pathlib import Path

from sources import HERE, export, read_bytes, read_json, require, sha

REPO = HERE.parents[1]


def python_job(folder, file, *args):
    command = [sys.executable, "-I", "-B", "-X", "utf8", file, *args]
    return subprocess.run(command, cwd=folder, check=True, stdout=subprocess.PIPE).stdout


def prepare(tmp, *ids):
    for tag in ids:
        export(tag, tmp / tag)


def atlas(tmp):
    prepare(tmp, "A0093", "A0112")
    report = json.loads(python_job(tmp / "A0093", "c4-seven-residual-A-L-2375-replay.py"))
    require(report == read_json("A0093", "c4-seven-residual-A-L-2375-result.json"),
            "低度量着色的 388 叶证书不符")
    log = python_job(tmp / "A0112", "c4-seven-phase-wave-ratio-check.py",
                     REPO, "c4-seven-wave-237-manifest.json").decode("utf-8")
    require("remaining: [21, 30]" in log and "'terms': 22002" in log and "'leaves': 745" in log,
            "非剩余方向表不符")
    print("七点方向表及低度量着色通过，余下两种镜像方向的高度量着色")


def endpoints(meta):
    # 使用有理数独立重建向外舍入的参数端点。
    scale, g = 10**12, Q(2365500838439, 10**12)
    require(meta["scale"] == scale and meta["G"] == [int(g * scale)] * 2, "商的放宽值有误")
    upper = Q(236550083843853, 10**14)
    require(g > upper and g - upper == Q(meta["GplusExcess"]) and upper == Q(meta["upperSourceStrict"]),
            "上界族的隔离区间有误")
    k0, k1 = (g * g * scale) // 1, -((-g * g * scale) // 1)
    require([k0, k1] == meta["K"], "平方区间有误")
    left = k0 * scale // (k1 - scale)
    expected = [left + (k1 - left) * i // 8 for i in range(9)]
    require(meta["Cendpoints"] == expected, "八片端点不连续或有误")


def build(folder, source, compiler):
    require(source in ("c4-seven-upper-exterior-partition.cpp",
                       "c4-seven-upper-exterior-reduced-partition.cpp"), "非预定源文件")
    exe = folder / (Path(source).stem + (".exe" if os.name == "nt" else ""))
    command = [compiler]
    if Path(compiler).stem.lower() == "zig":
        # Zig 的 libc++ 没有 GCC 的汇总头。在临时目录提供相同的标准头和整型别名。
        header = folder / "bits" / "stdc++.h"
        header.parent.mkdir(exist_ok=True)
        includes = ("algorithm array cassert bit cctype cstdint cstdio cstring climits cstdlib "
                    "iostream limits map numeric stdexcept string tuple utility vector cmath "
                    "sstream iomanip functional queue set fstream").split()
        header.write_text("".join(f"#include <{h}>\n" for h in includes)
                          + "using __int128_t = __int128;\nusing __uint128_t = unsigned __int128;\n",
                          encoding="ascii")
        command.extend(["c++", "-I."])
    subprocess.run([*command, "-O3", "-std=c++20", source, "-o", exe], cwd=folder, check=True)
    return exe


def exterior(tmp, compiler):
    folder = tmp / "A0135"
    prepare(tmp, "A0135")
    for file in ("c4-seven-upper-source-family-unique-audit.py",
                 "c4-seven-residual-analytic-symbolic-audit.py"):
        python_job(folder, file)
    print("两份符号核对通过", flush=True)
    manifest = read_json("A0135", "c4-seven-upper-exterior-partition-manifest.json")
    endpoints(manifest["endpoints"])
    require(len(manifest["runs"]) == 8, "分片数有误")
    exes, totals = {}, Counter()
    for i, ref in enumerate(manifest["runs"]):
        source = ref["checker"]
        require(ref["part"] == [i, 8], "分片编号不连续")
        if source not in exes:
            exes[source] = build(folder, source, compiler)
        job = subprocess.run([exes[source], "2365500838439", "1000000000000", "1", str(i), "8"],
                             cwd=folder, capture_output=True)
        require(job.returncode == 0, f"第 {i} 片核验程序失败，退出码 {job.returncode}")
        got = json.loads(job.stdout)
        tree = got.pop("treePrefix")
        for key, value in ref.items():
            if key not in ("checker", "treeLength", "treeSHA256"):
                require(got.get(key) == value, f"第 {i} 片的 {key} 与记录不符")
        require(len(tree) == ref["treeLength"] == got["nodes"]
                and sha(tree.encode("ascii")) == ref["treeSHA256"], f"第 {i} 片树指纹不符")
        slots, leaves = 1, Counter()
        for symbol in tree:
            require(slots > 0, "前缀树提前终止")
            if symbol in "01234":
                slots += 1
            else:
                slots -= 1
                leaves[symbol] += 1
        require(slots == 0 and dict(leaves) == got["types"] and sum(leaves.values()) == got["leaves"],
                f"第 {i} 片树结构有误")
        totals.update(nodes=len(tree), leaves=sum(leaves.values()), reducedLeaves=leaves["R"])
        print(f"第 {i} 片通过，{len(tree)} 个节点、{leaves['R']} 个解析终止叶", flush=True)
    require(dict(totals) == manifest["totals"], "分片合计与清单不符")
    print("七点的八片外部覆盖已复现，节点总数", totals["nodes"])


def eight(tmp):
    prepare(tmp, "A0697", "A0927")
    for tag, file, args in (
        ("A0927", "exact-witness-replay", ()),
        ("A0697", "fast-replay", (REPO, "10", "c4-eight-g10-manifest.json")),
    ):
        result = python_job(tmp / tag, file + ".py", *args)
        require(result.split() == read_bytes(tag, file + ".txt").split(), f"{tag} 核验不符")
        print(f"{tag} 八点证书通过", flush=True)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--run", choices=("atlas", "exterior", "eight", "all"), required=True,
                   help="选择七点方向与着色、七点外部覆盖、八点，或全部")
    p.add_argument("--cxx", default="g++", help="支持 128 位整数的 g++ 或 Zig 可执行文件")
    args = p.parse_args()
    compiler = shutil.which(args.cxx)
    if args.run in ("exterior", "all"):
        require(compiler, "外部覆盖需要 C++20 编译器，可用 --cxx 指定 g++ 或 zig")
        compiler = str(Path(compiler).resolve())
    with tempfile.TemporaryDirectory(prefix="ellipse-") as directory:
        tmp = Path(directory)
        if args.run in ("atlas", "all"):
            atlas(tmp)
        if args.run in ("exterior", "all"):
            exterior(tmp, compiler)
        if args.run in ("eight", "all"):
            eight(tmp)


if __name__ == "__main__":
    main()
