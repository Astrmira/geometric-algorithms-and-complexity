# 1246　只对大子集要求一只大单形，且可逐子集选择投影

2026-12-24 UTC · 手册第 2 问 · [体积下降](1245_weak_nets_with_two_unrestricted_coordinates_and_a_single_projected_volume_ratio.md#volume) · [真子空间](1244_deleting_the_heaviest_flat_and_passing_a_finite_menu_to_degenerate_projections.md#flat) · [English proof](#english)

<a id="main"></a>

## 1　把全部正体积换成一个门槛

令 $a=d-2\ge1$，取常数 $0<\sigma<1$，$0<\mu\le1$，$R\to\infty$。只看至少有
$$
                       m=n/R^{a+\sigma}                              \tag{1}
$$
个标号的子集。以下体积用单形体积乘 $a!$，投影空间中即行列式的绝对值。

**定理 1。** 给定秩 $a$ 的投影，设其全部 $a$ 维单形体积至多 $V>0$。对每个上述子集，若下列任一条成立即可。

* 至少 $\mu$ 比例的投影在一张超平面内。
* 其中有一个投影单形体积至少为 $V/D$。

设 $D\ge1$，$\log(2D)=o(\log^2 R)$。则对所有凸集有弱 $1/R$ 网，大小至多
$$
                   R^{a+1}\exp(C_{a,\sigma,\mu}\sqrt{\log(2RD)}).     \tag{2}
$$
这只要求在 $R$ 充分大时成立，充分大的起点可依赖所给 $D$ 的增长界。

**证明。** 在 [1245 第 2、3 节](1245_weak_nets_with_two_unrestricted_coordinates_and_a_single_projected_volume_ratio.md#recursion) 中以 $D$ 代替 $\Delta$，并把 $B$ 取到
$$
                        1+\log_h L<a+\sigma/3 .
$$
可做到，因为 $L=C_a B^{1-1/a}$、$h=B/(4L)$。此时 $r_*=R^{1+o(1)}$。任何付费节点都满足 $j\le\log_h r_*$，故
$$
                 k_j\ge n/r_*^{1+\log_h L}\ \ge m.                   \tag{3}
$$
把每节点的真子空间网门槛换成 $\mu k_j$，只改常数。每次限制前，若第一条成立便已命中。否则有体积下限。路径中至多 $J$ 次体积下降，因为若已达 $J$ 次，最大体积小于 $V/D$；此时 (3) 仍有效，必由第一条命中。这里按路径先后归纳，仅在已走至多 $J$ 次下降时才调用 (3)，故不预设下降次数的结论。其余同 1245。$\square$

<a id="ambient"></a>

## 2　一只统一的随机投影

**定理 2。** 原空间先固定欧氏结构，设全部 $a$ 维单形体积至多 $V$。对每个大小至少 $m$ 的子集 $S$，若至少 $\mu$ 比例的标号在某个维数小于 $a$ 的仿射子空间中，或至少 $\mu$ 比例的有序 $(a+1)$ 元组在原空间的体积至少为 $V/D$，则仍有 (2)。

**证明。** 取 $a\times d$ 的独立标准正态矩阵 $G$。算子范数以至少 $3/4$ 的概率不超过仅依赖维数的常数 $C_a$，由 Frobenius 范数的平方期望即可。对固定正体积元组，投影体积与原体积之比等分布于 $a\times a$ 标准正态矩阵的行列式绝对值。将原边矩阵在其列空间的一组正交单位基中展开即可。

该行列式小于 $\tau\in(0,1)$ 的概率至多 $C'_a\tau^{1/a}$。依次取列到先前张成的距离，行列式是这些距离的积。每次给定前列，相应距离至少是一维标准正态的绝对值，故取并即得。

取 $\tau=R^{-C''_a}$，指数足够大，使全表中正体积却被压低到原值 $\tau$ 倍以下的有序元组期望数小于 $\mu m^{a+1}/4$。这是可能的，因为 $\sigma<1$。于是存在满秩且范数有界的同一个 $G$，坏元组数小于 $\mu m^{a+1}$。对每个满足体积条件的 $S$，至少一只大单形的投影体积达到 $\tau V/D$。小维空间条件也在投影下保持。用定理 1 的上界 $C_a^a V$ 和比值 $C_a^aD/\tau$ 即得 (2)。这里没有对所有子集取概率并。$\square$

<a id="vary"></a>

**推论 3。** 定理 2 的大体积条件可由下面的条件替代。每个 $S$ 可自行选一张 $a$ 维正交投影，使至少 $\mu$ 比例的有序元组在该投影下有体积至少 $V/D$。因为正交投影不增 $a$ 维体积。

更具体地，若在 $S$ 所选投影的某组正交坐标下，每个宽 $2\lambda$ 的闭带所含标号至多 $(1-\xi)|S|$，$0<\xi<1$ 固定，则按序选点，每步有至少 $\xi$ 的概率距前面点的仿射包超过 $\lambda$。于是至少 $\xi^a$ 比例的元组投影体积超过 $\lambda^a$。可取 $D=V/\lambda^a$。$\square$

<a id="english"></a>

## English proof

Put $a=d-2$, $0<\sigma<1$, $0<\mu\le1$ and $m=n/R^{a+\sigma}$. Measure simplex volume multiplied by $a!$. Suppose a fixed rank-$a$ projection has maximum volume at most $V>0$. Require of each subset of size at least $m$ only that a $\mu$ fraction projects into a hyperplane or that one projected simplex has volume at least $V/D$. If $\log(2D)=o(\log^2 R)$, the bound (2) holds.

In [1245](1245_weak_nets_with_two_unrestricted_coordinates_and_a_single_projected_volume_ratio.md#recursion) use $D$ in place of $\Delta$ and take $B$ large enough that $1+\log_h L<a+\sigma/3$, possible since $L=C_a B^{1-1/a}$ and $h=B/(4L)$. Now $r_*=R^{1+o(1)}$. All active nodes have $j\le\log_h r_*$, so $k_j\ge n/r_*^{1+\log_h L}\ge m$. Use the proper-flat net at threshold $\mu k_j$. At each step either this net hits or there is a volume lower bound. Once $J$ volume drops have occurred the maximum is strictly below $V/D$, forcing the first alternative. This induction invokes the size estimate only up to and including drop $J$. The rest of the summation is unchanged.

Alternatively measure all volumes in the ambient Euclidean space, with upper bound $V$. Suppose each such subset either has a $\mu$ fraction in some flat of dimension less than $a$, or a $\mu$ fraction of all ordered $(a+1)$-tuples of volume at least $V/D$. Take a standard Gaussian $a\times d$ matrix. Its norm is bounded by a dimensional constant $C_a$ with probability at least $3/4$. On each fixed positive-volume tuple the volume ratio is the absolute determinant of an $a\times a$ standard Gaussian matrix in distribution. It is below $\tau$ with probability at most $C'_a\tau^{1/a}$ by exposing columns in order. Each distance from the earlier span dominates one absolute standard normal conditionally, and the determinant is the product of these distances. For $\tau=R^{-C''_a}$ with a large enough exponent the expected number of compressed positive-volume tuples on the entire table is below $\mu m^{a+1}/4$. Some full-rank bounded matrix has fewer than $\mu m^{a+1}$ such tuples. It preserves at least one large tuple for every eligible subset simultaneously, with volume at least $\tau V/D$. Apply the first assertion with upper bound $C_a^aV$ and ratio $C_a^aD/\tau$. Orthogonal projections selected separately for the subsets also suffice to witness the ambient lower bounds since they cannot increase volume. A fixed positive fraction of mass outside every closed slab of width $2\lambda$ in such a projection gives a fixed positive fraction of tuples with volume above $\lambda^a$, by successive selection. $\square$
