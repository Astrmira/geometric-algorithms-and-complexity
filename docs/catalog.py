"""从断言表和问题表重建阅读目录，检查证据路径和编号。"""
from __future__ import annotations

import argparse
from collections import Counter
import csv
from pathlib import Path
import re

DOC = Path(__file__).resolve().parent
ROOT = DOC.parent
PAPER = ROOT / "paper/geometric-transversals"
LEAN = ROOT / "lean/analysis/EpsNetsAnalysis"
KINDS = {
    "result": ("定理", "Theorem"), "bound": ("界", "Bound"),
    "example": ("指定样本", "Sample"), "enumeration": ("计算机辅助证明", "Computer-assisted"),
    "conditional": ("条件推论", "Conditional"),
}
COVERAGE = {"main": ("核心有对应", "Core"), "part": ("部分", "Partial"),
            "text": ("另读正文", "Written proof")}
AREAS = {"A": "检索与导航", "B": "复杂性", "C": "离散几何"}
STATUS = {"拟开展", "在研", "待复核", "已有界", "缺前提"}


def require(ok, msg):
    if not ok:
        raise ValueError(msg)


def read(p):
    return Path(p).read_text(encoding="utf-8-sig")


def table(path):
    with Path(path).open(encoding="utf-8-sig", newline="") as f:
        rows = list(csv.DictReader(f, delimiter="\t"))
    require(rows and all(None not in row and all(row.values()) for row in rows), f"表格缺列 {path}")
    require(len({row["id"] for row in rows}) == len(rows), f"重复编号 {path}")
    return rows


def csv_ids(s):
    return [] if s == "-" else s.split(",")


def note_paths():
    paths = sorted((ROOT / "notes").glob("[0-9]*.md"))
    notes = {q.name.split("_", 1)[0]: q for q in paths}
    require(len(paths) == len(notes), "发现冲突的笔记号")
    return notes


def programs(root=ROOT, *, current=False):
    """默认返回归档清单，工作区另行收录后续程序。"""
    records = read(root / "paper/geometric-transversals/checks/replay.tsv").splitlines()[1:]
    rows = {f"E{i:02}": x.split("\t")[0] for i, x in enumerate(records, 1)}
    rows["N43"] = "experiments/three_point_balls/finite_scales.py"
    if current:
        rows["N114"] = "paper/geometric-transversals/checks/verify_terminal.py"
        rows["N135"] = "paper/geometric-transversals/checks/verify_b1_sat.py"
        rows["N07"] = "paper/geometric-transversals/checks/verify_small_traces.py"
        rows["F00"] = "paper/geometric-transversals/checks/followup_sources.py"
        rows["F07"] = "paper/geometric-transversals/checks/verify_followup.py"
        rows["F07A"] = "paper/geometric-transversals/checks/verify_stresses.py"
        rows["F07C"] = "paper/geometric-transversals/checks/verify_pair_ceilings.py"
        rows["F07E"] = "paper/geometric-transversals/checks/verify_pair_extension.py"
        rows["F07S"] = "paper/geometric-transversals/checks/verify_pair_shards.py"
        rows["F07T"] = "paper/geometric-transversals/checks/verify_pair_two.py"
        rows["F11"] = "paper/geometric-transversals/checks/verify_shear.py"
        rows["F11D"] = "paper/geometric-transversals/checks/verify_darboux.py"
        rows["N137"] = "paper/geometric-transversals/checks/verify_planar_assembly.py"
        rows["N137G"] = "paper/geometric-transversals/checks/verify_planar_drawings.py"
        rows["FINV0"] = "paper/geometric-transversals/checks/verify_inventory.py"
        rows["FBASE"] = "paper/geometric-transversals/checks/verify_foundations.py"
        rows["FAP"] = "paper/geometric-transversals/checks/verify_aperture.py"
        rows["FNEW"] = "paper/geometric-transversals/checks/verify_frontiers.py"
        rows["FOLD"] = "paper/geometric-transversals/checks/verify_early.py"
        rows["FLOC"] = "paper/geometric-transversals/checks/verify_pair_local.py"
        rows["FINV"] = "paper/geometric-transversals/checks/verify_inverse.py"
        rows["FMOD"] = "paper/geometric-transversals/checks/verify_modular.py"
        rows["FCUT"] = "paper/geometric-transversals/checks/verify_cut_counts.py"
        rows["FTREE"] = "paper/geometric-transversals/checks/verify_tree_channel.py"
        rows["FSCALE"] = "paper/geometric-transversals/checks/verify_tree_scale.py"
        rows["FPRE"] = "paper/geometric-transversals/checks/verify_prefix_profile.py"
        rows["N139"] = "experiments/verify_relative_approximations.py"
        rows["N143"] = "experiments/verify_ball_approximation.py"
        rows["N19T"] = "experiments/verify_five_coordinate_tags.py"
        rows["NAO"] = "experiments/verify_full_odd_closure.py"
        rows["N19V"] = "experiments/verify_navigation_fibers.py"
        rows["NAI"] = "experiments/verify_observation_inverses.py"
        rows["NAQ"] = "experiments/verify_quantile_split.py"
        rows["NAS"] = "experiments/verify_saturation_switches.py"
        rows["N19S"] = "experiments/verify_split_inverses.py"
        rows["N19C"] = "experiments/verify_vc_budget_cnf.py"
        rows["V4C7"] = "experiments/verify_cubic_seven.py"
        rows["V4G"] = "experiments/verify_shared_geometry.py"
        rows["V4C5"] = "experiments/verify_local_five.py"
        rows["V4C1"] = "experiments/verify_cubic_path_order.rs"
        rows["V4C6"] = "experiments/verify_cap24_complete.py"
        rows["V4A3"] = "experiments/verify_strict_convex_nine.py"
        rows["V4AB"] = "experiments/verify_prices_and_windows.py"
        rows["V4H"] = "experiments/verify_search_memory.py"
        rows["V4P"] = "experiments/verify_convex_prices.py"
        rows["V4T"] = "experiments/verify_triangle_denominators.py"
        rows["G02"] = "experiments/geometry_20261224/verify_tubes.py"
        rows["G05L"] = "experiments/geometry_20261224/verify_seven.py"
        rows["G05U"] = "experiments/geometry_20261224/verify_tangent.py"
        rows["G12"] = "experiments/geometry_20261224/verify_tables.py"
        rows["G12P"] = "experiments/geometry_20261224/verify_phases.py"
        rows["G15"] = "experiments/geometry_20261224/verify_bonds.py"
        rows["G19P"] = "experiments/geometry_20261224/verify_ports.py"
        rows["G19L"] = "experiments/geometry_20261224/verify_length.py"
        rows["G19W"] = "experiments/geometry_20261224/verify_wheels.py"
        rows["GA1"] = "experiments/geometry_20261224/verify_lifts.py"
        rows["GA2"] = "experiments/geometry_20261224/verify_profiles.py"
        rows["H2E"] = "experiments/handbook_20261223/position_entropy.py"
        rows["H2G"] = "experiments/handbook_20261223/opposite_grids.py"
        rows["H2I"] = "experiments/handbook_20261223/adaptive_cells.py"
        rows["H2S"] = "experiments/handbook_20261223/simultaneous_secant_cuts.py"
        rows["H2T"] = "experiments/handbook_20261223/angular_rows_and_scale_transfer.py"
        rows["H2U"] = "experiments/handbook_20261223/one_sided_angular_windows.py"
        rows["H2V"] = "experiments/handbook_20261223/floored_rank_cuts.py"
        rows["H2LC"] = "experiments/handbook_20261223/local_triangle_and_cluster_counts.py"
        rows["H2CB"] = "experiments/handbook_20261223/compressed_witnesses_and_rank_blocks.py"
        rows["H2LK"] = "experiments/handbook_20261223/small_dense_sets_and_local_rank.py"
        rows["H2MW"] = "experiments/handbook_20261223/floored_edge_weights.py"
        rows["H2GS"] = "experiments/handbook_20261223/optimal_gaussian_and_gram_shells.py"
        rows["H2SG"] = "experiments/handbook_20261223/private_slope_digits_and_fixed_gaussian_prefixes.py"
        rows["H2PF"] = "experiments/handbook_20261223/three_growth_factors_for_the_prefix_table.py"
        rows["H2DP"] = "experiments/handbook_20261223/depth_packing_and_ordered_sampling.py"
        rows["H2IC"] = "experiments/handbook_20261223/direction_entropy_and_depth_limit.py"
        rows["H2FH"] = "experiments/handbook_20261223/local_arcs_and_moving_horizontal_coordinates.py"
        rows["H7C"] = "experiments/handbook_20261223/alternating_cuttings.py"
    return rows


def proof_labels(root, detailed=False):
    """从主文件按实际展开顺序读标签，跳过当前入口未编译的分支。"""
    base = root / "paper/geometric-transversals"
    anchors = {}
    active = set()

    def collect(p):
        require(p not in active, f"正文循环引用 {p}")
        active.add(p)
        stack = [True]
        for i, line in enumerate(read(p).splitlines(), 1):
            token = line.strip()
            if token == r"\ifproofdetails":
                stack.append(stack[-1] and detailed)
            elif len(stack) > 1 and token == r"\else":
                stack[-1] = stack[-2] and not stack[-1]
            elif len(stack) > 1 and token == r"\fi":
                stack.pop()
            elif stack[-1] and not token.startswith("%"):
                for name in re.findall(r"\\input\{((?:chapters/)?[\w-]+)\}", line):
                    collect(base / (name + ".tex"))
                for key in re.findall(r"\\label\{([^{}]+)\}", line):
                    require(key not in anchors, f"同一编译入口标签重复 {key} {p} 第{i}行")
                    anchors[key] = p.relative_to(root).as_posix(), i
                for name in re.findall(r"\\derivation\{([\w-]+)\}", line):
                    require((base / "chapters" / (name + ".tex")).is_file(), f"缺少详细推导 {name}")
        require(len(stack) == 1, f"未闭合的正文条件 {p}")
        active.remove(p)

    collect(base / "geometric-transversals.tex")
    return anchors


def locate(root, row, anchors=None):
    """在选择的版本上解析正文的实际标签与声明行号。"""
    if anchors is None:
        anchors = proof_labels(root)
    require(row["anchor"] in anchors, f"正文标签不存在 {row['id']} {row['anchor']}")
    refs = []
    for val in csv_ids(row["declarations"]):
        mod, theorem = val.split("@")
        base = "lean" if mod.startswith("critical/") else "lean/analysis/EpsNetsAnalysis"
        p = root / base / (mod + ".lean")
        hits = [i for i, line in enumerate(read(p).splitlines(), 1)
                if re.search(r"\b(?:lemma|theorem)\s+" + re.escape(theorem) + r"(?=[\s({[:]|$)", line)]
        require(len(hits) == 1, f"形式声明不存在或重名 {val}")
        refs.append((p.relative_to(root).as_posix(), hits[0], theorem))
    return anchors[row["anchor"]], refs


