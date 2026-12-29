# 2024　三维中一类递归的精确余项与只用可见投影选权的障碍

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [三维上界](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#main) · [逐线分档](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#main) · [四五维上界](2023_single_logarithm_upper_bounds_for_unrestricted_weak_nets_in_dimensions_four_and_five.md#main) · [有限核验](../experiments/handbook_20261223/codimension_two_single_log_and_dimension_twenty_six.py) · [English proof](#english)

<a id="main"></a>

## 1　一项费用模型的上下界

[1256](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#main) 的三维一般上界为 $R^2\exp(C\sqrt{\log(2R)})$。以下计算一类标量递归的代价。固定 $A>0,\ C_0>1,\ s_{\min}>C_0^2$。允许用实数分辨率 $s$，递归式为
$$
             F(R)=\inf_{s\ge s_{\min}}
                       \bigl(s^A R^2+s F(C_0 R/\sqrt s)\bigr)
                                                 \qquad(R>R_0).
$$
取固定 $R_0>1$，在 $0<R\le R_0$ 上令 $F$ 为一到某个固定常数之间的函数。每次比值至少缩小固定倍数，故递归有定义。将分辨率限为整数时结论也相同。

**命题。** 写 $c=\ln C_0$，则
$$
                 \boxed{\quad F(R)\asymp
                       R^2\sqrt{\ln R}\exp(2\sqrt{2Ac\ln R}) .\quad} \tag{1}
$$
特别地，$\ln(F(R)/R^2)/\sqrt{\ln R}\to2\sqrt{2Ac}$。这只对逐层全额支付所列两项的模型成立。几何证明中的递归上界本身不产生弱网下界。

**证明。** 令 $L=\ln(R/R_0)$，第 $i$ 步的对数缩减量为 $r_i=\frac12\ln s_i-c\ge r_0>0$，其中 $r_0=\frac12\ln s_{\min}-c$。每条深度 $n$ 的终止路径满足 $\sum_i r_i\ge L$。除以 $R^2$，所有非末端费用恰为
$$
                     e^{2Ac}\sum_{i=1}^n
                               \exp(2Ar_i+2c(i-1)).
$$
由算术几何平均不等式，至少为 $e^{2Ac-c} n\exp(2AL/n+cn)$。取 $T=\sqrt{2AL/c}$，有 $2AL/n+cn=2cT+c(n-T)^2/n$。若 $n\ge T/2$，前面的 $n$ 已经足够。若 $n<T/2$，附加指数至少为 $cT/2$，也给出 (1) 的下界。

取最大整数 $n$ 满足 $nr_0+c n(n-1)/(2A)\le L$。当 $L$ 充分大时 $n=T+O(1)$。取
$$
            r_i=\tau+(n-i)c/A,\qquad
            \tau=L/n-c(n-1)/(2A).
$$
由最大性，$r_0\le\tau<r_0+r_0/n+c/A$。总缩减恰为 $L$，所有非末端费用相等，总和为 $O(n e^{2cn})$。末端的归一化费用为 $e^{2cn} F(R_0)/R_0^2$。若只许整数，逐项向上取整 $s_i$，达到基例即停。每项局部费用增加至多固定倍数，且 $\sum_i 1/s_i=O(1)$，因为 $s_i$ 成等比数列。故累计额外对数缩减有界。停止时剩余比值至少为 $R_0$ 乘一个固定正数，末端归一化费用仍为 $O(e^{2cn})$。这就给出上界。$\square$

[1362](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#main) 中排除横坐标档与余下斜率数共用预算 $F_{\rm bin}$ 时，也有 $\ln F_{\rm bin}=\sqrt{(\ln2)\ln M}+O(\ln\ln M)$。两者的适用条件各自独立。逐个向 $R$ 份表支付 $R^{1+\xi}$ 的预算合计为 $R^{2+\xi}$，这个算术事实不排除跨表复用或别的分割。

<a id="weights"></a>

## 2　两个系统的可用权值区间不相交

给 $H\ge100$，按 $w_0,w_1,a,w_2,b,w_3$ 的次序取六个齐次列
$$
              v=(F_0,g,F_2,F_3)^\top=(1,P,PQ,PQT)^\top.
$$
三组相邻比均为 $H$ 的幂。指数列如下。
$$
\begin{array}{c|rrrrrr}
 & w_0&w_1&a&w_2&b&w_3\\\hline
  \log_H P&0&1&2&9&10&12\\
  \log_H Q&0&1&8&9&10&12\\
  \log_H T&0&1&2&3&4&5
\end{array}
$$
第二个系统只将 $a$ 的前两个指数互换。两个系统中每个比值在相邻位置间均增长至少 $H$ 倍。所有可见列 $(F_0,F_2,F_3)$ 逐项相同。令 $W=\{w_0,w_1,w_2,w_3\}$。

**命题。** 每个系统单独都有正数 $s$ 使 $X=a/F_0(a)+s b/F_2(b)\in\operatorname{cone}(W)$，但两系统没有共同的这样的 $s$。

**证明。** 对 $w_1,a,w_2,b,w_3$ 中任四列取四阶行列式。相邻逆序交换使排列项增大至少 $H$ 倍，故对角项压过其余 $23$ 项之和，所有子式同号。五列的余子式关系符号交替，恰给出所需的正组合。

记 $Q_*=Q(w_2)$，考虑
$$
      \ell_1=P(w_1)F_0-g+F_2/Q_*,\qquad
      \ell_2=g-F_2/Q_*+F_3/(Q_*T(w_3)).
$$
在 $w_0,w_1$ 上用 $P\le P(w_1),Q<Q_*$，在 $w_2$ 上用 $Q=Q_*$，在 $w_3$ 上用 $Q>Q_*,T=T(w_3)$，两式在参考锥的非零部分均为正。代入 $a,b$，
$$
 \begin{split}
    -\ell_1(a)&\ge (1-2/H)P(a),& \ell_1(b)/F_2(b)&\le (1+1/H)/Q_*,\\
      \ell_2(a)&\le P(a), &-\ell_2(b)/F_2(b)&\ge (1-2/H)/Q_* .
 \end{split}
$$
因此必须有 $P(a)Q_*/2\le s\le2P(a)Q_*$。两个中心相差 $H^6$ 倍，故没有公共解。$\square$

该例只排除**固定这两处标记、只看可见投影、给出唯一权值**的规则。它允许逐标号候选表、使用未投影数据或重新选择位置的其他办法。

---

<a id="english"></a>

# The exact overhead of a scalar recurrence and an obstruction to choosing weights from visible projections

## 1. A specified cost model

For $A>0$, $C_0>1$, $s_{\min}>C_0^2$, and $R_0>1$, consider the recurrence in Section 1 with base costs between one and a fixed constant on $(0,R_0]$. With $c=\ln C_0$ its value satisfies (1) for either real or integer resolutions. This concerns the stated cost model alone. An upper recurrence in a geometric proof does not imply a lower bound on weak nets.

Put $L=\ln(R/R_0)$ and $r_i=\frac12\ln s_i-c\ge r_0=\frac12\ln s_{\min}-c>0$. A terminating path of depth $n$ has $\sum r_i\ge L$. Dividing by $R^2$, the internal costs sum to $e^{2Ac}\sum_i\exp(2Ar_i+2c(i-1))$. By AM–GM this is at least $e^{2Ac-c}n\exp(2AL/n+cn)$. With $T=\sqrt{2AL/c}$ the exponent is $2cT+c(n-T)^2/n$. For $n\ge T/2$ the prefactor suffices. Otherwise the extra exponent is at least $cT/2$.

For the upper bound take the largest $n$ with $nr_0+cn(n-1)/(2A)\le L$. Then $n=T+O(1)$. Put $r_i=\tau+(n-i)c/A$, $\tau=L/n-c(n-1)/(2A)$. Maximality gives $r_0\le\tau<r_0+r_0/n+c/A$. The sum is $L$ and the internal costs are equal with sum $O(ne^{2cn})$. The normalized base cost is $e^{2cn}F(R_0)/R_0^2$. Rounding resolutions upward and stopping on first reaching the base case costs a bounded factor since $\sum_i 1/s_i=O(1)$. The terminal ratio remains bounded below by a positive constant. This proves (1).

The binary exclusion problem of [1362](1362_binary_branching_in_line_pencils_and_weak_nets_for_lacunary_planar_sets.md#english) also has a square-root logarithm in the exponent under its own shared-budget hypothesis. Paying $R^{1+\xi}$ separately on $R$ lists would cost $R^{2+\xi}$. This does not rule out sharing work across lists.

## 2. Two genuinely feasible but disjoint weight intervals

Use the six columns in the displayed table in Section 2, interchanging the two exponents at $a$ for the second system. All visible triples agree and adjacent ratios grow by factors at least $H$. Each system admits a positive $s$ with $X=a/F_0(a)+s b/F_2(b)$ in the reference cone. Indeed all ordered four-column minors of $w_1,a,w_2,b,w_3$ are positive by diagonal dominance of the determinant expansion, so the alternating cofactor relation gives such a combination.

Both displayed functionals $\ell_1,\ell_2$ are positive on the nonzero reference cone by direct substitution at the four reference columns. The bounds in Section 2 at $a,b$ then force $P(a)Q_*/2\le s\le2P(a)Q_*$. The centers differ by $H^6$. Thus no single weight determined by the visible coordinates works for these fixed marks in both systems. Finite lists, unprojected data and choosing different marks are outside this obstruction. $\square$
