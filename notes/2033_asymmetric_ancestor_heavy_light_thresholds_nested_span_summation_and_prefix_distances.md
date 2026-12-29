# 2033　树上祖先和有序跨度的无对数计数及匹配构造

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [球面分离](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) · [径向收缩](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial) · [有限核验](../experiments/handbook_20261223/five_dimensional_rapid_chains_and_polar_reduction.py) · [English proof](#english)

<a id="main"></a>

## 1　同一阈值选择

给 $h\ge1$，$1\le N_1\le M,\ N_{h+1}\ge1$。置 $B=M^{1/h}$。存在 $r\le h$ 使
$$
                 N_r\le M/B^{r-1},\qquad N_{r+1}\ge M/B^r.         \tag{1}
$$
取使第二式成立的第一个 $r$ 即可。这个选择同时消除了下列两种计数中的对数或逐轮丢掉的常数。

**树上计数。** 在一棵不超过 $M$ 个叶子的有根树中，每个记录含一个末叶 $z$ 及 $h$ 个早叶 $x_r$。$u_r$ 是 $x_r,z$ 的最低公共祖先，沿 $z$ 的路径严格下降。设每个固定的 $(r,x_r,u_r)$ 至多出现 $C$ 次。则
$$
                         |\mathcal F|\le Ch M^{1+1/h}.             \tag{2}
$$
令 $N_r$ 为 $u_r$ 下的叶数，$N_{h+1}=1$。按 (1) 将记录交给 $(r,x_r)$。固定这个位置和叶子，各个可能的 $u_r$ 都在同一条祖先链上，最上者至多有 $M/B^{r-1}$ 个叶子。每个这样的 $u_r$ 都有一支不含 $x_r$、含至少 $M/B^r$ 个叶子的子树，因为 $z$ 及下一节点在其中。不同祖先所用的这些子树互不相交，故至多 $B$ 个祖先，求和得 (2)。

**有序跨度。** 对来自 $[M]$ 的递增 $(h+2)$ 元组，若固定 $(r,x_r)$ 时，所有后续跨度 $[x_{r+1},x_{h+2})$ 的重叠数至多 $C$（$1\le r\le h$），则 (2) 仍成立。令 $N_r=x_{h+2}-x_r$。固定收费的 $(r,x_r)$，各跨度长度至少 $M/B^r$，全在长度至多 $M/B^{r-1}$ 的区间中，故至多 $CB$ 个。$\square$

## 2　两种计数的幂次都不能改小

固定整数 $m\ge2$，从树上 $m$ 个单独末叶记录出发。有序版用 $m$ 对互不相交的相邻标号。第 $h$ 步取 $m$ 份互不相交的上一步构造，另加 $m^h$ 个新叶子或新标号。上一步每份恰有 $m^h$ 条记录。在每份内部用同一批新标号与其记录一一配对，将配得的新标号放在记录最前。

有序版把新标号放到最左，再顺排各份。固定新标号以后，每份只用一条记录，后续跨度互不相交。树上版先把新叶子放在一棵子树内，再依次将各份子树与当前整树接到一个新根。固定新叶子时，它与各份末叶的最低公共祖先各不相同，且都在对应旧链的上方。旧位置的条件由各份不交保持。故两例的 $C=1$，各有 $m^{h+1}$ 条记录、至多 $(h+2)m^h$ 个标号。这是两个抽象计数的下界。

<a id="application"></a>

## 3　球面浅切向分支

在 [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial) 的单末列情形，若有 $h$ 个前点满足 $R_{r+1}\le 2^{-98E}R_r$ 且 $|\Delta_r+\log_2 R_r|\le C_0 E$，则这种行有 $O_{h,C_0}(M^{1+1/h})$ 条。用单位向量的秩一正交投影之间的算子范数距离 $\rho$，等于夹角正弦。在全部标号上按距离从小到大并合连通分支。同一最低公共祖先的合并距离 $d$ 与点对距离满足 $d\le\rho\le Md$，因为有一条长至多 $M-1$ 的连接路。所测点对不重合。故对应祖先严格下降，固定叶子与祖先时 $\Delta$ 落在长度至多 $2C_0E+\log_2 M$ 的区间中。[2029](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) 给出有界重数，应用 (2) 即可。

---

<a id="english"></a>

# Log-free counts and matching constructions for tree ancestors and ordered spans

Let $B=M^{1/h}$. For any chain of positive quantities starting at $N_1\le M$ and ending at $N_{h+1}\ge1$, take the first $r$ with $N_{r+1}\ge M/B^r$. Then (1) holds.

For a rooted tree with at most $M$ leaves, each record has a final leaf $z$ and $h$ earlier leaves $x_r$. Their lowest common ancestors $u_r$ with $z$ descend strictly along the path to $z$. Assume multiplicity at most $C$ for each $(r,x_r,u_r)$. Take $N_r$ to be the leaf count below $u_r$ and $N_{h+1}=1$. Charge each record by (1) to $(r,x_r)$. For a fixed charge the highest possible ancestor has at most $M/B^{r-1}$ leaves. Each possible ancestor has a child off the path to $x_r$ with at least $M/B^r$ leaves, since this child contains the next node or the final leaf. These subtrees are disjoint for distinct ancestors. Thus there are at most $B$ ancestors per charge, proving (2).

For increasing $(h+2)$-tuples in $[M]$, suppose the spans $[x_{r+1},x_{h+2})$ at each $(r,x_r)$ have multiplicity at most $C$. Take $N_r=x_{h+2}-x_r$. All spans for a fixed charge lie in an interval of length at most $M/B^{r-1}$ and each has length at least $M/B^r$. This proves the same bound.

For sharpness at fixed $h$, begin with $m$ distinct final leaves, or $m$ disjoint consecutive pairs for the ordered version. At step $h$ use $m$ disjoint copies of the preceding construction and $m^h$ new labels. Within each copy match its $m^h$ records bijectively to the same new labels and prepend the matched one. In the ordered version put the new labels first and the copies consecutively after them. The spans for each new label are disjoint. In the tree version start with the new leaves in one tree, then attach each copy successively by a new root with the previous tree as the other child. The ancestors for a fixed new leaf differ by copy and precede the old chains. This gives multiplicity one, $m^{h+1}$ records and at most $(h+2)m^h$ labels. The examples concern the abstract counts.

For one final column in [2032](2032_anisotropy_free_three_step_drop_reverse_clustering_and_polar_tangent_reduction.md#radial), take $h$ earlier labels with successive radial distances shrinking by $2^{-98E}$ or more and $|\Delta_r+\log_2 R_r|\le C_0E$. The operator distance between rank-one orthogonal projectors equals the sine of their angle. Merge components by increasing distance. A pair merging at distance $d$ has distance between $d$ and $Md$ by the connecting path. The ancestors therefore descend strictly, and fixing a leaf and ancestor confines $\Delta$ to an interval of length $2C_0E+\log_2 M$. Separation in [2029](2029_superlinear_flat_strip_lower_bounds_and_plucker_monotonicity_for_rapid_tables.md#normal) gives bounded multiplicity. This yields $O_{h,C_0}(M^{1+1/h})$ rows.
