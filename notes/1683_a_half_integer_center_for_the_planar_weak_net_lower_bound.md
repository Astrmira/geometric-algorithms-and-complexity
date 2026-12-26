# 1683　将平移表的对称中心移到半整数

2026-12-26 UTC · 手册第 2 问 · [平移判据](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [有理核验](../experiments/handbook_20261223/offset_translation_entropy.py) · [时钟](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) · [投影](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

**结论。** 令 $\beta=1.9672328776,\ G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$。对充分大的 $R$，任意实刺点的平面一般凸集弱网问题有
$$
      f_2(R)=\Omega(RG),\qquad
      F_2(R,b_*)=\Omega(R\min\{b_*,G\})\quad(b_*\ge C\log R).          \tag{1}
$$
第二式的输入限在 $[-2^{b_*},2^{b_*}]^2$ 内的整点。两者都可用无三点共线的样本。相对 1508，改善因子为 $(\log_2\log_2 R)^{0.0000171224}$。

## 1　用于寻找证书的一步

取 $X_i=\lfloor(J+i)/3\rfloor$，$i=0,1,2$。取 $J,U$ 的有限整数盒上的联合分布，记 $H$ 为二进熵。设
$$
  E=\sum H(X_i),\quad Y=\sum H(X_i-U),\quad
  p=H(U),\quad h=H(U\mid J),\quad v_0=(2p+E-Y)/3 .
$$
在固定 $\beta$ 下，希望提高
$$
       H(J)+\beta h-(2-2\beta/3)p-(1-\beta/3)E-(\beta/3)Y .         \tag{2}
$$
用当前边缘 $p_U,g_i,p_i$ 分别表示 $U,X_i,X_i-U$ 的概率函数。写 $x_i=\lfloor(j+i)/3\rfloor$，计算
$$
  D_{ju}=p_U(u)^{2/\beta-2/3}
          \prod_i g_i(x_i)^{1/\beta-1/3}p_i(x_i-u)^{1/3}.
$$
将联合律改成正比于 $D_{ju}(\sum_w D_{jw})^{\beta-1}$，不会降低 (2)。确实，把各负熵换成当前边缘的期望对数，得到在当前律取等的下界。先对条件分布再对行分布用相对熵不等式，最大值分别对应条件概率正比于 $D_{ju}$ 和行概率正比于 $(\sum_w D_{jw})^\beta$。这也是 [双输出判据](1682_a_factorization_test_for_the_two_output_translation_exponent.md#main) 中单输出步骤的一个特例。此步仅用于找候选。平方项要另验，且没有全局最优保证。

## 2　一个有理联合律

取 $-7\le j\le8,\ -3\le u\le3$，频数满足 $n_{j,u}=n_{1-j,-u}$。下表给前八行，分母为 $99999999994$。
$$
\begin{array}{c|rrrrrrr}
j\backslash u&-3&-2&-1&0&1&2&3\\ \hline
-7&0&3&1&0&0&0&0\\
-6&39&1889&1173&5&0&0&0\\
-5&1550&208217&357342&7326&0&0&0\\
-4&12829&5053943&24604591&1802770&538&0&0\\
-3&23542&33144731&457737807&98351652&158565&0&0\\
-2&10737&67681118&2584503945&1535498735&11083381&169&0\\
-1&1427&48622664&5444889475&9176516497&236714316&24435&0\\
0&53&12309619&4926276558&23551799094&1781604912&994349&0
\end{array}
$$
以独立公平比特 $D_0$ 置 $Q=\sum H(2X_i+D_0-U)$。下表为各量乘 $10^{11}$ 后的严格外界。
$$
 \begin{array}{c|rr}
   &\text{下界}&\text{上界}\\ \hline
 H(J)&234134792161&234134792162\\
 p&123583107949&123583107950\\
 h&100295017886&100295017888\\
 E&306240710417&306240710418\\
 Y&367406866669&367406866671\\
 Q&616025879922&616025879924\\
 v_0&62000019882&62000019883\\
 h+v_0&162295037768&162295037770\\
 E-H(J)+2p&319272134155&319272134157
 \end{array}
$$
核验用 [1506 的正项级数](1506_a_five_column_integer_witness_below_the_second_power.md#main)。每格按原频数为比特的两个取值各计一次。对所有正整数取 $2^k x$ 的写法，$1\le x<2$，对 $y=(x-1)/(x+1)$ 用 $\ln x=2\sum_{j=0}^{15}y^{2j+1}/(2j+1)+r$，其中 $0\le r\le2y^{33}/(33(1-y^2))$。用 $x=2$ 的同一估计作分母，逐个对数向外舍入到 $10^{-12}$ 后做分数运算。

所以 $p,v_0>0,\ 3+Y-Q>0.5138$，且
$$
        \frac{E-H(J)+2p}{h+v_0}
                   <\frac{319272134157}{162295037768}<\beta .
$$
由 1505 得一张固定有限表满足 $SM^\beta>K^4$。1507 和 1508 对每个这样的小于二的正指数均适用，得 (1)。同一证书给出 [1510](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#main) 的 $\gamma<1.9672328776$。$\square$

<a id="english"></a>

# Moving the translation table's center to a half integer

With $\beta=1.9672328776$ and $G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$, the planar lower bounds (1) hold for arbitrary real piercing points, including the integer input version in the box $[-2^{b_*},2^{b_*}]^2$. Both constructions admit samples with no collinear triple.

Use $X_i=\lfloor(J+i)/3\rfloor$ for $0\le i\le2$ and the quantities defined above. To search a finite rectangle, replace each negative entropy in (2) by the expected log of its current marginal. This gives a lower bound tight at the current law. Maximizing first over the conditional distribution given $J$, then over $J$, gives conditional probabilities proportional to $D_{ju}$ and row probabilities proportional to $(\sum_w D_{jw})^\beta$ by relative entropy. Thus the update in Section 1 never decreases (2). It does not enforce the square constraint or certify global optimality.

The first array in Section 2 gives a certificate independent of the search. Reflect it by $n_{j,u}=n_{1-j,-u}$ and divide by $99999999994$. For $Q=\sum_i H(2X_i+D_0-U)$ use both values of an independent fair bit with the original counts. The second array encloses each quantity multiplied by $10^{11}$. Use the 16-term positive series and remainder displayed there for the logarithm of the mantissa and of two, round individual binary logarithms outwards to multiples of $10^{-12}$ and use rational arithmetic thereafter. This gives $p,v_0>0$ and $3+Y-Q>0.5138$. The ratio in [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) is strictly below $319272134157/162295037768<\beta$. The resulting fixed table satisfies $SM^\beta>K^4$, proving $\gamma<\beta$. Applying [1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) and [1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) proves (1).
