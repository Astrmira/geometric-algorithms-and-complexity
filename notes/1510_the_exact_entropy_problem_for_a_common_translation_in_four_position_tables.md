# 1510　四列位置共用平移的精确熵问题与构造的极限

2026-12-25 UTC · 手册第 2 问 · [位置表](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [整数见证](1506_a_five_column_integer_witness_below_the_second_power.md#main) · [整数化](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md#main) · [几何实现](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>
## 1　构造的极限

按照 [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main)，在某个 $\mathbb Z^d$ 中有 $S$ 条记录 $X=(a,b,c,z,t)$，每条有 $M\ge2$ 个不同的允许平移 $v$。要求
$$
                   F=b+c+z-a,\qquad I=F-a+t
$$
分别单射。四列的表达式族为
$$
        \mathcal E_a=\{a,2a-t\},\quad \mathcal E_b=\{b\},\quad
        \mathcal E_c=\{c,2c-t\},\quad \mathcal E_z=\{z\}.
$$
每个表达式 $e$ 的值数以及 $e-v$ 的值数各自不超过 $K$。各对数以二为底。记
$$
       \gamma=\inf_{\rm tables}\frac{4\log K-\log S}{\log M}.
$$

**命题。** $SM\le K^4$。事实上，给定 $(a-v,b-v,c,z)$ 能读出 $F$，进而恢复记录和 $v$。甚至无须用到 $I$ 和两个平方项。

因此，在 [1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md)、[1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md) 中若仍要求每条记录都有位置 $1$ 可选、全部移后位置在同一个大小为 $W$ 的集合中，就有 $K\le W$。设每条至少有 $M$ 个候选，行由 $p$ 个二进制位生成，$q=2^p$，故 $M\ge p$（这里取实际最小候选数）。只要还使用
$$
          q\lesssim h^4 S,\qquad \log R\gtrsim hW,
$$
便有
$$
                 q(\log q)^\gamma\lesssim(\log R)^4 .                \tag{1}
$$
特别地 $q=O((\log R)^4/(\log\log R)^\gamma)$，分 $q\le\log R$ 与其余情形即得。即便不用公共初始位置，若原列另有 $O(W)$ 的值数界，同样成立。这个限制只作用于上述构造用行长证明的因子。它不给一般凸集的弱网提供上界。

<a id="entropy"></a>
## 2　无需预先满足单射的变分公式

现在取任意有限支撑的整数随机变量 $(X,V)$，$X$ 有上述五个分量。允许 $F,I$ 各有重值，允许 $V$ 与 $X$ 相关。令
$$
\begin{aligned}
 h_0&=H(V\mid X)>0,\qquad J=\min\{H(F),H(I)\},\\
 C_i&=\max_{e\in\mathcal E_i}\max\{H(e),H(e-V)\},
 &C&=C_a+C_b+C_c+C_z .
\end{aligned}
$$

**定理。** 有精确公式
$$
              \boxed{\displaystyle
                \gamma=\inf_{\rm laws}\frac{C-J}{h_0}},
             \qquad 1\le\gamma<1.967249065 .                         \tag{2}
$$
只用有理概率和一维整数即给出同一确界。

取均匀记录再取均匀允许平移，则 $C\le4\log K$，$J=\log S$ 且 $h_0=\log M$。任一有限向量实例可以用一个整数线性型压成一维，同时保住各有限值集内的区别。只需避开有限多个由非零差给定的超平面。因此式 (2) 右侧不超过左侧。

反向先以连续性将概率近似为有理数。取联合分布各分母公倍数 $n$，并令 $n$ 趋于无穷。取所有恰好具有边缘分布的 $X$ 字，每个字赋予所有恰好给出联合分布的 $V$ 字。每个 $X$ 字的平移数相同，$\log M=nh_0+O(\log n)$，由各个字母类中的多项式系数得到。每个原表达式或平移表达式的输出均有规定的字母计数，故第 $i$ 列每种输出的值数至多为 $2^{nC_i+O(\log n)}$。

把 $F$ 字和 $I$ 字分列两侧，每个 $X$ 字在其两个输出间给一条边，允许重边。坐标置换在每一侧传递，因而每侧度数为正常数（两侧可不同）。小侧的度数至少是大侧的度数。对小侧任意子集按重数数边，邻居数至少等于子集大小，故有覆盖小侧的匹配。取匹配边对应的记录，保留其全部允许平移。两个输出均单射，且
$$
                          \log S=nJ+O(\log n).
$$
把四列的位数上界分别向上取整为 $k_i=nC_i+O(\log n)$，置 $k_*=\max k_i$。每列用自己的新轴附加 $k_*-k_i$ 个自由位，$t,V$ 在新轴上均为零。这些附加整数在两个输出中的系数均非零，故记录数恰乘 $2^{4k_*-\sum k_i}$ 而可取 $K=2^{k_*}$。所得商趋于 $(C-J)/h_0$。这证明等式。

下界由第 1 节给出。[1506 的有理数界](1506_a_five_column_integer_witness_below_the_second_power.md)和 [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md) 给出
$\gamma\le (E-H(J_{\rm old})+2p)/L<3192733087/1622942994<1.967249065$。对每个 $\gamma<\beta<2$，[1507](1507_turning_a_fixed_vector_table_into_short_integer_clocks.md) 和 [1508](1508_an_exponent_below_two_in_the_planar_weak_net_lower_bound.md) 又都适用。因此 (1) 的二重对数损失在指数的确界意义下精确。尚未确定 $\gamma$ 的值，亦未声称端点可以取到。

<a id="english"></a>
# The exact entropy problem for four columns with a common translation

## 1. A restriction on the construction

In the tables of Note 1505 there are $S$ records $X=(a,b,c,z,t)$ in a finite-rank free abelian group, each with $M\ge2$ distinct allowable translations $v$. Each of the codes
$$
                  F=b+c+z-a,\qquad I=F-a+t
$$
must be injective on the records. Consider four columns of expressions
$$
        \mathcal E_a=\{a,2a-t\},\quad \mathcal E_b=\{b\},\quad
        \mathcal E_c=\{c,2c-t\},\quad \mathcal E_z=\{z\}.
$$
For each $e$ there are at most $K$ values of $e$ and at most $K$ of $e-v$. With binary logarithms put
$$
              \gamma=\inf_{\rm tables}\frac{4\log K-\log S}{\log M}.
$$

**Proposition.** $SM\le K^4$. Indeed, $(a-v,b-v,c,z)$ determines $F$, hence the record and $v$. This uses neither $I$ nor the two doubled expressions.

In Notes 1507 and 1508, position one is available to every record and all translated positions belong to a set of size $W$. Thus $K\le W$. Let $M$ be the minimum number of candidate positions and retain this many per record. The row has size $q=2^p$ from $p$ binary digits, so $M\ge p$. Whenever
$$
                    q\lesssim h^4 S,\qquad \log R\gtrsim hW,
$$
we obtain
$$
                         q(\log q)^\gamma\lesssim(\log R)^4.           \tag{1}
$$
In particular $q=O((\log R)^4/(\log\log R)^\gamma)$ by separating $q\le\log R$. The same holds without a common initial position if the untranslated cardinalities are bounded separately by $O(W)$. This bounds the factor certified by row length in this construction. It gives no general upper bound for weak nets.

## 2. An exact formula allowing repeated code values

Take any finitely supported integer law of $(X,V)$, allowing repeated code values and dependence between the translation and the record. Define
$$
\begin{aligned}
 h_0&=H(V\mid X)>0,\qquad J=\min\{H(F),H(I)\},\\
 C_i&=\max_{e\in\mathcal E_i}\max\{H(e),H(e-V)\},
 & C&=C_a+C_b+C_c+C_z .
\end{aligned}
$$

**Theorem.** We have
$$
             \boxed{\displaystyle \gamma=\inf_{\rm laws}\frac{C-J}{h_0}},
             \qquad 1\le\gamma<1.967249065.                         \tag{2}
$$
Rational probabilities and scalar integers suffice for the infimum.

A uniform record followed by a uniform allowable translation has $C\le4\log K$, $J=\log S$ and $h_0=\log M$. A single integral linear form can preserve distinctness separately on all finite value sets involved, by avoiding finitely many hyperplanes. This proves that the infimum over laws is at most the one over tables.

Conversely approximate probabilities by rationals using continuity. Let $n$ tend to infinity through multiples of the common denominator. Take all words with the prescribed counts of $X$, giving each word every translation word producing the prescribed joint counts. By multinomial coefficients within the letter classes, the count is independent of the record word and $\log M=nh_0+O(\log n)$. Every original or translated expression has prescribed letter counts, giving at most $2^{nC_i+O(\log n)}$ values for each expression in column $i$.

Use the $F$ and $I$ words as the sides of a bipartite multigraph with one edge per record word. Coordinate permutations act transitively on each side. The degrees on each side are constant and positive, with the smaller side of at least as high degree. Counting edges with multiplicity out of any subset of the smaller side verifies Hall's condition. Keep the record words of a matching saturating that side and all their allowable translations. Both codes are injective and
$$
                            \log S=nJ+O(\log n).
$$
Round the four log budgets up to integers $k_i=nC_i+O(\log n)$ and put $k_*=\max k_i$. Give each column $k_*-k_i$ private free bits in an integer on a fresh axis, with $t,V$ zero on the new axes. Both codes have nonzero coefficients there. Thus the record count is multiplied by $2^{4k_*-\sum k_i}$ and we may take $K=2^{k_*}$. The quotient tends to $(C-J)/h_0$, proving equality.

The lower bound follows from Section 1. The entropy criterion of Note 1505 and the strict rational estimate in Note 1506 give $\gamma<3192733087/1622942994<1.967249065$. For every $\gamma<\beta<2$, Notes 1507 and 1508 apply. This shows sharpness of (1) at the level of the infimum of exponents on the iterated logarithm. The value of $\gamma$ and attainment at the endpoint remain open.
