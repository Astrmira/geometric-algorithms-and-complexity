# 2475　两个分开的弦高档，阻止一次和二次误差抵消

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md) · [2473](2473_nine_flag_polynomials_surviving_all_first_order_bends.md) · [2474](2474_two_quadratic_motions_detected_at_squared_height.md) · [有限核验](../experiments/handbook_20261223/seven_motions_of_quadratic_incidence_drawings.py)

<a id="main"></a>

<a id="s1"></a>

## 1　十五个小值分成三组

选 [2472](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s4) 的 $G,P,\mathcal L,\mathcal H$。对点速度 $v=(\alpha,\delta)$，将每条行的 $\delta-q_i'\alpha$ 投影到二次式求值空间的正交补，在 $G$ 和两批附加行的指定位置上分别作此投影，再把输出合并，得矩阵 $J$。按递增次序记右奇异值，含全部零。写 $R=R_2$。则
$$
 \begin{aligned}
       &\sigma_1=\cdots=\sigma_7=0,\qquad
                      r_1R/B\le\sigma_8\le\sigma_9\le BR^2,\\
       &r_2/B\le\sigma_{10}\le\sigma_{15}\le BR,\qquad
                                    \sigma_{16}\ge1/B .             \tag{1}
 \end{aligned}
$$
$B=\exp(m^{o(1)})$。下界无需 $r_2^2$ 比窄行误差 $\tau$ 大。

<a id="s2"></a>

## 2　只在正交补上用一次误差

用 [2473 式 (1)](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s1) 在实际的 $(x_p,Y_p)$ 上把十五维 $H$ 映到点速度，记作 $V(H)$。该映射及其在像上的逆范数均至多 $B$。由 [2472 式 (2)](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s3) 可逐点换算两份坐标，再对 $H$ 的常数项与 $S$ 系数分别用 [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 的三次插值，小量位移可吸收。

记窄行上的矩阵为 $J_0$。对任意速度 $v$，有
$$
     \operatorname{dist}(v,\operatorname{im}V)
                 \le B(\|J_0 v\|+\tau\|v\|).
$$
给每点取一次式
$$
       \delta_p-F_X(x_p,Y_p)\alpha_p-S A(x_p,Y_p)\alpha_p ,
$$
每条窄行取最佳拟合二次式。由 [2474 式 (4)](2474_two_quadratic_motions_detected_at_squared_height.md#s1) 前后的切向估计，在原 $s_i$ 处与原 $x_p$ 处比较，误差至多 $\|J_0v\|+B\tau\|v\|$。拟合式系数有 $B\|v\|$ 上界，由三点插值即可。在 $G$ 上用 [1832 第 1 节](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) 的全图结论，得到共同 $H$。把 $y_p$ 改为 $Y_p$ 又至多花 $B\tau\|v\|$。因此若 $e\perp\operatorname{im}V$，则
$$
                               \|e\|\le B\|J_0 e\|.                 \tag{2}
$$

分解
$$
           v=V(H_7)+V(H_l)+V(H_6)+e .
$$
按 [2473](2473_nine_flag_polynomials_surviving_all_first_order_bends.md#s2) 依次取自然运动、由 $l$ 给出的两维、九维核的正交补。令 $n=\|H_6\|,\ g=\|l\|,\ E=\|Jv\|$。由 (2) 和 [2474](2474_two_quadratic_motions_detected_at_squared_height.md#s2) 的窄行估计，
$$
                   \|e\|\le B(E+\tau n+\tau^2 g).                  \tag{3}
$$
首先扣掉十五维，再在余项上用 (2)，才能让 $g$ 带上 $\tau^2$。

<a id="s3"></a>

## 3　先看较低的一档，再看最高的一条

在 $\mathcal L$ 内按 [2474 式 (7)](2474_two_quadratic_motions_detected_at_squared_height.md#s4) 检出 $H_6$，除以该行弦高。$J$ 的算子范数至多 $B$，所以
$$
                    n\le B((E+\|e\|)/r_1+R_1 g)
                       \le B(E/r_1+R_1 g) .                        \tag{4}
$$
末步代入 (3)，吸收 $B\tau/r_1$，并用 $\tau^2/r_1\le R_1$。再在最高的一条行上按 [2474 式 (6)](2474_two_quadratic_motions_detected_at_squared_height.md#s3) 检出 $l$，得到
$$
                 R^2 g\le B(E+\|e\|+R n)
                           \le B(RE/r_1+R R_1 g).
$$
因 $B R_1/R$ 可吸收，有 $g\le BE/(r_1R)$，再代回 (3)、(4) 得 $n+\|e\|\le BE/r_1$。在 $H_7=0$ 的余维七子空间上，便得 (1) 的第八个值的下界。若 $H_7=l=0$，直接在 $\mathcal H$ 中用 (7) 及 (3)，得到 $n+\|e\|\le BE/r_2$。第十六个值用 (2)。上界分别取七维、九维、十五维的像，用 [2474](2474_two_quadratic_motions_detected_at_squared_height.md) 的上界即可。

<a id="s4"></a>

## 4　将零运动传回整张 $K$

若 [2471 式 (2)](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的运动方程在 $K$ 上成立，由 (1) 可先减去同一份自然运动，使它在 $P$ 上为零。只要一条行已有三个零点速度，就可由二次插值知该行速度为零。一个点已有两条零速度行，则由 [2472 式 (1)](2472_three_internal_height_bands_for_a_quadratic_drawing.md#s1) 的切向差知点速度为零。

说明这足够到达全图。若已知侧比例是 $x\ge m^{-o(1)}$，实际发出的旗至少占 $p x$，$p=11/20$，用极大化时删去一个顶点的比较即可。至多损失 $m^{-1+o(1)}$ 比例的旗落在邻居数未达三的顶点。用矩形比例界，另一侧更新后比例至少为 $c x^{1/p-1}$。迭代后两侧都达到固定正比例。若此时最后仍有非空未知集，闭包两侧的已知比例记为 $x,y$，跨界的旗至多占 $m^{-1+o(1)}$，故
$$
          1\le(xy)^p+((1-x)(1-y))^p+o(1).
$$
在两侧已知比例有正下界时，这迫使 $x,y\to1$。确实用 Cauchy 不等式比较 $x^{2p}+(1-x)^{2p}$ 及另一侧同式即可。最后令 $z=\max(1-x,1-y)$。未知部分内部旗至少占 $(p-o(1))z$，因为每个未知顶点至多只有两个已知邻居。上界却是 $z^{2p}$，所以 $z=0$。这证明了 [2471](2471_seven_infinitesimal_motions_of_an_exceptional_quadratic_drawing.md#s1) 的七维结论，点和行速度均已确定。
