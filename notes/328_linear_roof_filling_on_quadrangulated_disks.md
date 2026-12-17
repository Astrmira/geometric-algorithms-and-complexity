# 328　四边形剖分的圆盘，按边界长度线性填充

2026-12-17 · [English proof](#english) · [两色图册](192_rectangular_patches_in_two_overlaid_subdivisions.md#setup) · [四角高度](193_filling_rectangular_patches_and_exact_cuttings.md#chord) · [带孔的部分](329_reducing_the_logarithmic_charge_to_independent_cycles.md#main)

<a id="main"></a>

## 1　只看小边数，不看面积

取一片由凸四边形沿整条小边粘合而成的圆盘。每个四边形的边依次红蓝交替，粘合边同色且在平面投影中重合，两个面在该边的两侧。每个内部顶点处都是四角围一周，同色对边直通。每对沿小边相接的方格，在这条小边的两端都沿另一颜色的边直通，包括边界上的接点。边界上分开的扇区分别记录。内部经过投影可以在远处自行重叠。记边界小边数为 $P$。称红为竖、蓝为横，只表示组合方向，不限定实际斜率。

一个矩形指组合上为 $a$ 列 $b$ 行完整方格的子块。每条内部网格线须在平面投影中直通，四条外边也须直。允许 $a=1$ 或 $b=1$。考虑两个操作，每次只改一个矩形或相邻两个矩形。

- 沿整段红线把一个矩形分为两只。
- 撤去两只矩形完全共用的整条蓝侧边，合成一只矩形。

**定理 1。** 存在起态和终态及其间的一串操作。起态的每只矩形只有一行，终态的每只矩形只有一列。起态块数、操作数和终态块数之和为 $O(P)$。各步允许一只块的侧边上有别的块的接缝端点。没有在圆盘内部预先设置不可撤掉的孤立障碍。

这里的圆盘条件包括所有配对。若要求把一只内部方格永久隔离，应先沿它的边切开，余下部分可能已经不是圆盘。可比较 [213](213_satisfied_point_sets_in_monotone_roof_layers.md#model)。

<a id="tree"></a>

## 2　整列之间的接触图

先把每格抽象地当作单位正方形。沿公共边向相邻格展开时，把第二格放在公共边另一侧。圆盘上展开无歧义。确实，沿内点的一圈恰有四角，延拓回到原位。穿过小边的两条内部路径在去掉内点后，相差的回路可用这些点周围的小圈和原路折返生成。展开可以重叠，不要求它是嵌入。

将经过横边相接的方格合并为列。沿列直行在展开坐标中纵坐标严格变化，故没有环。相邻两列每沿一个极大连续区间相接就画一条边，保留重边。接触只通过内点合并，一条竖缝若遇到边界顶点即在那里断开。

**引理 2。** 这个接触图是一棵树。

写 $F$ 为格数，$E_h,E_v$ 为两向内部小边数，$I$ 为内点数。列数为 $F-E_h$。接触区间数为 $E_v-I$，因每个内点恰好合并上下两条竖边，且没有闭竖链。图连通，由圆盘的欧拉公式
$$
                    (F-E_h)-(E_v-I)=1 .
$$
故为树。同理可交换横竖。反过来，一组列按树沿各自侧边区间粘合，分开只在点上接触的扇区，就得到圆盘。这可从叶列向外逐条加入，每步沿一个边界闭区间粘上一个圆盘。$\square$

**直边的约定。** 本文使用的成排直边在内部穿过原来的普通点。若一条由同一侧的一排方格给出的直边经过边界点，也要求这两个角在原来的投影中补成平角。这一性质从 [192](192_rectangular_patches_in_two_overlaid_subdivisions.md#setup) 删除例外面或沿普通点开缝时自动保留。对独立给定的四边形圆盘，这就是在取列、取行时使用的直通条件，即每对沿一边相接的方格在这条边的两端都沿同色边直通。

<a id="base"></a>

## 3　从一个基边区间向内走

选一条水平边界小边作基边。递归中基边可是一列连续的水平边界小边，它们相接处各有两个相邻的内角。取向内为上。把从各基边小边出发的整列都取走，称为一片。它们在基边上的次序给出引理 2 中一条简单路径。相邻列从基边起共用一段连续的竖侧边。即使两列都还有方格，接缝也可能在一条狭缝处提前结束，但不能在更远处再次相接。非相邻列之间也没有额外交接。两项都由树性给出。

未取走的每个连通分支仍是一棵列子树，恰沿一段竖侧边与已取部分相接。沿这段切开，取得的分支是圆盘，且只有这段是新露出的边界。用它作为新基边，**交换两种方向**，递归处理。每次至少取走一个方格。

**总长。** 在任一递归圆盘中，除了其基边之外，每条边界小边都是最初圆盘的边界小边。由上面的唯一接触归纳即可。每个基边小边起始的列，其远端一定是原始边界小边，因为在展开坐标中严格走远，不能再碰同一基边。不同列的远端不同，递归各片所占方格也不同。故
$$
              \sum_{\text{全部递归片}}|\text{基边}|\le P .
$$
所有实际切开缝的总长度也至多 $P$。所有片的周长之和因此至多 $3P$，不依赖内部有多少格。

<a id="schedule"></a>

## 4　每片沿行合并，换向时倒放操作

先看基边为蓝、各列向内沿红边延伸的一片。按离基边的层数，列与同层相邻列仍相接的方格组成若干连续行段。第 $j+1$ 层的每个行段都是第 $j$ 层某一行段的子区间，因为向上的过程中列只会结束，接触也只会终止。一片的所有行段数等于其两侧竖直边界小边总数的一半，每个行段恰有两个侧端。

以所有行段为初始矩形。第一层已处理。假设已把每个仍活跃的第 $j$ 层行段所辖范围从底到顶合成一只矩形。为放入下一层，沿红线将这只矩形切到各子行段与其间已终止的部分恰好分开。将每个子行段与正下方的新矩形合并。若某列终止，归入不再活动的矩形。最后把每只终止的矩形沿列界分到单列。每个子行段至多需要两刀和一次合并，最后分列总计不超过基边长度。没有要求在已合并的区域中重新插入蓝线。

基边为红的片，先交换红蓝得出上述序列，然后把序列**倒放**。原来的拆分倒过来恰为撤去物理蓝线，原来的合并倒过来恰为加入物理红线。起态仍是单行，终态仍是单列。各片的永久边界可以从一开始就保留，互不影响。按 §3 的总周长求和，得到定理 1。$\square$

<a id="geometry"></a>

## 5　回到真实高度

给每格一个仿射上界 $u$，沿相接边连续，跨蓝边局部凹，跨红边是同一仿射式。列中的每个竖条给一个凸下界 $l\le u$。竖条指沿红边之间从一条横边到另一条横边的整列，可取所在原凸底格的下界限制。按列处理时不要求各列的下界相同。

**推论 3。** 可以用 $O(P)$ 只四面体降低上界，最后总计留下 $O(P)$ 片上界，若再撤去列内横缝，可令每列至多两片。新上界在每个原列中仍凹，沿所有未跨过的蓝边与原高度相同。列之间允许开缝。若最初各块的三维开内部互不相交，则输出也如此。

**证明。** 所用矩形在原平面上投影为凸四边形。可以依次把方格粘成直行段，再沿整段粘成条带。每次两凸四边形分处一条直边两侧，公共边两端外缘分别直通，故合并后仍是一个凸四边形且无重叠。局部凹性在矩形上给出凹性。

对任一矩形 $Q$，用原始四角高度的上凸壳 $V_Q$ 作为当前上界。它至多两片，低于或等于 $u$，在两条蓝色外边上等于 $u$。单行时恰等于原高度。每条原列在矩形内的带状部分是一个凸四边形，四个角都在两条蓝外边上。于是 $V_Q\ge l$ 在该部分处处成立，见 [193 §3](193_filling_rectangular_patches_and_exact_cuttings.md#chord)。

沿红线拆分时，两个新矩形的角点原来就在旧蓝外边上。旧高度凹，故新高度只会降低。沿蓝线合并时，原来两高度同在公共蓝线上等于 $u$，各自不高于 $u$，故拼起来仍凹。合并后的四角上壳也只会降低。两种操作的旧、新高度均为常数片，两者中间的正厚部分只需常数只四面体，按 [204 §2–3](204_nested_roofs_for_exact_spatial_subdivisions.md#step) 的比较即可。没有发生操作的块不计费。

终态单列矩形沿横缝拼起来仍在原列中凹，因每条保留横缝上的高度始终为 $u$。若一列被若干横缝截成多段，可再降到整列的四角上壳。它在原凸下界之上，沿至多两个仿射区分别取锥，费用线性于该列的旧片数。这一步只撤去列内的横缝，原来就未配对的横边仍等高。各步在每条一般竖线上取出的区间顺次相接，不重不漏。于是全部费用由定理 1 给出。$\square$

<a id="english"></a>

## English proof

**Disk theorem.** Take a disk made of convex quadrilaterals with alternating red and blue edges. Gluings match whole edges in the plane with the two faces on opposite sides. At each interior vertex four corners fill one turn with like colors continuing straight. At either endpoint of a shared edge the two incident sides of the other color continue straight, even at a boundary vertex. Separate sectors meeting only at a point. The projection need only be locally faithful. Put $P$ equal to the number of unpaired unit edges. Write vertical for red and horizontal for blue, irrespective of their directions in the given projection.

A rectangle is a full combinatorial grid, with all its lines and outer sides straight in the projection. There is a partition into single-row rectangles that can be changed into a partition into single-column rectangles by splitting rectangles along full vertical lines and merging pairs along a common full horizontal side. Count both endpoint partitions and all operations. Their total size is $O(P)$. Side subdivisions created by neighbors are allowed. A prescribed permanent obstruction would have to be cut out first and could destroy the disk hypothesis.

**Contacts.** Develop the disk abstractly by putting a unit square in place of each face, passing to the other side on crossing an edge. Continuation around every interior vertex is trivial. Backtracks and loops around those vertices generate all ambiguities of continuation along interior paths, by simple connectivity. The development can overlap itself.

Join faces across horizontal edges into columns. A column advances strictly in one coordinate, so it cannot be cyclic. Draw one edge between columns for every maximal continuous interval of contact on their vertical sides, breaking at boundary vertices. With $F$ faces, $E_h,E_v$ internal edges of the indicated colors and $I$ interior vertices, the graph has $F-E_h$ vertices and $E_v-I$ edges. Indeed every interior vertex joins exactly two successive vertical edges and no vertical chain is closed. Euler's formula gives
$$
                        (F-E_h)-(E_v-I)=1 .
$$
The graph is connected and hence a tree, even counting multiplicities. Conversely a subtree gives a disk after separating sectors, by gluing disks successively along boundary intervals. The same arguments apply with exchanged colors.

**Recursion.** Start from a horizontal boundary edge. In later calls the base can be a contiguous string of boundary edges with two adjacent interior squares at every join. Take all the columns starting inward from these edges. They form a simple path in the contact tree. Each pair of neighbors shares a vertical interval starting at the base. A slit may stop their contact while both columns continue, but the tree forbids their meeting again or any extra contact within the path.

Each component left over is a subtree attached by one vertical interval. Cut along that interval, then recurse on the component with that interval as base, exchanging the two directions. Outside its base the boundary of every recursive disk is original. Indeed removing the path absorbs the old base and only one new interval is exposed per component. For every unit base edge the far end of its column belongs to the original boundary, since the column advances strictly away from the base in the development. These far edges are distinct, including across recursive pieces, whose squares are disjoint. Thus the sum of all base lengths is at most $P$. The cuts cost at most $P$ and the resulting pieces have total perimeter at most $3P$.

**Operations.** In one piece with horizontal base, take maximal connected runs at each successive unit level above the base. Each run at the next level is a subinterval of its unique parent, since columns and contacts can only end. There are half as many runs as vertical boundary edges, by counting the two ends of each run. Start with all the runs. Once a level has been reached, each active run has a rectangle extending from the base through the run. Split that rectangle to separate the child runs and the intervening finished parts. Merge every child into its supporting rectangle. This takes at most two splits and one merge per child. Split all finished rectangles into single columns at the end, at most the length of the base in further operations. For a vertical base interchange the colors and **reverse** this sequence. It then has the required initial and final types and the same two allowed operations. Retain the boundaries between recursive pieces throughout and sum their perimeters.

**Heights.** Suppose the original affine heights $u$ on the faces agree across seams, continue with the same formula across red edges, and are locally concave across blue ones. Each full original column has its own convex floor $l\le u$. One can lower the ceiling with $O(P)$ tetrahedra, leaving $O(P)$ affine pieces in total, concave in each original column. Uncrossed blue seams retain their original values. The two sides of a red seam may eventually differ.

Every rectangle projects injectively onto a convex quadrilateral. First glue each row, then the rows, inductively joining two quadrilaterals on opposite sides of a common full edge whose endpoints become straight angles. Local concavity gives concavity there. Use the upper hull $V_Q$ of the four original lifted corners of each current rectangle $Q$. It has at most two facets, lies below $u$, and agrees with $u$ along the two blue sides. On a single row it equals $u$. Each original column strip in $Q$ has its four corners on those blue sides. Concavity of $V_Q$ and convexity of its floor give $V_Q\ge l$ on the strip.

New corners in a red split are on the old blue sides, so the split can only lower heights. At a blue merge both old ceilings agree with $u$ on the common line and are bounded above by $u$. The one-sided slopes on every transverse line therefore glue concavely. The merged four-corner hull again lies below the old heights. In each operation the layer between the two ceilings takes constantly many tetrahedra by cutting along the new facets as in [204 §2–3](204_nested_roofs_for_exact_spatial_subdivisions.md#step). Final strips glue concavely in each original column by the same slope comparison. If a constant number of final pieces is wanted in each column, lower the concatenated ceiling to the four-corner upper hull of the entire column. Cone over its at most two facets at cost linear in the previous pieces. This last step may remove internal horizontal seams and preserves the original horizontal boundary heights. On generic vertical fibers the extracted intervals are consecutive, with no overlaps or omissions. Disjoint original spatial interiors therefore yield disjoint output interiors. $\square$
