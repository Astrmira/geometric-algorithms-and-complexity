# 813　一批新行内任意子区间的四角图只有平方根量级的截深

2026-12-19 · [English proof](#english) · [延续](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed) · [负端](671_one_marked_price_per_selected_fold_for_all_opposite_ends.md#main) · [横贯](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#two) · [弦上穿出](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#back) · [转移](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [新行](811_counting_intersecting_pairs_in_the_new_rows_of_a_column_piece.md#main) · [两种扫描](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#balance)

<a id="main"></a>

## 1　只计在整道蓝端上同号的接触

用 811、812 的 $E=X\times[v,w)$ 及 $q_0,\ldots,q_h$。保持整宽 $X$，令
$$
 B_E^*=\max_{0\le i<j\le h}\omega(V_X(q_i,q_j)).
$$

**定理 1。** 存在 $Z_E'\ge0$，$\mathbb E\sum_E e^{cZ_E'}=O(N)$。写 $L_E=\log(2+h)+Z_E'$，有
$$
             \boxed{B_E^*\le C(\sqrt{hL_E}+L_E).}               \tag{1}
$$
还允许 $h=1$。宽度以及见证远离两外墙的距离都不出现在估计中。

**证明。** 固定 $i<j$，先看纯标记。接触两条实际蓝边之一者按相邻行的 $w_{E,a}$ 计。其余接触按 740 第 2 节在两条蓝端上一正一负，并横贯两条红侧。取在 $q_i$ 严格负、$q_j$ 严格正的一向，称该集合为 $D$。这些符号在 $X$ 上的**整道**蓝端成立。

在左外墙上，从实际红弦接点朝 $q_j$ 走到 $g=U$。由于 $g-U$ 凸，该穿出处唯一，在它以前 $g$ 介于弦和真高度之间，故按 629 在穿出处仍有实际接触，见 793 第 2 节。穿出处可以就在弦上。在同一墙的 $q_h$ 处 $g>U$。这一论证只给出一个实际穿出位置。

<a id="pass"></a>

## 2　把实际等高点传到另一道截线

用 812 的 $F,B,L$。将 $\beta$ 在前 $h-i$ 次换面后的未查名单用于 $q_i,\ldots,q_h$，横截线取两条外墙、$\alpha$ 的截线以及 $\beta$ 所在排的两侧。由 812，未查纯标记至多 $CL$。另用 $\alpha$ 的前 $i$ 次换面，含零次，用两条外墙。以下的蓝段都只在这些范围内。

沿一行把实际屋面等高点从一条横截线传向另一条。在每列上，它沿仿射片的一条直线前进。若不遇两道蓝边，就到达另一侧，穿入或穿出的方向不变。逐列拼接时没有标记原边可以截停，因 629 避开闭层的原边。若用紧邻见证排，到微移截线以前也没有这样的原边，见 628 第 2 节。进入任一所用排的开部时，普通横穿给出开格内点，故该格内完整闭截面实际存在，因为标记原边不进开格。截线可在同一列，或截线彼此相交。此时在同一凸四边形内，避开两蓝边的等高直段穿过每条连接这两道蓝边的截线，结论不变。

**引理 2。** 以 $C_w$ 记 $\beta$ 所在排在 $w$ 的 710 端价。有
$$
             |F\setminus B|\le CL+C_w,\qquad
             |D\setminus(B\setminus F)|\le CL.                  \tag{2}
$$

**证明。** 对 $F\setminus B$ 中一项，它未被 $\beta$ 问过。若不在 $\beta$ 的上述未查名单中，将 $\alpha$ 上的从正到负穿入传至 $\beta$，所在行从 $q_a$ 到 $q_{a+1}$。于 $\beta$ 有 $g(q_a)>U(q_a)$、$g(q_{a+1})<U(q_{a+1})$。若起步 $q_h$ 为正，反向从正到负必有实际穿入，因 $\beta$ 所在格有完整截面。704 使该标签属于 $B$，矛盾。若取等则已在未查名单。否则 $q_h$ 为负。完整截面及未查名单的排除使 $q_h$ 全负、$q_a$ 全正，均沿 $\beta$ 的整个排。故计入 $C_w$。

对 $D\setminus B$ 中一项，从第 1 节外墙的实际穿出处传至 $\beta$。或实际碰到一条蓝段，或在反向扫描中实际从上方穿入。后者必属 $B$，故前者的未查名单已经足够。原接点恰在蓝段上也一样。

最后，$D\cap F$ 中一项在 $\alpha$ 的 $q_i$ 处必严格为正。因为沿此截线稍后有一次从正到负的穿入，而 $g-U$ 凸。若 $\alpha$ 在 $X$ 中，这与 $D$ 的整段负号矛盾。若 $\alpha$ 在外邻排，贴墙的 $q_i$ 点仍严格负。由 $\alpha$ 上的实际穿入，在这只邻格有完整截面，所以在该截线与墙之间有实际蓝段接触。该标签在前 $i$ 次换面尚未问过，用 $\alpha$ 的未查名单。合并得 (2)。$\square$

<a id="transfer"></a>

## 3　实际未入样三角形

用 $|B\setminus F|=|B|-|F|+|F\setminus B|$ 及 812 式 (2)。再翻转行序，得到两向纯标记估计。在任意端点采用这个论证时，负端是所问子区间的一道端点，反向扫描仍从该批新行的整端出发。合并两端价、812 余项及 $\max_a w_{E,a}$，得到纯标记的 (1)。最大行权的指数和由 811 式 (1) 给出。

