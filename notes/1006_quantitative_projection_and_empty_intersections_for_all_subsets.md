# 1006　只保留至多 $d+1$ 个原像的检验，控制全部子集的空交余量

2026-12-23 UTC · [同时投影](265_projecting_flat_queries_and_quadratic_moments.md#transfer) · [平面坐标代价](284_coordinate_cost_of_the_planar_lower_bound.md) · [English proof](#english)

<a id="projection"></a>

## 1　让一般投影靠近一张指定的表

固定 $m\ge d$。设 $\mathcal A$ 含 $J$ 个维数小于 $d$ 的仿射子空间，$T_0:\mathbb R^m\to\mathbb R^d$ 是整矩阵。对每个正整数 $L$，存在
$$
             T=T_0+D/L,\qquad 0\le D_{ij}\le C_d(1+J)^{d+1}
             \quad(D_{ij}\in\mathbb Z)
$$
在各子空间上单射。给定任意 $z$，取一批满足 $z\in T(A)$ 的 $A$，要求对应的原像 $p_A\in A$ 两两互异。则
$$
             \sum_A(d-\dim A)\le d.                              \tag{1}
$$
若要 $(1)$ 对仿射图 $T_0x+t$ 成立，保持平移 $t$ 不动即可。

**证明。** 只对大小至多 $d+1$ 的非空子族，写出
$$
                 y-TB_A s_A=Ta_A,\qquad A=a_A+\operatorname{im} B_A ,
$$
其中 $B_A$ 取列基。要求系数矩阵及增广矩阵都取关于 $T$ 的最大秩，另要求各个 $TB_A$ 满列秩。每个非平凡要求只需选一个不恒零的最大子式，次数至多 $d+(d+1)d+1$。令这些子式的乘积次数为 $D_*$，有 $D_*\le C_d(1+J)^{d+1}$。代入 $T_0+D/L$ 仍为非零多项式，整格 $\{0,\ldots,D_*\}^{dm}$ 上必有非零值。

在这样一张表上，固定一个被检查的子族和一个公共像解。沿任意 $T+\epsilon S$，系数秩和增广秩在零附近恒等且不变，固定自由变量并解主元即可微地延拓这个指定解。取 $u_A\perp T\operatorname{im}B_A$，若 $\sum_Au_A=0$，求导得
$$
                 \sum_A u_A^\top S p_A=0\quad\text{对所有 }S.
$$
故每个系数列 $((p_A)_j)_A$ 逐项乘到该关系上仍是一个关系，所有多项式权重也如此。原像互异时用逐点插值隔离任意一项，得每个 $u_A=0$。各法空间直和，得到 (1)。若更大子族违反 (1)，其中至多 $d+1$ 个正整数的和已超过 $d$，矛盾。$\square$

<a id="clearance"></a>

## 2　所有空交共用的一个数

令 $P\subset[-B,B]^d\cap\mathbb Z^d$，$B\ge 1$，置
$$
          k=(d+1)^2+1,\qquad \gamma=\big(k!(2B)^k\big)^{-1}.
$$
取任意多个 $P$ 的非空子集 $P_i$。若 $\bigcap_i\operatorname{conv}P_i=\varnothing$，那么即使每个凸包在 $\ell_\infty$ 范数下增厚 $\gamma/4$，交仍为空。这个结论同时适用于所有子集与所有子族。

**证明。** 由 Helly 只需看至多 $d+1$ 个凸包。若增厚后有公共点，在每个原凸包各取一个到该点距离至多 $\gamma/4$ 的点，按 Carathéodory 各固定至多 $d+1$ 个支持点。让这些凸系数重新自由变化，最小化一个公共上界 $t$，限制 $0\le t\le 2B$，每个新重心与第一重心的各坐标差绝对值都不超过 $t$。可行域非空紧致，变量至多 $k$ 个，所有约束的系数和右端都是绝对值至多 $2B$ 的整数。原交为空给最优值正，取最优顶点用 Cramer 法则得到 $t\ge\gamma$。但原见证给 $t\le\gamma/2$。$\square$

**后果。** 每个标号可先独立移动至多 $\gamma/8$，再将所有指定子集的新凸包分别增厚至多 $\gamma/8$。一处新刺点负责的所有旧子集凸包必有一个共同旧刺点。可以逐点替换，横截数不降。若还要真迹恰为所选子集，只需在原表中逐点有严格暴露余量，并使总扰动小于对应分离距离的一半。

<a id="english"></a>

## English proof

For the projection in Note 265 it is enough to inspect subfamilies of at most $d+1$ flats. Each contributes two maximum-rank tests for the common-image system and its augmentation. Include the rank tests for the individual restrictions. The product of one nonzero maximum minor for each test has degree at most $C_d(1+J)^{d+1}$. After the displayed invertible substitution in the matrix entries it remains nonzero, so an integral grid of side one more than this degree suffices. Extend any specified common-image solution differentiably by holding its free variables fixed. Differentiation in every matrix direction shows that a relation among the normal spaces stays a relation when weighted by any coordinate of the preimages. Iteration and interpolation separate distinct preimages, proving (1). Every violation has a witness on at most $d+1$ flats.

For the second assertion apply Helly first. If the enlarged hulls meet, choose witnesses in the original hulls within $\gamma/4$ of a common point and retain at most $d+1$ support labels per witness. Minimize the maximum coordinate distance from the first barycenter to the others over all convex weights on these supports. This bounded linear program has a positive optimum, at most $\gamma/2$. A vertex uses at most $k$ variables and an integer basis with entries bounded by $2B$. Its positive optimum is at least $1/(k!(2B)^k)$, a contradiction. This argument applies to every choice of hulls, regardless of their number.
