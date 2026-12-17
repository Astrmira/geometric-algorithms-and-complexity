# 472　按同步换扇心的区段计费，边界可以不乘迭代对数

2026-12-18 · [English proof](#english) · [扇心序列](471_persistent_fixed_edges_in_the_two_star_reductions.md#records) · [两端支撑](470_many_changes_of_apex_over_the_same_polygonal_chain.md#two) · [原边界项](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main)

<a id="main"></a>

## 1　只要求一部分区段同步

采用 382 的曲面和 387 的 $M,P,s,\beta,Y$，
$$
             L=\log_2(2+Y/M),\qquad W=1+\log^*(2+L).
$$
要求正厚开体积在实际空间中互不重叠。取 $\lambda=\max(2,L)$ 做 471 的两侧删星，先蓝后红。每一颜色分开考虑。把有同一扇心的前后多个纯升高记录并成一次。沿一个固定底边，升高时投影三角形没动，新的四面体正好是旧的若干只之并。

从记录中选互不重复的区块。每块由 $b$ 条相接的有向固定底边和 $r$ 步共同变更组成。对每条底边取其记录的一个连续子列，要求在这些步中扇心的身份及前后高度全部相同，即每条边使用相同的 $A_0,\ldots,A_r$。要求在每次真正更换顶点时，这一排边在旧心和新心处各自组成连续扇形，按同一个星的重剖转移。可以是整圈中的一段。沿不同扇形允许不同的步数。剩下没用的记录数记为 $U$，定义
$$
               R=U+\sum_{\rm blocks}\min\{br,\ b+r^3\}.           \tag{1}
$$
这里 $r$ 仅为区块长度。每一固定边侧可以在不同时段参加不同区块。

**定理 1。** 每一这样的选择都给出实际空间中内点不交的四面体填充，费用
$$
         \boxed{O\left(M+(s+\beta)L+\min\{P W,\ R\}\right).}       \tag{2}
$$
特别地，若 $U+\sum b=O(M)$ 且每块 $r^3=O(b)$，则费用为 $O(M+(s+\beta)L)$。更一般地，只要这些块的 $\sum r^3=O(M)$ 即可替代逐块要求。此项改善允许 $P$ 与 $M$ 同阶。

<a id="fan"></a>

## 2　红图不必预先满足上支撑

把每块按实际操作时间读。若全程扇心只是升高，直接合并。否则先拿出第一次换顶点的那一步及此前的纯升高，再拿出最后一次换顶点后的纯升高。这部分只用 $O(b)$ 只四面体。余下若有步骤，则其两个端态都**刚做完一次换顶点**，中间可以任意变更。蓝图倒过来处理高度次序。

在每个这样的端态，扇形是某一次删星所得的同一新片的一部分。蓝图使用上凸壳，红图在那只旧星的内部局部凹。新心即使位于该片边界，也能在连续扇形内用这个性质。将扇形按扇心角分段，使每段角度不超过 $\pi$。各角为正且和不超过 $2\pi$，依次尽量多取，每两段的总角大于 $\pi$，只需常数段。对两个端态的分点取并集。

在任一所得子链和任一端态上，扇心旁的足够小扇区为凸集。新高度在这只扇区内凹，沿外侧射线由连续性成立。故每一扇面平面在小扇区内支撑其余面。各辐条直到相应底点高度都是仿射的，将不等式沿辐条延长，得到 470 的第二个条件。第一个条件由 471 第 4 节，第三个由原有空间体积内点不交。应用 470，整块费用 $O(b+r^3)$。也可不合并，直接用 $br$。合并只替换该块的空间并集，其他部分的开体积仍不相交。即使界面上出现不相合剖分，也不影响一般竖线上覆盖的区间。

<a id="finish"></a>

## 3　最后两份图

由 471，实际做到最后两图时已付 $O(M+R)$。选择区块与合并都不改变最后两图。按 [382 第 4 节](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#trace)，相遇对数至多
$$
                     Y\,2^{O(\log^2(2+\lambda))}.
$$
终态两图内部顶点数合计 $O(s+\beta+M/\lambda)$。用 332 和 330，剩余费用
$$
           O\left(M+(s+\beta+M/\lambda)
                         (L+\log^2(2+\lambda))\right)
                   =O(M+(s+\beta)L).
$$
另行使用 387 的整套选择，取两种总上界的小者，得到 (2)。$\square$

**较易检查的条件。** 若两侧全部记录可以各沿整份相同序列分成共 $q$ 排相接底边，满足第 1 节的连续扇形条件，每边侧只用一排，则
$$
                      R=O(M+q\log^3(2+L)).
$$
因为只有 $O(M)$ 个不同边侧，每份记录不超过 $O(\log(2+L))$ 步。这给出 $q=O(M/\log^3(2+L))$ 时的线性边界费用。更细的 (1) 允许仅在中间某段出现大排同步，也允许留下线性多条孤立记录。

**限制。** 由 471 自动得到的是不同边侧数 $O(M)$。同一边侧可能不断改换所分配的区块。一般输入的 $R=O(M)$ 尚未证明。即使做到，也仍须另外处理 $s+\beta$ 项和任意冲突阈值。

[有理复算](../experiments/verify_persistent_apex_cones.py)在 120 组移动扇心底链上检查了 35,040 个四面体的方向和总体积与外侧通量，其中 4,380 个退化。在 120 只星形域（113 只非凸）上，比对 1,200 次两侧取锥及 1,312 次非退化升高边带取锥的体积和独立分片积分。有限复算不检验所有删点轮次的 $R$ 或 469 的一般存在性结论。

<a id="english"></a>

## English proof

Use the assumptions of 382 and the parameters of [387](387_iterated_logarithm_cost_for_boundary_vertices_on_a_surface.md#main), with $L=\log_2(2+Y/M)$ and $W=1+\log^*(2+L)$. Require disjoint open volumes in actual space. Perform the blue and red star reductions of [471](471_persistent_fixed_edges_in_the_two_star_reductions.md#english) with $\lambda=\max(2,L)$. Combine successive pure rises of the same apex on a fixed side, since the projected triangle stays fixed.

Choose disjoint blocks of records within each color. A block uses $b$ consecutive oriented fixed base edges and a contiguous subsequence of $r$ changes on each, with identical apex vertices and spatial heights $A_0,\ldots,A_r$. At each actual vertex change the row of edges must form a consecutive fan at both old and new apices, transferred by the same star replacement. A side may participate in different blocks at different times. Let $U$ count unused records and put
$$
              R=U+\sum_{\rm blocks}\min\{br,b+r^3\}.
$$
Here $r$ counts changes in one block. The filling cost is
$$
                  O\left(M+(s+\beta)L+\min\{PW,R\}\right).
$$

In chronological order combine pure rises if the apex identity never changes. Otherwise pay separately for the first identity change, the initial rise and the rise after the last identity change. This costs $O(b)$. Both ends of the remaining sequence, if nonempty, are states immediately after a replacement. Reverse the blue order to ascend.

At each such end the fan lies in a single newly triangulated patch, with locally concave height there, including the new red patch. Divide the fan about its apex into consecutive sectors of angle at most $\pi$. Greedy maximal groups suffice since the total angle is at most $2\pi$ and two successive groups together exceed $\pi$. Take the union of divisions at the two ends. Within each resulting subchain a small sector near the apex is convex, and the function is concave there, including the sides by continuity. The plane of every face supports all the other faces near the apex. Affinity along the spokes extends these comparisons to all base vertices. This proves the end support in [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#english). Order at the base and actual interior disjointness give its remaining hypotheses. Hence a block costs $O(b+r^3)$ or the original $br$. Replacing its spatial union preserves disjoint interiors without imposing matching triangulations at interfaces.

All rounds cost $O(M+R)$ by 471. The final graphs are unchanged. By [382](382_two_sided_coarsening_with_a_bound_on_the_remaining_overlay.md#trace) their overlap is bounded by $Y\,2^{O(\log^2(2+\lambda))}$ with $O(s+\beta+M/\lambda)$ interior vertices. The rank and filling bounds of 332 and 330 thus cost
$$
 O\left(M+(s+\beta+M/\lambda)(L+\log^2(2+\lambda))\right)
       =O(M+(s+\beta)L).
$$
Take the smaller total with 387.

It suffices that $U+\sum b=O(M)$ and $\sum r^3=O(M)$. For example, if all the records group into $q$ rows of identical complete histories with each side used once, then $R=O(M+q\log^3(2+L))$ by the bounds on the number of sides and rounds. This removes the iterated logarithm for $q=O(M/\log^3(2+L))$. In general the same side may participate in many rows. A linear bound for $R$ has not been proved and would still leave the protection and topology terms and the transfer to arbitrary conflict thresholds.
