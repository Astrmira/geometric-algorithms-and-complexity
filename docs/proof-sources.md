# 专著的推导与复算范围

[主稿](../paper/geometric-transversals/geometric-transversals.pdf) · [同章展开长证明](../paper/geometric-transversals/geometric-transversals-expanded.tex) · [断言与声明](results.md) · [Lean 对照](../lean/analysis/checks/Transversals.md) · [开放问题](frontiers.md)

## 从一个定理查到完整推导

两个编译入口共用 19 章、四个附录和一套参考文献。主稿在原定理处给出适用范围、估计和关键推导。长证明入口按同一顺序展开计算、局部引理和有限分类。引用时应给出对应源码版本及定理名称。部分引理的加入会改变编号和页码。

[页表](pages.tsv)逐项给出两版的正文编号、印刷页及 PDF 页。[第 2 问的平面估计](results.md#r06p)见 v5 定理 6.3。下界的列计数见笔记 1766、1774–1779、1794、1811，上界的密度与精度估计见 1693–1696、1701、1703、1706–1707、1760。命题 [6.4](results.md#r06dp) 与定理 [6.8](results.md#r06dx) 对应 1816–1818，正文只用凹链的深度与度数条件。笔记 276、681、685–688、1472、1505–1508 保留早期证明。

[第 7 问](results.md#r17z)的定理 17.4 已覆盖所有固定维数，完整推导见笔记 1226–1233。指定标记的加权推论另见 [R17A](results.md#r17a)。笔记 151、190–191、335、340、463、587–590 保留三维零冲突论证，826、857、872、914、916、918–920、923–928 保留接触图和双向坐标基。第 9 问的半空间反例不需有限域例子的附加维数条件。

[本次来源表和独立复算](../experiments/geometry_20261224/README.md)对应第 2、4、5、10–12、15、19 章和附录 A 的补充推导。第 6 章和第 17 章另有[手册专题](../experiments/handbook_20261223/README.md)。手册的[206 组复算](../experiments/handbook_20261223/全量复算.txt)只检验有限条件。复核协作资料可在本仓运行以下命令。

```powershell
python -B -X utf8 experiments/geometry_20261224/replay.py
python -B -X utf8 experiments/geometry_20261224/sources.py
```

在总仓或第四版资料包根目录运行下列命令。Python 3.11 或更新版本即可。第一项需要 SymPy 并读取同目录的 `cubic_seven_windows.json`。最后两行用 Rust 编译并运行次序枚举，以下可执行文件名按 Windows 书写。不要打开 Python 的断言优化。

~~~powershell
python -B -X utf8 experiments/verify_cubic_seven.py
python -B -X utf8 experiments/verify_shared_geometry.py
python -B -X utf8 experiments/verify_local_five.py
python -B -X utf8 experiments/verify_cap24_complete.py
python -B -X utf8 experiments/verify_strict_convex_nine.py
python -B -X utf8 experiments/verify_prices_and_windows.py
python -B -X utf8 experiments/verify_search_memory.py
python -B -X utf8 experiments/verify_convex_prices.py
python -B -X utf8 experiments/verify_triangle_denominators.py
rustc --edition=2021 -O experiments/verify_cubic_path_order.rs -o "$env:TEMP\gt-v4-orders.exe"
& "$env:TEMP\gt-v4-orders.exe"
~~~

| 复核对象 | 计算承担的部分 | 一般结论的依据 |
|---|---|---|
| 七对三次窗口 | 两个整轴包络各 59 个根区间、切换时刻与秩，另核四次反例的两个有理区间及参数导数 | 书中保留一条时间关系后对其余参数作局部延拓 |
| 双比例、列窗口、四面体数位 | 七点九交、十七个平面窗口、十五点空间布置、三四层共 138,624 个严格符号 | 临界商上射线、共面障碍和变底平均下界分别在第 5、10、11 章证明 |
| 局部五点遗漏 | 平面和球面、三次多项式曲线的两种有限分类及锐例 | 不含这两类结构的十六点样本仍需研究 |
| 最大面长 24 | 小球面、短缝清单及有限范围内的整数表示 | 大阶表示与同面点对计数见第 13 章 |
| 九点无交导航 | 从整数坐标重建 72 行和全部 2,556 个两行块 | 任意深度的严格增强另用薄环构造 |
| 严格交换、薄环与边价 | 1 至 4 个可交换负载共 144 个参数值的整图可达性，显式有理构造至 7 个负载的排序和 180 次按秩查询，四组薄环，指定规模单源及平方价格测试 | 任意规模的证明用消元、几何对偶及归约 |
| 续搜与整数扰动 | 16 张三维图的 152 个历史和 3,416 种预算，三组整数样本的全体距离、定向与共圆比较 | 查询仅经按次计费的评分可见。整数扰动保严格比较，允许打破原平局 |
| 交叉松弛的强制分母 | 两种径向次序的 11 个实例，最大实例 87 点、7,482 个有向需求 | 任意规模下界由不交支撑、交叉团和奇环不等式给出 |
| 两条三角形割 | 23 对无半值自由变量的独立等式，5 个最小连通例的原始向量和正对偶 | 紧分量分类给出全部分母与图阶下界 |
| 三份五点路径 | 15 个标签中 105 对查询的有符号交替次序穷举 | 代数曲线上的交替上界与共面障碍分开证明 |

| 研究对象 | 正文起点 | 核查时保留的条件 |
|---|---|---|
| 手册第 8、9 问 | [球频率](../paper/geometric-transversals/chapters/10-counting.tex)、[相对误差](../paper/geometric-transversals/chapters/03-relative.tex) | 前者估计质量。后者区分浅层复杂度函数与实际迹数，反例只反驳原计数口径。 |
| 共同统计量 | [保矩与移除](../paper/geometric-transversals/chapters/12-entropy.tex)、[精确样本量](../paper/geometric-transversals/chapters/12-fixed-size.tex)、[共享覆盖](results.md#r16i) | 先定统计空间。几何项下清空整行且近似保矩，另一个证人可在附加维数条件下精确保矩并留下任意小残量。 |
| 输入能否达到首项 | [类配额](results.md#r09q)、[矩分界](results.md#r09w) | 可达性在指定几何子族上实现，允许维数增长。对给定输入只给出必要条件。 |
| 共同查询分布 | [先选分布](results.md#r12cl)、[均方根误差](results.md#r12ms)、[任意实权](results.md#r12sw) | 先定分布再选预算和样本。无界实权的匹配首项要求临界比例严格高于一半。 |
| 有界秩预测 | [秩一比较](results.md#r14a)、[有限交换群](results.md#r14g)、[算术逆向](results.md#r14m) | 与乘积基准比较时允许假阳性。算术对齐及无假阳性返回保留素数域、全竖直标签与临界规模条件。 |
| 三维球和同心球面 | [第 3 章](../paper/geometric-transversals/chapters/03-shallow.tex) | 支撑的层数和重门槛分别固定。 |
| 三次包络与轴平行椭圆 | [第 4 章](../paper/geometric-transversals/chapters/04-lattice.tex)、[第 5 章](../paper/geometric-transversals/chapters/05-bucket.tex) | 第 4 章的 [23 个整数表](../lean/analysis/EpsNetsAnalysis/Transversals/Words/Catalogue.lean)覆盖长度至多五的三阶词，固定为 1 起的连续整数切换点时，系数界 13 由 ABCBC 达到。第 5 章同时控制形状数、跨度和中心线数时对允许列表取最坏值。预先给定形状表、凸边界及形状律时分别使用对应的证明。 |
| 三点球迹与仿射三列 | [第 7 章](../paper/geometric-transversals/chapters/07-eleven.tex)、[七元三列](../paper/geometric-transversals/chapters/07-rosters.tex) | 十六点结论约束假设中的极值样本。两套七元三列坐标分别实现 45 和 46 条。任意布点的最优值仍待确定。 |
| 同一样本、连续块和固定律 | [第 10 章](../paper/geometric-transversals/chapters/10-exchanges.tex) | 删点后按保留比例折算门槛。独立抽样的几乎必然结论和确定性点列的全称结论分别列明。 |
| 位数、熵与近二次曲面 | [第 11 章](../paper/geometric-transversals/chapters/11-precision.tex)、[概率部分](../paper/geometric-transversals/chapters/11-entropy.tex) | 区分单轴与双轴、精确秩与带残差的方程对、固定与移动方程、任意点集与指定乘积表。 |
| 多套样本和受限模型 | [第 12 章](../paper/geometric-transversals/chapters/12-samples.tex) | 对偶矩形任意整数窗口已得紧阶。柱面构造使用固定目标比例。截短表的五维行向量需对各次查询共用。 |
| 加权线段深度 | [第 17 章](../paper/geometric-transversals/chapters/17-segment.tex) | 整数最优为 3 的新界用三点帽计数。早期形式证明使用外部超图密度界。 |

## 复核的版本

本次冻结 [bdcb7db](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/bdcb7db20ae98fe25def9969ead6121b6e23984e866afcc2aad415e93ca4f60f/experiments/frontier_followup) 的研究子树。以[逐份复核清单](absorption.tsv)中的路径为键，查文件所在的归档、采用章节、当前证明范围及与较强结果的关系。785 是研究说明数。一份说明可能只是中间计数或一个反例，多份说明也可能归入同一条定理。更早的来源和单项复算保留在下文。

| 离线归档 | 子树中的文件数 | 说明数 |
|---|---:|---:|
| [followup-26239bc](../paper/geometric-transversals/checks/followup-26239bc.zip) | 2,426 | 495 |
| [darboux-df63b3b](../paper/geometric-transversals/checks/darboux-df63b3b.zip) | 110 | 29 |
| [aperture-5967cb1](../paper/geometric-transversals/checks/aperture-5967cb1.zip) | 116 | 31 |
| [frontiers-bdcb7db](../paper/geometric-transversals/checks/frontiers-bdcb7db.zip) | 177 | 35 |
| [foundations-bdcb7db](../paper/geometric-transversals/checks/foundations-bdcb7db.zip) | 936 | 195 |

在本仓的 `paper/geometric-transversals` 下，运行 `python -B -X utf8 checks/verify_inventory.py` 核对 3,765 份原件、整体摘要与章节。含完整 Git 对象时加 `--compare` 逐字节对照。首包另有三个子树外文件。729 份摘要表列出 2,933 份原件，另有 103 份由整体摘要覆盖。三个未入版本库的同内容 `PUBLISH.txt` 只检查清单中的摘要，不计为已归档文件。

**分组复算。** 下面的命令均从同一目录运行。基础材料按 `baseline geometry node census native channels` 六组执行，可将 `all` 换为其中一组。需要 Python、Node.js 和 C++20 工具链。图和代数程序按下文准备依赖。完整包络枚举可在 `verify_frontiers.py` 后加 `--tables`，原生程序的编译器选项见各脚本帮助。分组耗时差异很大，摘要核对与复算分别报告。

```powershell
python -B -X utf8 checks/verify_foundations.py --run all
python -B -X utf8 checks/verify_early.py --jobs 3
python -B -X utf8 checks/verify_aperture.py --replay
python -B -X utf8 checks/verify_frontiers.py --replay
python -B -X utf8 checks/verify_cut_counts.py
python -B -X utf8 checks/verify_prefix_profile.py
python -B -X utf8 checks/verify_pair_local.py
python -B -X utf8 checks/verify_inverse.py
python -B -X utf8 checks/verify_modular.py
python -B -X utf8 checks/verify_tree_channel.py
```

[逆向论证复算](../paper/geometric-transversals/checks/verify_inverse.py)另展开四坐标有理边际的 206 组舍入树，覆盖 16,686 个有符号方向，逐一核对边际、整数总量、分区计数、统计误差和半指数矩不等式。[局部球迹](../paper/geometric-transversals/checks/verify_pair_local.py)检查任意第十六点的 958 个闭盒及外部区域，并复算十二点无菱形图的 667,484 个候选。它们分别核验有限步骤。一般存在性、余部提取和渐近公式见书面证明。

### 第一批材料的版本关系

[起始版本 36a22b9](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/36a22b972e96ab72e4144b2390c0296269662dea20df85afb251968dcda649fd/experiments/frontier_followup) 与 [核对版本 26239bc](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/26239bc2dd8f32aeb2205a9d95952b3b7eb9ae8310c1f7cb4946c4638310ff6c/experiments/frontier_followup) 锁定第一批对照范围。后者的[离线源包](../paper/geometric-transversals/checks/followup-26239bc.zip)含 2,428 份原始文件及 `CHANGES.txt`。该清单记录两个完整提交号和 1,360 份变更文件。压缩包保存原始字节。定理的采用范围、补证及重算记录另见正文和下表。每份档案应与对应版本的源码配套使用。

在 [paper/geometric-transversals](../paper/geometric-transversals/) 下执行以下命令。F 系列使用 Python 3.11 或更高版本。有限代数核验需要 SymPy，独立图同构检查用 NetworkX。普通源码包用第一行即可检查全部内容摘要。第二行还需要本地 Git 含有两个版本的对象。第三行可选，要求目标目录尚不存在。

```powershell
python -B -X utf8 checks/followup_sources.py
python -B -X utf8 checks/followup_sources.py --compare
python -B -X utf8 checks/followup_sources.py --extract ./proof-material
```

源包摘要按排序后的文件名、零字节与文件内容 SHA-256 的二进制值依次计算。摘要和允许的路径均由 [F00](../paper/geometric-transversals/checks/followup_sources.py) 检查。在其他系统上复算时保留源包内的原始行尾。工作区已有的历史 32 项和总稿专用的 N 系列仍按[原复核说明](verification.md)运行。

### 第 11 章的独立增量

[核对终点 df63b3b](https://github.com/Astrmira/geometric-algorithms-and-complexity/tree/df63b3bda2252a170d7185625745438d8d31f3263243bf794e7e40c684f759c7/experiments/frontier_followup/c2-two-noisy-forms) 相对 `26239bc` 新增 27 次提交。共 110 份原件，含 29 份推导、27 个脚本、27 份预期输出和 27 份摘要清单，独立保存在 [darboux-df63b3b.zip](../paper/geometric-transversals/checks/darboux-df63b3b.zip)。[F11D](../paper/geometric-transversals/checks/verify_darboux.py) 核对整体摘要、82 项清单摘要和单列的直纹面摘要。早期推导的中间指数留在原件内，引用时以正文明确的假设和结论为准。

在总稿目录运行以下命令。第一行只检查源包，第二行还需 SymPy，按统一换行逐字核对 27 份输出。最后一行要求本地 Git 同时含有两个锁定提交。复算命令执行源包中的脚本。

```powershell
python -B -X utf8 checks/verify_darboux.py
python -B -X utf8 checks/verify_darboux.py --replay
python -B -X utf8 checks/verify_darboux.py --compare
```

- [移动方程与覆盖](../paper/geometric-transversals/chapters/11-uniform.tex)区分逐点线性阈值与固定片数近似。展开版的[尺度选取](../paper/geometric-transversals/chapters/11-scales.tex)从极大完备的 Hahn 基域出发，在有限维子空间中使用分离基。共轭点经过实闭域量词消去实现。该步骤不预设任意相对 Hahn 嵌入。
- 七份阶段性推导也保留在源包内。`uniform-trace`、`uniform-four`、`cubic-reduction` 记录固定覆盖与三次接触的早期步骤，`uniform-middle`、`uniform-strips`、`effective-strips` 给出两方程中间档的早期估计，`separated-cubics` 记录七方程的早期界。相应主结论引用 [R11P](results.md#r11p)、[R11F](results.md#r11f)、[R11D](results.md#r11d)，不另计成七条新定理。
- [七方程中间档](../paper/geometric-transversals/chapters/11-seven.tex)保留分块数量对可变残差倍率的线性依赖。[平均残差的幂律](../paper/geometric-transversals/chapters/11-mean-powers.tex)另外使用[近线打包](../paper/geometric-transversals/chapters/11-support.tex)。有限算例不提供渐近打包定理。
- [配对投影](../paper/geometric-transversals/chapters/11-paired.tex)按盒对使用不同的仿射函数，复用第 5 章的浅层打包与抽样。第 2 至 13 个归一化奇异值的线性阈值均已给出。三维球的平方距离间隔单独计量。自由三维对数位问题仍列在 [C2](../notes/132_research_frontiers.md#c2)。

## 有限证据

```powershell
python -B -X utf8 checks/verify_followup.py --graphs --controls --holes --jobs 3
python -B -X utf8 checks/verify_stresses.py
python -B -X utf8 checks/verify_shear.py
```

- [F07](../paper/geometric-transversals/checks/verify_followup.py) 检查 1,089 个文件摘要项，重放 161 个 Python 程序并比对 158 份标准输出。若干程序共同产生一份输出，另有两个目录只带内部断言。图集按邻接矩阵比较，独立确认代表两两不同、每个标号图对应唯一代表、每个代表均有原像。
- [F07A](../paper/geometric-transversals/checks/verify_stresses.py) 对固定站点的四个互不相交的测试组重算有理逆矩阵。将符号并入整数权重后，逐列检查放大因子 1021/10，再与 [Lean 的四张整数表](../lean/analysis/EpsNetsAnalysis/Transversals/Roster/) 逐个整数比较。逐坐标误差 51 的加权改变量至多为 510/1021，严格小于一半。故即使给每个站点任意公共高度，仍最多实现 45 条。逐坐标误差 0.98 下同时有 45 个正例。较大半径下只给出总数上界。
- [F11](../paper/geometric-transversals/checks/verify_shear.py) 用整数精确核对深度 2 至 5 的 116 个非空层子集及深度 6 的完整表，共 8,471,296 次比较。任意深度由[符号推导](../paper/geometric-transversals/chapters/11-shear.tex)处理。

下面两项使用 C++17。七缺口检查额外要求执行命令的 Python 环境中有 `python-sat==1.9.dev27`，以重放指定版本的证明轨迹。默认使用 GNU g++。在已配置 MSVC 头文件、库和链接器的 Windows 终端，为含编译步骤的命令追加 `--msvc`，也可加 `--cxx` 指明 LLVM 编译器路径。本次 Windows 复算使用 x64 LLVM、MSVC 及 AVX2。脚本只在临时目录调整编译命令、所需头文件和 GNU 专用位集迭代语句。

```powershell
python -B -X utf8 checks/verify_followup.py --sharp-panel
python -B -X utf8 checks/verify_followup.py --partitions
```

- 七缺口面板使用 1,547 个布尔变量和 14,837 条子句。检查器逐条复核 77,509 次反向单位传播添加，直到空子句，并比对公式、证明摘要和最后的几何例子。结论限于给定面板。
- 均衡分组从 66,512,160 种划分筛到 30,133 种，再到 22 种，最后逐一验证覆盖证书。分组使用另一组站点，不能与 45 条的构型混用。

## 十六点的必要条件

[缺失对图与核心](../paper/geometric-transversals/chapters/07-pair-cores.tex)和[子集上界](../paper/geometric-transversals/chapters/07-ceiling.tex)采用同一张图。两个站点恰好形成一个全样本球迹时视为可取对。缺失对图 H 的边是其余的点对。记 h 为总边数，eⱼ 为 j 点集中的最大诱导边数。所有图论排除都以十六点需要选十二点为前提。

```powershell
python -B -X utf8 checks/verify_pair_ceilings.py
python -B -X utf8 checks/verify_pair_extension.py
python -B -X utf8 checks/verify_pair_shards.py
python -B -X utf8 checks/verify_pair_two.py
```

- [F07C](../paper/geometric-transversals/checks/verify_pair_ceilings.py) 检查十二点 37 边的排除，h = 54 的三组核心，以及 h ≥ 53 时十三点极值 39 和 38 的分支。对最后两个分支允许扩展后的总边数超过 53，防止把总数的下界误作等号。h = 54 的三组核心分别有 1,190、21,497、477,796 个，均未留下候选。
- [F07E](../paper/geometric-transversals/checks/verify_pair_extension.py) 在 h = 52、e₁₂ = 32 时放宽至 e₁₃ ≤ 37、e₁₄ ≤ 42、e₁₅ ≤ 48。对十一点 29 边的 940 个核心得到 309,297 个标号图、222,395 个同构类。闭包后剩 12 类，全部被奇偶方程排除。这也覆盖正文表格的情形 II。
- [F07S](../paper/geometric-transversals/checks/verify_pair_shards.py) 核对情形 I 中有三个内部四度点的第四组。87 段中有 16 段的中间数不同。停用初始核心的自同构剪枝可复现原计数。统一剪枝后，起点 2377 的分段少 1 个标号图，2457 的少 2 个，合计从 118 降到 115。两个图集去重后均为同一组 67 个同构类。修订记录见 [pair-shards.txt](../paper/geometric-transversals/checks/pair-shards.txt)。
- [F07T](../paper/geometric-transversals/checks/verify_pair_two.py) 按两个内部四度点的三类度数列单独编号。复算覆盖全部 6,111 个核心，共 [155 段](../paper/geometric-transversals/checks/pair-two.txt)。前 4,320 个核心的计数和 92 个标号图与原档案一致。后 1,791 个再给出 14 个标号图。合计 106 个标号图，去重后 [62 个同构类](../paper/geometric-transversals/checks/pair-two-classes.txt)分别因单元、空五点集、奇偶、超载排除 36、17、1、8 类。情形 I 中，28 边十一点集至多有一个内部四度点，32 边十二点集至多有两个。

最后两个程序在默认模式下比对记录与同构类。要从头重算加上 `--enumerate --terminal`。用 `--start` 可选择记录中的一个起点。前两个程序直接运行相应的枚举。以下完整重算会占用多个 CPU 核心，耗时显著超过记录核查。

```powershell
python -B -X utf8 checks/verify_pair_shards.py --explain --jobs 2
python -B -X utf8 checks/verify_pair_shards.py --enumerate --terminal --jobs 5
python -B -X utf8 checks/verify_pair_two.py --enumerate --terminal --jobs 5
```

各分段先记录起止核心号及搜索计数，随后给出对应数量的标号图，每图由 16 个邻接位掩码表示。终端复算重新生成强制三元组、相容单元、奇偶条件和逐类排除记录。图的编号从零开始。独立去重检查不能验证枚举生成规则的完备性，后者还要核对正文中的有限化和剪枝论证。

因此，若需要选十二点，则至少有 68 个可取对。恰有 68 个时只剩三种诱导边数分支。尚未给出一个达到整数最优 12 的真实十六点样本，也未排除所有这类样本。

## 书面推导和 Lean 的分界

新增的书面断言在中英文表中单列。定理 19.5 只把原点集 P 上的条件传递对应到已有 Lean 声明。端口点集 P* 的无平局加强见 [R19CP](results.md#r19cp)。有向参数归约和三种预算的扩展分别见 [R19P](results.md#r19p)、[R19PD](results.md#r19pd)。有限脚本计算的树数、方向表和比例端点不会改变 Lean 证明的量词。

[对照表](results.md)按断言标出核心有对应、部分对应、另读正文三种情况。程序计数、Lean 公理查询次数及定理条数分别统计。尤其要区分以下结论。

- 对偶矩形任意整数窗口的套数紧阶由 [Menu.sharp_menu](../lean/analysis/EpsNetsAnalysis/Transversals/Menu/Sharp.lean) 给出。局部求和同时考虑相应门槛的一段区间，保留积分中所需的门槛因子。
- 六点九条带的实矩阵最优误差为 1/4，[Strip.best_error](../lean/analysis/EpsNetsAnalysis/Transversals/Strip/Optimal.lean) 同时证明两侧。固定数值矩阵的距离界与一般五维查询表的限制分列。
- 三维单源整数最优为 3 的早期 138477/50000 界用 [Depth.gap_three](../lean/analysis/EpsNetsAnalysis/Transversals/Depth/Cover.lean) 核查。Baber 的密度界出现在定理参数中。现行较强界见 [R17K](results.md#r17k)，一般单源上界仍为 4.88。
- [手册第 9 问](results.md#r03n)的反例有 Lean 声明。正面计数上界、第 8 问的紧阶、临界投影、算术预测、平面 408/263 的严格改进均以书面证明为准。
- 第 11 章 [Staircase](../lean/analysis/EpsNetsAnalysis/Transversals/Staircase/) 从有界仿射乘积与低秩逼近推出四管覆盖，从十方程逐点二次残差得到统一常数强网。单尺度估计到奇异值及均值的转换有形式证明。全局分片、紧致性、浅层图与近线打包的范围详见[对照表](../lean/analysis/checks/Transversals.md)。
- 长证明中的低秩曲面分类、移动方程的统一拟合、联合椭圆参数的全部情形及自由三维连续点列的全部量词仍有纯书面推导。第 7 章的图穷举由上述程序和有限化证明共同支撑。
