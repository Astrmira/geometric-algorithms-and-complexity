# 1709　双向割线图的种子数和传播轮数同时达到最优量级

2026-12-26 UTC · 手册第 2 问 · [部分生成](1708_partial_activation_of_overlapping_minimum_subgraphs.md#main) · [旧的轮数界](1704_growing_short_neighborhoods_from_the_smallest_dense_subgraphs.md#main) · [微分系统](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#main) · [平面弱网](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) · [English proof](#english)

<a id="main"></a>

**定理 1。** $n$ 个顶点、最小度至少 $d\ge2$ 的简单双向割线图，由两个已知邻居同时生成新顶点，可以用
$$
           \boxed{S\le C n/d^3,\qquad h\le C(1+\log\log(4d))}
$$
生成全图。无需扩张条件。即使限制在真实点线关联图上，种子数的量级也不能下降。在这一种子数预算下，轮数的量级也不能下降。

**证明。** 有界度数直接全取。其余先向下取整并按 [1701 第 3 节](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#main) 拆成 $N\le2n$ 个顶点、度数在 $[d,2d]$ 内的图，最后投回。以 $U$ 为当前未知点，$x=|U|/N$。当 $x\le d^{-3}$ 时补为种子。否则令
$$
                 a=d x^{1/10},\qquad r=a^{1/20},\qquad
                 D=\lfloor a^{19/20}\rfloor .
$$
这里 $a\ge d^{7/10}$。

若 $U$ 内少于 $a|U|/8$ 条边，做一轮通常更新。下轮仍未知者在更新前有至少 $d-1$ 个未知邻居，故未知比例降至至多 $x^{11/10}/2$。此类更新共 $O(1+\log\log(4d))$ 轮。

其余批次在 $U$ 上用 [1708 引理 1](1708_partial_activation_of_overlapping_minimum_subgraphs.md#main) 甲。对其中选出的每个最小子图，以引理 3 起步。若该图有 $v$ 个顶点，至多 $Cv/D^3$ 个种子就能带回 $vD^{7/10}$ 的体积。由最大度至多 $2d$，可用
$$
              C_0=D^3/C,\qquad F=2d/D^{7/10},\qquad J=r^3 .
$$
检查有效入边的阈值，有
$$
        \frac{FJ}{a}\lesssim d\,a^{-303/200}
                \le d^{-121/2000}.
$$
故 $FJ(1+\log\log(4d))=o(a)$。该引理产生 $A>0$ 个顶点，移出 $U$，种子费用至多
$$
               C\frac{A}{(a/d)D^3 r^3}
                         \le \frac{CA}{d^3}x^{-2/5}.
$$
各批令 $x$ 下降 $A/N$ 的区间互不相交。积分 $\int_0^1 t^{-2/5}\,dt=5/3$，加上补点共计 $O(n/d^3)$。所有这种批次只在各自的 $U$ 内生成，可从零轮并行，最后按序做通常更新。所以总轮数也是所称的界。

**下界。** 对整数 $m\ge8$，取 $1\le x\le m,1\le y\le2m^2$ 的全部整点及直线 $y=sx+b$，$1\le s\le m,1\le b\le m^2$ 均为整数。共 $3m^3$ 个顶点、$m^4$ 条边，剥去度低于 $m/4$ 的点后仍有至少 $m^4/4$ 条边。余图最小度至少 $m/4$，由割线界有 $\Omega(m^3)$ 个顶点。作任意多份互不相交的副本，可以逐份一般平移避免额外关联。每份至少要两个种子。在 $O(n/d^3)$ 的预算下至少一份只有常数个种子，这里 $d=m/4$。真实点线图中每对顶点最多生成一个新顶点，因此已知数为 $v$ 时一轮后至多为 $v+\binom v2\le v^2$。由常数增长到 $\Omega(m^3)$ 至少需 $\log_2\log_2 m-O(1)$ 轮。$\square$

## 1　数值核与坐标读取

**推论 2。** 给上述图配上 1695 的端点二元线性系统 $D$，$B\ge2n$，系数行范数至多 $B$，同端任意两行行列式模至少 $1/B$。右奇异值至多
$$
                        B^{-C(1+\log\log(4d))}
$$
的方向数（含核）至多 $C'n/d^3$。这里需要双向割线条件，1695 仅假定矩形关联上界。

若这些方向张成空间的维数大于 $2S$，有非零向量在全部种子上恒零。按清单每次解两条方程，用行列式下界，误差每轮至多因 $B^{O(1)}$ 放大。于是
$$
             \|w\|_\infty\le B^{O(1+h)}\|Dw\|_\infty.
$$
换到欧氏范数只多 $\sqrt{2n}$ 的因子，取阈值中的 $C$ 足够大即矛盾。$\square$

对每份精确点线实现，若同一顶点的邻居总表示不同的射影对象，这份完全由图决定的种子清单给出所有坐标。取齐次坐标作叉积，每个分量都是种子分量的整系数多项式，次数和对数系数和至多 $(\log(2d))^{O(1)}$，因每层次数加倍、系数和至多平方再乘二。近似情形下用归一叉积及上述间距条件，读取误差按 [1687 第 3 节](1687_anchoring_the_large_table_after_a_short_seed_construction.md#main) 控制。这给出了短清单的紧量级。一般弱网的消元仍须压低早期方程的费用，[1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 对不同方程使用了不同次数。

<a id="english"></a>

## Sharp simultaneous seed and round bounds for two-sided secant graphs

**Theorem 1.** On a simple two-sided secant graph with $n$ vertices and minimum degree at least $d\ge2$, simultaneous activation by two known neighbors generates the entire graph using
$$
               S\le C n/d^3,\qquad h\le C(1+\log\log(4d)).
$$
There is no expansion hypothesis. Even on real point-line incidence graphs the seed order is sharp, as is the round order under this seed budget.

**Proof.** Use all vertices for bounded degree. Otherwise round down and split as in [1701, Section 3](1701_disjoint_dense_subgraphs_and_the_labels_reaching_each_vertex.md#english) to $N\le2n$ copies of degrees between $d$ and $2d$. Activation projects back. For the current unknown set $U$ put $x=|U|/N$. At $x\le d^{-3}$ take the remainder as seeds. Otherwise put
$$
         a=d x^{1/10},\qquad r=a^{1/20},\qquad
         D=\lfloor a^{19/20}\rfloor .
$$
Thus $a\ge d^{7/10}$. If $U$ spans fewer than $a|U|/8$ edges, perform one ordinary update. Every remaining unknown vertex had at least $d-1$ unknown neighbors, so the new fraction is at most $x^{11/10}/2$. There are at most $O(1+\log\log(4d))$ updates of this kind.

For every other batch apply the first version of [1708, Lemma 1](1708_partial_activation_of_overlapping_minimum_subgraphs.md#english). Start each minimum subgraph there using Lemma 3 of the same note. On $v$ vertices at most $Cv/D^3$ seeds return volume at least $vD^{7/10}$. The degree cap $2d$ permits
$$
             C_0=D^3/C,\qquad F=2d/D^{7/10},\qquad J=r^3 .
$$
The effective edge threshold satisfies
$$
                  FJ/a\lesssim d\,a^{-303/200}\le d^{-121/2000}.
$$
Hence $FJ(1+\log\log(4d))=o(a)$. The lemma activates $A>0$ vertices which we remove from $U$, at seed cost at most
$$
                     \frac{CA}{(a/d)D^3 r^3}
                       \le \frac{CA}{d^3}x^{-2/5}.
$$
The intervals on which $x$ drops by $A/N$ are disjoint, so $\int_0^1 t^{-2/5}\,dt=5/3$ bounds the total cost including final seeds by $O(n/d^3)$. These batches use only their own unknown graphs and can run concurrently from time zero. Execute the ordinary updates in order at the end. Monotonicity gives the asserted total depth.

**Lower bounds.** For an integer $m\ge8$ take the integer points $1\le x\le m,1\le y\le 2m^2$ and the lines $y=sx+b$ with integral $1\le s\le m,1\le b\le m^2$. There are $3m^3$ vertices and $m^4$ edges. Peel below $m/4$, leaving at least $m^4/4$ edges and hence $\Omega(m^3)$ vertices by the secant bound. Take arbitrarily many disjoint copies, using generic translations to avoid additional incidences. Each copy requires at least two seeds. With $d=m/4$ and $O(n/d^3)$ seeds some copy starts with only constantly many vertices. In a point-line graph each pair generates at most one new vertex. Thus $v$ known vertices give at most $v+\binom v2\le v^2$ after one round, forcing at least $\log_2\log_2 m-O(1)$ rounds. $\square$

### 1. Numerical kernel and coordinate reads

**Corollary 2.** For a two-coordinate endpoint system $D$ on such a graph, assume $B\ge2n$, coefficient row norms at most $B$ and absolute determinant at least $1/B$ for any two rows at the same endpoint, as in [1695](1695_a_local_numerical_rank_bound_from_two_dimensional_edge_coefficients.md#english). There are at most $C'n/d^3$ right singular directions, including the kernel, at values at most $B^{-C(1+\log\log(4d))}$. Here we use the two-sided secant hypothesis, whereas 1695 assumes only the incidence bound on subrectangles.

If their span had dimension above $2S$, some nonzero vector in it would vanish at every seed. Solving two equations per update by the determinant bound multiplies error by at most $B^{O(1)}$ per round. Thus $\|w\|_\infty\le B^{O(1+h)}\|Dw\|_\infty$. Passing to Euclidean norm costs at most another factor $\sqrt{2n}$. This contradicts the chosen threshold for sufficiently large $C$. $\square$

For any exact incidence realization with distinct projective objects among the neighbors of each vertex, the same graph-dependent seed list reads all coordinates. Taking homogeneous cross products gives integer polynomials in seed components, with degrees and logarithmic coefficient norms at most $(\log(2d))^{O(1)}$. Each level doubles degree and at most squares the norm and multiplies it by two. For approximate reads one can normalize at each step and apply the separation estimates of [1687, Section 3](1687_anchoring_the_large_table_after_a_short_seed_construction.md#english). For the weak-net elimination cost one still needs to distinguish equations by degree as in [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).
