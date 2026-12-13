"""从已构建的 Lean 模块导出完整 2b 的定理依赖，并交给各验证程序重放。"""

import json
from pathlib import Path
import subprocess
import tempfile

# 跟随本项目选用的工具链。请在 lean/analysis 中用 lake env 启动。
PREFIX = Path(subprocess.check_output(["lean", "--print-prefix"], text=True).strip())
BIN = PREFIX / "bin"
MODULE = "EpsNetsAnalysis.TwoB.All"
TARGETS = {
    "EpsNets3D.TwoB." + key
    for key in (
        "full_two_b_false",
        "no_linear_strong_net",
        "inverse_ackermann_lower",
        "bucket_both",
        "bucket_at_least",
        "fat_lower",
        "dual_log_lower",
        "dual_log_at_least",
        "many_pairs",
        "cubic_switches",
        "cubic_envelope",
        "ellipse_switches",
        "ellipse_union",
        "Upper.net_window_steps",
        "Upper.net_window",
        "fixed_bucket_upper",
        "fat_upper",
        "sharp_bucket",
        "single_ratio_upper",
        "single_ratio_lower",
        "interval_dichotomy",
        "exact_order",
        "Integral.all_traces",
        "Integral.integer_anchored_lower",
        "Integral.integer_fits",
        "Integral.integer_exact",
        "Integral.integer_counterexamples",
        "window_open_table",
        "window_inner_table",
        "fat_exact_order",
        "Integral.Demo.demo",
        "question",
        "counterexample",
        "Patch.patch_limit",
        "Patch.table",
        "Patch.local_failure",
        "Patch.local_lower",
        "Patch.smooth_patterns",
        "Patch.smooth_failure",
        "Patch.smooth_lower",
        "Patch.flat.all_zero",
        "Patch.arc_failure",
        "Carrier.compact_bound",
        "Carrier.analytic_bound",
        "Carrier.analytic_linear",
        "Carrier.contact",
        "Carrier.no_contact_linear",
        "Carrier.separation",
        "Carrier.reference_contact",
    )
}
AXIOMS = {"propext", "Classical.choice", "Quot.sound"}
SHARED = {"EpsNets3D.TwoB.hard_size"}
OLD = {"EpsNets3D.cubic_hypographs_embed_in_almost_circular_ellipses"}
LOCAL = {
    "EpsNets3D.TwoB.Patch." + key
    for key in ("read_test", "patch_limit", "hard", "local_failure")
}
WATCH = TARGETS | SHARED | OLD | LOCAL
# 与 Lean 4.36 的 Lake.CLI.Check 中的内核原语表一致。
PRIMITIVES = """
    Quot Quot.mk Quot.lift Quot.ind
    Nat.add Nat.sub Nat.mul Nat.pow Nat.gcd Nat.div Nat.mod Nat.beq Nat.ble
    Nat.land Nat.lor Nat.xor Nat.shiftLeft Nat.shiftRight
    String.ofList Char.ofNat List eagerReduce Nat String String.mk Char
    optParam autoParam semiOutParam outParam
""".split()


def inspect_export(path: Path, required: set[str], forbidden: set[str]) -> None:
    """核对指定的依赖和公理。证明项本身由下面的内核重放。"""
    names = {0: ""}
    axioms, targets = set(), set()
    with path.open("rb") as source:
        version = json.loads(next(source))["meta"]["lean"]["version"]
        print("导出所用的 Lean 版本", version, flush=True)
        for raw in source:
            if not raw.startswith((b'{"in":', b'{"axiom":', b'{"thm":')):
                continue
            obj = json.loads(raw)
            if "in" in obj:
                node = obj.get("str") or obj["num"]
                prefix = names[node["pre"]]
                last = node["str"] if "str" in node else str(node["i"])
                names[obj["in"]] = prefix + "." + last if prefix else last
            elif "axiom" in obj:
                axioms.add(names[obj["axiom"]["name"]])
            elif (key := names[obj["thm"]["name"]]) in WATCH:
                targets.add(key)
    if required - targets:
        raise ValueError(f"未找到必要的声明 {sorted(required - targets)}")
    if targets & forbidden:
        raise ValueError(f"出现另一种几何实现的声明 {sorted(targets & forbidden)}")
    if axioms != AXIOMS:
        raise ValueError(f"依赖的公理集合不符，实际为 {sorted(axioms)}")
    print("已核对指定声明数", len(required), "依赖公理", sorted(axioms), flush=True)


def check_branches(folder: Path) -> None:
    """单独导出两个目标，检查共享的三次表以及各自的几何证明。"""
    branch = folder / "branch.jsonl"
    for key, used, absent in (
        ("inverse_ackermann_lower", OLD, LOCAL),
        ("Patch.local_lower", LOCAL, OLD),
    ):
        goal = "EpsNets3D.TwoB." + key
        print("单独核对几何实现的传递依赖", goal, flush=True)
        with branch.open("wb") as stream:
            subprocess.run(
                [BIN / "leanexport", MODULE, "--", *PRIMITIVES, goal],
                check=True,
                stdout=stream,
            )
        inspect_export(branch, {goal} | SHARED | used, absent)
    print("两条几何实现均已核对", flush=True)


def replay(folder: Path) -> None:
    check_branches(folder)
    proof = folder / "proof.jsonl"
    config = folder / "nanoda.json"
    with proof.open("wb") as stream:
        subprocess.run(
            [BIN / "leanexport", MODULE, "--", *PRIMITIVES, *sorted(TARGETS)],
            check=True,
            stdout=stream,
        )
    inspect_export(proof, TARGETS, set())
    config.write_text(
        json.dumps({
            "use_stdin": False,
            "export_file_path": str(proof),
            "permitted_axioms": sorted(AXIOMS),
            "unpermitted_axiom_hard_error": True,
            "num_threads": 4,
            "nat_extension": True,
            "string_extension": True,
        }),
        encoding="utf-8",
    )
    for tool, *args in (
        ("leanchecker", "--from-export", proof),
        ("leanchecker-paranoid", "--from-export", proof),
        ("lean4lean", "--import", proof),
        ("nanoda_bin", config),
        ("con-leche", proof),
        ("con-ron", proof),
    ):
        print("正在重放证明", tool, flush=True)
        subprocess.run([BIN / tool, *args], check=True)
        print("通过", tool, flush=True)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory(prefix="ellipses-2b-") as directory:
        replay(Path(directory))
