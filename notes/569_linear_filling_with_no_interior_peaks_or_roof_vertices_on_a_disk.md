# 569　无下层峰、无上层内点的盘只需线性个四面体

2026-12-18 · [English proof](#english) · [边界扇形](568_trimming_boundary_fans_at_the_outermost_blue_crossbar.md#main) · [同时选高](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) · [直链分层](563_exposing_interior_vertices_on_straight_cuts_with_a_chord_above_the_floor.md#main)

<a id="main"></a>

## 1　不按边界反复计费

在 334 的紧直边曲面上给定红色分片仿射下界 $b$ 和蓝色分片仿射上界 $u$，$b\le u$，$u$ 在内部局部凹，沿边界每条红边仿射。各分支有边界，内部投影局部单层，允许远处的投影重叠。可在边界统一两图的分点。用 $M$ 记两图三角形总数加二，$z$ 记蓝图内部顶点数。指定 $s$ 个内部红顶点，包含 $b$ 减去任意仿射函数后所有可能的严格局部极大点。记
$$
      \beta=\sum_U\beta_1(U),\qquad j=\sum_U(\beta_1(U)-1)_+ ,
$$
其中 $U$ 遍历连通分支。填充按图册计，实际空间应用要求所填开体积没有重叠。不要求公共面上的三角网格相同。

**定理 1。** 两层之间正厚部分的闭包有内点不交的四面体填充，大小
$$
 \boxed{\displaystyle O\big(M+ z\log_2(2+M)
                        +(s+j)\log_2^2(2+M)\big).}               \tag{1}
$$
特别在盘或圆环上，若 $z=s=0$，则费用线性。允许任意多的内部红顶点、任意多的边界拐角及二次多的普通红蓝横穿。上界沿外边界不必等于下界。

### 使用的填充估计

在一片或多片上，上层局部凹，下层逐三角形仿射，两图合计 $a$ 只三角形、$v$ 个内部顶点，第一同调总秩 $g$。可付
$$
                       O(a+(v+g)\log_2(2+a)).                   \tag{2}
$$
这就是 [334 第 3 节](334_tilted_maxima_and_removing_interior_constraints.md#cost) 的交叠论证。底格用下层三角形，两图叠加后仅内部顶点和拓扑进入 [332 的秩](332_paths_between_marks_and_the_remaining_homology_rank.md#main)，开三角形相交对至多 $a^2$，用 [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 后逐格取锥。沿公共边重合时只在图顶点分开。特别在盘上两图都没有内点时，(2) 线性。

<a id="chords"></a>

## 2　一次切开所有两头到边界的红边

先从一个原连通分支出发，下文暂用该分支的 $M,s,z,\beta$，写 $l=\log_2(2+M)$。在一轮开始时两图总规模记为 $a$，蓝内点数记为 $z'$，红内点数记为 $k$。保留的指定点仍至多 $s$。下述各步不增加第一同调总秩。先在所有连通片中同时进行。

沿开部在内部而两头在边界的全部红边切开。按 [334 引理 2](334_tilted_maxima_and_removing_interior_constraints.md#simplify) 在各片下降蓝图，保住红边界顶点和仍在内部的指定点。新面在每条切边上为端点弦，支配仿射的 $b$，在片内由最大值原理支配 $b$。接回后得到连续的较低面。它在母片中至多有 $s$ 个内部顶点，切边全无内部端点。三角形数为 $O(a)$，因为切开片上的保留点来自原红剖分，按片用欧拉公式。对接回后的上层用 (2)，费用
$$
                         O(a+(z'+s+\beta)l).                     \tag{3}
$$
这里并未沿这些红边真的截断旧上层的全部三角形。之后只在新面以下将各片分开。记新的上界仍为 $u$。边界分点可与红图一致，且新面逐片局部凹。切口只复制边界点，没有新内点。将单个三角形组成的片直接按 (2) 填完。其余片满足 568。

<a id="tip"></a>

## 3　外片、侧边和尖部分开处理

按 [568](568_trimming_boundary_fans_at_the_outermost_blue_crossbar.md#main) 切下外片。这次实际沿切线把上下两图限制到各片。两图分别限制的总规模为 $O(a)$。外片都是盘，红图无内点，蓝图内点合计至多 $s$。直接用 (2) 填完所有外片，费用为 $O(a+s l)$。以下只处理余部。

**第一步，删去侧边的多余蓝分点。** 用 568 的 $O(k+\beta)$ 个边段，保留所有切口端点和分开的扇区角。在原红边的侧段上 $b$ 仿射。在尖部的底 $CD$ 上 $u$ 仿射，$b$ 可有许多折点。按 334 的删星方法，以充分低的临时下界把 $u$ 降到 $w$，只保留这些边段端点和余部内仍在的指定点。故 $w$ 在每段上取原上界端点弦。侧段由 $b$ 仿射得 $w\ge b$，在 $CD$ 上由 $w=u$ 得同一不等式。在仍未删除任何红辐条的剖分上用 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main)，得 $w\ge b$ 处处成立。切开只产生边界点，故原指定集仍足够。余部在 $w$ 以上的体积按 (2) 只付 $O(a+(s+\beta)l)$。$w$ 的三角形数只有 $O(k+\beta)$，因为内点至多有原来 $k$ 点中的指定点。

**第二步，删去尖部底边的多余红分点。** 每个尖部 $ACD$ 整体作为一片，其他部分沿红边切成单三角形。腰上的邻扇切点保留，非外三角形必要时据此先细分。应用 [381 定理 1](381_removing_lower_vertices_without_creating_tilted_maxima.md#main)，以上一步的 $w$ 为上界，同时选高得到 $b'$。$CD$ 在余部外边界上，$w$ 沿它仿射，开底没有任何保留切口在此终止。因此在尖部内不再需要从 $A$ 指向开底分点的辐条。这里用的是 381 允许略去的直行外边界点。余部即使其余顶点需要同时抬高，接回后的 $b'$ 也没有指定集以外的峰。$b\le b'\le w$，且 $b'$ 与 $w$ 沿余部边界等高。

每个尖部是一个无内点的盘，$b'$ 在其中局部凹。于是 $b$ 和 $b'$ 之间在尖部按 (2) 线性填满，在单三角形内直接填满。总费用 $O(a)$。按 568 的腰部计数，$b'$ 也只用 $O(k+\beta)$ 只三角形。其内部顶点都来自旧内点。这样，外片已经全部支付，余下两图都只有 $O(k+\beta)$ 只三角形，下一轮不会再为原来的长边界付费。

<a id="iterate"></a>

## 4　真正缩减内部点数

在余部取 $k_f$ 为未指定的内部红顶点数。若 $k_f\le s+\beta$，直接用 (2) 结束。否则未指定内点中有至少固定比例两两不共三角形。确实候选间的边组成简单图，因投影方向给定后，从内点出发的直边唯一。封住各边界圈后总亏格至多 $\beta/2$，故诱导边数 $O(k_f+\beta)=O(k_f)$，贪心即可，见 [382 第 2 节](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#select)。

对这些点用 [381 第 4 节](381_removing_lower_vertices_without_creating_tilted_maxima.md#star) 删星、抬高和填充。整轮费用为 $O(k+\beta)$，不要求各星度数有界。上界 $w$ 不变，指定集外仍无峰，红图不增大。下一轮自由内点数至多为本轮开始时自由内点数的固定比例。边界等高，分点可保持一致。蓝内点数至多 $s$。

轮数 $O(l)$。若 $a_i$ 是第 $i$ 轮开始时的两图规模，$f_i$ 是自由内点数，则 $a_0\le M$，$a_{i+1}=O(f_i+s+\beta)$，且 $f_i$ 几何递减。因而 $\sum_i a_i=O(M+(s+\beta)l)$，所有局部规模均为 $O(M)$，上面各式确可统一用 $l$。只有第一轮付 $z l$。合计得到
$$
                       O(M+z l+(s+\beta)l^2).
$$
对各原分支用自己的规模求和。每分支至多一个额外同调单位，乘本分支规模的对数平方也至多线性。因此得到 (1)。每步的降面、抬面或分片都只沿共同高度或竖直侧面相接，开体积不交。$\square$

这个结论仍保留对拓扑和严格峰的损失。[216](216_superlinear_cover_below_a_concave_roof.md#result) 的下界使用很多严格峰。

<a id="english"></a>

## English proof

Consider the compact straight surface of Note 334 with nonempty boundary on every component and a locally one-sheeted planar projection in the interior. A red triangulation carries a continuous piecewise affine floor $b$, a blue one a continuous, locally concave piecewise affine roof $u\ge b$. The roof is affine on each red boundary edge. Refine the boundary subdivisions to agree. Write $M$ for the total triangle count plus two, $z$ for the number of interior blue vertices, and mark $s$ interior red vertices including every strict local maximum of $b$ after any affine tilt. Set $j=\sum_U(\beta_1(U)-1)_+$ over connected components.

**Theorem.** The closure of the positive-thickness part between the two graphs admits a filling by
$$
                 O\big(M+z\log(2+M)+(s+j)\log^2(2+M)\big)
$$
tetrahedra with disjoint interiors, counted on the surface. For a spatial application the open volumes must have no multiplicity. Face-to-face conformity is not required. In particular a disk or annulus with $z=s=0$ admits a linear filling even with arbitrarily many interior floor vertices.

We use the following consequence of Notes 330, 332 and 334. If the two triangulations have $a$ triangles, $v$ interior vertices in total and total first Betti number $g$, then a locally concave upper graph and a trianglewise affine lower graph give a filling of size
$$
                         O(a+(v+g)\log(2+a)).
$$
Indeed the relative rank is at most $v+g$, only $O(a)$ special corners occur, and there are at most quadratically many crossings. Use the lower triangles as cells and cone in each cell after the reduction. We refer to this as the filling estimate.

**One round.** Start on a single original component and use $M,s,z,\beta$ for its data, $\beta$ its first Betti number and $l=\log_2(2+M)$. At the start of a round let $a$ be the current total size, $z'$ the interior blue count and $k$ the interior red count, summed over all current pieces. The total first Betti number will never increase.

Slit along all interior red edges joining boundary vertices. On each piece simplify the roof by Note 334, retaining the red boundary vertices and interior marks. On both copies of each slit the result is the same endpoint chord and dominates the affine floor there. The maximum principle gives domination throughout. Reglued, the new lower graph has at most $s$ interior vertices and $O(a)$ triangles by Euler's formula in the pieces. The filling estimate **before separating the pieces** costs $O(a+(z'+s+\beta)l)$ between the two roofs. We never subdivide the original upper graph along all these slits. Separate the pieces below the new graph. All slit endpoints were already exposed. Finish isolated triangles directly. The other pieces have no interior red edge between boundary vertices.

Apply Note 568, now actually restricting both graphs. The separate restrictions have total size $O(a)$. The caps are disks without interior red vertices and together have at most $s$ interior blue vertices. Fill them immediately for $O(a+s l)$. On the remainder perform the following two operations in order.

1. **Remove the excess blue side vertices.** Use the $O(k+\beta)$ sides from the fan lemma. Retain their endpoints including sector corners and all surviving interior marks. Simplify the roof with a temporarily low constant floor as in Note 334. The new graph $w$ takes the endpoint chord on each side. On red sides the floor is affine, and on a blue base $CD$ the previous roof is affine and hence unchanged. Thus $w\ge b$ on the boundary, including all red subdivisions. Use the maximum principle on the old red triangulation, still including all tip spokes. No new interior floor vertex has been created. This proves $w\ge b$ everywhere. The filling estimate above $w$ costs $O(a+(s+\beta)l)$. The graph of $w$ uses only $O(k+\beta)$ triangles.
2. **Remove the excess red base vertices.** For Note 381 leave each tip $ACD$ as one piece and slit the rest into individual red triangles. Retain any cut positions on the legs, subdividing neighbouring triangles if needed. The open base of each tip is on the exterior boundary of the remainder, has affine upper height $w$, and contains no endpoint of a retained slit. Note 381 therefore permits omitting all its straight-through subdivisions. The simultaneous height choice gives $b\le b'\le w$ with no new unmarked peaks after regluing. The new floor agrees with $w$ on the boundary and is locally concave inside each tip. The region between the two floors costs $O(a)$ by the filling estimate on each tip, where neither triangulation has interior vertices, and by direct filling on the single triangles elsewhere. Only constantly many vertices per tip or other triangle remain, by the bound on leg subdivisions. All interior vertices of $b'$ come from the previous floor.

The remaining two graphs thus have size $O(k+\beta)$. Let $k_f$ be the number of remaining free interior red vertices. If $k_f\le s+\beta$, use the filling estimate to finish. Otherwise the graph induced on these free vertices is simple by local projection and has $O(k_f+\beta)=O(k_f)$ edges by Euler's inequality after capping the boundaries. Take an independent set of size at least a fixed fraction of $k_f$. Remove their stars by Note 381, Section 4. This costs $O(k+\beta)$ in total, regardless of the maximum degree, preserves the peak condition and does not increase the red size. The roof is unchanged. The boundary subdivisions can still agree.

**Summation.** The number $f_i$ of free interior vertices at the start of round $i$ decreases geometrically. The next size is $O(f_i+s+\beta)$ and the next blue interior count is at most $s$. There are $O(l)$ rounds, so all sizes are $O(M)$, their sum is $O(M+(s+\beta)l)$, and the original $z l$ is paid only once. This gives $O(M+z l+(s+\beta)l^2)$. Sum using the original component sizes. One Betti unit per component costs at most linear size even with the squared logarithm. This proves the theorem. $\square$
