# 914　接缝真高度的任意固定次矩只需按共同行记账

2026-12-19 · [English proof](#english) · [真交段](615_exponential_conflicts_per_projected_side_in_the_spatial_core.md#edge) · [主扫描](702_a_hidden_second_scan_controls_neighborhoods_of_all_subsets.md#powers) · [穿入](704_reading_crossings_by_two_descents_or_a_first_closure.md#main) · [整列](706_pricing_new_row_graphs_without_a_row_repetition_term.md#main) · [小表](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [同时成功](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#select) · [端列](913_two_end_columns_and_one_fixed_table_for_each_wall_overlap.md#main)

<a id="main"></a>

## 1　两根端列各扫到公共部分的另一头

取 913 的原红接触 $c$，$h=|c|$。在 $D_0$ 所在排取 782 第 3 节的向内微移截线，从 $q_0$ 向 $q_h$ 扫，记为 $\alpha$。在 $D_h$ 从 $q_h$ 向 $q_0$ 扫，记为 $\beta$。两条线可以在相反岸，也可以在同一排。每条都在**自己的端列内**经过这 $h$ 个完整仿射片。末道折线即使是排外缘，仍在开弦横过普通真换面，可读至紧接的一小片。两端可由不同的原列给出。

以下将满足 $\mathbb E\sum_c e^{\gamma Z_c}=O(N)$ 的非负量称为有指数和界，$\gamma>0$ 可缩小。常数份这种量的和仍有此性质。

**引理 1。** 对每道接触，两次扫描可取同一份成功的删样。702 式 (1) 的两项、812 引理 1 及其式 (2) 同时成立，所需余项之和 $Z_c$ 有指数和界。812 的 $L$ 用 $\log(2+h)+Z_c$。沿蓝折线延伸时可用共墙、两条截线和两根端列的外侧。

**证明。** 每一道折线在这两根列上直通同一普通真交间隔，见 641 第 3 节。微移可沿起步排允许的一侧作，截线与共墙之间始终在同一排中。用 782 第一张候选表。依 812，给定 $A,T_*,K,S$，在 $S$ 中未保真的标号独立以 $1/3$ 恢复为真。每一固定起步分别用 702、715 的统一尾界。主扫描不读取任何旁查记录，另一端也不向其交付信息。

给定大表两起步同时成功的概率有绝对正下界。取成功实现中两次余项和最小的。若超过 $z$，每个成功实现至少一项超过 $z/2$。取候选截断 $j=\max(1,\lceil\delta z\rceil)$。超限和限内的期望数分别至多 $Ce^{-c_1 j}N$ 和 $Ce^{C_1j-c_2 z}N$，由 782、812 及 913 的每列四次界。取充分小的 $\delta$，给出指数和界。两次换面计数相减时，两串真支撑只在端部相差至多两项，同一支撑取同一个恢复位，故 812 式 (2) 仍成立。$\square$

<a id="moment"></a>

## 2　不在短接触外面收费

记 $u_y$ 为共墙第 $y$ 行的闭真屋面线段，$g_y$ 为其纯标记数，$w_y=\omega(u_y)$。

**定理 2。** 对每个固定实数 $s>1$，
$$
       \boxed{\displaystyle
       \mathbb E\sum_c\left[\sum_{y=1}^{|c|}w_y^s-C_s|c|\right]_+
                 =O_s(N).}                                        \tag{1}
$$

先数纯标记。在两根端列内取所用行的所有蓝小边 $e$，$b_e$ 为该边的纯标记数。按 615 式 (3)，
$$
                     \mathbb E\sum_{c,e} b_e^s=O_s(N).             \tag{2}
$$
确实同一真实交间隔上位置重数有界，每根原列至多为四个端点服务。把纯标记数先按整间隔合并，再取幂。零接触小边不收费。

按 706 的等高线论证，一次墙上相遇若就在蓝边则给该边。否则在一个行进方向上从高向低穿入。沿**这一方向的扫描所在岸**的同一面板追到微移截线。由 629 原边不能截停。若先遇蓝边，仍给该边；否则保持穿入方向，由 704 归入该行的新失败。每条蓝边至多邻接两行。对两次前 $h$ 轮用 702 式 (2)，得
$$
          \sum_y g_y^s\le C_s\left(h+ Z_c^s+\sum_e b_e^s\right).   \tag{3}
$$

<a id="real"></a>

## 3　把纯标记换成实际权

对 $s=2$ 可直接用 912 式 (3) 和 913 引理 2。给出一般次幂的证明。固定 913 的小表几何项。沿直墙，非真面仿射高度减 $U$ 为凸函数，且无整段取等。因此一个标号至多在两个位置取等，每个位置至多给两个闭行，即至多出现四次。按每个标号自己的出现次序给各次编号 $1,\ldots,4$。

固定编号。各行名单两两不交。若名单长为 $n_y$，实测纯标记数为 $a_y$，则 $T_y=(pn_y-8a_y)_+$ 相互独立，且 $\Pr(T_y>t)\le e^{-t/8}$，用 912 的负指数计算。取 $\lambda=1/16$，$\mathbb E e^{\lambda T_y}\le2$。对任意 $k$ 元行集取乘积，再对 $\binom hk$ 种集合及 $k$ 求和，得到
$$
              T_{(k)}\le C\log(\mathrm e h/k)+Z/k
                    \quad(1\le k\le h)                           \tag{4}
$$
同时成立，$T_{(k)}$ 为递减重排，$\Pr(Z>z)\le C e^{-z/16}$。这里可取 $C=64$，因为每个 $k$ 的尾概率至多 $e^{-z/16}(2(k/(\mathrm e h))^3)^k$。取四个编号的最大余项。按 913 引理 2 转回实际接触，得有指数和界的余项。

每一份权至多 $9a_y+T_y$。将 (4) 取 $s$ 次幂求和得 $O_s(h+Z^s)$，用 (2)、(3) 即得 (1)。$\square$

特别地，825 的 $A(c)$ 满足 (1) 中相应的线性超额界。没有将每条接触上逐行的最大值再乘 $h$。

<a id="english"></a>

## English proof

On a contact of 913 use the admissible inward perturbed line of 782 §3 in $D_0$ from $q_0$ towards $q_h$ for scan $\alpha$, and one in $D_h$ in the reverse direction for scan $\beta$. They may lie on opposite banks. Each crosses all $h$ shared panels in its own end column, including an ordinary switch at the far end. Even an outer fold of the run is crossed on its open part with a short continuation.

Call an error exponentially summable if $\mathbb E\sum_c e^{\gamma Z_c}=O(N)$ for some $\gamma>0$. Both estimates of 702 (1), Lemma 1 and (2) of 812 hold on a common successful thinning with exponentially summable combined error $Z_c$, using $L=\log(2+h)+Z_c$. Indeed the folds continue through the same ordinary true interval by 641 §3, so the common wall, outer sides and the two scan lines are available for the extensions of 715. Given $A,T_*,K,S$ as in 812 and the first table of 782, the remaining trials in $S$ independently restore truth with probability $1/3$. Apply 702 and 715 separately at each fixed start, keeping all secondary results and the other scan hidden from the main scan. The two starts succeed together with probability bounded below given the large instance. Minimize the combined error over such outcomes. If this minimum exceeds $z$, at least one error exceeds $z/2$ on every success. With $j=\max(1,\lceil\delta z\rceil)$ the expected exceptional count from the truncation and the count from listed starts are bounded by $Ce^{-c_1 j}N$ and $Ce^{C_1 j-c_2z}N$, respectively, by 782, 812 and the four-use bound. Choose $\delta$ sufficiently small. The ordered lists of entered supports for opposite scans of the same subrun differ as sets by at most two replacements, and the same identity has the same restoration bit, as required for 812 (2).

For the closed roof segment $u_y$ in each common row write $g_y$ for its pure mark count and $w_y=\omega(u_y)$. For every fixed real $s>1$ we prove (1). Count marks $b_e$ on all blue edges of the shared panels in the end columns. The sum of $b_e^s$ over these uses has expectation $O_s(N)$ by 615 (3), bounded point multiplicity in each ordinary interval, and at most four uses per column. Combine counts within the interval before taking powers, charging nothing for zero counts.

For a pure contact away from a blue edge, use the direction in which the mark crosses the roof downwards. Follow the actual equality line in the panel on the bank of that scan. No marked edge stops it by 629. It reaches a blue edge or crosses the scan line in the same direction, giving a new failure of the corresponding round by 704. A blue edge serves at most two rows per use. Applying 702 (2) to the first $h$ rounds of each scan gives (3).

For the transfer, fix the geometric entry of 913. A nontrue affine height minus the roof on a straight wall is convex with no interval of equality. Each label therefore occurs at most four times in the closed lists, with two possible equality points each on at most two rows. Give occurrences their ordinal numbers per label. For a fixed ordinal the lists across rows are disjoint. Conditional on the smaller instance, $T_y=(pn_y-8a_y)_+$ for list sizes $n_y$ and selected counts $a_y$ are independent with $\Pr(T_y>t)\le e^{-t/8}$ by 912. Thus $\mathbb E e^{T_y/16}\le2$. For any size $k$ apply this moment bound to each sum over $k$ rows and use $\binom hk\le(\mathrm e h/k)^k$. The failure probability for (4) with $C=64$ and $Z=z$ at this $k$ is bounded by $e^{-z/16}(2(k/(\mathrm e h))^3)^k$. Sum over $k$ and take the maximum error across the four ordinals. Lemma 2 of 913 makes it exponentially summable. The weight per list is at most $9a_y+T_y$. Summing the $s$-th powers in (4) costs $O_s(h+Z^s)$ since $s>1$. Combining with (2) and (3) proves (1), in particular the required bound for the roof part of 825.
