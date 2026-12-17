# 461　两条出口直线把单面上的交点限制到端点附近

2026-12-18 · [English proof](#english) · [删段后的像](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#image) · [先前的分列](388_localizing_envelope_switches_in_columns_and_vertical_bands.md#main) · [用于全部切片](462_localizing_direct_and_lateral_switches_at_true_edges.md#main)

<a id="main"></a>

## 1　不必把线段在每条测试线上截开

给平面 $n$ 条一般位置的闭线段、一张排列面 $F$ 和至多 $D$ 条测试直线，$D\ge1$。在 $F$ 闭包中的不同真横穿点 $v$ 上，考察任一条定义段 $a$。若从 $v$ 沿 $a$ 的两个方向到相应端点的**两条开段**各自横穿至少一条测试线，称 $(v,a)$ 可检出。两边可以用不同测试线。记 $\mathcal A(t)=1+\alpha(\lceil t\rceil+2)$，沿用 [326](326_balanced_groups_and_unavoidable_envelope_switches.md#main) 的归一化。

**定理 1。** 可以在看过排列和面以后选测试线。总有
$$
        \#\{(v,a)\text{ 可检出}\}
                   =O\big(n\mathcal A(\min\{D,n\})\big).           \tag{1}
$$
支撑相同而有正间隔的线段也允许。若测试线避开端点及真交点，删掉所计交点后，余下每处交点的两条定义段**各有至少一个端点与交点在同一开室**。只须把没有端点同室的那一条计入 (1) 即可，另一条不受限制。

还有一个版本。可给每条段分别指定要检出的交点和两条出口线，使指定点在这两条线之间，从每端走向任一个指定点都先穿过该端的出口线。若带有内侧选择的出口线对合计只有 $g\ge1$ 种，(1) 中可以把 $D$ 换成 $g$。这时同一支持段的全部指定点须共用一对。

<a id="zone"></a>

## 2　出口相同的一组只有线性多个像

只说有指定点的段。对每条段从两端向内各找第一次与测试线横穿的位置，若有并列任选。所有可检出的点严格位于两位置之间。两条出口线各取包含这些点的开半平面，两者交为 $W$。同一对开半平面的段组成一组 $H$。对每条 $a\in H$，以 $\ell_a$ 表其支撑，则
$$
                \varnothing\ne W\cap\ell_a\subset\operatorname{relint} a.
                                                                    \tag{2}
$$
这也直接适用于指定出口的版本。故在 $W$ 内只画 $H$，效果与画这一组的**完整直线**完全相同。组内不会有支撑重合。可先一般微动测试线，保留所有指定位置的严格不等式及 (2)。这里横穿点、端点都只有有限个。

固定 $F$ 内一点 $o$，删到 $H$ 后仍用含 $o$ 的面。其在 $W$ 内出现的有向边侧数是 $O(|H|)$，只计与 $W$ 有开部交的边侧。事实上，对 $W$ 内面的一般点，在删段后的面内走向 $o$。直到第一次离开 $W$ 都不可能越过组内任何完整直线。于是其完整直线排列格或者含 $o$，或者接触 $W$ 的一条边界直线。路径可在面内微动，保证横穿边界且避开角。若 $o$ 落在某条完整直线或边界上，可改取一般参考点。单只格只有 $O(|H|)$ 条边，至多两条边界直线的带也只有 $O(|H|)$ 条边，见[平面直线排列的带定理](https://www.cosy.sbg.ac.at/~held/teaching/compgeo/cg_study.pdf#page=64)。每条完整直线排列边在凸域 $W$ 内只余一个区间，故像的数目满足所称上界。这里即使 $W$ 无界也不增加一次穿越无穷远线的计数。

<a id="sum"></a>

## 3　回到原面只付一次附加项

在原面每个指定交点沿所计段取一条贴着该面的入射有向边侧。它在 $W$ 内有正长部分，一条边侧最多被取两次。至多有 $g$ 个非空组，先用 [350 定理 1](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main) 取 $b=g$，在全表选一次标记。所有未标记的边侧合计 $O(n\mathcal A(g))$。

在组 $H$ 中取被用到的已标记边侧集合 $Q_H$。由 350 式 (2)，
$$
              |Q_H|\le|\operatorname{Im}_H Q_H|+5|H|+8n/g .
$$
每个像仍在 $W$ 内有开部，故第一项由第 2 节控制。各组互不重叠，求和得 $O(n)$。合并未标记项即得指定出口版。普通情形中 $g\le \min(n,4D^2)$，且 $\mathcal A(4D^2)=O(\mathcal A(D))$。没有可检出位置时直接成立。$\square$

**紧性。** 对 $D$ 足够大，取 $s=\min(n,\lfloor D/2\rfloor)$。在同一个小矩形中放 $s$ 段的[下包络例](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main)，使端点与见证横穿的横坐标不同。逐个端点，在该端与本段最靠近它的见证之间各放一条竖线。至多 $2s$ 条竖线可以检出全部见证。沿竖向平移复制 $\lfloor n/s\rfloor$ 份到互不相交的水平带，同用原来的竖线。每个见证下方都能走到本带内低于整份线段的空水平条，再向右到无穷远，故全部见证接触共同的外面。微动保持全部严格关系，补齐的段放在远离这些路径的地方。因此足够大的 $n,D$ 下最坏值为 $\Theta(n\mathcal A(\min\{D,n\}))$。

<a id="english"></a>

## English proof

In an arrangement of $n$ segments, fix one face $F$. Choose $D\ge1$ test lines, possibly after inspecting $F$. Count a crossing $v\in\overline F$ on a defining segment $a$ if each open subsegment from $v$ to an endpoint of $a$ crosses some test line transversely. There are
$$
                O(n\mathcal A(\min\{D,n\}))
$$
such pairs. Collinear pieces separated by a positive gap are allowed. For generic tests, every remaining crossing has an endpoint of **each** defining segment in its own open chamber.

From each endpoint of a segment with counted crossings take the first transverse hit of a test line. Choose for each of these two lines the open side containing all counted crossings on the segment. Group segments by the resulting pair of halfplanes. Their intersection $W$ contains the counted positions in that group. Every supporting line of a group $H$ meets $W$ in a nonempty interval contained in the relative interior of its segment. One may prescribe exit lines per segment directly, subject to these strict conditions. Let $g$ count the nonempty groups. With ordinary tests $g\le\min(n,4D^2)$. Small perturbations of the exit lines preserve the required strict separations.

Restrict to $H$ and keep the face of a fixed generic reference point of $F$. The number of its directed edge sides meeting $W$ in relative interiors is $O(|H|)$. Indeed, in $W$ the group agrees with its supporting lines. Follow a path in that face from an interior point in $W$ to the reference point. The full line cell of the starting point contains the reference point or reaches one of the two boundary lines at first exit. Paths may avoid corners. The planar [zone theorem](https://www.cosy.sbg.ac.at/~held/teaching/compgeo/cg_study.pdf#page=64) bounds the total size of both zones by $O(|H|)$, and a single additional cell has at most $|H|$ edges. Intersecting a full line edge with $W$ gives at most one interval. This argument also works in an unbounded wedge.

Charge each pair to an incident directed edge side of $F$ along the specified segment, at most twice per side. Use the common marking of [350](350_one_set_of_marked_sides_for_all_segment_subfamilies.md#main) with $b=g$ if any group is present. There are $O(n\mathcal A(g))$ unmarked sides. The selected marked sides of $H$ have at most $O(|H|)$ distinct images by the zone argument and at most $5|H|+8n/g$ further occurrences by (2) of 350. Summing gives $O(n\mathcal A(g))$, which proves both forms of the bound.

For sharpness, take the [321](321_a_sharp_lower_envelope_for_segments_starting_on_one_line.md#main) lower envelope on $s=\min(n,\lfloor D/2\rfloor)$ segments. Place a vertical test just inside each endpoint before the first designated crossing on that segment. Translate the construction vertically into $\lfloor n/s\rfloor$ disjoint horizontal bands using the same tests. Each witness has a downward path to an empty strip below the copy but within its band, then a horizontal path to infinity. Thus all witnesses touch the same exterior face. Small generic perturbations and remote padding preserve the construction. This gives the matching lower bound for sufficiently large $n,D$.
