# 协作材料的证明和独立复算

[专著](../../paper/geometric-transversals/README.md) · [断言索引](../../docs/results.md) · [英文索引](../../docs/results.en.md) · [书面证明与形式证明](../../docs/proof-sources.md) · [尚未解决的部分](../../docs/frontiers.md)

## 如何使用

引用结论时用专著中的定理和[双版页码](../../docs/pages.tsv)。以下编号只用来复查推导的来源。同一条结论常有早期构造、改进、独立复核与有限检查四种记录。表中的对应关系把同一数学问题放回原章。完整证明以展开版为准，原资料中的问题编号、来源条目个数和这里的定理数各有自己的含义。

| 来源样本 | 复核后采用的部分 | 仍需区分的条件 |
|---|---|---|
| P-000–007、A2 | 第 19 章[无平局整数预算](../../docs/results.md#r19cp)与曲面迁移 | 原点集 P 上的 LP 等式另见 [R19C](../../docs/results.md#r19c)。点簇构造只转移整数最优值，允许交叉 |
| P-008–013、A3-003、A3-009、A3-063 | [严格凸位的总长度](../../docs/results.md#r19cl)、共圆邻域、六点分离、单个内点与远点插入 | 总欧氏长度和单位边价分开，存在系数 41.64 与确定性算法系数 42 分开 |
| P-014–015、A5-000 | [三种预算的维数参数及近似间隙](../../docs/results.md#r19pd) | 维数随参数增长，未排除平面固定维数的近似方案 |
| P-018–022、交付页 1396、1611 | 附录 A [固定重量和连通长围长](../../docs/results.md#ral) | 确定性精确判定与随机间隙归约分别使用 c<2/5 和 c<1/2。N 是输出规模 |
| P-016–017、023、026–028 | [整表局部延拓](../../docs/results.md#rap)、[选取子系统](../../docs/results.md#rar)与[出现范围](../../docs/results.md#rao) | 所选行上的计数不能直接转为全表的分布归约 |
| P-024–025、B4-071 | 第 15 章[路径整数负载的严格行列式下降](../../docs/results.md#r15b) | 二进制输入，另有特定族上的快速查询 |
| P-029–034、B5-000、054–060 及自由放置分支 | [按序访问](../../docs/results.md#r19ov)、[多面计价](../../docs/results.md#r19ya)、[轮图匹配数](../../docs/results.md#r19yc)、[邻域种数](../../docs/results.md#r19fp) | 目标的分量数、面上保留的原图和自由放置是三类独立前提 |
| P-035–039、C1、C2 | 第 2 章[有限查询预算](../../docs/results.md#r02q)、[支撑平面](../../docs/results.md#r02f)、[曲率](../../docs/results.md#r02b)、[固定运动](../../docs/results.md#r02m)与[球心轨迹](../../docs/results.md#r02p) | 站点与球心、固定半径与变化半径、有限精度与实坐标均分别说明 |
| C3-001–012、016、019、024–025、030、036–041 | 第 10 章[半径谱](../../docs/results.md#r10r)、[同时代价曲线](../../docs/results.md#r10p)、[凸体样本](../../docs/results.md#r10e)、[高斯](../../docs/results.md#r10n)、[格点与扰动](../../docs/results.md#r10j)和[刚性透镜](../../docs/results.md#r10s) | 最坏输入与随机输入分开，单个前缀和同时全门槛各有明确量词 |
| C3-000、010、013–014、017、020–021、032、034–035、038、043 | 第 11–12 章[球冠](../../docs/results.md#r11mc)、[指定分组](../../docs/results.md#r12k)、[临界保证](../../docs/results.md#r12j)、[双偏移](../../docs/results.md#r12y)、[门槛窗口](../../docs/results.md#r12n)、[多面体近似](../../docs/results.md#r12lp) | 对指定查询的存储界没有解决三维自由球的全门槛问题 |
| P-040–046、C4-077、085、097 | 第 5 章[七点双比例临界商](../../docs/results.md#r05t) | 全局下界 101/50，三参数族最优值给出全局上界 |
| P-047–049、C7-061–064、113 | 第 4 章[等宽配对](../../docs/results.md#r04a)、[偏移差数域](../../docs/results.md#r04d)与[局部匹配](../../docs/results.md#r04r) | 书中配对下界直接使用前文的三次包络结论。外部工程的运行记录没有并入本库 Lean 声明 |
| Q2、Q7 和[后续编号笔记](../../notes/research_sources.md) | 第 6 章[一般凸集弱网](../../docs/results.md#r06p)及第 17 章[每个固定维数的切割](../../docs/results.md#r17z) | 第 2 问仍缺紧阶。第 7 问解决存在性，未声明构造时间。交付的 72 与 68 项均已见于对应冻结材料 |

## 可重放的核验

在仓库根目录执行以下命令。完整核验使用 Python、SymPy 和 Z3 的 Python 接口。此次使用 Python 3.14.3、SymPy 1.14.0 和 Z3 5.5.0。若只查其中一项，传入其短名即可。保留默认断言设置。程序只读本地数据，重放不会覆盖原记录。

```powershell
python -B -X utf8 experiments/geometry_20261224/replay.py
python -B -X utf8 experiments/geometry_20261224/replay.py seven tangent
python -B -X utf8 experiments/geometry_20261224/sources.py
```

[复算入口](replay.py)先按[七个摘要](certificates.sha256)验证 [JSON 数据](certificates/)，再逐项启动独立进程并与相应的 `output_*.txt` 逐行比较。几何验证读取数值、组合表或有理证书，自行从定义计算判据。端口检查还调用总仓的[平面坐标与装配程序](../../paper/geometric-transversals/checks/verify_planar_assembly.py)。有限复算不替代对应的全规模证明。

| 入口与输出 | 实际检查 |
|---|---|
| [ports](verify_ports.py) · [记录](output_ports.txt) | 24 个簇，695 棵候选树，五类模板的 32,793 个源点位置及 131,889 条同距行，含转角补偿 |
| [length](verify_length.py) · [记录](output_length.txt) | 积分的有理界，四点与五点反例约束的不可满足性，六点的两个唯一最优值 |
| [seven](verify_seven.py) · [记录](output_seven.txt) | 从 2,268 张方向表到 62 个单侧坐标系，检查线性证书、余类交叉和最终多项式的正性 |
| [tangent](verify_tangent.py) · [记录](output_tangent.txt) | 上界构型的 35 个面积符号、九组交叉、度量归属以及受限族的驻点分支 |
| [tubes](verify_tubes.py) · [记录](output_tubes.txt) | 1,771,036 组整数尺度和 545,664 次严格距离比较 |
| [tables](verify_tables.py) · [记录](output_tables.txt) | 2,499 张表和 15,054 个整数门槛，比较真实并集与分槽预算 |
| [phases](verify_phases.py) · [记录](output_phases.txt) | 4,538,028 个预算对，65,934 组相位与门槛，整数三维矩曲线上的 4,047 个非空双区间迹 |
| [bonds](verify_bonds.py) · [记录](output_bonds.txt) | 6,144 组导纳与子集和对照，4,256 步完整行列式下降 |
| [wheels](verify_wheels.py) · [记录](output_wheels.txt) | 43,614 棵有向树与 6,563 张无交弦图，按周长和弦数分组 |
| [lifts](verify_lifts.py) · [记录](output_lifts.txt) | 136 张三元组表的连通化，循环覆盖的短圈条件与实际二分围长 |
| [profiles](verify_profiles.py) · [记录](output_profiles.txt) | 循环覆盖计数及小型三元组表上两个预算的 89 组联合可行性 |

## 接收范围

[来源摘要表](sources.tsv)列出目录卷与七个数据卷的摘要，以及两个来源表中每件材料的字节数和 SHA-256。按交付清单顺序，P 是成果证明中的 50 份 Markdown，A、B、C、Q 是各自的增量条目，F 是其余表格、附属数据及历史包。这些分组各从 000 编号。S 沿用补充包的一基编号。V0 至 V7 指八个外卷。历史表 913 项含 897 个不同摘要。补充表 833 包内有 17,390 项，其中 3 项是目录。

[清单程序](sources.py)不带参数只查收录表内部的一致性。若持有八份原卷，可追加一个原卷目录路径，程序将重建清单，逐一校验每件材料，并核查增量与补充压缩包的内部完整性。程序不会提取或执行其中的代码。来源编号及摘要只用于辨别版本。接收表中的补充材料和多轮中间推导没有逐条作为已经证明的定理收入专著。
