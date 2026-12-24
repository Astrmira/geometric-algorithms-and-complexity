# 1192　任意固定维数里能直接同时支付所有截面的顶点范围

2026-12-24 UTC · [三项费用](1191_a_dimension_dependent_tradeoff_for_simultaneous_expected_flat_visits_and_size.md#main) · [逐截面期望的充分条件](1188_pointwise_expected_section_visits_suffice_in_the_weighted_cutting_induction.md#main) · [English proof](#english)

<a id="main"></a>

## 1　新的局部范围

记 $a=\lfloor d/2\rfloor\ge3$，固定 $0<\lambda<1/(a-1)$。若 1157 的一只简单室满足
$$
                               v\le s^{1+\lambda},              \tag{1}
$$
则它已经有 1188 所需的同时界。具体地，若旧面数 $g\le C_d s^{(d+3)\beta}$，可先取只依赖 $d,\lambda$ 的 $\beta>0$ 充分小，再取 $s$ 充分大。存在 $\tau,\xi>0$ 和有限分布，逐份大小为 $O(v^{2-\tau})$，各所需 $k$ 维截面分别有开穿越期望 $O(s^{k-\xi})$。若 $v\le s^{1/2}$ 则只用线性大小。六维和七维的 (1) 具体覆盖任何固定的 $v\le s^{3/2-\epsilon}$。

<a id="proof"></a>

## 2　取参数

对 $v\le s^{1/2}$ 按旗标处理。其余取
$$
                      x=s^\zeta\max(1,v/s),\qquad 0<\zeta<1/4 .
$$
于是不超过 $v$。用 1191 式 (1)。先看任一直线，
$$
         v x^{-1+\eta}\le s^{1-\zeta+\eta(\lambda+\zeta)}.
$$
再看所有 $k\ge2$，去掉旧面多项式后的穿越期望至多
$$
                       C s^{1+\lambda+(a-2+\eta)(\lambda+\zeta)} .
$$
最后看逐份大小。若 $v\ge s$，写 $w=\log_s v$，则规模与 $v^2$ 之比至多
$$
                     C s^{-w+(a-1+\eta)(w-1+\zeta)}.
$$
此指数在 $1\le w\le1+\lambda$ 上的最大值为
$-1+(a-2)\lambda+(a-1)\zeta+\eta(\lambda+\zeta)$。
若 $v\le s$，比值至多 $C s^{-1/2+(a-1+\eta)\zeta}$。

由于 $1-(a-1)\lambda>0$，先选 $\zeta$ 足够小，再取 $\eta>0$ 使 $\eta(\lambda+\zeta)<\zeta/2$。第二行指数严格小于二，后两种规模比的指数均严格小于零。所有余量固定，再取 $\beta$ 足够小吸收 $C(2+g)^C$。由 $v\le s^{1+\lambda}$，固定的 $s$ 负幂余量可换成 $v$ 的负幂余量。$\square$

<a id="scope"></a>

## 3　只少一个高维截面时

若一只室不含所需二维截面，例如旧面两两不相交，则所有 $k\ge2$ 的所需截面均不存在。还可单独考察二维费用已由其他办法支付的情形，此时高维期望只需与 $s^3$ 相比。由同一计算，在只要求直线及 $k\ge3$ 的情况下，可取任意
$$
                  \lambda<\min\left(\frac1{a-2},\frac2{a-1}\right).
$$
对 $a=3$ 右端为一。这里仍同时要求总规模。在一般室中没有理由舍弃二维截面。另注意，若所需 $k$ 维截面存在且 $k\ge2$，在其中取过一个开点的二维平面即得到所需二维截面。

<a id="english"></a>

## English proof

In Note 1191 set $x=s^\zeta\max(1,v/s)$ above the small-cell threshold. Under $v\le s^{1+\lambda}$, with $\lambda<1/(a-1)$, the line exponent is at most $1-\zeta+\eta(\lambda+\zeta)$. The higher test exponent before old-facet factors is $1+\lambda+(a-2+\eta)(\lambda+\zeta)<2$ for small $\zeta$ and then small $\eta$. The ratio to $v^2$ saves a fixed power as shown above. Take the sampling exponent last. In dimensions six and seven this proves all local requirements below any fixed exponent strictly less than $3/2$.
