# 1518　取整直线的符号秩恰为六，降一秩必须改动正比例的近线位置

2026-12-25 UTC · 手册第 2 问 · [半空间投影](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main) · [近似误差的秩](1279_finite_rank_witnesses_and_the_minimum_dimension_even_for_approximate_grid_losses.md) · [取整超平面](1274_dual_widths_for_rounded_hyperplanes_double_the_leading_lower_exponent.md#grid) · [English proof](#english)

<a id="main"></a>
## 1　符号就需要六维

行是 $0\le a,b<M$，列是 $0\le x<M,\ 0\le y<2M$，变量均为整数。边为
$$
                         y=b+\lfloor ax/M\rfloor .                  \tag{1}
$$
实矩阵在边上严格为正，其余位置严格为负。所有这种矩阵的最小秩称为符号秩。

**定理。** 对充分大的 $M$，(1) 的符号秩恰为六。更强地，任何秩至多五的实矩阵至少在 $cM^3$ 个满足 $|y-b-ax/M|\le20$ 的位置上未给出指定严格符号，$c>0$ 为绝对常数。这些近线位置总共只有 $O(M^3)$ 个。整张表有 $2M^4$ 项，不能将比例误读为对整表的正比例。

[投影定理](1517_projecting_halfspace_incidences_and_the_profile_of_common_neighbors.md#main)允许用符号代替误差值。如果 (1) 能以秩五精确实现，就可以投影到三维。这个降维被排除了，即使允许在 $o(M^3)$ 个位置上失误也不行。允许更多错误、只保留部分边或更换图，仍然是不同的问题。本结论没有给出三维弱网的上界。

## 2　有限矛盾

只需八个点和三十四条等宽带。假设有五维符号表示，微扰至任意五列独立。按原顺序取五列的行列式，记下符号，以下标标记删掉的三列。在任意六列上，交替余子式给出线性相关，其系数符号以及反号都不可能是某一行的限制。下面的表给出六次限制后的全部必要信息。

把 $012$ 取正。由删 $01,15$ 的两项得 $015$ 负、$125$ 正。删 $12$ 给 $124$ 负、$126$ 正。删 $24$ 得 $246$ 正，删 $02$ 得 $026$ 负。删 $26$ 却不允许 $026$ 同时与 $126,246$ 异号。这个矛盾可由表直接核对。最后利用斜率和起点的小范围调节，把同一证书安放到 $\Omega(M^3)$ 个位置，每项只被复用常数次。

<a id="english"></a>
# Sign rank six for rounded lines and a lower bound on errors

**Abstract.** On the integer grid the relation $y=b+\lfloor ax/M\rfloor$ has sign rank six for all sufficiently large $M$. Every rank-five matrix fails to give the prescribed strict signs on a positive fraction of the entries within bounded vertical distance of the lines. A witness uses eight planar points and 34 strips of the same vertical width. The obstruction consists of six constraints on signs of five-column determinants.

## 1. Statement

Use integer rows $(a,b)\in[0,M)^2$ and integer columns $(x,y)\in[0,M)\times[0,2M)$. Require a positive entry for $y=b+\lfloor ax/M\rfloor$ and a negative entry otherwise. A zero counts as an error. The sign rank is the least real rank with no errors.

**Theorem 1.** For all sufficiently large integers $M$ the sign rank is six. For an absolute $c>0$, every matrix of rank at most five has at least $cM^3$ errors at entries with
$$
                          |y-b-ax/M|\le20.                          \tag{2}
$$
There are $M^3$ positive entries and at most $41M^3$ entries in (2), out of $2M^4$ entries overall.

For the upper bound put $u=y-b-ax/M+1$. The required condition is $0<u\le1$. All values lie in $M^{-1}\mathbb Z$, so $u(1+1/(2M)-u)$ has the required signs. Its rows are linear combinations of $1,x,y,x^2,xy,y^2$.

## 2. Eight points

For the lower bound first use columns $j=0,\ldots,7$ given by
$$
 \begin{array}{c|rrrrrrrr}
 j&0&1&2&3&4&5&6&7\\ \hline
 X_j&0&1&3&4&5&6&7&8\\
 Y_j&0&-23&-16&-26&-1&-29&-20&0
 \end{array}
$$
For a strip $(A,B)$ put
$$
                   h_j=(6Y_j-A X_j-B)/132 .
$$
The positive columns are those with $0<h_j<1$. The integer $m$ in each triple below lists them in binary, with column zero the least significant bit. Direct substitution checks the masks and gives distance at least $1/132$ from both endpoints for every $h_j$.
$$
\begin{array}{rrr|rrr|rrr|rrr}
m&A&B&m&A&B&m&A&B&m&A&B\\\hline
3&-132&-69&44&-51&24&112&-56&152&192&132&-1137\\
4&111&-495&70&0&-147&129&0&-3&198&6&-174\\
10&-26&-167&72&20&-293&134&12&-201&204&25&-299\\
13&-51&-38&77&-8&-125&140&33&-315&206&18&-261\\
17&16&-107&78&6&-195&142&25&-279&209&-8&-66\\
22&39&-261&81&-17&-23&148&12&-141&212&1&-136\\
28&46&-353&84&0&-135&156&38&-318&224&86&-771\\
34&-8&-257&100&-36&6&160&86&-706&&&\\
36&-39&10&104&19&-327&168&56&-511&&&
\end{array}                                                        \tag{3}
$$

**Lemma 2.** This $34$ by $8$ sign matrix has sign rank six.

The quadratic $h_j(1-h_j)$ gives the upper bound. Suppose there were column vectors $v_j\in\mathbb R^5$ and row functionals giving the prescribed strict signs. Perturb the vectors slightly to make every five independent. This is possible since finitely many strict inequalities persist and each determinant is a nonzero polynomial in the free coordinates.

Let $D_{ijk}$ be the sign of the determinant of the five columns remaining after $i,j,k$ are omitted, in increasing order. For an omitted pair $I$, write the remaining indices as $s_0<\dots<s_5$. The six signed maximal minors of these six columns, alternating from the first, give coefficients of a linear dependence with signs
$$
                         (-1)^\ell D_{I\cup\{s_\ell\}}.
$$
No row can have these six signs or their opposites, since applying its functional to the dependence would give a strictly signed sum equal to zero.

Here is the entire finite check. For each mask $m$ of (3) restrict to $s_0,\ldots,s_5$, in this order with $s_0$ the low bit. If the low bit is one, complement all six bits. In the middle column list the even masks in $[0,64)$ left over after removing these normalized restrictions. For each remaining mask $k$, form the determinant signs $(-1)^{\ell+\operatorname{bit}_\ell(k)}$ up to a common reversal. The right columns retain just the indicated coordinates in order, normalizing the first retained sign to positive.
$$
\begin{array}{c|l|l|l}
 I & k & \text{indices of } D & \text{possible signs}\\\hline
26&14,26,28,42,46,50,56,62&026,126,246& +{+}{+},\ +{+}{-},\ +{-}{+}\\
12&12,14,22,46,54&012,124,125,126& +{-}{+}{+},\ +{-}{-}{-}\\
15&8,12,16,28,44,52,60&015,125&+{-}\\
24&26&024,124,246&+{+}{-}\\
02&16,22&012,024,026&+{+}{-},\ +{-}{-}\\
01&6,16,22,34,36,50&012,015&+{-}
\end{array}                                                        \tag{4}
$$

Normalize $D_{012}=+$. Pairs $01$ and $15$ give $D_{015}=-$ and $D_{125}=+$. Pair $12$ now gives $D_{124}=-$ and $D_{126}=+$. Pair $24$ gives $D_{246}=+$, and pair $02$ gives $D_{026}=-$. The triple for pair $26$ would therefore normalize to $+{-}{-}$, absent from (4). This proves the lemma. $\square$

## 3. Copies in the integer table

Fix $Q=4096$ and $L=Q^2$. Choose integers $s,a_0,b_0$ independently with
$$
       s/M,\ a_0/M\in[1/Q,1/Q+1/Q^2],\qquad b_0/M\in[1/4,1/2].
$$
There are $\Omega(M^3)$ choices, with $Q,L$ fixed. For either $\theta=s/M$ or $\theta=a_0/M$, and every initial phase, $Q$ successive additions indexed by $0,\ldots,Q-1$ reach distance at most $2/Q$ from an integer. Indeed one may first use $1/Q$ and pay an additional error less than $1/Q$.

For column $j$ choose $x_j$ among $s+L X_j+u$, $0\le u<Q$ integral, so that an integer $y_j$ satisfies
$$
       |y_j-(b_0+(a_0/M)x_j+Y_j/22)|\le2/Q.                         \tag{5}
$$
For strip $(A,B)$ set $g=\lfloor a_0+M A/(132L)\rfloor$. Choose the row slope index $a$ among $g,\ldots,g+Q-1$ so that some integer $b$ satisfies
$$
       |b-1+(a-a_0)s/M-b_0-B/132|\le2/Q .                           \tag{6}
$$
Both choices use the phase observation. All indices are in range for sufficiently large $M$. Indeed $|A|\le132$, the slope changes by at most $1/L+Q/M$, and $s/M,a_0/M$ stay in the indicated interval. Equations (5) and (6) then keep the two heights in the interior of their allowed ranges.

At each selected entry, by (5) and (6),
$$
 \left|y_j-b-a x_j/M+1-h_j\right|
       \le 4/Q+Q/L+Q(8L+Q)/M\le6/Q<1/132
$$
for sufficiently large $M$. Here the middle term bounds the change from shifting the column by $u$, and the last term accounts for the slope rounding. Thus each choice gives a copy of (3) with exactly the required signs and all entries in (2). The columns are distinct by their horizontal separation, and the rows by their distinct masks.

Fix a table entry and one strip and one column of (3). There are at most $Q$ possibilities for $s$ from $x_j$ and at most $Q$ for $a_0$ from $a$. Once these are fixed, (5) leaves at most one integer $b_0$. Make one choice of the copy for each anchor triple. Each entry is used by at most $34\cdot8 Q^2$ copies. Lemma 2 forces at least one error per copy for every rank-five matrix. This proves Theorem 1. $\square$

The argument rules out an exact sign rank five representation of this particular graph, even with $o(M^3)$ changes. It leaves open other incidence graphs, or supergraphs with more false positives and controlled common neighborhoods. In particular it gives no upper bound for weak nets in three dimensions.
