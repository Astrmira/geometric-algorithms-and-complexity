"""从断言表和问题表重建阅读目录，检查证据路径和编号。"""
from __future__ import annotations

import argparse
import ast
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


def note_directory(notes):
    # 保持笔记原路径稳定，每个编号只在一个具体分表中出现。
    folder = ROOT / "notes"
    main = read(folder / "research_sources.md")
    marked = re.compile(r"\]\((index/[\w-]+\.md)\) \| (\d+) \|")
    links = marked.findall(main)
    require(links and len(links) == len(set(p for p, _ in links)), "缺少笔记分表或专题重复")
    ids = []
    topics = {}
    counts = {}
    pattern = re.compile(r"\[([0-9]+[a-z]*)\]\(\.\./([0-9]+[a-z]*_[^)/]+\.md)\)")
    for name, _ in links:
        pairs = pattern.findall(read(folder / name))
        require(pairs, f"笔记专题没有编号条目 {name}")
        counts[name] = len(pairs)
        ids.extend(pairs)
        topics.update((code, "notes/" + name) for code, _ in pairs)
    wanted = Counter((code, q.name) for code, q in notes.items())
    found = Counter(ids)
    require(wanted == found,
            f"笔记分表遗漏 {list((wanted - found).elements())[:3]}，多出 {list((found - wanted).elements())[:3]}")
    main = marked.sub(lambda m: f"]({m[1]}) | {counts[m[1]]} |", main)
    main, n = re.subn(r"\*\*[\d,]+ 篇编号笔记\*\*按主要用途分成 \d+ 份专题表",
                      f"**{len(notes):,} 篇编号笔记**按主要用途分成 {len(links)} 份专题表", main)
    require(n == 1, "研究索引中的笔记总数缺失或重复")
    return main, topics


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
            links.extend(fmt("experiments/catalog.md#" + c.lower(), c) for c in csv_ids(row["cases"]))
            tag = f'<a id="{key.lower()}"></a>**{key}** · ' + KINDS[row["kind"]][int(en)]
            out.append(" | ".join(["| " + tag, row["claim_"+code], row["scope_"+code], lean,
                                   " · ".join([primary] + links) + " |"]))
        out.append("")
    return "\n".join(out)


# 研究增补沿用问题号，另设入口，避免把后续研究计入 v5 的断言表。
FRONTIER_NOTES = {
    **{k: "navigation" for k in ("A1", "A2", "A3", "A4", "A5")},
    **{k: "complexity" for k in ("B2", "B5")},
    **{k: "samples" for k in ("C1", "C2", "C3", "C6")},
    "C4": "ellipses", "C5": "finite", "C7": "finite",
}


def frontier_text(rows):
    out = ["# 待研究方向", "", "[研究入口](../README.md) · [逐项成果](results.md) · [C1–C7 分项结论](geometry-frontiers.md) · [原始问题与全部子问题](../notes/132_research_frontiers.md) · [按主题查笔记](../notes/research_sources.md)", "",
           "[手册第 2 问](monograph-plan.md#execution)另列为当前主线，[第 7 问的存在性定理](results.md#r17z)已收入第 17 章。", "",
           "[12 月 30 日研究增补](advances/README.md)单列新证明、复算范围和勘误。表中 R、X 编号仍指 v5 原有断言。状态针对整组问题，已解决的子问题列入已有依据。", "",
           "“拟开展”指列出的下一项任务尚无随仓完备结果，不能据此推断从未有人尝试。“待复核”保留已有书面推导。“已有界”仍缺匹配方向。“缺前提”明确指出条件推论的断点。“在研”列出正在研究的目标。", ""]
    for group, label in AREAS.items():
        out.extend([f"## {group}　{label}", "", "| 问题 · 状态 | 已有依据 | 尚缺的结论 | 下一项工作 |", "|---|---|---|---|"])
        for row in rows:
            if row["area"] != label:
                continue
            n = row["id"]
            links = " · ".join(f"[{k}](results.md#{k.lower()})" for k in csv_ids(row["related"]))
            if n in FRONTIER_NOTES:
                page = FRONTIER_NOTES[n]
                require((DOC / "advances" / f"{page}.md").is_file(), f"缺少研究增补 {n}")
                links = f"[研究增补](advances/{page}.md#{n.lower()}) · {links}"
            out.append(f'| <a id="{n.lower()}"></a>[{n} {row["topic"]}](../notes/132_research_frontiers.md#{n.lower()}) · **{row["status"]}** | {row["baseline"]} {links} | {row["remaining"]} | {row["first"]} |')
        out.append("")
    out.extend(["## 还在计划中的具体工作", "",
                "- A1 的合成数据与真实数据对照、B4 的保分布归约、C5 的跨族同尺度比较各有独立问题。方案、试算和一般定理分开保存。",
                "- [精确算法计划](../notes/136_exact_algorithm_plan.md)记录代表选择、递归成本和可传回 3-SAT 的时间目标。穷举小实例只核对相应规模。",
                "- [原题对照](../notes/132_research_frontiers.md#crosswalk)保留旧题号。若某个子问题得到答案，只将已证明且量词相符的陈述移到结果表，继续保留其余部分。", ""])
    return "\n".join(out)



