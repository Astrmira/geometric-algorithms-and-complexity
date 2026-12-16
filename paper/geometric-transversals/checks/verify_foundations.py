"""复核较早的 936 份补录材料。默认只核对文件，分组执行需要明确选择。"""
import argparse
import base64
from collections import Counter
import gzip
from hashlib import sha256
from importlib.util import find_spec
import json
import os
from pathlib import Path
import re
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

from verify_inventory import HERE, original_files, require

REPO = HERE.parents[2]
JOB_HASH = "ea00d206e84e71bcbde95c1685d6a582324713090e7ccab6376245855ea4fa03"
PYTHON = (sys.executable, "-B", "-X", "utf8")
THREADS = {"OMP_NUM_THREADS": "1", "MKL_NUM_THREADS": "1", "OPENBLAS_NUM_THREADS": "1"}
GROUPS = ("baseline", "geometry", "node", "census", "native", "channels")


def read(path):
    return path.read_text(encoding="utf-8").strip()


def compare(actual, path):
    require(actual.strip() == read(path), f"输出与原件不同，需复核 {path.parent.name}/{path.name}")


def execute(folder, args, data=None):
    result = subprocess.run(list(map(str, args)), cwd=folder, env=ENV,
                            input=data, capture_output=True, timeout=7200)
    require(result.returncode == 0, f"程序执行失败 {folder.name}/{Path(args[0]).name}，"
            f"退出码 {result.returncode}，末段 {result.stderr[-720:].decode('utf-8', 'replace')}")
    return result.stdout.decode("utf-8").replace("\r", "").strip()


def run_group(number):
    counts = Counter()
    for folder, group, expected, script, *args in jobs:
        if group != number:
            continue
        actual = execute(base / folder, [*PYTHON, script,
                         *(s.replace("@repo", str(REPO)).replace("@base", str(base)) for s in args)])
        if expected:
            compare(actual, base / folder / expected)
        counts[bool(expected)] += 1
    print(f"第 {number} 组通过，逐行比对 {counts[True]} 项，程序断言 {counts[False]} 项", flush=True)


def node_checks():
    # 294 项的两条命令共用一张回执。180 项没有单独的标准输出文件。
    def node(index, *args):
        return execute(dirs[index], ["node", *args])

    node(89, "verify.cjs")
    compare(node(90, "verify.cjs") + "\n" + node(90, "optimize.cjs"), dirs[90] / "CHECK.txt")
    for i in (91, 117):
        compare(node(i, "verify.cjs"), dirs[i] / "CHECK.txt")
    compare(node(92, "check-fast.cjs", dirs[117] / "verify.cjs"), dirs[92] / "FAST.jsonl")
    helper = dirs[92] / "all-fast.cjs"
    for i in (96, 98, 100, 102, 105, 135, 169):
        compare(node(i, "check.cjs", helper), dirs[i] / "FAST.jsonl")
    for value in ("4", "5"):
        compare(node(137, "verify.cjs", value, helper), dirs[137] / ("FAST" + value + ".jsonl"))
    compare(node(141, "check.cjs"), dirs[141] / "CHECK.jsonl")
    for i in range(111, 117):
        compare(node(i, "check.cjs", "sites.json", dirs[105] / "FAST.jsonl"), dirs[i] / "POS.jsonl")
    print("22 条 Node.js 命令通过，20 份输出文件一致，含一份联合回执", flush=True)


def compile_source(path, exe):
    if os.name == "nt":
        command = ["cl", "/nologo", "/utf-8", "/EHsc", "/std:c++20", "/O2", path, "/Fe:" + str(exe)]
    else:
        command = ["c++", "-std=c++20", "-O3", path, "-o", exe]
    process = subprocess.run(command, cwd=build, capture_output=True)
    require(process.returncode == 0, f"编译失败 {path.name}，"
            f"{(process.stdout+process.stderr)[-1800:].decode('utf-8', 'replace')}")
    return exe


