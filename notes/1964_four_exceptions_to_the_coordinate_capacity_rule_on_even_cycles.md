# 1964　偶环上混选点和行的坐标，除容量条件外恰有四种例外

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [树上分配](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) · [闭路](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) · [有理坐标](1963_attaching_long_paths_repeatedly_at_old_internal_vertices.md#criterion) · [有限核验](../experiments/handbook_20261223/fixed_end_paths_and_cycle_selections.py) · [English proof](#english)

<a id="main"></a>

## 1　哪些坐标能联合检验

假设一般平面弱网主幂为 $3/2$，取 [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的固定早图。取长 $l=2n\ge8$ 的闭游走，按位置记为点 $p_i=(x_i,y_i)$ 和连接 $p_i,p_{i+1}$ 的行 $L_i=(s_i,b_i)$，下标模 $n$。每个位置预选零个、一个或两个坐标。顶点指抽象偶环的位置，映入早图时仍可重复。令容量为各位置未选坐标数。

**定理。** 这列读数满足 [1959 式 (1)](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#main) 的逐路短方程检验，当且仅当同时符合以下两条。

1. 环上每条边都能分给其一个端点，每顶点所得边数不超过容量。这里一条边是一面旗，环上有 $2n$ 条边。
2. 排除以下四种整环选法。每个点都只取同一种坐标，每条行也都只取同一种坐标。即全部取 $(x_i,s_i)$、全部取 $(x_i,b_i)$、全部取 $(y_i,s_i)$、全部取 $(y_i,b_i)$。

若不满足，则有一个固定非零整式，在至少 $m^{l-o(1)}$ 条闭游走上归一化残差至多 $m^{O_l(1)}\tau$。例如只取 $x,s$ 时，精确关联自动给 $\sum_i s_i(x_{i+1}-x_i)=0$。若仍每处取一个，把一个点的 $x_i$ 改为 $y_i$ 就可以联合检验。因而不能只按所选数目判断。

<a id="matrix"></a>

## 2　给未选坐标留列

**证明。** 在相邻横坐标不同的开集，以全部点坐标为自由变量，行由相邻两点决定。此参数化以及 [1959 第 3 节](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#coordinates) 的重建在共同稠密开集上有理互逆。因此可直接在这个坐标图中用 [1963 第 4 节](1963_attaching_long_paths_repeatedly_at_old_internal_vertices.md#criterion)。图本身由一条 $l-7$ 步路再接七步得到，总映射数有完整主幂。

每面旗的精确方程为 $y_p-s_L x_p-b_L=0$。取 $2n$ 行、$4n$ 列的雅可比 $J$。在点端两列为 $(-s_L,1)$，行端两列为 $(-x_p,-1)$。取全体行端的列得到分块行列式，各块为相邻横距差一个符号，故行秩 $2n$。其核正是自由点坐标诱导的切空间。

所选坐标的导数满行秩，当且仅当核到所选分量的投影为满射，等价于 $J$ 的未选列张成全部 $2n$ 维列空间。确实，任给所选分量的变化，未选部分必须能抵消它在 $J$ 下的像，而 $J$ 本来满行秩。若有非零满阶子式，展开的一个非零项便把每面旗分给提供该列的端点，容量条件必要。

<a id="loads"></a>

## 3　何时分配只有一种

给一种可行分配，按每个端点实收的边数取该数目的未选列。若有顶点实收数不为一，所有顶点的实收数就唯一决定分配。因为两种分配的差边必须沿有向环，简单偶环唯一的环用到全部边，反转全部边而保持实收数要求各处均为一。

沿各顶点列组作拉普拉斯展开，唯一分配给出局部子式的乘积。实收一条时是常数、斜率或横坐标，差符号。实收两条时是相邻两斜率或两横坐标之差，差符号。它们在一般位置均非零。因此这种分配足够。若所有位置都有容量且某处容量为二，从各收一条的定向出发，将一条邻边改给容量为二的顶点即可。若有零容量，任一可行分配已经合用。

<a id="cycle"></a>

## 4　每处恰有一列

只剩每处容量为一。令 $A$ 为未选 $x_i$ 的点下标集，$B$ 为未选 $s_i$ 的行下标集。未选列组成方阵，两个整环定向的乘积项符号相反，因为它们相差一个偶长度的列轮换，且每个点端列和行端列本身的符号在两个位置一致。故行列式为零当且仅当
$$
           \prod_{i\in A}s_i\prod_{i\in B}x_{i+1}
                =\prod_{i\in A}s_{i-1}\prod_{i\in B}x_i .           \tag{1}
$$

考察 (1) 何时是恒等式。先任取一般位置的斜率，使每个 $s_i$ 及 $s_i-s_{i-1}$ 都非零。横坐标只受
$$
                      \sum_i(s_i-s_{i-1})x_i=0
$$
约束，因为任取 $y_1$ 就可按各段斜率逐点还原，最后回到 $y_1$。在该超平面上，$x_i$ 是两两不成比例的非零线性式。否则仅含一项或两项的关系会是这条有 $n\ge4$ 个非零项的方程的倍数。因而 (1) 两边的 $x$ 因子必须逐个相同。也可依次令某个 $x_i=0$ 且其他全部非零来检查。故 $B$ 只能为空或全体。约去横坐标因子后，斜率在开集里可以任取，故 $A$ 也只能为空或全体。反之四个组合都给恒等式。由第 2 节的判据，结论得证。$\square$

---

<a id="english"></a>

# Mixed point and row coordinates on an even cycle, with exactly four exceptions to the capacity rule

Assume exponent $3/2$ on the fixed early graph of [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english). On a closed walk of length $l=2n\ge8$, let $p_i=(x_i,y_i)$ be the points and $L_i=(s_i,b_i)$ the row from $p_i$ to $p_{i+1}$, with cyclic indices. Prescribe zero, one or two coordinates at each position. Capacities count unselected coordinates. Positions are vertices of the abstract cycle even when actual labels repeat.

**Theorem.** The selected tuple satisfies the per-walk short equation test of 1959 exactly under the following two conditions.

1. Assign each of the $2n$ flags to one endpoint without exceeding any vertex capacity.
2. Exclude the four uniform selections taking precisely one coordinate per position, the same choice on all points and the same choice on all rows. These are the tuples of all $(x_i,s_i)$, all $(x_i,b_i)$, all $(y_i,s_i)$ or all $(y_i,b_i)$.

Otherwise one fixed nonzero integer polynomial has normalized residual at most $m^{O_l(1)}\tau$ on at least $m^{l-o(1)}$ closed walks. For example all abscissae and slopes satisfy $\sum_i s_i(x_{i+1}-x_i)=0$ under exact incidence. Switching a single abscissa to the ordinate restores the joint test.

**Proof.** On the open set with consecutive abscissae distinct, use all point coordinates as free inputs and join consecutive points. This chart and the rational reconstruction in [1959](1959_all_point_coordinates_on_closed_walks_from_eight_steps.md#english) are mutually inverse on a common dense open set via their selected coordinates. Apply the criterion in [1963](1963_attaching_long_paths_repeatedly_at_old_internal_vertices.md#english), since the full count holds and the cycle is a path closed by seven steps.

The $2n$ by $4n$ Jacobian $J$ of $y_p-s_L x_p-b_L=0$ has point columns $(-s_L,1)$ and row columns $(-x_p,-1)$ on a flag. All row-end columns give a block determinant of consecutive abscissa differences up to signs. Thus $J$ has full row rank and its kernel is the tangent space from free point coordinates. Projection of this kernel to the selected coordinates is onto precisely when the unselected columns span the full column space, since they must cancel every image of a selected-coordinate variation. A nonzero term in a full minor assigns each flag to the endpoint supplying its column. This proves necessity of capacity.

For a feasible assignment select as many available columns per vertex as its load. Unless every load is one, these loads determine the assignment uniquely. The edges changing between two assignments must form directed cycles, and reversing the whole cycle preserves the loads only if all are one. Laplace expansion by vertex groups now leaves a product of local minors. Singletons are constants, slopes or abscissae up to sign, and pairs give differences of consecutive slopes or abscissae up to sign. All are generically nonzero. If all capacities are positive and one is two, change one incident edge of a cyclic orientation to give this vertex two. With a zero capacity any feasible assignment already works.

It remains to consider unit capacities everywhere. Let $A$ be the set of point indices with $x_i$ unselected, and $B$ the set of row indices with $s_i$ unselected. The two determinant terms have opposite permutation signs by an even-length cyclic shift, and each column has consistent entry signs in the two positions. Singularity is thus equivalent to
$$
           \prod_{i\in A}s_i\prod_{i\in B}x_{i+1}
                 =\prod_{i\in A}s_{i-1}\prod_{i\in B}x_i .
$$
Fix generic slopes with all $s_i$ and $s_i-s_{i-1}$ nonzero. The sole abscissa constraint is $\sum_i(s_i-s_{i-1})x_i=0$, since any initial ordinate can be propagated around the polygon. On this hyperplane the $x_i$ are pairwise nonproportional nonzero linear forms. Otherwise a relation on at most two coordinates would be a multiple of the full-support equation with $n\ge4$. For the displayed identity the abscissa factors must therefore coincide, forcing $B$ empty or full. Canceling them leaves the slopes free on an open set, forcing $A$ empty or full as well. All four choices do give identities, as required. $\square$
