# 1900　从任意超过平方个已知标号出发，三轮到达完整主幂

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [逐轮减半](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#expand) · [六步估计](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) · [对数精度](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) · [有限核验](../experiments/handbook_20261223/angular_blocks_and_six_step_walks.py) · [English proof](#english)

<a id="main"></a>

## 1　一张对所有起点集通用的子图

简单二部图有两侧各至多 $m^{3+o(1)}$ 个标号，旗数 $m^{4+o(1)}$，最大度至多 $m^{1+o(1)}$。假定从一侧出发的六步闭游走总数至多 $m^{6+o(1)}$。这个假设由 [1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#main) 的间距和共度条件给出，其中 $g,D=m^{o(1)}$ 即可。

**定理。** 存在一张诱导子图，仍有 $m^{4+o(1)}$ 面旗，两侧每个度为 $m^{1+o(1)}$，并有以下性质。固定 $0<\epsilon<1$。在任意一侧取至少 $m^{2+\epsilon}$ 个标号。每轮将至少有 $k$ 个已知邻居的标号加入，$1\le k\le m^{\epsilon/2}$。则三轮后在对侧已知 $m^{3+o(1)}$ 个标号。再一轮，两侧已知标号间的旗数为 $m^{4+o(1)}$。子图的选取与 $\epsilon,k$ 和起点集无关。

[1337](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#expand) 只用遗传关联界，将与三次幂的指数差逐轮减半。这里的轮数与目标亏损无关。这一点使 [1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#main) 能用固定的消元次数代价。

<a id="paths"></a>

## 2　按起点剥去三步路过于集中的标号

写 $A$ 为未归一的零一关联矩阵。对起点 $v$，记 $w_v(u)$ 为到 $u$ 的三步路数，允许回退。对一侧全部 $v$ 有
$$
 \sum_{v,u} w_v(u)^2=\|A A^* A\|_{\rm HS}^2
           =\operatorname{tr}((AA^*)^3)=\operatorname{tr}((A^*A)^3).
$$
所以两侧的六步闭游走数相同。取 $K=m^{o(1)}$ 充分大，使两侧规模和最大度上界分别为 $Km^3,Km$，旗数至少 $m^4/K$，上式至多 $Km^6$，并令 $K\ge10$。

从两侧删掉满足 $\sum_u w_v(u)^2>K^5m^3$ 的 $v$。每侧至多删 $m^3/K^4$ 个，合计损失旗至多 $2m^4/K^3$。随后反复去掉度低于 $m/(8K^2)$ 的顶点，至多再损失 $m^4/(4K)$ 面旗。保留所剩顶点的诱导子图。它的三步路数只能减少，故在两侧同时有
$$
                   \max_v \sum_u w_v(u)^2\le K^5 m^3.              \tag{1}
$$

固定所选起点集 $S$。从中出发的三步路数至少 $|S|(m/(8K^2))^3$。只数第 $j$ 步到达在第 $j$ 轮结束时已知的标号的路，$j=1,2,3$。若第一次失败在第 $j$ 步，进入失败点的边总共至多有 $Km^3 k$ 种，因为每个失败点此前的已知邻居少于 $k$ 个。这条边之前和之后的两步合计至多有 $(Km)^2$ 种。故失败总数至多
$$
             3K^3 m^5 k=o\bigl(|S|(m/(8K^2))^3\bigr).
$$
有一个起点送出至少 $m^{3-o(1)}$ 条成功路。由 (1) 和 Cauchy，它们的不同终点至少有 $m^{3-o(1)}$ 个。第四轮前从这些终点发出的旗为 $m^{4+o(1)}$ 面，终止于第四轮后仍未知标号的至多 $Km^3k$ 面。定理得证。$\square$

## 3　一对给定标号之间的多重性

还有一个可以单独使用的结论。在所选子图中，对任意起点 $v$ 及任意 $U\ge1$，终点有超过 $U$ 条三步路的那些路总数至多 $K^5m^3/U$。特别地，可统一取 $U=m^{o(1)}$ 使丢掉的路所占比例趋零，因为每个起点有至少 $(m/(8K^2))^3$ 条路。例如取 $U=K^{12}\log(2m)$ 即可。

在 [1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#main) 的早段上取 $k=2$。同行两点决定直线，同点两线决定点，每次的分母模大于 $1/m$。四轮后每个输出至多用十六个起始标号，且从输入误差 $v=m^{-\omega(1)}$ 得到的误差至多 $m^{O(1)}(v+\tau)$。这只是传播，不要求输出已同时精确满足其余旗。

---

<a id="english"></a>

# 1900. Three rounds from any superquadratic set of known labels reach the full exponent

[Halving the deficit](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#english) · [Six-step bound](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) · [Precision](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english) · [中文](#main)

## 1. A subgraph working for every starting set

A simple bipartite graph has at most $m^{3+o(1)}$ labels on each side, $m^{4+o(1)}$ flags and maximum degree at most $m^{1+o(1)}$. Assume at most $m^{6+o(1)}$ closed walks of length six starting on one side. The spacing and codegree conditions of [Note 1899](1899_a_sixth_singular_moment_bound_for_strip_incidences_with_spaced_stars.md#english) suffice with $g,D=m^{o(1)}$.

**Theorem.** Some induced subgraph still has $m^{4+o(1)}$ flags, degrees $m^{1+o(1)}$ at every vertex and the following property. Fix $0<\epsilon<1$. Start with at least $m^{2+\epsilon}$ labels on either side. Each round add all labels having at least $k$ known neighbors, $1\le k\le m^{\epsilon/2}$. After three rounds $m^{3+o(1)}$ labels on the opposite side are known. One further round gives $m^{4+o(1)}$ flags between known endpoints. The subgraph is independent of $\epsilon,k$ and the starting set.

[Note 1337](1337_a_single_asymmetric_cut_reads_almost_the_full_exponent_from_a_few_complete_stars.md#english) uses the hereditary incidence bound to halve the exponent deficit from three at each step. Here the round count is independent of the desired deficit. This allows a fixed elimination cost exponent in [Note 1901](1901_polynomial_precision_for_fixed_degree_and_polynomially_bounded_coefficients.md#english).

## 2. Trimming starting vertices with concentrated three-step walks

Let $A$ be the unnormalized zero-one incidence matrix. For a starting vertex $v$ write $w_v(u)$ for the number of walks of length three to $u$, including backtracking. Summing over $v$ on one side gives
$$
 \sum_{v,u} w_v(u)^2=\|A A^* A\|_{\rm HS}^2
           =\operatorname{tr}((AA^*)^3)=\operatorname{tr}((A^*A)^3).
$$
Thus both starting sides give the same six-step closed walk count. Take $K=m^{o(1)}$ large enough that side sizes and maximum degree are bounded by $Km^3,Km$, there are at least $m^4/K$ flags and the display is bounded by $Km^6$, with $K\ge10$.

Remove vertices satisfying $\sum_u w_v(u)^2>K^5m^3$ on both sides. This removes at most $m^3/K^4$ vertices per side and costs at most $2m^4/K^3$ flags. Then peel vertices below degree $m/(8K^2)$, costing at most $m^4/(4K)$ more flags. Keep the induced subgraph on the remaining vertices. Walk counts can only decrease, so now on both sides
$$
                   \max_v \sum_u w_v(u)^2\le K^5 m^3.              \tag{1}
$$

Fix the starting set $S$. At least $|S|(m/(8K^2))^3$ three-step walks start there. Require the vertex reached at each step $j=1,2,3$ to be known by the end of round $j$. At first failure in step $j$ there are at most $Km^3 k$ choices for the failing edge, since each failed vertex had fewer than $k$ previously known neighbors. The two steps before and after this edge combined have at most $(Km)^2$ choices. The total loss is at most
$$
             3K^3 m^5 k=o\bigl(|S|(m/(8K^2))^3\bigr).
$$
Some start sends out at least $m^{3-o(1)}$ successful walks. By (1) and Cauchy these reach at least $m^{3-o(1)}$ distinct endpoints. The endpoints send out $m^{4+o(1)}$ flags before the fourth round, with at most $Km^3k$ ending at vertices still unknown afterwards. $\square$

## 3. Multiplicity between individual endpoints

In this subgraph for every start $v$ and $U\ge1$ the number of three-step walks to endpoints of multiplicity greater than $U$ is at most $K^5m^3/U$. In particular some common $U=m^{o(1)}$ makes the fraction removed tend to zero, since every start sends out at least $(m/(8K^2))^3$ walks. For example take $U=K^{12}\log(2m)$.

On the early table of [Note 1895](1895_few_common_real_parameters_cannot_recover_superquadratically_many_early_labels.md#english) take $k=2$. Use joins and intersections with denominator moduli greater than $1/m$. After four rounds each output uses at most sixteen starting labels. Input error $v=m^{-\omega(1)}$ gives output error at most $m^{O(1)}(v+\tau)$. Propagation alone does not force simultaneous exactness on the remaining flags.
