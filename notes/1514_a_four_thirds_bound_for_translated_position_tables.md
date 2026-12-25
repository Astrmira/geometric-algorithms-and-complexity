# 1514　给定单列时的平移熵与四列计数

2026-12-25 UTC · 手册第 2 问 · [平移指数的精确公式](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [平面弱网下界](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english) · [English proof](#english)

<a id="main"></a>
本文先只给定一列，给出条件平移熵的上界。[随后按两列计数](1515_a_product_bound_for_the_three_halves_obstruction.md#main)可将表的指数下界从 $4/3$ 加强到 $3/2$。

## 1　两次恢复同一列

沿用 [四列表](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#main)。有 $S$ 条记录，每条有 $M$ 个不同的可用平移。假设只要求 $F=b+c+z-a$ 区分全部记录，且 $a-v$ 及
$$
                     b,\ c,\ z,\ b-v,\ c-v,\ z-v
$$
七项各至多有 $K$ 个值。原来的 $a$、另一个码和平方项都不需要。

**定理 1。** 有
$$
               \boxed{S^3 M^4\le K^{12}},\qquad
               M\le (K^4/S)^{3/4}.                                 \tag{1}
$$
因此 1510 的指数满足 $4/3\le\gamma<1.967249065$。

均匀抽记录，再条件均匀抽平移 $V$。令
$$
              D=a-V,\quad P=b-V,\quad Q=c-V,\quad Z=z-V.
$$
记 $k=\log_2 K$，$e=4k-H(F,D)=4k-\log_2(SM)$。这里 $F$ 确定记录，$D$ 再确定平移。关键是
$$
                    F+D=P+c+z=b+Q+z=b+c+Z.                          \tag{2}
$$
从 $P+c,z,D$ 能确定 $F,D$，故 $H(P+c)\ge2k-e$。由于 $P+c=b+Q$，以 $u=k-H(b)\ge0$ 计，
$$
     H(b\mid P,c)\le H(b\mid P+c)=H(b,Q)-H(P+c)\le e-u.
$$
用 $P+z=b+Z$ 得 $H(b\mid P,z)\le e-u$。由 (2) 还有
$$
 I(c;z\mid P)\le H(P)+H(c)+H(z)-H(P,c,z)\le e.
$$
条件互信息的链式法则给出
$$
 H(b\mid P)\le H(b\mid P,c)+H(b\mid P,z)+I(c;z\mid P)\le 3e-2u.
$$
确实，第一处右边减左边等于 $H(b\mid P,c,z)+I(c;z\mid P,b)$。最后
$$
      \log_2 M\le H(P\mid b)=H(b\mid P)+H(P)-H(b)\le3e-u .
$$
代入 $e$ 即得 (1)。

<a id="many"></a>
## 2　任意多个正号列

取任意交换群中的有限支撑随机变量 $A,B_1,\ldots,B_d,V$，$d\ge3$。记
$$
   D=A-V,\quad P_i=B_i-V,\quad F=\sum_i B_i-A,\quad
   e_i=H(P_i)+\sum_{j\ne i}H(B_j)-H(F\mid D).
$$
每个 $e_i$ 非负，因为 $P_i+\sum_{j\ne i}B_j=F+D$。没有单射或独立性条件。

**定理 2。** 对每个 $i$，
$$
                    (d-2)H(V\mid P_i)\le\sum_{j=1}^d e_j.          \tag{3}
$$
设 $K_i=\max\{H(B_i),H(P_i)\}$，则
$$
 H(F)+H(D\mid F)+\frac{d-2}{d}\max_i H(V\mid B_i)
             \le H(D)+\sum_i K_i .                                \tag{4}
$$

证明 (3) 时令 $Y=(B_j)_{j\ne i}$。对 $j\ne i$，由 $P_i+B_j=B_i+P_j$ 及其余 $d-2$ 列补足 $F+D$，
$$
                 H(B_i\mid P_i,B_j)\le e_j.
$$
另外 $\sum_{j\ne i}H(B_j\mid P_i)-H(Y\mid P_i)\le e_i$。展开 $\sum_{j\ne i}I(B_i;B_j\mid P_i)$，利用给定 $B_i,P_i$ 时 $Y$ 的条件熵不大于各分量之和，得
$$
    (d-2)H(B_i\mid P_i)
       \le \sum_{j\ne i}H(B_i\mid P_i,B_j)+e_i .
$$
左边等于 (3) 左边。置 $e=\sum_j K_j-H(F\mid D)$。在 $\sum e_j$ 中 $H(B_i)$ 计 $d-1$ 次，故
$$
       \sum e_j\le de-(d-1)(K_i-H(B_i)).
$$
结合 $H(V\mid B_i)=H(V\mid P_i)+H(P_i)-H(B_i)$ 即得 (4)。

如果 $F$ 区分记录，每个正号列及其平移像还有 $D$ 各至多取 $K$ 个值，令记录 $s$ 的可选数为 $m_s\ge1$。以正比于 $m_s^{2-2/d}$ 的概率抽记录，再均匀抽平移，(4) 给出
$$
                      \sum_s m_s^{\,2-2/d}\le K^{d+1}.              \tag{5}
$$
这是因为 $H(D\mid F)=\mathbb E\log_2 m_s$，$H(V\mid B_i)$ 至少也是这个数，而记录熵加上 $(2-2/d)\mathbb E\log_2 m_s$ 恰是 (5) 左边的对数。

<a id="scope"></a>
## 3　回到平面

在 [整数时刻表](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#english) 和 [几何构造](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#english) 中，若 $K\lesssim W$、$q\lesssim h^4 S$、$\log R\gtrsim hW$，且每条记录有至少 $\log_2 q$ 个候选位置，则
$$
           q(\log q)^{4/3}\lesssim (\log R)^4,\qquad
           q=O\left(\frac{(\log R)^4}{(\log\log R)^{4/3}}\right).
$$
后一式分 $q\le\log R$ 与其余情形可得。(5) 还允许各记录的平移数不同。这只限制经由这些位置表得到的行长，未给出一般点集上凸集弱网的新上界。

<a id="english"></a>
# A four-thirds bound for translated position tables

**Abstract.** A four-column table has $S$ records, each with $M$ possible common translations. If a signed sum distinguishes the records, seven individual image sizes bounded by $K$ imply $S^3M^4\le K^{12}$. The proof recovers one column with small conditional entropy in two ways. We also obtain a moment bound with an arbitrary number of positive columns and unequal translation counts.

## 1. Two ways to recover one column

Assume that $F=b+c+z-a$ distinguishes the records and that each of the expressions
$$
                     a-v,\ b,\ c,\ z,\ b-v,\ c-v,\ z-v
$$
has at most $K$ values over all records and their allowed translations. We need no bound for $a$ and no second code or doubled expressions.

**Theorem 1.** If each record has $M$ distinct translations, then
$$
                    S^3 M^4\le K^{12}.                              \tag{1}
$$

Choose the record uniformly and then its translation $V$ conditionally uniformly. Write
$$
          D=a-V,\qquad P=b-V,\qquad Q=c-V,\qquad Z=z-V.
$$
Put $k=\log_2 K$, $e=4k-H(F,D)=4k-\log_2(SM)$. Indeed $F$ determines the record and $D$ then determines the translation. Use
$$
                    F+D=P+c+z=b+Q+z=b+c+Z.                          \tag{2}
$$
The variables $P+c,z,D$ determine $F,D$, so $H(P+c)\ge2k-e$. Since $P+c=b+Q$, with $u=k-H(b)\ge0$ we have
$$
     H(b\mid P,c)\le H(b\mid P+c)=H(b,Q)-H(P+c)\le e-u.
$$
The identity $P+z=b+Z$ gives $H(b\mid P,z)\le e-u$. Also (2) gives
$$
 I(c;z\mid P)\le H(P)+H(c)+H(z)-H(P,c,z)\le e.
$$
By the chain rule,
$$
 H(b\mid P)\le H(b\mid P,c)+H(b\mid P,z)+I(c;z\mid P)\le3e-2u.
$$
The difference at the first inequality is $H(b\mid P,c,z)+I(c;z\mid P,b)$. Finally
$$
    \log_2 M\le H(P\mid b)=H(b\mid P)+H(P)-H(b)\le3e-u .
$$
Substituting for $e$ proves (1). In particular the exponent of Note 1510 satisfies $4/3\le\gamma<1.967249065$.

## 2. Several positive columns

Take finitely supported random variables $A,B_1,\ldots,B_d,V$ in an abelian group, where $d\ge3$. Put
$$
   D=A-V,\quad P_i=B_i-V,\quad F=\sum_i B_i-A,\quad
   e_i=H(P_i)+\sum_{j\ne i}H(B_j)-H(F\mid D).
$$
Each $e_i$ is nonnegative since $P_i+\sum_{j\ne i}B_j=F+D$. No injectivity or independence is assumed.

**Theorem 2.** For each $i$,
$$
                    (d-2)H(V\mid P_i)\le\sum_j e_j.                 \tag{3}
$$
With $K_i=\max\{H(B_i),H(P_i)\}$ this gives
$$
 H(F)+H(D\mid F)+\frac{d-2}{d}\max_i H(V\mid B_i)
             \le H(D)+\sum_i K_i .                                \tag{4}
$$

Fix $i$ and let $Y=(B_j)_{j\ne i}$. For $j\ne i$, the identity $P_i+B_j=B_i+P_j$ and the remaining $d-2$ columns completing $F+D$ give
$$
    H(B_i\mid P_i,B_j)\le H(B_i,P_j)-H(P_i+B_j)\le e_j.
$$
Also $\sum_{j\ne i}H(B_j\mid P_i)-H(Y\mid P_i)\le e_i$. Expanding the sum of $I(B_i;B_j\mid P_i)$ over $j\ne i$, use subadditivity of the entropy of $Y$ conditional on $B_i,P_i$. This yields
$$
    (d-2)H(B_i\mid P_i)
          \le \sum_{j\ne i}H(B_i\mid P_i,B_j)+e_i .
$$
The left side equals the one in (3). Put $e=\sum_j K_j-H(F\mid D)$. In $\sum_j e_j$ the term $H(B_i)$ occurs $d-1$ times. Hence $\sum_j e_j\le de-(d-1)(K_i-H(B_i))$. Together with $H(V\mid B_i)=H(V\mid P_i)+H(P_i)-H(B_i)$ this gives (4).

If $F$ distinguishes the records and $D,B_i,P_i$ each take at most $K$ values, allow a separate number $m_s\ge1$ of translations at record $s$. Sample it with probability proportional to $m_s^{2-2/d}$ and then choose its translation uniformly. By (4),
$$
                      \sum_s m_s^{\,2-2/d}\le K^{d+1}.              \tag{5}
$$
Indeed $H(D\mid F)=\mathbb E\log_2 m_s$ and $H(V\mid B_i)$ is at least as large. The record entropy plus $(2-2/d)\mathbb E\log_2 m_s$ equals the logarithm of the sum in (5).

## 3. Consequence for the plane

In the integer clocks and geometric construction of Notes 1507 and 1508, suppose $K\lesssim W$, $q\lesssim h^4 S$, $\log R\gtrsim hW$, and every record admits at least $\log_2 q$ positions. Then
$$
           q(\log q)^{4/3}\lesssim(\log R)^4,\qquad
           q=O\left(\frac{(\log R)^4}{(\log\log R)^{4/3}}\right).
$$
For the latter bound separate $q\le\log R$. This restricts the row length achieved through these position tables. The general weak net upper bound for convex sets is unchanged. Note 1515 retains a second conditioning column and improves the counting exponent to $3/2$.
