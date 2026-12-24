# 1302　按关联计损失的原平面与对偶分块

2026-12-24 UTC · 手册第 2 问 · [原平面折线](380_crossings_and_partitions_for_separated_affine_rows.md#cells) · [对偶整行分组](454_dual_cells_for_rows_with_disjoint_secant_intervals.md#charge) · [English proof](#english)

<a id="main"></a>

## 1　单次询问

有 $J$ 条全实轴上连续的分段线性函数图线，任两条只有有限个交点。假设交点按图线对计的总数至多 $C J^2$。取 $1\le r\le J$。独立以 $p=r/J$ 入样，作 380 第 2 节的竖直分解。折点不改变上下边界身份，不单独截断。开单元数的期望至多 $O_C(r^2)$。这是因为取样曲线数期望为 $r$，取样交点对数期望至多 $Cr^2$，多重交点处改变的间隙数由交点对数的常数倍支付。

**引理 1。** 对任何预先指定的询问点 $q$，它落在某个开单元内且该单元内部遇到多于 $KJ/r$ 条原图线的概率至多
$$
                            16 e^{-K/2}.                            \tag{1}
$$
不计落在边界上的事件。不同询问无须独立。

**证明。** 把入样图线再独立留一半。若第一次有上述单元，保住其至多两条有限上下边界和每个有限侧端各一条见证图线就能保住该单元。确实，一个有限侧端由上下边界相遇，或其中一条与另一条图线相遇而终止间隙。保住这些图线后，删去别的图线既不在内部制造新边界，也不能延长原间隙。多重相遇任选一条相应见证即可。保住的条件概率至少为 $1/16$。

反过来先揭示留下的图线。若 $q$ 在开单元内，该单元唯一。其余每条图线独立地以 $p/(2-p)\ge p/2$ 的概率属于首次取样。要使这个单元第一次就出现，必须漏掉全部穿过其内部的图线。若数目超过 $K/p$，概率至多 $e^{-K/2}$。两次估计给 (1)。$\square$

<a id="primal"></a>

## 2　原平面按点归属

给 $N$ 个标号，每个标号是图线上的一点，可指定部分关联，共 $A$ 条。使用图线图形使非关联几何相遇不影响标号归属，具体要求为每个标号不与别处的图线交点同横坐标。记 $d_u$ 为标号 $u$ 的指定度，$b_u$ 为通过它的全部图线数。

**推论 2。** 可删去至多
$$
          O\left((r/J)\sum_u d_u b_u+e^{-K/2}A\right)               \tag{2}
$$
条关联，把余下标号分成 $O_C(r^2)$ 块。每块至多 $\lceil N/r^2\rceil$ 个标号，至多 $KJ/r$ 条有指定关联的图线。每个标号只归一块。

删去碰到入样图线的标号及落入高冲突单元的标号。若一个标号未碰到入样图线，则横坐标条件保证它处在开单元内。联合界及 (1) 估计期望损失。单元数与损失由马尔可夫不等式同时控制。在每个保留单元内任意切成所需大小的标号组，只增加至多 $r^2$ 组。真实直线可先作一般射影换图，其他标号与图线交点的横坐标不同。380 的折线画法则用该处的一般位置扰动。

<a id="dual"></a>

## 3　对偶按行归属

取 $N$ 个标号和 $J$ 行，每行内部横坐标互异，给出包含该行全部割线斜率的有限闭区间。共用标号的两行区间不交。允许删项后继续沿用原区间，空行无须分配。设共有 $A$ 条关联，$1\le r\le N$。

**推论 3。** 删去至多
$$
                O\left(r(A/N+N)+e^{-K/2}A\right)                  \tag{3}
$$
条关联后，可把每条余行整体分到 $O(r^2)$ 个组之一。每组至多 $\lceil J/r^2\rceil$ 行，使用至多 $K N/r$ 个标号。标号可以跨组。

按 454 略扩区间、扰动坐标，只用于分组。点 $u$ 变成直线 $\ell_u(t)=y_u-x_ut$。每行预选区间内不等于任何交点横坐标的 $t_i$。对每条关联预先指定询问 $(t_i,\ell_u(t_i))$。以 $r/N$ 的概率独立抽线。若本线入样或另一入样线在本行区间内与之相遇，删除这条关联。对固定有序对 $(u,v)$，因过 $u$ 各行区间不交，最多收费一次，故期望损失至多 $rA/N+r(N-1)$。

同一行的剩余线段两两相遇，且避开入样直线。在 $t_i$ 处它们处于同一开间隙，因而全部询问落在同一开单元中。若该单元冲突过多，整行删去。由 (1) 对**预选关联**求和，额外期望损失至多 $16e^{-K/2}A$。同时控制单元数，再按行数细分即可。每条保留关联自己的直线都穿过这个单元。$\square$

若 $N=0$ 或某侧比预定的取样数小，可相应留空或全删并直接计费。这里省去的是块大小中随总规模增长的对数，代价包含指定的关联损失。固定 $K$ 时不主张无损分解。

<a id="english"></a>

## English proof

### A fixed query

Let $J$ continuous piecewise linear graphs over the whole real axis have finitely many intersections per pair and at most $CJ^2$ intersections counted by pairs. Sample them independently with probability $p=r/J$, where $1\le r\le J$. Decompose vertically into maximal open gaps with fixed boundary identities, allowing infinite boundaries. A bend by itself does not stop a gap. The expected number of cells is $O_C(r^2)$ by counting sampled graphs and intersecting pairs, with multiplicity at multiple intersections.

For any fixed query $q$, the probability that it lies in an open cell meeting more than $K/p$ original graphs in its interior is at most $16e^{-K/2}$. Thin the sample independently by half. Conditional on the event, the cell survives with probability at least $1/16$. Keep its at most two finite boundary graphs and one additional witness at each finite end where a boundary meets another graph, if needed. These meetings stop the gap even after deletion, and deletion cannot introduce an interior obstruction. Conversely, given the thinned sample, at most one open cell contains $q$. Every other graph independently belonged to the initial sample with probability $p/(2-p)\ge p/2$. Preserving that cell requires missing all its interior conflicts. This proves (1), including for queries that can lie on boundaries, since only open cells count.

### Primal cut

Suppose $N$ labelled points carry $A$ specified incidences with the graphs. Let $d_u$ denote the specified degree and $b_u$ the total number of graphs through label $u$. Require that no label share its abscissa with a geometric intersection elsewhere. This follows by a generic chart for lines or the drawing in 380 for the polygonal chains there. Remove labels on sampled graphs and in high-conflict cells. The former cost at most $p\sum d_u b_u$ in expectation. All remaining queries lie in open cells, so (1) gives the other term in (2). Markov's inequality controls both cell count and loss simultaneously. Split within each cell into groups of at most $\lceil N/r^2\rceil$ labels, adding at most $r^2$ groups. Each group meets at most $KJ/r$ graphs at specified incidences. Labels belong to just one group.

### Dual cut

Let $J$ rows have distinct abscissae internally, with bounded closed intervals containing all their secant slopes. Intervals of rows sharing a label are disjoint. With $A$ incidences on $N$ labels and $1\le r\le N$, we can delete (3) incidences, keeping each surviving row whole within one of $O(r^2)$ groups. Each group uses at most $\lceil J/r^2\rceil$ rows and $KN/r$ labels.

As in 454, enlarge the intervals slightly and perturb the coordinates for grouping only. Dualize label $u$ to $\ell_u(t)=y_u-x_ut$. Fix $t_i$ in the interior of each row interval away from all intersection abscissae, and fix one query $(t_i,\ell_u(t_i))$ per incidence. Sample lines independently at rate $r/N$. Delete an incidence if its own line is sampled or if a different sampled line crosses it within the interval. Each ordered pair is charged at most once since the intervals at $u$ are disjoint. The expected cost is at most $rA/N+r(N-1)$.

The surviving segments of the same row meet pairwise and avoid all sampled lines. At $t_i$ they occupy a single open gap, hence the same open cell. Drop the row if that cell has too many conflicts. Summing (1) over the preselected queries costs at most $16e^{-K/2}A$ in expectation. Control the number of cells simultaneously and subdivide by row count. Each used line enters the cell at the corresponding query. The error includes the prescribed incidence loss even when $K$ is fixed. $\square$
