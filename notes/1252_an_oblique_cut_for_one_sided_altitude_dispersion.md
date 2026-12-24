# 1252　过一个预选中心作斜截面，只要求一侧高度分散

2026-12-24 UTC · 手册第 2 问 · [单形内的弦](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) · [移动原点](369_uniform_control_of_distance_bins_about_every_origin.md#main) · [带坐标](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) · [English proof](#english)

<a id="main"></a>

## 1　斜截面

在 [1250 的两条带](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) 中，预先给定左带一点 $c$、实数 $s_0$、$h>0$ 和符号 $\gamma=\pm1$。令
$$
 \ell(x,y)=\gamma\big[y-y_c-(s_0+\gamma h/100)(x-x_c)\big],
                         \qquad H=\{\ell=0\}.
$$
固定 $J>0$ 和 $\tau>0$。考虑含有两批带内输入的任意三维凸集 $K$。右侧有至少 $k/E^J$ 项满足
$$
                      |\theta(c,b)-s_0|\le h/1000.                 \tag{1}
$$
左侧考察任意一批满足
$$
          0<\alpha=\ell(a)\le 10^{-5}h,\qquad
                      |x_a-x_c|\le 10\alpha/h                       \tag{2}
$$
的项。

**引理 1。** 预取 $H$ 上 $R^2E^{O(1)}$ 个点后，每个仍未命中的 $K$ 都有如下性质。除去少于 $\tau k$ 个左侧考察项，它们的 $\alpha$ 只占至多 $E^{100}$ 个二进档 $[2^j,2^{j+1})$。这里左侧总项数假定不超过 $k$，右侧无需上限。常数可依赖 $J,\tau$。

**证明。** 对所有满足 (1) 的 $b$，其高度 $\beta=-\ell(b)$ 属于 $[.009h,.012h]$。截点 $p_H(a,b)$ 满足
$$
        x(p_H)-x_c=\frac{\alpha(x_b-x_c)+\beta(x_a-x_c)}
                                   {\alpha+\beta}
                    \ \in\ [50\alpha/h,150\alpha/h].                \tag{3}
$$
这里用了 $1\le x_b-x_c\le1.002$，并允许 $x_a-x_c$ 为负。

去掉所有含 $\ge k/E^{100}$ 项的左侧档。若余下仍有至少 $\tau k$ 项，用这些项与 (1) 的各项对 $K\cap H$ 使用 [277 第 3 节](277_slicing_spatial_weak_nets_by_a_plane.md#product)。令 $c_*>0$ 为其保留常数。

**单形在左侧。** 在其中的左侧项中排除满足 $|\alpha-\ell(v)|<\alpha/2$ 的项，$v$ 取遍单形顶点。每个顶点只排除一个倍率为三的区间，至多四档。因此仍有至少 $c_*\tau k/2$ 项。按此门槛对左带预取强网，范围为单形、(2) 及上述顶点限制的交。它们只用常数条仿射不等式。取得一个预选锚点 $a$，仍在单形中，未必在 $K$ 中。

以 $\ell$ 为高度，用 [1240 引理 1](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) 和余量 $\alpha/2$。所有保留列的截点在 $K\cap H$ 内，关于同一个中心的双向相对余量至少为
$$
                \frac{\beta}{2(1.5\alpha+\beta)}>1/4 .
$$
为每个预选行，对满足 (1) 的整个右输入的截点表用 [1239 定理 1](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main)，门槛 $c_* k/E^J$，余量 $1/4$。必命中，矛盾。

**单形在右侧。** 用门槛 $c_* k/E^J$ 的右侧强网命中单形与 (1) 的交，取一个预选锚点 $b$。按 (2) 的全部左输入作截点表，预付 [369 定理 1](369_uniform_control_of_distance_bins_about_every_origin.md#main) 的网，坐标 $x$、原点取 $x_c$、门槛 $\lfloor c_*\tau k/8\rfloor$、外部参数 $R$。若仍未命中，保留的至少 $c_*\tau k$ 个左侧项中，有至少一半的截点只占 $5E^{30}$ 个档。由 (3)，每个截点档只来自至多五个 $\alpha$ 档，总量至多 $25E^{30} k/E^{100}$，矛盾。

两种方向上都先预取 $RE^{O(1)}$ 个锚点，各截点表代价 $RE^{O(1)}$。表不足门槛的情形跳过。$\square$

<a id="english"></a>

## English proof

Use the two bands of [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart). Fix a left point $c$, baseline slope $s_0$, scale $h>0$, sign $\gamma$ and the plane $H$ above. Suppose $K$ contains at least $k/E^J$ right labels satisfying (1). Consider any list of at most $k$ left labels in $K$ satisfying (2). For fixed $J,\tau>0$, $R^2E^{O(1)}$ preselected points on $H$ ensure that if $K$ is missed, fewer than $\tau k$ exceptions suffice to place its considered left heights in at most $E^{100}$ dyadic bins.

Indeed every (1) label has $\beta=-\ell(b)\in[.009h,.012h]$. The abscissa formula gives (3) even for negative $x_a-x_c$. Remove all height bins with at least $k/E^{100}$ entries. If at least $\tau k$ remain, apply [277 §3](277_slicing_spatial_weak_nets_by_a_plane.md#product) to the remaining rows and (1) columns with $K\cap H$, retaining fraction $c_*$.

If the simplex is on the left, exclude rows with $|\alpha-\ell(v)|<\alpha/2$ for some simplex vertex $v$. Each vertex removes at most four bins, since the ratio of the endpoints is three. At least $c_*\tau k/2$ labels remain. A strong net at this threshold for the simplex intersected with (2) and the vertex restrictions supplies an anchor in the simplex, possibly outside $K$. Using $\ell$ as height, [1240](1240_passing_a_chord_of_the_anchor_simplex_to_a_pencil_in_the_cutting_plane.md#main) with slack $\alpha/2$ gives both radial allowances at least $\beta/[2(1.5\alpha+\beta)]>1/4$ about a common center. Apply [1239](1239_an_almost_linear_planar_net_when_every_selected_label_can_move_toward_and_away_from_one_center.md#main) to each anchor's projections of the entire (1) input at threshold $c_* k/E^J$ and allowance $1/4$, a contradiction.

If the simplex is on the right, preselect an anchor in its intersection with (1) by a strong net at threshold $c_* k/E^J$. For each such anchor use [369](369_uniform_control_of_distance_bins_about_every_origin.md#main) on the projected (2) input at threshold $\lfloor c_*\tau k/8\rfloor$, external parameter $R$ and coordinate $x$. About $x_c$, at least half the retained left labels must project into at most $5E^{30}$ bins. Each comes from at most five height bins by (3), hence these contain at most $25E^{30} k/E^{100}$ labels, a contradiction. Each direction uses $RE^{O(1)}$ anchors and $RE^{O(1)}$ points per anchor. Omit short tables. $\square$
