# 1178　只用覆盖余维二的面，就能把直线界传给所有截面

2026-12-24 UTC · [三角形截面的反例](1177_product_examples_for_the_overlay_bound_and_an_internal_plane_with_many_open_visits.md#inside) · [规模条件](1173_an_almost_quadratic_size_allowance_for_the_large_chambers_in_every_fixed_dimension.md#main) · [只检查指定面](1159_it_suffices_to_control_sections_that_avoid_all_new_facets.md#main) · [English proof](#english)

<a id="main"></a>

## 1　一个递推

设 $\mathcal D$ 是一批开部不交的满维闭有界 $d$ 维凸多胞体，位于满维凸多胞体 $P$ 内。只计进入 $P^\circ$ 且在 $P$ 内避开一份指定闭面表的仿射平面。以 $B_j$ 记这类 $j$ 维平面能进入的开块数的最大值。没有可用平面时取零。指定闭面表可以为空。

设有 $N$ 张超平面，其并含有 $\mathcal D$ 中每只体的全部 $(d-2)$ 维面。并未要求用它们盖住所有 $(d-1)$ 维面。例如三维中只要求盖住棱。则
$$
                \boxed{B_j\le 2N B_{j-1},\quad 2\le j\le d.}       \tag{1}
$$

固定一张可用的 $j$ 维平面 $M$。可先使它相对所有多胞体的面一般，又不平行于表中的任一超平面。这里不平行指每个超平面法向量在 $M$ 的方向空间上有非零投影。因为要保留的开命中只有有限个，充分小扰动可保留全部。避开指定闭面的条件也在扰动下保持，这些面是紧的。

凡 $\Delta^\circ\cap M\ne\varnothing$，有界截面 $\Delta\cap M$ 至少有一个顶点。一般位置使它位于 $\Delta$ 的余维 $j$ 面上，因而在覆盖表的某张 $H$ 上。选一个这样的顶点和 $H$。过该顶点的 $M\cap H$ 未必遇 $\Delta^\circ$，不能直接在上面数开穿越。

在 $M$ 内沿法向将 $M\cap H$ 向两侧各平移一个充分小的正距离。顶点与任一截面相对内点的开段都在 $\Delta^\circ$ 中。可选该内点不在 $H$ 内，所以两张平移中至少一张遇到 $\Delta^\circ$。有限选取给出对各块通用的充分小距离。这些平移仍然包含在 $M$ 内，因此只要命中某只开块就是可用的 $(j-1)$ 维平面。按表计数即得 (1)。$j=d$ 时直接使用环境空间，不需扰动。

<a id="short"></a>

## 2　允许例外和分数权重

可以再允许每张可用 $j$ 维平面至多遇到 $A_j$ 只不作覆盖要求的开块，或只要求每个其余截面选得的顶点在表中。这给出 $B_j\le A_j+2NB_{j-1}$。

也可以给有限超平面表附非负权重，而在余维二的每张面上要求包含它的超平面权重和至少一。若总权重为 $W$，则 (1) 中的 $N$ 可直接换成 $W$。对每只被测开块只取一个截面顶点，把该顶点的贡献分配给所有包含它的表中超平面，按两侧平移作同一计数。每个顶点至少有一单位权重。

<a id="scale"></a>

## 3　对第 7 问的一个充分条件

给简单多胞体指定 $g$ 张旧面，其余为要求避开的面。若有同一份单形划分满足 1173 的总数要求，并且以 $h$ 计全部面数，有常数 $C,A,\delta>0$ 使
$$
    B_1\le C(2+g)^A h^{1-\delta},\qquad
    W\le C(2+g)^A h^{1+\nu},\qquad 0\le\nu<\delta/(d-3)
                                                               \tag{2}
$$
（$d\ge4$），则已足够。因为对 $2\le k\le d-2$，
$$
        B_k\le C'(2+g)^{kA} h^{k-\delta+(k-1)\nu}.
$$
由 1173，所有需要的指数均有固定正余量。这一条件允许在余维一分界上使用比 $W$ 多得多的不同支撑。也可以对面数有常数上界的较粗凸块使用，再把各块分别单形化。

条件 (2) 尚未在任意多胞体上证明。1177 中的平面例子说明若保持那份特定划分，(1) 反过来迫使总权重至少为 $\Omega(N_0/\log N_0)$，其中 $N_0$ 是内多边形的边数。只控制直线和外截面的顶点数没有这种保证。

<a id="english"></a>

## English proof

For a generic $j$-flat meeting an open block, a vertex of its bounded section lies on a face of codimension $j$. For $j\ge2$ this vertex is covered by the proposed hyperplanes. In the test flat translate each trace hyperplane a sufficiently small distance both ways. At least one translate enters the open block, by following a segment from the vertex to an interior point. Each translate still avoids all forbidden facets because it is contained in the original test flat. This gives (1), including the weighted version by charging all hyperplanes covering the chosen vertex. Generic perturbations preserve all open hits and avoidance of the compact forbidden facets. Iterating proves the sufficient condition (2).
