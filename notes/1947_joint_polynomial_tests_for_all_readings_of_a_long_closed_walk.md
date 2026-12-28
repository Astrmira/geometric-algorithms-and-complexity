# 1947　同一条长闭路的全部多项式读数，联合检验也有幂次节省

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [独立权](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) · [标量](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) · [独立求和](1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#main) · [有限核验](../experiments/handbook_20261223/charts_projection_and_joint_walk_readings.py) · [English proof](#english)

<a id="main"></a>

## 1　联合检验与长度

假设一般平面弱网主幂为 $3/2$。在 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main) 的固定早段上取固定 $d\ge2$，令 $r=r_d$ 为 [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#basis) 的多项式商空间维数。对游走 $P$，将基 $\mathcal B_d$ 中每个单项式的交错和合成向量
$$
                   V(P)=(S_f(P): f\in\mathcal B_d)\in\mathbb R^r .
$$

**定理。** 固定 $l\ge7r$。任给起止标号 $v,w$，可以给这对端点独立准备一张公共表，每组至多 $b_0$ 个实数，$b_0$ 固定。存在 $C,\sigma>0$，使对充分大的 $m$，组数至多 $m^\sigma$，$D\ge2,\ H\ge1$ 且
$$
                  B=D^C(H+\log(2m))\le L
$$
时，长 $l$ 的 $v$ 到 $w$ 游走中能做到下式的至多有 $m^{l-3-\sigma}$ 条。
$$
                     P_0\ne0,\qquad
         |P_0(V(P))|\le e^{-B}\|P_0\|_\infty .                     \tag{1}
$$
每条游走另选组和整式，总次数至多 $D$，系数绝对值和至多 $e^H$，代入参数后为 $P_0$。多项式可同时涉及全部 $r$ 个分量。范数取代入后的最大系数模。

例如对 $d=3$，联合读取
$$
             xb,\quad x^2b,\quad xsb,\quad xb^2,\quad xs^2
$$
的交错和。从 $35$ 步起可用 (1)，对闭路取偶数 $l\ge36$。这比对五个方向各作一次标量检验多排除了它们之间的非线性关系。闭路的第一项可换为多边形的两倍精确有向面积。结论没有断言联合检验的最短长度是 $7r$。

<a id="parts"></a>

## 2　先固定各段的交界标号

**证明。** 若结论失败，取 $C\to\infty,\sigma\downarrow0$ 的反例子列，成功条数至少 $m^{l-3-o(1)}$。可固定一组参数，损失至多 $m^{o(1)}$ 倍。把 $l$ 写成固定的 $l_1+\cdots+l_r$，每项至少七。中间的 $r-1$ 个交界标号至多有 $m^{3(r-1)+o(1)}$ 种选择。固定一组使成功数至少
$$
                        m^{\sum_j(l_j-3)-o(1)} .
$$
由 [1942 式 (3)](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) 的逐对上界，第 $j$ 段全部候选数至多 $m^{l_j-3+o(1)}$，因而也至少 $m^{l_j-3-o(1)}$。各段可以任意独立接合。每段从全部候选中独立均匀抽取时，(1) 的事件概率至少 $m^{-o(1)}$。

各段的向量满足 [1946](1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#main) 的全部标量假设。确实，任意单位方向对应基的一个线性组合，最大系数模在 $[1/\sqrt r,1]$ 内，除掉这个模即可用 [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#main)。缩放因子可以附在共同实参数中。任一合格门槛 $S$ 都超过 1942 对放宽后的固定预算要求的 $D_1^{C_1}(H_1+\log(2m))$，其中 $D_1\le D^{O(1)}, H_1\le D^{O(1)}(H+\log(2m))$。各段概率分母均有完整主幂，所以得到固定幂节省。

游走交界处不多计任何边，$V(P)$ 正好等于独立各段向量之和。按 1946，这与 (1) 的概率矛盾。闭路第一分量若用精确面积，改动 $O_l(\tau)$。在反例子列上原式按最大系数模归一化后导数至多 $\exp(D^{O(1)})$，把 $B$ 改为 $B/2$ 仍合格。$\square$

这给出对闭路的一组联合必要条件。推理只取分段后原乘积空间中的概率，不要求成功的游走本身独立。要改变一般主幂，还须证明这样的条件无法实现，或给出满足深度约束的新构造。

---

<a id="english"></a>

# Joint tests for all polynomial readings of one long closed walk

Assume exponent $3/2$ for general planar weak nets. In the fixed early graph of [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english) take fixed $d\ge2$ and let $r=r_d$ be the polynomial quotient dimension of [1939](1939_two_contact_derivatives_and_polynomial_sums_on_closed_walks.md#english). For a walk $P$ collect the alternating sums of all basis monomials,
$$
                      V(P)=(S_f(P): f\in\mathcal B_d)\in\mathbb R^r .
$$

**Theorem.** Fix $l\ge7r$. Given any endpoints $v,w$, provide a common table for this pair, each group having up to $b_0$ reals for fixed $b_0$. There are $C,\sigma>0$ such that for sufficiently large $m$, with at most $m^\sigma$ groups, $D\ge2,\ H\ge1$ and $B=D^C(H+\log(2m))\le L$, at most $m^{l-3-\sigma}$ walks of length $l$ from $v$ to $w$ admit
$$
                   P_0\ne0,\qquad
               |P_0(V(P))|\le e^{-B}\|P_0\|_\infty .               \tag{1}
$$
Choose a group and integer polynomial of degree at most $D$ and coefficient sum norm at most $e^H$ separately for each walk. After specialization this gives $P_0$, which may use all $r$ components at once. The norm is the maximum absolute specialized coefficient.

For $d=3$ this tests the alternating sums of
$$
                      xb,\quad x^2b,\quad xsb,\quad xb^2,\quad xs^2
$$
jointly from length $35$, or even length $l\ge36$ for closed walks. In particular nonlinear relations among the five readings are tested. On closed walks the first component can be replaced by twice the actual oriented polygon area. No optimality of $7r$ for joint tests is claimed.

**Proof.** Otherwise take counterexamples with $C\to\infty,\sigma\downarrow0$ and at least $m^{l-3-o(1)}$ successful walks. Fix one parameter group at a cost of at most $m^{o(1)}$. Write $l=l_1+\cdots+l_r$ with fixed summands at least seven. The $r-1$ intervening labels have at most $m^{3(r-1)+o(1)}$ choices. Fix them to keep at least
$$
                              m^{\sum_j(l_j-3)-o(1)}
$$
successes. By the endpoint bound in [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#split) the number of possibilities for segment $j$ is at most $m^{l_j-3+o(1)}$, hence at least $m^{l_j-3-o(1)}$ as well. Concatenate arbitrary choices independently. Under independent uniform segment sampling, (1) has probability at least $m^{-o(1)}$.

The segment vectors satisfy all scalar hypotheses of [1946](1946_from_scalar_projections_to_joint_polynomial_tests_for_independent_sums.md#english). A unit direction gives a linear combination in the basis with maximum absolute coefficient in $[1/\sqrt r,1]$. Divide by that coefficient magnitude to apply [1942](1942_fixed_end_walks_and_signed_areas_of_closed_walks_from_eight_steps.md#english), supplying the scaling factor as a common real. Any admissible threshold $S$ exceeds the threshold $D_1^{C_1}(H_1+\log(2m))$ of 1942 for enlarged budgets $D_1\le D^{O(1)}, H_1\le D^{O(1)}(H+\log(2m))$. The full counting exponent for each segment converts the bound into a power saving in probability.

No edge is double-counted at a join, so $V(P)$ is exactly the sum of the independent segment vectors. Apply 1946 to contradict the probability of (1). Using the actual area on closed walks changes the first component by $O_l(\tau)$. Along the counterexamples the normalized derivative bound is $\exp(D^{O(1)})$, so we may relax to the still admissible $B/2$. $\square$

These are joint necessary conditions on closed walks. The product law is used before imposing success. Changing the general exponent still requires an incompatibility argument or a new construction satisfying the depth condition.
