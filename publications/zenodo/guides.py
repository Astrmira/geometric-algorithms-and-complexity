"""写入读者说明、引用与许可，以及供上传者核对的纯文本字段。"""
from __future__ import annotations

import csv
import io
from pathlib import Path
from archive_source import (OLD, BASE, REL, SERIES, PARENT, ORIGINAL, QUERIES, TITLE, VERSION,
                            PDF, STEM, read, put, write_json, sha, require)

CREATORS = [("Cao","Xu","Astrmira Tech."),("Xiao","Wenxuan","Astrmira Tech."),("Zhao","Wenrui","Shandong University")]
KEYWORDS = ["computational geometry","strong epsilon-nets","geometric transversals","three-dimensional balls",
            "axis-parallel ellipses","polytope facets","navigable graphs","integrality gaps","formal proofs","Lean 4"]

DESCRIPTION = """How many points of a finite sample must be selected to meet every range containing at least a prescribed fraction of the sample? This research collection presents Geometric Transversals across Scales, a monograph by Xu Cao, Wenxuan Xiao and Wenrui Zhao. It studies strong epsilon-nets for three-dimensional balls and planar axis-parallel ellipses, the effect of fixing the range shape or the sample across thresholds, and transversals of polytope facets. It also studies edge selection in strictly navigable graphs, integrality gaps and the distinction between optimization and budget refutation.

The archive includes the English monograph and its TeX sources, a bilingual guide, 104 selected Chinese technical notes, Lean 4 projects and programs for reproducing finite calculations. The evidence guide states the scope of each result. It separates bounds on particular samples from worst-case statements and identifies the unproved assembly hypothesis in the planar undirected reduction. The Lean correspondence records which statements or directions have formal counterparts.

After unpacking, open index.html. The chapter guide links to the PDF, supporting statements and computational checks. The source index identifies the numbered notes in the earlier archive by path and checksum. Cite the DOI for the version consulted and specify the chapter or statement identifier."""