def check(rows, fronts):
    notes = note_paths()
    ids = {r["id"] for r in rows}
    require({r["chapter"] for r in rows} == {str(i) for i in range(1, 20)} | {"A"}, "章节未覆盖")
    numbered = re.findall(r"\[([0-9]+[a-z]*)\]\(([0-9]+[a-z]*_[^)/]+\.md)\)", read(ROOT / "notes/research_sources.md"))
    require(Counter((code, q.name) for code, q in notes.items()) == Counter(numbered),
            "主题索引与编号笔记未能一一对应")
    programs_by_id = programs(current=True)
    require(all((ROOT / p).is_file() for p in programs_by_id.values()), "复算清单中的文件有缺失")
    loc = {}
    anchors = proof_labels(ROOT)
    detailed = proof_labels(ROOT, detailed=True)
    missing = sorted(set(anchors) - set(detailed))
    require(not missing, f"详细推导缺少正文标签 {missing}")
    for key, where in anchors.items():
        if key.startswith(("thm:", "prop:", "lem:", "cor:")):
            require(where == detailed[key], f"两个入口的数学陈述来自不同位置 {key}")
    for row in rows:
        k = row["id"]
        require(re.fullmatch("[RX][0-9A-Z]+", k), f"结果编号有误 {k}")
        require(row["kind"] in KINDS and row["lean"] in COVERAGE, f"声明类型未知 {k}")
        require((row["declarations"] == "-") == (row["lean"] == "text"), f"证明范围与声明不符 {k}")
        require(set(csv_ids(row["notes"])) <= set(notes), f"未找到原始笔记 {k}")
        require(set(csv_ids(row["cases"])) <= set(programs_by_id), f"未找到例程 {k}")
        require(anchors.get(row["anchor"]) == detailed.get(row["anchor"]),
                f"主稿与详细推导的证据入口不同 {k}")
        loc[k] = locate(ROOT, row, anchors)
    require(any(t["id"] == "R19C" and t["kind"] == "enumeration" and
                {"N137", "N137G"} <= set(csv_ids(t["cases"])) for t in rows),
            "平面无向归约缺少模板或整图证书")
    require((PAPER / "checks/planar-assembly.tex").is_file() and
            (PAPER / "checks/planar_construction.py").is_file(), "缺少原始对偶清单或整图构造器")
    require(all(t["kind"] == "example" for t in rows if t["id"].startswith("X")), "指定样本被误计为全称结论")
    anchors = re.findall(r'<a id="([abc]\d+)"></a>', read(notes["132"]))
    require([r["id"].lower() for r in fronts] == anchors, "研究问题与笔记 132 锚点未对齐")
    for r in fronts:
        require(r["status"] in STATUS and AREAS[r["id"][0]] == r["area"], f"问题分类有误 {r['id']}")
        require(set(csv_ids(r["related"])) <= ids, f"未找到对应断言 {r['id']}")
    return notes, loc


def fmt(link, name):
    return f"[{name}](../{link})"


def result_text(rows, notes, loc, en=False):
    code = "en" if en else "zh"
    out = [("# Statements and supporting evidence" if en else "# 逐项结果与证明范围"), ""]
    if en:
        out.extend(["[Guide](README.en.md) · [中文](results.md) · [Monograph](../paper/geometric-transversals/geometric-transversals.pdf) · [Lean map](../lean/analysis/checks/Transversals.md) · [Source inventory](absorption.tsv) · [PDF pages](pages.tsv)", "",
                    "Each row is an assertion or a direction of a proof. R denotes 1/ε, or N/r at an integer threshold. H(N,r) maximizes the minimum strong net size over samples of size N. A marked sample is an example. A conditional implication retains its hypotheses.", "",
                    "The Lean column concerns the named assertion. **Core** identifies a matching principal statement. **Partial** identifies a direction or witness. **Written proof** points to an argument for which this table makes no claim of full formalization. The labels do not indicate peer review.", ""])
    else:
        out.extend(["[研究入口](../README.md) · [English](results.en.md) · [综合稿](../paper/geometric-transversals/geometric-transversals.pdf) · [Lean 逐章对照](../lean/analysis/checks/Transversals.md) · [后续问题](frontiers.md) · [几何分项](geometry-frontiers.md) · [复核清单](absorption.tsv) · [双版页码](pages.tsv)", "",
                    "每行是一条可以单独核对的断言，可能只是一侧估计或一个指定样本。R = 1/ε，整数门槛时 R = N/r。H(N,r) 先对每个 N 点输入取强网的最小大小，再对所有输入取最大值。", "",
                    "断言性质和 Lean 对应程度分开标注。**核心有对应**只指本行的核心陈述。**部分**指方向、见证或带额外前提的结果。**另读正文**表示此处没有列出等强度的形式证明。所有标注均与期刊或会议评审状态无关。", ""])
    groups = [(1,3),(4,6),(7,9),(10,12),(13,14),(15,19),(20,20)]
    for lo, hi in groups:
        heading = ("Appendix A" if en else "附录 A") if lo == 20 else (
            f"Chapters {lo}–{hi}" if en else f"第 {lo}–{hi} 章")
        columns = ("ID · evidence | Statement | Scope | Lean | Sources" if en else
                   "编号与性质 | 可引用陈述 | 量词和边界 | Lean | 原始材料")
        out.extend(["## " + heading, "", "| " + columns + " |", "|---|---|---|---|---|"])
        for row in rows:
            n = 20 if row["chapter"] == "A" else int(row["chapter"])
            if not lo <= n <= hi:
                continue
            key = row["id"]
            (f, i), refs = loc[key]
            lean = " · ".join([COVERAGE[row["lean"]][int(en)]] +
                              [fmt(f"{path}#L{line}", name) for path, line, name in refs])
            primary = fmt(f"{f}#L{i}", ("Ch. " if en else "章节 ") + row["chapter"]) if n != 20 else fmt(f"{f}#L{i}", "A")
            links = [fmt(notes[k].relative_to(ROOT).as_posix(), k) for k in csv_ids(row["notes"])]
            links.extend(fmt("experiments/README.md#" + c.lower(), c) for c in csv_ids(row["cases"]))
            tag = f'<a id="{key.lower()}"></a>**{key}** · ' + KINDS[row["kind"]][int(en)]
            out.append(" | ".join(["| " + tag, row["claim_"+code], row["scope_"+code], lean,
                                   " · ".join([primary] + links) + " |"]))
        out.append("")
    return "\n".join(out)


def frontier_text(rows):
    out = ["# 待研究方向", "", "[研究入口](../README.md) · [逐项成果](results.md) · [C1–C7 分项结论](geometry-frontiers.md) · [原始问题与全部子问题](../notes/132_research_frontiers.md) · [按主题查笔记](../notes/research_sources.md)", "",
           "[手册第 2 问](monograph-plan.md#execution)另列为当前主线，[第 7 问的存在性定理](results.md#r17z)已收入第 17 章。", "",
           "每行只跟踪还需要证明、检验或设计的内容。已有构造、条件定理和界可以作为起点。下列状态均不计作已解决。", "",
           "“拟开展”指列出的下一项任务尚无随仓完备结果，不能据此推断从未有人尝试。“待复核”保留已有书面推导。“已有界”仍缺匹配方向。“缺前提”明确指出条件推论的断点。“在研”列出正在研究的目标。", ""]
    for group, label in AREAS.items():
        out.extend([f"## {group}　{label}", "", "| 问题 · 状态 | 已有依据 | 尚缺的结论 | 下一项工作 |", "|---|---|---|---|"])
        for row in rows:
            if row["area"] != label:
                continue
            n = row["id"]
            links = " · ".join(f"[{k}](results.md#{k.lower()})" for k in csv_ids(row["related"]))
            out.append(f'| <a id="{n.lower()}"></a>[{n} {row["topic"]}](../notes/132_research_frontiers.md#{n.lower()}) · **{row["status"]}** | {row["baseline"]} {links} | {row["remaining"]} | {row["first"]} |')
        out.append("")
    out.extend(["## 还在计划中的具体工作", "",
                "- A1 的合成数据与真实数据对照、B4 的保分布归约、C5 的跨族同尺度比较各有独立问题。方案、试算和一般定理分开保存。",
                "- [精确算法计划](../notes/136_exact_algorithm_plan.md)记录代表选择、递归成本和可传回 3-SAT 的时间目标。穷举小实例只核对相应规模。",
                "- [原题对照](../notes/132_research_frontiers.md#crosswalk)保留旧题号。若某个子问题得到答案，只将已证明且量词相符的陈述移到结果表，继续保留其余部分。", ""])
    return "\n".join(out)



