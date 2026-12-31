# 2426　从导数的隐式方程恢复一条短多项式，允许几乎重合的根

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1896](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) · [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md) · [2421](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md) · [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md) · [2425](2425_extrapolation_from_a_pencil_of_flags.md) · [有限核验](../experiments/handbook_20261223/moving_minors_implicit_flows_and_three_step_boxes.py)

<a id="main"></a>

<a id="s1"></a>

## 1　局部数据与结论

沿用 [2425](2425_extrapolation_from_a_pencil_of_flags.md#s1) 的图和额外读数。写
$$
              z=(X,Y,S,W),\quad z_f=(x_p,y_p,s_i,A_p(s_i)),
                         \qquad f=pi .
$$
给复低次式 $H(z,U)$，最大系数模为一，关于 $U$ 次数为 $k\ge1$，在 $\mathbb C(z)$ 上无重根。给固定 $\theta<\nu<\beta<\rho$。称一条行 $i$ 合格，若
$$
   \|H(X,s_iX+b_i,s_i,D_i(X),D_i'(X))\|_{\rm coeff}
                                                    \le e^{-m^\beta}.       \tag{1}
$$

**引理。** 除全图至多 $m^{3+o(1)}$ 面旗外，对每条合格行上的旗 $f=pi$，只用 $z_f$ 可以列出至多 $k$ 个次数至多 $d$ 的实多项式，其中一个到 $D_i$ 的系数误差至多 $e^{-m^\nu}$。对任意实数 $\xi$，把候选表在 $\xi$ 取值，所得候选值关于 $z_f$ 由固定维数、亚幂次数和亚幂个原子的半代数公式给出。使用所有 $z$ 时可在退化处返回空表。

把 $H$ 视作已知。根的精确表达允许有极小分母。下文估计输出误差时，不把一次数值求根的近似值再送进这些分母中。

<a id="s2"></a>

## 2　沿实际行跟踪根

固定
$$
            \theta<\lambda_0<\lambda_1<\lambda_2<\nu<\beta .
$$
对 $H$ 的一个达到最大系数的 $U$ 系数、最高系数、判别式和常数项中非零的多项式，各自按最大系数模归一，在 $z_f$ 上用 [2423](2423_a_single_excess_direction_is_a_fourth_independent_coordinate.md#s1)。由 $A_p(s_i)=w_f+O(e^{-m^\rho})$，除至多 $m^{3+o(1)}$ 面旗外，这些归一化值模至少 $\tfrac12 e^{-m^{\lambda_0}}$。在中心 $z_f$ 周围半径 $e^{-m^{\lambda_1}}$ 的复多重圆盘内，均不消失，相对中心的变化为 $o(1)$。这由归一后的一阶导数模至多 $\exp(m^{o(1)})$ 得到。

仿照 [2421 第 2 节](2421_tracking_higher_derivatives_of_nearby_algebraic_branches.md#s2) 及 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md)，在缩小亚幂倍数的同心圆盘上，可以把各根编号为全纯函数 $h_j$，各根差模在中心值的 $1/2$ 到 $2$ 倍之间。根本身也可要求这个比较，恒零根按零理解。若常数项不恒零，把零加入根表，判别式增加的非恒定因子只用常数项即可控制。若有恒零根，直接取与它的差。只有一个恒零根时不需比较。这里的维数由三变四，仍只沿穿过中心的复直线使用一元估计。圆盘内 $H$ 至少一个 $U$ 系数模大于 $e^{-2m^{\lambda_0}}$。

对合格行的这面旗写
$$
 \begin{aligned}
     q(t)&=D_i(x_p+t)-D_i(x_p)+A_p(s_i),\\
     Z(t)&=(x_p+t,\ y_p+s_i t,\ s_i,\ q(t)),\qquad
                 R=e^{-m^{\lambda_2}} .
 \end{aligned}
$$
各系数模至多 $\exp(m^{o(1)})$，所以 $|t|\le R$ 时，$Z(t)$ 留在上面圆盘的内半盘。由 (1) 和实际误差，
$$
              |H(Z(t),q'(t))|\le e^{-m^\beta/2}.
$$
用 [1896 第 2 节](1896_iterated_interpolation_from_small_polynomial_values_with_multiple_roots_and_degree_drops.md) 的根分解估计，允许输入模为 $\exp(m^{o(1)})$。在每个 $t$ 都有根到 $q'(t)$ 不超过
$$
                     \eta=\exp(-m^\beta/(4k)).
$$
确实，先得相对距离 $|q'-h_j|/(1+|h_j|)$ 的上界，分母可用 $1+|q'|+|q'-h_j|$ 代换。

取在零点命中的一个根 $h$。沿到任意 $t$ 的半径，各根命中的闭集覆盖整段。取从初始根到末端命中根的一条不重复的相交链。相邻两根在某处相距至多 $2\eta$，故在末端至多 $8\eta$。于是
$$
          |q'(t)-h(Z(t))|\le 9k\eta\qquad (|t|\le R).                 \tag{2}
$$
且 $|h(z_f)|\le\exp(m^{o(1)})$，由根本身的比较，在上述四维圆盘内 $h$ 也有这个界。

<a id="s3"></a>

## 3　让一条真解走过很短的复线段

考虑初值问题
$$
       v'(t)=h(x_p+t,y_p+s_i t,s_i,v(t)),\qquad v(0)=A_p(s_i).
$$
令 $r_0$ 为上面缩小后四维圆盘的半径，取 $|t|\le R$、$|v-A_p(s_i)|\le r_0/2$。由 Cauchy 不等式，关于 $v$ 的 Lipschitz 常数至多 $\exp(2m^{\lambda_1})$。把积分算子
$$
    \mathcal T v(t)=v(0)+\int_0^t h(x_p+a,y_p+s_i a,s_i,v(a))\,da
$$
作用于有此固定初值、在闭盘上连续而内部全纯、且不离开所给值域的函数。它映入自身，压缩比至多 $R\exp(2m^{\lambda_1})<1/2$，因 $R$ 乘被积函数上界也小于所给半径。故存在唯一不动点。由 (2)，$q$ 对该算子的误差至多 $9kR\eta$，所以
$$
     \max_{|t|\le R}|v(t)-q(t)|\le 18kR\eta .
$$
取 $v$ 在零点的 $d$ 阶 Taylor 多项式，截取系数的实部，把 $t$ 换成 $X-x_p$。与 $q$ 比较，用 Cauchy 估计并平移，误差至多 $18kR\eta\,R^{-d}\exp(m^{o(1)})$。因 $d,k=m^{o(1)}$ 且 $\lambda_2<\nu<\beta$，再加上常数项的初始修正，仍小于 $e^{-m^\nu}$。

<a id="s4"></a>

## 4　一份根值即可写出全部候选系数

在 $(z,U)$ 上置
$$
       B=\partial_X+S\partial_Y+U\partial_W,\quad
       A=H_U,\quad C=BH,\qquad
       \mathcal D=B-(C/A)\partial_U .
$$
当 $U=h(z)$ 时，$\mathcal D$ 正是第 3 节沿初值问题的微分。对于每个满足 $H(z_f,u)=0$、$H_U(z_f,u)\ne0$ 的根，列出
$$
       A_p(s_i)+
           \operatorname{Re}\sum_{j=1}^{d}
                 \frac{(X-x_p)^j}{j!}(\mathcal D^{j-1}U)(z_f,u).        \tag{3}
$$
取 $u=h(z_f)$ 就是刚才的候选。$d=0$ 时空和按零算。

若当前式为 $F/A^b$，下一式分母可用 $A^{b+2}$，分子为
$$
              A^2 BF-ACF_U-bFA\,BA+bFC A_U .                            \tag{4}
$$
从 $F=U,b=0$ 起，每步分子次数至多增加 $2\deg H+2$，公分母的次数也是亚幂。复根只需两个实变量，在 (3) 取值后通分并分开实虚部即可。若某参数处 $H$ 恒零或有重根，要求所取根 $A\ne0$ 已使候选数不超过 $k$。所以量词数与 $d$ 无关。$\square$