def census_checks():
    compare(execute(dirs[139], [*PYTHON, "census.py"]), dirs[139] / "CENSUS.txt")
    # 完整重算会在原五行回执的第三行后另报一次独立核验结果。
    full = execute(dirs[177], [*PYTHON, "verify_b1_new.py", REPO, "--full"]).splitlines()
    require(len(full) == 6 and full[3] == "existing full all-split verifier also identical",
            "三正则图切分的完整核验记录不符")
    compare("\n".join(full[:3] + full[4:]), dirs[177] / "RESULTS.txt")
    exe = compile_source(dirs[176] / "augment.cc", build / "cubic.exe")
    compare(execute(build, [exe, "18"]), dirs[176] / "AUGMENT.txt")
    print("九个例外点分类、三正则图代表验证和至多 18 阶枚举通过", flush=True)


def compile_cpp(index, name, allsets=False):
    target = build / (str(index) + name + ("all" if allsets else ""))
    source = (dirs[index] / (name + ".cpp")).read_text(encoding="utf-8")
    if allsets:
        # 在同一搜索树上输出每一个解，取消首解处的提前退出。
        end = "if(!rem)return true;"
        require(source.count(end) == 1, "枚举终止分支发生变化")
        source = source.replace(end, r'if(!rem){for(auto i:known) cout<<i<<" ";cout<<"\n";return false;}')
    if os.name == "nt":
        source = "#include <bit>\n#include <string>\n#include <cstdlib>\n" + source.replace(
            "__builtin_popcount", "std::popcount").replace("__builtin_ctz", "std::countr_zero")
    path = target.with_suffix(".cpp")
    path.write_text(source, encoding="utf-8")
    return compile_source(path, target.with_suffix(".exe"))


def native_checks():
    def local(i, args, data=None):
        return execute(dirs[i], args, data)

    def py(i, *args, name="verify.py"):
        return local(i, [*PYTHON, name, *args])

    def check(i, output, name="CHECK.txt"):
        compare(output, dirs[i] / name)

    group = dirs[125] / "groups.txt"
    check(131, local(131, [compile_cpp(131, "general")], (dirs[128] / "grid.txt").read_bytes()))
    check(142, local(142, [compile_cpp(142, "search")]))
    cases = {145: [(79, 6), (78, 5)], 146: [(80, 56), (81, 55), (82, 54)],
             148: [("wide80", 56), ("wide81", 55), ("cube82", 54)], 171: [(0, 3), (1, 4)]}
    for i in (171, 145, 148, 146, 132, 130, 129):
        extra = []
        g = group if i in (132, 130, 129) else dirs[148 if i == 146 else i] / "groups.txt"
        exe = compile_cpp({146: 148, 129: 130}.get(i, i), "orig2" if i in (130, 129) else "census")
        if i == 171:
            extra.append(py(172, base))
        if i in (132, 130):
            extra.extend([py(i, base, build / "traces"), local(i, [exe, g, build / "traces"])])
        elif i == 129:
            extra.append(py(i, base, build))
            for case in ("top", "lower1", "lower2", "mid"):
                extra.append(case + " " + local(i, [exe, g, build / case]).splitlines()[-1])
        else:
            extra.append(py(i, build) if i == 148 else py(i, base, build))
            for name, gap in cases[i]:
                extra.append(local(i, [exe, g, build / str(name), gap]))
        check(i, "\n".join(extra))
    print("反演区间、极点小盒与端点表的 9 份回执一致", flush=True)
    for name in ("cross", "three-groups"):
        packed = (dirs[126] / (name + ".tsv.gz.b64")).read_bytes()
        (build / name).write_bytes(gzip.decompress(base64.b64decode(packed)))
    check(126, py(126))
    require(py(126, build / "three-groups", name="verify86.py") == "753 strict three-group traces",
            "三组球迹计数不符")
    for i in (85, 86, 87):
        exe = compile_cpp(126, "compatibility" + str(min(86, i)), i == 87)
        args = [exe, group, dirs[125] / "centers.tsv", build / "cross"]
        args.extend({85: [10, 12, 8], 86: [13, 14, 10, build / "three-groups"],
                     87: [15, 15, 11, build / "three-groups"]}[i])
        output = local(126, args)
        if i < 87:
            check(126, output, f"BOUND{i}.txt")
        else:
            (build / "sol").write_text(output + "\n", encoding="utf-8")
            check(164, py(164, base, build / "sol"))
            check(168, py(168, base, dirs[164], build / "sol"))
    print("兼容性、753 条三组球迹和最优解枚举通过", flush=True)


