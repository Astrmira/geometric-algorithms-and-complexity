# 2082　不要求共同方向或整数时刻时，四份投影的装填界仍有相符下界

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [两次计数](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) · [整数格列](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main) · [四指标下界](293_four_direction_indices_in_planar_weak_nets.md#map) · [多层时刻](1811_three_growth_factors_for_the_planar_weak_net_lower_bound.md#main) · [有限核验](../experiments/handbook_20261223/local_counts_and_four_projection_chords.py) · [English proof](#english)

<a id="main"></a>

## 1　匹配的量

取 [2081](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) 的四份坐标，指数依次为 $1,1,1,-1$。每行 $q$ 个标号，$q$ 为偶数。令 $R=2N/q$。固定 $a\ge1$，只要求
$$
      4\le q\le R^a,\qquad
           \frac{\text{本行参数跨度}}{\text{本行最小参数间距}}\le q^a .
$$
保留 2081 的坐标上下界和弦高比较，比较常数固定。不给定任何源空间、方向或算术结构。

**定理。** 对任意非负行权，总权 $J>0$，记
$$
       \mathcal P=\frac{Jq}{2\sup_z\sum_S\omega_S d_S(z)},\qquad
             \Phi(R)=R\,\frac{\log^4(2R)}{(\log\log(4R))^3} .
$$
则 $\mathcal P\ll\Phi(R)$。若允许一个足够大的固定比较常数，$2N/q\le R$ 预算下 $\mathcal P$ 的最优量级恰为 $\Theta(\Phi(R))$。所有行的任意半数子表的凸包有大小 $O(\Phi(R)\log(2R))$ 的实际横截集。

**上界。** 取 $T=q$ 和 $M=2 q^a$。小 $q$ 直接计全部原始标号。其余用 2081 得
$$
        \mathcal P\ll R\min\left\{q,
           \left(1+\frac{\log R}{\log q}\right)^4\log q\right\}.
$$
$q\le\log(2R)$ 时取第一项，其余取第二项。实际横截集用 2081 的末条结论。改为预算时可将上式按所有较小参数取上确界，量级不变。

<a id="check"></a>

## 2　逐项核实下界的四份坐标

用 [293 第 2 至 6 节](293_four_direction_indices_in_planar_weak_nets.md#directions) 的完整列，在最后去掉三点共线的扰动之前取平面像。用该篇的线性形式
$$
                              B,\ C,\ Z,\ A
$$
作为四份全表坐标。以整数列号为参数。速度分别是 $t B_i,t C_j,tG_k,n A_\ell$，全部为正。因此前三份速度的积为 $t^3 H^{-e}$。平面竖向取 $e_p=(0,1)$，取 $B_p=\rho$。

为核对弦高，写列上的平面二次式为 $F(u)=(X(u),Y(u))$，二次项系数为 $\rho(Q_1(v),Q_2(v))$。记跨过 $u$ 的两个参数为 $u_-<u<u_+$，中点为 $c=(u_-+u_+)/2$。由二次差商，弦斜率为 $Y'(c)/X'(c)$，且横向速度为正。弦在横坐标 $X(u)$ 的纵坐标减去 $Y(u)$ 恰为
$$
        \rho\,\frac{X'(c)Q_2(v)-Y'(c)Q_1(v)}{X'(c)}
                                  (u-u_-)(u_+-u).
$$
由 [293 式 (5)](293_four_direction_indices_in_planar_weak_nets.md#map) 分式在
$$
            \left[\frac{t^3H^{-e}}{2nA_\ell},
                           \frac{6t^3 H^{-e}}{nA_\ell}\right]
$$
内。故 [2081 式 (1)](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#main) 成立，比较常数六就够。时刻跨度比为 $q-1$，符合 $a=1$。

给各列权一。293 中有 $q/2$ 个方向，每方向至少 $N/(2q)$ 条列。按 [1826 第 4 节](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#main)，刺点的标记总数至多 $256q$，标记阻断该刺点的每种凸表示，所以深度和也至多 $256q$。因此 $\mathcal P\ge N/2048$。由 [293 第 6 节](293_four_direction_indices_in_planar_weak_nets.md#count)，可在任意充分大的预算下令 $N\asymp\Phi(R)$，实际参数与预算之比趋于一。$\square$

## 3　更弱的取点条件

上界还适用于以下情形。设 $q\le R^a$ 且每行跨度的 $q^{-a}/2$ 长度的任一子区间至多含 $q^{1-\theta}$ 项，$0<\theta\le1$ 固定。取 $T=q^\theta$，$M=2 q^a$ 即可。也可只要求每行存在固定正比例的子表具有这些性质，统一保留相同项数，按其跨度重新检查密度。若原先选出的子表长短不等，截到共同长度后跨度只会减小，人数上限只损失固定因子。对装填上界用深度在加点时不减。后一种仅有子表保证时，实际横截集可直接用于整行凸包，要用于任意半数子表还需它们也有相应见证。

更一般地，若四份坐标和弦高假设固定，$q\le R^a$，$\mathcal P/\Phi(R)\to\infty$，则对任意固定 $a'\ge1,\theta>0$，有这样密度见证的行的总权占比必趋于零。否则在这部分上归一化行权就与上界矛盾。这里的密度见证把前一段的尺度指数换为 $a'$，子表比例固定。

比较的是深度装填费用。实际横截集上界仍多一个对数。多层稀疏时刻可不满足上述跨度或密度假设，一般平面弱网的更强下界也不受这里的上界限制。

---

<a id="english"></a>

# Sharp packing for four projections without common directions or integer times

## 1　The quantity being matched

Use the four coordinates of [2081](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#english) with exponents $1,1,1,-1$. There are $q$ labels per row, with $q$ even and $R=2N/q$. Fix $a\ge1$ and require
$$
       4\le q\le R^a,\qquad
           \frac{\text{row parameter span}}{\text{least row parameter gap}}\le q^a .
$$
Keep the coordinate and chord comparisons in 2081 with fixed constants. No source space, direction family or arithmetic structure is required.

**Theorem.** For nonnegative row weights of total $J>0$, put
$$
       \mathcal P=\frac{Jq}{2\sup_z\sum_S\omega_S d_S(z)},\qquad
             \Phi(R)=R\,\frac{\log^4(2R)}{(\log\log(4R))^3} .
$$
Then $\mathcal P\ll\Phi(R)$. With a sufficiently large fixed comparison constant the optimal order of $\mathcal P$ under budget $2N/q\le R$ is exactly $\Theta(\Phi(R))$. The hulls of all half-row subsets admit an actual transversal of size $O(\Phi(R)\log(2R))$.

**Upper bound.** Use $T=q$ and $M=2q^a$. For small $q$ count all original labels. Otherwise 2081 gives
$$
     \mathcal P\ll R\min\left\{q,
            \left(1+\frac{\log R}{\log q}\right)^4\log q\right\}.
$$
For $q\le\log(2R)$ take the first term and otherwise use the second. Apply the last assertion of 2081 for actual transversals. Taking the supremum over smaller parameters preserves the order.

## 2　Checking the four coordinates of the lower bound

Use the complete progressions in [293, Sections 2–6](293_four_direction_indices_in_planar_weak_nets.md#english), with their planar images before the final perturbation removing collinear triples. Take the four global linear forms
$$
                              B,\ C,\ Z,\ A
$$
from that construction as the coordinates. Parameterize by the integer position. The speeds are $t B_i,t C_j,tG_k,n A_\ell$, all positive. Thus the product of the first three speeds equals $t^3 H^{-e}$. Take the planar vertical $e_p=(0,1)$ and $B_p=\rho$.

To verify the chord formula write the planar quadratic on a progression as $F(u)=(X(u),Y(u))$, with quadratic coefficient $\rho(Q_1(v),Q_2(v))$. Write the two parameters bracketing $u$ as $u_-<u<u_+$ and their midpoint as $c=(u_-+u_+)/2$. The chord slope is $Y'(c)/X'(c)$ by quadratic divided differences, and the horizontal velocity is positive. The chord ordinate at $X(u)$ minus $Y(u)$ equals
$$
        \rho\,\frac{X'(c)Q_2(v)-Y'(c)Q_1(v)}{X'(c)}
                                    (u-u_-)(u_+-u).
$$
By [293, (5)](293_four_direction_indices_in_planar_weak_nets.md#english) the fraction is in
$$
            \left[\frac{t^3H^{-e}}{2nA_\ell},
                           \frac{6t^3 H^{-e}}{nA_\ell}\right].
$$
Thus [2081, (1)](2081_two_local_counts_for_product_chord_heights_without_shared_directions.md#english) holds with comparison constant six. The span ratio is $q-1$, so $a=1$ suffices.

Use unit weights. There are $q/2$ directions and at least $N/(2q)$ progressions per direction. As in [1826, Section 4](1826_the_sharp_depth_packing_limit_for_popular_directions_with_polynomial_clocks.md#english), the mark count at a piercing point is at most $256q$. The marks meet every convex representation and therefore bound the total depth by $256q$ as well. Hence $\mathcal P\ge N/2048$. By [293, Section 6](293_four_direction_indices_in_planar_weak_nets.md#english) the choice $N\asymp\Phi(R)$ is possible under every sufficiently large budget, with actual parameter asymptotic to the budget. $\square$

## 3　A weaker spread assumption

The upper bounds also hold if $q\le R^a$ and every interval of length $q^{-a}/2$ times the row span contains at most $q^{1-\theta}$ entries for fixed $0<\theta\le1$. Take $T=q^\theta$ and $M=2q^a$. For the packing estimate it suffices that a fixed positive fraction of each row has such a witness, measured using its own span. Trim to a common length. This only shortens the span and changes the count bound by a constant factor. Depth cannot decrease when adding points. With only a subrow guarantee the actual transversal applies to the full row hulls. Extending it to half-row hulls would require the corresponding witnesses there.

More generally, with fixed coordinate and chord hypotheses, $q\le R^a$ and $\mathcal P/\Phi(R)\to\infty$, the weight fraction of rows admitting such spread witnesses tends to zero for every fixed $a'\ge1,\theta>0$ and fixed positive subrow fraction, using $a'$ for the scale exponent. Otherwise restricting the weights to these rows contradicts the upper bound.

The matched quantity is depth packing. The actual transversal upper bound still has an extra logarithm. Multilevel sparse times may violate the span or spread conditions, so this bound does not restrict the stronger general lower bound.
