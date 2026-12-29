# 2086　四指标投影的深度装填恰有四次对数主项，包括稀疏时刻

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [新上界](2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) · [原几何](496_arbitrary_supports_for_factored_direction_determinants.md#main) · [平面投影](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main) · [实际下界](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) · [有限核验](../experiments/handbook_20261223/ordered_rank_cuts_and_signed_brackets.py) · [English proof](#english)

<a id="main"></a>

记 $L=\log_2(2R),\ X=\log_2 L$。固定充分大的比较常数，在 [2085](2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) 的模型中取 $2N/q\le R$。允许实数时刻、任意源表及逐行的方向。对非负权行族取
$$
        \mathcal P=Jq/(2B),\qquad
        B=\sup_z\sum_S\omega_S d_S(z),\qquad J=\sum_S\omega_S>0.
$$
令 $P_4(R)$ 为这个量的上确界。

**定理。** 写 $\beta_G,\xi$ 为 [2022](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) 中的两个指数，则
$$
        \frac{R L^4}{X^{\beta_G}(\ln X)^\xi}
                   \lesssim P_4(R)\lesssim R L^4 X^4,
        \qquad
        \boxed{\lim_{R\to\infty}
          \frac{\ln(P_4(R)/R)}{\ln\ln R}=4.}                       \tag{1}
$$
只取下一节的二次投影也成立。实际横截数有同样的下界，上界为 $O(R L^5 X^5)$。特别是 [496](496_arbitrary_supports_for_factored_direction_determinants.md#main) 中四个线性因子的横截数上界可由 $O(RL^{10})$ 改为这一式。

## 1　二次投影如何给出弦

任意实向量空间中的源标号沿行取 $P+t v$，时刻互异。映射是线性部分加 $\rho$ 倍的齐次二次部分 $(Q_1,Q_2)$，$\rho\ne0$。沿整段记导数为 $(s,w)$，则
$$
                \Delta=s Q_2(v)-w Q_1(v)
$$
不随参数变化。假定在所用非共线像的各行上，有四个固定线性形式给出
$$
      |s|\asymp |A_4(v)|>0,\qquad
      |\Delta|\asymp |A_1(v)A_2(v)A_3(v)|>0 .
$$
取输入上的四份键为这四个形式。弦两端参数 $a<b$，中点 $c=(a+b)/2$。横坐标严格单调，弦斜率为 $w(c)/s(c)$。在 $a<t<b$ 处，弦与像点的纵向有符号差为
$$
               \rho\,\frac{\Delta}{s(c)}(t-a)(b-t).                \tag{2}
$$
事实上减去斜率乘横坐标后，二次系数为 $\rho\Delta/s(c)$，再对单变量二次式线性插值即可。故 $B_p=|\rho|,\ e_p=(0,1)$ 和 $\lambda_j=|A_j(v)|$ 给出 2085 的条件。上界由此成立。对另有共线像的横截问题补一个线段强网，代价 $O(RL)$。若源标号重合而时刻相同，可按第 3 节处理。

<a id="lower"></a>

## 2　稀疏时刻下的下界确在同一模型内

用 [1794 第 5 节](1794_removing_the_fourth_logarithm_in_the_planar_weak_net_lower_bound.md#main) 和 [2022](2022_unbalanced_slot_compensation_and_period_three_uniqueness_for_planar_lower_bounds.md#main) 的实样本，停在最后去共线扰动之前。由 [1774 式 (2)](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main)，未扰动线性形式记作 $S_0,W_0$，则在方向上
$$
           S_0 Q_2-W_0 Q_1=(2BC+B^2)Z,\qquad B/C=o(1).
$$
这里 $B,C,Z$ 指源空间的三个线性形式，和深度记号区分。四份键取 $B,C,Z,S_0$。五个标记单项式只实现交叉项，额外的整数轴在初始投影中系数为零。取一般位置的线性改动和 $|\rho|$ 充分小，由有限性以及导数的一致连续性，可在上述所有线段上同时保持第 1 节两处比较，常数绝对。

令该样本实际预算为 $R'=2N/q$。行数 $J\gg N$，每行取权一。按 [1774 第 2 节](1774_absorbing_the_slope_tag_in_the_negative_slot_of_the_quadratic_projection.md#main)、[1778](1778_a_fifth_power_of_the_third_logarithm_in_the_planar_weak_net_lower_bound.md#main) 和 [1791](1791_five_monomials_from_a_private_interval_for_the_slope_tag.md#main)，任一平面点总共只需在涉及的行中标记 $O(q)$ 项，且每行每种凸表示至少使用一项标记。删去这些项就避开此点，故 $B\ll q$。这给出 $\mathcal P\gg N$。这些构造在相邻预算之间取较小者，$R'\asymp R$，且
$$
                 q\asymp L^4 X^{-\beta_G}(\ln X)^{-\xi}.
$$
因此得到 (1) 的下界。实际横截数下界使用所有半数子行，由 [1816 式 (2)](1816_a_two_sided_depth_packing_test_for_planar_weak_nets.md#main) 得到。若预算用子行长度计算，先以 $R/2$ 作整行预算即可。上确界的另一侧由 2085 直接得到。

<a id="copies"></a>

## 3　同一时刻的重合标号

在 [496](496_arbitrary_supports_for_factored_direction_determinants.md#main) 的应用，若允许源点有副本，先列入全表上重数至少 $q/(100 K L_*^3)$ 的每个源位置的像。这里 $K,L_*$ 为 [2085](2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#main) 证明中等分段数及秩树深度。代价 $O_C(R L^3)$。未中行的各同参组只含一个源位置的副本，因而大小小于上述门槛。

对每份键的两种单调方向分别建树，键并列时都用同一个全局副本编号次序。取与行递增方向相符的四棵树，于是行内四序完全一致。对这一行仍按参数等分，其中 $a<b$，边界上的同参整组分到同一边，最多项的一段给出 $m\ge q/(3K)$。按副本编号拆开同参项的位置，时刻原值不变。每个同参组都小于 $m/L_*^3$。

在 [2084](2084_two_choices_of_denominator_in_four_signed_rank_lists.md#main) 的证明中，所有最后采用的切口与内端点都离本项至少 $m/L_*^3$ 个秩单位，切口的较近邻项与本项的秩距也达到这一数值，因为切口距离至少 $2n_p$。所以所用读数均正，其余比较及夹逼只需时刻非降。秩阈值可等于切口两侧共同的键值。内弦端点若与本项同参，直接用本项的像作内点即可。由此 [2085 第 3 节](2085_four_projection_packing_for_arbitrary_real_gaps_by_rank_cuts.md#hit) 对未中行仍给出所需四点凸包，得到对副本的横截结论。

---

<a id="english"></a>

# The logarithmic power of depth packing on four-index projections, including sparse clocks

For $L=\log_2(2R),\ X=\log_2 L$, take the supremum $P_4(R)$ of $Jq/(2B)$ in 2085 with $2N/q\le R$ and a fixed sufficiently large comparison constant. Then (1) holds even for the quadratic projections described below. Actual transversal numbers have the same lower bound and an upper bound $O(RL^5 X^5)$.

On source lines $P+t v$ with distinct times, use a linear map plus $\rho(Q_1,Q_2)$ with homogeneous quadratics. If the derivative is $(s,w)$ then $\Delta=sQ_2(v)-wQ_1(v)$ is constant. Suppose $|s|\asymp|A_4(v)|>0$ throughout the segment and $|\Delta|\asymp|A_1(v)A_2(v)A_3(v)|>0$ for fixed linear forms. The chord over $[a,b]$ has slope $w(c)/s(c)$ with $c=(a+b)/2$. Subtract this slope times the horizontal coordinate and interpolate the resulting scalar quadratic to get (2). Thus the four keys are $A_j$ with speeds $|A_j(v)|$, $B_p=|\rho|$ and $e_p=(0,1)$. The upper bounds follow from 2085. For the piercing problem, rows with collinear images cost an extra $O(RL)$ by a strong net for segments.

Use the real construction of 1794 and 2022 before the final perturbation that removes collinear triples. Its initial forms satisfy $S_0Q_2-W_0Q_1=(2BC+B^2)Z$ with $B/C=o(1)$ along the directions, where $B,C,Z$ denote source linear forms. Thus the keys are $B,C,Z,S_0$. The five tag monomials implement the cross term and the extra integer axis has zero initial coefficients. By finiteness take the generic linear changes and $|\rho|$ small enough to preserve both comparisons throughout every segment. With unit weights there are $J\gg N$ rows. By 1774, 1778 and 1791 every point admits $O(q)$ marks total meeting all convex representations in each row, giving $B\ll q$. Consequently $\mathcal P\gg N$. The adjacent budgets give $2N/q\asymp R$ from below with $q\asymp L^4 X^{-\beta_G}(\ln X)^{-\xi}$. This proves the lower bound and the limit. For actual transversals use all half-size subrows and 1816, starting with budget $R/2$ if the budget is measured after restriction.

For transversals with repeated source positions in 496, first include images of source positions with at least $q/(100 K L_*^3)$ copies globally, where $K,L_*$ are the subdivision count and tree depth in 2085. This costs $O_C(R L^3)$. For each key prepare both orientations, breaking ties by the same label order. On an unhit row the four orders, oriented to increasing time, agree including within ties. Keep ties together at subdivision boundaries. We still have $a<b$, and the chosen part has $m\ge q/(3K)$ with each tied group smaller than $m/L_*^3$. Order tied labels without changing their times. In the proof of 2084 all selected cuts are at rank distance at least $2n_p$ and $n_p\ge m/L_*^3$. Even the nearer neighbor of each selected cut therefore has a different time from the central label. Positivity follows, and the other comparisons require only nondecreasing times. For a block endpoint tied with the label use the label itself as inner point. This gives the same four-point witness for the remaining rows. $\square$
