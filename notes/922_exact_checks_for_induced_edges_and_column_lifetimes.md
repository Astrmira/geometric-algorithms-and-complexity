# 922　诱导边、阈值分支数和各列生存长度的有限核验

2026-12-19 · [English checks](#english) · [邻居权](912_induced_edges_with_weighted_maximum_degree_as_the_only_loss.md#main) · [行数](919_the_red_feedback_budget_equals_a_sum_of_unweighted_cycle_ranks_up_to_constants.md#main) · [分支数](920_component_lifetimes_and_the_exact_red_feedback_cost.md#main) · [程序](../experiments/verify_weighted_neighbors_and_red_lifetimes.py)

<a id="check"></a>

运行 `python -B -X utf8 experiments/verify_weighted_neighbors_and_red_lifetimes.py`。

## 1　每个右点只看入选的左邻居

在四个点上令六对之间的重数分别取 $0,1,3$，遍历所有入选子集和所有左右着色。核对 912 的定向计数、条件平均、至少七分之一的着色达到门槛，以及在第一种概率参数下用左邻居最大重数替换随机分母的比较。另在 $p=1/4,3/4$ 用有理数直接核对 $Q$ 的展开式及 $Z=Z_1/2+5Z_2$ 的确定性界。

| 项目 | 次数 |
|---|---:|
| 入选状态与左右着色 | 186,624 |
| 最大邻居权不等式 | 23,328 |
| 第一误差非零 | 1,820 |
| 第二误差非零 | 8,704 |

## 2　按同一高度逐列比较

遍历三行四列的全部 4,096 种方格子集，逐格生成连续列和红接触，直接数极大行的第一格。再用种子 920 生成 540 张左右容量受限的多重图，其中 304 张有平行边。在后一组用列高之和减去接触总高作为行数，不要求对应三维实例。

* 穷举删边集合，用无向关联矩阵的二元列消元判断余图是否为森林。
* 逐层用连通搜索数分支和环秩。
* 用全点对最宽路计算每点首次能到更早点的门槛。
* 用降序合并独立计算各列的消失高度。

425 份图的最优反馈预算为正。两种等高次序共做 9,272 组逐列比较，核对 919、920 的等式及二进尺度和。有限试验不代替尾界或实际几何的证明。

<a id="english"></a>

## English checks

Run `python -B -X utf8 experiments/verify_weighted_neighbors_and_red_lifetimes.py`. For four vertices with each pair multiplicity in $\{0,1,3\}$, the program enumerates all selected sets and colorings. It checks the oriented sum, its conditional average, the fraction reaching the threshold and the denominator comparison for $p=1/4$. It also verifies the deterministic inequality of 912 at $p=1/4,3/4$. There were 186,624 coloring checks and 23,328 weighted inequalities, with the two error terms positive in 1,820 and 8,704 cases respectively.

The graph tests include all 4,096 subsets of a three-by-four grid and 540 additional multigraphs with side capacities, of which 304 have parallel edges. For the latter use the vertex-height sum minus the edge-height sum as row count without assuming geometric realizability. The tests compare exhaustive feedback deletion via incidence column independence, component search at every level, all-pairs widest paths and decreasing-height merging. There were 425 positive feedback budgets and 9,272 comparisons with two tie orders. The tests cover the identities of 919–920 and the dyadic sum without claiming any asymptotic bound from these instances.
