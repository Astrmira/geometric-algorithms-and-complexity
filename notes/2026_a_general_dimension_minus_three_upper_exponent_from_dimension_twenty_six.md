# 2026　一般凸集弱网从第二十六维起可在指数中减去三或更多

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [未配对项](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) · [曲率乘积](1996_a_dimension_bound_for_products_from_the_curvature.md#product) · [间隙](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main) · [第三十维起原界](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main) · [有限核验](../experiments/handbook_20261223/codimension_two_single_log_and_dimension_twenty_six.py) · [English proof](#english)

<a id="main"></a>

## 1　一般上界

固定整数 $k\ge3,\ d\ge17k-25$。记 $R=1/\varepsilon$，$f_d(R)$ 为有限支撑概率关于一般凸集的最坏弱网大小。对每个 $\alpha>0$，
$$
                    f_d(R)\le C_{d,\alpha} R^{d-k+\alpha}\qquad(R\ge2).
$$
特别地，从 $d=26$ 起，
$$
      \boxed{\quad f_d(R)\le C_{d,\alpha}
                    R^{d-\lfloor(d+25)/17\rfloor+\alpha} .\quad}    \tag{1}
$$
第 $26,43,60,77,94$ 维依次可减去 $3,4,5,6,7$，每项仍须加任意小正常数。相对 [2008](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main) 各门槛均提前四维。

<a id="chain"></a>

## 2　每条左链提供一个附加函数

置 $t=d-k,\ m=t+1,\ c=2(k-2),\ D=2c+3=4k-5$，故 $m\ge4D-4,\ D\ge7$。在 [2008](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main) 的证明中只需替换 [2007 第 2 节](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#surplus) 的余量估计。限定原来相邻的两条未读行，照用 [2005 第 1 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main) 的读出或插入选择。下文均在两者都未采用的分支上。记真实斜率为 $\sigma_*$，公共偏移为 $r_*$，于是 $|\sigma_*-r_*|\asymp H/G$。用 $S,s,J$ 表示 [2005 第 2 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#pair) 的高指标集、大小及曲率权。

[1996 第 2 节](1996_a_dimension_bound_for_products_from_the_curvature.md#product) 和 [2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof) 给出同一个函数空间
$$
 \mathcal V=\operatorname{span}\{V_i=U_i/H:1\le i\le m\}
       +\operatorname{span}\{W_i=(\sigma_*-r_*)U_i/H:i\notin S\},
                         \qquad \dim\mathcal V\le 2m-s .             \tag{2}
$$
其中对每个 $i,j\in S$ 有 $T_{ij}\in\mathcal V$ 满足
$$
                    |T_{ij}|\asymp c_{ij}J^2U_i U_j,\qquad c_{ij}>0. \tag{3}
$$
只用模的可比性。因 $J^2=|\kappa|/H$，(3) 中无需再除以 $H$。

取 [1997 第 3 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 的第一种放法，每个高指标用一个锚，$q=s$。无错位时 $q_0=s$，由 $3s\le2m+1$ 得 $m-s\ge(m-1)/3\ge D$。有错位时由 [2005 第 3 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#count) 得 $s\le\lceil m/2\rceil$。必要时反转组序及行序，使错位全在原左段。原左右段的长度为 $L_0,R_0$，新分界以后的高指标数为 $p$，其中至少一个来自原左段。由 [2007 式 (1)](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#main)，
$$
                     z=q-q_0=\max(0,p-R_0).
$$
$z=0$ 时也已有 $m-s\ge D$。设 $z>0$。

把 $W_i$ 的公式暂时用于一切下标，仅为比较。按 [1987 第 2 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) 同时比较 $V_j$ 和 $|W_i|$。两者的比在全段只变固定倍数时连边 $i\to j$，否则比值跨组强分离。门槛先取到大于 [2005 式 (3)](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#pair) 及斜率比较所给的比值振幅上界，并足以用于至多 $2m+1$ 列的行列式比较。由于 $H/G$ 强单调，边向一个固定的下标方向前进。每点出入度至多一，且边不跨原左右分界。后一条可由相邻缺口的两侧比值相乘直接看出，也可由下节的 (4) 得到。每个 $i\in S$ 都有出边，这是 [2005 式 (3)](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#pair) 和门槛选择的结果。

故原左段分为 $c_L\ge1$ 条链，每条链沿箭头方向的末项 $i$ 都不在 $S$。把末项的 $W_i$ 加入左段全部 $V_j$，合计 $L_0+c_L$ 个函数，均在 (2) 中，模的比两两强分离。确实末项没有出边，同类内部的模比则由 $U_i/U_j$ 给出。

<a id="budget"></a>

## 3　比较的是增长之比

对先后两组选定标号 $x,y$，记 $b$ 为 $H/G$ 在两点间的增长倍数或其倒数，取较大者。重复 [2005 第 1 节](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main) 的选择时取 $N\ge\max(2B_{2004}+2,2m+3)$，$B_{2004}$ 是 [2004](2004_additive_relations_between_products_of_projected_rows.md#main) 的有理指数界。保留的左段满足
$$
       |V_j(y)/V_j(x)|\le M^{-1} b^{-N},\qquad
       |W_j(y)/W_j(x)|\lesssim M^{-1} b^{1-N}.                     \tag{4}
$$
右段第一式反向并取倒数。反转组序时旧的右段成为左段，故 (4) 不变。这里 $M$ 取在链比较的常数以后，初始组间分离再取足够大。

若 $c_L\ge2$，在新分界以后的 $p$ 个高指标上沿单调路径取 $2p-1$ 个 (3)。这些 $JU_i$ 至多下降固定倍数，故每个所取函数的增长倍数都有固定正下界。接在 (4) 的 $L_0+c_L$ 个函数以后，模比仍强分离。由 [1996 第 3 节](1996_a_dimension_bound_for_products_from_the_curvature.md#rank) 的行列式估计，
$$
             L_0+c_L+2p-1\le2m-s,\qquad
                    2z\le m-s-R_0-c_L+1 .
$$
于是 $2(m-s-z)\ge m-s+R_0+1\ge\lfloor m/2\rfloor+1\ge2D-1$。左侧为偶数，故 $m-s-z\ge D$。

若 $c_L=1$，取一个错位高指标 $i_*$。每个原左段下标与它相距至多 $m-1$ 条链边。由每条边的比较和 $JU_{i_*}$ 至多下降固定倍数，每个原左段 $JU_i$ 从 $x$ 至 $y$ 的增长倍数都至少为 $C_m^{-1}b^{-(m-1)}$。原右段高指标本来就在新分界以后。因此对**全部**高指标的单调路径，$2s-1$ 个 (3) 的增长倍数均至少为 $C_m'^{-1}b^{-2(m-1)}$。它们可以下降，但与 (4) 中每个函数的比均强递增。仍可合并计数，得到
$$
              L_0+1+2s-1\le2m-s,\qquad 3s\le m+R_0.
$$
从而 $m-s-z=m-s-p+R_0\ge m-2s+R_0\ge(m+R_0)/3\ge D$。

这给出 $m-2q+q_0=m-s-z\ge2c+3$。[2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) 的编码和 [2008](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#main) 的其余步骤均可照用。特别地，$d\ge17k-25\ge4k+1$，插入行后的标记数 $k+\lfloor(d+1)/2\rfloor\le d-k$。左右各批的费用指数均由 $d-k+\alpha$ 严格超过。按原归纳与一般位置转移得到 (1)。$\square$

**整数计数的范围。** 若 $m=4D-5$，取 $L_0=m,\ R_0=0,\ c_L=2,\ s=2D-2,\ p=D-2$，上述双链计数容许 $m-s-z=D-1$。这是针对所列几条整数不等式的例子。未给出实现它的多项式、变化体及工作标号，也未证明维数门槛最优。

---

<a id="english"></a>

# A general weak-net exponent saving at least three from dimension twenty-six

Fix $k\ge3$ and $d\ge17k-25$. For every $\alpha>0$ the worst weak-net size for convex ranges over finitely supported probability measures is $O_{d,\alpha}(R^{d-k+\alpha})$. Choosing $k=\lfloor(d+25)/17\rfloor$ gives (1) from dimension 26.

**Proof.** Put $t=d-k,\ m=t+1,\ c=2(k-2),\ D=2c+3$. Thus $m\ge4D-4$ and $D\ge7$. In [2008](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#english) we replace just the surplus estimate of [2007](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#english). For an originally adjacent unread pair keep the direct reading and insertion alternatives of [2005](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#english). Otherwise use the space (2) and estimates (3) of [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#english) and [2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#english). They are comparisons of absolute values, with $J^2=|\kappa|/H$ already accounting for the normalization.

Use the first placement of [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#english) with $q=s$. Without a mismatch $q_0=s$, so $3s\le2m+1$ gives $m-s\ge D$. Otherwise $s\le\lceil m/2\rceil$ by [2005](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#english). Reverse both orders if necessary to put all mismatches in the original left block. Write $L_0,R_0$ for the original block sizes and $p$ for the high indices after the new cut. At least one of these lies in the original left block. By [2007](2007_using_different_columns_at_the_same_anchors_for_two_interpolations.md#english), $z=q-q_0=\max(0,p-R_0)$. We may assume $z>0$.

For comparisons define $W_i$ by the formula in (2) even for high indices. Join $i$ to $j$ if $|W_i|/V_j$ has bounded oscillation in the sorting lemma of [1987](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#english). Choose the threshold above the oscillation guaranteed for matched high indices by [2005](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#pair) and large enough for determinants through size $2m+1$. The arrows have one direction, indegree and outdegree at most one, and cannot cross the original cut by (4). Every high index has an outgoing arrow. Each of the $c_L$ left chains therefore ends at a nonhigh index. All its terminal $W_i$ together with the $L_0$ left $V_j$ give $L_0+c_L$ functions in (2) with pairwise strongly separated growth.

Choose the gap exponent $N\ge\max(2B_{2004}+2,2m+3)$ in [2005](2005_the_unread_ratio_separates_a_gap_or_adds_independent_rows.md#main). For any earlier and later labels let $b$ be the larger of the growth factor of $H/G$ and its reciprocal. The gap estimates give (4) on the left and reciprocal growth on the right. The gap constant $M$ can be chosen after the comparison thresholds and before the initial separation.

For $c_L\ge2$ the $2p-1$ monotone-path products on the high indices after the new cut have growth factors bounded below by a fixed positive constant. Append them to the left functions. The determinant argument gives $L_0+c_L+2p-1\le2m-s$. Thus $2z\le m-s-R_0-c_L+1$ and $2(m-s-z)\ge\lfloor m/2\rfloor+1\ge2D-1$. Parity suffices.

For $c_L=1$, each left index is within $m-1$ chain steps of a mismatched high index. Hence its $JU_i$ has growth factor at least $C_m^{-1}b^{-(m-1)}$. Right high indices are already after the new cut. The $2s-1$ path products on all high indices have growth factors at least $C_m'^{-1}b^{-2(m-1)}$. Even if decreasing, they grow strongly relative to all functions in (4). This gives $L_0+1+2s-1\le2m-s$, so $3s\le m+R_0$ and $m-s-z\ge m-2s+R_0\ge(m+R_0)/3\ge D$.

Thus $m-2q+q_0\ge2c+3$. The code of [2002](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#english), marking budget $k+\lfloor(d+1)/2\rfloor\le d-k$ since $d\ge4k+1$, recursion and transfer of [2008](2008_a_general_dimension_minus_three_upper_exponent_from_dimension_thirty.md#english) give the result. $\square$

At $m=4D-5$ the tuple $L_0=m,\ R_0=0,\ c_L=2,\ s=2D-2,\ p=D-2$ satisfies the displayed two-chain counting bounds with surplus $D-1$. This is only a limitation of those integer inequalities. No geometric realization or optimality of the dimension threshold is claimed.
