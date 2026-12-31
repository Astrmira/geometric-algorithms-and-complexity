# 2448　五元检验中三个底坐标的次数可以增长，仍不能从一个导数恢复整条短多项式

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [2426](2426_implicit_derivative_recovery_of_row_polynomials.md) · [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md) · [2447](2447_sampling_the_extrapolation_parameter_during_partition.md) · [有限核验](../experiments/handbook_20261223/long_flag_tubes_tangent_recovery_and_truncated_jets.py)

<a id="main"></a>

<a id="s1"></a>

## 1　同时提高三项的次数

用 [2447](2447_sampling_the_extrapolation_parameter_during_partition.md#s1) 的假设和精度。记
$$
                     v_{pi}=A'_p(s_i),\qquad u_{pi}=D'_i(x_p).
$$
设复多项式 $H(X,Y,S,W,V)$ 的系数最大模为一，前三项总次数至多 $m^{\alpha+o(1)}$，后两项总次数至多 $m^{o(1)}$。则存在固定 $\kappa>0$ 使
$$
       \boxed{\quad
       \#\{pi:|H(x_p,y_p,s_i,w_{pi},v_{pi})|\le e^{-m^\beta}\}
                                                  \le m^{4-\kappa}.\quad}    \tag{1}
$$
同样可把 $v_{pi}$ 换成 $u_{pi}$。这是 [2427](2427_one_tangent_adds_a_fifth_independent_coordinate.md#s1) 的次数推广。要保持关于 $X,Y,S$ 的次数，在一个位置恢复所有导数时只引入一个复根。

<a id="s2"></a>

## 2　哪些点可以用隐式方程

反设有 $m^{4-o(1)}$ 面命中旗。$H$ 不含 $V$ 时已违反 [2445 式 (1)](2445_gluing_flag_jets_with_high_base_degree.md#s1)。设关于 $V$ 的次数 $k\ge1$，只扰动常数项至多 $e^{-2m^\beta}$，再归一，使在前四元的函数域上无重根。取固定指数
$$
        \max(\alpha,\theta)<\lambda_0<\lambda_1<\lambda_2<\nu<\beta_0<\beta .
$$
在每点 $p$，代入
$$
                    H(x_p,y_p,S,A_p(S),A'_p(S)).
$$
次数至多 $m^{\alpha+o(1)}$。略去命中数不超过次数上界的点，至多失去 $m^{3+\alpha+o(1)}$ 面命中旗。余点上面一元式系数至多 $e^{-m^{\beta_0}}$，因为代入误差至多 $e^{-m^\rho}\exp(m^{\alpha+o(1)})$，斜率插值只再付 $\exp(m^{\alpha+o(1)})$ 倍。

记 $z=(X,Y,S,W)$，$z_f=(x_p,y_p,s_i,D_i(x_p))$。取 $H$ 的一个最大范数的 $V$ 系数、最高系数、判别式及不恒零时的常数项，分别按最大系数模归一。它们关于 $X,Y,S$ 的次数至多 $m^{\alpha+o(1)}$，关于 $W$ 的次数至多 $m^{o(1)}$，因为计算判别式的行列式大小至多 $2k$。由 [2445](2445_gluing_flag_jets_with_high_base_degree.md#s1)，除 $m^{3+\alpha+o(1)}$ 面旗外，这几份式子在 $z_f$ 处模均至少 $\tfrac12 e^{-m^{\lambda_0}}$。由 $w_{pi}$ 换到 $D_i(x_p)$ 所付的精度在这里可略。

由一阶导数界 $\exp(m^{\alpha+o(1)})$，在半径 $e^{-m^{\lambda_1}}$ 的复多重圆盘上，这些式子相对变化为 $o(1)$。用 [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s1) 的切片证明，略缩一个多项式倍数后，每两个根差的模以及每个根的模相对于中心均有 $1/2$ 至 $2$ 倍控制。可以把零添到根表，若本来有恒零根就不用添。至少一个 $V$ 系数模仍大于 $e^{-2m^{\lambda_0}}$。

<a id="s3"></a>

## 3　过一个很短的复圆盘，再取真正的 Taylor 系数

对留下的命中旗，置
$$
       q(t)=A_p(s_i+t)-A_p(s_i)+D_i(x_p),\qquad
       Z(t)=(x_p,y_p,s_i+t,q(t)),\qquad R=e^{-m^{\lambda_2}}.
$$
$|t|\le R$ 时 $Z(t)$ 在上节缩小后圆盘的内半盘，且
$$
                      |H(Z(t),q'(t))|\le e^{-m^{\beta_0}/2}.
$$
由 [2371 第 3、4 节](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s3) 可以沿这条曲线跟随同一个全纯根 $h$，使
$$
                |q'(t)-h(Z(t))|\le9k\exp(-m^{\beta_0}/(4k)).
$$
根在中心模至多 $\exp(m^{o(1)})$，故整个缩小后的圆盘上也如此。

用初值 $a(0)=D_i(x_p)$ 解
$$
                a'(t)=h(x_p,y_p,s_i+t,a(t)).
$$
按 [2426 第 3 节](2426_implicit_derivative_recovery_of_row_polynomials.md#s3)，在值域半径取上节缩小后半径的一半、参数半径取 $R$ 时，Cauchy 给值变量的 Lipschitz 常数至多 $\exp(2m^{\lambda_1})$。沿线段积分是压缩比小于 $1/2$ 的自映射，$q$ 与不动点的最大差至多 $18kR\exp(-m^{\beta_0}/(4k))$。因此把 $a$ 的 $e$ 阶 Taylor 多项式取实部并移回原斜率坐标，所得多项式与 $A_p$ 的系数差至多 $e^{-m^\nu}$。读 Taylor 系数的损失仅为 $R^{-e}\exp(m^{o(1)})$，与底坐标的次数无关。

<a id="s4"></a>

## 4　长变量仍只付一次

令
$$
        B=\partial_S+V\partial_W,\qquad A=H_V,\quad C=BH,\qquad
                         \mathcal D=B-(C/A)\partial_V .
$$
在行 $i$ 上输入 $X$，代入 $z=(X,s_iX+b_i,s_i,D_i(X))$ 会把 $y_p$ 改变极小量。**根分母没有数值下界**，故要说明这一处的稳定性。上节的方程以 $y_p$ 为常数。可以从第 2 节的中心开始就换成 $s_ix_p+b_i$，并在第 3 节的 $Z(t)$ 与初值问题里用此常数。对各个已归一的多项式，中心改动及一元代入后各处的值改动至多 $\tau\exp(m^{\alpha+o(1)})$。所以各项误差余量和收缩结论全部保留。以下用这次替换后得到的真解，不将近似根代进分母。

给任意 $T\in[0,1]$，在 $H(z,V)=0,\ A(z,V)\ne0$ 的每个复根，列出
$$
       D_i(X)+\operatorname{Re}
                   \sum_{j=1}^e\frac{(T-s_i)^j}{j!}
                                     (\mathcal D^{j-1}V)(z,V).     \tag{2}
$$
取跟随根在中心的值就得到上节的 Taylor 读数。由 [2426 式 (4)](2426_implicit_derivative_recovery_of_row_polynomials.md#s4)，每次递推时分母的 $A$ 指数增加二，分子关于 $X,Y,S$ 的总次数最多增加 $2\deg_{X,Y,S}H+2$，关于 $W,V$ 的总次数最多增加 $2\deg_{W,V}H+2$。累积 $e$ 次并通分，前者至多 $m^{\alpha+o(1)}$，后者至多 $m^{o(1)}$。在行上代入上述 $z$ 后，关于 $X$ 次数仍至多 $m^{\alpha+o(1)}$。复根只需两个实变量，公式其余次数和原子数都是亚幂。

由 [2446 第 1 节](2446_one_long_variable_in_elimination_and_sign_crossings.md#s1)，对 $X$ 的这个有限值表可用同样次数的一条平面曲线覆盖。对每一个 $T\in[0,1]$，(2) 都在留下的 $m^{4-o(1)}$ 面旗上读出 $A_p(T)$ 到误差 $(e+1)e^{-m^\nu}$。取 $\max(\theta,\alpha)$ 与 $\nu$ 之间的固定指数，用 [2447](2447_sampling_the_extrapolation_parameter_during_partition.md#s1)，例如取 $m$ 个等距位置，得到矛盾。

对偶变换取 $(X',Y',S')=(S,SX-Y,X)$，即把行画作 $(s,-b)$。此时 $Y'=S'X'-y_p$，新点端读数为 $D_i(S')$，导数换为 $u$。三变量换元及其逆至多将次数加倍，换回原式可知归一损失至多 $\exp(m^{\alpha+o(1)})$。旗误差仍有充分余量，用稍小的 $\beta$ 完成对偶结论。$\square$
