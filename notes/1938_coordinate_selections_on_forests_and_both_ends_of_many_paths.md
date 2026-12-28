# 1938　无根森林的坐标条件，包含任意多条路径的两个端点

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [私表](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) · [有根判据](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) · [小图](1919_one_extra_path_coordinate_per_edge_of_every_fixed_simple_bipartite_graph.md#main) · [有限核验](../experiments/handbook_20261223/grouped_closures_and_coordinate_assignments.py) · [English proof](#english)

<a id="main"></a>

## 1　每个连通分量多两个自由度

沿用 [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#main) 的固定早段。给固定二部森林，$c$ 个连通分量，$e$ 条边，可含孤立顶点，各顶点的侧别给定。每个顶点从自己的两个仿射坐标中任选一些，位置预定。现在没有指定根，也没有额外给定的顶点坐标。所有映射共用一张至多 $m^{1/3-\delta}$ 组的表，每组至多 $b$ 个任意实数，$0<\delta<1/3$。仍允许每份映射单独选组和带参数的整式。

**定理。** 设每个连通子树上的所选坐标数都不超过其边数加二。存在 $C,\sigma>0$，对充分大 $m$ 及
$$
                  B=D^C(H+\log(2m))\le L
$$
能使代入参数后非零的多项式在所选坐标上取得归一化残差至多 $e^{-B}$ 的映射数至多为
$$
                           m^{3c+e-\sigma}.                           \tag{1}
$$
总映射数为 $m^{3c+e+o(1)}$。反之，若有一棵子树超出上限，则存在固定非零有界次整式，使每份映射有 $O(\tau)$ 的残差，不需要表。

例子是给任意固定的 $n$ 顶点树，将每条边换成一条三步路。读所有原顶点的两个坐标，每条路再任选一个内部顶点的第一坐标。共有 $3n-1$ 个数，合格映射总数上界为 $m^{3n-\sigma}$。事实上每条路的未选内部顶点接收两条相邻边，另一个内部顶点接收余下一条。原顶点不用接收边。即使只看一条三步路，也已同时检验两个端点的四个坐标和第五个内部读数。

<a id="extension"></a>

## 2　给每棵树补两条边

单个分量时，由容量婚配，条件恰好等价于每条边可以分给一个端点，每点不超过未选坐标数。确实，任意边集拆成连通分量后，一个有 $r$ 条边的分量容量至少 $2(r+1)-(r+2)=r$。在任一顶点 $u$ 前补一条长二的路 $w,v,u$，以 $w$ 为根，$v$ 不选坐标，两条新边都交给 $v$。原图的每份映射都有 $m^{2+o(1)}$ 种延伸，延伸后仍用原式，因其不依赖新根，非零性不变。由 [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#main) 得 (1)，也适用于原树为孤立顶点。允许加入固定个公共实参数。

对分量数归纳。沿反例列令 $C\to\infty,\sigma\downarrow0$，如 [1936 第 2 节](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#history) 允许在门槛 $R=B$ 与 $M=H+\log(2m)$ 间插入一个合格 $S$，$R/S$ 超过 $D$ 的任意固定幂并趋于无穷。将代入后的式子按末分量的所选坐标展开。若在前面分量处所有系数模均至多 $e^{-S}$ 乘原最大系数模，取含最大系数的那项。归纳假设排除前面分量的完整主幂数量，末分量即使任意延伸也不够。否则固定前面分量的一份映射，在每组附加其实际读数，以 $R-S$ 为末分量的门槛。若总数仍有完整主幂，可选择这一份映射使末分量也有完整主幂的成功数，违反单分量结论。

超限时，用 [1937 第 4 节](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#defect) 的无根情形，直接在违例子树上消去参数即可。$\square$

这里计的是森林映射，允许不同顶点映到同一标号。若在三步路组成的环中要求端点闭合，删掉一条路后再固定其内部参数，可能同时引入两个端点的私有信息。上面的定理没有推出这种逐次换式的环结论。

---

<a id="english"></a>

# Coordinate selections on unrooted forests, including both endpoints of many paths

Work in the fixed early graph of [1936](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#english). Fix a bipartite forest with $c$ components, $e$ edges and prescribed sides, allowing isolated vertices. Select a fixed subset of the two affine coordinates at each vertex. No root or extra vertex coordinates are supplied. All maps share one table of at most $m^{1/3-\delta}$ groups of up to $b$ arbitrary reals, $0<\delta<1/3$. Choose a group and an integer polynomial with parameters afresh for each map.

**Theorem.** Suppose the number of selected coordinates on every connected subtree is at most its number of edges plus two. There exist $C,\sigma>0$ such that for sufficiently large $m$ and $B=D^C(H+\log(2m))\le L$, at most $m^{3c+e-\sigma}$ maps admit a polynomial nonzero after specialization with normalized residual at most $e^{-B}$ on the selected coordinates. The total number is $m^{3c+e+o(1)}$. Conversely, if a subtree exceeds the bound, one fixed nonzero integer polynomial of bounded degree has residual $O(\tau)$ for every map, requiring no table.

For example replace every edge of a fixed tree on $n$ vertices by a three-step path. Read both coordinates of all original vertices and the first coordinate of either internal vertex on each path. There are $3n-1$ readings and at most $m^{3n-\sigma}$ hits. On each path the unselected internal vertex can receive both adjacent edges and the other internal vertex receives the remaining edge. The original vertices receive none. Even one path tests both endpoints' four coordinates jointly with a fifth internal reading.

**Proof.** For a single component the condition is equivalent by the marriage theorem to assigning every edge to one endpoint with capacity given by the number of unselected coordinates. Indeed each component with $r$ edges of any edge set has capacity at least $2(r+1)-(r+2)=r$. Prepend a path $w,v,u$ of length two at any vertex $u$, root at $w$, select nothing at $v$ and assign both new edges to $v$. Each map has $m^{2+o(1)}$ extensions. Its polynomial stays nonzero since it ignores the new root. Apply [1937](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#english), also when the original tree is an isolated vertex. A bounded number of extra common reals is harmless.

Induct on the number of components. Along counterexamples take $C\to\infty,\sigma\downarrow0$. As in [1936, Section 2](1936_joint_short_relations_on_free_coordinates_along_a_tree.md#history) insert an admissible threshold $S$ between $R=B$ and $M=H+\log(2m)$ with $R/S$ tending to infinity faster than every fixed power of $D$. Expand the specialized polynomial in the selected coordinates of the last component. If all coefficients evaluated at the preceding components have magnitude at most $e^{-S}$ times the original maximum coefficient, take the coefficient polynomial containing a maximum coefficient. Induction excludes a full exponent even allowing arbitrary last extensions. Otherwise fix a map of the preceding components and append its actual readings to each group, using threshold $R-S$ for the last component. If full exponent persists one can choose that map to give a full exponent of successful last components, contradicting the single-component result.

When the bound fails, eliminate on a violating subtree as in the unrooted case of [1937, Section 4](1937_a_matching_criterion_for_coordinate_choices_on_rooted_trees.md#defect). $\square$

Repeated labels are allowed. Closing a cycle of three-step paths presents a further issue. After removing one path, fixing the other internal readings can supply private information about both endpoints. The theorem does not give this cyclic version with a fresh polynomial at each map.
