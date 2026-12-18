# 523　两端在代数零集上的单面问题，只需一张凸弧的内区

2026-12-18 · [English proof](#english) · [固定二阶导数比的量](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main) · [单面加法合并](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) · [首末接触](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#mark)

<a id="main"></a>

## 1　从包络到单面

给 $n$ 条平面闭线段，真交点一般位置，无端点在其他段上，允许同支撑上的段有正间隔。按边界游走数任一指定面的有向边侧，桥边可计两次。用 [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#main) 的 $\Psi$，记
$$
              C_D(n)=\Psi(n)+\mathcal A(\min(n,D)).
$$

**定理 1。** 若所有端点都在同一个次数至多 $D$ 的非零实二元多项式的零集上，则指定面有向边侧数为
$$
                             O(n C_D(n)).                           \tag{1}
$$
常数绝对。这里 $\Psi$ 针对二阶导数比最多八的图，可在本定理中进一步限制为代数次数最多 $D$ 的这类图。和 [515](515_endpoints_on_a_common_plane_curve_and_the_extreme_contact_interval.md#main) 相比，单面允许绕过端点，仍有一个待估计的 $\Psi$ 项。

<a id="disk"></a>

## 2　连接边界上两段不同弧时费用线性

**引理 2。** 一批直段在某个拓扑闭圆盘内，每条的开部在盘内，两端各在边界上两段互不相交的弧之一，分别一端。各段至多相交一次，端点互异，只有横穿。则它们在整个平面上任何一个面的复杂度为 $O(n)$。

**证明。** 将盘送到矩形，两段端点弧分别放在左右边。在盘内两条弧线恰在两端上下次序反转时相交。在右边外接一条带，将现有的上下次序用相邻对换排成左端次序的逆序。只交换尚未相交的对，每对至多一次，例如按目标次序逐个消去逆序。各相邻对换在带内逐次作一次横穿。这样全部曲线两两恰有一次横穿。把两端拉到大圆上的对径位置，在边界按对径识别，即得到射影伪直线排列。

在原矩形左边沿端点画一条附加伪直线，每条曲线与它横穿一次。可把左边延长成矩形外侧的一条截线，在添加的空白区接到大圆的上下对径点。右边改作同样的一次独立测试，使用原右边，位于新增对换之前。由[手册第 5 章定理 5.4.16](https://page.math.tu-berlin.de/~felsner/Paper/pseudol.pdf#page=19)，两次测试的带复杂度合计线性。

原平面的外面在盘内只能使用贴着原边界的面。上下两段没有端点的空白边界也通到左右端的间隔。各处在盘内的边侧都由上述两次带之一计到，靠近端点另付线性费用。其余任何一个面不通盘外，边界在完整排列的一个面上，复杂度也线性，见同页定理 5.4.17。这里盘外延长只用于估计盘内的边侧，既有横穿并未移动到盘外。$\square$

<a id="pieces"></a>

## 3　每条原段至多只需常数片

一般旋转使段非竖，按 [389 §3](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices) 分列，各开列的实根是严格凸、严格凹或仿射的简单图。每条段按以下方式分开。

* 横区间内有列界时，只在第一次与最后一次遇列界处分开，允许重合。两界之间的中段按两根竖线分组，可跨过任意多列，用引理 2。剩下端部若非空，各从一张图到一根列界。用这一张图的其他接触点再切。除仿射重合情形外至多另有一处。图到列界的一段，开部在图的一侧，仍用引理 2。
* 两端在同一开列时，只看两张端点图与支撑的接触，各至多两次。相邻接触来自不同的图时，开段在两图之间，用引理 2。若两端同图，或上一步得到同图上的一片，就按该图的弦处理。
* 某片在一段仿射图上时，按这条支撑自身分组，费用线性。

这里列界上的原端点直接按列界处理，不必给它指定图。引理 2 所用的盘可在所有用到的弧段外作截断。对图到列界的一类，按在图的上方或下方分组，有限多端点分别处于图和竖线，有必要时可在角处沿竖线的一侧把边界弧稍加延长。更具体地，在距列界足够近、已越过所有组内横穿和图端点的位置，另用一根竖线收尾。末端都是互不交的短尾，去掉后再接回不改变组内边界游走。这也处理图在列界无有限极限的情形。

同一严格凸图上的弦在图的上方，严格凹时纵向反射。弦外面在图内侧的边侧都来自贴图的面。确实，延长完整支撑，在图的开上方只留下原来各弦的开部。可先取包含全部端点的紧横区间，再向外留一点空余，故从外面越过盘边的路径总能在不碰弦的条件下走到原图。若面本身有界，则是完整直线排列的一只凸格。由 522，该组使用 $s$ 条弦时成本 $O(s C_D(s))$。

<a id="merge"></a>

## 4　切点的处理

上述各组只按列、列界、所用图和所在侧别命名，至多 $(D+1)^{O(1)}$ 组。为了应用 348，可在每个新增切点取极小开缺口。若切点正好是原真横穿，每个切点至多遇一个这种横穿，把它列入例外。丢去所有旧有向边侧中紧邻这些点的常数项以及直接含有切点的边侧，合计 $O(n)$。其余旧边侧仍在开缺口后的参考面上，因为旧到达路径都在，且其两个端顶点仍将它界定成一整条边。

在每一单组内，原片的开部都在所用盘内，终点在边界上。新切点若造成同组两片在边界有公共端点，在取缺口后它们已分离。可以在原小邻域中把它们接到边界的两个相邻位置，按内侧次序接，不增加任何横穿。此举只在末端延长悬边，不改变交点与各面的边侧数。故可用引理 2。对同图弦的情形，也可以直接沿严格凸图把重合端点分开，顺序取为不使对应短尾相交的顺序。足够小的移动保持其他所有交点和无交关系。相邻共线片有正缺口时适用 348 的同支撑约定。

把 [348 定理 1](348_fractional_face_combination_with_an_additive_cost_per_segment.md#main) 用于全部 $O(n)$ 条带缺口的片，逐组用以上单面界。新增量为 $O(n\mathcal A(D))$。取一般三阶界与之较小者，得 (1)。$\square$

<a id="english"></a>

## English proof

### Arbitrary polynomial endpoints on a single arrangement face

Use the normalized inner-zone quantity $\Psi$ from [522](522_reducing_algebraic_inner_zones_to_an_absolute_curvature_ratio.md#english) and put $C_D(n)=\Psi(n)+\mathcal A(\min(n,D))$.

**Theorem.** If all endpoints of $n$ straight segments lie on the zero set of a nonzero real bivariate polynomial of degree at most $D$, any one arrangement face has $O(n C_D(n))$ directed edge sides, counting both occurrences of a bridge. Assume ordinary proper crossings and no endpoint on another segment. Separated segments on a common line are allowed. The constant is absolute. Here $\Psi$ can be restricted to algebraic graphs of degree at most $D$ and second derivative ratio at most eight.

**Two boundary arcs.** Suppose the open segments lie inside a topological disk with one endpoint on each of two disjoint boundary arcs and all endpoints distinct. Map to a rectangle with the two arcs on its left and right sides. A pair crosses precisely when its order reverses. Beyond the right side use adjacent swaps to reach the reverse of the original left order, swapping each still uncrossed pair once and no other pair. Extend to antipodal positions on a large circle and identify antipodes, obtaining a projective pseudoline arrangement.

Use one additional pseudoline along the original left side, crossing all curves once, and in a separate application use the original right side before the added swaps. Each test extends through the empty margins to top and bottom antipodes. By the [pseudoline zone theorem, Theorem 5.4.16](https://page.math.tu-berlin.de/~felsner/Paper/pseudol.pdf#page=19), both zones together have linear complexity. In the disk the original exterior face uses only cells incident to the original boundary. The empty top and bottom margins also lead to intervals of the two tested sides. These incidences are covered by the two zones, with at most linear extra endpoint cost. A cell not reaching the boundary is a cell of the completed arrangement and has linear complexity by Theorem 5.4.17 there. This proves the linear bound for any one face in the two-arc case.

**Pieces.** Rotate to avoid vertical inputs and use the columns of [389](389_polynomial_partitioning_of_direct_switches_by_original_edges.md#slices). In every open column the real root graphs are strictly convex, strictly concave or affine.

* For a segment meeting column boundaries, cut only at its first and last such contacts, possibly coincident. Group each nonempty middle segment by the two vertical lines it joins, using the two-arc bound. Each remaining end piece runs from a graph to a wall. Cut at any further contact with that graph, at most one unless the line lies on it. The piece from graph to wall stays on one side of the graph and has the two-arc bound.
* If both endpoints are in one open column, split only at contacts with the endpoint graphs, at most two contacts per graph apart from affine coincidence. A piece joining distinct graphs lies between them and has the two-arc bound. A piece returning to one graph is a chord.
* Group pieces on affine graphs by supporting line, at linear cost.

An original endpoint on a column boundary counts as a wall contact. For graph-to-wall groups separate the two possible sides of the graph. One may move the terminal wall slightly into the column past no crossings or graph endpoints of the group. This just shortens disjoint final tails, and allows the disk to be bounded even if the graph has no finite limit at the old wall. All other groups use finite arcs by truncating outside the relevant endpoints.

For chords on one strictly convex graph, the open epigraph contains exactly the open chord portions of their complete lines. A bounded face is a convex cell of the line arrangement. The exterior face uses the portions of cells incident to the graph. Indeed, any escape through a sufficiently large truncation of the epigraph can be continued back to the graph beyond all chords. Reflect vertically for a strictly concave graph. Apply 522 for a bound $O(s C_D(s))$ on a group of $s$ chords.

**Splits.** Use tiny open gaps at new cuts. A cut at an old crossing accounts for only constantly many adjacent directed sides. Also set aside sides containing a cut, for a total of $O(n)$ exceptions. Every remaining old side still belongs to the enlarged reference face and retains its endpoints as arrangement vertices.

In a two-arc group coincident boundary endpoints from cutting can be separated along the boundary in the order of the approaching tails. After gaps have been made this just extends pendant edges locally without adding crossings. For chords of one strictly convex graph separate shared endpoints directly on that graph in the noncrossing order for the corresponding tails. Small moves preserve all other incidences and crossing orders. The single-face bounds thus apply to the gapped pieces as well.

There are $O(n)$ pieces and $(D+1)^{O(1)}$ groups specified by columns, walls, graphs and sides. Apply [348](348_fractional_face_combination_with_an_additive_cost_per_segment.md#english) with additive cost $O(n\mathcal A(D))$. Taking the smaller estimate with the ordinary order-three bound proves the theorem. $\square$
