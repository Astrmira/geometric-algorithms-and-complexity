# 2005　用未读行的比值分开缺口，或使投影行与曲率乘积同时独立

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [插入行](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#main) · [物理偏导](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) · [加法关系](2004_additive_relations_between_products_of_projected_rows.md#main) · [有限核验](../experiments/handbook_20261223/sumsets_and_inserted_rows.py) · [English proof](#english)

<a id="main"></a>

## 1　从增长比产生插入行

对 [1978](1978_one_common_unknown_scale_at_each_label_in_the_remaining_rows.md#main) 中原来相邻的两个未读行，按原先顺序写作 $f_-,f_+$，令 $Q=f_+/f_-$。这个 $Q$ 已有读数，$Q$ 从组到组强递增。它与 [2003](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#main) 的 $H/G$ 相差正单位，或者与其倒数相差正单位，取决于该篇是否交换两行。各 $U_i$ 按次序对准这两行外的原行。

**引理。** 给定任意大整数 $N$ 和固定大倍数 $M$，可以保留预定固定多组及每组的固定正比例，满足以下三项之一。

* 至少一条原未读行可以读出。
* 可在 $f_-,f_+$ 之间插入一行已有读数的正数值，使两个新的相邻比在组间都增长至少 $M$ 倍。
* 对任意先后两组的标号 $x,y$，置 $b=Q(y)/Q(x)>1$。原左、右两段分别满足
$$
      \frac{U_i(y)/H(y)}{U_i(x)/H(x)}
            \le M^{-1}b^{-N}\quad(i\text{ 在左段}),\qquad
      \frac{U_i(y)/H(y)}{U_i(x)/H(x)}
            \ge M b^N\quad(i\text{ 在右段}).                       \tag{1}
$$

**证明。** 对原左段一个 $i$，取 $V_j=U_i Q^{j/2}$，$j=0,\ldots,2N$。用 [1987 第 2 节](1987_at_most_two_chains_of_projection_rows_after_omitting_three_coordinates.md#sorting) 将各 $V_j/f_-$ 与一按门槛 $M$ 比较。若某项在固定倍数区间内，读出 $f_-$。否则第零项强递减，若首个强递增项为 $j$，则
$$
                 f_+/V_j=Q^{1/2} f_-/V_{j-1}
$$
也强递增，插入 $V_j$ 即可。若无这一项，第 $2N$ 项仍强递减，给出 (1) 的左式，因为 $H$ 是 $f_-$ 或 $f_+$ 的常数倍。对右段用 $U_i Q^{-j/2}/f_+$，方向反过来，得右式。所有可用插入行的读数仅调用 $Q,U_i$，指数取有限多种。初始组数、分离倍率按这些比较和 [1972](1972_inserting_a_nonlinear_reading_between_consecutive_unread_rows.md#main) 的要求取足够大。$\square$

<a id="pair"></a>

## 2　超过半数时有一对复现原比值

在 [2003 第 3 节](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 的未读情形，使用 [2001](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#main) 中的曲率和 [2004](2004_additive_relations_between_products_of_projected_rows.md#main) 的集合 $S$。$s=|S|$，工作标号的斜率改记为 $\sigma_*=-F_1/F_2$。在选锚点以前，先保留 $S$ 相同的长组序列。这里使用了
$$
                            JG\lesssim1.                            \tag{2}
$$
确实令 $\partial_\parallel=\partial_{Y_1}+r\partial_{Y_2}$。把 [2003 式 (2)](2003_a_general_dimension_minus_three_upper_exponent_from_dimension_sixty_one.md#derivatives) 的展开再算到总阶 $n+1$，每个 $\partial_\parallel$ 给 $p_1^{-1}\partial_X$，每个 $\partial_{Y_2}$ 给 $u^{-1}(\partial_Z-\zeta\partial_X)$，$|\zeta|h/g\le\eta$。由系数上界即得
$$
        |F_{\parallel,\parallel}|\lesssim b_*/G^2,\quad
        |F_{\parallel,2}|\lesssim b_*/(GH),\quad |F_{22}|\lesssim b_*/H^2
$$
其中 $b_*$ 为该篇的 $b$。因 $|\sigma_*-r|\asymp H/G$，沿 $\partial_\parallel+(\sigma_*-r)\partial_{Y_2}$ 的二阶导数模至多 $C b_*/G^2$。除以 $|F_2|\asymp b_*/H$ 得 $|\kappa|\lesssim H/G^2$，即 (2)。

对于 $i\in S$，取 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 第二批方向的值 $(P_i,Q_i)$。由 $J|P_i|\ge\delta^{1/4}$ 和 (2) 得 $|P_i|\gtrsim\delta^{1/4}G$。按 [2001 式 (4)](2001_one_derivative_constraint_with_an_unknown_common_slope_offset.md#proof)，
$$
       |(Q_i-rP_i)-(\sigma_*-r)P_i|\lesssim\delta H .
$$
取 $\delta$ 充分小，便有 $|Q_i-rP_i|\asymp(H/G)|P_i|$。左边是一个固定线性形式的绝对值。把它按 $U_j$ 展开，舍去有界个组并选长段，使某一项一致占优，如 [1995 第 2 节](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#basis)。$P_i$ 本来就以 $U_i$ 为主项。因此存在映射 $\pi:S\to[m]$，使
$$
                    U_{\pi(i)}/U_i\asymp c_i H/G,\quad c_i>0.      \tag{3}
$$
组间分离排除 $\pi(i)=i$，也排除不同 $i$ 的像相同。若 $2s>m$，则 $\pi(S)\cap S$ 非空，(3) 中有一对不同指标都在 $S$ 内。

<a id="count"></a>

## 3　分界不同时的上界

用 [1997 第 3 节](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 比较各 $JU_i$ 与一，得到新分界。记 $l$ 为原分界和新分界之间属于 $S$ 的指标数。若可比于一的项存在，可以放在任一边。

**定理。** 若 $l>0$，则在第 1 节的读出或插入两种情形以外，有
$$
                                  s\le\lceil m/2\rceil .           \tag{4}
$$

**证明。** 反设 $s>\lceil m/2\rceil$，则 $4s>2m+3$。用 [2004](2004_additive_relations_between_products_of_projected_rows.md#main) 及第 2 节的内配对，得 $S$ 内全部 $U_i/U_j$ 均可比于固定正数乘 $Q$ 的有界有理次幂。记指数绝对值的统一整数上界为 $B$。可比因子统一，因为第 2 节的相对误差在取 $\delta$ 充分小以后有固定界。故对 $x,y$ 如 (1)，
$$
       C^{-1}b^{-B}\le
               \frac{U_i(y)/U_j(y)}{U_i(x)/U_j(x)}
                             \le C b^B\qquad(i,j\in S).              \tag{5}
$$
在第 1 节取 $N=2B+2$，$M$ 对固定常数充分大。因 (1) 与 (5)，$S$ 全在原分界同一侧。

先设 $S$ 在左段。由 $l>0$，有 $p\in S$ 的 $JU_p$ 递增或至多下降固定倍数。用 (5) 两次，对每个 [2004 式 (1)](2004_additive_relations_between_products_of_projected_rows.md#main) 的 $T_{ij}$ 都有
$$
     \frac{|T_{ij}(y)|}{|T_{ij}(x)|}
                   \gtrsim b^{-2B}.
$$
所以任一此项相对任一 $U_p/H$（$p\in S$）均强递增。按 [1996](1996_a_dimension_bound_for_products_from_the_curvature.md#rank) 取单调路径的 $2s-1$ 项，在其前列出 $S$ 内 $s$ 个 $U_p/H$。它们都属于 $\mathcal V$，相邻模比强递增。于是
$$
                               3s-1\le2m-s ,
$$
矛盾。若 $S$ 在右段，则某个 $JU_p$ 至多增长固定倍数，全部乘积的增长至多为 $C b^{2B}$，把 $U_p/H$ 排在路径以后即可。

常数顺序可以预先确定。2004 中的有理指数界来自有限个整数行系统，只依赖 $m$。对 $JU_i$ 与一的比较可固定使用十倍门槛。第 1 节的 $M$ 取在这些比较常数以及插入行所需的估计倍数之后。再选初始分离倍率及足够多的组。可先完成第 1 节的分类，余下再作两批方向的选择和乘积计数。后续的子组继承 (1)。若读出一行时的比较倍数还依赖 $M$，在全部单位选定后每隔固定多组取一组，就能把插入行两边的 $M$ 倍增长提高到最后正组合所需的任意固定倍数。$\square$

---

<a id="english"></a>

## The unread ratio either separates the gap or makes projected rows independent of the products

Let $f_-,f_+$ be originally adjacent unread rows in Note 1978 and $Q=f_+/f_-$. This ratio is readable and strongly increasing. In Note 2003, $H/G$ equals a fixed positive multiple of $Q$ or of its reciprocal.

**Gap lemma.** Given a large integer $N$ and a large fixed factor $M$, retain the prescribed number of groups and positive proportions. Either a row can be read, a readable row can be inserted with both new ratios growing by at least $M$, or (1) holds. Here $b=Q(y)/Q(x)$ between an earlier and a later label.

Indeed for an original left index let $V_j=U_i Q^{j/2}$, $0\le j\le2N$. Compare each $V_j/f_-$ to one at threshold $M$ by Note 1987. A bounded factor band reads $f_-$. Otherwise the initial ratio decreases strongly. At the first strongly increasing ratio the other new ratio $f_+/V_j=Q^{1/2}f_-/V_{j-1}$ also increases strongly. Insert $V_j$. If there is no transition the last ratio still decreases strongly, proving the left inequality in (1) since $H$ is a multiple of either original row. Use $U_i Q^{-j/2}/f_+$ on the right, with directions reversed. Only finitely many powers of preselected readings are used.

**Internal pair.** Apply Note 2001 to the unread case in Note 2003, using $S$ from Note 2004 and $s=|S|$. Write $\sigma_*=-F_1/F_2$. We have $JG\lesssim1$. Indeed one more order in the expansion of Note 2003 gives bounds $O(b_*/G^2),O(b_*/(GH)),O(b_*/H^2)$ for the second derivatives in the parallel and second physical directions, where $b_*$ is the scale of that note. Use $\partial_\parallel=p_1^{-1}\partial_X$, $\partial_{Y_2}=u^{-1}(\partial_Z-\zeta\partial_X)$ and $|\zeta|h/g\le\eta$. Since $|\sigma_*-r|\asymp H/G$, the second derivative along $\partial_\parallel+(\sigma_*-r)\partial_{Y_2}$ is $O(b_*/G^2)$. Divide by $|F_2|\asymp b_*/H$.

For each $i\in S$ take the second pivot direction $(P_i,Q_i)$ from Note 1995. Then $|P_i|\gtrsim\delta^{1/4}G$ and $|(Q_i-rP_i)-(\sigma_*-r)P_i|\lesssim\delta H$. Thus $|Q_i-rP_i|\asymp(H/G)|P_i|$. On a long interval a fixed summand in the $U_j$ expansion of the linear form on the left dominates, after bounded deletions as in Note 1995. Since $P_i$ has leading index $i$, this gives (3). Strong separation makes $\pi$ injective without fixed points. If $2s>m$ its image meets $S$, giving a pair internal to $S$.

**Theorem.** Let $l$ count indices of $S$ between the original cut and the new cut obtained by comparing $JU_i$ to one in Note 1997. Outside the reading and insertion alternatives, $l>0$ implies $s\le\lceil m/2\rceil$.

Suppose $s>\lceil m/2\rceil$, so $4s>2m+3$. By Note 2004 and the internal pair, all ratios on $S$ are comparable to individual constant multiples of bounded rational powers of $Q$. Hence (5) holds for an integer $B$ depending only on $m$. Take $N=2B+2$ and $M$ sufficiently large. Equations (1) and (5) force all of $S$ onto a single original side.

If this is the left, some $JU_p$ with $p\in S$ drops by at most a fixed factor, since $l>0$. Applying (5) twice gives $|T_{ij}(y)|/|T_{ij}(x)|\gtrsim b^{-2B}$ for every product representative in Note 2004. Thus every such representative grows strongly relative to all the $U_p/H$ for $p\in S$. Put these $s$ functions before the $2s-1$ products on the monotone path in Note 1996. All lie in $\mathcal V$ and their successive absolute ratios grow strongly. Thus $3s-1\le2m-s$, a contradiction. On the right, one $JU_p$ increases by at most a fixed factor. All product ratios are bounded above by $C b^{2B}$ and the $U_p/H$ may be placed after the path.

The rational power bound comes from finitely many integer row systems depending only on $m$. Fix the comparison against one for the $JU_i$ first, for instance at ten. Choose $M$ after these factors and the required approximation factors of the inserted readings, then the initial separation and sequence length. The gap lemma can be applied before selecting the two pivot families. Restriction preserves (1). If the factors from reading a row also depend on $M$, take a subsequence at a sufficiently large fixed spacing after all units are chosen. This raises the growth factor at every inserted row to any fixed threshold needed for the final positive combination. $\square$