def write_guides(dst,record):
    entry = f"""# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao　 /　{VERSION}

[English guide](README.en.md) · [离线阅读](index.html) · [研究总稿]({PDF}) · [逐项查证](read/proofs.html) · [程序](read/verify.html) · [来源](read/sources.html)

解压后打开 **index.html**。可直接阅读 PDF，查看每一项数学陈述的适用范围，再按需要查阅证明和程序。所有阅读页可离线使用。初次获取 Lean 依赖或 TeX 资源需要联网或已有缓存。

## 从哪个问题开始

| 章节 | 问题 | 阅读时要区分 |
|---|---|---|
| [1–6](read/proofs.html#R01) | 命中全部重范围需要多少个点？ | 强网、对偶网和弱网的选择对象不同。第 5 章先固定轴比区间。 |
| [7–9](read/proofs.html#R07) | 固定门槛与渐近首项如何衔接？ | 指定样本的精确值给出最坏情形下界。例见 [43](read/notes/43.html)。 |
| [10–12](read/proofs.html#R10) | 多个门槛能否共用样本？ | 比较自由与受限支撑、坐标位数和门槛窗口。 |
| [13–14](read/proofs.html#R13) | 刻面需要多大的顶点横截集？ | 内接性、维数和是否允许单纯形刻面分别核对。 |
| [15–19](read/proofs.html#R15) | 导航图要选多少条边？ | 三维间隙有上下界。平面无向近似独立成立，同一问题的精确归约仍带条件。 |
| [附录 A–D](read/proofs.html#RA1) | 证明、计算与早期笔记如何对应？ | 权重、奇偶、预算反驳及优化依赖各自的模型。 |

## 复核与引用

- [复算指南](read/verify.html)列出 31 项原始程序及 N43。执行 `python -X utf8 -B reproduce.py --hashes` 核验文件，执行 `python -X utf8 -B reproduce.py --run N43` 检查两个指定样本的有限数据。
- [Lean 工程](lean/README.md)与[逐章范围](lean/analysis/checks/Transversals.md)列出核心定理、部分方向和仍需另证的前提。计算证书或形式声明只适用于列出的命题。
- [附录出处](read/sources.html)可定位[首版](https://doi.org/{PARENT})的 442 个编号文件。选读保留推导过程和早期估计。正式引用时，写明实际阅读版本的 DOI、章节、定理号或断言编号。
- [来源说明](PROVENANCE.json) · [逐件取材](read/inputs.tsv) · [引用格式](CITATION.cff) · [许可](LICENSE.md) · [文件指纹](SHA256SUMS)。
"""
    put(dst/"README.md",entry)
    english = f"""# Geometric Algorithms and Complexity

Xu Cao · Wenxuan Xiao · Wenrui Zhao　 /　{VERSION}

[Open the reading guide](index.html) · [PDF]({PDF}) · [Statements](read/proofs.html) · [Replay](read/verify.html) · [中文](README.md)

{DESCRIPTION}

## Three ways to check a claim

- Read the theorem in the [monograph]({PDF}) together with its hypotheses. In particular, the planar undirected approximation in R19A is independent of the missing premise in R19C. A construction on a specific sample, such as [X43](read/proofs.html#X43), can give a worst-case lower bound without settling the matching upper bound.
- Use the [chapter concordance](lean/analysis/checks/Transversals.md) and [build instructions](lean/README.md) for exact hypotheses of the named declarations. The lists contain overlapping queries. A successful build alone says nothing about assertions outside those declarations.
- Run `python -X utf8 -B reproduce.py --hashes` from this directory to verify file integrity, then `python -X utf8 -B reproduce.py --run E11 N43` for two finite checks. See [verification](read/verify.html) for the entire list, including the two C++20 programs.

## Versions and rights

The monograph, selected readings, formal proofs and computations form a single research collection. [Provenance](PROVENANCE.json) and the [input table](read/inputs.tsv) record the underlying snapshots. Appendix D refers to the [earlier deposit](https://doi.org/{PARENT}), which predates this book. Use the DOI displayed on the version being cited. The [series DOI](https://doi.org/{SERIES}) identifies the collection across versions.

The text of Chapter 17 uses a reduced construction. The earlier program E19 checks the original larger family. Note 53 has a revised reading text. Other selected notes retain the wording of the earlier archive and include intermediate arguments. Source filenames in historical notes refer to the corresponding snapshot.

[Citation](CITATION.cff) · [Rights and exceptions](LICENSE.md) · [Per-file checksums](SHA256SUMS)
"""
    put(dst/"README.en.md", english)
    put(dst/"lean/README.md","""# Lean 4.36.0

[Chapter correspondence](analysis/checks/Transversals.md) · [Core queries](checks/Certificates.lean) · [Analysis queries](analysis/checks/Axioms.lean) · [Monograph queries](analysis/checks/Transversals.lean) · [Additional project](critical/README.md)

From this directory in PowerShell run `./check.ps1`. It builds the core, the analysis layer and the additional monograph modules. Their lists have 19, 222 and 2171 axiom queries. The permitted standard axioms are `propext`, `Classical.choice` and `Quot.sound`.

The equivalent Lake commands and both supplementary lists are below. Keep the toolchain and dependency lockfiles. Initial dependency resolution requires access to the pinned dependencies or a local cache. Review every output if running these commands directly.

```sh
lake build
lake env lean checks/Certificates.lean
cd analysis
lake build
lake env lean checks/Axioms.lean
lake build EpsNetsAnalysis.Transversals.All
lake env lean checks/Transversals.lean
lake env lean ../../paper/geometric-transversals/checks/ResearchChecks.lean
cd ../critical
lake build
lake env lean HuaKongLean.lean
```

The additional 123 and 2 queries overlap other statements or check separate examples. References to sections in [the independent project](critical/README.md) follow its original paper. The monograph has its own numbering. Consult the [evidence guide](../read/proofs.html) for the scope of each result. Preserve the [independent license](critical/LICENSE).

公理查询数有重叠。每次复核还需比较模型、适用范围和结论方向，尤其是第 7、17 和 19 章。无法从查询总数推出整部总稿的覆盖率。
""")
    put(dst/REL/"README.md",f"""# Geometric Transversals across Scales

Strong ε-Nets, Polytope Facets, and Navigable Graphs

Xu Cao · Wenxuan Xiao · Wenrui Zhao

[PDF]({STEM}.pdf) · [Source]({STEM}.tex) · [Plain text abstract](abstract.txt) · [Results](../../read/proofs.html)

Run `tectonic {STEM}.tex` from a working copy of this directory. Tectonic downloads resources on first use. With a populated cache run `tectonic --only-cached {STEM}.tex`. Both vector figures and the bibliography are included. Lean and the finite calculations are separate from typesetting.

This archive edition updates the front matter, the scope of the discussion of shape in the closing section, and references to local or archived material in Appendices C and D. The numbered chapters retain their source text from research snapshot `{BASE[:7]}`. The DOI printed on the title page points to the earlier source archive. See [the chapter map](../../read/chapters.json) for PDF and printed page numbers.
""")
    put(dst/"LICENSE.md",f"""# Rights and attribution

The authors' original materials in this deposit are available under the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/). Attribute Xu Cao, Wenxuan Xiao and Wenrui Zhao, identify the version and source, link to the license and indicate modifications.

Existing notices and licenses apply to separately licensed contributions. In particular, the independent Lean project under [lean/critical](lean/critical/) retains its [Apache License 2.0](lean/critical/LICENSE). External publications, third-party data and dependencies retain their own terms. The 28-site data used by E19 and E20 are attributed in Chapter 17 and the coordinate source. References to external works do not relicense them.

归档版本 {VERSION}。第三方材料与按单独许可提供的工程沿用各自的许可和署名要求。
""")
    cff = ('cff-version: 1.2.0\nmessage: "Please cite the version DOI from the deposit page and specify the chapter or statement ID."\n'
           f'type: dataset\ntitle: "{TITLE}"\nversion: "{VERSION}"\nauthors:\n')
    for last,first,inst in CREATORS:
        cff += f'  - family-names: "{last}"\n    given-names: "{first}"\n    affiliation: "{inst}"\n'
    put(dst/"CITATION.cff", cff + 'license: CC-BY-4.0\nkeywords:\n' + ''.join(f'  - "{key}"\n' for key in KEYWORDS))
    buf = io.StringIO()
    cols = ["role","snapshot","path","sha256","operation","output","output_sha256"]
    w = csv.DictWriter(buf,fieldnames=cols,delimiter="\t",lineterminator="\n")
    w.writeheader()
    for row in record:
        w.writerow({**row,"output_sha256":sha((dst/row["output"]).read_bytes())})
    put(dst/"read/inputs.tsv",buf.getvalue())
    write_json(dst/"PROVENANCE.json",{
        "title":TITLE,"version":VERSION,"research_snapshot":BASE,"historical_snapshot":OLD,
        "previous_version_doi":PARENT,"series_doi":SERIES,"previous_zip_sha256":ORIGINAL,
        "editions":["The 19 numbered chapters retain their TeX sources.",
                    "The front matter, discussion of shape in the closing section, and pointers in Appendices C and D are adapted for this collection.",
                    "Source readings present 103 historical texts and the revision of Note 53. Some formulas remain in TeX.",
                    "Three program files use the line endings required by the original replay checksums.",
                    "The 28-site data file contains the cited coordinate table only."],
        "historical_notes":442,"selected_readings":104,"appendix_D_references":160,
        "distinct_notes_cited_in_D":147,"evidence_entries":32,"input_table":"read/inputs.tsv",
        "query_counts_by_file_not_disjoint":QUERIES,"programs_in_original_list":31,"additional_check":"N43",
        "checksums":"SHA256SUMS covers every distributed file except the checksum list itself."})

def fields(stage, name, digest):
    require("\\" not in DESCRIPTION and "$" not in DESCRIPTION, "摘要只接受纯文本")
    creators = "\n".join(f"{a}, {b} — {c}" for a,b,c in CREATORS)
    text = f"""Title
{TITLE}

Version
{VERSION}

Resource type
Other

Creators
{creators}

Description
{DESCRIPTION}

Keywords
{chr(10).join(KEYWORDS)}

Languages
Chinese
English

License
Creative Commons Attribution 4.0 International (CC BY 4.0)

Rights note
Original contributions are licensed under CC BY 4.0. Existing third-party notices and separate licenses, including Apache-2.0 for lean/critical, remain in force.

Related works
References | Preprint | https://arxiv.org/abs/2612.15139v1
References | Other | https://github.com/Astrmira/strong-epsilon-nets-3d-balls
"""
    put(stage/"Zenodo-fields.txt",text)
    put(stage/"Description.txt",DESCRIPTION+"\n")
    put(stage/(name+".sha256"),f"{digest}  {name}\n")
