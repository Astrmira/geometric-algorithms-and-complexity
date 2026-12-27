# 1784　射影整数像的维数门槛提高到 $3242/15921$

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [格内估计](1782_a_joint_entropy_bound_for_two_readings_in_one_cell.md#main) · [两次终止](1783_a_second_terminal_coupling_and_a_return_along_the_displacement_path.md#main) · [上一门槛](1754_a_dimension_exponent_of_2332_over_11453_for_projective_integer_images.md#main) · [核验](../experiments/handbook_20261223/two_readings_and_a_second_terminal_coupling.py) · [English proof](#english)

<a id="main"></a>

设平面有限支撑概率去掉至多 $R^{-\delta}$ 的质量后，各点共享表示
$$
 (p,1)=Tz_p/d_p,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad
 d_p\ne0,\quad q\ge2,\quad H\ge1.
$$
矩阵 $T$ 任意。取 $V=\lceil\log_2(32RqH)\rceil$，用 [1754](1754_a_dimension_exponent_of_2332_over_11453_for_projective_integer_images.md#main) 的 $F(q,V)$。

**定理。** 固定 $\delta>0$。若
$$
       \min\left\{F(q,V),\
          \max\{q^2V,\ q^{15921/6484}V^{1542/1621}\}\right\}
          \le R^{1/2-\delta},
$$
则存在大小 $O_\delta(R^{3/2-c_\delta})$ 的弱 $1/R$-网，$c_\delta>0$。多项式高度时允许
$$
                            \boxed{q\le R^{3242/15921-\eta}}
$$
其中 $\eta>0$ 任意固定。指数相对 1754 提高 $2854/182343213$。对 $q\to\infty,\ V=q^{v_0+o(1)}$，新项在 $0\le v_0<1427/33552$ 严格改进 1754。无表示假设的一般实输入仍用 [1707](1707_a_square_root_logarithmic_saving_for_planar_weak_epsilon_nets.md#main)。

## 1　同时控制两条调整边

只证新项。按 [1745 第 1 节](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#main) 反设有一列输入需要 $R^{3/2-o(1)}$ 的网，取该篇的起点、行和中心。记
$$
 \begin{gathered}
 m=R^{1/2+o(1)},\quad Q=\log q,\quad M=2Q,\quad
 w=\log(m/(Vq^2)),\quad R_0=w+\log V,\\
 s=\log t,\quad l=\log b,\qquad l\le Q,\quad 2s\ge l,\quad
 c=l-w-s,\quad \zeta=2s-l .
 \end{gathered}
$$
对数以二为底，允许 $o(\log m)$ 加性误差。由 $q^2 V$ 项，$w$ 至少是 $\log m$ 的固定正倍数。各起点可将行数统一截到 $2^{M+w+o(\log m)}$，各行也统一截取移位。用 [1753 第 3 节](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#main) 的全部符号，所有读数熵先给定起点 $P$。于是
$$
 a=M+w,\quad J=a+s,\quad u,v\le M,\quad d\le l,\quad J-l=M-c .
$$

给定 $P,C$ 独立取 $Y,X$，$A'=C-2X$。记
$$
 h=H_P(Y-X),\quad L=H_P(Y\mid A,A'),\quad U=H_P(Y,X),\quad
 f=I_P(Y-X;C-X),\quad D=2l-U\ge0 .
$$
由 [1733 式 (3)、(4)](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#main)，
$$
                 h+L\ge 2l-4c+2(l-d),\qquad f\le2c-D .              \tag{1}
$$
按 1753 共用距离档取 $T_1,T_2$，写 $W_i=Y+T_i$，$G$ 为该档和格子，$H_0$ 另给定 $G$。由 [1749 式 (2)](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#main) 和 1753，
$$
 \begin{gathered}
 \epsilon=12s-l-2R_0-L-2U,\qquad
 0\le\chi,\delta_2,\quad \chi+\delta_2\le\epsilon,\quad
 0\le n=\kappa-p_0\le\zeta+\delta_2,\quad \kappa=2s-2\sigma,\\
 H_0(A)\ge a-\sigma,\quad \sigma\le s-L,\quad
 H_0(A,Y)\ge J-2\sigma,\quad d-2\sigma\le H_0(Y)\le\kappa .
 \end{gathered}
$$

用 1783 的配对 $1=(B,C+T_2)$ 及 $2=(B-T_1,C)$。置
$$
             g_1=H_P(B\mid W_2),\quad g_2=H_P(C\mid W_1),\qquad
             r_i=g_i-(J-l).
$$
在 $H_0$ 下对 $A,Y,T_1,T_2$ 用 1782。该篇的 $b,c$ 可取 $g_1,g_2$，因为调整量的边缘可交换，另给定格子只降低条件熵。条件熵下界为 1753 式 (5)，上界为 $H(T_i)=p_0+\chi,\ H_0(W_i)\le\kappa$。故
$$
 \begin{aligned}
 3g_1+2g_2&\ge 2(a-\sigma)+3(J-2s)-4\chi-8n-2(2s-d),\\
 3r_1+2r_2&\ge 2L-5\zeta-4\chi-8n-2(2s-d).                         \tag{2}
 \end{aligned}
$$

## 2　消元

由 $g_i$ 定义有 $\alpha_1\le c-r_1,\ \beta_2\le c-r_2$。另两项 $\beta_1,\alpha_2\le c+\chi$ 由 1753 式 (6)。由 [1749 第 2 节](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#main) 得 $a_2\ge a-\chi$，在共同 $C$ 上独立抽取的 $B,B_2$ 满足 $H_P(B-B_2)\ge h-\chi$。令
$$
 Z=\max(0,r_1-\chi/2),\qquad L_0=2l-M+3w-29c,\quad
 E=12s-5l-2R_0-L_0 .
$$
将 1783 式 (4) 分别与 (1) 合用，
$$
 \begin{aligned}
 L&\ge L_0+\tfrac{13}2D+Z+2(l-d),\\
 4L&\ge4L_0+2w-21c-41\chi+21r_2,\\
 \chi+\delta_2&\le\epsilon=E+L_0-L+2D
                 \le E-Z-\tfrac92 D-2(l-d).                        \tag{3}
 \end{aligned}
$$
将 (2) 代入第二式，再用 $r_1\le Z+\chi/2,\ n\le\zeta+\delta_2$，
$$
 17L+4L_0+2w-21c
 \le \tfrac{395}4\chi+84\delta_2+\tfrac{63}2 Z
                   +\tfrac{315}2\zeta+21(l-d).
$$
把 $L$ 降到 $L_0$，由 (3) 右边至多为 $395E/4+315\zeta/2$。展开得到
$$
 \begin{aligned}
 16210w+790\log V+7975s&\le10412l+479M,\\
                6484w+316\log V&\le2953Q .
 \end{aligned}
$$
末行用 $s\ge l/2,\ l\le Q,\ M=2Q$。即 $m\le q^{15921/6484}V^{1542/1621}m^{o(1)}$，与假设矛盾。新项的适用区间由 $(2953-316v_0)/6484$ 与 $(2125-248v_0)/4664$ 的交点得到，该交点小于 $3/64$。$\square$

---

<a id="english"></a>

# A dimension exponent of $3242/15921$ for projective integer images

Suppose that after discarding mass at most $R^{-\delta}$ from a finitely supported planar probability the remaining points have a common representation
$$
 (p,1)=Tz_p/d_p,\qquad z_p\in[-H,H]^q\cap\mathbb Z^q,\qquad
 d_p\ne0,\quad q\ge2,\quad H\ge1
$$
with an arbitrary real matrix $T$. Let $V=\lceil\log_2(32RqH)\rceil$ and use $F(q,V)$ of [1754](1754_a_dimension_exponent_of_2332_over_11453_for_projective_integer_images.md#english).

**Theorem.** For fixed $\delta>0$, the condition
$$
       \min\left\{F(q,V),\
          \max\{q^2V,\ q^{15921/6484}V^{1542/1621}\}\right\}
          \le R^{1/2-\delta}
$$
gives a weak $1/R$-net of size $O_\delta(R^{3/2-c_\delta})$ with $c_\delta>0$. Polynomial height permits $q\le R^{3242/15921-\eta}$ for any fixed $\eta>0$. The increase over 1754 is $2854/182343213$. For $q\to\infty,\ V=q^{v_0+o(1)}$ the new term improves 1754 when $0\le v_0<1427/33552$.

**Proof.** Only the new term needs proof. Assume a sequence requiring $R^{3/2-o(1)}$ points. Take the starting points, rows and centers of [1745, Section 1](1745_a_dimension_exponent_of_1594_over_7829_for_projective_integer_images.md#english) with
$$
 m=R^{1/2+o(1)},\quad Q=\log q,\ M=2Q,\quad
 w=\log(m/(Vq^2)),\ R_0=w+\log V,\quad
 s=\log t,\ l=\log b,\quad l\le Q,\ 2s\ge l .
$$
All logarithms are binary and errors of $o(\log m)$ are allowed. The term $q^2V$ ensures $w\gg_\delta\log m$. Truncate to $2^{M+w+o(\log m)}$ rows per starting point and a common number of shifts per row. Use the notation of [1753, Section 3](1753_a_displacement_inequality_for_four_couplings_and_two_center_adjustments.md#english), conditioning on $P$. Write $c=l-w-s,\ \zeta=2s-l$. We have
$$
 a=M+w,\quad J=a+s,\quad u,v\le M,\quad d\le l,\quad J-l=M-c .
$$
Draw $Y,X$ independently given $P,C$ and put $A'=C-2X$. With
$$
 h=H_P(Y-X),\ L=H_P(Y\mid A,A'),\ U=H_P(Y,X),\quad
 f=I_P(Y-X;C-X),\ D=2l-U\ge0 ,
$$
[1733, (3) and (4)](1733_opposite_two_step_walks_and_the_uncertainty_of_a_shift.md#english) give $h+L\ge2l-4c+2(l-d),\ f\le2c-D$.

Use the two adjustments $T_1,T_2$ sharing a distance class in 1753. Put $W_i=Y+T_i$ and condition further on the class and cell to form $H_0$. By [1749, (2)](1749_projective_integer_coordinates_up_to_dimension_exponent_2473_over_12146.md#english) and 1753,
$$
 \begin{gathered}
 0\le\chi,\delta_2,\quad\chi+\delta_2\le\epsilon=12s-l-2R_0-L-2U,\quad
 0\le n=\kappa-p_0\le\zeta+\delta_2,\quad\kappa=2s-2\sigma,\\
 H_0(A)\ge a-\sigma,\quad \sigma\le s-L,\quad
 H_0(A,Y)\ge J-2\sigma,\quad d-2\sigma\le H_0(Y)\le\kappa .
 \end{gathered}
$$
Use couplings $1=(B,C+T_2)$ and $2=(B-T_1,C)$ in 1783. Let
$$
             g_1=H_P(B\mid W_2),\quad g_2=H_P(C\mid W_1),\qquad
             r_i=g_i-(J-l).
$$
In 1782 take $b=g_1,c=g_2$ under $H_0$, by exchangeability and conditioning. The required lower bounds are 1753, (5), and $H(T_i)=p_0+\chi,\ H_0(W_i)\le\kappa$. Thus
$$
 \begin{aligned}
 3g_1+2g_2&\ge 2(a-\sigma)+3(J-2s)-4\chi-8n-2(2s-d),\\
 3r_1+2r_2&\ge 2L-5\zeta-4\chi-8n-2(2s-d).
 \end{aligned}
$$
We have $\alpha_1\le c-r_1,\ \beta_2\le c-r_2$ by definition, with $\beta_1,\alpha_2\le c+\chi$ by 1753, (6). Section 2 of 1749 gives $a_2\ge a-\chi$ and $H_P(B-B_2)\ge h-\chi$ for independent sampling over $P,C$.

Set $Z=\max(0,r_1-\chi/2),\ L_0=2l-M+3w-29c,\ E=12s-5l-2R_0-L_0$. Combining 1783, (4) with the bounds on $h+L,f$ gives
$$
 \begin{aligned}
 L&\ge L_0+\tfrac{13}2D+Z+2(l-d),\\
 4L&\ge4L_0+2w-21c-41\chi+21r_2,\\
 \chi+\delta_2&\le \epsilon=E+L_0-L+2D\le E-Z-\tfrac92D-2(l-d).
 \end{aligned}
$$
Insert the bound on $3r_1+2r_2$ into the second line and use $r_1\le Z+\chi/2,\ n\le\zeta+\delta_2$. We obtain
$$
 17L+4L_0+2w-21c
 \le \tfrac{395}4\chi+84\delta_2+\tfrac{63}2 Z
                   +\tfrac{315}2\zeta+21(l-d)
 \le \tfrac{395}4 E+\tfrac{315}2\zeta .
$$
Replace $L$ by $L_0$ on the left and expand. This gives $16210w+790\log V+7975s\le10412l+479M$ and hence $6484w+316\log V\le2953Q$. Consequently $m\le q^{15921/6484}V^{1542/1621}m^{o(1)}$, a contradiction. The lines $(2953-316v_0)/6484$ and $(2125-248v_0)/4664$ cross at $1427/33552<3/64$. $\square$
