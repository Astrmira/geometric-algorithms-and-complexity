# 852　只在组的一面外墙上读两端，不枚举组内所有原列

2026-12-19 · [English proof](#english) · [原记录](851_opening_a_blue_contact_between_two_original_stops.md#wall) · [有序表](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#main) · [保留](782_two_independent_reserves_and_direct_signals_at_corners.md#main) · [原边名单](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test) · [单端](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [两项](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#axis) · [对端](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#read)

<a id="main"></a>

## 1　原端和借用的对岸端可以在同一张表里

使用 851 的段 $D$，在一面外墙 $H$ 上取一个端角。若为原端，用本岸最边原列。若为新端，用对岸原记录并指定朝 $D$ 的第一行。两者均给出该角的实际位置、真折线支撑、沿墙的排和侧向。这些端价仍用 710，不需要实际标记在整个列组上延续到另一端。

**引理 1。** 每角用 806 的秩读法或从这个角沿真折线出发的宽度读法仍有原估计。宽度按真实经过的原列数计，目标处的原列仍须含所用第一行并有待求原端。对一批同墙开区间深度有界、端点均在此墙有上述记录的区间，806 第 3 节的 $x_H$ 指数和估计仍成立。开区间计重时端点可相接，但非空区间在同点同向相接的个数也有界。

**证明。** 起步正是 806 的原记录或紧邻记录。允许先保住指定最边原列和相应邻排；紧靠第一行的格唯一。将墙侧记录按**本岸最边原列所在空间格、排、侧及方向**列入 806 第 3 节的有序表。每条对岸端只走过紧贴这一角的第一行到本岸，不沿宽度复制。固定小表端记录及入射，紧靠该行的格唯一，依 782 只试同排至多九列之并中的有界种选择。所需原列及对岸端与原检验两头的列可以同时保留，所需数目为常数。故该表的期望长仍为 $O(N)$，806 的证明适用。$\square$

<a id="opposite"></a>

## 2　从一个端出发，另一角离对端有至多 $b$ 步

对完整矩形 $K$，沿 $H$ 在 $D$ 的闭侧内取一段。$H$ 可为 $K$ 的外侧或内部红缝，$D$ 也可在 $K$ 外紧邻。若一角等于 $D$ 的一个端，另一角离 $D$ 的另一个端至多 $b$ 次普通换面，则存在 $Z_D\ge0$ 使
$$
         x_H(K)\le Z_D+C\log(2+b),\qquad
                   \mathbb E\sum_D e^{cZ_D}=O(N).                 \tag{1}
$$
对段的两侧和两个方向可取同一 $Z_D$。这里 $x_H$ 是 806 中从 $H$ 拆开的原边费，包含未拆图的 $x$。$H$ 在外侧时只取向内一块。

**证明。** 只减半纯标记，作引理 1 的有序表。给定大表和 $j\ge0$，对每段至多选择一个 $b<2^{j+1}$ 且 $x_H(K)\ge u$ 的实际使用。先固定墙侧和方向。保住两角处两份原端记录，指的是 $D$ 的两端，同时保住最边原列、靠近墙的所需入射及 $K$ 的两头原列，联合成功概率有绝对正下界。

成功对象在有序表轴上写出 $D$ 的**整个**侧区间。每轴上这些区间闭覆盖有界，因不同组在同一本岸原列上不重叠，同一原列内各段纵向分开。小表轴用保留下来的原格和排，不把两种几何不同的侧合成一条支撑线。若表长为 $T$，两端间含超过 $k$ 项的成功区间至多 $CT/k$。其余的记录对候选至多 $CTk^2$，每对给出两头的坐标及方向。沿同一原排从对端走至多 $2^{j+1}$ 步，得到另一角及支撑。所有换面都是真折线，固定真面后原列所在的排给出这个次序。每份资料用 801 推论 2 两向，条件尾界为 $2e^{-u/8}$。一份资料在大表上至多解释常数个成功对象，因为已指定段的整个侧区间及入射，每段只报一次。

对 $k=\lceil e^{u/64}\rceil$，先计成功，再除以保持概率，得
$$
     \mathbb E\,\#\{D:\exists b<2^{j+1},\ x_H(K)\ge u\}
                                \le C N\,2^j e^{-c_0u}.
$$
取 $u=z+C'(1+j)$，$C'$ 足够大，求和并积分即得 (1)，加上两墙两向只改变常数。$\square$

这一步把 815 式 (2) 推广到一只原列内被别处的端线分成很多段的情形。没有假定相邻两份大表记录在小表里仍相邻。

<a id="english"></a>

## English proof

Use a piece $D$ of 851 and one of its outer walls $H$. An old end uses the outermost original column. At a new end take the opposite original record and specify the first row facing into $D$. Either gives the position, true fold supports, run and direction. Use 710 for their prices.

**One or two records.** The rank and width reads of 806 remain valid from each such corner. Width counts actual original columns and the target must still be an original column containing the first row with the required terminal. For intervals of bounded overlap with endpoints recorded on this wall the estimate of Section 3 of 806 applies. Indeed these are original or immediate neighbor starts. Use the actual incident cell, run, side and direction of the outermost column for the ordered list. An opposite record crosses just the incident wall through the specified first row. In the smaller sample this cell is unique and the unions of at most nine adjacent columns containing that unit give bounded choices by 782. Only a constant number of original records and columns need simultaneous retention. Expected table length stays $O(N)$.

**Opposite end.** Let $H$ be a side or internal seam of a rectangle $K$, using an interval on this side of $D$. The piece may be immediately outside. Suppose one corner is an end of $D$ and the other is within $b$ changes of its opposite end. Then $x_H(K)\le Z_D+C\log(2+b)$ with $\mathbb E\sum_D e^{c Z_D}=O(N)$. Use the split charge of 806, taking just the inside when $H$ is exterior.

Fix side and orientation. Halve only the pure marks. For a given large table, choose at most one use per piece with $b<2^{j+1}$ and $x_H(K)\ge u$. Preserve both original records at the two ends of $D$, the outermost original column, the necessary incidences and the two extreme original columns of $K$. Joint success has probability bounded below.

For each success use the entire side interval of $D$ on the ordered axis above. Overlap is bounded since the incident original cell and run are preserved and the pieces partition their column vertically. With smaller table length $T$, at most $CT/k$ successful intervals contain more than $k$ items. The remaining pairs require at most $CTk^2$ candidates. Each pair locates both ends. Walk at most $2^{j+1}$ changes from the opposite end in the preserved original run, with order fixed by the true folds. Apply Corollary 2 of 801 in both directions for conditional tail $2e^{-u/8}$. The full side interval and incidence have bounded multiplicity, and only one use per piece was requested.

Take $k=\lceil e^{u/64}\rceil$. Counting successes and dividing by the retention bound gives at most $CN2^j e^{-c_0u}$ pieces in expectation. Set $u=z+C'(1+j)$, sum and integrate for sufficiently large $C'$. Both walls and orientations cost a constant factor. This extends (2) of 815 without assuming that consecutive original records remain consecutive after thinning. $\square$
