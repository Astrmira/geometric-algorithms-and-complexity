# 1720　一个保序坐标系同时容纳早段关联和近线性多档后段面积

2026-12-26 UTC · 手册第 2 问 · [有序表](951_a_common_horizontal_scale_for_many_late_determinants.md#main) · [秩与过渡段](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) · [分散](954_simultaneous_power_spread_in_rows_and_pencils.md#main) · [共同单位](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main) · [换图](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#main) · [传递](1719_strip_propagation_and_gap_transfer_to_all_other_concave_rows.md#main) · [核验](../experiments/handbook_20261223/strip_and_direction_transfer.py) · [English proof](#english)

<a id="main"></a>

## 1　保留原表中的任意稠密指定项

用 [1713 第 1 节](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main) 的严格凹表和历史条件，任意指定其中 $m^{4-o(1)}$ 条旗。取
$$
                 v=\exp(-(\log m)^4),\qquad w=v^C
$$
其中 $C$ 为足够大的绝对常数。本篇用自然对数。

**定理。** 可选 $m^{3-o(1)}$ 个真实标号、先后两个行段 $E,W$ 和一次共同变换 $X=\alpha x+\beta,\ Y=\gamma y+\zeta x+\eta$，$\alpha\ge1,\gamma>0$。在新坐标中 $0\le X\le1,\ |Y|\le1$。所有高度同时乘 $\gamma$，下文用新高度。可在两段各保留 $m^{4-o(1)}$ 条指定旗，满足以下条件。

1. 活跃标号在两段相同，各自在每段均有 $m^{1+o(1)}$ 次出现。同行横距大于 $w$。每行任选两个余点作割线，同一标号处各条割线的斜率间隔大于 $w$，两段可混用。每行至少两项。
2. 有 $G=m^{1-o(1)}$，使
$$
        \max_E H_i\le e^{-G}\min_W H_i,\qquad
                          \max_W H_i\le e^{-G}.                    \tag{1}
$$
   每点任意长 $|\log w|$ 的对数高度窗口中，后一段只保留 $m^{o(1)}$ 次出现。
3. 在后一段可取得 $m^{1-o(1)}$ 个有序闭区间，两两对数距离至少 $|\log w|$，每个区间内有至少 $m^{2-o(1)}$ 条不同的行作证。这里把区间放在正实轴上。每个作证行有三组依次排列、各含 $m^{1-o(1)}$ 个保留点的位置，任取三组各一点，其行列式绝对值都在该区间内。各区间用行不重复。
4. 另对每个活跃点 $p$，都可取得 $m^{1-o(1)}$ 个同样相隔的区间，每个有一条过 $p$ 的行作证。可固定 $p$ 并在该行另两组各任选一点，两组均有 $m^{1-o(1)}$ 个点。这里各点可取不同的区间。

两种区间内的所有值均在 $[w\min_W H_i/16,\max_W H_i]$ 中。横距下界按所选标号的共同横跨度计。与 [1714](1714_a_common_logarithmic_unit_for_horizontal_gaps_and_repeated_heights.md#main) 量原横坐标不同，允许这一次平移和正缩放后，对数单位是 $O((\log m)^4)$。原横跨度本身未获绝对下界。

## 2　先在早段固定图，再用最后一段限制新高度

将指定项截成共同长度 $m'=m^{1+o(1)}$，短行损失至多一半，截齐只损失 $m^{o(1)}$ 因子。用 [1662 引理 1](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main)，两侧各有 $m^{3+o(1)}$ 项，换参保持历史条件。按 953、954 取秩指数 $0.001,1$ 和五段 $E,B_1,W,B_2,F$。由指数一，两次过渡的高度比至少 $\exp(m^{1-o(1)})$。每个早段活跃点在 $W,F$ 各有 $m^{1-o(1)}$ 次指定出现。

在 954 的公共坐标中，取第一个秩给出的 $Q$，早段残差 $\tau$ 满足 $\log(1/\tau)\ge m^{0.001-o(1)}\log Q$。完全按 1713 第 2 节第一次使用 [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main)，可使早段同行、同束间距至少为 $\omega$，
$$
            \log(1/\omega)\le O(\log^2(2m)\log(2mQ)).
$$
取 $B=m^{10}/(v\omega)$ 可用 1718，因 $\tau=B^{-\omega(1)}$。这里指数中的 $\omega(1)$ 表示趋于无穷，区别于间距符号。得到第 1719 篇的点集 $S$ 和图，新变换仍保持横序、严格凹性与所有高度比。新高度的绝对值还需核对。

在 $F$ 中只看 $S$ 的指定项。逐点跳过最早一半，仍有一行长 $m^{1-o(1)}$。该行任一半宽 $\min_F H_i/16$ 的仿射带内至多有 $m^{o(1)}$ 个余点，因为各余点已有 $m^{1-o(1)}$ 次足够高的历史。用首末点的弦，存在一个点到弦竖距超过 $\min_F H_i/16$。纵坐标模至多一，故 $\min_F H_i\le32$。这样由两次过渡即得 (1)，减小 $G$ 以吸收常数。这一步允许纵向归一化倍数任意大。

## 3　一次处理两段

对 $E$ 取 1718 后的早段旗，对 $W$ 取 $S$ 的全部指定旗。在两段并表上用 1719 定理 2，中心线可用各行带的中心，因为 (1) 使残差为 $v^{\omega(1)}$。付 $m^{4-\theta}$ 的代价即可同时有两段的横距及共束方向间距。以后任意删点保留至少两个位置的行仍有此性质。对 $S$ 的整个横跨度作归一化至 $[0,1]$。该跨度原先至多二且至少为已有的横距下界，故两种间距仍是 $v^{O(1)}$。合并所有变换后 $\alpha$ 是原横跨度的倒数，故至少为一。

按长一的半开区间分 $\log H_i$ 档。在 $W$ 内只留各点每档的前 $k_0=m^{o(1)}$ 次。每行只有一档，用宽度参数 $H_i/100$ 的仿射带和 $e<100/16$，该行删去的不超过
$$
                       O(Tm\log^2(2m)/k_0+\log(2m))
$$
项。可取 $k_0$ 足够大而仍为 $m^{o(1)}$，让总损失为任意预定的 $m^{4-o(1)}$ 量的小量。故每点任一长 $O(|\log w|)$ 的窗口内只有 $m^{o(1)}$ 次余项。

两段原来各点均有 $m^{1-o(1)}$ 次出现。先取 $k_0$ 使上项损失为 $o(|S|d_*)$，其中 $d_*$ 是删前两段最低点度。还可用矩形界去掉两侧度数高于 $m^{1+o(1)}$ 的尾部，仅损失 $o(|S|d_*)$ 条旗，阈值取足够大的次幂因子。具体地，度数至少 $D$ 的一侧所涉旗数至多 $O(m^{6+o(1)}/D^2+m^{3+o(1)})$。以后可直接再选同一批高次数标号，下面给出保留作证点的细节。

## 4　行号块和共同保留的标号

先舍去早段点度已低于 $d_*/2$ 的标号，仅影响 $o(|S|)$ 个点。它们在删前的 $W$ 中本有至少 $d_*$ 个位置，其余点的这个下界同样成立，故限制后 $W$ 仍有 $m^{4-o(1)}$ 条旗。取 $L=m^{o(1)}$ 足够大，使两侧大小及总行数至多 $m^3L$、各度上界至多 $mL$、早段最低点度至少 $m/L$、现有 $W$ 旗数至少 $m^4/L$。还要求 $L\ge(\log m)^2$ 并吸收历史界中的常数和 $T\log^2(2m)$。

令 $k=\lceil L^{30}\rceil$。在 $W$ 中逐点跳过前 $k$ 次，按该旗与它在跳过前名单中的第 $k$ 个前驱的行号差分二进档。取最满档 $[d,2d)$，有至少 $m^4/L^3$ 条旗。按每 $d$ 行分块，从零编号。第 $j$ 块取
$$
     h_j=\text{第 }\max(0,j-2)\text{ 块首高度},\qquad
     H_j^*=\text{第 }j\text{ 块末高度}.
$$
行号在 $W$ 内连续编号。每个保留点在本行前已有至少 $k$ 次高度不低于 $h_j$ 的历史。每个点在一块至多有 $k$ 次余项，否则末项的第 $k$ 个前驱也在本块。任一半宽 $h_j/16$ 的带中，本行余项数至多 $O(Lm/k+L)$。

令 $l=\lfloor m/L^{10}\rfloor$。反复删 $W$ 中长度小于 $l$ 的行、$E$ 中单项行、在 $W$ 中度数小于 $l$ 或在 $E$ 中度数小于 $m/(2L)$ 的点。前两种操作直接损失的 $W$ 旗数至多 $m^3Ll$，因 $W$ 低度删点也至多损失这一数量。因 $E$ 低度删去的点每个至少损失过 $m/(2L)$ 条早段单项旗，故这样的点至多 $2m^2L^2$ 个，带走至多 $2m^3L^3$ 条 $W$ 旗。余下至少 $m^4/(2L^3)$ 条 $W$ 旗，故有 $m^{3-o(1)}$ 个共同高次数标号，早段亦有 $m^{4-o(1)}$ 条旗。

## 5　整段可任选的三角形

第 $j$ 块的每条余行，任取按横序排列且相邻秩差均大于 $l/20$ 的三点。中点到外弦竖距大于 $h_j/16$。否则在外弦上方的凹函数于中点的值至多此数，从中点到某一端的整段都不超过此数，因严格上水平集是区间。这会使一条相同半宽的仿射带内有超过 $l/20$ 项，与 $O(Lm/k+L)=o(l)$ 矛盾。另一方面三个点都在半宽 $H_j^*/100$ 的带内，故行列式绝对值在
$$
                          I_j=[wh_j/16,H_j^*]
$$
内。把行等分为十组，边界取整。第 1、5、10 组可以任取。若要固定第 1 至 3 组中的某点，另取第 6、9 组。第 8 至 10 组时取第 2、5 组。其余取第 1、10 组。

对单个 $p$，至少有 $l/k$ 个块出现。取最多的模三余类，原区间 $[h_j,H_j^*]$ 依次排列，允许端点相等。贪心保留第一个，跳过后继中起点在当前末端的对数加 $4|\log w|$ 以内者，再重复。跳过的区间至多一个伸出该窗口，其余每个都有该点的实际高度在窗口内。由第 3 节，每次至多跳过 $m^{o(1)}$ 个块，故有第 4 项。

对全表先取旗最多的模三余类。每块至多有 $m^3Lk$ 条旗，任一长 $4|\log w|$ 的对数窗口内全部保留旗也至多 $m^{3+o(1)}$ 条。取一个 $A=m^{3+o(1)}$ 同时控制这两个量。沿序合并相邻在用块，刚达到 $A$ 条旗就成一组，至多 $2A$ 条。跳过同样大小的对数窗口，至多损失 $2A$ 条旗，再取下一组。各组用组内 $I_j$ 的区间包，因 $\log(16/w)+|\log w|<4|\log w|$，间隔合格。末尾不足 $A$ 的舍去，仍有 $m^{1-o(1)}$ 组，每组至少 $A/(mL)$ 行。这证明第 3 项及定理。$\square$

[1462](1462_full_scale_extraction_of_ordered_rows_from_the_original_planar_input.md#main) 将这个必要条件用于平面弱网主幂没有固定改进的反设。这里压低的是统一坐标的精度开销，一般点集的上下界仍分别见 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main) 和 [1700](1700_gaussian_entropy_and_a_smaller_denominator_in_the_weak_net_lower_bound.md#main)。

<a id="english"></a>

# A common chart for the early incidences and nearly linearly many later area scales

Assume the ordered strictly concave table and history bound in [1713, Section 1](1713_transferring_nearly_the_full_height_exponent_to_horizontal_separation.md#main). Designate any $m^{4-o(1)}$ of its flags. Write $v=\exp(-(\log m)^4)$ and $w=v^C$ for a sufficiently large absolute $C$, using natural logarithms.

**Theorem.** There are $m^{3-o(1)}$ actual labels, two successive stages $E,W$ in this order, and one change $X=\alpha x+\beta$, $Y=\gamma y+\zeta x+\eta$ with $\alpha\ge1,\gamma>0$, putting the selected points in $[0,1]\times[-1,1]$. Multiply heights by $\gamma$ throughout. One can keep $m^{4-o(1)}$ designated flags in each stage with these properties.

1. Both stages have the same active labels, each occurring $m^{1+o(1)}$ times in each. Abscissa gaps in each row exceed $w$. Choose a secant from any two survivors of each active row, all of which have at least two entries. At a common label the resulting slopes differ by more than $w$, including across stages.
2. For $G=m^{1-o(1)}$ we have $\max_E H_i\le e^{-G}\min_W H_i$ and $\max_W H_i\le e^{-G}$. At each point the later log heights have multiplicity $m^{o(1)}$ in every interval of length $|\log w|$.
3. There are $m^{1-o(1)}$ positive closed intervals at pairwise logarithmic distance at least $|\log w|$, each witnessed by at least $m^{2-o(1)}$ distinct later rows without reuse. In each such row three ordered groups of $m^{1-o(1)}$ retained entries each allow arbitrary choices of one from each. All absolute determinants belong to the indicated interval.
4. Also for every single retained label $p$ there are $m^{1-o(1)}$ similarly spaced intervals. Each is witnessed by a later row through $p$, with $p$ fixed and the other two entries arbitrary in two groups of $m^{1-o(1)}$ each. The intervals may depend on $p$.

All intervals are inside $[w\min_W H_i/16,\max_W H_i]$. The horizontal precision here is relative to a common span. There is no absolute lower bound on that span in the original coordinates.

**Proof.** Truncate designated rows to half the average length rounded down, dropping shorter rows. We retain $m^{4-o(1)}$ flags at common length $m^{1+o(1)}$. By [1662](1662_locating_horizontal_scales_from_slope_and_intercept_ranks.md#main) both side sizes are $m^{3+o(1)}$ and the history hypothesis survives this parameter change. Use [953](953_a_light_child_at_every_prescribed_rank_in_a_true_row.md#thresholds) and [954](954_simultaneous_power_spread_in_rows_and_pencils.md#main) with exponents $0.001,1$ and the stages $E,B_1,W,B_2,F$. The exponent one gives two height ratios at least $\exp(m^{1-o(1)})$. Each active early point has $m^{1-o(1)}$ designated entries in both $W,F$.

In the common coordinates of 954 take $Q$ from the first rank. The early residual satisfies $\log(1/\tau)\ge m^{0.001-o(1)}\log Q$. The first application of [1660](1660_removing_local_multiplicity_by_clustering_points_and_lines_at_the_same_scales.md#main) in 1713 gives both gaps at least $\xi$ with $\log(1/\xi)=O(\log^2(2m)\log(2mQ))$. With $B=m^{10}/(v\xi)$ we have $\tau=B^{-\omega(1)}$. Apply [1718](1718_logarithmic_fourth_power_precision_in_balanced_incidence_tables.md#english) to obtain the set $S$ and graph of 1719. This preserves abscissa order, strict concavity, height ratios and the history bound.

In $F$ restrict to $S$ and skip each label's earliest half of designated occurrences, still counting these as history. Some row retains $m^{1-o(1)}$ entries. Any band of half-width $\min_F H_i/16$ captures only $m^{o(1)}$ of them by history, so some point lies vertically farther than that from the chord of the two extreme survivors. Since ordinates have modulus at most one, $\min_F H_i\le32$. The two transition ratios now give assertion 2's height bounds after decreasing $G$.

Apply [1719, Theorem 2](1719_strip_propagation_and_gap_transfer_to_all_other_concave_rows.md#english) to the surviving early flags together with all designated $W$ flags on $S$. The row bands supply center lines with residual $v^{\omega(1)}$. This gives the two simultaneous gaps at a cost of $m^{4-\theta}$ flags for fixed $\theta>0$. Normalize the horizontal span of $S$ to $[0,1]$. This span was at most two and at least the prior abscissa gap. Both gaps remain $v^{O(1)}$, and $\alpha$ is the reciprocal of the span in the original table.

Partition $\log H_i$ into half-open unit intervals. In $W$ keep the first $k_0=m^{o(1)}$ occurrences per label and interval. Each row lies in only one interval. Its band of half-width $H_i/100$ and $e<100/16$ bound the loss per row by $O(Tm\log^2(2m)/k_0+\log(2m))$ by history. Let $d_*=m^{1-o(1)}$ be the minimum point degree in either stage before the preceding deletions. Choose $k_0$ large enough for total loss $o(|S|d_*)$. Thus windows of length $O(|\log w|)$ have multiplicity $m^{o(1)}$ at each point. Remove the degree tails on both sides at a further cost $o(|S|d_*)$, using a sufficiently large $m^{1+o(1)}$ cutoff. Indeed the incidence bound gives $O(m^{6+o(1)}/D^2+m^{3+o(1)})$ flags at degrees at least $D$ on either side for large $D$. Discard labels now below $d_*/2$ in $E$. Only $o(|S|)$ labels are lost. On the remaining labels there were at least $d_*$ later flags each before deletion, so $W$ retains $m^{4-o(1)}$ flags.

Take $L=m^{o(1)}$ sufficiently large to bound both sizes and the row count by $m^3L$, degrees by $mL$, the early minimum point degree from below by $m/L$ and the current later flag count from below by $m^4/L$. Also require $L\ge(\log m)^2$ and absorb all history constants and $T\log^2(2m)$ into $L$. Set $k=\lceil L^{30}\rceil$. Skip the first $k$ later entries at each point and retain a most common dyadic class $[d,2d)$ of row-index differences from the $k$-th predecessor on the list before skipping. This leaves at least $m^4/L^3$ flags.

Number the rows of $W$ consecutively in blocks of $d$ rows starting with block zero. For block $j$, let $h_j$ be the initial height of block $\max(0,j-2)$ and $H_j^*$ the final height of block $j$. Each retained occurrence has at least $k$ predecessors of height at least $h_j$. No point has more than $k$ retained flags per block, since otherwise the last one's $k$-th predecessor lies in the same block. In each row any band of half-width $h_j/16$ contains at most $O(Lm/k+L)$ remaining entries.

Set $l=\lfloor m/L^{10}\rfloor$. Iteratively remove later rows shorter than $l$, early singleton rows, and labels of later degree below $l$ or early degree below $m/(2L)$. The two later tests each cost at most $m^3Ll$ later flags. Each label removed for low early degree lost at least $m/(2L)$ early singleton edges. There are at most $2m^2L^2$ such labels, costing at most $2m^3L^3$ later edges. We retain at least $m^4/(2L^3)$ later edges, giving $m^{3-o(1)}$ common high-degree labels and $m^{4-o(1)}$ early edges.

In any remaining row of block $j$ take three entries in horizontal order with both rank gaps above $l/20$. The middle entry is vertically farther than $h_j/16$ from the outer chord. Otherwise concavity above that chord puts a whole segment from the middle to one endpoint within this vertical distance, since the strict superlevel set is an interval. This contradicts $O(Lm/k+L)=o(l)$. The row band gives the upper bound. Thus every such absolute determinant belongs to
$$
                           I_j=[w h_j/16,H_j^*].
$$
Divide the row into ten approximately equal groups. Groups 1, 5 and 10 work. For a prescribed entry in groups 1 to 3 take groups 6 and 9, for groups 8 to 10 take 2 and 5, and otherwise take 1 and 10.

For a fixed label at least $l/k$ blocks occur. Keep a largest residue class modulo three. Its raw intervals $[h_j,H_j^*]$ are ordered with possible endpoint equality. Keep the first, skip successors starting at logarithmic distance at most $4|\log w|$ from its upper endpoint and repeat. At most one skipped interval extends beyond that window, and every other skipped interval contains an actual height of this point in the window. Thus each step loses only $m^{o(1)}$ blocks, proving assertion 4.

For the global version take a residue class with the most flags. Each block has at most $m^3Lk$ flags and any log window of length $4|\log w|$ has at most $m^{3+o(1)}$ retained flags. Choose $A=m^{3+o(1)}$ bounding both quantities. Group consecutive used blocks just until reaching $A$ flags, hence at most $2A$. Skip the same log window, losing at most $2A$ further flags, and repeat. Use the interval hull of the $I_j$ in each group. The gap suffices because $\log(16/w)+|\log w|<4|\log w|$. Discarding the final incomplete group leaves $m^{1-o(1)}$ groups, each with at least $A/(mL)$ rows. This proves assertion 3 and the theorem. $\square$
