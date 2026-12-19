# 705　只读到原外缘的一条子弦，仍能从列的两头各扫一遍

2026-12-19 · [English proof](#english) · [平行细分](622_reading_one_subchord_on_the_smaller_real_sample.md#domain) · [分点起步](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [对岸来源](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#source) · [扫描](704_reading_crossings_by_two_descents_or_a_first_closure.md#main)

<a id="main"></a>

## 1　只须在一条横截线上读出全部真行

固定 633 **未作额外截短**的长列 $D$，高度 $h$，两道蓝端线 $q_0,q_1$。若考虑 653 的截短列，先在原列完成本篇，最后只保留所需部分。沿用 $N=r^2+mp^3$。

固定 $A,S$，把 $B$ 减半得 $B'$。给定小表，对 $S\setminus B'$ 的独立恢复率为 $1/3$。在投影上选一条直线，从 $q_0$ 穿至 $q_1$，两交点都取蓝线相对内点，两者间的开段在列内。称其为横截线。沿线举起到真上沿，按先后读到整列的 $h$ 张仿射片。也允许在下一节指定的相邻格里扫同一排的对应部分，称为对岸扫描。

**引理 1。** 小样本可列期望 $O(N)$ 份 704 的起步记录。每条原长列有统一正概率从两头各读出一次横截起步，各自的真上沿前缀恰好可取为所需的 $h$ 片。两次不要求同线。给定两样本，同一小表项只供应常数次。无需在小表中找到另一头、$h$ 或整列。

<a id="read"></a>

## 2　直线的选择

横截线只由起步候选决定。对每条线试两种行进方向和入射支撑，读从蓝线交点往内的第一张真支撑。允许用任意小的一般位置平移或转动。具体地，对给定有限输入的所有样本、所有可能入射及候选同时选足够小的量，使本来沿四边形红边往内略移的线必从一道蓝边穿到另一道，本来就在开部横截的线仍横截。可以再避开所有原三面点的投影、原顶点、原边面交点及沿原两面交线投影前进的情形。交起始折线的位置随直线重算。选择可事先固定，不按恢复结果调节。

逐个蓝端检查 652 第 2 节的来源。

* **出发分点。** 由 627 的前两次变化读法，在产生端线的那一侧读到真实定义对和红侧所在直线。保留两张支撑，从红侧稍向内移即可。带格的分点来源也可使用。长列不达含投影角的原零厚终端。
* **本格原外缘。** 用 622 保留一条开部落在原外缘内的小外缘，同时按该篇第 2 节保住原梯形在小表中的平行细分。只读这条小弦的真定义对及它所在小梯形。若排有一道红侧在梯形的斜边上，试小梯形两条斜边。平行细分中该支撑未改，故试到的直线有一条正是所需红侧的直线。往内平移后，用真定义对的交线求起步处；即使起步在所读小弦之外也成立。若两道红侧都在 $x=$ 常数的边上，则在小弦开部取一点，作过此点的 $x=$ 常数直线。原列的两道蓝线都跨满这两条平行侧，故这也是横截线。
* **对岸特殊片。** 在提供该端线的红侧上，紧靠上端有同一只对岸格 $Q'$。按 641 第 3 节和 652 第 2 节，对岸从相应原外缘起，依次有同一排的 $h$ 个常规片，真支撑相同。把这些片组成的整只四边形记作 $D'$。不理会对岸后来在其中选的线，$D'$ 可以跨过若干选定列。对 $Q'$ 上该原外缘使用上一条读法，在 $D'$ 内横截。两道蓝端线从 $D$ 到 $D'$ 都在同一普通真交整段上。

每种只需保留常数张真支撑，可以同时保留两份。原外缘读法的重数由 622 给出，一次原外缘在本格供应常数列，在对岸也只从两个端点按有界局部入射供给。分点读法同 627。故表长和成功重数都符合要求。

横截线在所用格的开投影内，竖直截面的正厚度下、上沿分别凸、凹，中间无真段。各普通换面均为真支撑内部横穿。纯标记原边不进开格。若纯标记平面进入开格且有实际内点，其在闭格内的截面完整，由 671 第 3 节的连通性论证。以上正是 704 所需的前缀与实际段条件。$\square$

<a id="budget"></a>

## 3　给每列一笔与扫描长度无关的余款

**推论 2。** 给每列可选出以上两次起步及对应的非负量 $Y_D$，使
$$
       1+Z_0^2+Z_1^2+K_0+K_1\le Y_D,\qquad
                         \mathbb E\sum_D Y_D=O(N).              \tag{1}
$$
$Z$ 为 702 的余项，$K$ 为 704 的混合封口对数。$Y_D$ 允许依赖大样本。

对给定大样本，每列在所有成功的小表选择中取左边最小的一份。成功率至少为常数 $\delta>0$，所以 $\delta Y_D$ 至多是给定大样本后左侧乘成功指示的条件期望。先按列求和，再按小表项的有界重数控制此和。给定小样本后，每个固定起步的 $Z^2$ 和 $K$ 期望都是常数，未要求读回成功。乘表长即得。这里对两份起步的费用分别求和，成对选择的数目没有进入预算。$\square$

<a id="english"></a>

## English proof

Work first with the original long columns of Note 633 before the optional bounded trim. Let $D$ have height $h$ with blue ends $q_0,q_1$. Fix $A,S$ and halve $B$ to $B'$. Conditional on this smaller sample, each remaining label of $S$ is restored independently with probability $1/3$. A transversal in projection crosses from one blue end to the other at relative interior points with the open interval inside the column.

The smaller sample admits a table of expected size $O(N)$ of starts as in Note 704. With uniformly positive probability each original column can be read from both ends, possibly on different transversals, traversing exactly the required $h$ roof pieces in the chosen prefix. We also allow the corresponding pieces on the opposite side as described below. Each table entry is used a bounded number of times given both samples. The other end and $h$ need not be decoded.

Try both directions and incident supports at the starting fold. Use a sufficiently small generic inward shift of a red side line or a generic perturbation of an interior transversal. The finite input has finitely many outcomes and candidates. Sizes of perturbations can be fixed in advance to retain all required crossings between blue ends. Avoid projected original triple points, vertices, edge-face intersections and travel along projected pair lines. Recompute the starting intersection with the defining fold.

Use the three sources of Section 2 of Note 652.

* For a starting mark, the first two changes in Note 627 recover the fold's two supports and the line of the producing red side. Retain both supports and shift that line inward. This also works for band marks. A long column cannot reach an original zero-thickness terminal containing a projection corner.
* For an original outer fold, retain a smaller outer subchord by Note 622 with the parallel subdivision of its Section 2. Use only the defining pair and the small trapezoid. If a red side of the row stack is on a sloping side of the old trapezoid, try the two sloping lines of the small one. The corresponding support is unchanged by subdivision. Shift it inward and intersect with the true pair line, even if the starting point falls outside the reported subchord. If both red sides are on constant-$x$ lines, both blue ends span their full separation. A constant-$x$ line at an interior point of the reported subchord gives a transversal.
* For a special panel across the wall, the same opposite cell $Q'$ is adjacent just below the upper roof along the producing side. By Section 3 of Note 641 and Section 2 of Note 652 the opposite stack has $h$ corresponding successive regular panels starting at an original outer fold, with the same real supports. Use their entire quadrilateral $D'$ regardless of further selected lines there. Apply the preceding construction to that outer fold in $Q'$. Both blue end lines extend from $D$ to $D'$ on the same ordinary true segments.

Bounded retention witnesses can be kept simultaneously for both ends. Each original outer fold has bounded reading multiplicity by Note 622 and serves only boundedly many columns directly or through local incidences at its two endpoints. The starting-mark case has the multiplicity of Note 627. The transversal is in the open projection of the cell, with a positive gap, convex lower and concave upper chains and proper upper crossings. No marked edge enters the open cell. A ghost with an actual interior point has a complete closed section by the connectedness argument of Section 3 of Note 671.

For each column one may choose these starts with
$$
             1+Z_0^2+Z_1^2+K_0+K_1\le Y_D,\qquad
                           \mathbb E\sum_D Y_D=O(N)
$$
where the $Z$ terms are from Note 702 and the $K$ terms from Note 704. Given the large sample, minimize the left side over successful small-table readings of the column. Its minimum times the uniform success lower bound is at most the conditional expectation of the charge times the success indicator. Sum by bounded multiplicity and then condition on the smaller sample. Each fixed start has bounded expected charge without conditioning on success. The two starts are priced separately, so no factor for their possible pairings occurs.
