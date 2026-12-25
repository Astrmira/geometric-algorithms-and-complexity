# 1638　按时间差的数位分组，每层只需检查九张局部表

2026-12-25 UTC · 手册第 2 问 · [同时分配](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md#main) · [独立延后](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) · [English proof](#english)

<a id="main"></a>
## 1　从一位到整张表

沿用 [第 1637 篇](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md#main) 的互补前缀条件和局部表 $Q$。令 $P_r=\prod_{s<r}b_s$，$U_r=n/P_{r+1}$。对排列的任一前缀 $T$ 和高度门槛 $a$，考察 $i\le T,y_i\ge a$ 的候选。考察区域为
$$
                        [i,T]\times[a,y_i].
$$
有正整数 $k\le n$。在第 $r$ 层，设 $e_r(k)$ 是单个局部排列在任一整位查询中，收到不足 $k+3$ 质量的候选数的最大值，取遍该层各处。质量按 $Q$ 的时间位和高度位计算。若 $b_r\le k$，不需要这一层的局部估计。

**定理。** 可以每列只用一单位，使任何查询中收到不足 $k/6$ 的候选数至多为
$$
 C k\log_2(2n/k)
       +9\sum_{\substack{r:\ 2k P_r\le n\\b_r>k}} e_r(k).
$$
所有查询共用一张表。若有统一的 $A\ge1$ 使 $e_r(k)\le A k\log_2(2b_r/k)$，总数至多 $O(Ak\log(2n/k))$，没有额外的层数乘子。

## 2　两种时间长度

给每列另放一个原位标记，总量再除以六。取 $W=T-i+1$，除去 $W<2k$ 的尾部，在 $2kP_r\le W<2kP_{r+1}$ 处处理。若 $W\ge 2P_{r+1}$，按能放多少个完整时间块分档。每个时间块与每个互补高度块恰有一个原位标记。每档至多 $20k$ 个例外。

其余情形下，时间只碰到至多三个长度 $P_{r+1}$ 的块。尚未被命中的高度也只碰到至多三个长度 $b_rU_r$ 的块。每个组合中，去掉两个可能截在内部的数位后，只需使用局部表一次。对 $k$ 很大、最后一层只用到一部分进制的情形，下文单独核算总档数。

<a id="english"></a>
# Counting exceptions of delayed marks at complementary digit scales

**Abstract.** Given local tables at the switches of a permutation with complementary prefixes, a single delay table suffices for all queries. We bound its number of exceptions by a sum of the local counts plus a term of order $k\log(2n/k)$. Only nine switches per active level need to be charged for a fixed query. A partial last level introduces no dependence on the full length of its radix.

## 1. The local estimate

Use the notation and assumptions of the [simultaneous routing theorem](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md). In particular $P_r=\prod_{s<r}b_s$ and we put $U_r=n/P_{r+1}$. The time interval $X(Hu)$ has length $P_r$ and the ordinate interval $Y(Lf)$ has length $U_r$. A switch is determined by $H,L$ and has local permutation $\pi$ of the digits $0,\ldots,b_r-1$. Its given substochastic table $Q$ has rows indexed by ordinate digits and columns by time digits. Let $1\le k\le n$ be an integer.

For an integer cutoff $\tau$ and lower bound $\alpha$, among the digits $g\le\tau$ with $\pi(g)\ge\alpha$ count those with
$$
                       \sum_{u=g}^{\tau}\sum_{f=\alpha}^{\pi(g)}
                                     Q_{fu}<k+3.                        \tag{1}
$$
Use cutoffs in the digit range. Denote the largest count over all queries and switches of level $r$ by $e_r(k)$. The local tables may be chosen for this $k$. Let
$$
        \mathcal R=\{r<m:2kP_r\le n\},\qquad
        \mathcal S=\{r\in\mathcal R:b_r>k\}.
$$

**Theorem 1.** There is a delay table, using one unit at each ordinate, independent of the query, such that at every time cutoff $T$ and lower ordinate $a$ the number of indices $i\le T$, $y_i\ge a$ with mark mass less than $k/6$ on
$$
                              [i,T]\times[a,y_i]                       \tag{2}
$$
is at most
$$
              C k\log_2(2n/k)+9\sum_{r\in\mathcal S} e_r(k).           \tag{3}
$$
Here $C$ is absolute. In particular a bound $e_r(k)\le A k\log_2(2b_r/k)$ on these levels for any $A\ge1$ gives a total of $O(A k\log(2n/k))$.

*Proof.* Add one mark at each original label to the measure of the routing theorem. Divide all weights by six and complete any column deficit at its arrival. We count exceptions before division with threshold $k$, ignoring the completion. Write
$$
                        W=T-i+1,\qquad V=y_i-a+1 .
$$
We can take $T,a$ to be integers in $[0,n-1]$. Fewer than $2k$ indices have $W<2k$. All others use the unique $r$ with
$$
                           2kP_r\le W<2kP_{r+1}.                      \tag{4}
$$
Set $b=b_r$, $P=P_r$ and $U=U_r$. We repeatedly use the fact that an interval of length at least $(s+1)M$ contains at least $s$ complete aligned blocks of length $M$.

## 2. Long time intervals

Suppose $W\ge2P_{r+1}$. Take a power of two $B\ge1$ so that
$$
                 2B P_{r+1}\le W<4B P_{r+1}.
$$
Then $B<k$ by (4). There are at least $B$ complete time blocks of length $P_{r+1}$ in (2). If $V\ge(\lceil k/B\rceil+1)U$, the rectangle contains at least $\lceil k/B\rceil$ complete ordinate blocks of length $U$. Each pair of complete blocks contains one original mark by complementary prefixes. Hence an exception must have smaller $V$.

For a fixed query, the possible labels of the exceptions in this band lie in the last $4B P_{r+1}$ times through $T$ and the first $(\lceil k/B\rceil+1)U$ ordinates from $a$, intersected with the input ranges. Counting the aligned blocks met, there are at most
$$
                         (4B+1)(\lceil k/B\rceil+2)\le20k             \tag{5}
$$
such labels.

In addition to $1\le B<k$, we have
$$
                   B> k/(2b),\qquad B\le n/(2P_{r+1}).
$$
Thus the number of bands on one level is at most $2+\log_2 b$, and also at most $2+\log_2(n/(kP_r))$. For nonempty $\mathcal R$ let $r_*$ be its last level. Use the first bound before $r_*$ and the second there. Since $\prod_{r<r_*}b_r=P_{r_*}$ and $|\mathcal R|\le\log_2(n/k)$, the total number of bands is $O(\log(2n/k))$. Empty ranges require no charge.

## 3. Short time intervals

Now $W<2P_{r+1}$. We have $b>k$. By (4) at least $k$ complete time blocks of length $P$ occur in (2). If $V\ge2bU$ there is at least one complete ordinate block of length $bU$, so again at least $k$ original marks occur. Thus the possible exceptions have $W<2P_{r+1}$ and $V<2bU$. They use at most three time prefixes $H$ of block length $P_{r+1}$ and three ordinate prefixes $L$ of block length $bU$.

Fix one of the at most nine switches. Of its time digits keep those whose whole intervals are at most $T$. Of its ordinate digits keep those whose whole intervals are at least $a$. These are an initial and a final segment, respectively. At most two candidates at this switch are lost through partially cut digits, because each digit on either side occurs just once. Empty segments leave nothing further to prove. Write $\tau,\alpha$ for the last and first digits of the two retained segments.

At a remaining candidate with time digit $g$ failing the strict inequality (1), discard the column $u=g$ and the rows $f=\pi(g)$ and $f=\pi(0)$ in its sum. This loses at most three units by substochasticity. Each remaining cell $X(Hu)\times Y(Lf)$ lies wholly in (2) and is covered by the routing theorem. These cells are pairwise disjoint within the switch, so (2) has mass at least $k$. Thus at most $2+e_r(k)$ candidates are exceptional here. This proves (3) together with (5).

Finally the sum of $\log_2(2b_r/k)$ over $\mathcal S$ is $O(\log(2n/k))$. Bound the terms before $r_*$ by $1+\log_2 b_r$ and the last term, if used, by $1+\log_2(n/(kP_{r_*}))$. This proves the last assertion. $\square$

The local threshold $k+3$ is used only in the short time intervals. The longer ones use no local bounds. In particular if all radices are at most $k$, the original marks alone suffice at this scale up to an absolute factor.
