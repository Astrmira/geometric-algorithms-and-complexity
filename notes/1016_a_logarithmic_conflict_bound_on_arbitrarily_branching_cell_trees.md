# 1016　凸格邻接成树时，任意分叉、任意换高只收所经路径的对数

2026-12-23 UTC · [公共块](1015_a_common_cell_pays_for_undetected_rims_as_well_as_full_sections.md#main) · [固定轮数](997_a_path_to_one_corner_pays_local_roof_changes_without_thinning.md#round) · [局部细分](1005_one_less_local_power_after_charging_the_real_common_points_globally.md#local) · [English proof](#english)

<a id="main"></a>

## 1　与分支大小无关的费用

沿用 1015 的条件模型。在小资料上给有限族满维闭凸多胞体，内点不交。共用一块正 $(d-1)$ 维面积才算相邻，不强求面相合。邻接图为森林。每名 $a$ 属于一格 $C_a$，其代表点 $x_a\in C_a$，并有过它的固定直线。令
$$
           z_C=1+\sum_{\partial_{\rm rel}T_i\cap C\ne\varnothing}q_i .
$$
容许预先只取小资料未确定为真的标签。

大资料里任取满维闭单形 $\sigma$，开部不遇真面，包含于诸格的并。给各顶点 $v$ 一个名字，要求 $v\in C_a$ 且在指定直线上，并且 $C_a^\circ\cap\sigma^\circ\ne\varnothing$。设 $T(\sigma)$ 为各角所属格张成的最小子树，$Z(\sigma)=\sum_{C\in T(\sigma)}z_C$。

**定理 1。** 有每名一个条件指数矩一致有界的价格 $U_a\ge1$，同时有
$$
 \boxed{\displaystyle
       w_\sigma\le C_d\left[\log(1+Z(\sigma))+
                  \sum_{v\ {\rm 角}}(U_{a(v)}+b_v)\right].}         \tag{1}
$$
$b_v$ 是代表点到实际顶点之间的真相对内点严格横穿数。这里 $C_d$ 也可依赖固定权界。若这些连接段各自在一只开部避开真面的满维凸体的闭包内，所有 $b_v$ 可删去。公式允许一棵树有任意大的度，**不**用半径等于路径长度的球内格数或整棵树的点数。

<a id="subtree"></a>

## 2　开单形见到的恰是这棵子树

只看与 $\sigma^\circ$ 有开部相交的格。取两个一般内点，在开单形里连线，沿途避开格的余维至少二的面及交会，所过各格按正面积邻接。故这些格诱导连通子树。

取其一条边 $CD$。在 $\sigma^\circ$ 内这两个格一定正面积相接，否则在开单形内连两格的一般点就得到绕开该边的路。令 $H$ 为公共面所在平面。$\sigma^\circ$ 在 $H$ 两侧均有点。在每个开半侧内，依然可以连一般点，途中不可能走 $CD$。故正侧内遇到的各格都在树边的一侧，负侧同理且在另一侧。两侧必各有严格落在本侧的原单形顶点。若顶点在本侧，因所属格在 $\sigma^\circ$ 内有开部，从顶点朝该开部走一小步，仍在本侧。故其所属格就在相应树枝。这说明每条边都在 $T(\sigma)$ 内，反向由连通得到。只有一格时也成立。

<a id="hub"></a>

## 3　每个名字只列祖先

任给各树定根。以 $T(\sigma)$ 的最高格 $C_*$ 作公共块，取 $y\in C_{*}^\circ\cap\sigma^\circ$ 为一般点。$o_{C_*}$ 可事先任选为格内点。对名 $a$ 只列 $C_a$ 的祖先 $C$（含自身）。距离 $j$ 的权给
$$
                        \pi_{aC}=\frac1{(j+1)(j+2)} .
$$
即使同一距离有很多别的格，祖先至多一个。$Y_{aC}$ 用从 $C_a$ 到 $C$ 的凸格链，只沿链上相邻两格的共同闭片粘合。其他几何巧合不另粘。此复形可缩，因为逐格粘合的交片凸且非空，亦可由末格向交片作最近点直线收缩。故 $k_{aC}\le\sum_{D\in[C_a,C]}(z_D-1)$。

对实际的 $C_*$，从 $v$ 到 $y$ 之段可沿此链提升。先将 $v$ 从所属格与开单形的公共开部逼近。一般近似线段不重复经过凸格，只能走树上唯一路径。对各道相接面的过点取同时收敛子列，允许极限中几道相接处同时到达。第一段和公共末段分别在首末格内。由第 2 节，这些链覆盖开单形，因为它们的并含所有遇开部的格。代入 1015，$j+1\le Z(\sigma)$，得 (1)。$\square$

<a id="sum"></a>

## 4　任意深度的分层怎么求和

仍以 998 的原问题权为例。设一批大资料单形，每只以至少 $\delta>0$ 的概率能由小资料和上述规则共同认出，几何只须符合第 1 节条件。对任意 $s\ge1$，记名字的实际使用次数为 $h_a$，成功时才计。若小名数期望、以下三项之和都为 $O(N)$，
$$
 \mathbb E\sum_a h_a\log^s(2+h_a),\qquad
 \mathbb E\sum_{\sigma\ {\rm 成功}}\log^s(1+Z(\sigma)),\qquad
 \mathbb E\sum_{\sigma\ {\rm 成功}}\sum_{v\ {\rm 角}}b_v^s ,
$$
则 $\mathbb E\sum_\sigma(1+w_\sigma)^s=O_{s,\delta}(N)$。确实对固定大资料，先把左侧乘 $\delta$ 后限于成功项。再用 (1)，按 $h u^s\le C_s(h\log^s(2+h)+e^{cu})$ 求和。小资料已知的真面都不进开单形。对不交开单形可取 $s=d$ 作普通局部细分，也可用 1005 取任意固定 $s>d-1$。

例如把成功项按 $j\ge0$ 分档，若每档期望只数至多 $C N2^{-\gamma j}$，而对某个固定 $\theta>0$ 有
$$
        \mathbb E\sum_{\sigma\ {\rm 本档}}(1+Z(\sigma))^\theta
                                                \le C N2^{A j},
$$
则第二项有界。按 $\log^s(1+z)\le C_{\epsilon,s}(1+z)^\epsilon$，取 $0<\epsilon<\theta\gamma/(A+\gamma)$（$A\ge0$），在含期望的计数测度上用 Hölder 即证。名字按使用出现分档，次数有同类小正矩时也适用。这容许所经格数和负担按层指数增长，层数无上限。

**范围。** 森林是小资料中三维或高维凸格的邻接关系。它与四边形图册中一端的行图成树是不同条件。一般切割目前没有这样一份包含所有剩余单形且满足费用界的小资料森林。

<a id="english"></a>

## English proof

Take interior-disjoint closed full-dimensional convex polytopes with forest adjacency through positive-area facets, fixed by the small data. Each name has an anchor in its cell and a fixed line on which the actual vertex may move. Its cell must meet the open simplex in its own interior. For every real-empty simplex contained in the union, (1) holds simultaneously with conditional exponential prices per name. $Z$ is the sum of one plus the conditional rim mass over the subtree spanned by the named cells.

The cells meeting the open simplex in their interiors induce a connected tree by generic segments. Every tree edge is traversable inside the open simplex, since otherwise a generic path there would bypass the edge. The common facet plane has simplex points strictly on both sides. Each open half of the simplex sees cells in a single component after deleting the edge, by the same generic segment argument. They are opposite components. Each half contains a simplex vertex on its side, and the assigned cell of that vertex has interior points of the simplex on that same side by convexity. Thus every tree edge is needed to span the vertex cells.

Root the forest. Use the highest cell of the spanned subtree as the common block in Note 1015. Each name lists only its ancestors, with prior $1/((j+1)(j+2))$ at distance $j$. Glue separate copies of the cells on the unique path only through successive common closed facets. The resulting space is contractible. A segment from the vertex to a generic interior simplex point in the common cell lifts along the path. Approximate the vertex through its cell inside the simplex and take limits of crossing points, allowing simultaneous crossings. The paths cover the required subtree, proving (1). The moment conclusion follows by restricting to successful recoveries and charging the actual loads against the exponential prices. Hölder with an arbitrarily small positive power proves the unbounded-level assertion.
