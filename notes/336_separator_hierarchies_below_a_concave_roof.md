# 336　用两个方向的分隔递归，按严格极大点、边界和曲面拓扑付费

2026-12-17 · [English proof](#english) · [仿射倾斜与局部删点](334_tilted_maxima_and_removing_interior_constraints.md#main) · [真实输入上的极值数](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) · [回路填充](330_opening_exceptional_faces_without_paying_for_every_hole.md#main)

<a id="main"></a>

## 1　一个不计全部内部顶点的上界

取 [334](334_tilted_maxima_and_removing_interior_constraints.md#main) 的曲面 $S$、红色底剖分及连续逐红三角形仿射下界 $b$。上界 $u\ge b$ 由另一份相合的蓝色三角剖分给出，在曲面内部局部凹。两色三角形各自在自己的平面投影中非退化。每个内部点只有一圈平面邻域，允许不同地点投影重叠。沿每条红边，含外边，要求 $u$ 凹。各分支有边界。

- $M$ 为两张剖分原来三角形总数加二。$P$ 为两张剖分的边界小边数之和。
- $s$ 为 $b$ 在红剖分内部减去适当仿射函数后可成为严格局部极大点的顶点数。也可多计保护点。
- $\beta=\beta_1(S)$，$\gamma$ 是各分支的可定向亏格之和。相邻三角形的投影在边两侧，自然给出一致定向。

**定理 1。** 从 $u$ 到 $b$ 的正厚区域有四面体填充，费用
$$
  \boxed{O\left(M+P\log^* M+
              (s+\beta+\sqrt{\gamma M})\log(2+M)\right)} .      \tag{1}
$$
$\log^*$ 指迭代二进对数至不超过常数的次数，至少取一。仍按图册计体积，原空间开内部不重叠时输出亦如此。特别在一只圆盘上有
$$
                O\left(M+P\log^* M+s\log(2+s)\right).            \tag{2}
$$
这里用了 $s\log(1+M/s)\le M$。当 $P\log^*M=O(M)$ 且 $s\log(2+s)=O(M)$ 时得到线性填充。对普通边界特别多的底面，(2) 中仍有迭代对数，可与 [331](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main) 的内部顶点界取小。

<a id="mesh"></a>

## 2　按一份剖分分组

先在蓝图加入红色的边界顶点和 $s$ 个保护点。每次在一条边或一个面内加点作局部三角化，不改变高度，总规模仍为 $O(M)$。**没有**在这里画全部红线。为了避免两图的边界分点不同，也可以把蓝色边界顶点加在红边上并细化相邻红三角形，沿用原来的 $b$。原来的邻域函数没有改变，故不产生新的内部严格极值。取 $M_0$ 为足够大的常数倍 $M$，支配各图规模。

对任一颜色单独建立如下分组。图顶点为三角形，整边相邻就连边，最大度三。这张对偶图嵌入把边界补上圆盘后的闭曲面。由 [Hutchinson–Miller 定理 1](https://www.cs.cmu.edu/afs/cs/user/glmiller/www/Publications/Papers/HutchinsonMiller86.pdf#page=2) 删去 $O(\sqrt{\gamma M})$ 个图顶点可得平面图。多分支逐个使用后由 Cauchy–Schwarz 求和。重边可先合并。实际操作只是把这些三角形分别孤立，切开它们的邻接小边，每只至多三条。平面情形跳过此步。

对剩下的图反复用 [Lipton–Tarjan 平面分隔定理](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf#page=1)。一块有 $v$ 只三角形时切 $O(\sqrt v)$ 条边，使余块各至多 $2v/3$ 只，分隔集内三角形各自孤立。一并保留这棵递归树。若在首次不超过 $q$ 只时停，累计切边数至多
$$
               C(\sqrt{\gamma M}+M/\sqrt q).                  \tag{3}
$$
因为在一块内向每只三角形分摊 $O(1/\sqrt v)$，一条分支上 $v$ 按固定比例减小，至停下前总和 $O(1/\sqrt q)$。切的是原图中的边，沿边开缝后分开不再相通的扇区。剩下曲面可以还有把手。这里只用余图平面来继续分组。

<a id="levels"></a>

## 3　不在分隔树的每一层改高度

固定充分大的绝对常数 $q_*$。令 $q_0=M_0$，当 $q_i>q_*$ 时取
$$
               q_{i+1}=\left\lceil(\log_2 q_i)^6\right\rceil .
$$
至 $q_\ell\le q_*$ 时停。令 $l_i=\log_2(2+q_i)$。可令 $q_*$ 大到在每次递推中 $l_{i+1}\le l_i/2$，且两次递推后 $q_{i+2}\le\log_2 q_i$。故 $\ell=O(\log^* M)$。第零层为原来的整张图。第 $i\ge1$ 层为 §2 在 $q_i$ 处的分组，前后嵌套。若一开始就已很小，两张图直接叠加即可。

以 $D_i$ 记到该层的累计切边数，$D_0=0$。由 (3)
$$
 \begin{aligned}
 D_{i+1}&\le C(\sqrt{\gamma M}+M/l_i^3),\\
 \sum_{i<\ell}D_{i+1} l_i
         &=O(\sqrt{\gamma M}\log(2+M)+M).                     \tag{4}
 \end{aligned}
$$
末项因 $\sum 1/l_i^2=O(1)$。到第 $i$ 层，全部片的边界长合计至多 $O(P)+2D_i$，第一同调维数之和至多 $\beta+D_i$。每条小边开缝至多使回路数增加一。内部保护点总数至多 $s$。已经落在边界上的保护点在周长项中计。

<a id="blue"></a>

## 4　蓝图从细到粗，始终保留原底面的比较

在第 $\ell$ 层每个小片上，保住该片所有蓝边界顶点及内部的指定保护点，逐个消去蓝剖分中其余内部点。用 [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) 的局部替换。每片大小为绝对常数，叠加旧面和新面即可线性计费。全部片在边界沿原来仿射边保持原高度，所以接回后全图仍局部凹，沿整条红边的凹性也保持。后者在内部由直线限制得到，在曲面边界则由边界值未动得到。**在全图上**用 334 定理 1，改后屋面处处支配 $b$。这一轮的小片沿蓝边切，未假设它们是红三角形的并。

从第 $i+1$ 层回到第 $i$ 层时，现有屋面在各子片中局部凹，跨子片边界也局部凹。保留母片全部原边界顶点及内部指定点，再次删去其余内部点。只用该操作说明新屋面的存在。母片外边界仍然不变，接回仍在全图上支配 $b$。母片上当前及下次剖分的内部顶点合计，除指定点外，只可能来自将要撤去的子片边界端点。

**该轮计费。** 用 [334 定理 3 的交叠证明](334_tilted_maxima_and_removing_interior_constraints.md#cost) 填两张相邻屋面之间。只须新高度逐三角形仿射且不高于旧高度，旧高度在母片中局部凹。每片的两张现有图合计大小 $O(q_i)$，因新旧顶点都取自母片的原蓝剖分，三角形数由欧拉公式给出。对全层，图大小合计是 $O(P+s+\beta+D_{i+1})$，内部特殊顶点总数 $O(s+D_{i+1})$。因此一轮只付
$$
                   O\left(P+(s+\beta+D_{i+1})l_i\right).         \tag{5}
$$
回到整张图时，剩下的蓝屋面只有边界点和指定点。原来任意多的内部蓝顶点均已去掉。

<a id="red"></a>

## 5　红图从粗到细，最后保留每一只底面三角形

用另一份分隔树。起始屋面正是蓝图最后的屋面。对第 $i$ 层的每个母片，沿第 $i+1$ 层的红切口分成子片。分别在每个子片上用 334 引理 2，保护全部子片边界顶点及内部指定点，所得屋面仅用这些顶点。沿新边界取旧高度在整条红小边两端的插值，两侧吻合。局部凹性只须在各子片内部保留。下界比较现由**各子片内**的 334 定理 1 给出，因为子片已经是原红三角形的并。

在这个方向，原屋面在母片内的顶点也只来自原红剖分的保护点和母片边界。于是 [334 定理 3](334_tilted_maxima_and_removing_interior_constraints.md#cost) 的总费用同样是 (5)。最小层在每片内直接叠加剩余屋面和给定底面，每片至多常数费用，总计 $O(M)$。两个方向各用 (4)、$\sum_i l_i=O(\log(2+M))$ 及 $\ell=O(\log^*M)$，得到 (1)。所有屋面依次降低，相邻两面的体积在一般竖线上顺次相接，取闭包后得到所需填充。$\square$

**用途边界。** 两色的分隔树可完全不同。没有把一只红三角形与所有蓝三角形的交叉数计入 $M$。对 [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) 的真实图册，内部严格极大点项已经只要 $O(n\log(2+n))$。式 (1) 对边界的重复计费以及曲面自身的拓扑项尚须另行处理。

<a id="english"></a>

## English proof

**Theorem.** Take the surface $S$ of [334](334_tilted_maxima_and_removing_interior_constraints.md#main), with continuous floor $b$ affine on red triangles and continuous roof $u\ge b$ affine on a second, blue triangulation. Each triangle projects nondegenerately, interior charts have one full turn and projections can overlap globally. Assume $u$ locally concave in the interior and concave on each red edge, including boundary edges. Each component has boundary.

Let $M$ be two plus the combined triangle count before overlay, $P$ the combined boundary edge count, $s$ the number of strict interior maxima of $b$ after individual affine tilts in the red mesh, with any additional protected points counted as well. Put $\beta=\beta_1(S)$ and let $\gamma$ be the sum of the orientable genera. The planar orientations agree across glued edges. The positive-thickness part admits a tetrahedral filling of size
$$
            O\left(M+P\log^* M+
                          (s+\beta+\sqrt{\gamma M})\log(2+M)\right).
$$
The iterated binary logarithm stops at a fixed constant and is taken at least one. Disjoint spatial interiors carry over. On a disk the bound becomes $O(M+P\log^* M+s\log(2+s))$, absorbing $s\log(1+M/s)$. This is linear when $P\log^* M$ and $s\log(2+s)$ are both $O(M)$. With many boundary vertices one can also use the separate estimate in [331](331_sharp_filling_cost_in_terms_of_interior_vertices.md#main) on convex domains.

**Two independent hierarchies.** Insert the red boundary vertices and interior protected points in the blue mesh by local triangular splits. Insert blue boundary points in the red boundary as well. Their incident red triangles are refined without changing the floor, so no new strict interior maximum appears. This costs $O(M)$ and does not require drawing all crossings. Let $M_0$ be a sufficiently large constant times $M$.

For each color separately consider the graph of triangles joined across full edges. It has maximum degree three and embeds in the closed surfaces obtained by capping the boundary components. By [Hutchinson–Miller, Theorem 1](https://www.cs.cmu.edu/afs/cs/user/glmiller/www/Publications/Papers/HutchinsonMiller86.pdf#page=2), isolating $O(\sqrt{\gamma M})$ triangle vertices of the graph leaves a planar graph. Use Cauchy–Schwarz across components. Parallel edges may first be suppressed. Isolate each such triangle by at most three cuts. For planar graphs skip this step.

Recurse by the [Lipton–Tarjan separator theorem](https://www.cs.princeton.edu/courses/archive/fall06/cos528/handouts/sepplanar.pdf#page=1), using $O(\sqrt v)$ cuts to split a group of $v$ triangles into groups of size at most $2v/3$, isolating separator triangles. Stop at size $q$. The cumulative cut count is
$$
                   O(\sqrt{\gamma M}+M/\sqrt q).
$$
Indeed the cost per triangle along a branch is the sum of $O(1/\sqrt v)$ for geometrically decreasing sizes above $q$. Cut along the indicated edges and separate sectors. Planarity here only serves the graph recursion. Remaining surface pieces may have handles.

**Batching levels.** Start with $q_0=M_0$ and take $q_{i+1}=\lceil(\log_2 q_i)^6\rceil$ while $q_i$ exceeds a sufficiently large absolute threshold. Stop at $q_\ell$ below that threshold. For $l_i=\log_2(2+q_i)$ we can ensure $l_{i+1}\le l_i/2$ and $q_{i+2}\le\log_2 q_i$ whenever defined. Hence $\ell=O(\log^* M)$. At level zero keep the original surface and at level $i\ge1$ use the nested groups stopped at $q_i$. Bounded initial size is immediate by overlay. For the cumulative cut counts $D_i$, with $D_0=0$,
$$
 D_{i+1}=O(\sqrt{\gamma M}+M/l_i^3),\qquad
 \sum_{i<\ell} D_{i+1}l_i=O(\sqrt{\gamma M}\log(2+M)+M).
$$
Here $\sum 1/l_i^2=O(1)$. The total perimeter at level $i$ is $O(P)+2D_i$, and the sum of first Betti numbers is at most $\beta+D_i$. Each edge slit adds at most one cycle. At most $s$ designated points remain interior.

**Blue from fine to coarse.** At level $\ell$ retain the blue boundary vertices of each piece and the protected interior points, eliminating the other interior vertices by [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star). Each piece has bounded size so direct overlay costs $O(M)$ overall. Heights remain unchanged on the original affine boundary edges. The result glues locally concavely, and is concave on all red edges, by interior restriction and the unchanged boundary. Apply the maximum principle of 334 on the **whole surface**. A blue piece need not be a union of red triangles.

When going from level $i+1$ to $i$, the current roof is locally concave across child seams. Retain all original parent boundary vertices and protected interior points. Eliminate the remaining interior vertices for existence, preserving the parent's boundary. Gluing again protects $b$ globally. The internal vertices of the two triangulations on the parent, apart from protected points, can only be endpoints of child cuts.

Fill the layer between these consecutive roofs by the overlay argument of [334 §3](334_tilted_maxima_and_removing_interior_constraints.md#cost). This needs only a new piecewise affine floor dominated by the old locally concave roof. Both meshes on a parent have total size $O(q_i)$ by Euler counting, since their vertices come from its original blue mesh. Summed over the level their sizes are $O(P+s+\beta+D_{i+1})$, with $O(s+D_{i+1})$ interior special vertices. Thus the cost is
$$
                         O(P+(s+\beta+D_{i+1})l_i).
$$
On reaching level zero only boundary and protected points remain.

**Red from coarse to fine.** Start with the resulting roof. Split each level $i$ parent along the red cuts of level $i+1$. Apply 334 Lemma 2 on the children, retaining their boundary vertices and protected interior points. The two sides of a new edge take the same chord between the old endpoint heights. Local concavity is required within each child. Now apply the maximum principle **in each child**, since these are unions of original red triangles. The incoming mesh vertices of a parent are also red boundary or protected vertices. The same transition estimate holds. At bounded size overlay with the original floor directly at total cost $O(M)$. Sum the two sets of bounds using the weighted cut estimate, $\sum l_i=O(\log(2+M))$ and $\ell=O(\log^* M)$. Consecutive layers on generic vertical fibers have disjoint interiors and give coverage after closure. $\square$

The two hierarchies need not coincide. On the true atlases of [335](335_simultaneous_interpolation_in_actual_vertical_gaps.md#main) the strict maxima term costs only $O(n\log(2+n))$. Repeated boundary charges and intrinsic topology are still present.