def program_guide():
    # 在短目录保留旧编号锚点，正文证据表直接指向完整程序条目。
    entries = table(DOC / "programs.tsv")
    out = [
        "# 实验与复算", "",
        "[按编号查全部程序](catalog.md) · [核验步骤与环境](../docs/verification.md) · "
        "[逐项结果](../docs/results.md) · [专著附录 B](../paper/geometric-transversals/chapters/calculations.tex)", "",
        "从断言查程序，可在结果表最后一列点击复算编号。核对具体算例时，请同时查看输入范围和记录。"
        "程序覆盖的有限情形与正文中的一般证明分别列明。", "",
        "## 按问题查", "",
        "| 方向 | 常用入口 |", "|---|---|",
        "| 第 2、7 问 | [全量复算说明](handbook_20261223/README.md) · "
        "[各组脚本和输出](handbook_20261223/checks.md) · [原件审查](handbook_20261223/audit.md) |",
        "| 研究增补 | [固定快照与逐题复算](frontiers_20261230/README.md) · "
        "[结论与勘误](../docs/advances/README.md) |",
        "| 几何构造 | [精确复算](geometry_20261224/README.md) · "
        "[三点球迹](three_point_balls/) · [椭圆](ellipse_evidence/README.md) |",
        "| 导航与复杂性 | [算法与早期实验](../src/README.md) · [功能测试](../tests/test_exact_engine.py) · "
        "[奇偶](parity_weight/README.md) · [种植检测](noisy_detection_p052/README.md) |",
        "| 归档原件 | [初版复算清单](../paper/geometric-transversals/checks/replay.tsv) · "
        "[证明来源](../docs/proof-sources.md) · [发表版本](../publications/README.md) |", "",
        "## 程序编号", "",
        "从仓库根目录运行 `python -B -X utf8 docs/catalog.py --find H2DP`，可按编号查脚本、相应断言和已登记的手册输出。", "",
        f"[{len(entries)} 项带编号的复算](catalog.md)按各自检验的断言收录。"
        "手册专题还包括未分配总表编号的探索性检查。", "",
    ]
    groups = {"E": "原始清单", "N": "补充核验与构造", "F": "有限分类与历史材料",
              "V4": "第四版新增计算", "G": "几何构造", "H2": "第 2 问", "H7": "第 7 问"}
    ids = [r["id"] for r in entries]
    require(all(sum(code.startswith(k) for k in groups) == 1 for code in ids), "存在未分类的复算编号")
    for prefix, title in groups.items():
        lines = [f'<a id="{c.lower()}"></a>[{c}](catalog.md#{c.lower()})'
                 for c in ids if c.startswith(prefix)]
        if lines:
            out.extend([f"**{title}**　" + " · ".join(lines), ""])
    out.extend(["## 其他实验", "",
                "- [弱网、关联和有序恢复](guides/weak-nets.md)",
                "- [三维墙面、路径和接触](guides/walls.md)",
                "- [切割、抽样和跨面合并](guides/cuttings.md)",
                "- [近似、导航和复杂性](guides/other.md)", "",
                "新增编号先在 [programs.tsv](../docs/programs.tsv) 写明范围，"
                "在 [evidence.tsv](../docs/evidence.tsv) 记录支持的断言，再从仓库根目录运行 "
                "`python -B -X utf8 docs/catalog.py --write`。"])
    return "\n".join(out)


