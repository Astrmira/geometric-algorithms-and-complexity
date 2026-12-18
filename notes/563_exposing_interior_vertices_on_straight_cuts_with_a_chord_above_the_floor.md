# 563　先沿直线露出内部顶点，折棱穿过多少次只进对数

2026-12-18 · [English proof](#english) · [逐片比较](334_tilted_maxima_and_removing_interior_constraints.md#main) · [相对同调秩](332_paths_between_marks_and_the_remaining_homology_rank.md#main) · [真折棱与局部密度](561_local_fillings_by_the_shorter_of_chord_length_and_switch_density.md#local)

<a id="main"></a>

## 1　只在下界上提出弦条件

用 334 的紧直边曲面。每个分支有边界，开部有单圈平面邻域。取连续分片仿射的下界 $b$、上界 $u\ge b$，上界在内部局部凹。红三角剖分表示 $b$，上界沿边界的每条红边仿射，允许 $u>b$ 在边界上。假设 $u$ 的真正折棱都是开部在内部、两端在边界的互不相交直段，端点列入红图边界顶点。两图在空间的正厚开体积不重叠。写

* $M$ 为红三角形数加真实折棱条数再加二，$X$ 为红边与这些折棱在同一扇区内的普通横穿数；
* $s$ 为 $b$ 的内部峰数，允许任意仿射倾斜。$j=\sum_U(\beta_1(U)-1)_+$，$\gamma$ 为各分支亏格之和。

选择任意一批内部红边，构成图 $\Gamma$。只在原边界和至多 $r$ 个内部指定点处准许端头、转弯、分叉或横交。其余每个经过的内部红顶点都恰有两条相反的选中射线。按边界与指定点分为直链 $[a,c]$。若有点虽直通也指定，可在此打断。没有全由未指定点组成的闭直链。要求对每条链在其所有红顶点处
$$
              b((1-t)a+tc)\le (1-t)u(a)+tu(c),\qquad 0\le t\le1 . \tag{1}
$$
线性插值保证在整条链上成立。特别地，$b$ 沿链仿射就足够。用 $h$ 计不在 $\Gamma$ 上的内部红顶点数。允许 $\Gamma$ 为空。

**定理 1。** 取 $2\le q\le M$，记
$$
 L=\log_2(2+X/M),\qquad l=\log_2(2+q),\qquad
 B=\sqrt{\gamma M}+M/\sqrt q .
$$
两层间的正厚部分可用内点不交的四面体填满，用量
$$
       \boxed{\displaystyle
       O\left(M+(s+r+j+B)(L+l)+h\,l\right).}                     \tag{2}
$$
若红三角形本来每分支至多 $q$ 只，或直接取 $q=M$，可以置 $B=0$。特别地，盘上无峰时，若有一批内部互不相交、两头在边界的直链满足 (1) 并经过全部内部红顶点，则只需 $O(M)$ 只四面体。这里一条链可穿过任意多条真实折棱。所有链加起来的红蓝横穿数甚至可以是二次的。

<a id="roof"></a>

## 2　把整条链当成一个边界段

先在原红剖分中按 [336 第 2 节](336_separator_hierarchies_below_a_concave_roof.md#mesh) 切 $O(B)$ 条小边，把三角形按未切开的公共边分成每组至多 $q$ 只的连通组。无需分隔时不切。把这些边全加到 $\Gamma$，并指定它们的全部内部端点。若一个端点落在旧直链上，相应直链在此分开。条件 (1) 在每条子链仍然成立，因为 $u$ 在旧链上凹，子链两头的 $u$ 值都不低于旧弦。在新加的单条红边上，由 $b$ 仿射自动成立。新增内部指定点数为 $O(B)$。

沿并图切开，按扇区记。对每一片，先在**不要求**中间面高于 $b$ 的条件下作 [334 引理 2](334_tilted_maxima_and_removing_interior_constraints.md#simplify) 的删星。确切地说，以 $u$ 为起点，以充分低的常数作临时下界，固定原外界点、结点和仍在片内的原峰。这里原外界点指原曲面上的全部红边界顶点，结点指图在边界和指定点处的分段点。略去每条开直链中间的边界分点，逐片所得高度为 $w$。在直链两岸都是同一条端点弦，故接回后连续。每片内 $w$ 局部凹，沿自身边界各段仿射。整片 $w\le u$。裂缝的内端点固定，扇区即使有整圈角也按边界扇区处理。

由 (1)，切开后的每个红边界点都有 $w\ge b$。片内旧峰保持上界值。对**保有全部旧红分点**的每片应用 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main)，得 $w\ge b$ 处处成立。这里不在 $w$ 的剖分中恢复直链上省掉的点。接回后 $w$ 有 $O(M)$ 只三角形，内部顶点数至多 $s+r+O(B)$。每个切开片的三角形数至多为片内旧三角形数的常数倍，因所用顶点来自原红图且可逐片用欧拉公式。切开前后按扇区的入射次数合计仍为 $O(M)$。

<a id="upper"></a>

## 3　先填上层，接回的链内点不留为顶点

对上层 $w\le z\le u$，以接回的 $w$ 三角形作底格，蓝色只画 $u$ 的真正折棱。特殊角数为 $O(M)$，内部特殊点至多 $s+r+O(B)$。普通横穿数为
$$
                           O(q(M+X)).                              \tag{3}
$$
确实，每条真折棱先按原红图分段，真横穿、红顶点和沿红边重合的端点合计只需 $O(M+X)$ 段。每段在一只旧三角形或其一条边中。它遇到的 $w$ 三角形只来自该旧三角形所在片，沿切边时至多取两侧。每片共有 $O(q)$ 只。直段在同一只三角形的投影内至多横穿其三边各一次，允许图册的整体投影重叠。接点本身的普通横穿另按每点常数计。

逐分支用 [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main)、[330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 和 [334 第 3 节](334_tilted_maxima_and_removing_interior_constraints.md#cost) 的末步。每个分支第一圈最多付本分支规模的对数，因两图的实际横穿数至多是该规模的平方。合计为 $O(M)$。其余秩总和不超过 $H=s+r+j+O(B)$。用对数的凹性合并，费用为
$$
            O\big(M+H\log_2(2+q(M+X)/H)\big)
                 =O\big(M+H(L+l)\big).
$$
这里 $H=0$ 时略去该项，且 $H\log_2(1+M/H)=O(M)$。省掉的内部点对于上层确实不算特殊点。即使一条真折棱恰在这样的旧点横穿一条直链，它在新图中仍是普通横穿。

<a id="lower"></a>

## 4　再填下层，同一批点已经在各片的边界上

在 $b\le z\le w$ 中把切开的片分别处理。每片只含 $O(q)$ 只两图三角形，$w$ 只在未露出的峰处可能有内部顶点。所有片的内部顶点数合计 $O(h+s)$。设 $j'$ 为切开后各片第一同调秩超出一的正部之和，则
$$
                            j'\le j+r+O(B).                        \tag{4}
$$
沿一条内部小边开缝时，若已有一端在边界，首圈以上的总秩不会增加。若两端都在内部，至多增加一。每个切口图分支从原边界或一个指定点出发，沿生成树依次张开，再打开非树边。因此两端原先都在内部的第一刀至多每个不通外界的图分支一次，每个这样的分支必有一个内部指定点。上述单刀规则也可由欧拉公式得到，见 [330 第 3 节](330_opening_exceptional_faces_without_paying_for_every_hole.md#slit)。

在各片再次用 330、332 和 334 的末步。第一圈仍只付逐片线性费用。其余对数为 $O(l)$，因为两图开三角形对数是 $O(q^2)$。得到 $O(M+(h+s+j+r+B)l)$。与上层相加得 (2)。沿共同分界只需高度相同，四面体面网格可不同。$\square$

<a id="scale"></a>

## 5　可用的尺度

取 $q=\min\{M,\lceil(2+L)^4\rceil\}$，有
$$
               O\big(M+\gamma L^2+(s+r+j)L+h\log_2(2+L)\big).     \tag{5}
$$
这里用 $\sqrt{\gamma M}L\le (M+\gamma L^2)/2$，达到 $q=M$ 时不作额外切割。对 $h=0$，界中不再有边界的迭代对数。对一般 $h$，还可与 [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main) 取小。关键在能否用很少的内部指定点同时经过很多顶点。只在每个顶点分别找到一条短直线，尚不保证能这样做。

<a id="english"></a>

## English proof

Use the compact surface setting of 334, with boundary on every component, single-turn planar neighborhoods in the interior and disjoint positive open volumes in space. The continuous piecewise affine lower function $b$ is given on a red triangulation. The upper function $u\ge b$ is locally concave inside and affine on each red boundary edge. Its genuine folds are disjoint straight segments from boundary to boundary with open parts inside. Their endpoints are red boundary vertices. Equality of the functions on the boundary is unnecessary.

Let $M$ be two plus the numbers of red triangles and genuine folds, and $X$ the ordinary crossings of red edges with genuine folds on the same sheet. Write $s$ for the number of interior tilted peaks of $b$, $j=\sum_U(\beta_1(U)-1)_+$ and $\gamma$ for total genus.

Take a graph $\Gamma$ of interior red edges. Ends, turns, branches and crossings are allowed on the original boundary and at $r$ designated interior vertices. Other visited interior vertices have exactly two opposite selected rays. Break at the boundary and the designated vertices to get straight chains $[a,c]$. A closed straight chain without such a break is impossible. Require
$$
             b((1-t)a+tc)\le (1-t)u(a)+tu(c)
$$
at all red vertices on each chain, hence throughout. In particular an affine restriction of $b$ suffices. Let $h$ count interior red vertices missed by the graph.

**Theorem.** For $2\le q\le M$, put $L=\log_2(2+X/M)$, $l=\log_2(2+q)$ and $B=\sqrt{\gamma M}+M/\sqrt q$. There is a filling by tetrahedra with disjoint interiors of size
$$
                     O(M+(s+r+j+B)(L+l)+h\,l).
$$
If each component already has at most $q$ red triangles, in particular for $q=M$, set $B=0$. On a disk without peaks this is linear if disjoint proper chords along red edges satisfy the inequality and cover all interior red vertices. Quadratically many crossings with the folds are allowed.

**Intermediate height.** By the dual separators of 336 §2 cut $O(B)$ red edges to leave connected groups of at most $q$ red triangles. Skip this step if unnecessary. Add these edges to $\Gamma$ and designate their interior endpoints. Subchains still satisfy the condition since $u$ is concave along the original chain and the new endpoint values lie on or above its old chord. The condition on a newly added individual red edge holds by affinity of $b$.

Cut along the union, separating sectors. On each piece perform the simplification in 334 Lemma 2 starting from $u$ with a sufficiently low constant temporary lower bound. Keep all original red boundary vertices, the breakpoints of the chains and the original peaks still in the interior. Omit intermediate boundary subdivisions of the straight chains. The resulting surface $w\le u$ is locally concave on each cut piece and agrees on both banks of a chain with the chord of the two prescribed endpoint values. Slit tips in the original interior are kept, even for a full-angle boundary sector.

At every boundary vertex of the original red triangulation on each cut piece, the chord condition gives $w\ge b$. Interior peaks have kept their upper values. The comparison principle of 334 Theorem 1 on the original red triangles with all their subdivisions now gives $w\ge b$ everywhere. There is no need to restore the omitted points in the triangulation of $w$. After regluing, $w$ uses $O(M)$ triangles with at most $s+r+O(B)$ interior vertices. Each piece uses linearly many triangles in its own old triangle count by Euler's formula and the retained vertex set.

**Upper layer.** Use the reglued triangles of $w$ as base cells, with only the genuine folds of $u$ in blue. There are $O(M)$ special corners and at most $s+r+O(B)$ interior special points. The ordinary crossing count is $O(q(M+X))$. Split the genuine folds at the old red diagram, using the transverse crossings, red vertices and overlap ends. This gives $O(M+X)$ subsegments. Each is in an old triangle or on one of its edges, so it sees only $w$ triangles from one piece or from the two sides of that edge. Each piece has $O(q)$ triangles. It crosses each straight side at most once, even with global projection overlap. Crossings exactly at the split points add at most constantly many per point.

Use 332, 330 and the final cell filling of 334 §3 componentwise. One cycle per component costs at most the logarithm of the component size up to constants, since the crossing count is at most quadratic in that size. This totals $O(M)$. For the remaining ranks sum the concave logarithmic costs, with total rank at most $H=s+r+j+O(B)$. The result is
$$
               O(M+H\log_2(2+q(M+X)/H))=O(M+H(L+l)).
$$
Use $H\log_2(1+M/H)=O(M)$, omitting the rank term at zero. The suppressed vertices are absent in this layer. A true fold crossing a straight chain transversely at one of them still gives an ordinary crossing.

**Lower layer.** Now keep the pieces apart between $b$ and $w$. Each uses $O(q)$ triangles. Only unexposed peaks can be interior vertices of $w$. Over all pieces the two meshes have $O(h+s)$ interior vertices. The sum of excess first Betti numbers is at most $j+r+O(B)$. Indeed opening an edge with an endpoint on the boundary cannot increase this sum. Opening one with both endpoints inside increases it by at most one. Open each cut graph component from the original boundary or a designated vertex, following a spanning tree before its remaining edges. At most one first cut per component disjoint from the old boundary needs the latter charge, and each such component has a designated interior vertex. These elementary Euler characteristic rules also apply to slits, as in 330 §3.

Apply 330, 332 and the terminal filling of 334 again. The first cycle on each piece still costs only linear size. The remaining logarithms are $O(l)$ since the local triangle-pair count is $O(q^2)$. This gives $O(M+(h+s+j+r+B)l)$, proving the theorem. Only the common heights need to agree at the interface. $\square$

Taking $q=\min\{M,\lceil(2+L)^4\rceil\}$ gives
$$
                O(M+\gamma L^2+(s+r+j)L+h\log_2(2+L)).
$$
Indeed $\sqrt{\gamma M}L\le (M+\gamma L^2)/2$. There is no iterated logarithm on the boundary when $h=0$. In general one may also take the better of this and 387 when its boundary conditions hold. Short local witnesses at individual vertices alone do not ensure a cover with few designated interior points.