def channel_checks():
    ref = dirs[51] / "check.py"
    count = 0
    for i in (44, 50, 59, 57, 56, 55, 54, 47, 48, 74, 75, 61):
        for path in sorted(dirs[i].glob("*.py")):
            if "verify" in path.name:
                continue
            src = path.read_text(encoding="utf-8")
            expr = "(pack(X)*Kp)"
            if find_spec("gmpy2") and expr in src:
                require(src.count(expr) == 1, "大整数乘法位置不唯一")
                src = "from gmpy2 import mpz\n" + src.replace(expr, "(mpz(pack(X))*Kp)")
            tmp = build / (str(i) + "_" + path.name)
            tmp.write_text(src, encoding="utf-8")
            output = execute(build, [*PYTHON, tmp, ref])
            expected = {"check175": "CHECK175", "lower": "LOWER", "upper": "UPPER"}.get(path.stem, "CHECK")
            if i == 47:
                receipt = {"bootstrap1503": "README.md", "bootstrap1508": "FIT-1508.md",
                           "bootstrap1511": "FIT-1511.md"}[path.stem]
                digests = re.findall(r"[0-9a-f]{64}", output)
                require(len(digests) >= 2 and all(h in read(dirs[i] / receipt) for h in digests),
                        f"通道或调度摘要不符 {receipt}")
                if path.stem == "bootstrap1503":
                    execute(dirs[i], [*PYTHON, "verify-receipt.py"], output.encode())
            else:
                if i == 74:
                    # 归档文本只节录末两轮，23 轮的小数末尾补了一个零。
                    lines = output.splitlines()
                    require([int(x.split()[1]) for x in lines if x.startswith("STAGE ")] == list(range(1, 25)),
                            "阶段序号不完整")
                    output = "\n".join(x for x in lines if not x.startswith("STAGE ") or int(x.split()[1]) >= 23)
                    output = output.replace("STAGE 23 0.51561742\n", "STAGE 23 0.515617420\n")
                compare(output, dirs[i] / (expected + ".txt"))
            count += 1
            print(f"通道复核通过 {count}/16，{path.parent.name}/{path.name}", flush=True)
    require(count == 16, "通道核验任务数量错误")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", nargs="+", choices=(*GROUPS, "all"), default=[],
                        help="选择一组或多组，全部运行可用 all。原生枚举需要 C++20 编译器。")
    args = parser.parse_args()
    originals = original_files()
    with ZipFile(HERE / "foundations-bdcb7db.zip") as packet:
        names = sorted(name for name in packet.namelist() if name.endswith(".md"))
    raw = read(HERE / "foundation_jobs.json") + "\n"
    require(sha256(raw.encode()).hexdigest() == JOB_HASH and len(names) == 195, "清单与补录目录不符")
    jobs = json.loads(raw)
    require(Counter(q[1] for q in jobs) == {1: 106, 2: 44}, "基础任务分组不符")
    for name, group, expected, script, *rest in jobs:
        require(name + "/" + script in originals, f"缺少核验源文件 {name}/{script}")
        require(not expected or name + "/" + expected in originals, f"缺少标准输出 {name}/{expected}")
    print("补录归档核对通过，含 195 份说明和 150 项基础与几何任务", flush=True)
    if args.run:
        require(__debug__ and not os.environ.get("PYTHONOPTIMIZE"), "复核需要启用断言")
        with TemporaryDirectory(prefix="gtas-") as tmp:
            build = Path(tmp)
            base = build / "full"
            for name, content in originals.items():
                dest = base / name
                dest.parent.mkdir(exist_ok=True, parents=True)
                dest.write_bytes(content)
            # 序号仅指经整体摘要固定的这 195 份说明的路径字典序。
            dirs = [(base / name).parent for name in names]
            ENV = dict(os.environ, **THREADS, PYTHONUTF8="1", PYTHONDONTWRITEBYTECODE="1")
            ENV["PYTHONPATH"] = os.pathsep.join(map(str, (REPO, REPO / "experiments", base,
                                                          os.environ.get("PYTHONPATH", ""))))
            runners = [lambda: run_group(1), lambda: run_group(2), node_checks, census_checks,
                       native_checks, channel_checks]
            for name, runner in zip(GROUPS, runners):
                if name in args.run or "all" in args.run:
                    print(f"开始核验 {name}", flush=True)
                    runner()
