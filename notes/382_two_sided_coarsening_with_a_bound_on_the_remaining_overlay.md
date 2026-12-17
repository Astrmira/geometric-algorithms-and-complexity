# 382　上下两图分别删点，第一同调秩以外不再另付亏格项

2026-12-17 · [English proof](#english) · [下层删点](381_removing_lower_vertices_without_creating_tilted_maxima.md#main) · [回路数](332_paths_between_marks_and_the_remaining_homology_rank.md#main) · [分隔递归](336_separator_hierarchies_below_a_concave_roof.md#main)

<a id="main"></a>

## 1　按两份剖分的实际交叠量计费

用 381 的曲面和 $b\le u$。每个连通分支都带边界。红图剖分 $b$，蓝图剖分 $u$。本篇要求两图在原边界上等高。给定 $P$ 条边界直段，在每段开部曲面有半平面邻域，高度仿射。两图都保留这些段的端点，可各有任意额外直行分点。给出 $s$ 个内部红顶点，含所有下层的峰，蓝图也有这些顶点。记
$$
 \begin{aligned}
 M&=2+\text{两图三角形总数},\qquad \beta=\dim H_1(S;\mathbb F_2),\\
 Y&=M+\#\{(\Delta_r,\Delta_b):
         \text{这两只三角形的开内部在曲面上有交}\},\\
 L&=\log_2(2+Y/M).
 \end{aligned}
$$
投影相同而处于不同片上不算相遇。全部计数按各分支相加。按图册计填充，仍要求实际应用中的正厚开体积互不重叠。

**定理 1。** 正厚度区域的闭包可用内点不交的四面体填满，费用为
$$
      \boxed{O\left(M+P\log(2+L)+(s+\beta)L\right).}           \tag{1}