def handbook_records():
    # 只解析重放程序中的常量。此处不执行实验。
    folder = ROOT / "experiments/handbook_20261223"
    tree = ast.parse(read(folder / "replay.py"))
    assignments = [node.value for node in tree.body if isinstance(node, ast.Assign)
                   and any(isinstance(t, ast.Name) and t.id == "CASES" for t in node.targets)]
    require(len(assignments) == 1, "手册重放程序须有一份 CASES 清单")
    cases = ast.literal_eval(assignments[0])
    require(isinstance(cases, (list, tuple)) and cases and
            all(isinstance(s, str) and s.isidentifier() for s in cases), "手册复算文件名有误")
    scripts = [s + ".py" for s in cases]
    with (folder / "checks.tsv").open(encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE)
        require(reader.fieldnames == ["script", "scope"], "手册复算说明的字段有误")
        rows = list(reader)
    require(len(scripts) == len(set(scripts)) and scripts == [r["script"] for r in rows],
            "手册复算说明与重放顺序不一致")
    log = read(folder / "全量复算.txt").splitlines()
    points = [(i, line.removeprefix("正在运行 ")) for i, line in enumerate(log, 1)
              if line.startswith("正在运行 ")]
    require(log and [script for _, script in points] == scripts and
            log[-1].startswith(f"全部 {len(scripts)} 组有限核验通过"), "复算记录的脚本或组数不符")
    for i, ((start, script), row) in enumerate(zip(points, rows)):
        require((folder / script).is_file() and (row["scope"] or "").strip() and None not in row,
                f"手册复算缺少脚本或说明 {script}")
        end = points[i + 1][0] - 1 if i + 1 < len(points) else len(log) - 1
        while end > start and not log[end - 1].strip():
            end -= 1
        require(end > start, f"全量复算缺少输出 {script}")
        yield script, row["scope"], start, end


def handbook_checks():
    records = list(handbook_records())
    out = ["# 手册第 2、7 问的逐项复算", "",
           "[运行方式](README.md) · [重放程序](replay.py) · [原件清单](manifest.tsv) · "
           "[完整记录](全量复算.txt) · [说明源表](checks.tsv)", "",
           f"共 {len(records)} 组，按 `replay.py` 的顺序编号。脚本链接打开源文件，记录链接定位到该次运行的输出。"
           "只想重放一项时，在本目录执行 `python -X utf8 -B` 并接脚本文件名。", ""]
    for i, (script, scope, start, end) in enumerate(records):
        if i % 35 == 0:
            out.extend([f"## 第 {i + 1} 至 {min(i + 35, len(records))} 组", "",
                        "| 顺序 | 复算脚本 | 核对范围 | 输出 |", "|---|---|---|---|"])
        out.append(f'| {i + 1} | [{script}]({script}) | {scope} | '
                   f'[记录](全量复算.txt#L{start}-L{end}) |')
        if (i + 1) % 35 == 0:
            out.append("")
    return "\n".join(out)


def programs_text(rows):
    pkg = programs(current=True)
    table_rows = table(DOC / "programs.tsv")
    require(list(pkg) == [r["id"] for r in table_rows], "程序编号与总稿清单不一致")
    out = ["# 复算程序与对应断言", "",
           "[实验入口](README.md) · [结果表](../docs/results.md) · [核验步骤](../docs/verification.md) · [总稿原始复算清单](../paper/geometric-transversals/checks/replay.tsv) · [原始笔记](../notes/README.md)", "",
           "每个编号对应一个程序。E01–E31 按总稿清单的行号排列。额外复算中，N07 从附录 B 读取第 7 章的十点和十五点见证，N114 直接用附录 B 的数据复算第 17 章的两轮上界，N135 核对第 19 章的公式归约。N137 复核无向预算归约的坐标及证书，N137G 另查两张完整装配。F 系列复核新增材料，见[推导与复算范围](../docs/proof-sources.md)。下列链接打开工作区文件。需要逐字重放时使用归档中的同名文件，尤其留意 E04 的历史版本。", "",
           "[G 系列的源表、复算与范围](geometry_20261224/README.md)和[手册第 2、7 问的复算](handbook_20261223/README.md)分别维护。程序索引选列与证据表直接对应的入口。", "",
           "E11 证明下界所需的实例，E14 枚举上界所需的组合对象，适用性需读第 7 章。E19 核对含 380 个基础圆盘的早期版本。第 17 章把这些圆盘压到一个，须另查正文及形式声明。N43 的两个精确值不决定同样规模的最坏情形。", "",
           "| 编号 | 核验对象 | 源文件 | 对应断言 |", "|---|---|---|---|"]
    for entry in table_rows:
        k = entry["id"]
        p = pkg[k]
        refs = [r["id"] for r in rows if k in csv_ids(r["cases"])]
        links = " · ".join(f"[{ref}](../docs/results.md#{ref.lower()})" for ref in refs) or "补充例程"
        out.append(f'| <a id="{k.lower()}"></a>{k} | {entry["zh"]} | [{Path(p).name}](../{p}) | {links} |')
    return "\n".join(out)


