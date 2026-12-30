"""执行列明的原档核验程序，比较输出和分片记录。仅在指定 --run 后启动。"""
import argparse
import json
import math
import re
import subprocess
import sys
from pathlib import Path
from tempfile import TemporaryDirectory

from sources import inventory, read_bytes, read_json, require


def evaluate(tag, file, *arguments, inputs=None):
    print(f"正在复核 {tag} 的 {file}", flush=True)
    with TemporaryDirectory(prefix="study-") as temp:
        path = Path(temp)
        script = Path(file).name
        (path / script).write_bytes(read_bytes(tag, file))
        for name, raw in (inputs or {}).items():
            require(Path(name).name == name and name.endswith(".json"), "临时数据名不合法")
            (path / name).write_bytes(raw)
        command = ([sys.executable, "-I", "-B", "-X", "utf8", script] if script.endswith(".py")
                   else ["node", "--permission", "--allow-fs-read=.", script])
        job = subprocess.run([*command, *arguments], cwd=temp, check=True, stdout=subprocess.PIPE)
    # 有些程序顺次输出多个独立的 JSON 文档。
    data = job.stdout.decode("utf-8").strip()
    parts = []
    while data:
        result, end = json.JSONDecoder().raw_decode(data)
        parts.append(result)
        data = data[end:].lstrip()
    require(parts, f"{tag} 没有输出")
    return parts[0] if len(parts) == 1 else parts


def same(tag, script, reference):
    require(evaluate(tag, script) == read_json(tag, reference), f"原始记录和复算结果不同 {tag}/{script}")


def a2():
    tag = "A0270"
    data = {"interface-data.json": read_bytes("A0263", "data.json")}
    files = sorted(n for n in inventory()[tag] if re.fullmatch(r"[ABCH]-[hv]-[1-5]\.json", n))
    require(len(files) == 16, "局部支撑数据不完整")
    data.update({n: read_bytes(tag, n) for n in files})
    out = evaluate(tag, "core-atlas-replay.py", "interface-data.json", *files, inputs=data)
    require(out == read_json(tag, "core-atlas-stats.json"), "共同场的 38 个状态不符")
    same(tag, "accounting-replay.js", "accounting-data.json")
    tag = "A0271"
    name = "transition-bank-data.json"
    out = evaluate(tag, "transition-replay.py", name, inputs={name: read_bytes(tag, name)})
    require(out == read_json(tag, "transition-stats.json"), "原尺度过渡核验不符")


def a3():
    for alt in ("FPT", "single-exponential"):
        prefix = "A3-interior-parameter-" + alt
        same("A0565", prefix + "-replay.js", prefix + "-data.json")


def a4():
    tag = "A0576"
    p = "A4-planar-K3-sharp-three-halves"
    meta = read_json(tag, p + "-data.json")
    rows = [v for i in range(1, 9) for v in read_json(tag, f"{p}-data-part{i}.json")]
    require(len(rows) == meta["recordCount"], "平面三选样本记录缺失")
    got = evaluate(tag, p + "-replay.js")
    require(got == {"records": rows, "totals": meta["totals"], "scope": meta["scope"]},
            "平面三选重组结果不符")
    p = "A4-planar-K3-three-halves-lower"
    same(tag, p + "-replay.js", p + "-data.json")
    tag = "A0910"
    prefix = "A4-downward-depth-exact-K3-equivalence"
    orig = {"banks": [read_json(tag, f"{prefix}-data-{i}.json") for i in (1, 2)],
            "boundary": read_json(tag, prefix + "-data-boundary.json")}
    require(evaluate(tag, prefix + "-replay.js") == orig, "点对深度转移记录不符")
    for tag in ("A0975", "A0984"):
        same(tag, "replay.js", "results.json")


def a5():
    p = "A5-Fano-stock28-dimension8-lowbit"
    same("A0695", p + "-replay.js", p + "-data.json")
    tag, p = "A0905", "A5-multipartite-full-jump-cubic-unbalance"
    meta = read_json(tag, p + "-data-meta.json")
    examples = [v for i in (1, 2, 3) for v in read_json(tag, f"{p}-data-{i}.json")]
    require(meta["geometric"] == len(examples), "几何数据分片不完整")
    meta["geometric"] = examples
    require(evaluate(tag, p + "-replay.js") == meta, "维数跳变的几何核验结果不符")


