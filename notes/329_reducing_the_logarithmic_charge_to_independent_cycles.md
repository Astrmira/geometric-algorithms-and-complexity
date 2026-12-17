# 329　只让独立回路承担分层填充的对数

2026-12-17 · [English proof](#english) · [圆盘](328_linear_roof_filling_on_quadrangulated_disks.md#main) · [非对称费用](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) · [先前统一界](309_exact_spatial_subdivisions_with_an_additive_triple_term.md#exact)

<a id="main"></a>

## 1　目标与参数

取 [328 §1、5](328_linear_roof_filling_on_quadrangulated_disks.md#geometry) 的四边形、配对、直通条件与上下界，放宽圆盘条件。允许有孔、有把手、多张连通片，投影仍可重叠。顶点处只粘合相邻扇区，内点周围恰好四角各占一个象限，这里指两条横穿直线分出的四个角域。设有 $F$ 个方格，$P$ 条未配对小边。

每过一条蓝边继续前行所得的极大列为一只凸四边形。事实上沿红侧边一直向前，不会闭合，粘合时两个角分别补成平角。两列沿每一段极大竖缝相接就连一条边，经过内点时继续，遇到边界顶点就断开。设此多重图有 $v$ 个顶点、$e$ 条边、$c$ 个连通分支。记
$$
          \beta=e-v+c=c-\chi,\qquad
          \Lambda(F,\beta)=\beta\log(2+F/\beta),\quad
          \Lambda(F,0)=0 .
$$
第二个等式由 [328 §2](328_linear_roof_filling_on_quadrangulated_disks.md#tree) 的同一欧拉计数得到。无需曲面有全局方格坐标。竖缝连续处在真实平面中沿直线严格前进，所以没有闭缝。列不能与自身沿侧边配对。每列有两条露出的蓝端边，故 $2v\le P$。

**定理 1。** 把上界降低到各原列上仍连续凹、仍不低于各自凸下界的高度。所取出层的四面体数与终态仿射片数之和可以做到
$$
                    \boxed{O(P+\Lambda(F,\beta))}.               \tag{1}
$$
跨原来配对的红边允许最后出现不同的单侧值。保留下来的蓝缝及原有蓝边界上的高度不变。仍按 [328](328_linear_roof_filling_on_quadrangulated_disks.md#geometry) 的空间内部不交条件解释输出。不同分支可分别代入 (1) 后求和。下面在费用中把沿 $q$ 条小边开缝记为 $q$，周长增加 $2q$。

<a id="trees"></a>

## 2　剥去树，切断折返

**树的费用。** 树分支按 328 处理。对含圈分支，反复剥掉度不超过一的顶点，取留下的二核。每组被剥去的连通列恰由一条接触连到二核。沿此处切开，在树的一侧得到一只圆盘。若接触长为 $a$，从这 $a$ 条小边作基边向圆盘内走，按 328 §3 得到 $a$ 条彼此不同的远端边，都是切开前的边界。所有树的切口之和至多 $P$。这里不按剥除轮次逐次切开。

**少数分支列。** 在二核标出度数至少三的所有列。在全为度二的每个连通分支内另标一列。标出的列数和它们的度数之和都是 $O(\beta)$，因为二核中
$$
            \sum(\deg-2)=2(\beta-\#\{\text{含圈分支}\}) .
$$
其余列沿标出列之间的度二路径排列，两端可落在同一标出列上。没有中间列的直接接触也允许。

**折返。** 若一个未标列的两条接触都在同一侧，把两条都切开。它们的长度之和至多该列高度，可由另一侧已经暴露的边界支付。用切前的度和侧同时做出所有这种决定，共需 $O(P)$。在被切断的路径上，剩下的片段或已游离，或只连一个标出列。前者是盘，后者依旧用树的费用再切开一次，按此时的总边界 $O(P)$ 收费。此处不必反复对残图取二核。余下只有标出列以及 $O(\beta)$ 条完整路径。每条路径的中间列都从一侧进入，从另一侧出去。

<a id="through"></a>

## 3　把整条路径缩成一个矩形

一条路径有 $k\ge1$ 个中间列，列高 $l_1,\ldots,l_k$ 以小边计。断开看两个终端，沿这串列把横行编号对齐。这只是一条开链，即使两端接在同一列也无需绕圈编号。接触区间依次为 $I_0,\ldots,I_k$，长度 $w_0,\ldots,w_k$。第 $i$ 列的行区间同时含 $I_{i-1}$ 和 $I_i$。该列未参加这些接触的两侧小边都已露出。写
$$
          S=\sum_{i=1}^k(2l_i-w_{i-1}-w_i),\qquad
          J=\bigcap_{j=0}^k I_j,\qquad L=|J|.
$$
把区间视为连续的单位行集合。若公共部分为空，取 $L=0$。从左端起逐个求交，加入 $I_i$ 时损失至多 $l_i-w_i$ 个原有行。从右端同理。所以
$$
                     (w_0-L)+(w_k-L)\le S.                    \tag{2}
$$

沿两端不在 $J$ 中的接触切开。若 $L=0$，整条路径已经是一只盘。否则只保留 $k$ 列 $L$ 行的贯穿矩形，沿其上下两条横边再切至多 $2k$ 条小边。被切下的上下部分均由若干子路径组成，每个连续分支为盘。的确，同一侧的相邻残列只能经原接触与该侧行区间的交相连，仍是一个区间。所有路径的 $S$ 之和不超过当时总周长，所有 $k$ 之和至多 $v$。故在整个过程中，切缝总长及切下各盘的总周长都是 $O(P)$。所有这些盘可直接用 328。

<a id="protect"></a>

## 4　保护每条旧列，不必保护每条旧竖线

将每只贯穿矩形暂作**一个**底格，连同每个标出列，剩下 $O(\beta)$ 个凸四边形。保留的格间接触也是 $O(\beta)$ 个。只在角点和接触端点作固定标记。每个格的两条横边现在视作未配对边，高度沿其仿射。竖侧边可成对也可露出。内点的蓝折线穿过配对竖边时仍由两边相同的仿射式接续，若两面恰共面就不是真折线。所有非普通角除固定点外只需计露出边界上的折点。故 [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) 的参数满足
$$
                  R=O(\beta),\quad H=O(P+\beta),\quad X=O(F)
$$
只在有剩余格时使用本式。这里没有把露出竖侧上的每一个折点都当作固定点。

对每格 $D$，以原四个抬高角点凸包的**下壳**作 308 的辅助凸下界。它不高于原始 $u$。由 308，付 (1) 的费用后，剩下各格的凹上界 $w_D$ 在四角仍等于 $u$。于是
$$
                     u\ge w_D\ge V_D,
$$
其中 $V_D$ 是同四点的上壳。每段被压缩的旧列在 $D$ 中都是四角落在两条横边上的凸四边形，而 $V_D$ 在横边上等于 $u$。这就保证 $V_D$ 在每一段上不低于**它自己的**旧下界。辅助下壳本身不必有这个性质。308 的每一步都只取去高于最终高度的部分，所以确实不会穿过旧下界。

再把 $w_D$ 降到 $V_D$，沿 $V_D$ 的至多两个仿射区分开，取锥只需与 $w_D$ 片数同阶的费用。将 $V_D$ 限制回每条旧列，每段至多两片，所需段数为 $O(P)$。所有横向切开处都保留了原高度，故在每条原列内仍可凹地接回。至此连同所有已去掉的盘得到 (1)。$\square$

**量的意义。** 如 $F\gg P$，只要 $\beta\log(2+F/P)=O(P)$ 就够线性。用 $\log(1+P/\beta)\le P/\beta$ 即可。图中一条接触可以非常长，所以任取一个生成森林后沿其余边直接切，并不能推出这个结论。

<a id="english"></a>

## English proof

**Theorem.** Keep the quadrilaterals, straight continuations, gluings and height hypotheses of [328](328_linear_roof_filling_on_quadrangulated_disks.md#geometry), allowing several components, holes and handles. Split sectors touching only at a point. At interior vertices the four angles fill the four sectors of a transverse crossing. Write $F$ for the number of faces and $P$ for the number of unpaired unit edges.

Join across blue edges into vertical columns. Each is an embedded convex quadrilateral by straight continuation and successive gluing. Its red sides advance strictly on real lines. Join columns by one graph edge per maximal interval of contact through interior vertices. With $v$ columns, $e$ contacts, $c$ components and Euler characteristic $\chi$, put $\beta=e-v+c=c-\chi$. The count in [328 §2](328_linear_roof_filling_on_quadrangulated_disks.md#tree) gives the equality since no straight seam closes. A column has no self-contact and has two exposed horizontal ends, so $2v\le P$.

One can lower the ceiling, leaving it concave and above the given convex floor in each original column, at a total cost in tetrahedra and remaining affine pieces of
$$
                O(P+\beta\log(2+F/\beta)).
$$
The second term is zero for $\beta=0$. Retained horizontal seams and original horizontal boundary edges keep their heights. Final one-sided values at red seams may differ. The spatial disjointness convention of 328 applies. One can sum this bound componentwise.

**Pruning.** Tree components are disks. In each cyclic component take the 2-core. Every removed tree has just one attachment. Cut all these attachments at once. An attachment of length $a$ faces $a$ distinct original boundary edges in its tree disk, by using it as base in 328 §3. Thus the total cut length is at most $P$. A cut of length $a$ adds $2a$ to the perimeter.

Designate all vertices of core degree at least three and one vertex of each all-degree-two component. The number of designated vertices and the sum of their degrees are $O(\beta)$ by summing $\deg-2$ in the core. The other vertices lie on paths between designated ones, possibly returning to the same vertex. Direct contacts are allowed. At every undesignated vertex with both contacts on one side of its column, cut both. Their lengths sum to at most the exposed length on the opposite side. Make all these decisions simultaneously, at total cost $O(P)$. Each broken path leaves segments attached to at most one designated vertex. Detach them as above at cost linear in the current perimeter. No further recomputation of the core is needed. There remain $O(\beta)$ whole paths with their intermediate columns entered and left on opposite sides.

**Compressing a path.** Align the unit row coordinates down a path of $k\ge1$ intermediate columns of heights $l_i$. Treat the two terminal occurrences separately, even when attached to the same designated vertex. The successive contact intervals $I_0,\dots,I_k$ have lengths $w_j$, with $I_{i-1}$ and $I_i$ contained in the row interval of column $i$. Put
$$
         S=\sum_{i=1}^k(2l_i-w_{i-1}-w_i),\qquad
         J=\bigcap_{j=0}^k I_j,\qquad L=|J|.
$$
Measure lengths by unit rows. In the running intersection from the left, adding $I_i$ loses at most $l_i-w_i$ rows. Apply the reverse argument from the right to get
$$
                       (w_0-L)+(w_k-L)\le S .
$$
Cut the two terminal contacts outside $J$. If $L=0$ this detaches a disk. Otherwise retain the full $k$ by $L$ rectangle and cut at most $2k$ more edges at its horizontal sides. Each detached piece above or below it is a disk. The contact of consecutive residual columns on either side is still an interval when nonempty, giving subpaths. The sum of $S$ is bounded by the current exposed perimeter and the sum of $k$ by $v$. Thus all cuts cost $O(P)$ and the detached disks have total perimeter $O(P)$. Apply 328 to these disks.

**Protecting the original floors.** Treat each retained rectangle as one base cell, together with the designated columns. There are $O(\beta)$ quadrilaterals and contacts. Fix just the corners and the contact endpoints. Horizontal sides are unpaired and affine. At interior crossings on a paired side the same two planes continue across, or there is no true fold. All further exceptional fold endpoints are on the exposed boundary. For this nonempty remainder the parameters of [308](308_charging_roof_complexity_once_in_a_two_color_atlas.md#main) satisfy
$$
                       R=O(\beta),\quad H=O(P+\beta),\quad X=O(F).
$$
Exposed vertical sides may carry many nonfixed bends.

Use as auxiliary convex floor on each cell $D$ the **lower** hull of its four lifted corners. It is below the original ceiling $u$. The result of 308 gives concave ceilings $w_D$ at the stated cost, retaining the corner heights. Hence $u\ge w_D\ge V_D$, where $V_D$ is the upper hull of the same four points. Each original strip portion has its four corners on the horizontal sides of $D$, where $V_D=u$. Thus $V_D$ dominates the individual convex floor on every such portion. The auxiliary lower hull itself need not do so. All volume removed by 308 lies above the final height, so the individual floors are respected throughout.

Lower $w_D$ to $V_D$ by coning separately over the at most two affine regions of $V_D$, at cost linear in the number of facets of $w_D$. Restore the $O(P)$ individual strips by restriction, with at most two pieces per strip. At all horizontal cuts equality with the original ceiling gives concave gluing inside each original column. This proves the theorem. In particular $\beta\log(2+F/P)=O(P)$ suffices for linear cost, using $\beta\log(1+P/\beta)\le P$. $\square$
