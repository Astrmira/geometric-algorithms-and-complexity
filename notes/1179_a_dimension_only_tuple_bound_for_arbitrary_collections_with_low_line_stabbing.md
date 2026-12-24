# 1179　单元不必分组，按任一直线能遇到几个来数公共开点元组

2026-12-24 UTC · [固定组数的共同细分](1175_overlay_size_from_line_stabbing_by_paying_for_one_face_per_two_dimensions.md#main) · [积例](1177_product_examples_for_the_overlay_bound_and_an_internal_plane_with_many_open_visits.md#product) · [English proof](#english)

<a id="main"></a>

## 1　取消分组

令 $\mathcal A$ 是 $\mathbb R^d$ 中 $N$ 只有标号的满维有界闭凸多胞体，每只至多有 $c$ 张面，内部可以任意重叠。设任何仿射直线至多进入 $L$ 只体的开部，$1\le L\le N$。取固定的正整数 $r$。记 $T_r$ 为有公共开点的无序 $r$ 元组数。

**定理 1。** 令 $a=\min(r,\lfloor d/2\rfloor)$，则
$$
                    \boxed{T_r\le C_{d,c,r}N^a L^{r-a}.}         \tag{1}
$$
例如在五维中，若每条直线至多穿过 $L$ 只开体，有公共开点的五元组至多 $O_c(N^2 L^3)$ 个。各体可以来自不同位置、方向或尺度，无须给定任何颜色。

<a id="stable"></a>

## 2　先保留开点，再使相交横截

现在不能直接扰动每只体，因为直线界是针对它们放在一起的情形。给每个有公共开点的元组固定一个见证点。先把各体向内点作充分轻的正比例缩小，再独立作小刚性运动。可使每只新体的闭包仍在原体的内部，又保留属于它的全部开点见证。因而新的直线界不增，元组数不减。还可使不同体的最小面在相交时具有相加的余维，见 1175 第 2 节。对全部固定阶数同时保留见证也可行。

<a id="proof"></a>

## 3　顶点计数

对维数归纳。零维时把 $L$ 理解为点的覆盖数上界，至多 $L^r$ 种。对一维整个直线就是一次测试。对更高维先处理 $r\le\lfloor d/2\rfloor$ 的平凡情形。其余取每个满维交块的一个顶点。各只体在该点处的最小面余维和为 $d$。

若其中一只体贡献了余维至少二的面，则有 $O_{d,c}(N)$ 种方式选择它和该面。其余 $r-1$ 只体在该面的仿射包上有公共相对开点，证明与 1175 第 3 节的向内位移相同。限制到此仿射包，一条直线的穿越数仍至多 $L$，若限制到一点同样至多 $L$。余下维数至多 $d-2$，所以 $N$ 的总指数至多 $\lfloor d/2\rfloor$。由 $L\le N$ 可将指数补到 (1)。特别地，$r=d-1$ 的结论已全部证明。

否则恰有 $d$ 只体各给一道余维一面。前 $d-1$ 只体按刚证得的 $T_{d-1}$ 计，选它们的紧面只再乘常数。支撑交成的直线进入最后一只紧面所属体的开部，至多有 $L$ 种选择。指定最后的紧面后点已确定，其余 $r-d$ 只都在开部含该点，至多再乘 $L^{r-d}$。这给出 (1)。$\square$

<a id="overlay"></a>

## 4　可变组数的交块与单形总数

现在有任意多组，每组内部开部不交，每只体的面数仍至多 $c$，所有组合计 $N$ 只体。一条直线在**所有组合计**至多穿过 $L$ 只开体。每组各取一只，记满维交块数为 $Z$。有
$$
             \boxed{Z\le C_{d,c} N^{\lfloor d/2\rfloor}
                                      L^{\lceil d/2\rceil}.}     \tag{2}
$$
对每个维数 $k\ge1$，固定 $k$ 维平面上有公共开点的这些选择满足以 $k$ 代 $d$ 的同型界。常数与组数无关。

确实，按第 2 节操作并保留每个原有满维交块的开点见证。在交块的一个顶点上，由至多 $d$ 只体的紧面确定该点。其余各组在开部含该点的体至多一只。只须对 $1\le r\le d$ 求 (1) 之和，再乘每份选择的常数种紧面组合即可。截面版本先限制到所给平面再用 (2)。

还可用 (2) 的右边控制原交块的全部单形数。使上述缩小和扰动逐次趋于零。每个扰动交块的任一顶点只涉及至多 $d$ 只原体，紧面数至多 $dc$，每个顶点的旗标数有常数界。按上一段计入所有顶点的重数，用完整旗标划分。对每个原满维交块，选定的开见证在所有充分靠后的交块中保持。原交块的每个开点在充分靠后也都在相应扰动交块中。取单形的收敛子列，有限个闭极限盖住整个交块，去掉低维单形后由稠密性仍覆盖。不同满维极限单形的开部仍不交。因此所述总数有效。

这个单形总数估计不等于逐截面的开穿越数。若组数为 $b$，每只原交块至多有 $bc$ 张面。用普通旗标细分时，每块可用 $(1+b)^{O_d(1)}$ 只单形（$c$ 固定）。也可直接对原交块用 1169 以额外的多项式规模换多对数直线穿越数。两种用法都要把各自的代价计入。

<a id="english"></a>

## English proof

The polytopes may overlap arbitrarily. Shrink them towards interior points before independent perturbations. Keep a chosen open witness for each original tuple and all perturbed closures inside the old interiors. Hence the line bound is preserved. At a vertex of an intersection, if a face of codimension at least two occurs, choose its polytope and descend by at least two dimensions. Otherwise use the bound just proved for $d-1$ active polytopes. Their facets determine a line entering the last active polytope. Remaining members contain the vertex in their interiors. This proves (1).

For an arbitrary number of internally disjoint families, only the at most $d$ active members at a vertex need be chosen. The other open memberships are unique within their families. This gives (2). The same argument counts vertex incidences after perturbation. The number of incident facets per vertex is bounded, so flag triangulations and a compactness limit give the same total size bound.
