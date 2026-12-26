# 1754　射影整数像的维数门槛提高到 $2332/11453$

2026-12-26 UTC · 手册第 47.6 节第 2 问 · [四种配对](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#main) · [上一门槛](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#main) · [大高度](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#main) · [有限核验](../experiments/handbook_20261223/four_couplings_and_two_center_adjustments.py) · [English proof](#english)

<a id="main"></a>

设平面有限支撑概率在去掉质量至多 $R^{-\delta}$ 的点后，共享表示
$$
         (p,1)=Tz_p/d_p,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,
         \qquad d_p\ne0,\qquad q\ge2,\ H\ge1 .
$$
矩阵 $T$ 任意。令 $V=\lceil\log_2(32RqH)\rceil$。

**定理。** 令
$$
 F(q,V)=\max\left\{q^2V,\ \min\left(
  q^{11453/4664}V^{552/583},\ q^{42/17}V^{32/51},\ q^{5/2}V^{1/2}
                         \right)\right\}.
$$
若 $F(q,V)\le R^{1/2-\delta}$，$\delta>0$ 固定，则有大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$-网，$c_\delta>0$。多项式高度时可取
$$
                     \boxed{q\le R^{2332/11453-\eta}}
$$
其中 $\eta>0$ 任意固定。相比 [1749](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#main) 的指数增加 $1203/139108138$。若 $V=q^{v_0+o(1)}$ 且 $q\to\infty$，新项在 $0\le v_0<3/64$ 严格改进 [1739](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#main)、[1745](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main)、1749 的组合。一般实输入仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

## 证明

沿 1749 第 1 节反设有一列输入需要 $R^{3/2-o(1)}$ 的网。于是 $m=R^{1/2+o(1)}$，且 $k=m/(Vq^2)$ 至少是 $m$ 的固定正幂。沿 [1745 第 1 节](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main) 取同一批起点、行和中心。用二进对数，允许 $o(\log m)$ 加性误差。记
$$
 Q=\log q,\quad M=2Q,\quad w=\log k,\quad R_0=w+\log V,\quad
 s=\log t,\quad l=\log b,\qquad l\le Q,\quad 2s\ge l .
$$
用 1753 的符号。以 $\epsilon=12s-l-2R_0-L-2H_P(Y,X)$ 表示双带计数的余量。令 $\delta_2=4s-2\sigma-H(z,\bar z)$。由 1749 式 (2)，
$$
 0\le\delta_2,\chi,\qquad \delta_2+\chi\le\epsilon,\qquad
 \kappa-p_0\le 2s-l+\delta_2.
$$
故 1753 式 (4) 末三项合计至多
$$
                  62\epsilon+35(2s-l)+14(2s-d).                    \tag{1}
$$
仍有 $a\ge M+w,\ J=a+s,\ u,v\le M,\ d\le l$。沿 1745 式 (2)、(3)，
$$
 \begin{aligned}
 h+L&\ge4J-4M-2d,\\
 L&\ge2l-M+3w-29(l-w-s)+4(l-d),\\
 \epsilon&\le M+22l-17s-32w-2R_0 .
 \end{aligned}
$$
把 1753 式 (4) 左侧的 $2h+7L$ 写成 $2(h+L)+5L$。代入前两条及 (1)，再用最后一条，
$$
 \begin{aligned}
 224w+91s-133l-7M+34(l-d)&\le62\epsilon,\\
 2208w+124R_0+1145s&\le1497l+69M .
 \end{aligned}
$$
用 $s\ge l/2$ 及 $l\le Q$，得到
$$
                  4664w+248\log V\le2125Q+o(\log m).
$$
因此 $m\le q^{11453/4664}V^{552/583}m^{o(1)}$。另两项上界由 1739 式 (3) 给出，与 $F$ 的假设矛盾。新项和第二项在 $v_0=3/64$ 相交，因为
$$
              \frac{2125-248v_0}{4664}
             =\frac{31-4v_0}{68}=\frac{24-19v_0}{51}
                            \quad(v_0=3/64).
$$
比较各项的一次函数即可得所称适用区间。$\square$

---

<a id="english"></a>

# A dimension exponent of $2332/11453$ for projective integer images

Suppose a finitely supported planar probability, after discarding mass at most $R^{-\delta}$, admits a common representation
$$
         (p,1)=Tz_p/d_p,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,
         \qquad d_p\ne0,\qquad q\ge2,\ H\ge1 .
$$
The real matrix $T$ is arbitrary. Put $V=\lceil\log_2(32RqH)\rceil$.

**Theorem.** For fixed $\delta>0$, assume
$$
 F(q,V)=\max\left\{q^2V,\ \min\left(
  q^{11453/4664}V^{552/583},\ q^{42/17}V^{32/51},\ q^{5/2}V^{1/2}
                         \right)\right\}\le R^{1/2-\delta}.
$$
Then a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$ exists for some $c_\delta>0$. For polynomial height this permits $q\le R^{2332/11453-\eta}$ for fixed $\eta>0$, an exponent increase of $1203/139108138$ over [1749](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#english). For $V=q^{v_0+o(1)}$ and $q\to\infty$ the new term improves the combination of 1739, 1745 and 1749 throughout $0\le v_0<3/64$. The unrestricted bound remains [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#english).

**Proof.** Assume along a sequence that nets of size $R^{3/2-o(1)}$ are necessary. As in 1749, $m=R^{1/2+o(1)}$ and $k=m/(Vq^2)$ is at least a fixed positive power of $m$. Use the anchors, rows and centers of [1745, Section 1](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#english). In binary logs up to additive $o(\log m)$, write
$$
 Q=\log q,\quad M=2Q,\quad w=\log k,\quad R_0=w+\log V,\quad
 s=\log t,\quad l=\log b,\qquad l\le Q,\quad 2s\ge l .
$$
In the notation of [1753](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#english), put $\epsilon=12s-l-2R_0-L-2H_P(Y,X)$ and $\delta_2=4s-2\sigma-H(z,\bar z)$. By 1749 (2),
$$
 0\le\delta_2,\chi,\qquad \delta_2+\chi\le\epsilon,\qquad
 \kappa-p_0\le 2s-l+\delta_2.
$$
The last three terms of 1753 (4) thus cost at most
$$
                  62\epsilon+35(2s-l)+14(2s-d).                    \tag{1}
$$
Here $a\ge M+w,\ J=a+s,\ u,v\le M,\ d\le l$. Recall 1745 (2) and (3),
$$
 \begin{aligned}
 h+L&\ge4J-4M-2d,\\
 L&\ge2l-M+3w-29(l-w-s)+4(l-d),\\
 \epsilon&\le M+22l-17s-32w-2R_0 .
 \end{aligned}
$$
Write $2h+7L=2(h+L)+5L$ in 1753 (4). Substitute the first two bounds and (1), then the third bound, to obtain
$$
 \begin{aligned}
 224w+91s-133l-7M+34(l-d)&\le62\epsilon,\\
 2208w+124R_0+1145s&\le1497l+69M .
 \end{aligned}
$$
Using $s\ge l/2$ and $l\le Q$ gives $4664w+248\log V\le2125Q+o(\log m)$. Consequently $m\le q^{11453/4664}V^{552/583}m^{o(1)}$. The other two bounds on $m$ follow from [1739 (3)](1739_counting_occurrences_across_height_windows_for_large_integer_coefficients.md#english), contradicting the bound on $F$. At $v_0=3/64$ the three expressions $(2125-248v_0)/4664,(31-4v_0)/68,(24-19v_0)/51$ coincide. Comparing slopes gives the claimed interval. $\square$