def lookup(rows, fronts, notes, topics):
    # 沿用笔记、断言、程序和研究方向的原编号，不再维护另一份对应表。
    result = {}
    refs = {}

    def add(code, *lines):
        key = code.upper()
        require(key not in result, f"跨表编号冲突 {code}")
        result[key] = "\n".join(s for s in lines if s)

    def related(code):
        names = refs.get(code, [])
        return "对应断言　" + "、".join(names) if names else ""

    pages = {r["id"]: r for r in table(DOC / "pages.tsv")}
    anchors = proof_labels(ROOT)
    for r in rows:
        code = r["id"]
        require(code in pages and r["anchor"] in anchors, f"请检查 {code} 的正文标签并更新页表")
        page = pages[code]
        require(page["label"] == r["anchor"], f"页表标签已变化 {code}")
        path, line = anchors[r["anchor"]]
        for item in csv_ids(r["notes"]) + csv_ids(r["cases"]):
            refs.setdefault(item, []).append(code)
        add(code, f"断言 {code}　{r['claim_zh']}", r["scope_zh"],
            f"{path}#L{line}　docs/results.md#{code.lower()}",
            f"正文编号 {page['main_n']}" if page["main_n"] != "-" else "",
            f"主版 PDF 第 {page['main_pdf']} 页　详版 PDF 第 {page['expanded_pdf']} 页",
            f"笔记 {r['notes']}　复算 {r['cases']}")
    for code, path in notes.items():
        add(code, f"笔记 {code}　{path.relative_to(ROOT).as_posix()}", topics[code], related(code))
    folder = "experiments/handbook_20261223/"
    logs = {folder + script: f"{folder}全量复算.txt#L{a}-L{b}"
            for script, _, a, b in handbook_records()}
    paths = programs(current=True)
    for r in table(DOC / "programs.tsv"):
        code = r["id"]
        require(code in paths, f"程序表和脚本路径不匹配 {code}")
        path = paths[code]
        add(code, f"复算 {code}　{r['zh']}", path, logs.get(path), related(code))
    for r in fronts:
        code = r["id"]
        add(code, f"研究方向 {code}　{r['topic']}（{r['status']}）",
            f"docs/frontiers.md#{code.lower()}", r["remaining"], f"相关断言　{r['related']}")
    return result


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument("--find", nargs="+", metavar="编号",
                      help="查笔记、断言、复算或研究方向，如 1818 R06DX H2DP C1")
    mode.add_argument("--write", action="store_true", help="重建文档。默认只核对。")
    args = cli.parse_args()
    rows = table(DOC / "evidence.tsv")
    fronts = table(DOC / "frontiers.tsv")
    if args.find:
        notes = note_paths()
        _, topics = note_directory(notes)
        index = lookup(rows, fronts, notes, topics)
        keys = [k.zfill(2) if k.isdigit() else k.upper() for k in args.find]
        missing = [k for k in keys if k not in index]
        if missing:
            cli.error("未找到编号 " + "、".join(missing))
        print("\n\n".join(index[k] for k in keys))
        return
    notes, loc = check(rows, fronts)
    note_text, _ = note_directory(notes)
    outputs = {"results.md": result_text(rows, notes, loc), "results.en.md": result_text(rows, notes, loc, True),
               "frontiers.md": frontier_text(fronts), "../notes/research_sources.md": note_text,
               "../experiments/README.md": program_guide(), "../experiments/catalog.md": programs_text(rows),
               "../experiments/handbook_20261223/checks.md": handbook_checks()}
    for name, content in outputs.items():
        file = DOC / name
        content = content.rstrip() + "\n"
        if file.is_file() and read(file) == content:
            continue
        require(args.write, f"请同步重建 {file}")
        file.write_text(content, encoding="utf-8", newline="\n")
    print(f"已核对 {len(notes)} 篇编号笔记、{len(rows)} 个断言和 {len(fronts)} 组待研究问题。")


if __name__ == "__main__":
    main()
