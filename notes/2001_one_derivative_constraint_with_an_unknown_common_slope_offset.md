# 2001　变化体只需一项偏导，允许未知的公共斜率平移

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [二阶变化](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) · [两次微分](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#slope) · [选择斜率原点](2002_a_projected_representative_supplies_the_origin_for_the_slopes.md#main) · [有限核验](../experiments/handbook_20261223/slope_origins_and_physical_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　只给第二个方向

沿用 [1995](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#main) 的投影坐标、组和预选多项式 $F(a,Y;\theta)$。仍在 $Y=La$ 处取值。给正数 $G,H,b$，允许逐标号不同，另有一个不进入预选公式的公共实数 $r$。置
$$
           s=-F_1/F_2,\qquad
           \kappa=(F_{11}+2sF_{12}+s^2 F_{22})/F_2,\qquad
                                J=\sqrt{|\kappa|/H}.
$$
假设
$$
 \begin{split}
       |F|&\le\delta b,\qquad |F_2|\asymp b/H,\qquad
                 |F_{22}|\lesssim b/H^2,\\
       |s-r|&\asymp H/G.                                           \tag{1}
 \end{split}
$$
只要求 $U_i/H$ 按原分界左边强递减，右边强递增。$H/G$ 的组间分离留到下一篇使用。这里 $H$ 是尺度，组间分离倍率另记为 $M$。假设中的常数固定。没有分别限制 $F_1,F_{11},F_{12}$ 的绝对值。

**定理。** 给正整数 $D\ge1$，$m\ge9D-4$。按 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#main) 可取 $q$ 个锚点，其中 $q_0$ 个和原分界相合，$m-2q+q_0\ge D$。供应 $v_i=L_1a_i$，则每个工作标号能选到下列两种估计之一。
$$
\begin{array}{ll}
 \text{甲}& |L_1 a-d_1|\le G/4,\\[2pt]
 \text{乙}&|\sigma-r|\asymp H/G,\qquad
                           |(L_2-\sigma L_1)a-d_2|\le\epsilon H .
\end{array}                                                         \tag{2}
$$
这里 $\epsilon>0$ 是任何预定小常数，$\delta>0$ 随后取得充分小。还可在各锚点给出 $v'_i$ 使 $|L_2a_i-v'_i|\lesssim\delta H_i$。$d_1,\sigma,d_2,v'_i$ 都用 [1998](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#main) 所示的有界复杂度有限值公式，只以 $\theta,(v_i)$ 为实参数，逐标号估值另用 $a$。尤其不使用 $r$，所有误差常数与 $r$ 无关。

<a id="proof"></a>

## 2　逐项检查两次选基

第一次最大子式只用
$$
                  |d_L F|\le\delta b,\qquad |d_L F_2|\le b/H        \tag{3}
$$
及大坐标盒。对投影代表选择允许的证人时可在 (1) 的检验中以 $r$ 作系数。与判定哪些分支有效不同，**选中函数本身**只有 $F,F_2$ 及坐标。因此 [1995 第 2 节](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#basis) 中未缩放的对偶方向及其消元式均不含 $r$。如只用这一批代表，要求各个证人都在原来的共同紧正区间，取回实际的 (1) 比较常数。绝对值上下界取闭条件，$F_2$ 有严格正的模下界。

写 $(A,B)^\top=Xa$。现在转移到实际标号的界为
$$
                    |B-sA|\lesssim\delta H,\qquad
                      |F_{12}A+F_{22}B|\lesssim b/H .               \tag{4}
$$
第二次选基时对消元后的第一批方向 $(A_i,B_i)$ 仍使用
$$
          |d_L(F_1A_i+F_2B_i)|\le\delta b,\qquad
                                    |d_L A_i|\le |A_i|
$$
并保留第一次选中约束。值界来自 (3) 第一项，未缩放函数仍不含 $r$。若另用投影代表，像 1995 那样把所需值界也加进证人检验。由第一行主元消元得到第二批方向 $(P_j,Q_j)$ 后，两批方向和所得变化体都满足 (4)。

混合项 $T=(A_i,B_i)D^2 F(P_j,Q_j)^\top$ 的误差恰可写成
$$
\begin{split}
             T-\kappa F_2 A_iP_j
          ={}&(B_i-sA_i)(F_{12}P_j+F_{22}Q_j)\\
             &+(Q_j-sP_j)(F_{12}A_i+F_{22}B_i)\\
             &-F_{22}(B_i-sA_i)(Q_j-sP_j).
\end{split}                                                         \tag{5}
$$
由 (4) 及 (1)，三项之和为 $O(\delta b)$。故 [1995 式 (5)](1995_two_basis_choices_for_second_variations_of_anchor_equations.md#curvature) 仍成立，把 $\rho,h$ 分别换成 $s,H$。没有用到第一分量的 Hessian 约束。

## 3　曲率计数及斜率估计

[1996 第 2 节](1996_a_dimension_bound_for_products_from_the_curvature.md#product) 只用 (4) 第一项和上述混合项的估计。用 $\operatorname{span}\{U_l/H\}+\operatorname{span}\{sU_l/H:l\notin S\}$ 仍得同样的维数上界。$S$ 的定义仍为 $J|P_i|\ge\delta^{1/4}$。于是 [1997](1997_placing_anchors_when_curvature_and_coordinate_orders_disagree.md#choice) 适用，转移锚点时也只把 $r$ 放在存在检验内。对固定 $L_1$ 锚值后的变化体，置 $N=\max|A|$，有 $JN\lesssim\delta^{1/4}$。

若 $N$ 至多为 $G$ 的充分小倍数，照 [1998 式 (4)](1998_estimating_slope_and_intercept_with_the_same_variation_body.md#support) 直接估 $L_1a$。否则由 (4) 第二项在 $|A|=N$ 处得到
$$
                 |F_{12}+sF_{22}|N\lesssim b/H .
$$
微分 $ds=-\kappa A-(F_{12}+sF_{22})(B-sA)/F_2$ 给出
$$
                       N\max |ds|\lesssim\sqrt\delta H .
$$
估 $s$ 得 $N|\sigma-s|\lesssim\sqrt\delta H$。这使 $|\sigma-s|$ 至多为 $|s-r|$ 的一半。固定 $\sigma$ 后估 $(L_2-\sigma L_1)a$，由 (4) 及刚得的乘积误差得 (2) 乙。最后在锚点固定 $L_1a_i$，按 (1) 的第二坐标偏导下界和 [1984](1984_a_finite_list_from_a_small_logarithmic_differential.md#main) 得到 $v'_i$。所有估值的函数都已核对，$r$ 只在大小比较和筛选时出现。$\square$

---

<a id="english"></a>

## One derivative constraint suffices with an unknown common slope offset

Keep the projection and polynomial setup of Note 1995. At $Y=La$ put $s=-F_1/F_2$, $\kappa=(F_{11}+2sF_{12}+s^2F_{22})/F_2$ and $J=\sqrt{|\kappa|/H}$. Assume (1) with label-dependent positive $G,H,b$ and an unknown common $r$, with $U_i/H$ decreasing strongly on the original left and increasing strongly on the right. There are no separate bounds on $F_1,F_{11},F_{12}$.

**Theorem.** For integers $m\ge9D-4$, $D\ge1$, one can place $q$ anchors of which $q_0$ agree with the original cut, with $m-2q+q_0\ge D$. Given their first values $v_i=L_1a_i$, one can obtain at each working label either $|L_1a-d_1|\le G/4$ or $|\sigma-r|\asymp H/G$ and $|(L_2-\sigma L_1)a-d_2|\le\epsilon H$. At each anchor one can also estimate $L_2a_i$ to $O(\delta H_i)$. Choose $\epsilon>0$ first, then $\delta$ sufficiently small. All finite semialgebraic formulas use $\theta,(v_i)$ and the projection for label-dependent outputs. They are independent of $r$, as are all error constants.

**Proof.** In the first maximum determinant basis impose just (3) and a large coordinate box. Eligibility of witnesses at projection representatives may use $r$ in (1). The selected unscaled functions themselves are among $F,F_2$ and the coordinate functions. Thus the unscaled dual directions and elimination formulas from Note 1995 do not involve $r$. Use closed comparisons in the same compact positive witness interval. The modulus of $F_2$ is bounded away from zero there for the fixed data.

For $(A,B)^\top=Xa$, the two transferred bounds are (4). Retain the first selected constraints and add the two bounds on $d_L(F_1 A_i+F_2 B_i)$ and $d_L A_i$ as in Note 1995. The first value bound comes from $|d_L F|\le\delta b$, and removing the row multipliers still leaves no $r$ in the functions. At fresh representatives include the needed value bounds in the eligibility tests. Both pivot families and the resulting body obey (4). The mixed Hessian error is exactly (5), of modulus $O(\delta b)$ by (1) and (4). Thus equation (5) of Note 1995 holds with $s,H$ in place of $\rho,h$. Only the second component of the Hessian bound on variations has been used.

The product argument of Note 1996 now takes place in $\operatorname{span}\{U_l/H\}+\operatorname{span}\{sU_l/H:l\notin S\}$. It uses the first part of (4) and the mixed estimate. Note 1997 places the anchors, with $r$ again allowed in the witness tests only. After fixing the first anchor values we have $JN\lesssim\delta^{1/4}$ for $N=\max |A|$ on the restricted body. If $N$ is sufficiently small compared with $G$, use Note 1998 directly for $L_1a$. Otherwise (4) at $|A|=N$ gives $|F_{12}+sF_{22}|N\lesssim b/H$. The differential $ds=-\kappa A-(F_{12}+sF_{22})(B-sA)/F_2$ yields $N\max|ds|\lesssim\sqrt\delta H$. Estimate $s$ to obtain $N|\sigma-s|\lesssim\sqrt\delta H$, ensuring $|\sigma-s|\le |s-r|/2$. Hold $\sigma$ fixed in the intercept estimate and use (4) with this product error. For the second anchor value use the lower bound on $|F_2|$ in Note 1984 with the first value fixed. This proves all assertions. $\square$
