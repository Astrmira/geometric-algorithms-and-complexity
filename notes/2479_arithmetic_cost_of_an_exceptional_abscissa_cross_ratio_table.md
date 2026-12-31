# 2479　例外方向的横坐标交比，域次数乘最大对数高度至少接近一次幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md) · [2478](2478_a_number_field_for_the_normalized_quadratic_drawing.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　只让横坐标参加计价

用 [2478](2478_a_number_field_for_the_normalized_quadratic_drawing.md#s1) 的归一条件和 $K$，记归一后的横坐标为 $X_p$。令
$$
           L_x=\mathbb Q(X_p:p\in K),\qquad
              H_x=1+\max_{p\in K}h_0(X_p) .
$$
则
$$
            \boxed{\quad m^{1-o(1)}
                     \le [L_x:\mathbb Q]\,H_x
                     \le \exp(m^{o(1)}) .\quad}                    \tag{1}
$$
给每个 $X_p$ 改用它与三个锚点的原横坐标交比，三个锚点自身可略去或取射影值，(1) 也成立。因为两者相差的有理分式变换及其逆的高度均是 $O(\ln m)$。上界由 [2478 式 (2)](2478_a_number_field_for_the_normalized_quadratic_drawing.md#s3)。下面只用原来的近似直线图及横坐标的低复杂度，完全不对 $Z_p$ 或 $Q_i$ 的高度收费。

<a id="s2"></a>

## 2　回到一次方程，把未知纵坐标缩到种子上

假定沿一子列有 $[L_x:\mathbb Q] H_x\le m^{1-\eta}$，固定 $\eta>0$。把原平面点送到
$$
                        X_p=\frac{a x_p+b}{c x_p+d},\qquad
                        Y_p=\frac{y_p}{c x_p+d}.
$$
由 [2478 第 1 节](2478_a_number_field_for_the_normalized_quadratic_drawing.md#s1)，两列都有固定幂上界，同行 $X$ 的间距有固定负幂下界。原仿射函数除以 $c x+d$ 后是 $X$ 的仿射函数。故 $Y$ 在每行到一次式的最大模距离至多 $m^{O(1)}\tau_0$。

用 [2477](2477_rational_recovery_of_quadratic_drawings_without_root_choices.md#s4) 的生成计划，从点种子的 $Y$ 值出发。生成行时只用两个已知点作一次插值，生成点时只用其中一条已知行求值。令所得点列为 $U\xi$，这里 $\xi$ 是种子列。每步有 $m^{O(1)}$ 的算子范数上界，加上本步至多 $m^{O(1)}\tau_0$ 的误差，故用实际种子 $\xi_0$ 时有
$$
                    \|U\|\le B,\qquad \|Y-U\xi_0\|\le B\tau_0 .
$$
矩阵 $U$ 的元素都在 $L_x$，绝对对数高度至多 $m^{o(1)}H_x$。因为每个元素逐轮由常数个原有元素、常数个横坐标作固定次有理运算，计划深度 $o(\ln m)$。

在每条行上固定两个锚点，以它们的仿射插值检验其余各点，合并得到矩阵 $J$。于是 $A=JU$ 也在 $L_x$ 上，元素有同样的高度预算，范数至多 $B$，且 $\|A \xi_0\|\le B\tau_0$。

<a id="s3"></a>

## 3　一份非零子式已足够

$A$ 的列数是 $m^{o(1)}$。取任一最大秩非零子式 $\Delta$，其绝对对数高度至多 $m^{o(1)}H_x$。逐处估计行列式时，每处只需把各元素的 $\max(1,|\cdot|)$ 相乘，无穷处再乘阶数的阶乘。合计只付阶数平方个元素的高度。由倒数的高度
$$
              \ln(1/|\Delta|)\le [L_x:\mathbb Q]h_0(\Delta)
                                          \le m^{1-\eta+o(1)} .
$$
固定未入子式的变量，用这些行把其余种子改到恰好满足方程，余行由秩自动满足。所需的逆范数由余子式至多为 $B\exp(m^{1-\eta+o(1)})$。秩为零则无需改动。由 $\tau_0\le e^{-m^{1-o(1)}}$ 得到 $\xi_*$，使
$$
              JU\xi_*=0,\qquad
                     \|U\xi_*-Y\|\le e^{-m^{1-o(1)}} .
$$
再乘回原来的 $c x_p+d$，给出原横坐标上逐行真正仿射的点列，且离原 $y$ 小于任意固定负幂。

由 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 在 $K$ 上的真核结论，这个点列全局仿射。可是在同一点上取两条相接的行，各另取一个点，三个原点的面积行列式有固定负幂下界。如此小的改动无法使它们共线，矛盾。

(1) 仍允许域次数和高度中的一个很大。目前既未排除指定横坐标上的额外二次列，也未由这种例外推出一般弱网的主幂变化。
