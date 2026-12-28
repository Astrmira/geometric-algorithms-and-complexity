# 1973　同时省掉两个空间曲线锚点，所有权重都留下非零方程

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [空间曲线](1970_space_curves_for_projected_anchors_with_three_omitted_coordinates.md#main) · [两次除法](1971_one_common_direction_for_a_product_of_space_curves.md#reduce) · [单个锚点](1371_interpolating_projected_anchors_and_testing_a_single_omitted_curve.md#main) · [有限核验](../experiments/handbook_20261223/fiber_edges_and_augmented_orders.py) · [English proof](#english)

<a id="main"></a>

## 1　权重不占未知参数

设 $C_1(\theta),C_2(\theta)$ 为 [1971](1971_one_common_direction_for_a_product_of_space_curves.md#main) 中的两条曲线，次数上界 $B$。以下常数只依赖 $B$。可预选固定有限个实多项式
$$
               H(\theta,z_1,z_2,W),\qquad W\in\mathbb R^3,
$$
次数有界，对 $(z_1,z_2,W)$ 同时齐次。固定任意实 $\theta$ 后，其中有一份满足
$$
   H(\theta,z_1,z_2,z_1Y_1+z_2Y_2)=0
             \quad(Y_i\in C_i(\theta),\ z_1,z_2\in\mathbb R).       \tag{1}
$$
并且在 $z_1\ne0$ 时，只有常数个比值 $z_2/z_1$ 可能使 $H(\theta,z_1,z_2,\cdot)$ 恒零。对每个这样的比值，也有菜单中的一份式子在该对权重上不恒零并在全部这些加权和上为零。允许两个曲线完全相同，或者处在同一仿射平面内。

**证明。** 在 1971 的各片内，试用全部五元 $s$ 次齐次式，维数 $\binom{s+4}4$。代入 (1) 并按该篇的两次除法约化，$z_1,z_2$ 总次数恰为 $s$，每一三元组只剩一个坐标可到 $s$ 次，其他次数有界。固定 $\theta$ 后共有 $O_B((s+1)^3)$ 个系数须为零。取固定 $s$ 足够大。共同清分母后系数矩阵是关于 $\theta$ 的定次矩阵，列数大于行数。

按每个可能的秩和可逆最大子式，选一列非主元，将其赋为该子式，其他非主元置零，用伴随矩阵解出主元。秩零直接用一个基向量。这给有限菜单，在每个实 $\theta$ 上至少一份系数向量非零且代入后全部约化系数为零。因而 (1) 成立。

取代参后一个非零的 $W$ 单项式系数作为 $(z_1,z_2)$ 的齐次式。它在 $(1,z)$ 处至多 $s$ 个零点。例外比值上对 $H$ 取最小阶数的 $\partial_{z_2}^j$ 使关于 $W$ 不恒零。对 (1) 作相同阶的全导数，所有微分到 $W$ 输入的项都含较低阶的权重偏导或它们的 $W$ 导数，在指定权重上恒零。故该偏导也在指定的加权和上消失。把所有这些偏导收入菜单即可。$\square$

<a id="labels"></a>

## 2　三维误差的单标号测试

设在保留的工作组上有预选的投影基 $a_1,\ldots,a_{t+1}$，写
$$
     a=\sum_i\lambda_i(a)a_i,\qquad
      Y=y-\sum_i\lambda_i(a)\zeta_i
                       =\sum_{\nu=1}^3 p_\nu X_\nu .              \tag{2}
$$
每个 $\zeta_i$ 在 (1) 所用类型的曲线上，共用同一 $\theta$，$p_\nu$ 为一组未知基。任选两个不同下标 $i,j$。在 $\lambda_i(a)\ne0$ 的标号上，使用如下菜单
$$
 H\left(\theta,\lambda_i(a),\lambda_j(a),
                  y-\sum_{k\ne i,j}\lambda_k(a)\zeta_k\right).     \tag{3}
$$
它的参数只有 $\theta$ 和 $t-1$ 个曲线点。对任一给定的 $\theta$，除常数个比值外，能对所有标号用同一个式子。把有限例外也分开后，每个标号都有一份 (3)，作为 $X$ 的多项式非零且常数项为零。更精确地，若所取式子的齐次次数为 $s'$，则 (3) 为
$$
         \sum_{1\le|\alpha|\le s'}
               b_\alpha(\lambda_i,\lambda_j) X^\alpha,             \tag{4}
$$
其中 $b_\alpha$ 是次数 $s'-|\alpha|$ 的二元齐次式，系数可依赖实际曲线点、方向及基。确实将最后一个输入写成 $\lambda_i\zeta_i+\lambda_j\zeta_j+Y$，(1) 消去常数项，基可逆给出非零性。对例外偏导若只在该比值消去常数项，则 (4) 只在该比值上使用。

由 [1971 式 (2)](1971_one_common_direction_for_a_product_of_space_curves.md#main)，(3) 连同对最后一个三元变量的任意固定阶偏导都可在 [1379 引理 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 用增长指数 $t$。曲线点 $i,j$ 只在事后解释系数时出现。没有把它们当作已经给出的实数。**非零性针对自由变量 $X$。** 实际值仍可能为零，或者远小于各单项的最大值。

<a id="error"></a>

## 3　三个缺失位置连续时的代入

在 [1379 第 5、6 节](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) 的记法下，若投影少三维且三条遗漏行 $g_\nu$ 连续，把 $t+1$ 个可见行的锚组按顺序放到该缺口的两侧。全部工作组留在缺口中。由可见子矩阵的对角占优，有 $y=\Lambda a+\sum p_\nu g_\nu$。取 $U_i=u_i$ 为对应的重置投影行，取 $h_{i\nu}=\max_{A_i}g_\nu/u_i$。先按 [1969 第 2 节](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#frame) 确保公共下标，再应用 1970。在代表处写
$$
                 \zeta_i=\Lambda a_i+\sum_\nu p_\nu\alpha_{i\nu},
             \qquad |\alpha_{i\nu}|\le 12 h_{i\nu}u_i(a_i).
$$
这里须使每个代表通过本组的全部投影比值区间测试。

令组间分离倍率为 $H_0$。则工作组上每个 $\lambda_i$ 均非零，且一致地有
$$
        X_\nu=g_\nu-\sum_i\lambda_i\alpha_{i\nu}
                        =g_\nu(1+O_t(1/H_0)).                      \tag{5}
$$
例如左侧锚组 $i$，以 $L$ 为左侧最后一行。按投影列的有序行列式展开，Cramer 法则给出
$$
    |\lambda_i|\le 2\frac{u_L(a)}{u_i(a_i)}
                \prod_{\ell=i+1}^{L}\frac{u_{\ell-1}(a_\ell)}{u_\ell(a_\ell)}.
$$
任一非对角项校正一次相邻逆序即至少放大 $H_0$ 倍，故分子分母非零且有上界中的因子二。乘积至多为 $u_i(a')/u_L(a')$，其中 $a'$ 是本锚组取到 $h_{i\nu}$ 的原标号的投影。故误差项至多 $24u_L(a)g_\nu(a',y')/u_L(a')$。$u_L$ 近似对应的原行至固定倍数和单位，$g_\nu$ 在该行之后，工作组又晚于该锚组，故此界为 $O(g_\nu/H_0)$。右侧反序。求和得 (5)。不要求物理基条件数有界。

---

<a id="english"></a>

# Omitting two space-curve anchors with a nonzero test at every weight ratio

## 1. Equations for weighted sums

Let $C_1(\theta),C_2(\theta)$ be two curves satisfying [Note 1971](1971_one_common_direction_for_a_product_of_space_curves.md#main) with degree bound $B$. A finite menu depending on the equations consists of polynomials $H(\theta,z_1,z_2,W)$, homogeneous in the five variables $(z_1,z_2,W)$, $W\in\mathbb R^3$. Sizes and degrees are bounded in terms of $B$. For every real $\theta$ one member satisfies
$$
   H(\theta,z_1,z_2,z_1Y_1+z_2Y_2)=0
               \quad(Y_i\in C_i(\theta),\ z_1,z_2\in\mathbb R).
$$
For $z_1\ne0$ it is nonzero as a polynomial in $W$ except possibly at a bounded number of ratios $z_2/z_1$. At each exceptional ratio another menu member is nonzero in $W$ and vanishes on all sums with that ratio.

**Proof.** On each piece of Note 1971 start with the $\binom{s+4}4$ coefficients of a five-variable homogeneous polynomial of degree $s$. After substitution and the two divisions there, the two weights have total degree exactly $s$. In each triple just one variable can reach degree $s$ and the others have bounded degrees. For fixed $\theta$ the resulting linear system has $O_B((s+1)^3)$ rows. Take $s$ sufficiently large. Clearing common denominators gives a polynomial matrix in $\theta$ of bounded degree with more columns than rows.

For every possible rank and maximal nonsingular minor, set one free variable to the minor and the other free variables to zero. Use the adjugate to solve for pivot variables. Include a basis vector at rank zero. This finite menu has a nonzero specialized solution at every $\theta$.

One nonzero coefficient of a monomial in $W$ is a binary form in the weights. At $(1,z)$ it has at most $s$ roots. For an exceptional ratio take the least $j$ making $\partial_{z_2}^j H$ nonzero in $W$ at the weights. Differentiate the identity for the weighted sum $j$ times in total with respect to $z_2$. Every term differentiating the last input contains a lower weight derivative or its $W$ derivatives, all identically zero at the given weights. Thus the selected derivative vanishes on the required sums. Include all these derivatives. $\square$

## 2. A single-label test

Use projected basis columns $a_1,\ldots,a_{t+1}$, $a=\sum_i\lambda_i(a)a_i$, anchors $\zeta_i$ on the given curves, and an unknown basis $p_\nu$. Write
$$
       y-\sum_i\lambda_i(a)\zeta_i=\sum_{\nu=1}^3 p_\nu X_\nu.
$$
For distinct $i,j$ and $\lambda_i(a)\ne0$, take the tests
$$
      H\left(\theta,\lambda_i(a),\lambda_j(a),
                      y-\sum_{k\ne i,j}\lambda_k(a)\zeta_k\right).
$$
One fixed choice works except for the bounded set of ratios above, with a further member per exceptional ratio. For each label the selected test is a nonzero polynomial of the form
$$
               \sum_{1\le|\alpha|\le s'}
                    b_\alpha(\lambda_i,\lambda_j)X^\alpha
$$
where $s'$ is its homogeneous degree and the coefficients are binary forms of degrees $s'-|\alpha|$. Indeed the last input is $\lambda_i\zeta_i+\lambda_j\zeta_j+\sum p_\nu X_\nu$. The constant term vanishes at the given weights and invertibility preserves nonvanishing in free variables.

Only $\theta$ and $t-1$ curve points occur as parameters in the tests, including any bounded number of derivatives in their last argument. Thus the exponent in [Note 1379, Lemma 3](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) is $t$ by Note 1971. The omitted anchors occur only in interpreting the coefficients. The actual test may still vanish or be small relative to its largest monomial.

## 3. Three consecutive omitted coordinates

Use the ordered groups of [Note 1379, Sections 5 and 6](1379_weak_nets_in_dimensions_seven_and_higher_with_upper_exponent_dimension_minus_two.md#english) with three consecutive omitted rows $g_\nu$. Put the anchor groups for the $t+1$ visible rows on the two sides in order and the working groups in the gap. Invertibility of the dominant visible minor gives $y=\Lambda a+\sum p_\nu g_\nu$. For the reset projected rows $u_i$ take $h_{i\nu}=\max_{A_i}g_\nu/u_i$. First ensure the common index by [Note 1969, Section 2](1969_box_edges_and_two_directions_in_a_three_dimensional_fiber.md#frame). Use Note 1970 with all projected ratio interval tests for the representatives. Then
$$
      \zeta_i=\Lambda a_i+\sum p_\nu\alpha_{i\nu},\qquad
                       |\alpha_{i\nu}|\le12h_{i\nu}u_i(a_i).
$$
With separation $H_0$ all $\lambda_i$ on the working groups are nonzero and
$$
                    X_\nu=g_\nu(1+O_t(1/H_0)).
$$
Indeed for a left anchor with last visible left index $L$, Cramer's rule in the ordered projected basis gives
$$
   |\lambda_i|\le2\frac{u_L(a)}{u_i(a_i)}
                        \prod_{\ell=i+1}^{L}
                             \frac{u_{\ell-1}(a_\ell)}{u_\ell(a_\ell)} .
$$
Correcting an adjacent inversion gains at least $H_0$ in the determinant expansion, giving nonzero numerator and denominator and the factor two. The product is at most $u_i(a')/u_L(a')$ at a label of this anchor group attaining $h_{i\nu}$. Hence the error from this anchor is at most $24u_L(a)g_\nu(a',y')/u_L(a')=O(g_\nu/H_0)$ by ordering and visible alignment. Reverse the order on the right and sum. No condition number bound for the physical basis is used.
