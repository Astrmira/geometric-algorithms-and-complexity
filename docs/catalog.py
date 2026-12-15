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
        out.extend(["[Guide](README.en.md) · [中文](results.md) · [Monograph](../paper/geometric-transversals/geometric-transversals.pdf) · [Lean map](../lean/analysis/checks/Transversals.md)", "",
                    "Each row is an assertion or a direction of a proof. R denotes 1/ε, or N/r at an integer threshold. H(N,r) maximizes the minimum strong net size over samples of size N. A marked sample is an example. A conditional implication retains its hypotheses.", "",
                    "The Lean column concerns the named assertion. **Core** identifies a matching principal statement. **Partial** identifies a direction or witness. **Written proof** points to an argument for which this table makes no claim of full formalization. The labels do not indicate peer review.", ""])
    else:
        out.extend(["[研究入口](../README.md) · [English](results.en.md) · [综合稿](../paper/geometric-transversals/geometric-transversals.pdf) · [Lean 逐章对照](../lean/analysis/checks/Transversals.md) · [后续问题](frontiers.md)", "",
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
    out = ["# 待研究方向", "", "[研究入口](../README.md) · [逐项成果](results.md) · [原始问题与全部子问题](../notes/132_research_frontiers.md) · [按主题查笔记](../notes/research_sources.md)", "",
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
           "E11 证明下界所需的实例，E14 枚举上界所需的组合对象，适用性需读第 7 章。E19 核对含 380 个基础圆盘的早期版本。第 17 章把这些圆盘压到一个，须另查正文及形式声明。N43 的两个精确值不决定同样规模的最坏情形。", "",
           "| 编号 | 核验对象 | 源文件 | 对应断言 |", "|---|---|---|---|"]
    for entry in table_rows:
        k = entry["id"]
        p = pkg[k]
        refs = [r["id"] for r in rows if k in csv_ids(r["cases"])]
        links = " · ".join(f"[{ref}](../docs/results.md#{ref.lower()})" for ref in refs) or "补充例程"
        out.append(f'| <a id="{k.lower()}"></a>{k} | {entry["zh"]} | [{Path(p).name}](../{p}) | {links} |')
    out.extend(["", "## 其他实验", "",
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
