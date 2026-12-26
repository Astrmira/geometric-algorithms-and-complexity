# 1698　同一高度有多种拆法时的平面弱网下界

2026-12-26 UTC · 手册第 2 问 · [抽取定理](1697_thinning_three_position_columns_while_matching_both_height_codes.md#main) · [整数联合律与核验](../experiments/handbook_20261223/multiple_translation_decompositions.py) · [此前的单拆法](1683_a_half_integer_center_for_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

**定理。** 令 $\beta=1.951577752,\ G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$。对于充分大的 $R$，平面一般凸集的弱 $1/R$ 网满足
$$
         f_2(R)=\Omega(RG),\qquad
         F_2(R,b_*)=\Omega(R\min\{b_*,G\})\quad (b_*\ge C\log R).
$$
后式的输入在整点盒 $[-2^{b_*},2^{b_*}]^2$ 内。两式均允许任意实刺点，样本均可无三点共线。相对 1683，下界的无位数限制增益为 $(\log_2\log_2 R)^{0.0156551256}$。

## 1　候选如何产生

取 1697 的 $A=0$，写 $x=(x_1,x_2,x_3)$，$j_x=\sum x_i$。给定目标指数 $\beta$，令 $l=\beta/3,\ r=1-l$。把 (1) 所需的正余量写为
$$
           l H(F)+r H(X)+\beta H(U\mid X)-2rH(U)-rE-lY .
$$
与 1683 的差别是从 $H(F)$ 中分出权重 $r$ 给 $H(X)$，从而允许总和相同的多个三元组同时保留。把负熵换成当前边缘的期望对数。若 $p,g_i,y_i$ 分别是 $U,X_i,X_i-U$ 的当前概率函数，记
$$
 B_{xu}=p(u)^{2r/\beta}\prod_i g_i(x_i)^{r/\beta} y_i(x_i-u)^{l/\beta},
 \qquad D_x=\left(\sum_u B_{xu}\right)^{\beta/r},\qquad
 L_j=\sum_{j_x=j}D_x .
$$
在固定盒中更新 $U\mid X=x$ 正比于 $B_{xu}$，$X\mid F=j$ 正比于 $D_x$，$F$ 正比于 $L_j^r$。这是依次最大化三个条件层次，熵系数为 $\beta,r,1$，相对熵不等式保证余量不降。搜索时另验 $v,Q$。无需假设迭代达到最优。

## 2　可逐格复算的证明

使用[证书的固定整数表](../experiments/handbook_20261223/multiple_translation_decompositions.py) `DATA`。每行 $(x_1,x_2,x_3,u_0,n_0,\ldots,n_k)$ 表示 $(x,u_0+i)$ 的频数 $n_i$，未列格取零。分母为 $99999999985$，非零格 695 个，三元组 144 个，和有 20 种。各量按 1697 定义，以下均乘 $10^{10}$ 后向外取整。
$$
\begin{array}{c|rr}
 &\text{下界}&\text{上界}\\ \hline
 j&25514770064&25514770065\\
 p&14525504196&14525504197\\
 H(X)&30442428241&30442428242\\
 h&12168540873&12168540874\\
 E&36741147655&36741147656\\
 Y&43029890738&43029890739\\
 Q&66965031184&66965031185\\
 d&4927658176&4927658177\\
 v&5944869044&5944869045\\
 E-H(X)+2p&35349727807&35349727808\\
 h+v&18113409917&18113409918\\
 (E-H(X)+2p)/(h+v)&19515777519&19515777520
\end{array}
$$
对最后一行直接使用未作表内取整的有理端点，上端严格小于 $\beta$。具体地，每格为两个比特各加一次频数，按相应读数汇总。对总频数和各非零桶频数，分出二的幂后只需算 $1\le x\le 2$ 的对数。置 $y=(x-1)/(x+1)$，用
$$
 0\le\ln x-2\sum_{k=0}^{15}\frac{y^{2k+1}}{2k+1}
         \le \frac{2y^{33}}{33(1-y^2)}
$$
连同 $x=2$ 处的端点求二进对数，向外取至 $10^{-12}$，其余全为分数运算。可见 $p,v,h>0,\ 3+Y-Q>0.6064$。由 1697 得 $SM^\beta>K^4$。由[整数时钟](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main)与[几何投影及整点实现](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main)即得两式。特别地，[有限表指数](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy)现在满足
$$
                         13/8\le\gamma<1.951577752
$$
其中左端见[两次条件平移](1516_two_conditional_translations_give_a_thirteen_eighths_moment_bound.md#main)。$\square$

<a id="english"></a>

# Multiple decompositions of one sum in the planar weak net lower bound

Put $\beta=1.951577752$ and $G=(\log_2 R)^4/(\log_2\log_2 R)^\beta$. The worst planar weak $1/R$ net size for all convex sets is $\Omega(RG)$. On integer samples in $[-2^{b_*},2^{b_*}]^2$ it is $\Omega(R\min(b_*,G))$ for $b_*\ge C\log R$. Both use unrestricted real piercing points and allow samples with no three collinear points.

**Proof.** Use [1697](1697_thinning_three_position_columns_while_matching_both_height_codes.md#main) with $A=0$. The candidate search maximizes the slack displayed in Section 1, where $l=\beta/3$ and $r=1-l$. Replacing each negative entropy by the expected log of its current marginal gives a tight lower bound. Maximizing successively over $U\mid X$, $X\mid F$ and $F$ gives probabilities proportional to $B_{xu},D_x,L_j^r$ respectively, by the relative entropy inequality. The middle optimization allows more than one decomposition of the same sum.

Only the rational law in [the certificate](../experiments/handbook_20261223/multiple_translation_decompositions.py) is needed. A row $(x_1,x_2,x_3,u_0,n_0,\ldots,n_k)$ gives the counts $n_i$ at $(x,u_0+i)$, with missing entries zero. Its denominator is $99999999985$. There are 695 positive cells on 144 triples and 20 sums. Count each cell once per value of the extra bit. For each positive count factor off a power of two and apply the two-sided series bound in Section 2, including at two, rounding binary logarithms outwards to $10^{-12}$. Rational interval arithmetic gives the table there in units of $10^{-10}$. The last row uses the rational bounds before display rounding. They give a strict upper bound below $\beta$ on the quotient, $p,v,h>0$, and $3+Y-Q>0.6064$. Hence $SM^\beta>K^4$ by 1697. Apply [1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) and [1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) to this fixed finite table. $\square$
