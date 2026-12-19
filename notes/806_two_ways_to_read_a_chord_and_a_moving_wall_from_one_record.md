# 806　已知一条内缝的两个真角，就能同时检验两边和弦上接触

2026-12-19 · [English proof](#english) · [原边](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test) · [两片](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#two) · [超额](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main) · [近端](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#second) · [未知间隔](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#proof) · [退回](805_one_fixed_lower_witness_pays_the_positive_exits_of_a_whole_chain.md#main)

<a id="main"></a>

## 1　整图可以在任意一道已知红缝上计费

设 $A=V_X(v,w)$ 是 782 长列上的四角图。给定一道内部红缝或外红侧 $H$，按它分成至多两块。用 $x_H$ 记两块各自 $Y$ 的原边名单之并的 $p$ 倍大小。令 $\gamma_H$ 为 $H$ 上两真角的直弦。$\omega$ 仍计实际非真面接触。

**引理 1。** 同时有
$$
 \begin{aligned}
     x(Y_X(v,w))&\le x_H,\\
     \omega(A)&\le x_H+\omega(\widehat v)+\omega(\widehat w)
                               +\omega(\gamma_H),\\
     |G(\gamma_H)|&\le |G(A)|.
 \end{aligned}                                                     \tag{1}
$$

**证明。** 拆后图只低不高。去掉原边和两条蓝线的名单，余下横贯在 $H$ 上给一点，高度不低于 $\gamma_H$，两端异号。沿墙往负端走至弦，按 805 第 2 节，经过的点都在拆后闭层中，故确有实际接触。反过来，纯标记碰到弦就碰到拆后图，按 629 式 (3) 可在原图上找到它。$\square$

<a id="transfer"></a>

## 2　有一份起步记录的两种读法

取已保留的端线记录 $q$，并指定以下读法之一，参数为整数 $a\ge0$。

* **秩。** 在记录所在的排侧或给定的紧邻原列侧取 $H$，两角都在所给起点的 $a$ 次换面以内。若用邻列，要求从起点朝指定第一行进入该列。
* **宽度。** 从 $v$ 在 $q$ 的位置，沿同一真实折线最多穿过 $a$ 列，读到一条含有从 $v$ 朝 $w$ 第一行的原长列。该列有真实端 $w$，$H$ 取其任一侧。允许此列恰在 $X$ 外且用共墙。也允许交换 $v,w$。

**定理 2。** 有非负量 $Z_q$ 使 $\mathbb E\sum_q e^{cZ_q}=O(N)$，同时对上述全部图，
$$
      \boxed{x_H+\omega(\gamma_H)
           \le 9|G(A)|+Z_q+C\log(2+a).}                          \tag{2}
$$
其中用于 $x_H$ 的单独界为 $x_H\le Z_q+C\log(2+a)$，不需要纯标记数。

**证明。** 固定真面及余量，只减半纯标记。保住所用起步、指定原列及矩形两头的长列。按 781、782，联合成功概率有统一正下界。秩读法从起点在本排直读，或由起点位置和入射在所保邻格取紧邻第一行。邻格沿该开小边紧靠屋面的一侧唯一。若要指定邻列，至多九列之并包含该单位，故候选数有界。宽度读法用 800、802 第 2 节。对 $a<2^{j+1}$，小表的每份起点合计至多 $C_1 2^{C_2 j}$ 份候选角对、支撑及 $H$ 的资料。此处不枚举 $H$ 两头以外的宽度。

每份资料沿 $H$ 两向分别用 801 推论 2。任一成功项有 $x_H\ge z$ 的条件概率至多 $2e^{-z/8}$，因为至少有一侧达到 $z/2$。对弦本身，若其固定非真面名单长 $b$，记实测纯标记数 $g$，则
$$
                \Pr\{pb-8g\ge z\mid\text{小表}\}\le e^{-z/32}
                \qquad (z>0).
$$
已保标记只会提高实测数，余下标签的独立补回率至少 $p/4$。这是 674 的同一估计。由 (1)，$\omega(\gamma_H)=pb+g\le9|G(A)|+(pb-8g)_+$。分别作 800 第 3 节的预选和按档扣除，取两项之和给出 (2)。$\square$

<a id="axis"></a>

## 3　两角本身就在同一侧的选线表中

还有一种不用秩和宽度的情形。取一批 $H$ 上的闭折线区间，按格、排、侧和实际高度计，覆盖重数有固定上界。要求各端在该侧或紧邻排有端线见证，能在小表记录在同一侧上，含两头的真实支撑。允许在红侧一岸的端点向另一岸记一次，按 650 第 2 节的有界入射。

则该批 $x_H$ 有可求和的指数矩。确实小表总长 $T$ 的期望为 $O(N)$。一对项决定 $H$、区间和起步资料。按 634，包含超过 $k$ 项的成功区间至多 $CT/k$，其余至多 $CTk^2$ 份候选。每份候选仍只检验两次 801 的第一份达到阈值的名单，且由重数只对应常数次实际使用。取 $k=\lceil e^{z/64}\rceil$，积分即得。两端有 710 见证时，合并 (1) 第一项和 710 就得到同批整图权的指数矩。

整个证明没有要求从实际相遇的未标记三角形上直接沿 805 的长回路走完。只从短弦与原边名单作一次转移。

<a id="english"></a>

## English proof

### 1. Charging on an internal seam

Let $A=V_X(v,w)$ be a four-corner graph in 782. Split at an internal red seam or outer red side $H$, obtaining at most two pieces. Let $x_H$ be $p$ times the size of the union of their edge lists in their respective layers $Y$. Let $\gamma_H$ be the chord of the two true corners on $H$. Weights $\omega$ count actual nonsample-face contacts.

**Lemma 1.** Simultaneously,
$$
 \begin{aligned}
 x(Y_X(v,w))&\le x_H,\\
 \omega(A)&\le x_H+\omega(\widehat v)+\omega(\widehat w)+\omega(\gamma_H),\\
 |G(\gamma_H)|&\le |G(A)|.
 \end{aligned}
$$
**Proof.** Splitting only lowers heights. After removing the edge and blue lists, a crossing meets $H$ at or above the chord with opposite signs at the two ends. Follow it toward the negative end to the chord as in Section 2 of 805. The route stays in the split layers, so contact is actual. In reverse, any pure mark hitting the chord hits a split graph and therefore the parent by (3) of 629. $\square$

### 2. Two readings from one start

Use a terminal record $q$ and a nonnegative integer $a$.

* **Rank.** Take $H$ on the recorded run side or on the specified immediately adjacent original column at the start. Both corners are within $a$ switches of this start. In the adjacent case enter the column through the indicated first row.
* **Width.** From $v$ at $q$ walk along that true fold through at most $a$ columns to read an original long column containing the first row from $v$ toward $w$. Its actual terminal is $w$. Take either side of that column as $H$. It may lie immediately outside $X$ if using the shared wall. The ends may be interchanged.

**Theorem 2.** There are nonnegative $Z_q$ with $\mathbb E\sum_q e^{cZ_q}=O(N)$ such that simultaneously
$$
 x_H+\omega(\gamma_H)\le 9|G(A)|+Z_q+C\log(2+a),\qquad
 x_H\le Z_q+C\log(2+a).
$$

**Proof.** Fix true faces and reserves and halve only the pure marks. Retain the start, the specified original column and both extreme columns. Joint success has probability bounded below by 781 and 782. For rank, read directly on the run or locate the first unit in the retained adjacent cell from the starting incidence. The cell immediately across the open unit just below the roof is unique. Only boundedly many unions of at most nine columns contain it. For width use Section 2 of 800 and 802. For $a<2^{j+1}$ there are at most $C_1 2^{C_2j}$ data sets of corners, supports and $H$ per small starting item. The widths beyond these data are unrestricted.

On each side of $H$ use Corollary 2 of 801. Conditional on the table each data set gives probability at most $2e^{-z/8}$ of any success with $x_H\ge z$, since some side accounts for at least $z/2$. For the fixed chord list of size $b$ among nontrue labels and actual pure count $g$, we have
$$
 \Pr\{pb-8g\ge z\mid\text{small table}\}\le e^{-z/32}
 \qquad(z>0).
$$
Retained marks can only help. Each remaining label returns independently with probability at least $p/4$, as in 674. By Lemma 1, $\omega(\gamma_H)=pb+g\le9|G(A)|+(pb-8g)_+$. Apply the preselection and bin subtraction of Section 3 of 800 separately to these two quantities and add the resulting excesses. $\square$

### 3. Both corners registered on a single side

Consider closed intervals on $H$ of bounded depth per cell, run, side and actual height. Each endpoint has a terminal witness there or in the immediately adjacent run, recordable with its true supports on the same side in the small table. Transfer across the wall with bounded incidence as in Section 2 of 650.

Then $x_H$ has summable exponential moments over this family. The small table length $T$ has expectation $O(N)$. A pair of items determines $H$, the interval and the starting data. By 634 at most $CT/k$ successful intervals contain more than $k$ items, and at most $CTk^2$ readings cover the rest. Each reading tests only two first-threshold lists of 801, with bounded actual use by depth. Take $k=\lceil e^{z/64}\rceil$ and integrate. With witnesses as in 710, the first bound of Lemma 1 and 710 give the same estimate for full graph weights.

A nonsampled triangle never needs to follow the long return of 805. Only the chord and the split edge lists are transferred.
