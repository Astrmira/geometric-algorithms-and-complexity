# 898　用下闭集独立核对层间割与有向路的费用

2026-12-19 · [English checks](#english) · [层间割](892_five_cuts_per_path_in_a_planar_dag_with_unique_directed_paths.md#layers) · [两路区间](893_serial_pairs_of_routes_control_the_cost_of_a_planar_feedback_set.md#main) · [实际费用](896_a_cutting_bound_from_serial_routes_in_the_column_graph.md#price) · [程序](../experiments/verify_planar_dag_feedback_paths.py)

<a id="check"></a>

## 1　按层给标号，再从边重新计算

```text
python -B -X utf8 experiments/verify_planar_dag_feedback_paths.py
```

用拓扑编号，先把每对点的有向路数截在二，求出 893 的 $h$。在每一等值图里执行 892 的两轮分层。内轮的奇层不调用平面嵌入程序，直接在前层邻点中找至多两个点覆盖余分支中该奇层的全部点。若面界上一条有向路所用的最后一点不是邻点，换成这条路上的最后一只邻点，仍覆盖所有从这条路进入的点。

内轮奇层给 $0,1$，偶层给 $2$。反向时用 $2$ 减所给数。外轮奇层沿用，偶层加 $3$，最后加 $6h$。逐边验不降，用并查集验同标号无向边无圈，独立在删边权为一、余边权为零的图上求有向最长路。

* 六点完全图删任一完全匹配得到八面体图。取全部这样的子图，按编号定向去重，含空图有 24,823 份。对每份另枚举全部下闭集，用下闭集之差是否诱导森林计算最少层数。1,022 份满足 $c>d$，全都满足 $d\le c\le$ 实际层割费用。
* 取两个顶点 $a,b$。让一点各向它们连一边，再加 $k$ 个点各经私有的两步路分别通到 $a,b$。$a,b$ 分别接到两个不同汇点，另设首点直接连这两个汇点。从首点开始外轮，从直接连 $a,b$ 的点开始处理下一层。取 $1\le k\le80$，核对每图恰有 $k$ 只被查余分支必须用两个点覆盖。合计 3,240 只。
* 边长为 $6,10,14$ 个顶点的方格表各取 80 份，包括交替定向、随机拓扑序、同向网格、对角线和重边。三组图合计 25,143 份，4,074 份初始有向路唯一，最大 $d=13$。

## 2　按路径断开重算权重

五点完全图少一条边是平面图。在其子图中再添一条平行边。128 份图各用至多十六条随机有向路及正整数权，先逐边相加，再枚举删边集，共 60,128 份。核对删边总价恰为沿路支付的总价，且保留片段的总权不超过原路径权加删边价。独立求 $B_*$ 和 $B'_0$，均满足 896 式 (2)，其中 9 份有 $B'_0<B_*$。

这里只核对有限图、离散定向和整数费用。实际输入的几何条件及期望界使用 895、896 的证明。

<a id="english"></a>

## English checks

The program caps directed path counts at two, computes the heights in 893 and runs the two alternating layer procedures of 892 within equal heights. It finds the two predecessor sets by search over actual neighbours. One can shorten a covering boundary path to its last neighbour without losing any of the required entrances. It checks monotonicity of the resulting labels, uses disjoint sets to test the forest, and computes the longest path with weight one on deleted edges.

The 24,823 topologically numbered subgraphs of the six-vertex octahedra are checked independently by dynamic programming over all ideals with a forest as successive difference. In 1,022 cases $c>d$. Another 80 two-terminal examples each have $k$ separate two-step forks to the terminals, one common immediate predecessor, and two separate sinks also reached from a first vertex. They force two covering vertices in 3,240 tested components. With 240 oriented grid samples, the total is 25,143 graphs, including 4,074 with unique directed paths. The maximum observed $d$ is 13.

On 128 subgraphs of a five-vertex complete graph missing an edge, with a parallel copy added, integer path weights are split at every deletion choice. All 60,128 choices satisfy the identities in 896. Direct minimization gives $B'_0<B_*$ in nine graphs. These finite checks do not test the geometric or expectation hypotheses.
