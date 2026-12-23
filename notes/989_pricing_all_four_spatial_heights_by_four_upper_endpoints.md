# 989　四面体的四个高度都可以未知，只须找回四个上端

2026-12-23 · [整张端图册](985_a_priced_continuous_separator_on_the_unpunctured_true_atlases.md#main) · [三变量可行域](987_three_free_heights_and_the_visible_constraints_of_an_empty_prism.md#visible) · [联合抽薄](988_one_thinning_for_real_and_pure_contacts_in_a_moving_prism.md#main) · [English proof](#english)

<a id="main"></a>

## 1　同一份投影表覆盖所有可行提升

在 985 的一端写成 $a\le z\le U$，$U$ 在图册内部局部凹，边界取等。固定一个有序四元组
$$
                  q=((x_j,u_j):1\le j\le4),\qquad u_j=U(x_j).
$$
各点在同一张图册上，允许投影位置重复。考虑所有以 $(x_j,z_j)$ 为顶点的满维四面体，要求其整个投影在这张图册上有连续的单层实现，开投影在内部，四面体在该处两层之间。每个 $x_j$ 在该实现上取所给顶点副本。沿闭投影的直段，$U$ 由内侧逼近仍凹。可以翻转高度处理另一端。

**定理 1。** 仅从 $q$ 能列出绝对常数只空间三角形上盖 $\mathcal D(q)$，均不使用 $z_j$。对所有上述四面体同时有
$$
   \sup_\sigma\sum_{i:T_i\cap\sigma^\circ\ne\varnothing}\mu_i
                       \ \le\sum_{h\in\mathcal D(q)}Y_R(h).          \tag{1}
$$
允许 $a$ 和 $z_j$ 依赖全部标签。给定小表时不必重建本张图册在其他地方的形状。$Y_R$ 是 988 的开冲突价格。

<a id="overlay"></a>

## 2　先取投影交，再在上面作弦

枚举全部有序面偶 $(F_-,F_+)$，每面由三个指标给出，投影须非退化。两投影三角形的交若有面积，按只依赖投影的固定规则三角化。在每块 $D$ 上，取 $F_+$ 三个原指标的上端仿射插值，**限制**到 $D$ 作盖。交多边形新顶点上的高度由原三点内插，不在新竖线上另找真面。最多 $16$ 个面偶，各交多边形至多六个角。略去重复名字，或保留有界重数。

对实际使用的一对下、上面，记各自的仿射高度为 $f_-,f_+$。$F_+$ 的三个真高都不低于对应实高，且 $U$ 沿投影凹。故
$$
                 a\le f_-\le f_+\le h\le U
                                       \qquad\text{在 } D.          \tag{2}
$$
由 $f_-$ 到 $h$ 的开柱体在原层内，避开全部真面。这也是严格检查上方的必要条件。只给 $F_-$ 的三点提高度，不能推出它们的弦高于 $f_+$。对于四面体开部的输入命中，可在其中取一小片相对内点，投影避开全部分段线。它必在某个这样的开柱体内。用 987、988 的定义得到 (1)。$\square$

<a id="side"></a>

## 3　庞大的竖直候选表可以只按边界留记录

对一份小表的四元组 $q$，对每个 $h\in\mathcal D(q)$ 用 987 的可见记录数 $b_{R'}(h)$。可删去 $K_{R'}(h)$ 只有盒上角的盖，该盖在任何恢复结果中都不支持正体积。对其余盖记
$$
                 C_{R'}(q)=1+\sum_{h} b_{R'}(h).                   \tag{3}
$$
这里用三角形的可见原顶点和**三条侧面**上的可见原边点，平面内整条原边横穿的长度不另算。沿侧面的读法在所有投影点都取该处上盖的实际高度。

**推论 2。** 假如有一份把两端剩余正体积分成上述四面体的构造，将所用四元组按 $j\ge0$ 分档，允许在小表中列出未被实际采用的选择。对每档假设

1. 大样本取用次数期望 $O(N2^{-\eta j})$，其中 $\eta>0$。
2. 满足 988 的恢复及重数条件，参数为 $\delta_j,d_j$。小表 $\mathcal Q'_j$ 满足
$$
                 \frac{d_j}{\delta_j}
                 \mathbb E\sum_{q\in\mathcal Q'_j} C_{R'}(q)
                                     =O(N2^{C_0j}).                  \tag{4}
$$

则三维具有目标规模 $O(r^2+mp^3)$ 的切割。确实对每个固定面偶和交多边形中固定位置的三角形，原四元组名字就是盖名。用 987 的极点数界、988 §3 和 (1)。各份柱体可重叠，实际只在所选四面体内对其开冲突支撑作切割，故不会重复填入。加 985 的中间体，逐份取总数不超过期望的一份。若所有一般位置输入均有统一常数，退化输入及框外按 151 处理。

这把选高的稳定性从待证条件中去掉。尚须寻找有上述表价的**投影分割**。给一份确定的空间填充，事后把它的四面体数代入 (4)，没有核对小表及其可见记录，不能得到此推论的假设。

<a id="english"></a>

## English proof

In one end atlas let a tetrahedron lie between the lower graph and the locally concave upper height $U$. Assume the whole projected tetrahedron lifts to one continuous sheet with its open projection in the interior. Give only its four projected vertices with their true upper heights. The four actual heights need not be recoverable.

Enumerate ordered pairs of nonvertical candidate lower and upper facets. Triangulate the intersection of their projections deterministically. On every resulting triangle take the affine interpolation of the three true heights of the **upper** facet and restrict it to the triangle. At new intersection vertices interpolate on that facet, with no new visibility query. For an actual pair the affine lower height, actual upper height, lid and true roof are ordered as in (2). Concavity extends to the closed projection by a limit. The prism from the lower height to this lid is therefore real-empty. Every open conflict can be detected off the projected seams, since input faces are nonvertical. This proves (1) with constantly many lids.

In a small table, ignore lids whose feasible polytope is just the upper corner. They can never support positive volume on restoration. Note 987 bounds the remaining vertex count by the visible original corners and side crossings in (3), up to an absolute factor. The recovery and multiplicity assumptions and (4) allow Note 988 to price all these choices at once, using the original quadruple as part of the name. Cut only the actual tetrahedra. Possible overlaps among their enlarged testing prisms are harmless. Together with Note 985 this gives the three-dimensional target under the two stated conditions. Finding a projected subdivision with these small-table bounds remains open.
