# 1640　即使是数位反转，延后标记也必须使用很早的合格列

2026-12-25 UTC · 手册第 2 问 · [数位表耦合](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md#main) · [延后问题](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) · [English proof](#english)

<a id="main"></a>
## 1　不能只从最近的合格列中取质量

第 $j$ 列在时刻 $j$ 到达，高度为 $y_j$，有一单位可拆的质量，标记时间 $t\ge j$。给查询 $(T,a)$ 和候选 $i$，命中要求 $i\le t\le T$ 且 $a\le y_j\le y_i$。令
$$
                          R=N/h .
$$
要求每个查询里收到不足 $ch/\log_2(4R)$ 质量的候选少于 $h$ 个。现在只计算来自以下各列的标记。

* 到达时刻不超过 $i$、高度在 $[a,y_i]$ 中的最近 $\ell$ 列，包括 $i$。
* $i$ 以后到达的所有列。

**定理。** 对每个固定 $0<c<1$，存在 $R\to\infty$ 的排列和参数，使得所有延后方案在
$$
                         \ell\le c'\,h/\log_2\log_2 R
$$
时都不满足这个限制版要求。$c'>0$ 只依赖 $c$。这些例子是数位反转后将每个标号换成一个递增的连续小块。不限制列龄时，它们有绝对常数的正面结论。

这里的“最近”已先筛去所有高度不合格的列。把限制改成只看最近若干时刻更不够。限制加在**作证时**，即便允许每列本来就向全部未来时刻分配质量，下界仍成立。

## 2　构造原理

取 $m$ 位、进制 $b=16m$。对同一原标号和不同的中心数位，挑出许多查询。对每个查询，最近的合格列集中在以 $b^r$ 为步长的等差列里。若想用这些列，必须把标记延后到与该数位对应的一段时间差里。各段两两不交。对同一列求和，即可用单位容量挡住全部近处作证的方案。[跨层共用标记](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md#main) 允许把更早的输入整块移到后一块中，正好避开这里的限制。

<a id="english"></a>
# A necessary lookback among eligible columns even for digit reversal

**Abstract.** In the delay formulation of permutation couplings, restricting witnesses to the most recent eligible columns loses an unbounded factor. The obstruction holds for digit reversal with increasing copies. The unrestricted estimate holds on these examples. The distinction is about which columns can certify a hit, even when the whole permutation is known in advance.

## 1. Witnesses

A permutation of $N$ ordinates gives a label at each time $j=0,\ldots,N-1$. One unit of each label can be distributed among times $t\ge j$ at its original ordinate $y_j$. A query is a time cutoff $T$ and a lower ordinate $a$. For a candidate $i\le T$ with $y_i\ge a$, we count mass in
$$
                            [i,T]\times[a,y_i].                       \tag{1}
$$
In the restricted count allow **all** labels arriving after $i$, and from those arriving through $i$ use only the last $\ell$ in arrival order whose ordinates lie in $[a,y_i]$. Thus the lookback counts eligible columns, regardless of the number of intervening arrivals. No constraint is imposed on the actual delay table except the unit budget and the direction of time.

**Theorem 1.** For each fixed $0<c<1$ there is $c'>0$ and a sequence $1\le h\le N$ with $R=N/h\to\infty$ for which the following holds. For every delay table there is a query with at least $h$ candidates receiving restricted mass below $ch/\log_2(4R)$ whenever
$$
                          \ell\le c'h/\log_2\log_2 R.                 \tag{2}
$$
Without the restriction, an absolute positive constant works in the [delay estimate](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) on these same permutations.

## 2. The permutation and the queries

Let $m$ grow, $b=16m$, $n=b^m$ and $Y$ be digit reversal in base $b$ on $m$ digits. Replace each entry by a block of $k$ increasing copies,
$$
             y_{kx+v}=kY_x+v\quad(0\le v<k),\qquad N=kn .
$$
Here $k$ can be any integer at least $16/c$. Set
$$
          h=k\lceil\log_2(4n)\rceil,\qquad
          d=\lfloor cm/64\rfloor,\qquad l=\lfloor ck/8\rfloor .
$$
We will rule out even $\ell=kd$. Since $\log_2\log_2 R\sim\log_2 m$ and $h\sim km\log_2 m$, this implies (2) after choosing $c'$ sufficiently small. The requested mass is at least $ck$.

Write $P=b^r$, $U=b^{m-1-r}$ for a digit position $0\le r<m$. Call $(x,r)$ central if the digit of $x$ there is in $[b/4, b/2)$. There are exactly $mn/4$ such pairs. At each pair take all integer choices
$$
          bP/8\le T_0-x<bP/4,\qquad bU/16\le Y_x-a_0<bU/8 .
$$
Both coordinates lie in $[0,n-1]$ by centrality. Use the actual query $T=k(T_0+1)-1$, $a=k a_0$, and the first $l$ candidates $i=kx+v$, $0\le v<l$.

In the base time interval $[x-dP,T_0]$ the only labels with $a_0\le Y_j\le Y_x$ are precisely
$$
                         j=x-uP,\qquad 0\le u\le d.                   \tag{3}
$$
Indeed all time digits above position $r$ are fixed. The digit there changes by at most $b/4$. If the low $r$ digits change, the ordinate changes by a nonzero multiple of $bU$ plus a number of absolute value at most $bU/4$. This is impossible in the specified ordinate interval. With the low digits unchanged the ordinate difference is the time digit change times $U$.

This also gives the reverse inclusion since $d\le b/16$. Each central pair has $b^2PU/128=bn/128$ queries.

## 3. Disjoint delays

For each actual column $j$, let $q_r(j)$ be its mass sent to times $t$ satisfying
$$
               P\le\lfloor t/k\rfloor-\lfloor j/k\rfloor<bP/2.
$$
The ranges are disjoint as $r$ varies, so $\sum_r q_r(j)\le1$. At a central pair set
$$
                  A(x,r)=\sum_{u=1}^d\sum_{v=0}^{k-1}
                                         q_r(k(x-uP)+v).
$$
By (3) there are no eligible arrivals after the candidate through the query time. In its own block there are at most $l$ usable columns. The $kd$ columns in the preceding $d$ blocks of (3) all qualify in ordinate. Thus no earlier column can occur among the last $kd$ eligible ones. Each mark from the preceding blocks that reaches (1) has block delay at least $P$ and less than $bP/4+dP<bP/2$. The restricted mass is at most $l+A(x,r)$.

At given $r,u$ each column is counted at most once in the sum over $x$. Hence
$$
                   \sum_{(x,r)\ {\rm central}} A(x,r)\le dkn .
$$
At most $2dn/c\le mn/32$ pairs have $A(x,r)\ge ck/2$. At least $mn/8$ pairs therefore give restricted mass below $ck$ at each of the indicated candidates and queries.

There is no duplication of a candidate-query pair in this count. For fixed $x$ the chosen time ranges for the different $r$ are disjoint. Averaging over the $n^2$ base queries gives a query with at least
$$
                       \frac{mn}{8}\cdot\frac{bn}{128}
                                \cdot\frac l{n^2}=\frac{mbl}{1024}
$$
failures. Since $l\ge ck/16$ and $b=16m$, this exceeds $h$ eventually. This proves the negative assertion.

Finally use the [unrestricted estimate](1638_counting_the_exceptions_of_a_delayed_mark_by_two_digit_scales.md) on the original reversal. For the blowup, a query cuts at most one time block and one ordinate block partially. The complete blocks give a query on the base permutation. Lift its marks to the copies, sending each copy of a base column to the last time in the indicated output block, with the original proportions. At the base threshold $s/6$ this gives threshold $ks/6$ except for $O(ks\log(2n/s))+2k$ candidates. For the specified $h$ one can instead apply the delay guarantee at base exception parameter $\lfloor h/(2k)\rfloor$, so the total number of exceptions is at most $h/2+2k<h$ eventually and the threshold is at least a constant times $h/\log_2(4R)$. The base guarantee follows from [the switch theorem](1639_closure_of_the_permutation_coupling_bound_under_mixed_radix_switches.md) or directly from its proof. $\square$
