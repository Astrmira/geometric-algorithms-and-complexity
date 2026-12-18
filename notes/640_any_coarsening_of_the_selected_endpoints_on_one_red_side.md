# 640　一岸按任意选中的端点作弦，另一岸可以用它控制整张图

2026-12-18 · [English proof](#english) · [初始名单](623_exponential_cost_for_the_hull_of_all_outer_chords.md#main) · [端点计费](630_exponential_conflict_moments_on_both_end_states_of_the_roof_sweep.md#ends) · [横贯](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [换轴](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md#main)

<a id="chord"></a>

## 1　跳过中间任何多个已选端点

用 633 的分点。在一只 $Q$ 一端一排的同一红侧上，将两条端线在本侧的真实端点连成直弦 $s$。端线含 621 的外缘及 628、633 所选横线。带格允许用其原终端。每条弦记明 $Q$ 和所用侧。可在所有格上同时任选一批弦。要求在每条所用排侧上，它们的闭参数区间重数至多固定常数 $D$。按空间点计 $G(s)=\{i\in G:T_i\cap s\ne\varnothing\}$。

**定理 1。** 有 $c_D>0$ 使
$$
                    \mathbb E\sum_s e^{c_D |G(s)|}=O_D(N).       \tag{1}
$$
更强地，(1) 中可以把 $|G(s)|$ 换成 630 的 $\omega(s)$，即同时计全部实际非真面。弦无需是 $P_Q$ 的现有边，既可悬在真实高度以下，也可躺在中间凸包内部。

**证明。** 设 $U$ 为本端高度。若 $T_i$ 碰到 $s$，仿射差 $h_i-U$ 在两端必有零或严格异号。在每条侧上，$U-h_i$ 凹，严格异号的区间每个都跨过 $\{U-h_i\ge0\}$ 的一个端点。对一张给定的 $i$，总共至多 $2D$ 次。若有端点等号且这个接触是实际的，计给相应端线。端线上无论哪端的真实接触都在 630 的 $t_f$ 中，原外缘可由 623 的整段估计或本格 $I_Q$ 支付。带格零终端在原角列凸包上。

先对进入开格的非真面做这个计数。有原边进入的，属于 $I_Q$。若等号只来自平面且实际接触发生在弦内，另一个端点也须等号，因为沿弦的差是仿射式。这要求平面含整条弦。对于一对由常数个支撑确定的端点，非定义标签的一般位置可排除。也可直接用 $U-h_i$ 的凹性。若在同一条直侧上有许多零点，除最多两个孤立零以外，必须在一段仿射上沿上为零。非真输入的平面不会包含该段。这段要么是真面交线，要么是真面同直接墙或平行切片的交线，见 632 第 2 节。故每个 $I_Q$ 标签在各排、各侧上合计只用 $O(D)$ 次。一只格的排数有常数界。

在 $I_Q$ 以外，每张所遇三角形都给出完整截面。只在端点比较高度即可。由 623，下方余项严格低于角列凸包下沿，在本侧端点上严格低于 $U$，两端同号不可能遇弦。上方余项在全部外缘严格偏高，在角列凸包上方。若在所取两端之一恰等高，必有实际接触。否则至少一端有 $h_i<U$。该端属于新增的端线 $f$。若在 $f$ 上某处等高，列入 $t_f$。若处处严格偏低，则在指定一端也低于 $U$ 且高于角列凸包，计入 630 的截短列名单 $Z_f$。这用到了完整截面，故即使作弦的端和为 $f$ 付费的端不同也成立。

剩下只计未进开格的非真面。弦在 $Q$ 内。若实际三角形在弦的开部有接触且该点在三角形相对内部，它的平面严格横穿弦就会进入开格，沿弦的内侧取极限可知。含整条弦的例外按有界支撑计。只有端点接触时，每点至多三张输入。若只在原边上相遇，对非定义标签可由一般位置排除。确实弦的两个空间端点分别由有界多个标签、框及定投影构造。对其余标签，原边一般不与给定空间线段相遇。各样本及各端点组合有限，可同时回避。定义标签及被迫重合的入射每弦只计常数个。

各端点最多给 $D$ 份弦使用，弦总数期望为 $O_D(N)$。将每格 $I_Q$ 的贡献按有界重数分给各弦，用 630 的式 (2)、(3) 和凸性，得 (1)。$\square$

<a id="one"></a>

## 2　只看旧图的一条红边

一种等价的简便检验如下。对任意一批 629 的矩形块 $K$，要求每块指定**一条**红侧，其四角图 $V_K$ 在这条侧上的直弦可以由第 1 节给出。允许用所指定红侧**对岸**的格。两边沿这条侧的真实高度须相同。各弦须满足定理 1 的重数条件。另要求矩形两条蓝边都在普通真交段上，并且在每对实际真面交线上这些闭段的重数有界。只用这批矩形，数目期望为 $O(N)$。

**推论 2。** 这批矩形满足
$$
                     \mathbb E\sum_K e^{c |G(V_K)|}=O(N).       \tag{2}
$$
若若干个这样的图相继沿整条蓝边合并，一次用至多常数个旧图，且每个旧记录只用常数次，则对这些步骤取出的全部闭层也有 (2)。计算一次红拆所用的一张旧图同样可以。

**证明。** 一张纯标记碰到图，如未触两条蓝边，按 637 第 2 节必横贯两条红边，就碰到指定的一条。即使红弦悬在对岸的中间体内部，取到的是同一处实际相遇。蓝边按 615 式 (3) 的真交段与 630 式 (2) 的有界重数求和支付。合并的旧图沿接缝在真高度相合。新图每个仿射三角片的三个角都在旧图上。629 的沿线证明使所有闭层纯标记都在某张旧图出现，红拆亦然。$\square$

这里只对纯标记用横贯。其余输入可能在矩形开部由自己的原边截停。若另外满足 639 的读回条件，就能把 (2) 用于实际输入的全部截痕。

<a id="english"></a>

## English proof

Use 633. On a single red side of a chain in $Q$ join the two actual heights of any two selected terminals by a chord $s$. The terminals include original ends and the added crossbars. Select such chords anywhere, including on bands, at bounded closed parameter depth $D$ on each chain side. Let $G(X)$ denote the ghosts meeting $X$.

**Theorem.** For some $c_D>0$,
$$
                  \mathbb E\sum_s e^{c_D|G(s)|}=O_D(N).
$$
In fact the exponent can use the double count $\omega(s)$ of 630 for all nonreal triangles. The chords may skip arbitrarily many selected terminals.

**Proof.** At contact, $h_i-U$ is zero at a chord endpoint or has strictly opposite signs at the two endpoints. By concavity, intervals with strictly opposite signs contain one of the two endpoints of $\{U-h_i\ge0\}$ on that side. There are at most $2D$ such intervals for a given label and side. There are also at most two isolated zeros. An interval of zeros would place a segment of a true support cut by a vertical wall in the nonreal plane, excluded as in 632 §2. Thus each $I_Q$ label, including those with an edge in the open cell, is charged at most $O(D)$ times over the boundedly many chain sides.

For the remaining labels entering the open cell we have complete sections by 623. A lower remainder is strictly below $U$ at both endpoints. An upper remainder lies above the corner hull and strictly above every original outer chord. Original zero ends on bands belong to the corner hull. Some added terminal endpoint must have $h_i\le U$. On that terminal $f$, either there is equality somewhere, which is actual contact counted by $t_f$, or $h_i<U$ throughout. In the latter case the designated end of $f$ is also below $U$ and above the corner hull, so the truncated list of 630 includes the label. The designated end need not be on the side supplying the chord.

For nonreal triangles not entering the open cell, a transverse crossing of the open chord by a triangle at a relative interior point would enter the cell by approximating both sides of the crossing from within. A plane containing the chord or an edge meeting it can be excluded for nondefining labels by general position, since both spatial endpoints use boundedly many defining labels and there are finitely many possibilities. At most three planes pass through either endpoint. Defining labels and forced incidences contribute a constant per chord. Each terminal pays at most a bounded number of times, and the expected number of chords is $O_D(N)$. Apply 630 (2) and (3) to the old lists, terminal lists and their bounded repetitions. $\square$

**One side suffices.** For a collection of rectangles of 629, suppose one red chord of each graph $V_K$ is of this form at bounded depth, possibly using the opposite cell with the same true heights on the side. Suppose the two blue sides are ordinary real intersection segments of bounded depth on each actual pair axis. Then $\mathbb E\sum_K e^{c|G(V_K)|}=O(N)$. By 637 §2 any ghost missing both blue sides must hit the specified red side. Price the blue intervals by 615 (3) and 630 (2). By the corner argument of 629 the same bound holds for closed volumes removed in mergers of boundedly many of these graphs or red splits, with bounded reuse of old records. Unmarked original edges can interrupt such traces. For the actual input one may additionally apply 639 when the records are recoverable.