在给出 $w$ 的停止列取一侧 $H$，单独根列直接取其一侧。$q_i,q_j$ 均在秩 $h$ 内。同时对所有这些选择用 806 定理 2。该篇式 (1) 中的两条蓝端只须用矩形内的实际蓝段。确实去掉这两段和原边后，740 的横贯已成立。故
$$
 \omega(V_X(q_i,q_j))\le 2\max_a w_{E,a}
              +9|G(V_X(q_i,q_j))|+Z_{q_w}+C\log(2+h).
$$
起步有界重。把上述各量的余项加进 $Z_E'$，由凸性有可求和指数矩，得 (1)。$\square$

这里没有把某一外墙上全体穿出都传给任意远的另一条截线。排除 $D\cap F$ 时，用到了整宽蓝端的一致严格负号。

<a id="english"></a>

## English proof

For the new rows $E=X\times[v,w)$ of 811 and the folds of 812, set
$$
 B_E^*=\max_{0\le i<j\le h}\omega(V_X(q_i,q_j)).
$$
There exist $Z'_E\ge0$ with $\mathbb E\sum_E e^{cZ'_E}=O(N)$ such that, writing $L_E=\log(2+h)+Z'_E$,
$$
                         B_E^*\le C(\sqrt{hL_E}+L_E).
$$

Fix $i<j$ and consider pure marks first. Pay for actual contacts on the two blue edges by incident row weights. By Section 2 of 740, each remaining contact crosses both red sides with opposite strict signs on the two full blue edges. Let $D$ be those negative on $q_i$ and positive on $q_j$. On the left wall start at the actual chord contact and move toward $q_j$ to the exit through the true roof. This exit is unique by convexity of $g-U$, and the intervening segment is between the chord and the true roof. Thus the exit is actual by 629, as in Section 2 of 793. At $q_h$ the sign on this wall is positive.

Use $F,B,L$ of 812. After the reverse prefix of $h-i$ changes, apply the unqueried bound on $q_i,\ldots,q_h$ to the two outer walls, the transversal of $\alpha$ and both sides of the run of $\beta$. Also use the forward prefix of $i$ changes, possibly zero, with the outer walls. Each list has at most $CL$ distinct unqueried pure marks.

An actual roof equality in a row continues toward another transversal along the straight equality line of the affine panel. Unless it hits a blue edge, it reaches the other side, preserving crossing direction. Iterate across columns. No marked edge can interrupt this continuation by 629, including on the seams. Within an adjacent witness run up to its displaced transversal use Section 2 of 628. An ordinary crossing in the interior of a run gives an open cell contact and hence a complete actual section in that cell since no marked edge enters the open cell. In a single quadrilateral even intersecting transversals cause no problem. A line spanning the red sides without meeting the blue sides crosses every transversal joining the blue sides.

We claim, with $C_w$ the endpoint price of 710 in the run of $\beta$,
$$
                |F\setminus B|\le CL+C_w,\qquad
                |D\setminus(B\setminus F)|\le CL.
$$
A member of $F\setminus B$ is unqueried by the reverse scan. Unless counted by its unqueried list, propagate the forward entry to $\beta$ in its row $[q_a,q_{a+1}]$. There the signs are positive at $q_a$ and negative at $q_{a+1}$. A positive sign at $q_h$ would give an actual reverse entry by completeness of the section, forcing membership in $B$ by 704. Equality is already charged. Otherwise the sign at $q_h$ is negative. The complete section and exclusion of the unqueried blue contacts extend the negative and positive signs at $q_h,q_a$ to the whole run of $\beta$. Charge $C_w$.

For a member of $D\setminus B$, propagate the actual exit on the outer wall toward $\beta$. A blue contact is paid by the reverse unqueried list. Otherwise the reverse entry would be in $B$. This includes exits already on blue edges. Finally, a member of $D\cap F$ is positive at $q_i$ on $\alpha$ by convexity and its later forward entry. Inside $X$ this contradicts negativity on the whole edge. In a borrowed adjacent run the shared wall still has a negative sign. The actual forward entry gives a complete section there, so there is an actual blue contact between $\alpha$ and that wall. The label is new after the forward prefix and is paid by its unqueried list. This proves the claim.

Use $|B\setminus F|=|B|-|F|+|F\setminus B|$ and (2) of 812. Reverse the order for the opposite orientation. This gives the pure-mark estimate, adding the endpoint prices and the maximum incident row weight to the excess. The latter has a summable exponential moment by (1) of 811.

On either side $H$ of the stopping column witnessing $w$, or of the isolated root column, both queried folds have rank at most $h$ from that end. Use Theorem 2 of 806 simultaneously for all choices. In (1) of 806 one may use just the actual blue segments of this rectangle since 740 already gives the crossing after their removal and the edge charge. Hence
$$
 \omega(V_X(q_i,q_j))\le 2\max_a w_{E,a}
               +9|G(V_X(q_i,q_j))|+Z_{q_w}+C\log(2+h).
$$
The starts have bounded multiplicity, so all the indicated excesses can be combined by convexity. The use of the strict sign across the whole width in bounding $D\cap F$ is essential to this proof. $\square$
