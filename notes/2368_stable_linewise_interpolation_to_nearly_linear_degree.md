# 2368　逐行给多项式，次数可以一直长到比行长低任意固定幂

2026-12-31 UTC · 手册第 47.6 节第 2 问 · [1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md) · [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md) · [2351](2351_eight_directions_are_sharp_for_two_horizontal_derivations.md) · [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md) · [有限核验](../experiments/handbook_20261223/growing_degree_partition_roots_and_triangular_dimensions.py)

<a id="main"></a>

<a id="s1"></a>

## 1　这回让次数也随表增长

从弦理论里取的提示是把点与线同时当坐标。Geyer、Lipstein 与 Mason 的 [四维 ambitwistor 弦](https://arxiv.org/abs/1404.6219) 用到射影二次曲面 $Z\cdot W=0$。令奇坐标和一对普通坐标为零，取实截面 $Z=(x,y,1),W=(s,-1,b)$，就有 $y=sx+b$。这里想沿用的是它的两种纤维。关于 $SL_3$ 旗流形上和两种纤维有关的微分算子，也可参见 [Yuncken 的 BGG 复形](https://arxiv.org/abs/0802.2094)。下文的估计独立给出。

固定行改变点，固定点改变行，在 $(x,s,b)$ 中分别是 $\partial_x$ 和 $\partial_s-x\partial_b$。交换子给出 $-\partial_b$。两种方向上的多项式若各为固定的 $d,e$ 次，连续情形与稀疏有限表的答案已分别在 [1831](1831_conditional_sharp_inequalities_and_polynomial_readings_on_flags.md#section) 与 [1832](1832_stable_interpolation_for_fixed_bidegrees_on_near_incidence_tables.md#main)，维数为
$$
                           (d+1)(e+1)(d+e+2)/2 .
$$
[2351](2351_eight_directions_are_sharp_for_two_horizontal_derivations.md#s1) 另有 $d=e=1$ 的交换子证明。这里沿一侧取零次，另一侧让 $d$ 增长。取极限后再数固定阶的导数已不够。可先找一个关于点和读数的方程，在一个点附近取同一支，把那一支的 $d$ 阶 Taylor 多项式送到每条邻行。关键是不同根可以靠得任意近。

<a id="s2"></a>

## 2　有限表上的估计

以下均用实数。$C\ge 1$ 固定，$m\to\infty$，$K=m^{o(1)}$，$K\ge\ln(2m)$。简单二分图 $G$ 的点、行、旗集为 $P,I,E$。要求

* 两侧标号数都在 $[m^3/K,Km^3]$，旗数在 $[m^4/K,Km^4]$，度数在 $[m/K,Km]$。
* 任取 $u$ 个点、$v$ 条行，旗数至多 $K((uv)^{2/3}+u+v)$。另要求任意两侧比例为 $a,b$ 的矩形中，旗的比例至多 $(ab)^{11/20}$。
* 坐标 $(x_p,y_p),(s_i,b_i)$ 的模至多 $m^C$。同行横距和同点斜率差至少 $m^{-C}$，旗上 $|y_p-s_i x_p-b_i|\le\tau$。

**定理。** 取任意整数 $1\le d\le m/K^{500}$，设
$$
                        \tau\le\exp(-d K^{500}).
$$
任意给一列点值 $w$，记
$$
 M=\max_p |w_p|,\qquad
 \epsilon=\max_i\min_{\deg q\le d}\max_{p\sim i}|w_p-q(x_p)| .
$$
存在一个总次数至多 $d$ 的实多项式 $F(X,Y)$，使
$$
 \boxed{\quad
 \|F\|_{\rm coeff}\le \exp(O_C(d\ln m))\,M,\qquad
 \max_p|w_p-F(x_p,y_p)|\le \exp(d K^{500})(\epsilon+\tau M).
 \quad}                                                            \tag{1}
$$
系数范数取最大模。指数 500 只为统一几篇中的余量。若选择了具体的行多项式 $q_i$ 达到误差 $\epsilon$，则 $q_i(X)$ 与 $F(X,s_iX+b_i)$ 的系数差也受 (1) 右端控制，允许再乘 $\exp(O_C(d\ln m))$。

令 $U_d$ 为所有这些二元多项式在点集上的求值空间。则
$$
                        \dim U_d=\binom{d+2}2.                     \tag{2}
$$
精确关联时，逐行次数至多 $d$ 的点列正好是 $U_d$。近似关联时，$U_d$ 上每列都有 $\epsilon\le \exp(O_C(d\ln m))\tau M$。尤其 $\ln(1/\tau)\ge m^{1-o(1)}$ 时，每个固定 $\delta>0$ 都可同时取遍 $1\le d\le m^{1-\delta}$。

图由 [2366](2366_one_small_vertical_direction_after_fixing_the_abscissae.md#s1) 的选择得到时，这个次数范围适用于同一张图。所需 $K$ 只看图的几项数值，不因换一列或改变次数而重选。全表的精确解断言要求 $\tau=0$，一般平面弱网临界假设给出的是近似关联。

<a id="s3"></a>

## 3　从一个有余量的结论推出线性误差

下面依次证明以下几件事。

1. [2369](2369_complex_polydiscs_from_separated_stars.md#s1) 说明从一点的各条行能控制二元多项式系数，且给一个平面多项式，大多数点周围都有多项式半径的复邻域让它无零点。
2. [2370](2370_weighted_partitioning_for_growing_line_degrees.md#s1) 给读数变量计权。只要点值与每条行的多项式都足够相近，就有一个次数对 $X,Y$ 至多 $dK^{31}$、对读数至多 $K^{31}$ 的方程，在大部分行上有很小的误差。
3. [2371](2371_relative_motion_of_algebraic_roots_without_a_separation_assumption.md#s1) 控制代数根之间的距离比例。[2372](2372_a_common_taylor_polynomial_on_all_good_directions.md#s1) 在同一点上同时处理许多方向。[2373](2373_merging_neighboring_centers_and_extending_to_all_labels.md#s1) 给出如下结论，记 $L=dK^{400}$，
$$
       M\le1,\quad \epsilon,\tau\le e^{-L}
                  \quad\Longrightarrow\quad
       \operatorname{dist}_\infty(w,U_d)<1/2.                       \tag{3}
$$

由 [2369](2369_complex_polydiscs_from_separated_stars.md#s1)，求值映射单射且逆的范数至多 $A=\exp(O_C(d\ln m))$。给 $w$ 取最佳一致逼近 $F$，距离记作 $r$。因为 $r\le M$，有 $\|F\|_{\rm coeff}\le 2AM$。用单项式逐项比较 $F(x_p,y_p)$ 和 $F(x_p,s_ix_p+b_i)$，两值相差至多 $A^2\tau M$，其中 $A$ 已取充分大。若 $r>e^L(\epsilon+A^2\tau M)$，则
$$
                             \frac{w-F|_P}{r}
$$
满足 (3) 的假设，却到同一个 $U_d$ 距离一。故 (1) 成立。用同行任意 $d+1$ 个点的一元插值即得行系数估计。(2) 来自单射，$U_d$ 上的误差由同一个逐项比较得到。

这里最后一次重新归一很有用。经过多项式求根，(3) 的证明中精度曾经开过多次方，最终的 (1) 对原误差仍是一次的。
