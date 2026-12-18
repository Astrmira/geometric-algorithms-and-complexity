# 629　连闭层也没有标记原边，一步冲突可从旧矩形的四条直边读出

2026-12-18 · [English proof](#english) · [两岸](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#main) · [按矩形降面](328_linear_roof_filling_on_quadrangulated_disks.md#geometry) · [一般曲面](583_alternating_two_thinnings_and_paying_for_short_relative_curves.md#main)

<a id="main"></a>

## 1　把没有体积的一列删掉

用 628 的 $P_Q$。每一端分别看，沿新加的横线将各排分为小排。一小排称一列，沿红边方向排列的小格数称列长。只保留列长至少二的列，称为长列。上端的真高度为 $U$，$P_Q$ 的上沿为 $b$。一列 $D$ 对应的闭层为
$$
             Z(D)=\{(x,z):x\in D,\ b(x)\le z\le U(x)\}.
$$
下端翻转。沿蓝边只在同列中配对，沿红边取 628 中仍在场的配对。顶点按相连的扇区记录。

**定理 1。** 所得四边形曲面总边界小边数 $P$ 满足 $\mathbb E P=O(N)$，$N=r^2+mp^3$。在每一长列上有
$$
                     Z(D)\cap e=\varnothing
                    \quad\text{对所有 }L\text{ 的原边 }e.      \tag{1}
$$
非相邻处允许投影交叠。在该曲面上作任意一份从单行矩形到单列矩形的拆并序列，只许沿红线拆开或跨整条蓝边合并，最终将每列合为一块。令 $V_K$ 为矩形 $K$ 的真实四角上凸壳。每次取旧高度与新高度之间的部分，则每步只用常数只凸多胞体，每只支撑数有常数界。连同 628 中的凸包，这些部分给出分割。

集合 (1) 使用了闭层。特别地，标记原边也不能藏在作过一次操作后新露出的仿射面上。

<a id="closed"></a>

## 2　证明闭集结论

由 621、626，$b$ 在各列上是四个真实角点的上壳。单格列两层相同。删去单格列至多露出两条新红边，蓝边本来就已切断。原来的排数和选线数的期望为 $O(N)$，结合 628 得边界数。每条新露出的蓝边在本列一侧都已取真实高度。新增的红边若邻接已删的单格列，不要求本岸也在整段上取等。

长列的两条闭红侧边均避开本格侧面的所有 627 分点。事实上，一小格的闭红边若含分点，两端凡是可继续到同排下一格的蓝线全在 627 的前两次换面内。故这只小格被从两头截出，自成一列。横线端点本就是一次变化时，这里用到从分点算起的第二次。上、下端独立。

若一条标记原边接触 $Z(D)$，由 [628 第 2、5 节](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local)，它只能在投影边界接触，而且接触高度至多为 $b$。排的横线除两个端点外均在开投影中，带格的原终端是例外。对后一种，若长列达到了带格的原终端，它的红侧边会含原投影角，已被上段排除。故只剩在红侧边高度**恰为 $b$** 时的接触。

横穿红侧的原边接触已在 628 列为分点。若原边沿这一侧投影，它在本闭侧面所占闭区间的端点也全为分点。所以若在长列上接触，整条长列红侧都在此区间内部。其上原边高度为仿射式 $h_e$，有 $h_e\le b$。$b$ 在这条直侧上是两端的真上角线性插值。若在两端之一相等，就在该处接触真上沿。此处若非该原边与另一真支撑的交点，真上沿必须由本边自身给出。后者在没有分点的区间上是仿射的，不能有长列的内部换面。两个端点处都严格低于 $b$，故全段严格低于 $b$，矛盾。这就证明 (1)。

<a id="sweep"></a>

## 3　每个中间状态仍在这些闭层里

两色的配对具有 328 的直通性。跨红边是相同仿射式，跨蓝边是同一格的凹折线。由逐行再逐行带合并，任何矩形块投影为一只无重叠的凸四边形，$U$ 在上面连续凹，且其两条蓝外边沿同一高度直线贯通。单行的 $V_K=U$。在与原长列相交的每一条小带上，$V_K$ 在其四角达到真实高度，故在该带不低于四角上壳。小带的蓝边在本列的蓝横线上，整列上壳 $b$ 在本列红侧为仿射。

为严格得到 $V_K\ge b$，还要比较这两个上壳，单用四角不等式对一般凹函数不够。沿**整列**看，$V_K$ 在小带内凹。将它与两头余带的 $U$ 拼起来，跨两条接缝仍凹，因在接缝上等于 $U$ 且内部不超过 $U$。这个整列凹函数在整列四角仍取真高度，故不低于 $b$。因此
$$
                         b|_D\le V_K\le U
                     \quad\text{在每个所遇原列内}.              \tag{2}
$$
不要求相邻原列的 $b$ 在红侧同步。

沿红线拆分时新增两角都在旧蓝外边上。跨蓝边合并时两个旧块沿缝在真实高度拼成凹函数。故两种操作都只降不升。将新块按其至多两张仿射片分开，在每片上取到旧凹高度之间的凸体。旧高度也只有常数片，按 204 第 3 节即可。不同投影层在一般竖线上使用互不重叠的区间，所有满维闭体覆盖由稠密性得到。任一序列到达单列分段状态后，可以逐次跨列内蓝缝合并，直至高度正是 $b$，额外步数不超过终态块数。$\square$

<a id="sides"></a>

## 4　冲突从旧边界读，且会向前追溯

一只矩形 $K$ 的四条直边指 $V_K$ 在投影周界上的四条空间边，两条蓝边沿真折线或终端，两条红边是**直弦**。设 $J(K)$ 为接触这四条闭线段之一的实际三角形标签集。定义 $\Gamma(K)$ 为接触 $V_K$ 整张图的实际三角形标签集。这里用闭接触，允许同面。

**定理 2。** 只看 $L$ 中的标签，有 $\Gamma(K)=J(K)$。对任何一步，若旧矩形为 $K_1$，或为 $K_1,K_2$，则
$$
 \begin{split}
 &\{\text{进入本步取出部分开内部的标签}\}\cap L\\
 &\qquad{}\cup
       \bigcup_{\text{新块 }K}(\Gamma(K)\cap L)
              \ \subseteq\ \bigcup_{\text{旧块 }K} (J(K)\cap L). \tag{3}
 \end{split}
$$
仅指本次涉及的块。余下输入只要其三条边避开本次所用各列的闭层也同样成立。

**证明。** 一张三角形若碰到 $V_K$ 的某片，从接点沿三角形平面与该仿射片的交线前进。在一片三角形中可以向一端走到外侧边，因至多一条边为内部对角线。重合时在片内选直线即可，在对角线上沿它走也可。由 (1)、(2)，不能在到达前离开真实三角形。故必碰四边之一。

现取本步取出体内或新图上的实际三角形接点，投影为 $x$，高度 $h(x)$。若已在旧图上则已得。否则
$$
                           V_{\rm new}(x)\le h(x)<V_{\rm old}(x).
$$
取含 $x$ 的新图仿射三角片。该片的三个角都在旧图上。在其中一个角 $v$ 上必有 $h(v)\ge V_{\rm new}(v)$，因为 $h-V_{\rm new}$ 在片上仿射。沿 $xv$，始终有 $h\ge V_{\rm new}$。不晚于 $v$ 就会第一次达到旧图。沿路旧图连续，合并时也如此。到此为止都在 (2) 的闭层内，故始终在真实三角形上。再用上一段得到 (3)。$\square$

在整份序列中，一张满足避边条件的三角形若进入一次取出体，沿 (3) 可以向前追溯到一只**初始单行**的真实边界。它在中间可以出现多次。该结论只给传播方向，没有把右端名单在所有步骤的平方和估计出来。

<a id="check"></a>

## 5　有限复算

[有理数程序](../experiments/verify_marked_columns_and_old_sides.py)枚举 625 两层十叉树的 2,048 份状态，核对 1,548 次删样后沿真实支撑读到的折点。在 9,997 对开凸包内相交的混合截面中，925 对在触及两侧以前遇到真实上沿，9,072 对贯穿两侧。对贯穿对在不同侧、不同候选横线作检查，有 11,541 次须沿旧区间端点另找一根见证横线。628 的截短列还检查到 23 次由低端失去不等式而记入旧名单的例外。

程序另核对 72 次蓝边合并、72 次红线拆分。按新旧仿射片公共部分作严格半平面裁剪，正面积的测试截面在两类操作中分别有 1,965 次和 1,669 次，都能从旧矩形的四条空间边读到。这项测试用完整仿射面。实际有限三角形在闭层内不会把截痕截短，依据是定理 1 和定理 2 的沿线证明。

<a id="english"></a>

## English proof

Split the chains of 628 at all selected crossbars. Call each resulting chain a column and keep only columns of at least two affine quadrilaterals. Use the surviving red pairings and pair blue edges only inside each column. Separate sectors at vertices. Treat the upper end first, with true height $U$ and hull height $b$ of $P_Q$. Reflect at the lower end.

**Theorem 1.** The expected number of boundary edges is $O(N)$. For every remaining column $D$,
$$
                   Z(D)=\{(x,z):x\in D,\ b(x)\le z\le U(x)\}
$$
is disjoint from every original edge of $L$, even as a closed set. A schedule from one-row rectangles to one-column rectangles, splitting on red lines and merging across entire blue sides, fills these layers at bounded polyhedral complexity per operation, with one final merge per remaining column subdivision if necessary.

**Proof.** By 621 and 626 the height $b$ is the upper hull of the four true corners on each column. Single-cell columns have no volume. Their deletion exposes at most two red edges apiece. The counts in 628 and the initial chain count give the boundary estimate. A newly exposed red edge next to a deleted column need not have zero thickness on the retained side.

No closed red side of a remaining column contains a mark from 628. Indeed if a small closed red edge contained one, its two bounding blue edges, whenever internal to a chain, would both be among the first two changes in 627. That quadrilateral would be a single-cell column. This includes a mark at a change.

By 628 marked original edges can touch a closed cell only over its projected boundary and no higher than $b$. In a retained column only the red sides need inspection. An original band terminal would put projected corners on the red sides, which has already been excluded. Transverse contacts are marked. An edge projecting along a side occupies a closed interval with marked ends there. If present over the column, it is thus present along the whole red side. Its affine height is bounded above by $b$, affine there. Equality at either end means contact with the true upper limit, a marked edge-face event unless the edge itself supplies the limit. In the latter case this limit stays affine throughout the unmarked interval, impossible with an internal change. Thus the inequality is strict throughout.

The straight continuation rules of 328 hold. Each rectangle $K$ projects injectively onto a convex quadrilateral by assembling rows and then row strips. The true upper height is continuous and concave with straight blue outer sides. Write $V_K$ for the upper hull of the four true corners. On a single row it equals $U$. On the part of any column it spans we have
$$
                                 b\le V_K\le U .
$$
For the lower comparison, glue $V_K$ restricted to this strip to $U$ on the rest of the column. The two blue cuts have equality to $U$ and the replacement is concave and bounded above by $U$, so the glued function is concave. Its values at the four full-column corners are still the true ones. This proves the comparison without any assumption on matching lower heights across red sides.

A red split uses new corners already on the old blue sides. At a blue merge the old heights glue concavely at true height. Hence both moves only lower the height. Over each of at most two affine triangles of the new roof, the region up to the old concave roof is a bounded-complexity convex polytope. Final merges within columns attain exactly $b$. On generic verticals the used intervals are disjoint in their interiors, and finite closed coverage follows by density. $\square$

**Theorem 2.** Let $J(K)$ count labels meeting the four closed straight spatial sides of $V_K$ as a set, and $\Gamma(K)$ those meeting the whole graph. The red sides are secants. Restricted to $L$, these two sets coincide. In one operation the labels of $L$ entering the removed volume, together with those meeting any new graph, all belong to the union of the old $J(K)$ of that operation. This also holds for any label whose edges avoid all the closed layers used in that operation.

**Proof.** From a triangle contact on an affine piece of $V_K$ follow the intersection line to the piece boundary. In at least one direction it reaches an outer side, since at most one side of the piece is an internal diagonal. For a coincident plane choose a line, and on the diagonal follow it if needed. The triangle cannot end along this path, by closed-layer avoidance.

Now suppose an actual triangle meets the new graph or the volume removed. At the projection $x$ of this point, unless already on the old graph,
$$
                          V_{\rm new}(x)\le h(x)<V_{\rm old}(x).
$$
All three vertices of the new affine triangle containing $x$ lie on the old graph. At some vertex $v$, $h(v)\ge V_{\rm new}(v)$ by affinity. Along $xv$ the plane stays at least as high as the new graph and reaches the continuous old graph no later than $v$. Until then the segment stays in the closed layers and hence on the actual triangle. Apply the preceding argument on the old graph. $\square$

Thus a conflict of an edge-avoiding label can be traced back to a true boundary of an initial single row. This is a direction of propagation. The number of repetitions in different operations still needs control.

The [exact checks](../experiments/verify_marked_columns_and_old_sides.py) include 2,048 depth-two tree states, 9,997 mixed pairs meeting in raised hulls, and 144 rectangular moves. All 3,634 positive-area plane hits in the removed layers had old boundary witnesses. The move checks use full planes. The proof above supplies the finite-triangle extension.
