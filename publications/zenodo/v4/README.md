# Geometric Transversals across Scales 第四版

Xu Cao、Wenxuan Xiao、Wenrui Zhao · 2026 年 12 月 22 日 · [本版 DOI](https://doi.org/10.5281/zenodo.25499008) · [系列 DOI](https://doi.org/10.5281/zenodo.25147505)

[Zenodo 记录](https://zenodo.org/records/25499008) · [引用格式](../../../docs/citation.md) · [版本目录](../README.md) · [两版页码](pages.tsv) · [文件来源与摘要](inputs.tsv) · [构建程序](build.py)

主版和完整版均有 19 章和 4 个附录。两版先给出摘要和问题解答，再按同一顺序展开证明。较长的论证位于完整版对应的定理处。查找定理时，先在[页码表](pages.tsv)找到证据编号。`main_print` 和 `expanded_print` 是纸面页码，`main_pdf` 和 `expanded_pdf` 从文件第一页计数。

| 手册问题 | 证据号 | 主版定理与 PDF 页 | 完整版定理与 PDF 页 |
|---|---|---|---|
| 第 2 问，平面弱网上下界 | R06P | 6.1，第 95 页 | 6.1，第 125 页 |
| 第 7 问，三角形零冲突细分 | R17Z | 17.4，第 345 页 | 17.4，第 558 页 |
| 第 8 问，球频率绝对逼近 | R10B | 10.15，第 161 页 | 10.22，第 245 页 |
| 第 9 问，相对逼近 | R03N | 3.3，第 39 页 | 3.3，第 40 页 |

## 本版证明了什么

- 《离散与计算几何手册》第 47 章第 8 问的答案给出球频率绝对逼近的紧阶。第 9 问按手册的浅层复杂度定义有半空间反例。附加限制下另有仿射平面反例。直接限制浅迹数时，正向定理给出所求上界。
- 第 2 问与第 7 问在一般条件下仍开放。第 6 章给出平面凸集弱网的上下界，并处理局部密度受限的情形和扰动格点。第 17 章讨论空间三角形的无冲突分解、抽样界及达到目标阶的充分条件。
- 相关章节就地给出三次多项式包络、椭圆轴比变化、同面顶点对、导航与无交叉约束、距离代价和分数覆盖的加强结论。引用时请标明实际采用的假设、版型和定理号。

下表按[研究方向](../../../docs/frontiers.md)选列结论。A 涵盖检索与导航，B 涵盖复杂性，C 涵盖离散几何。页码均从 PDF 首页计起，结论的完整假设见相应正文。

| 方向 | 证据号 | 结论范围 | 主版编号与页码 | 完整版编号与页码 |
|---|---|---|---|---|
| A | R15H | 同一索引可换起点，按圈秩计首次计分的额外状态 | 15.18，第 302 页 | 15.18，第 510 页 |
| A | R19O | 圆周点上的无交导航整数凸包与单位价最优值 | 19.15，第 373 页 | 19.15，第 588 页 |
| B | R19V | 无平局的三种预算共用一个对数维归约 | 19.35，第 399 页 | 19.35，第 618 页 |
| B | R15D | 严格降行列式的交换中，m+5 点路径仅改变一条边的电导即可有 m! 个可达区间 | 15.19，第 303 页 | 15.19，第 511 页 |
| B | R19L | 两条三角形割的分母谱按交叠数确定 | 19.41，第 405 页 | 19.41，第 624 页 |
| C | R04P | 七对等宽窗口及七个宽度的局部独立变化 | 4.8，第 61 页 | 4.8，第 66 页 |
| C | R05T | 二点门槛下的双轴比问题，七点临界商的精确值仍开放 | 5.6，第 83 页 | 5.6，第 89 页 |
| C | R13F | 三维多胞体的面长上限 q ≥ 24 且顶点数 k ≥ 10(q − 6) + 12 时的同面点对数极值 | 13.4，第 259 页 | 13.4，第 449 页 |

## 文件与核验

| 下载文件 | 内容 | 字节 |
|---|---|---:|
| [`Geometric-Transversals-v4.pdf`](https://zenodo.org/records/25499008/files/Geometric-Transversals-v4.pdf?download=1) | 主版，485 页 | 3,149,112 |
| [`Geometric-Transversals-v4-Full.pdf`](https://zenodo.org/records/25499008/files/Geometric-Transversals-v4-Full.pdf?download=1) | 完整版，705 页 | 4,689,190 |
| [`Geometric-Transversals-v4-Materials.tar.xz`](https://zenodo.org/records/25499008/files/Geometric-Transversals-v4-Materials.tar.xz?download=1) | 离线资料包，3,686 个文件 | 20,085,900 |

```text
ba973d0f79ab5e73fc86eb1dcfb0c710ae7ddbc02a5a51edec64a0f027afc88a  Geometric-Transversals-v4-Full.pdf
715d50b3a265141574addd1e58ac21261b7b36fabd2c97c38512c2a7d9b5ea25  Geometric-Transversals-v4-Materials.tar.xz
223bd78a0623c2cc1387841f13765158da8a89fc57829ece600065c0481e93e1  Geometric-Transversals-v4.pdf
```

将资料包解压到短路径，打开 `index.html`。包内两版 PDF 分别与单独下载的文件逐字节一致。中英文导读将 172 项陈述关联到证明、计算或 Lean 声明。资料包保留 643 篇相关笔记。较早的笔记可能只记录中间结果，定理的适用范围以对应正文为准。

在解压目录运行以下命令。第二条命令需要 PyMuPDF。

```text
python -X utf8 -B reproduce.py --hashes
python -X utf8 -B docs/pages.py
python -X utf8 -B paper/geometric-transversals/checks/verify_inventory.py
```

`programs.html` 列出 78 个核验入口。历史重放程序覆盖 E01–E31 和 N43。其他程序的输入、依赖和结论见包内 `docs/proof-sources.md` 与附录 B。附录 C 按章节列出 Lean 证明及适用条件。有限枚举只验证相应实例。

## 从总仓构建

工作区的两份导读在发布后补入了本版 DOI 和复核步骤。[原总稿导读](frozen/README.md.in)和[原复核说明](frozen/verification.md.in)保留发布时的文字，构建器按 `inputs.tsv` 的原路径和摘要核对。资料包中 `paper/geometric-transversals/README.md` 首段的历次版本链接有一处方括号错位。查阅[第三版](https://doi.org/10.5281/zenodo.25242533)或[完整系列](https://doi.org/10.5281/zenodo.25147505)可直接使用这里的链接。

在保留历史提交 `63bdad7` 和本版输入的总仓中，使用 Git、Python 3.11 或更高版本及 PyMuPDF。构建器读取已编译的两份 PDF。若要重新编译 TeX，请在副本中运行 Tectonic，保留原文件用于校验。

```text
python -X utf8 -B publications/zenodo/v4/build.py --out ../geometric-transversals-v4-rebuilt
```

输出目录应在总仓之外且尚未创建。默认构建逐项核对锁定的输入、版本页码、离线链接和压缩包成员。`upload/` 包含上列三个文件。`offline/` 是解包后的阅读材料。输出目录另存纯文本元数据、`citation.bib`、SHA-256 和供 Zenodo 交叉核对的 MD5。构建过程只写入本地。第三方文件按各自许可使用。
