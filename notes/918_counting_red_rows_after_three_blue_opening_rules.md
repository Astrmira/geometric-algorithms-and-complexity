# 918　整组开缝、单侧开缝和按组截短后的红费用都可换成行数

2026-12-19 · [English proof](#english) · [整组](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [新墙](856_column_pieces_and_residual_segments_after_grouping_columns.md#main) · [双端](857_cuttings_after_opening_contacts_supported_by_one_group_of_columns.md#main) · [单端](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [延长](863_external_witnesses_across_one_full_group_in_the_old_surface.md#main) · [单端定理](865_a_cutting_criterion_for_one_sided_stops_and_straight_paths.md#main) · [按组延长](869_walking_whole_groups_from_unaligned_ends_of_original_blue_contacts.md#extend) · [费用](870_reading_a_group_cut_from_the_first_row_or_an_exposed_side.md#main) · [截短定理](872_a_cutting_bound_after_trimming_a_fixed_number_of_groups.md#main) · [远端](917_red_subintervals_with_real_endpoints_at_a_distance.md#main)

<a id="main"></a>

## 1　同一份比较

使用 857、865 或 872 任一种开缝。仍以 $M$ 记去掉红费用后的总量，分别为
$$
 N+\mathbb E\sum_{b\in B}(1+\log|b|)^4,\qquad
 N+\mathbb E\sum_{(G,t)\in T}(1+d_G+r_t)^\eta,\qquad
 N+\mathbb E\sum_{(G,t)}(1+W_{G,t})^\eta .
$$
$0<\eta\le1$ 固定，第三种的 $S$ 固定。长段之间完整红子接触的实际费用记为 $L'(c)=A'(c)+Q'(c)$。$|c|$ 是这一子接触的行数。

**定理 1。** 有
$$
                 \mathbb E\sum_c[L'(c)-C|c|]_+=O(M).             \tag{1}
$$
因此每篇的切割数上界均可写成
$$
                 O\left(M+\mathbb E\sum_{c\in F}|c|\right),      \tag{2}
$$
$F$ 只须在相应长段图中断开所有无向圈。常数可依赖相应篇中的固定参数。这里沿用各篇的几何假设、避让和一般位置约定。开缝选择可以看完原样本。

**双端。** 851 的横切从不打断两组之间的一条原红接触。每条新接触对应一条不同的原接触，真高度项不变，墙上每个新底弦都在原弦以上或与之相同。故 $Q'\le Q$。直接用 914、916。

<a id="ends"></a>

## 2　单端和按组截短的例外权

其余两种按 917 检查。每个红接触在相配两段之一结束才停止。按 913 的同一约定取至多两段，各在一头结束。每段按两面两端至多用四次。下界为两端段图在墙上底弦的最大值。若一段兼两端，较长段弦可略。每段的底弦又不低于该组贴墙原列的旧弦。闭墙中的原边可计入任一端段 $D$ 的 $x_D$，触下界者计入两份 $\omega(V_D)$。

这里 $x_D$ 和 $\omega(V_D)$ 的指数和期望均为 $O(M)$。单端用 863，两头选线按 860 式 (2) 支付，整段原边从一端读本组全宽 $d_G$。按组截短用 870 推论 2 和该篇的 $\mathbb E\sum_D a_D^\eta=O_S(M)$，每个段内的行区间都满足延长假设。真实端原记录的 $\widehat q$ 由 781、782 支付。开缝端用原来源的同一真实交间隔。每份原来源只负担有界个实际端角，第三种允许 $O(1+S)$。这些量的和给出 917 的第一项。

<a id="overlap"></a>

## 3　同一位置被多少个子接触借用

对每一子接触，取两岸所在组中对应的这 $h$ 行。两整组在这些行上组成原配对矩形。以两头所取的段端作证。单侧在本组中就能回到原来源一侧，见 863；按组截短用 869 推论 2 及引理 3，向每边至多再补 $S$ 个整组。只在开缝前的原曲面延长。从原来源用 782 的固定微移截线，即使它在外侧紧邻的排内也可用。真实记录的有界重数同第 2 节。

为核对逐位置重数，先固定一行的一个原小格和局部入射。原极大行上各整组依次出现，每组占一个连续区间。沿此行向两侧各走 $S+2$ 道组间分隔，单侧情形取 $S=1$。凡延长矩形经过这只小格，实际共墙必在这些分隔中。在一条给定分隔的这一行，两岸的段均唯一，至多有一个子接触。因而重数为 $O(1+S)$，与每组原列数无关。

若该位置在紧邻的借用排上，先选被借排走向矩形的一侧。该行沿此侧至多有一个相配的第一只原长列，就从它开始作上述计数。这也包括借用位置在删去的单格内。若位置恰在一个接头或一道折线上，分别对有界个局部入射取同一估计。故 917 对面板、蓝边及三面点所用重数假设均成立。

<a id="read"></a>

## 4　只读第一端，不在小表重建横切

从第一端的原来源沿折线到共墙。在单侧情形过至多 $d_G$ 根原列，在按组截短情形过至多 $W_{G,t}$ 根。若为原端，在共墙直接起步。用 861 引理 1 第一项，在给定距离界内枚举共墙、局部方向及邻接的第一行。对于按组截短，同一步沿整道真折线进行，见 870 第 3 节。另保住贴墙的原列，读至另一端时不要求那里有小表端线。只保常数份原入射，故联合成功率仍有绝对正下界。真实端角、方向及第一行固定时，实际子接触唯一。

按两种定义，每次选线至多给常数个起步，$\log^3(2+w)\le C_\eta(1+w)^\eta$。所以 917 式 (1) 由 $M$ 支付。该篇定理 1 现在给出 (1)，代回 865、872 得 (2)。$\square$

这里没有给任意宽度的蓝接触免费开缝。$M$ 中各自的蓝费用和固定参数限制保留。

<a id="english"></a>

## English proof

Use the whole-group rule of 857, the one-sided rule of 865, or the fixed-$S$ trimming of 872. Denote their respective budgets before red costs by $M$, as displayed in §1, with the same fixed parameters and input conventions. Let $L'$ be the actual red price of a full contact between surviving long segments. The expected sum of $[L'(c)-C|c|]_+$ is $O(M)$. Thus each corresponding cutting bound is $O(M+\mathbb E\sum_{c\in F}|c|)$ for any feedback set in the resulting segment graph.

For 857 a red contact between groups is never split internally by 851. Each surviving contact corresponds to a distinct original contact with the same roof. The new side chords are no lower than the old ones, so $Q'\le Q$. Apply 914 and 916.

For the other rules verify 917. Choose end segments as in 913, at most four uses per segment. The bottom is the maximum of their side chords, dropping the longer segment when the other supplies both ends. Each segment chord is no lower than the old side chord on its outermost original column. An original edge in the closed wall contributes to $x_D$ for either end segment $D$, and contact with the bottom to at least one end graph. For the one-sided rule use 863 and 860 (2), reading original edges across width $d_G$ from one end. For trimming use 870 Corollary 2 and $\mathbb E\sum_D a_D^\eta=O_S(M)$. Thus both $x_D$ and $\omega(V_D)$ have expected exponential sums $O(M)$. The ordinary true intervals at the ends have the same bounds by 781–782 at their original sources, with bounded use depending on $S$.

Take the shared rows in the two incident whole groups. They form an original paired rectangle. In the one-sided case the source is available on a side of its own group by 863. For trimming apply 869 Corollary 2 and Lemma 3, adding at most $S$ whole groups on either side. Extend before opening any seams, and use the original perturbed scan lines of 782, allowing an immediately adjacent run. To check positional multiplicity, fix an original row cell and incidence. Each group along this row occupies a consecutive interval. The actual intergroup wall of any rectangle using the cell is within $S+2$ group separations along the row in one direction or the other, taking $S=1$ in the one-sided case. At a given such separation the row determines its two segments and hence at most one contact. For a position in an adjacent borrowed run first fix the side towards the rectangle. The paired first original long column is then unique, so start the same count there. This covers even a borrowed singleton. At a joint or fold sum over the bounded local incidences. Thus the multiplicity needed at panels, blue edges and triples is $O(1+S)$ independently of group widths.

From the original record of the first end to the actual wall the distance is at most $d_G$ in the one-sided case and $W_{G,t}$ for trimming. An original end can start on the wall. Read the first row and wall incidence by 861 Lemma 1(i) and 870 §3. Retain also the original column at the wall, allowing the opposite end to be read by rank without reconstructing the openings. Only constantly many original incidences need joint retention, and the actual first row and end incidence determine the contact. Each cut supplies constantly many such starts. By $\log^3(2+w)\le C_\eta(1+w)^\eta$, (1) of 917 is paid by $M$. This proves the claim by 917 and the original cutting theorems. The blue charges and fixed-parameter restrictions remain.
