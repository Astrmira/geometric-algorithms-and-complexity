# 1596　一种提升决定全部低代价行映射的弱网主幂

2026-12-25 UTC · 手册第 2 问 · [零位提升](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#main) · [等量关联数](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#main) · [共用编码](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#main) · [English proof](#english)

<a id="main"></a>
## 1　从行内到整表

在一张固定的关联表上，每个标号有一个固定的物理像。行内任选重子集后取其物理凸包。若单独一行在逆密度 $t$ 下能用 $O(t^a)$ 个点刺中，$a\ge1$，则整表刺穿数满足
$$
       \tau_R\le C_a\sum_{0\le j\le\lfloor\log_2 R\rfloor}
                      2^{aj}H(R/2^j).
$$
这里 $H$ 是同一张表和原权重的删点代价。把所有尺度的最优删除集取并，剩余各行按被删后的质量付费即可。这个上界不限制两行的交。

## 2　有界公共点的表

假设各对不同行至多共享常数个标号，且存在一个固定维数的实现，使各行恰为非负仿射函数的零位。即使允许每条行上的物理像另用一套有界复杂度的实代数规则，只要同一标号的像一致，且行内满足上述便宜代价，就得到下列双向结论。

对固定 $p>a$，等量关联数有 $O(N^{2-1/p})$ 上界，当且仅当上述实现的凸包弱网有 $O(R^p)$ 上界。此时其他一切满足单行估计的映射也有同一整表上界。任意固定对数幂按第 1595 篇的公式转换，也保留小 $o$ 和紧阶。精确假设见英文定理，特别要求拿来作比较的实现本身也满足单行估计。

<a id="english"></a>
# A comparison principle for weak nets on incidence tables

**Abstract.** A weighted deletion cost controls all realizations with inexpensive single-row nets. For tables with bounded pair intersections, a realization exposing the rows supplies a converse. Together these facts give a comparison with balanced incidence estimates that preserves logarithmic factors at every power strictly above the cost on one row.

## 1. Paying for a row at its remaining mass

Use the notation $\tau_R(p)$ and $H(R)$ of [Note 1594](1594_exposed_rows_after_projection_and_the_cost_of_removing_heavy_labels.md#english). To avoid a conflict with an exponent, write $y$ for the map to physical points. Suppose that on any one row with any probability weights supported on any nonempty subset of the row, all hulls at mass threshold $1/t$ are pierced by $C t^a$ points, for $a\ge1$ and $t\ge1$. It suffices that this hold for the normalized restrictions of the original weights.

**Lemma 1.** For every $R\ge1$,
$$
             \tau_R(y)
        \le (1+C2^a)\sum_{j=0}^{\lfloor\log_2 R\rfloor}
                                  2^{aj} H(R/2^j).                 \tag{1}
$$
No geometric relation between different rows is required besides using the same $y_x$ when a label occurs more than once.

**Proof.** Put $R_j=R/2^j$. Choose an optimal removal set $A_j$ in the definition of $H(R_j)$. Pay for all images of $A=\bigcup_j A_j$. Every unhit test uses only labels outside $A$. On a row with $2^j\le R w(E_i\setminus A)<2^{j+1}$, normalized remaining mass gives the single-row bound $C2^{(j+1)a}$. The number of such rows is at most $H(R_j)$, because each has residual mass at least $1/R_j$ even when only $A_j$ was removed. Sum over the disjoint classes, adding the initial cost at most $\sum_j H(R_j)$. $\square$

If $\phi$ is an injective exposure with row dimensions below $d$ and pair intersections of size at most $B$, choose a generic projection $P$ as in Note 1594. Then for **the same table and weights**,
$$
            \tau_R(y)\le C'\sum_{j=0}^{\lfloor\log_2 R\rfloor}
                                    2^{aj}\tau_{R/2^j}(P\phi).      \tag{2}
$$
In particular the comparison is independent of any entropy or counting bound for the class of possible maps $y$. The projection need not expose the rows after projection.

## 2. A single realization for comparison

Let $\mathcal G$ be a class closed under restrictions as in [Note 1595](1595_balanced_incidences_and_weighted_row_cost_determine_each_others_power_bounds.md#english). Assume each table has an injective exposure $\phi$ in which each nonempty row has affine dimension below $d$. Assume any two distinct rows of a table share at most $B$ labels. Choose one generic projection into $\mathbb R^d$ for each table. For each such table consider any collection of physical maps containing this projected exposure and satisfying the single-row estimate with common $C,a$. The ambient spaces for these maps need not agree.

Write $F_0(R)$ for the supremum of $\tau_R$ over the projected exposures and all probability weights, $F(R)$ for that over all allowed maps and weights, and $I(N)$ for the balanced incidence number.

**Theorem 2.** For $p>a$ and $\beta\in\mathbb R$, the following bounds are equivalent:
$$
 \begin{aligned}
    I(N)&=O(N^{2-1/p}\log^\beta(2N)),\\
    F_0(R)&=O(R^p\log^{p\beta}(2R)),\\
    F(R)&=O(R^p\log^{p\beta}(2R)).
 \end{aligned}                                                       \tag{3}
$$
They remain equivalent with all three symbols replaced by $\Theta$ or by $o$.

**Proof.** Let $H_*$ be the maximum cost in the sense of the supremum in Note 1595. Note 1594 and (1) give
$$
    \frac{H_*(R)}{d\max(B,3)} \le F_0(R)\le F(R)
        \le (1+C2^a)\sum_{j=0}^{\lfloor\log_2 R\rfloor}
                                   2^{aj}H_*(R/2^j).               \tag{4}
$$
Put $V(R)=R^p\log^{p\beta}(2R)$. For the indicated indices,
$$
           \frac{2^{aj}V(R/2^j)}{V(R)}
                      \le 2^{-(p-a)j}(1+j)^{|p\beta|}.              \tag{5}
$$
Indeed $\log(2R)/\log(2R/2^j)\le1+j$. The right side is summable. Therefore an upper estimate $H_*=O(V)$ yields $F=O(V)$. The same holds for small order by first making the tail of (5) small and then treating finitely many initial terms. Monotonicity gives bounded costs on bounded parameters whenever the asymptotic upper estimate holds.

For a matching lower bound, if $H_*(R)\gg V(R)$ the first inequality suffices. Conversely suppose $F(R)\gg V(R)$ and the upper estimates hold. Choose a fixed cutoff so the terms beyond it on the right side of (4) are at most half the claimed lower bound. Every initial term uses $H_*(R/2^j)\le H_*(R)$, so $H_*(R)\gg V(R)$. Apply Note 1595, Theorem 2 in each case. $\square$

## 3. An often sufficient hypothesis for individual rows

Suppose the ambient dimension is fixed and on each row the physical points can be written, using at most $L$ pieces, as values of bounded-complexity semialgebraic maps of one real parameter. The pieces may overlap in the parameter domain, and the formulas may depend on the row. Each label need only be assigned to one piece. All bounds on complexity and $L$ are uniform. A single row admits $O(t\log^C(2t))$ points by [Note 1523](1523_weak_nets_for_shared_semialgebraic_encodings_have_sharp_parameter_exponent.md#english) with code dimension one. Indeed, one piece supplies at least $1/(Lt)$ of the total mass in any test. On that piece use threshold at most $Lt$ in reciprocal units after renormalization, skipping small pieces. Halfspace membership on a parameter is semialgebraic of bounded complexity by elimination. For any $p>1$ take $1<a<p$ in Theorem 2.

This application includes choices from finitely many algebraic branches, with branch varying by label. It does not permit unboundedly many independent images for a fixed label shared by different rows. Such a change would invalidate the initial payment for $A$ in (1).
