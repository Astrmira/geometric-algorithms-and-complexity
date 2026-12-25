# 1477　从排列的耦合到树分割的紧阶，一条条件性归约

2026-12-25 UTC · 手册第 2 问 · [双终点的坐标最小值](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main) · [单端熵](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main) · [树和弱网](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个只涉及排列的充分条件

取排列 $\sigma$ 的表 $z_i=(i,\sigma(i))$，$1\le i\le n$。用一个非负矩阵 $P$ 给终点配对，每行每列之和都是一。每个格点 $u$ 获得的质量是所有满足 $z_i\wedge z_j=u$ 的 $P_{ij}$ 之和，$\wedge$ 表示逐坐标取小。记该测度为 $\lambda_P$，总质量 $n$。

**假设 A。** 存在绝对常数 $c>0$，使对每个排列和每个 $1\le h\le n$，能选一个 $P$，同时对所有格点 $p$ 保证
$$
       |\{i:z_i\ge p,\ \lambda_P([p,z_i]_\Box)< c h/\log(4n/h)\}|<h.     \tag{1}
$$
$P$ 可依赖 $h$，不要求是排列矩阵。这里和下文对数为二进。这一假设尚待证明。

**命题 1。** 假设 A 与[一般概率的耦合问题](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main)等价，允许绝对常数的变化。

一般结论应用于均匀概率并取 $\delta=h/n$，把联合分布乘 $n$ 即得 (1)。反过来，取任意有限概率，按正有理权逼近，分成等重副本，再在两轴各自破同。对任意原点 $p$，取两个序中分别首个不低于其相应坐标的位置作为新起点。若某一轴无此位置，则没有要处理的终点。每个副本收到的新格点矩形质量至多为对应原矩形在合并副本后收到的质量。取 $h=\lfloor n\delta/2\rfloor$ 且 $n\delta\ge4$，则 $h/n\ge\delta/4$。因而合并后的坏质量不到或等于 $\delta/2$，门槛只改常数。取联合分布的收敛子列。对每个固定 $p$，严格低于门槛的终点在列的尾部也严格低于门槛，故极限的坏质量至多 $\delta/2<\delta$。

## 2　把耦合放进一个层差

**条件定理 2。** 假设 A 蕴含任意两份平面概率的矩形选择界
$$
                            D\gtrsim\frac{\alpha^2}{1+H(\mu_x)} .    \tag{2}
$$

沿用[原分层证明](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#main)的所有符号。只改第 3、4 节中保留在同一 $F_k$ 档内的点对的估计。固定 $r=j-k$，档宽为 $u=D/K_k$。在一个格的同一档，设起点、终点质量为 $a,b$，边权为 $e$。终点必须包括该格该档的整张限制表。若 $e\le a\sqrt D\,2^{-j}$ 就舍去，合计损失 $O(\sqrt D)$。否则由 $b\le \min(1,\lambda_0 2^{4L_k})$ 得 $\log(4ab/e)=O(L_k+j)$。

两端及边权分别除以 $a,b,ab$。根据假设 A 的等价形式，有一个耦合的归一化期望覆盖权至少为 $c(e/(ab))^2/(L_k+j)$。另一方面，[任意探测点的增量界](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#main)将未归一化期望覆盖权限制为 $u+2\sum_z\nu_z d_k(z)/b$，其中求和限于本格本档。因此
$$
                 e^2\le C a(L_k+j)
                       \big(bD/K_k+2\sum_z \nu_z d_k(z)\big).        \tag{3}
$$
每个起点在本层只出现一次。对固定 $r$ 用一次柯西不等式把 (3) 对格、档及 $k$ 相加，因为 $\sum_k 1/K_k=O(1)$ 且 $\sum_k d_k(z)\le D$，合计为
$$
                         O\left(\sqrt{D\sum_k m_{k+r}(L_k+k+r)}\right).
$$
跨档边的原估计也是这一量级。再以 $\sum_j L_jm_j\le4(1+H(\mu_x))$ 按 $r$ 相加，得 (2)。

## 3　条件结论的边界

由[前缀及参数树证明](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#main)，可令其中的 $g$ 恒为一。到达时间熵为 $H_t$、总权为 $U$ 的前缀问题在门槛 $w$ 所需标记为 $O((U/w)(1+H_t))$。任意 $s$ 个序号的树分割在门槛 $q$ 所需标记为 $O((U/q)\log(2s))$，与[位逆序下界](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md)在最坏情况下同阶。平面一般凸集弱网则有
$$
                     O\left(R^{3/2}\log R\sqrt{\log\log R}\right).
$$
这些改进均以 (1) 为条件。即使得到 (1)，手册第 2 问的幂次差距也仍在。

<a id="english"></a>

# From permutation couplings to the sharp order of tree marks

**Abstract.** We give a conditional reduction. An estimate about doubly stochastic matrices on permutations suffices for the one-sided entropy inequality for rectangle selection, the sharp order of marking a parameter tree, and a further logarithmic improvement for planar weak nets. The permutation estimate is a hypothesis.

## 1. Permutations suffice

Write $z_i=(i,\sigma(i))$ for the graph of a permutation of $[n]$. For a doubly stochastic matrix $P$ put mass $P_{ij}$ at $z_i\wedge z_j$, the coordinatewise minimum. The resulting measure $\lambda_P$ has mass $n$. All logarithms are binary.

**Hypothesis A.** There exists $c>0$ such that for every permutation and $1\le h\le n$ there is a doubly stochastic matrix $P$ satisfying, simultaneously at every grid point $p$,
$$
        |\{i:z_i\ge p,\ \lambda_P([p,z_i]_\Box)<c h/\log(4n/h)\}|<h .    \tag{1}
$$
The matrix may depend on $h$.

**Proposition 1.** Hypothesis A is equivalent up to absolute constants to the [coupling statement for arbitrary finite probabilities](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english).

*Proof.* Take the uniform law and $\delta=h/n$, and multiply the coupling by $n$ to get (1). Conversely, approximate the positive target probabilities by positive rationals and realize them by $n$ equal copies with $n$ tending to infinity. Break ties independently on the axes. For each original $p$ take the first rank on each axis whose coordinate is at least the corresponding coordinate of $p$. If either rank is absent there is no eligible target. Otherwise a minimum lying in a refined box maps into the corresponding original box, since both collapse maps are nondecreasing. A bad original site has only bad copies at the same normalized threshold.

Use $h=\lfloor n\delta/2\rfloor$ with $n\delta\ge4$. Then $\delta/4\le h/n\le\delta/2$, so (1) suffices with an absolute change of constant. Collapse the couplings after dividing by $n$, then pass to a convergent subsequence on the fixed finite label set. The limiting marginals are the required probabilities. For every fixed $p$, every strictly bad site remains strictly bad eventually along the subsequence. The limiting bad mass is at most $\delta/2<\delta$. $\square$

## 2. Charging one layer difference

**Conditional Theorem 2.** Hypothesis A implies that weighted pairs of total $\alpha$ between finite planar probabilities $\mu,\nu$, bounded by the products of the endpoint probabilities, have maximum closed rectangle depth
$$
                             D\gtrsim\alpha^2/(1+H(\mu_x)).           \tag{2}
$$
Here $H(\mu_x)$ is the Shannon entropy of the first coordinate of the source.

*Proof.* Keep the notation, orientation, partitions, clipped sources and exceptional terms of [the one-sided argument](1471_a_one_sided_entropy_bound_for_rectangle_selection_with_a_triply_logarithmic_loss.md#english). Only the estimate for pairs within the same band of $F_k$ in Sections 3 and 4 changes. In particular $j=k+r$, $L_k=2^k$, $K_k=\min(J,2^{\lfloor k/4\rfloor})$, $J=\lceil\log\log(8/\alpha)\rceil$ and $\sqrt D\le\lambda_0<2\sqrt D$.

Fix $r$. Within a current cell and one band of width $D/K_k$ let the source and target masses be $a,b$ and the edge weight $e$. Include the entire target restriction to that cell and band, with its original weights. Omit pieces with $e\le a\sqrt D\,2^{-j}$. This costs $O(\sqrt D)$ in all differences, since for each $j$ there are at most $j$ choices of $k$, and at each pair of levels the source lists are disjoint. Otherwise $b\le\lambda_0 2^{4L_k}$ implies $\log(4ab/e)=O(L_k+j)$.

Normalize sources, targets and edges by $a,b,ab$, respectively. By Proposition 1 and [the transport characterization](1476_rectangle_selection_tested_at_the_coordinate_minimum_of_two_coupled_targets.md#english), some coupling achieves normalized expected depth at least $c(e/(ab))^2/(L_k+j)$. In original weight the expected depth under any coupling is at most
$$
                        D/K_k+2\sum_z\nu_z d_k(z)/b
$$
by the two-probe inequality in the same characterization, summing within the cell and band. Therefore
$$
                     e^2\le C a(L_k+j)
                               \left(bD/K_k+2\sum_z\nu_z d_k(z)\right).
$$
Each source is counted only once in this layer. Apply Cauchy–Schwarz over the cells, bands and $k$ for this difference. Since $\sum_k 1/K_k=O(1)$ and $\sum_k d_k(z)\le D$ for each fixed target, the total is
$$
                  O\left(\sqrt{D\sum_k m_{k+r}(L_k+k+r)}\right).
$$
This is also the bound for the pairs crossing bands. The sum under the radical apart from $D$ is $O((r+1)2^{-r}(1+H(\mu_x)))$ by the original mass accounting. Summing over $r$ proves (2). $\square$

## 3. Consequences if the hypothesis holds

In the [prefix, tree and planar calculation](1472_a_fourth_iterated_logarithm_in_the_planar_weak_net_bound.md#english), take $g$ identically one. Indeed (2) in the prefix minimax argument gives $O((U/w)(1+H_t))$ marks for weight $U$, threshold $w$ and time entropy $H_t$. Summing the time entropies along the parameter paths gives
$$
                             O((U/q)\log(2s))
$$
marks on a tree of $s$ labels at threshold $q$. The [bit-reversal lower bound](1424_bit_reversal_forces_logarithmic_cost_even_for_increasing_selections.md#english) matches this worst-case dependence on $s$. In the planar calculation the factor under the square root is then $\log(2T)$ with $T=\lceil\log(2R)\rceil$, giving
$$
                        O(R^{3/2}\log R\sqrt{\log\log R})
$$
for general convex sets. All these improvements require Hypothesis A. Even this last bound would leave a gap in the leading powers of [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
