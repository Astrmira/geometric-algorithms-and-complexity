# Zenodo 研究档案的版本构建

[总仓](../../README.md) · [发布范围](../../docs/publication-scope.md) · [读者如何引用](../../docs/citation.md) · [全部核验步骤](../../docs/verification.md)

[第五版](https://doi.org/10.5281/zenodo.25692010) 收录 582 页主版、905 页详版、双语索引和编译源码包。详版内嵌附录 B、C、D 的三份材料。[归档说明](v5/README.md)列出四个文件的下载地址与校验值。[双版页表](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/10750d1a6392c1c0eb54522399099e4903d53645d5b5697fdd13080c9df41800/docs/pages.tsv)定位 247 项陈述。

[第四版](https://doi.org/10.5281/zenodo.25499008) 提供 485 页主版、705 页完整版和一个离线资料包。按 [v4 构建说明](v4/README.md)核对三份文件的摘要，按[页码对照](v4/pages.tsv)在两版中定位 172 项陈述。查证具体结果时，可以将[取材清单](v4/inputs.tsv)与包内的中英文导读合用。

[第三版](https://doi.org/10.5281/zenodo.25242533) 使用 [v3 构建入口](v3/README.md)，包含 291 页主版、440 页完整版及一份资料包。两版选用同一提交 `d43c0e7`。查阅具体声明时，请对照[页码表](v3/pages.tsv)。

下文保留[第二版](https://doi.org/10.5281/zenodo.25160343)的历史构建方法，便于复现当时的档案。

## 历史归档的取材

本目录的[证据表](evidence.tsv)和[程序表](programs.tsv)对应此版。其中证据表从这一版 ZIP 的 `read/evidence.json` 恢复原始字段，程序表沿用 195ba4a 的清单。工作区[读者索引](../../docs/results.md)随研究推进，新增断言和程序不会回写这一版。

## 历史版收录什么

第二版以 *Geometric Transversals across Scales: Strong ε-Nets, Polytope Facets, and Navigable Graphs* 为题，单列 171 页 PDF 和一份 ZIP。解包后从 `index.html` 进入，可直接读中英文说明、总稿、逐项声明、选读笔记或复算指南。顶层的 `CITATION.cff`、`PROVENANCE.json` 和 `SHA256SUMS` 分别记录引用信息、来源和文件指纹。

| 内容 | 校核依据 |
|---|---|
| 综合研究稿的 19 章、附录 A–D、图和书目 | 锁定研究快照 `851f2ad`。归档版改动限于扉页、结语中的形状讨论和附录 C、D 的来源指针。对比原稿逐页提取的 19 章文本。 |
| 中英文证据导读 | [32 项断言](evidence.tsv)逐一对应正文标签、声明及有限证书。它们包括上下界、实例和条件推论。页码从本版的交叉引用和 PDF 目录生成。 |
| 原始材料与历史定位 | [首版 442 个编号来源](history.tsv)及[选读交叉引用](crosslinks.tsv)。附录 D 有 160 处引用，共 147 篇笔记，其中 104 篇附离线选读。103 篇沿用首版文字，53 号采用 `851f2ad` 的修订文本。其余给出原路径和散列。 |
| Lean | 两层工程、总稿增量、论文查询、独立的小规模工程及其[原许可](../../lean/critical/LICENSE)。读者另需 Lean 4.36.0 与清单锁定的依赖。范围见[逐章对照](../../lean/analysis/checks/Transversals.md)。 |
| 有限计算 | [原始清单](../../paper/geometric-transversals/checks/replay.tsv)的 31 项与 N43。三项文件按原清单使用 LF，其余保留锁定的字节。E19、E20 所需 28 点表单独从源文件中提取。额外辅助文件不计入实际执行的程序数。 |

后续问题目录、研究计划和分篇投稿资料留在工作区。以[重叠表](../../docs/publication-scope.md)核对哪些证明早已出现在首版、哪些进一步论证将因这次更新而公开。早期披露的事实不会随本次删减而改变。

## 在总仓根目录构建

需可读取两个锁定提交的 Git 仓库、Python 3.11+、PyMuPDF、Pandoc 和 Tectonic。核验全部复算项目还需 C++20，构建 Lean 的环境见[复核步骤](../../docs/verification.md)。本地复建使用 Python 3.14.3、PyMuPDF 1.27.2.3、Pandoc 3.9.0.2 和 Tectonic 0.17.0。工具版本或字库资源改变时，请另核对输出。

```powershell
python -X utf8 -B docs/catalog.py
python -X utf8 -B publications/zenodo/build.py --out ../gac-zenodo-20261214
```

已有 TeX 资源缓存时可加 `--only-cached`。要逐件复核首版历史路径和散列，添加 `--previous <首版ZIP路径>`。首版来源见 [Zenodo 记录 25147506](https://zenodo.org/records/25147506)。操作只写入总仓外的指定目录。构建器不登录服务，不创建记录。

| 位置 | 用途 |
|---|---|
| `upload/*.zip` | 这一历史构建生成的 ZIP。若目标目录已有不同包，改用新的输出目录保留原件。 |
| `preview/Geometric-Transversals-2026-12-14.pdf` | 从 ZIP 内同一份字节提供的预览。不要将工作区总稿替换进去。 |
| `Zenodo-fields.txt`、`Description.txt` | 记录字段和可以直接复制的纯文本描述。 |
| `*.zip.sha256` | ZIP 自身的 SHA-256。内部清单覆盖除自身以外的每个文件。 |
| `work/` | 构建缓存、日志、源树及复核目录。此目录不属于上传材料。 |

## 如何审核变更

1. [取材清单](sources.tsv)逐项列出输入类型、提交、SHA-256 和原路径。[归档源码准备](archive_source.py)只读取表内的数学材料。档案另含随构建器维护的导读、复算入口及原始许可。新加入总仓的论文、脚本和研究笔记不会因目录扫描而自动入包。
2. [离线阅读页](readings.py)保留数学表达和当时的论证。原仓私有跳转改为本地文件、历史路径或确切的公开预印本版本。[索引](site_book.py)从本次印刷页和 PDF 目录取回实际页码。
3. [构建入口](build.py)核对原始程序指纹、标签和读者可访问的本地定位，复编文稿，执行 E11 与 N43，再校验 ZIP。全量 32 项和 Lean 重建可从最终解包目录按[核验步骤](../../docs/verification.md)独立重放。不要把这两步并入已运行项目的计数，除非有对应日志。
4. [读者说明与字段](guides.py)沿用作者顺序和单位，保留独立许可证。引用前一版必须注明前一版的 DOI。新版本被分配 DOI 后，才在总仓补记其实际 DOI、发布日期和 ZIP 校验值。

## Zenodo 上的版本关系

[首版档案](https://doi.org/10.5281/zenodo.25147506)、[第二版](https://doi.org/10.5281/zenodo.25160343)、[第三版](https://doi.org/10.5281/zenodo.25242533)、[第四版](https://doi.org/10.5281/zenodo.25499008)和[第五版](https://doi.org/10.5281/zenodo.25692010)共用[系列标识](https://doi.org/10.5281/zenodo.25147505)。后续更新沿用该系列的 **New version** 操作。每版分别检查文件、默认预览、作者与单位、摘要、许可、关联工作和发布日期，保留原版本记录。详见 [Zenodo 版本说明](https://help.zenodo.org/docs/deposit/manage-versions/)。