def programs_text(rows):
    pkg = programs(current=True)
    table_rows = table(DOC / "programs.tsv")
    require(list(pkg) == [r["id"] for r in table_rows], "程序编号与总稿清单不一致")
    out = ["# 计算证书、穷举和探索程序", "",
           "[结果表](../docs/results.md) · [核验步骤](../docs/verification.md) · [总稿原始复算清单](../paper/geometric-transversals/checks/replay.tsv) · [原始笔记](../notes/README.md)", "",
           "每个编号对应一个程序。E01–E31 按总稿清单的行号排列。额外复算中，N07 核对第 7 章的十点与十五点见证，N114 直接用附录 B 的数据复算第 17 章的两轮上界，N135 核对第 19 章的公式归约。N137 复核无向预算归约的坐标及证书，N137G 另查两张完整装配。F 系列复核新增材料，见[推导与复算范围](../docs/proof-sources.md)。下列链接打开工作区文件。需要逐字重放时使用归档中的同名文件，尤其留意 E04 的历史版本。", "",
           "[G 系列的源表、复算与范围](geometry_20261224/README.md)和[手册第 2、7 问的复算](handbook_20261223/README.md)分别维护。程序索引选列与证据表直接对应的入口。", "",
           "E11 证明下界所需的实例，E14 枚举上界所需的组合对象，适用性需读第 7 章。E19 核对含 380 个基础圆盘的早期版本。第 17 章把这些圆盘压到一个，须另查正文及形式声明。N43 的两个精确值不决定同样规模的最坏情形。", "",
           "| 编号 | 核验对象 | 源文件 | 对应断言 |", "|---|---|---|---|"]
    for entry in table_rows:
        k = entry["id"]
        p = pkg[k]
        refs = [r["id"] for r in rows if k in csv_ids(r["cases"])]
        links = " · ".join(f"[{ref}](../docs/results.md#{ref.lower()})" for ref in refs) or "补充例程"
        out.append(f'| <a id="{k.lower()}"></a>{k} | {entry["zh"]} | [{Path(p).name}](../{p}) | {links} |')
    out.extend(["", "## 其他实验", "",
                "- [相对近似](verify_relative_approximations.py)与[球的绝对近似](verify_ball_approximation.py)分别核对[手册第 9 问](../notes/139_handbook47_relative_approximations.md)与[第 8 问](../notes/146_sharp_ball_approximation_lower_bound.md)。在仓库根目录执行 `python -B -X utf8 experiments/verify_relative_approximations.py` 或 `python -B -X utf8 experiments/verify_ball_approximation.py`。这里只检查指定规模的算术和恒等式，普遍界见专著第 3、10 章。",
                "- [平面外部刺点](verify_separated_bending.py)用整数消元复核[初始构造](../notes/263_planar_weak_nets_by_separated_bending.md)。[二进斜率与投影](verify_weak_net_transfer.py)用标准库和 SymPy 复算[二进求和](../notes/264_dyadic_directions_in_a_planar_weak_net.md)、[原像个数](../notes/265_projecting_flat_queries_and_quadratic_moments.md)和[长短弦](../notes/266_limits_of_quadratic_grid_replacement.md)。运行 `python -B -X utf8 experiments/verify_separated_bending.py` 和 `python -B -X utf8 experiments/verify_weak_net_transfer.py`。只核对有限例。",
                "- [两个二次坐标](verify_two_quadratic_coordinates.py)用整数复算[平方差、切向残差及二进求和](../notes/272_two_quadratic_coordinates_for_planar_weak_nets.md)。[有理曲线](verify_rational_grid_chords.py)用分数复算[长短弦与锚点](../notes/273_rational_grid_curves_and_cubic_direction_counts.md)。两者只用标准库，有限复算不代替一般证明。",
                "- [压缩矩](verify_encoded_mean.py)复算[均值与截距](../notes/274_an_encoded_mean_in_quadratic_moment_lifts.md)，[等差列](verify_progression_entropy.py)核对[锚点与数字独立表](../notes/275_progressions_sparse_supports_and_entropy.md)。[平面截段](verify_planar_intercept_packing.py)用整数及分数核对[一般上界](../notes/276_a_polylogarithmic_loss_for_general_planar_weak_nets.md)的楔、三角形、分割墙和尺度求和。",
                "- [三维截平面](verify_planar_slice_arrays.py)核对[删行与删列](../notes/277_slicing_spatial_weak_nets_by_a_plane.md)、重复标号、齐次截点和锚点原像的半空间条件。",
                "- [一般凸截面](verify_transverse_tables.py)核对[连续删除](../notes/278_a_sharp_threshold_for_convex_sections_of_transversals.md)、[降维参数](../notes/279_planar_transfer_for_weak_nets_in_every_dimension.md)和[中位数见证](../notes/280_transverse_tables_and_projected_products_of_simplices.md)。[线段扩张](verify_segment_extensions.py)在五组直积上用整数暴露形式逐面核对[投影骨架](../notes/281_preserving_skeleta_when_adding_segment_factors.md)。两项只用标准库。",
                "- [竖直平移](verify_vertical_profiles.py)用有理数核对[截段舍入和内接区域](../notes/282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md)、[体积比归一化](../notes/283_volume_ratios_and_weak_nets_in_fixed_dimension.md)及[长短弦位移](../notes/284_coordinate_cost_of_the_planar_lower_bound.md)。运行 `python -B -X utf8 experiments/verify_vertical_profiles.py`。",
                "- [有序窄带](verify_ordered_strips.py)用整数和有理数核对[二叉树计数](../notes/285_sampling_blocks_by_binary_interpolation_trees.md)、[恢复参数](../notes/286_bounded_round_recovery_in_sparse_tables.md)、[平移与三点残差](../notes/287_ordered_strips_and_planar_weak_nets_with_one_rational_coordinate.md)以及[退化截面](../notes/288_arithmetic_preservation_for_affine_sections.md)。运行 `python -B -X utf8 experiments/verify_ordered_strips.py`。",
                "- [四指标弯曲](verify_four_index_bending.py)核对[平面下界](../notes/293_four_direction_indices_in_planar_weak_nets.md#mark)的方向数字、曲率行列式、外推和步长求和，以及[整数位数版本](../notes/294_optimal_grid_growth_and_bits_for_four_indices.md#bits)中扰动后的二次矩恒等式。运行 `python -B -X utf8 experiments/verify_four_index_bending.py`。",
                "- [等差列锚点](verify_progression_anchors.py)核对[速度分档](../notes/295_speed_levels_without_a_common_step.md#local)、[整数模型](../notes/296_short_integer_models_for_popular_differences.md#relations)、[模素数锚点](../notes/297_modular_anchors_for_polynomially_many_steps.md#anchor)和[线性形式取整](../notes/298_sparse_boxes_and_rounding_a_linear_speed.md#round)。运行 `python -B -X utf8 experiments/verify_progression_anchors.py`。",
                "- [双尺度恢复](verify_three_role_recovery.py)核对[三种位置的分层抽样](../notes/299_three_roles_in_bounded_depth_recovery.md#sample)、[插值精度](../notes/300_two_horizontal_scales_for_stable_interpolation.md#precision)及[三角形与斜率](../notes/301_planar_weak_nets_without_horizontal_spread.md#sample)。运行 `python -B -X utf8 experiments/verify_three_role_recovery.py`。",
                "- [重数与叶位选块](verify_translation_multiplicity_and_block_choices.py)核对[先前平移](../notes/353_counting_all_earlier_translations_in_planar_weak_nets.md#main)、[再剪密度](../notes/354_density_selection_and_spread_over_recovery_blocks.md#main)、[两项计数](../notes/355_two_sources_of_savings_in_binary_recovery_trees.md#main)及[三次根指数](../notes/357_a_cubic_exponent_for_weak_nets_with_one_free_coordinate.md#main)。运行 `python -B -X utf8 experiments/verify_translation_multiplicity_and_block_choices.py`。",
                "- [直线交点与窄带分解](verify_projected_crossing_and_band_charges.py)核对[代表线](../notes/358_early_line_choices_and_projected_crossing_counts.md#main)、[平衡计费](../notes/359_a_balanced_decomposition_of_ordered_affine_bands.md#main)、[符号表](../notes/361_near_linear_weak_nets_after_horizontal_perturbations.md#patterns)和[重心系数](../notes/362_weak_nets_with_one_adversarial_coordinate_after_perturbation.md#anchors)。运行 `python -B -X utf8 experiments/verify_projected_crossing_and_band_charges.py`。",
                "- [端点质量与距离档](verify_endpoint_measures_and_dispersed_baselines.py)核对[两端点引理](../notes/364_disjoint_intervals_with_two_endpoint_measures.md#main)、[直线选择](../notes/365_joint_slopes_and_intercepts_for_sparse_horizontal_bins.md#main)、[基线](../notes/367_finitely_many_baselines_and_nets_for_dispersed_rows.md#finite)和[移动原点](../notes/369_uniform_control_of_distance_bins_about_every_origin.md#rank)。运行 `python -B -X utf8 experiments/verify_endpoint_measures_and_dispersed_baselines.py`。",
                "- [有序行、匹配和交叉次数](verify_interpolation_matchings_and_crossing_charges.py)核对[分位点](../notes/371_common_distance_scales_from_local_bins_and_rank_quantiles.md#main)、[时间块](../notes/373_multiple_matchings_at_separated_scales_of_affine_error.md#time)、[三点构造](../notes/376_a_quadratic_example_for_matchings_of_affine_errors.md#main)与[交叉计数](../notes/380_crossings_and_partitions_for_separated_affine_rows.md#main)。运行 `python -B -X utf8 experiments/verify_interpolation_matchings_and_crossing_charges.py`。",
                "- [非凸星与两图交叠](verify_lower_star_heights_and_coarsening.py)核对[删点时调整邻点高度](../notes/381_removing_lower_vertices_without_creating_tilted_maxima.md#notch)的例子和[交叠对的计数](../notes/382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#trace)。运行 `python -B -X utf8 experiments/verify_lower_star_heights_and_coarsening.py`。",
                "- [浅层曲面切口](verify_shallow_surface_cuts.py)配合[笔记 386](../notes/386_cutting_a_surface_with_few_vertices_far_from_the_boundary.md#main)核对切图、长路径共用树边和切开后的亏格。运行 `python -B -X utf8 experiments/verify_shallow_surface_cuts.py`。",
                "- [抽样换面与折棱](verify_direct_switches_and_fold_cuts.py)配合[笔记 390](../notes/390_slits_and_the_graph_of_true_folds_without_triple_points.md#main)按子样本重画包络，检查遮挡概率、截段开带和无三重交的裂缝例。运行 `python -B -X utf8 experiments/verify_direct_switches_and_fold_cuts.py`。",
                "- [切片相交团](verify_ordered_section_cliques.py)核对[字母分部](../notes/406_local_clique_costs_for_third_order_sequences.md#weighted)、[原面投影](../notes/410_projecting_a_face_walk_onto_a_subarrangement.md#main)、邻域筛选、共同标签的团矩及逐层团核。运行 `python -B -X utf8 experiments/verify_ordered_section_cliques.py`。",
                "- [凸支撑与测试](verify_convex_face_tests.py)核对[有向交叉和公共凸链](../notes/413_convex_supports_of_letters_spanning_a_face_interval.md#main)、[两类符号变化](../notes/414_a_sharp_bound_on_changes_detected_by_tests_on_a_face.md#main)及斜率分块的共同名单。运行 `python -B -X utf8 experiments/verify_convex_face_tests.py`。",
                "- [侧向通道与相对净空](verify_lateral_clearance.py)检查[三点严格比较](../notes/444_relative_clearance_above_many_parallel_floor_segments.md#three)、分岔格计费、[真段顺逆次序与上下沿插值](../notes/448_linear_relative_clearance_until_the_last_widest_section.md#tangent)。运行 `python -B -X utf8 experiments/verify_lateral_clearance.py`。",
                "- [实穿通道尾部](verify_terminal_channels.py)核对[递归表](../notes/449_grounded_envelopes_with_relative_separation_after_inversion.md#square)与[射影后的间隙](../notes/450_sharp_relative_clearance_cost_in_crossed_convex_channels.md#fences)，运行 `python -B -X utf8 experiments/verify_terminal_channels.py`，可加 `--deep`。另可运行 `python -B -X utf8 experiments/verify_ordered_channel_shields.py`，复算[窄挡片](../notes/452_local_end_shields_protect_the_whole_lateral_extension.md#shield)及[不同组的三法向检验](../notes/453_sharp_cost_of_ordered_crossed_channel_walls_in_any_fixed_number_of_directions.md#outer)。",
                "- [两条出口和局部窗口](verify_exit_lines_and_roof_windows.py)核对[截段端点定位](../notes/462_localizing_direct_and_lateral_switches_at_true_edges.md#slit)、[极端接触](../notes/463_extreme_contacts_for_many_permanent_cuts_on_actual_roofs.md#pin)与[开室尖端](../notes/465_room_bounds_for_quadratic_subdivisions_with_many_slits.md#windows)，运行 `python -B -X utf8 experiments/verify_exit_lines_and_roof_windows.py`。",
                "- [局部拼合](verify_selected_roof_links.py)核对[三重交的完整链环](../notes/467_roof_windows_with_arbitrary_triple_points.md#rank)，运行 `python -B -X utf8 experiments/verify_selected_roof_links.py`。",
                "- [逐星取锥](verify_persistent_apex_cones.py)核对[两侧体积](../notes/471_persistent_fixed_edges_in_the_two_star_reductions.md#rays)与[底链的相消](../notes/470_many_changes_of_apex_over_the_same_polygonal_chain.md#boundary)，运行 `python -B -X utf8 experiments/verify_persistent_apex_cones.py`。",
                "- [嵌套底链复算](verify_nested_fan_blocks.py)核对[扇面与耳片支撑](../notes/504_global_support_for_a_fan_and_all_its_removed_ears.md#main)、[退化历史](../notes/506_shortcuts_of_a_rising_fan_cancel_the_entire_ear_history.md#induct)和[任意退出次序](../notes/509_realizing_every_nested_exit_schedule_by_concave_caps.md#main)。运行 `python -B -X utf8 experiments/verify_nested_fan_blocks.py`。",
                "- [弦下包络复算](verify_chord_envelopes.py)逐一重建[入场、离场和端点分组](../notes/510_linear_lower_envelopes_of_parabola_chords.md#repeat)。运行 `python -B -X utf8 experiments/verify_chord_envelopes.py`。",
                "- [长弦名单](verify_power_chord_lists.py)和[首末接触](verify_extreme_contacts_on_clipped_traces.py)分别核对[指定端选择](../notes/514_chord_envelopes_with_inverse_ackermann_dependence_on_the_degree.md#phase)和[原端点可达性](../notes/516_direct_switches_outside_a_sparse_list_at_all_sampling_rates.md#list)。运行 `python -B -X utf8 experiments/verify_power_chord_lists.py` 和 `python -B -X utf8 experiments/verify_extreme_contacts_on_clipped_traces.py`。",
                "- [抛物线内区](verify_inner_zone_expiration.py)与[连接森林](verify_slit_connection_forests.py)复算[空矩形](../notes/531_a_vacant_rectangle_and_disjoint_future_blocks_after_a_release.md#main)、[同组退出和重现](../notes/519_one_endpoint_group_can_recur_with_arbitrarily_many_prior_and_later_uses.md#main)、[连通性及分隔计数](../notes/521_two_polynomial_partitions_and_permanent_cuts_through_slits.md#protect)。运行 `python -B -X utf8 experiments/verify_inner_zone_expiration.py` 和 `python -B -X utf8 experiments/verify_slit_connection_forests.py`。",
                "- [有序组树](verify_inner_zone_branching.py)和[成批重现](verify_inner_zone_layers.py)用多项式最高项比较复算[分叉构造](../notes/527_every_ordered_group_tree_has_a_parabolic_realization.md#main)与[长串构造](../notes/532_many_shared_endpoint_groups_on_simultaneous_long_parabolic_runs.md#main)。运行 `python -B -X utf8 experiments/verify_inner_zone_branching.py` 和 `python -B -X utf8 experiments/verify_inner_zone_layers.py`。",
                "- [标记段间的四边形](verify_seam_quadrilaterals.py)按面遍历核对[整排合并](../notes/533_contracting_the_quadrilateral_faces_between_marked_seams.md#main)。[被动截面](verify_passive_sections.py)用有理高度与边界链环核对[切后回路](../notes/537_cutting_an_active_roof_by_complete_plane_sections.md#plane)。运行 `python -B -X utf8 experiments/verify_seam_quadrilaterals.py` 和 `python -B -X utf8 experiments/verify_passive_sections.py`。",
                "- [回填与同调单射](verify_room_completion.py)用二元边界矩阵核对[非凸分室中补回内部空洞](../notes/542_an_auxiliary_curved_roof_and_a_straight_subsurface_with_injective_homology.md#fill)前后包含映射的核。运行 `python -B -X utf8 experiments/verify_room_completion.py`。",
                "- [直链与断桥](verify_straight_chain_fillings.py)核对分叉势、路径递推、选定方向的加点等式、受阻列估价与[有理数直带](../notes/567_straight_chains_fill_a_strip_that_is_expensive_for_every_bridge_deletion.md#verify)。运行 `python -B -X utf8 experiments/verify_straight_chain_fillings.py`。",
                "- [边界扇形](verify_boundary_fan_trimming.py)用整数和有理数复核最外截段、侧边的独占收费及[起伏外链的截口](../notes/568_trimming_boundary_fans_at_the_outermost_blue_crossbar.md#check)。运行 `python -B -X utf8 experiments/verify_boundary_fan_trimming.py`。",
                "- [切口次序与重数](verify_red_orders_and_capacity.py)检查[单次加入](../notes/575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#record)的拆分、合并及纪录数，[指定重数](../notes/577_counting_red_assignments_with_prescribed_multiplicities_by_polynomial_capacity.md#capacity)与复制列的系数，以及按室增设缺口后的间隔。运行 `python -B -X utf8 experiments/verify_red_orders_and_capacity.py`。",
                "- [交替稀疏](verify_alternating_roof_thinning.py)核对[两端开缝](../notes/581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#thin)、模二相对链限制和[逐层长面秩](../notes/584_a_dyadic_sum_of_inner_ranks_for_general_two_color_roofs.md#long)。运行 `python -B -X utf8 experiments/verify_alternating_roof_thinning.py`。",
                "- [截线替换](verify_track_cuts_and_relative_generators.py)在离散曲面上核对[接回轨道](../notes/587_cutting_a_surface_by_first_visits_to_transverse_tracks.md#route)、每个前缀的亏秩及[三维精确分割](../notes/590_quadratic_plus_triples_exact_tetrahedral_subdivisions_for_triangles.md#choose)所用剩余生成系的费用。运行 `python -B -X utf8 experiments/verify_track_cuts_and_relative_generators.py`。",
                "- [截面证书](verify_disjoint_section_witnesses.py)核验[端点时钟](../notes/591_ordered_endpoint_lists_under_random_edge_cuts.md#law)、[无交叉分组](../notes/593_compressing_disjoint_planar_polygons_by_boundary_witnesses.md#count)和[对称差抽样](../notes/594_exponential_occupancy_of_adaptive_sample_empty_planar_cells.md#pack)。运行 `python -B -X utf8 experiments/verify_disjoint_section_witnesses.py`。",
                "- [双侧刚性复算](verify_two_sided_incidence_rigidity.py)核验[关联雅可比](../notes/598_a_constant_number_of_point_pins_for_both_moving_coordinates.md#pins)、[投影链](../notes/600_a_uniformly_conditioned_incidence_system_with_quadratically_many_matched_triples.md#inverse)、[抽样积分](../notes/601_two_sided_power_density_survives_independent_vertex_sampling.md#sparse)和[混合读取](../notes/602_many_disjoint_regular_systems_recover_the_same_long_rows.md#read)。运行 `python -B -X utf8 experiments/verify_two_sided_incidence_rigidity.py`。",
                "- [通道与二元表复算](verify_channel_cores_and_binary_prices.py)核验[第一次封口](../notes/603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode)、[空包](../notes/606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md#packets)、[单包含图](../notes/607_vertex_prices_for_unsampled_differences_of_local_binary_patterns.md#unit)和[局部接合](../notes/608_stopped_affine_cores_on_a_disk_have_constant_moments_at_all_contacts.md#check)。运行 `python -B -X utf8 experiments/verify_channel_cores_and_binary_prices.py`。",
                "- [平行墙与间隙路线复算](verify_parallel_walls_and_gap_routes.py)核验[路线恢复](../notes/610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode)、[保格见证](../notes/613_preserving_a_cell_under_deletion_of_edge_only_marks.md#main)及[角列凸包的边界接触](../notes/615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#check)。运行 `python -B -X utf8 experiments/verify_parallel_walls_and_gap_routes.py`。",
                "- [带格与角列凸包复算](verify_compressed_spatial_cores.py)核验[整串合并](../notes/616_compressing_parallel_chords_between_zero_thickness_sides.md#bands)、[两种删样](../notes/617_local_retention_of_trapezoids_bands_and_exposed_tips.md#main)及[凸包接触](../notes/619_unscaled_exponential_moments_for_all_spatial_column_cores.md#check)。运行 `python -B -X utf8 experiments/verify_compressed_spatial_cores.py`。",
                "- [外缘与贯穿截面复算](verify_outer_chord_prices.py)核验[平行分段](../notes/621_extreme_fold_chords_survive_parallel_subdivision.md#parallel)、[子弦读回](../notes/622_reading_one_subchord_on_the_smaller_real_sample.md#main)和[贯穿二分](../notes/624_transverse_sections_left_after_raising_the_outer_chords.md#check)。运行 `python -B -X utf8 experiments/verify_outer_chord_prices.py`。",
                "- [横线、邻格与旧边复算](verify_marked_columns_and_old_sides.py)核验[混合对](../notes/626_cost_of_any_number_of_additional_crossbars_with_one_priced_end.md#pairs)、[两岸计数](../notes/628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#bridge)和[矩形操作](../notes/629_closed_layers_without_marked_edges_and_the_four_old_sides.md#check)。运行 `python -B -X utf8 experiments/verify_marked_columns_and_old_sides.py`。",
                "- [阶梯形精确复算](verify_histogram_cuttings.py)核验[止列见证](../notes/637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through)、[竖侧与前缀](../notes/638_sharp_cuttings_on_histogram_components_by_nested_roof_prefixes.md#check)。运行 `python -B -X utf8 experiments/verify_histogram_cuttings.py`。",
                "- [嵌套列树复算](verify_nested_column_trees.py)核验[逐次归还](../notes/641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#schedule)、[右侧见证和移动切口](../notes/643_column_trees_can_start_at_an_unregistered_interior_red_wall.md#check)。运行 `python -B -X utf8 experiments/verify_nested_column_trees.py`。",
                "- [交集树复算](verify_intersection_tree_cuttings.py)核验[双向选边](../notes/649_a_tree_of_intersections_from_laminarity_inside_each_column.md#ends)和[两岸记录与拆并](../notes/650_sharp_cuttings_for_components_without_an_induced_domino.md#check)。运行 `python -B -X utf8 experiments/verify_intersection_tree_cuttings.py`。",
                "- [两向截短复算](verify_two_directional_trimming.py)核对[传送](../notes/654_transporting_a_negative_chord_end_along_a_true_fold.md#step)、[接触开缝](../notes/656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends)和[缺角阵判据](../notes/657_the_exact_obstruction_to_two_directional_trimming_is_a_rectangular_domino.md#check)。运行 `python -B -X utf8 experiments/verify_two_directional_trimming.py`。",
                "- [相邻公共行和稀疏插值复算](verify_block_contacts_and_sparse_interpolation.py)核对[常规延续](../notes/658_a_triangle_has_at_most_one_regular_continuation_across_each_side.md#unique)、[上带访问](../notes/661_sparse_interpolation_removes_the_product_of_edge_load_and_roof_size.md#two)和[逐行停止](../notes/664_local_row_weights_and_sharp_cuttings_for_bounded_blue_contacts.md#check)。运行 `python -B -X utf8 experiments/verify_block_contacts_and_sparse_interpolation.py`。",
                "- [单调带与单侧间隙复算](verify_monotone_strips_and_one_sided_gaps.py)核对[分组](../notes/666_random_boundaries_and_a_common_fold_in_monotone_strips.md#choice)、[封口逆推](../notes/670_decoding_below_floor_ghosts_from_a_one_sided_wall_trace.md#collapse)和[分摊跳幅](../notes/672_boundary_records_and_reading_all_monotone_strips_without_a_step_bound.md#check)。运行 `python -B -X utf8 experiments/verify_monotone_strips_and_one_sided_gaps.py`。",
                "- [折返列带与截短复算](verify_reversing_strips_and_chord_escape.py)核对[候选高度](../notes/673_weighted_records_for_boundaries_with_contained_columns.md#count)、[逐行拆并](../notes/675_reading_the_actual_triangles_after_arbitrary_reversals_of_a_strip.md#schedule)、[突起](../notes/677_packing_rows_after_compressing_shallow_changes_of_both_ends.md#main)和[退回换弦](../notes/680_an_averaged_escape_cost_for_strips_with_unbounded_excursions.md#check)。运行 `python -B -X utf8 experiments/verify_reversing_strips_and_chord_escape.py`。",
                "- [非等距列的整数与有理数复算](verify_four_fine_indices.py)核对[两段数位](../notes/682_four_fine_indices_on_a_shared_set_of_binary_positions.md#digits)、[四个幂的展开](../notes/683_separating_slopes_without_an_integer_direction_tag.md#main)、[共同前缀](../notes/684_planar_weak_nets_beyond_the_arithmetic_progression_bound.md#fine)和[二阶矩](../notes/681_marking_unequally_spaced_rows_by_two_slope_references.md#proof)。运行 `python -B -X utf8 experiments/verify_four_fine_indices.py`。",
                "- [递归数位复算](verify_recursive_time_codes.py)核对[两个模编号](../notes/685_two_injective_height_indices_from_recursive_binary_positions.md#main)、[多层时刻表](../notes/686_uniform_interval_counts_and_coverage_through_every_time_scale.md#main)、[斜率修正](../notes/687_a_small_slope_correction_shared_by_all_coarse_indices.md#main)和[刺点费用](../notes/688_recursive_improvement_for_planar_weak_nets_and_piercing.md#charge)。运行 `python -B -X utf8 experiments/verify_recursive_time_codes.py`。",
                "- [平移与熵复算](verify_translated_positions.py)核对[相关增量](../notes/689_an_entropy_bound_for_correlated_increments_on_the_same_anchor.md#tools)、[共同位移](../notes/690_the_seven_fourths_exponent_for_four_translated_positions.md#main)及[列内的分离](../notes/691_piercing_and_hadwiger_debrunner_consequences_of_recursive_times.md#main)。运行 `python -B -X utf8 experiments/verify_translated_positions.py`。",
                "- [单一方向与朝向射线](verify_one_direction_and_orientation_rays.py)复算[三方向插值、最大子式换行、误差比与极射线分解](../notes/753_an_extreme_height_ray_preserving_all_weak_orientation_signs.md#check)。运行 `python -B -X utf8 experiments/verify_one_direction_and_orientation_rays.py`。",
                "- [射影刚性复算](verify_projective_incidence_rigidity.py)核验[点线微分核、射影标架、面积因子和密度指数](../notes/762_nine_dimensional_rigidity_for_real_point_line_arrangements.md#check)。运行 `python -B -X utf8 experiments/verify_projective_incidence_rigidity.py`。",
                "- [截点与删除费用](verify_active_posts_and_deletion_costs.py)复算[同名证据均分、竖列秩和两侧扫描的放回读法](../notes/777_a_short_trace_to_a_zero_side_and_checks_of_post_recovery.md#check)。运行 `python -B -X utf8 experiments/verify_active_posts_and_deletion_costs.py`。",
                "- [横截面和短内线](verify_transverse_probes_and_short_traces.py)复核[分隔费用、长侧线停止及方向信号](../notes/787_sharp_three_dimensional_cuttings_on_all_paths_with_a_common_fold.md#check)。运行 `python -B -X utf8 experiments/verify_transverse_probes_and_short_traces.py`。",
                "- [外链和前弦](verify_return_chord_and_path_merges.py)复算[有限截段、轻段归并和实际降面](../notes/797_exact_checks_for_the_return_chord_and_the_two_sided_path_sweep.md#check)。运行 `python -B -X utf8 experiments/verify_return_chord_and_path_merges.py`。",
                "- [极值与行片](verify_extremal_splits_and_branching_row_sweeps.py)复算[不平衡分裂、内部回弦与列树继承链](../notes/810_finite_checks_for_extremal_splits_and_branching_row_sweeps.md#check)。运行 `python -B -X utf8 experiments/verify_extremal_splits_and_branching_row_sweeps.py`。",
                "- [列片与两端扫描](verify_column_piece_transfers_and_opposite_scans.py)复算[列片归并、截深例外与补线](../notes/821_finite_checks_for_column_pieces_and_their_interfaces.md#check)。运行 `python -B -X utf8 experiments/verify_column_piece_transfers_and_opposite_scans.py`。",
                "- [切口和终止带](verify_feedback_cuts_and_terminal_bands.py)复算[整段终止、过墙路径及生成森林](../notes/829_finite_checks_for_thick_cycles_and_feedback_terminals.md#check)。运行 `python -B -X utf8 experiments/verify_feedback_cuts_and_terminal_bands.py`。",
                "- [同步开缝](verify_symmetric_openings_and_extended_bands.py)复算[共同延长、外侧见证和放大孔排](../notes/837_finite_checks_for_bands_witnessed_outside_both_walls.md#check)。运行 `python -B -X utf8 experiments/verify_symmetric_openings_and_extended_bands.py`。",
                "- [红缝插入](verify_red_insertions_and_variable_extensions.py)复算[可变延长和宽孔条件](../notes/844_finite_checks_of_variable_extensions_and_red_orders.md#check)。运行 `python -B -X utf8 experiments/verify_red_insertions_and_variable_extensions.py`。",
                "- [整侧压缩](verify_compressed_rows_and_prefix_charges.py)复算[预切后的余段和前缀概率](../notes/850_finite_checks_for_arbitrary_initial_seams_and_compression.md#check)。运行 `python -B -X utf8 experiments/verify_compressed_rows_and_prefix_charges.py`。",
                "- [列组开缝](verify_full_column_groups_and_cycle_openings.py)复算[两岸原停止、分支秩和最小费用选择](../notes/859_finite_checks_for_splitting_maximal_equal_height_groups.md#check)。运行 `python -B -X utf8 experiments/verify_full_column_groups_and_cycle_openings.py`。",
                "- [单侧开缝与路径计数](verify_one_sided_cuts_and_path_counts.py)复算[远端读回和换路上下界](../notes/868_finite_checks_for_one_sided_stops_and_monotone_crossings.md#check)。运行 `python -B -X utf8 experiments/verify_one_sided_cuts_and_path_counts.py`。",
                "- [按组截短和归还](verify_group_trimming_and_distance_order.py)复算[临时延长与原行图的阈值](../notes/874_finite_checks_for_group_distances_and_the_order_of_restoration.md#check)。运行 `python -B -X utf8 experiments/verify_group_trimming_and_distance_order.py`。",
                "- [有序障碍的链和反链](verify_obstacle_width_and_straight_path_bounds.py)复算[投影宽度、反馈集和两条固定路径](../notes/878_finite_checks_of_chain_cuts_and_antichain_paths.md#check)。运行 `python -B -X utf8 experiments/verify_obstacle_width_and_straight_path_bounds.py`。",
                "- [顶点与交段路径](verify_vertex_stars_and_bank_paths.py)复算[两次抽样和同岸折返](../notes/890_finite_checks_of_vertex_stars_bank_paths_and_row_fragments.md#check)。运行 `python -B -X utf8 experiments/verify_vertex_stars_and_bank_paths.py`。",
                "- [围框和岸数](verify_trapped_frames_and_planar_bank_cuts.py)复算[框内障碍与平面分组](../notes/891_finite_checks_of_frames_and_planar_bank_counts.md#check)。运行 `python -B -X utf8 experiments/verify_trapped_frames_and_planar_bank_cuts.py`。",
                "- [平面有向路](verify_planar_dag_feedback_paths.py)复算[层间切口与整数费用](../notes/898_checking_the_layer_cuts_and_integer_path_costs.md#check)。运行 `python -B -X utf8 experiments/verify_planar_dag_feedback_paths.py`。",
                "- [条带森林](verify_ordered_strip_forests.py)复算[两岸配对与列图定向](../notes/899_finite_checks_of_strip_forests_and_column_orientations.md#check)。运行 `python -B -X utf8 experiments/verify_ordered_strip_forests.py`。",
                "- [单调图删边](verify_monotone_lens_deletions.py)复算[极小击中集和私有面](../notes/910_checking_two_path_deletions_against_exhaustive_search.md#check)。运行 `python -B -X utf8 experiments/verify_monotone_lens_deletions.py`。",
                "- [透镜的离散核验](verify_lens_rounding_and_transport.py)复算[集合收缩、取整与输送](../notes/911_finite_checks_for_set_contractions_integer_lenses_and_transport.md#check)。运行 `python -B -X utf8 experiments/verify_lens_rounding_and_transport.py`。",
                "- [共墙和空间交线有理核验](verify_wall_chord_depth_and_opposite_scans.py)复算[笔记 921 的两底裁剪和相反次序](../notes/921_exact_checks_for_wall_clipping_and_spatial_intersections.md#check)。运行 `python -B -X utf8 experiments/verify_wall_chord_depth_and_opposite_scans.py`。",
                "- [诱导边和列生存长度核验](verify_weighted_neighbors_and_red_lifetimes.py)复算[笔记 922 的重数、逐层分支数和最宽路](../notes/922_exact_checks_for_induced_edges_and_column_lifetimes.md#check)。运行 `python -B -X utf8 experiments/verify_weighted_neighbors_and_red_lifetimes.py`。",
                "- [双向换弦与交段复算](verify_two_ended_batches_and_crossing_strings.py)核对[换弦](../notes/692_replacing_the_positive_end_by_either_extreme_of_the_column.md#switch)、[合批](../notes/693_only_one_turning_charge_per_stopping_block.md#main)、[单侧封口](../notes/695_one_blocked_side_suffices_and_only_the_group_roots_can_repeat.md#closed)和[公共行](../notes/697_sharp_cuttings_with_high_excursions_and_a_choice_of_either_end.md#check)。运行 `python -B -X utf8 experiments/verify_two_ended_batches_and_crossing_strings.py`。",
                "- [整墙截段复算](verify_seam_charges.py)核对[嵌套名单](../notes/699_nested_residual_lists_and_a_single_exceptional_set_for_the_seam.md#main)、[端点覆盖](../notes/700_two_endpoints_pay_for_all_mixed_pairs_across_a_tall_seam.md#main)和[跨组平方和](../notes/701_sharp_cuttings_with_unbounded_group_counts_and_unbounded_jumps.md#check)。运行 `python -B -X utf8 experiments/verify_seam_charges.py`。",
                "- [双向扫描复算](verify_two_scan_charging.py)核对[旁查合并](../notes/702_a_hidden_second_scan_controls_neighborhoods_of_all_subsets.md#hidden)、[封口单射](../notes/704_reading_crossings_by_two_descents_or_a_first_closure.md#close)、[空间次序](../notes/707_a_linear_bound_for_ghost_crossings_on_every_column_side.md#order)和[整墙费用](../notes/709_no_extra_cost_for_group_crossings_or_repeated_rows_on_any_path.md#check)。运行 `python -B -X utf8 experiments/verify_two_scan_charging.py`。",
                "- [裁开后的极值树](verify_clipped_extremal_sweeps.py)逐点核对[两树的改端和降面](../notes/714_sharp_cuttings_from_the_reuse_of_opposite_extrema.md#check)。运行 `python -B -X utf8 experiments/verify_clipped_extremal_sweeps.py`。",
                "- [双向扫描相减](verify_transversal_scan_balance.py)从原平面重建屋面，核对[换截线时的遗漏与重叠](../notes/719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#check)。运行 `python -B -X utf8 experiments/verify_transversal_scan_balance.py`。",
                "- [内部折线与移动反端](verify_internal_fold_objectives.py)核对[归一化的斜率质量](../notes/727_normalized_directional_prices_from_two_readings_on_the_same_wall.md#check)、两树递推、共同分位数及裁剪体积。运行 `python -B -X utf8 experiments/verify_internal_fold_objectives.py`。",
                "- [同类名次与端点取点](verify_class_ranks_and_paired_objectives.py)核对[互报、同类条件概率、弦高与位置权重](../notes/734_full_intersection_prices_for_objectives_set_by_both_ends.md#check)。运行 `python -B -X utf8 experiments/verify_class_ranks_and_paired_objectives.py`。",
                "- [共同换面与扩宽图](verify_common_switches_and_extended_roofs.py)核对[放回解码、封口基、反向扫描及两侧奇偶性](../notes/745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#check)。运行 `python -B -X utf8 experiments/verify_common_switches_and_extended_roofs.py`。",
                "- [移位后的森林](verify_shifted_mark_forest.py)穷举小有序树上的合法边表，验证[四条性质](../notes/556_a_forest_from_left_edges_to_the_next_mark.md#rules)推出无圈，并核对去掉第四条后的反例。运行 `python -B -X utf8 experiments/verify_shifted_mark_forest.py`。",
                "- [内区的前缀合并及排列](verify_inner_zone_merges.py)核对[有序终点估计](../notes/549_the_permutation_4231_and_choosing_the_ends_of_the_merged_paths.md#count)的计数，[复制子树](verify_merge_tree_queues.py)核对[双侧混用禁形](../notes/551_the_previous_components_of_a_shared_mark_cannot_mix_two_with_one.md#queue)。分别运行 `python -B -X utf8 experiments/verify_inner_zone_merges.py` 和 `python -B -X utf8 experiments/verify_merge_tree_queues.py`。",
                "- [分层匹配中的网格与凸函数](verify_layered_matching_models.py)按整数和有理数核对[固定坐标后的行列式](../notes/393_local_projective_rigidity_for_five_slopes_on_four_columns.md#rank)、逐边删除、凸误差核和小表的可解性。运行 `python -B -X utf8 experiments/verify_layered_matching_models.py`。",
                "- [两坐标恢复](verify_two_coordinate_recovery.py)检查[证明树的计数](../notes/399_a_two_thirds_saving_in_alternating_join_and_meet_trees.md#count)、连线与求交的精度、时间分块和抽样指数。运行 `python -B -X utf8 experiments/verify_two_coordinate_recovery.py`。",
                "- [行束与多尺度凹链](verify_pencils_and_multiscale_chains.py)检查[中间行穿越计数](../notes/417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#proof)、极短弦的外推、长历史窗口及[弦高和秩差](../notes/421_strictly_concave_rows_and_rank_separated_chords.md#rank)。运行 `python -B -X utf8 experiments/verify_pencils_and_multiscale_chains.py`。",
                "- [二叉树重合与行块抽样](verify_incidence_tree_messages.py)以有理数核对[六层分段表](../notes/425_a_six_level_bound_for_every_leaf_pattern.md#six)、四层全部掩码及[二阶矩展开](../notes/424_partial_leaf_prescriptions_in_binary_recovery_trees.md#sample)。运行 `python -B -X utf8 experiments/verify_incidence_tree_messages.py`。",
                "- [早期清单与四叶递推](verify_time_slab_recovery.py)检查[时间段边界](../notes/429_time_slabs_for_the_last_step_of_a_recovery_tree.md#walk)、[四叶树全部非空指定与小块计数](../notes/430_four_leaves_for_large_blocks_and_the_quarter_threshold.md#large)。运行 `python -B -X utf8 experiments/verify_time_slab_recovery.py`。",
                "- [逐层仿射提升的有理数复算](verify_ordered_affine_lifts.py)检查[两种方向秩](../notes/432_quadratic_directions_in_successive_affine_lifts.md#directions)、[共同标号构造](../notes/436_sharp_quadratic_layer_count_for_common_labels.md#lower)和[四行放大](../notes/437_local_amplification_with_four_earlier_rows.md#proof)。运行 `python -B -X utf8 experiments/verify_ordered_affine_lifts.py`。",
                "- [共用仿射方程的复算](verify_shared_affine_constraints.py)检查[秩阈值和共同历史](../notes/438_rank_thresholds_and_shared_histories_on_long_rows.md#main)、[隐式求导](../notes/439_simultaneous_slope_and_curvature_from_one_equation.md#branch)、[前缀抽样](../notes/441_sparse_tables_that_preserve_earlier_affine_constraints.md#rank)和[固定矩阵上的内插](../notes/443_simultaneous_amplification_in_planar_weak_net_obstructions.md#interpolation)。需要 SymPy，运行 `python -B -X utf8 experiments/verify_shared_affine_constraints.py`。",
                "- [横窗与谱条件的复算](verify_window_and_spectral_obstructions.py)检查[跨窗斜率](../notes/571_common_horizontal_windows_with_long_subchains_after_recovery.md#product)、同层不交分配、[两点传播](../notes/573_only_constantly_many_small_singular_directions_under_row_spread.md#growth)、前缀密度选择、[横距分位数](../notes/579_spectral_multiplicity_at_a_horizontal_quantile_and_growth_at_the_same_scale.md#quantile)与删项后的分档计数。运行 `python -B -X utf8 experiments/verify_window_and_spectral_obstructions.py`。",
                "- [局部分表的整数及有理数复算](verify_local_table_sampling.py)核对[对偶干扰](../notes/454_dual_cells_for_rows_with_disjoint_secant_intervals.md#charge)、[带权树](../notes/456_a_weighted_holder_inequality_for_join_and_meet_trees.md#main)、[两次末端选择](../notes/457_sampling_overlapping_tables_by_a_cubic_moment.md#proof)和[模素数同像](../notes/459_sparse_covers_by_varying_the_prime_for_each_line_sample.md#prime)。运行 `python -B -X utf8 experiments/verify_local_table_sampling.py`。",
                "- [少量固定点与四点弦的有理数复算](verify_pinned_chord_recovery.py)核对[方向见证](../notes/473_constant_relative_transversality_by_local_line_parameters.md#witness)、[投影方程](../notes/475_robust_linear_rigidity_of_the_local_quadruples.md#average)、[二次约束余项](../notes/477_recovering_actual_chords_from_pins_and_quadratic_inequalities.md#absorb)及[跨段求交](../notes/478_subpower_many_real_inputs_for_unconditional_quadratic_recovery.md#read)。运行 `python -B -X utf8 experiments/verify_pinned_chord_recovery.py`。",
                "- [稀疏数位与双树计数复算](verify_sparse_direction_counts.py)核对[混合差分](../notes/480_two_entropy_sums_for_pairs_of_coordinate_scales.md#tel)、[球内翻转](../notes/482_sparse_digit_exchanges_in_a_ball_give_many_rich_directions.md#ball)、[区间分组](../notes/483_paying_for_opposite_branches_when_one_interval_can_stop.md#intervals)和[抽样冲突](../notes/485_short_height_lists_and_sampling_only_the_needed_baselines.md#sample)。运行 `python -B -X utf8 experiments/verify_sparse_direction_counts.py`。",
                "- [秩区间与二次弦复算](verify_rank_chord_bounds.py)核对[内外弦夹逼](../notes/489_product_estimates_for_chord_gaps_by_one_or_two_rank_trees.md#sandwich)、[任意方向求交](../notes/491_small_quadratic_bends_of_every_planar_line_table.md#gap)、[调和平均](../notes/492_monotone_chord_formulas_and_two_reciprocal_coordinates.md#formula)及[尺度排序](../notes/495_chord_gaps_from_products_and_quotients_of_projected_speeds.md#ordered)。运行 `python -B -X utf8 experiments/verify_rank_chord_bounds.py`。",
                "- [两参数曲线族复算](verify_curve_jet_piercing.py)核对[共同距离档](../notes/497_simultaneous_scale_control_for_semialgebraic_functions_on_a_heavy_row.md#polynomial)、[退化微分关系](../notes/499_factoring_the_second_derivative_on_singular_and_regular_arcs.md#singular)、[端点校正及弦高](../notes/500_reading_slope_differences_or_curvature_at_rank_endpoints.md#correction)。运行 `python -B -X utf8 experiments/verify_curve_jet_piercing.py`。",
                "- [截面体积比](verify_section_volume_records.py)核对[共用三角形](../notes/303_heights_of_sections_and_a_common_triangle.md#triangle)的高度恒等式与平移、[稀疏抛物线](../notes/306_lacunary_parabolas_and_the_cost_of_volume_records.md#main)的条件重抽。运行 `python -B -X utf8 experiments/verify_section_volume_records.py`。",
                "- [局部凹屋面](verify_concave_star_simplification.py)按有理数复核[整星与半星](../notes/307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star)删点、体积差和[墙端凸包](../notes/309_exact_spatial_subdivisions_with_an_additive_triple_term.md#caps)截角。运行 `python -B -X utf8 experiments/verify_concave_star_simplification.py`。",
                "- [带权弦](verify_weighted_chord_routing.py)用整数与分数检查[有序树](../notes/311_weighted_chord_routing_in_a_cyclic_leaf_order.md#choice)的分位点、合并、长链重接及[弦端合并](../notes/312_coalescing_chord_ends_along_polygon_sides.md#cores)的中位数、逆序和间隙负载。运行 `python -B -X utf8 experiments/verify_weighted_chord_routing.py`。",
                "- [圆盘与窗口](verify_disk_and_window_partitions.py)核验[边界剖分](../notes/315_boundary_triangulations_with_quadratic_distance_cost.md#contract)、最小平方负载和[深度取样](../notes/318_cuttings_adapted_to_the_depth_of_windows.md#local)中的末顶点及反向补回。运行 `python -B -X utf8 experiments/verify_disk_and_window_partitions.py`。",
                "- [截短板片](verify_truncated_plate_gaps.py)在[真实空隙](../notes/320_truncated_vertical_triangles_and_tilted_windows.md#gaps)中核验共同空隙数、横截名单更新及带孔平面域的删样存留。运行 `python -B -X utf8 experiments/verify_truncated_plate_gaps.py`。",
                "- [有理线段、严格胜出时刻和射线变换](verify_grounded_envelope.py)对应[笔记 321](../notes/321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)。运行 `python -B -X utf8 experiments/verify_grounded_envelope.py`。",
                "- [双预算的同一输入、过渡带、开区间和删分点](verify_two_budget_roofs.py)对应[笔记 324](../notes/324_one_disjoint_input_for_all_cutting_scales.md#main)。运行 `python -B -X utf8 experiments/verify_two_budget_roofs.py`。",
                "- [全部子族的换线、等分和尺度和](verify_balanced_envelope_groups.py)对应[笔记 326](../notes/326_balanced_groups_and_unavoidable_envelope_switches.md#main)。运行 `python -B -X utf8 experiments/verify_balanced_envelope_groups.py`。",
                "- [有孔方格、二核压缩和交叠复形剥离](verify_topological_roofs.py)对应[笔记 330](../notes/330_opening_exceptional_faces_without_paying_for_every_hole.md#main)。运行 `python -B -X utf8 experiments/verify_topological_roofs.py`。",
                "- [短路径模二秩与逐层回路数](verify_roof_path_ranks.py)对应[笔记 332](../notes/332_paths_between_marks_and_the_remaining_homology_rank.md#main)。运行 `python -B -X utf8 experiments/verify_roof_path_ranks.py`。",
                "- [上下图册的有序重心更新与有限方程组](verify_coupled_roof_heights.py)对应[笔记 335](../notes/335_simultaneous_interpolation_in_actual_vertical_gaps.md#main)。运行 `python -B -X utf8 experiments/verify_coupled_roof_heights.py`。",
                "- [实际交段两侧配对、欧拉示性数和亏格](verify_actual_triangle_surfaces.py)对应[笔记 337](../notes/337_the_intrinsic_surface_of_actual_triangle_intersections.md#main)。运行 `python -B -X utf8 experiments/verify_actual_triangle_surfaces.py`。",
                "- [两端切口独立抬高、凸壳及分组切口的拓扑计数](verify_independent_roof_cuts.py)对应[笔记 340](../notes/340_independent_cuts_on_the_two_endpoint_surfaces.md#main)。运行 `python -B -X utf8 experiments/verify_independent_roof_cuts.py`。",
                "- [峰线裂缝的逐次接合与把手数](verify_slit_handle_topology.py)对应[笔记 344](../notes/344_sharp_cost_for_roofs_with_only_boundary_vertices.md#main)。运行 `python -B -X utf8 experiments/verify_slit_handle_topology.py`。",
                "- [整张面对偶图上的删段、连通及旧边侧的像](verify_single_face_deletions.py)对应[笔记 345](../notes/345_counting_old_sides_after_new_segments_are_added.md#main)。运行 `python -B -X utf8 experiments/verify_single_face_deletions.py`。",
                "- [三阶序列的局部间隔、限制压缩与分数负载](verify_restricted_order_three_gaps.py)对应[笔记 347](../notes/347_local_gaps_and_additive_restricted_davenport_schinzel_bounds.md#main)。运行 `python -B -X utf8 experiments/verify_restricted_order_three_gaps.py`。",
                "- [截线的局部度数](verify_local_degree_layers.py)核对[分隔点处的开孔](../notes/289_localizing_the_cost_of_a_dominating_family.md#fragment)、[同一标号的颜色与缺席概率](../notes/290_degree_profiles_and_peeling_for_spatial_cuttings.md#peel)和[稠密截线的三维坐标](../notes/292_dense_slice_packets_separating_cutting_certificates.md#coordinates)。运行 `python -B -X utf8 experiments/verify_local_degree_layers.py`。",
                "- [凸通道的线段复算](verify_crossed_channels.py)检查[补回交点](../notes/267_inserting_crossings_in_convex_slice_channels.md)和[边数平方和](../notes/270_squared_channel_sizes_and_self_queries.md)。[三维核验](verify_spatial_channels.py)从三角形生成截面，检查[竖墙接缝](../notes/268_cuttings_from_the_channels_met_by_input_edges.md)及[提升分离](../notes/271_separating_adjacent_faces_from_crossed_channels.md)。",
                "- [局部切割](verify_local_cuttings.py)检查[凸墙扩张](../notes/153_convex_extensions_with_crossing_chords.md)与[切割收费](../notes/154_sharp_cuttings_under_boundary_avoidance.md)的有限例，并检查[虚交反例](../notes/162_sampled_slice_zones_and_false_supports.md)和[可见射线](../notes/163_visible_edge_walls_and_segment_envelopes.md)。[进步比例和压缩](verify_progress_frequencies.py)核对[笔记 156](../notes/156_progress_frequencies_and_common_spheres.md)至[160](../notes/160_subspaces_columns_and_continuous_encoders.md)中选定的代数与计数。在总仓根目录用 `python -B -X utf8 experiments/verify_local_cuttings.py` 和 `python -B -X utf8 experiments/verify_progress_frequencies.py` 运行。",
                "- [竖直空隙](verify_vertical_gap_order.py)用有限有理数例子枚举[三步抽样](../notes/166_three_stage_cutting_with_ordered_vertical_gaps.md#decay)的第二步，检查实际截断、候选次序与加权收缩。运行 `python -B -X utf8 experiments/verify_vertical_gap_order.py`。",
                "- [交点分离](verify_slice_separation.py)复算[隔断对偶](../notes/168_separating_slice_vertices_and_interval_duality.md#interval)与[截停限制](../notes/169_early_stops_with_finitely_many_directions.md#charge)。运行 `python -B -X utf8 experiments/verify_slice_separation.py`。",
                "- [分轮切割](verify_window_zones.py)对照[凸窗区域](../notes/170_window_zones_and_successive_sampling.md#window)、[平面提升](../notes/171_two_round_cuttings_and_grid_obstructions.md#lift)、[局部立墙](../notes/172_adaptive_depth_and_local_plane_arrangements.md#recursion)、[跨维度传递](../notes/173_dimension_transfer_for_unrestricted_cuttings.md#lift)及[截面降维](../notes/174_log_squared_cuttings_by_lower_dimensional_zones.md#reduce)的有限计数。运行 `python -B -X utf8 experiments/verify_window_zones.py`。",
                "- [真实二维面](verify_real_faces.py)检查[原约束的共同见证、重复次数与截棱端点](../notes/175_real_two_faces_and_one_logarithm.md#two)。[调和求和](verify_harmonic_envelopes.py)检查[同一方向下的混合换线、分条与概率积分](../notes/176_harmonic_envelopes_and_apertures.md#induct)。运行 `python -B -X utf8 experiments/verify_real_faces.py` 与 `python -B -X utf8 experiments/verify_harmonic_envelopes.py`。",
                "- [腔室与相交超图](verify_chamber_derivatives.py)枚举子样本，检查[截面递推](../notes/177_partial_cuttings_from_chamber_derivatives.md#derivative)、[降秩相交与完全多部下界](../notes/178_sharp_zarankiewicz_for_simplex_intersections.md#degenerate)。运行 `python -B -X utf8 experiments/verify_chamber_derivatives.py`。",
                "- [伪弦区域](verify_pseudochord_zones.py)检查[端点配对与外侧面](../notes/179_harmonic_zones_of_pseudochords.md#long)，[端点失效](verify_endpoint_lifetimes.py)核对[嵌套截面的递推](../notes/181_marked_zone_averages_by_endpoint_lifetimes.md#main)。分别运行 `python -B -X utf8 experiments/verify_pseudochord_zones.py` 和 `python -B -X utf8 experiments/verify_endpoint_lifetimes.py`。",
                "- [线段骨架](verify_face_skeletons.py)复算[单面边界](../notes/183_dominating_segments_and_single_face_complexity.md#tails)、[共同标记](../notes/184_harmonic_single_faces_and_all_visible_edges.md#single)与[三维尺度和](../notes/185_sharp_average_cuttings_and_intermediate_degrees.md#degree)的有限步骤。运行 `python -B -X utf8 experiments/verify_face_skeletons.py`。",
                "- [按腔室停止](verify_stopping_chambers.py)核对[旧壁条件导数及跨轮费用](../notes/186_covering_almost_all_true_vertices_by_stopping_chambers.md#walls)，并检查[可调网格及补全数](../notes/187_balanced_products_covering_almost_all_intersections.md#sharp)。运行 `python -B -X utf8 experiments/verify_stopping_chambers.py`。",
                "- [跨格截线](verify_trace_frames.py)核对[各边框合并后的可达交点](../notes/188_unbroken_traces_across_convex_cells.md#frame)、[联合隔断与补付](../notes/189_prices_for_intercepting_traces.md#rounding)。运行 `python -B -X utf8 experiments/verify_trace_frames.py`。",
                "- [四角高度](verify_rectangular_caps.py)核对[交叉块的分界](../notes/192_rectangular_patches_in_two_overlaid_subdivisions.md#cut)、[上下两次填充](../notes/193_filling_rectangular_patches_and_exact_cuttings.md#chord)与体积守恒。运行 `python -B -X utf8 experiments/verify_rectangular_caps.py`。",
                "- [平面跨越](verify_planar_spans.py)核对[不交与相交的跨越对](../notes/195_pairs_across_an_accessible_planar_gap.md#result)及放回概率。运行 `python -B -X utf8 experiments/verify_planar_spans.py`。",
                "- [换面点的秩](verify_slice_switch_rank.py)核对[多切片秩判据](../notes/196_joint_switch_rank_for_affine_slices.md#rank)、[紧集与两线恢复](../notes/197_rigid_strips_and_two_slice_recovery.md#two)。运行 `python -B -X utf8 experiments/verify_slice_switch_rank.py`。",
                "- [缩短墙后的删样](verify_roof_thinning.py)核对[竖列概率](../notes/199_weighted_columns_and_boundary_chords.md#contacts)、[整边截点](../notes/200_size_after_reinserting_the_last_triangles.md#chords)、[削角和最低点](../notes/201_survival_of_a_shortened_roof_under_thinning.md#polytope)。运行 `python -B -X utf8 experiments/verify_roof_thinning.py`。",
                "- [单向延伸与多轮上壳](verify_nested_roofs.py)核对[单调切口](../notes/203_one_sided_slits_and_nested_rectangular_grids.md#levels)、[相邻两次高度](../notes/204_nested_roofs_for_exact_spatial_subdivisions.md#step)、公共块和体积守恒。运行 `python -B -X utf8 experiments/verify_nested_roofs.py`。",
                "- [删墙后实际分块](verify_stable_wall_blocks.py)核对[外侧小面的影响](../notes/208_keeping_a_selected_grid_when_last_walls_disappear.md#outside)、[保住面链](../notes/209_constant_support_for_actual_layer_tetrahedra.md#chain)及只留外墙时的失效。运行 `python -B -X utf8 experiments/verify_stable_wall_blocks.py`。",
                "- [可见换面校准](verify_visible_calibration.py)核对[六张公共面](../notes/211_six_triangles_for_visible_affine_calibration.md#frame)、原交表和[满秩观测](../notes/212_full_visible_rank_preserves_the_cutting_problem.md#rank)。运行 `python -B -X utf8 experiments/verify_visible_calibration.py`。",
                "- [单调分层](verify_satisfied_roofs.py)核对[相遇位置](../notes/213_satisfied_point_sets_in_monotone_roof_layers.md#events)、[三线扩张](../notes/214_the_exact_cost_of_layers_from_binary_search_trees.md#expand)与[位反转](../notes/215_bit_reversal_and_the_limit_of_rolling_back_blue_lines.md#lower)。运行 `python -B -X utf8 experiments/verify_satisfied_roofs.py`。",
                "- [区间和四面体](verify_interval_caps.py)核对[截面分离](../notes/216_superlinear_cover_below_a_concave_roof.md#points)、[空矩形](../notes/218_rectangle_covers_and_arbitrary_tetrahedra.md#sufficiency)、[独立族](../notes/220_independent_rectangles_as_obstructions_to_tetrahedra.md#packing)及[分离实例](../notes/221_unique_interval_payments_and_changes_of_search_trees.md#gap)。运行 `python -B -X utf8 experiments/verify_interval_caps.py`。",
                "- [真实地形与切割](verify_terrain_cuttings.py)核对[阻挡弦](../notes/224_affine_separators_from_halfspace_nets_and_obstructed_chords.md#dual)、[撤线](../notes/226_thinning_closed_polygons_below_a_fixed_roof.md#sweep)、[裁边](../notes/227_cuttings_for_triangles_on_and_below_a_concave_roof.md#foot)和[真实穿越](../notes/228_sharp_first_term_for_two_projected_layers.md#cross)。运行 `python -B -X utf8 experiments/verify_terrain_cuttings.py`。",
                "- [鞍面与完整换面表](verify_quantized_switch_grids.py)核对[各预算的弦](../notes/230_a_saddle_grid_with_the_same_vertical_order.md#budget)、[只动一个位置](../notes/231_one_visible_switch_controls_the_full_quadratic_gap.md#single)及[二进精度](../notes/232_sharp_cost_estimation_from_intersections_and_switches.md#precision)以及[中间参数的整表](../notes/233_boundary_contacts_and_all_intermediate_cutting_costs.md#path)。运行 `python -B -X utf8 experiments/verify_quantized_switch_grids.py`。",
                "- [顶点盒与实数切割](verify_box_cutting_witnesses.py)核对[内体与外体](../notes/234_finite_boxes_for_real_simplex_cuttings.md#boxes)、[有限层的鞍面证书](../notes/234_finite_boxes_for_real_simplex_cuttings.md#saddle)和[覆盖重数换算](../notes/235_relative_crossover_for_multiple_simplex_covers.md#real)。运行 `python -B -X utf8 experiments/verify_box_cutting_witnesses.py`。",
                "- [四面体与平行小三角形](verify_tetrahedron_conflicts.py)检查[成对位窗口](../notes/238_all_scales_for_tetrahedron_conflicts_with_linear_cuttings.md#tetra)、[同一序列](../notes/239_one_sequence_of_parallel_triangle_obstacles.md#sequence)及重复计数。运行 `python -B -X utf8 experiments/verify_tetrahedron_conflicts.py`。",
                "- [凸体边界和局部切割](verify_convex_cuttings.py)检查[面旗删样](../notes/240_disjoint_simplex_cuttings_along_convex_boundaries.md#delete)、[封棱](../notes/241_sealing_convex_polytope_edges_before_plane_cuttings.md#walls)、[总变差](../notes/243_many_unavoidable_false_triples_for_convex_witnesses.md#variation)、[交线](../notes/245_disjoint_solids_and_line_stabbing_counts.md#lower)与[两类样本](../notes/246_sharp_local_costs_for_convex_targets.md#guards)。运行 `python -B -X utf8 experiments/verify_convex_cuttings.py`。",
                "- [原边的相对净空](verify_edge_clearance.py)用有理数检查[零点分组](../notes/247_relative_clearance_along_input_edges.md#anchors)与[支撑选择](../notes/247_relative_clearance_along_input_edges.md#approx)。运行 `python -B -X utf8 experiments/verify_edge_clearance.py`。",
                "- [包络间隔与自适应路径](verify_polynomial_navigation.py)核对[整张名单](../notes/248_width_normalized_switches_on_polynomial_envelopes.md#top)、[严格导航的紧例](../notes/249_margin_certificates_for_adaptive_navigation.md#sharp)和[复根分组](../notes/250_relative_envelopes_of_piecewise_rational_functions.md#charge)。运行 `python -B -X utf8 experiments/verify_polynomial_navigation.py`。",
                "- [缩短后的墙面](verify_clearance_thinning.py)核对[删样后的实际恢复](../notes/251_stable_clearance_panels_under_two_samples.md#survival)与原边直接净空。运行 `python -B -X utf8 experiments/verify_clearance_thinning.py`。",
                "- [共同横截线与遮挡](verify_transversal_barriers.py)逐边核对[点线关联的紧例](../notes/252_tangencies_of_disjoint_polygons_on_one_transversal.md#sharp)和[删除与留存概率](../notes/254_repeatedly_exposing_hidden_edge_walls.md#expose)。运行 `python -B -X utf8 experiments/verify_transversal_barriers.py`。",
                "- [连续通道和到访概率](verify_continuous_channels.py)枚举子样本并对照[路径的权](../notes/255_exact_weights_for_continuous_gaps_between_sampled_segments.md#dp)和[原边的连续代表点](../notes/256_a_polynomial_incidence_test_for_two_stage_cuttings.md#interval)。运行 `python -B -X utf8 experiments/verify_continuous_channels.py`。",
                "- [鞍面网格与可见墙](verify_saddle_walls.py)核对[支撑数与射线](../notes/257_a_saddle_grid_for_arbitrary_preliminary_walls.md#sites)及[薄层冲突预算](../notes/258_positive_budgets_and_the_limit_of_sampled_parent_tests.md#positive)。运行 `python -B -X utf8 experiments/verify_saddle_walls.py`。",
                "- [导航排名](verify_navigation_ranks.py)检查[六扇区图的排名间隔](../notes/165_rank_gaps_on_navigable_graphs.md)，逐项复算指定半开壳的三层包含、实际出邻点与有限排序表。运行 `python -B -X utf8 experiments/verify_navigation_ranks.py`。",
                "- [基础实现](../src/)与[功能测试](../tests/)支撑最初的图构造和覆盖计算。[第一组整数与 LP 实验](exp01_conway_gap.py)可在总仓根目录用 `uv sync` 和 `uv run python experiments/exp01_conway_gap.py` 运行。依赖见 [pyproject.toml](../pyproject.toml)。",
                "- [三点球迹](three_point_balls/)包含多种枚举程序。[椭圆证据](ellipse_evidence/README.md)记录整数验算及中间反例。历史探索中的失败样本和更早的界按原日期解读。",
                "- [带权奇偶问题](parity_weight/README.md)、[种植检测](noisy_detection_p052/README.md)和[分裂推导](parity_weight/pasch_lift/README.md)使用不同概率模型。实验不推出一般最坏情形的时间界。",
                "- [精确归约](verify_navigation_transfer.py)和[分批选择](verify_exact_batches.py)服务于[后续研究计划](../notes/136_exact_algorithm_plan.md)。目前只核对指定输入，未纳入本次归档的结果清单。", "",
                "完整的研究脚本仍保留在各自目录。后续增加证书时，在 [programs.tsv](../docs/programs.tsv) 记录核验范围，并在 [evidence.tsv](../docs/evidence.tsv) 写清它支持哪个方向。"])
    return "\n".join(out)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--write", action="store_true", help="重建文档。默认只核对。")
    args = cli.parse_args()
    rows = table(DOC / "evidence.tsv")
    fronts = table(DOC / "frontiers.tsv")
    notes, loc = check(rows, fronts)
    outputs = {"results.md": result_text(rows, notes, loc), "results.en.md": result_text(rows, notes, loc, True),
               "frontiers.md": frontier_text(fronts), "../experiments/README.md": programs_text(rows)}
    for name, content in outputs.items():
        file = DOC / name
        content = content.rstrip() + "\n"
        if args.write:
            file.write_text(content, encoding="utf-8", newline="\n")
        else:
            require(read(file) == content, f"请同步重建 {file}")
    print(f"已核对 {len(notes)} 篇编号笔记、{len(rows)} 个断言和 {len(fronts)} 组待研究问题。")


if __name__ == "__main__":
    main()
