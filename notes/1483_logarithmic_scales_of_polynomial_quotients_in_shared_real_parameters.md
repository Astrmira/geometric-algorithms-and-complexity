# 1483　共同实参数的多项式商，对数增长量只有少数几段尺度

2026-12-25 UTC · 手册第 2 问 · [整系数线性读数](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md) · [单侧系数选择](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md) · [English proof](#english)

<a id="main"></a>
## 1　从数值移到对数增长量

固定 $q,D,H\ge1$，前两项为整数，$z\in\mathbb R^q$ 任意。用 $\mathcal L$ 表示所有
$$
                  \log_2|P(z)/Q(z)|
$$
组成的集合。$P,Q$ 是总次数至多 $D$ 的整系数多项式，系数绝对值之和各至多 $2^H$，两者取值均非零。允许所列商用不同的多项式。对 $z$ 的位数、代数性和与零点的距离没有条件。

**定理 1。** 设
$$
 B=8(6D)^q,\qquad E=4(q+1)B(H+1).
$$
$\mathcal L$ 的正部落入 $[0,E]$ 和至多 $q$ 个 $[a,2Ba]$ 的并。各 $a>E$ 可依赖 $z$。更强地，能预选至多 $q$ 个 $v_i\in\mathcal L$，使每个 $v\in\mathcal L$ 都满足
$$
       |m v-\textstyle\sum_i m_i v_i|<E,\qquad
       1\le m<B,\quad |m_i|<B,\quad m,m_i\in\mathbb Z .            \tag{1}
$$

这里控制的是**对数的倍率**。即使 $q=1$，$1,z,\ldots,z^D$ 也可以分属 $D+1$ 段任意预定倍率的原值区间。五维所需的正是对数增长量之间的比较。

## 2　乘积给出的维数限制

取 $t$ 个读数 $v_i$，对每个 $0\le e_i<B$ 考虑 $\sum_i e_i v_i$。若这些 $B^t$ 个数间距至少为 $u>0$，则
$$
 B^t\le {q+t(B-1)D\choose q}
               \left(1+\frac{\log_2 3+t(B-1)H}{u}\right).          \tag{2}
$$
事实上清去同一分母 $\prod_i Q_i(z)^{B-1}$，对应的分子是
$\prod_i P_i^{e_i}Q_i^{B-1-e_i}$ 在 $z$ 处的读数。每个系数向量的欧氏范数至多 $2^{t(B-1)H}$，总次数至多 $t(B-1)D$。把单项式视为同一个实向量的坐标，应用 [1435 引理 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english)。其覆盖区间数至多为上式的二项式数，总长度至多为这个数乘 $\log_2 3+t(B-1)H$。区间内间距至少 $u$ 的点数至多为一加区间长度除以 $u$。共同分母仅平移对数。

令 $t=q+1,u=E$。二项式数至多 $(6BD)^q$，括号小于二，与 $B^{q+1}$ 矛盾。若贪心从 $E$ 以上取最小未盖数 $a$，每次盖掉 $[a,2Ba]$，则相邻所取数相差超过 $2B$ 倍。任意两组数字的差由最高不同位控制，低位贡献小于该位读数的一半。最低位本身超过 $E$，更高位的一半也超过 $E$。故至多取 $q$ 个。另取一组包含极大的、数字和两两相距至少 $E$ 的读数。它同样至多有 $q$ 个元素。加入任一新读数时若发生间距不足，两个数字向量在新位必不同，移项即得 (1)。已取读数直接表示。证毕。

<a id="count"></a>
## 3　全体倍增尺度及常数首项

记 $T$ 为 $\mathcal L\cap[1,\infty)$ 内最长倍增序列的长度，$J=q\log_2(2D)+\log_2(2H)$。对所有 $z$ 统一有
$$
 T\le q\log_2 D+\log_2 H+
       O\!\left(q\log_2(2+J/q)+\log_2(2+J)\right).                \tag{3}
$$
这里对长度为 $T$ 的序列用二进制数字，子集和相距至少一。由 (2)（此时数字底数取二）和二项式估计，
$$
 T\le q\log_2(e(1+TD/q))+\log_2(1+\log_2 3+TH).
$$
先得 $T=O(J)$，再代回即得 (3)。在 $z_i=2^{w_i}$ 时，可先用整常数得到不超过 $H$ 的二次幂作为对数，再取 $w_1>2H$，$w_{i+1}>2Dw_i$。每种参数取次数为二次幂的单项式，得到至少 $\lfloor\log_2 H\rfloor+1+q(\lfloor\log_2 D\rfloor+1)$ 项。特别是当 $D,H$ 有界时，尺度数关于自由参数个数为线性阶。

<a id="english"></a>
# Logarithmic scales of polynomial quotients in shared real parameters

**Abstract.** The positive logarithms of bounded integer polynomial quotients evaluated at one arbitrary real tuple lie in a bounded initial interval and at most one further interval per parameter. The multiplicative lengths of the latter intervals are polynomial in the degree for fixed dimension. We give a second estimate for the total number of doubling scales, including when the number of parameters grows. This controls ratios of logarithms, as required by the [one-sided choice of coefficients](1394_a_geometric_mesh_of_logarithms_at_a_cut_with_one_known_row.md#english).

## 1. A product estimate

Let $q,D$ be positive integers and $H\ge1$. For a fixed $z\in\mathbb R^q$ let $\mathcal L$ consist of
$$
                          \log_2|P(z)/Q(z)|
$$
for integer polynomials of total degree at most $D$ and coefficient one-norm at most $2^H$ each, with both values nonzero. We impose no size or separation conditions on $z$.

For $t$ readings $v_i$ and any integer $b\ge2$ suppose all $b^t$ sums $\sum_i e_i v_i$, $0\le e_i<b$ integral, have mutual distances at least $u>0$. Then
$$
 b^t\le {q+t(b-1)D\choose q}
               \left(1+\frac{\log_2 3+t(b-1)H}{u}\right).          \tag{2}
$$
Indeed after clearing the common denominator $\prod_i Q_i(z)^{b-1}$ the products are absolute values at $z$ of
$$
                       \prod_i P_i^{e_i}Q_i^{b-1-e_i}.
$$
Their total degrees are at most $t(b-1)D$. By submultiplicativity of the coefficient one-norm the integer coefficient vectors have Euclidean norm at most $2^{t(b-1)H}$. Use the monomials at $z$ as the common real vector in the [integer row cover, Lemma 1](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Writing $N$ for the binomial coefficient in (2), we get at most $N$ intervals of total binary logarithmic length at most $N(\log_2 3+t(b-1)H)$. The common denominator merely shifts the logarithms. An interval of length $l$ contains at most $1+l/u$ separated readings. This proves (2).

## 2. At most one further interval per parameter

**Theorem 1.** Put $B=8(6D)^q$ and $E=4(q+1)B(H+1)$. The positive part of $\mathcal L$ lies in $[0,E]$ together with at most $q$ intervals $[a,2Ba]$ with $a>E$. Also there are at most $q$ fixed readings $v_i$ such that every $v\in\mathcal L$ satisfies
$$
       |m v-\textstyle\sum_i m_i v_i|<E,\qquad
       1\le m<B,\quad |m_i|<B,\quad m,m_i\in\mathbb Z .            \tag{1}
$$
The two choices of representatives may be different.

**Proof.** In (2) take $t=q+1,b=B,u=E$. The binomial coefficient is at most $(6BD)^q$, by $\binom{n}{q}\le(en/q)^q$ and $1+(q+1)(B-1)D/q\le2BD$. The second factor is less than two, contradicting $B^{q+1}$.

Greedily take the smallest remaining value $a>E$ and remove $[a,2Ba]$. Successive selections are in ratio greater than $2B$. At the largest differing digit in any two sums, the absolute contribution of the smaller positions is less than half the reading at that digit. At the first position the separation already exceeds $E$, and at any later position half the reading exceeds $E$. Thus at most $q$ selections are possible.

For (1) take a maximal collection whose digit sums are separated by at least $E$. It too has size at most $q$. On adding a reading outside this collection, a violating pair must have distinct digits at that new reading. Subtraction and a choice of sign give (1). Selected readings represent themselves. $\square$

The intervals bound factors on the logarithmic axis. Already $1,z,\ldots,z^D$ for a single sufficiently large parameter require $D+1$ separate intervals for any prescribed multiplicative width on the original axis.

## 3. The total number of doubling scales

Let $T$ be the maximum length of a sequence in $\mathcal L\cap[1,\infty)$ doubling at each step, and $J=q\log_2(2D)+\log_2(2H)$. Uniformly in $z$,
$$
 T\le q\log_2 D+\log_2 H+
       O\!\left(q\log_2(2+J/q)+\log_2(2+J)\right).                \tag{3}
$$
For a sequence of length $T$ its binary subset sums are separated by at least one. Indeed each term exceeds the sum of its predecessors by at least the first term. By (2) with $b=2$,
$$
 T\le q\log_2(e(1+TD/q))+\log_2(1+\log_2 3+TH).
$$
For $T\ge1$ the right side is at most $J+O(q)+q\log_2(1+T/q)+\log_2(1+T)$. Bounding the two log terms together by $T/2+O(q)$ gives $T=O(J)$. Substitution gives (3).

For a lower bound choose $z_i=2^{w_i}$ with $w_1>2H$ and $w_{i+1}>2Dw_i$. Integer constants give all powers of two up to $H$ as logarithms. For each parameter take monomials with powers of two as exponents up to $D$. This gives at least
$$
                \lfloor\log_2 H\rfloor+1+
                      q(\lfloor\log_2 D\rfloor+1)
$$
terms. In particular bounded degree and bounded coefficient height give linear order in the number of parameters in the worst case.