$$
当 $P$ 很大时可与 336 取小。本式不含 $\sqrt{\gamma M}$，其中 $\gamma$ 为可定向亏格之和。所有对数只看两层的实际交叠密度。两图各只有边界顶点时 [344](344_sharp_cost_for_roofs_with_only_boundary_vertices.md#main) 已说明第一同调秩一般仍要承担对数。

<a id="select"></a>

## 2　只在待删点之间选独立集

固定实数 $\lambda\ge2$。一份剖分中保护指定的 $s$ 点和 $P$ 个真正边界点。其余内点和直行分点都可以候选，记数为 $k$。当
$$
                   k>\max\{\beta,M/\lambda\}                     \tag{2}
$$
时，能选至少 $c k$ 个两两不共三角形的候选点，每个所在三角形数 $O(\lambda)$。常数绝对。

确实，候选点之间的边组成简单图。没有自环，投影直且一端给定，从内点或半平面点朝另一顶点只有一条可能的射线。在该扇区中相同的射线不能给两条边。给各曲面封住边界，图的嵌入亏格总和至多 $\beta/2$。故诱导图边数 $O(k+\beta)=O(k)$。也可对图的每个连通分支取细邻域，封边后作欧拉计数，各细邻域的亏格之和不超过原亏格。于是至少四分之三的候选点在候选图中度数为常数以内。另一边，当前剖分片数不超过最初的 $M$，至少四分之三的候选点所接三角形数至多 $12M/k$。在交集上贪心取独立集即得。这里用的独立集比例与 $\lambda$ 无关。

<a id="rounds"></a>

## 3　从两侧取走体积

**蓝图先做。** 对所选点按 [307 §2](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star) 逐星用邻点上凸壳替换。边界分点只在两侧本来就在同一条仿射直边上时删除。新上界仍在内部局部凹，保持所有保护点和整个原边界上的值。由 [334 定理 1](334_tilted_maxima_and_removing_interior_constraints.md#main) 它始终不低于原下层。度为 $d$ 的星内，上下两份剖分至多一个内部顶点，因此按 [381 §4](381_removing_lower_vertices_without_creating_tilted_maxima.md#star) 的圆盘计费，同样只用 $O(d)$。此处新的下图是星上的上凸壳，旧上图局部凹，适用条件齐备。重复至 (2) 不成立。把得到的上界固定。

**红图再做。** 对本轮独立集应用 381 定理 1 及 §4。允许其余顶点的值调整，始终不高于刚才固定的上界。每轮的新峰仍限于同一个保护集。原边界两图等高，故其上的全部函数值不变。新图在每个被删星上只用外圈邻点，在没有入星的旧三角形上仍只用原三个顶点。重复至 (2) 不成立。

两侧每轮计费都至多与正在处理的这一份图的当前三角形数成正比。每轮实际删去所选点，不增加新点。用欧拉公式，当前三角形数至多
$$
                         2k+P+2s+2\beta .
$$
每轮把 $k$ 乘至多 $1-c$，且从至多 $3M$ 开始，两侧各至多 $O(\log(2+\lambda))$ 轮。于是总共已付
$$
            O\big(M+(P+s+\beta)\log(2+\lambda)\big).            \tag{3}
$$
沿一般竖线看，先从上方降低，再从下方抬高。各轮所取的开区间两两不交。

<a id="trace"></a>

## 4　控制最后一次交叠

每次改动的剖分由一些互不重叠的星和未动的单三角形组成。每个区域内的新三角形至多 $C\lambda$ 只。新的异色相遇必在同一区域中有旧的异色相遇为证，因为可以在相交开集内避开全部旧边。在同一轮只改一种颜色。因此相遇数每轮至多乘 $C\lambda$。最后的普通横穿总数 $X'$ 满足
$$
                X'\le C Y\,2^{C\log^2(2+\lambda)}.             \tag{4}
$$
这里每个普通横穿都在一对相遇开三角形的交块闭包上，两只三角形只给常数次。若它们有一个共同内点，则从该点沿投影交集中的直段延拓，在两个开三角形中的提升始终一致，所以不会有第二个相交分支。共线重合只在两份图的顶点打断。

最终总内部顶点数为 $O(s+\beta+M/\lambda)$。特殊点只用两图顶点，特殊角合计 $O(M)$。由 [332 式 (1)–(2)](332_paths_between_marks_and_the_remaining_homology_rank.md#main)，剩余秩 $h=O(s+\beta+M/\lambda)$。用 [330 定理 1](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) 及末态逐三角形取锥，费用至多
$$
 \begin{aligned}
     O(M+h\log(2+X'/h))
       &=O\left(M+(s+\beta+M/\lambda)
                   (L+\log^2(2+\lambda))\right).              \tag{5}
 \end{aligned}
$$
其中 $h=0$ 取零项，$h\log(1+M/h)=O(M)$。取 $\lambda=\max(2,L)$，有 $\log^2(2+\lambda)=O(L)$，由 (3)、(5) 得 (1)。$\square$

**与只在上层删点的区别。** 红图重剖若在每个新接缝上留下任意多的峰，下一轮将不得不保护它们。381 的极小化在每一轮接回之后消掉了这笔继承费用。

<a id="english"></a>

## English proof

Use the charts of [381](381_removing_lower_vertices_without_creating_tilted_maxima.md#main), with nonempty boundary on each component. The lower red terrain $b$ and the locally concave upper blue terrain $u$ agree on that boundary. Represent it by $P$ straight edges with affine heights and half-plane neighborhoods along their open parts. Both triangulations contain their endpoints and may have additional subdivisions. Mark $s$ interior vertices common to the triangulations, including every peak of $b$. Let $\beta$ be the first Betti number over $\mathbb F_2$, $M$ the two triangle counts plus two, and $Y$ be $M$ plus the number of red-blue pairs of open triangles meeting on the actual surface. Set $L=\log_2(2+Y/M)$.

**Theorem.** The disjoint tetrahedral filling cost is
$$
                       O(M+P\log(2+L)+(s+\beta)L).
$$
The count is in charts, with disjoint open spatial volumes required for the spatial application.

**Independent sets.** In either triangulation protect the $P$ boundary endpoints and the $s$ marked vertices. All remaining interior vertices and straight boundary subdivisions are candidates. For $\lambda\ge2$, while the candidate count $k$ exceeds both $\beta$ and $M/\lambda$, choose a constant fraction of the candidates, pairwise nonadjacent, each incident with $O(\lambda)$ triangles. Indeed, the graph induced by the candidates is simple. A projected direction gives only one ray at an interior or half-plane point. Its embedding on the surface with the boundary capped has total genus at most $\beta/2$. Thus there are $O(k+\beta)=O(k)$ induced edges by Euler's inequality. Equivalently, take disjoint regular neighborhoods of the graph components and cap them before applying the inequality. At least three quarters of the candidates have bounded induced degree. At least three quarters are incident with at most $12M/k$ triangles by summing incidences. Greedy selection on their intersection has the asserted size, independently of $\lambda$.

**Two directions.** Finish the blue rounds first. Replace the selected stars by their neighbor upper hulls as in [307](307_removing_unmarked_vertices_from_a_locally_concave_roof.md#star). The new roof stays locally concave in the interior, with the entire boundary function and all protected heights fixed. The maximum principle of [334](334_tilted_maxima_and_removing_interior_constraints.md#main) keeps it above the original $b$. The cost is linear in the current number of triangles. Indeed the two graphs on a star of degree $d$ have at most one interior vertex together, so the disk estimate from Section 4 of 381 costs $O(d)$ even for large $d$.

Freeze the resulting upper roof. In each red round apply 381 to the selected stars together with the remaining individual triangles. This raises the lower terrain without exceeding the frozen roof or introducing any peak outside the original protected set. Boundary values cannot change. Each star keeps just its outer vertices and each remaining triangle keeps its three vertices. Again the cost is linear in the size of the current triangulation.

In both procedures the triangle count is at most $2k+P+2s+2\beta$ by Euler's formula and never increases. The candidate count decreases geometrically from at most $3M$, so the combined charge in $O(\log(2+\lambda))$ rounds is
$$
                    O(M+(P+s+\beta)\log(2+\lambda)).
$$
On a generic vertical line all removed open intervals are disjoint.

**The surviving overlay.** During a round only one color changes. Each changed star or remaining triangle contains at most $C\lambda$ new triangles. Any new open intersection has a witness in an old open intersection in the same region, by avoiding the old edges. Thus the number of intersecting pairs increases by at most a factor $C\lambda$ per round. The final number of ordinary crossings is at most
$$
                   X'\le C Y\,2^{C\log^2(2+\lambda)} .
$$
Indeed a pair meeting in its open interiors contributes only constantly many crossings. The lift of each segment in the convex intersection of the projected open triangles agrees by continuation from a common interior point. Coincident edges are subdivided only at existing vertices.

The final triangulations have $O(s+\beta+M/\lambda)$ interior vertices together. Mark all their vertices, with $O(M)$ special corners. By [332](332_paths_between_marks_and_the_remaining_homology_rank.md#main) the residual rank $h$ is $O(s+\beta+M/\lambda)$. Apply [330](330_opening_exceptional_faces_without_paying_for_every_hole.md#main) and cone over the final triangles. This costs
$$
   O(M+h\log(2+X'/h))
        =O\big(M+(s+\beta+M/\lambda)(L+\log^2(2+\lambda))\big),
$$
since $h\log(1+M/h)=O(M)$, with zero contribution for $h=0$. Take $\lambda=\max(2,L)$ and add the previous charge. $\square$