def b2():
    for i in range(1, 8):
        tag = f"O{i:04}"
        for prefix in (["count-", "switch-"] if i == 5 else [""]):
            out = evaluate(tag, prefix + "replay.js")
            ref = read_json(tag, prefix + "data.json")
            # 只对已知的浮点展示字段单列末位差。其他字段全部按原值比较。
            flags = []
            if i == 3:
                flags = [("counts", j, "expectationApprox") for j in (5, 7, 9, 10)]
                flags.append(("counts", 3, "log10Approx"))
            if i == 5 and prefix == "count-":
                flags = [("expectations", j, "tail") for j in (6, 7, 8)]
            for key, index, field in flags:
                x, y = out[key][index][field], ref[key][index][field]
                if x != y:
                    require(abs(x - y) <= math.ulp(y), f"近似小数超出末位 {tag}/{index}/{field}")
                    print(f"{tag} 的 {key}[{index}].{field} 仅相差一个浮点末位")
                    out[key][index][field] = y
            require(out == ref, f"原题结构核验结果不符 {tag}")


def b5():
    tag = "A0449"
    for name in ("b5-direct-all-t-lower-rotation-physical-control",
                 "b5-direct-all-t-random-local-Jordan-falsifier",
                 "b5-direct-all-t-explicit-nonsimple-physical-controls",
                 "independent-second-agent"):
        same(tag, name + "-replay.js", name + "-results.json")
    same("A0973", "replay.js", "native.json")
    for prefix in ("windmill/", "independent-K4-model/"):
        same("A0981", prefix + "replay.js", prefix + "native.json")


def c7():
    for tag, folder, length in (("A0140", "c7-26-witness", 132), ("A0144", "c7-max27-cut", 138)):
        got = evaluate(tag, f"{folder}/verify{length}.py")
        ref = read_json(tag, f"{folder}/witness{length}-results.json")
        # 同一个大整数在原报告和程序中分别使用十进制字符串和整数。
        field = "minimum_integer_probe_gap"
        got[field], ref[field] = int(got[field]), int(ref[field])
        require(got == ref, f"整轴三次词结果不符 {tag}")
    same("A0137", "c7-max26-cut/replay.js", "c7-max26-cut/results.json")
    controls, results = evaluate("A0144", "c7-max27-cut/replay.js")
    require({"controls": controls, "results": results} == read_json("A0144", "c7-max27-cut/results.json"),
            "27 字母抽象上界不符")
    tag, folder = "A0149", "c7-abstract-exact-26-27/"
    data = evaluate(tag, folder + "replay.js")
    words = {str(row["n"]): row["words"] for row in data[:-1]}
    require(data[-1] == read_json(tag, folder + "results.json")
            and words == read_json(tag, folder + "words.json"), "抽象词表与记录不符")
    same(tag, folder + "replay-nearmax.js", folder + "nearmax-results.json")
    same("A0974", "check.py", "results.json")
    same("A0982", "sharp-six-grid-check.py", "sharp-six-grid-results.json")


def main():
    groups = {
        "A1": lambda: same("A0407", "A1-separated-planar-mixed-exact-universal-threshold-replay.js",
                           "A1-separated-planar-mixed-exact-universal-threshold-data.json"),
        "A2": a2, "A3": a3, "A4": a4, "A5": a5, "B2": b2, "B5": b5,
        "C1": lambda: same("A0976", "replay.js", "results.json"),
        "C2": lambda: same("A0496", "replay.js", "results.json"),
        "C3": lambda: same("A0603", "c1_c3_free_ball_combination_equivalence-replay.js",
                           "c1_c3_free_ball_combination_equivalence-results.json"),
        "C6": lambda: same("A0930", "check.py", "results.json"), "C7": c7,
    }
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", nargs="+", required=True, choices=groups, help="按题号选择复核范围")
    for name in parser.parse_args().run:
        groups[name]()
        print(f"{name} 指定核验通过", flush=True)


if __name__ == "__main__":
    main()
