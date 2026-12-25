# 1639　排列耦合界在混合进制的逐位组合下封闭

2026-12-25 UTC · 手册第 2 问 · [互补前缀](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md#main) · [例外计数](1638_counting_the_exceptions_of_a_delayed_mark_by_two_digit_scales.md#main) · [耦合目标](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) · [English proof](#english)

<a id="main"></a>
## 1　局部条件与全表结论

排列 $i\mapsto y_i$ 从零编号。双随机矩阵的第 $i,j$ 项在 $(\max(i,j),\min(y_i,y_j))$ 处产生对应质量。给定整数 $1\le h\le n$，要求选一张矩阵，让任何 $T,a$ 下满足
$$
 i\le T,\qquad y_i\ge a,\qquad
 \text{落在 }[i,T]\times[a,y_i]\text{ 中的质量}
             < c h/\log_2(4n/h)
$$
的标号少于 $h$ 个。这是 [假设 A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) 的时间记号。

**定理。** 设排列满足 [互补前缀条件](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md#main)。若每处数位排列都满足上述耦合结论，局部常数统一为 $c_0>0$，则整张表满足这一结论，常数只依赖 $c_0$。层数、进制大小及数位排列对两个已知前缀的依赖不限。只需对原始的一层数位表使用局部假设，无须把常数逐层迭代。

若每处独立地能分成固定数目的单调子列，结论无条件成立。特别地，任意进制的数位反转、各位次序分别反射以及两侧已知前缀共同选择正序或反序的版本全都符合。两种数位次序都允许随层变化。不能据此断言任意排列满足假设 A。

## 2　一项实质区别

当所有进制都很小时，原位标记已能处理大阈值。这里允许进制无界，且整个排列本身不必分成固定数目的单调子列。例如 $b$ 进制两位数位反转有 $b^2$ 项，任何单调子列都只有 $O(b)$ 项。只在局部数位表中需要找到合适的标记。

<a id="english"></a>
# Permutation couplings under mixed radix composition

**Abstract.** The coupling estimate for a permutation follows from uniform estimates for its local digit permutations under the complementary prefix condition. The constant is independent of the number of digits. In particular the estimate holds if each switch is a union of a bounded number of monotone subsequences. The partitions into subsequences need not agree across switches.

## 1. A permutation and its reflected inverse

For a permutation $y$ of $\{0,\ldots,n-1\}$ put a doubly stochastic matrix on the labels. Entry $(i,j)$ puts its mass at
$$
                            (\max(i,j),\min(y_i,y_j)).
$$
Say that $y$ has property $\mathcal C(c)$ if, for every integer $1\le h\le n$, there is such a matrix, simultaneous for all $T,a$, with fewer than $h$ indices satisfying
$$
           i\le T,\qquad y_i\ge a,\qquad
           \text{mass on }[i,T]\times[a,y_i]
                          <\frac{ch}{\log_2(4n/h)}.                  \tag{1}
$$
This is [Hypothesis A](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) in time coordinates. Define $\mathcal D(c)$ by using instead one unit at each ordinate $y_j$, divisible between times $t\ge j$, with no restrictions on the receiving times. Use $y^\star(t)=n-1-y^{-1}(n-1-t)$.

**Lemma 1.** Property $\mathcal C(c)$ passes to $y^\star$ with the same constant. If $y$ and $y^\star$ both have $\mathcal D(c)$, then $y$ has $\mathcal C(c')$ with $c'>0$ depending only on $c$.

*Proof.* In point coordinates $(n-1-i,y_i)$ the matrix places mass at coordinatewise minima, so axis exchange proves the first assertion. We recall the quantitative transfer for the second to make explicit that no other target permutations are required.

Take the uniform target law $\nu$ on these points. For a finite probability $\mu$ of sources, assign weights in $[0,\mu_p\nu_z]$ to comparable pairs $p\le z$, with total $\alpha>0$. Let $S$ be the depth of their closed axis-parallel rectangles and define
$$
 E=\sum_z\nu_z\sup_{x\le x_z} S(x,y_z),\qquad
 M=\max_{\gamma\in\Pi(\nu,\nu)}\int S(z\wedge v)\,d\gamma(z,v).
$$
Here the two marginals of $\gamma$ are $\nu$. As in [the independent delay argument](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md), $\mathcal D(c)$ gives $E\gtrsim_c\alpha^2/\log_2(4/\alpha)$. For $n\alpha\ge2$ use $h=\lfloor n\alpha/2\rfloor$, divide the marks by $n$ and integrate $S$. Each source loses at most target mass $h/n$ to the exceptions, leaving at least $\alpha/2$ of the pair weight in total. For $n\alpha<2$ the original targets alone give $E\ge\alpha/n$.

By [Theorem 1 on opposite quadrants](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md), either $M\ge\alpha^2/64$ or there is another such table, of weight at least $\alpha/16$, with the same target law up to exchanging the two coordinates, and with its horizontal quantity at most $M$. Thus $M\gtrsim_c\alpha^2/\log_2(4/\alpha)$.

To deduce (1), take all tests consisting of a query and $h$ distinct eligible labels. The payoff is the sum, over these labels, of the masses of their rectangles under a doubly stochastic matrix. For any probability on tests, give each selected label weight $1/n$ times the probability of its test, retaining the test as source label. This gives $\alpha=h/n$ and the maximum expected payoff is $n^2M$. Finite minimax supplies a matrix with every payoff at least $c' h^2/\log_2(4n/h)$. This excludes $h$ exceptions in any query. $\square$

## 2. Composition without iteration of constants

**Theorem 2.** Suppose $y$ has the [complementary prefix property](1637_simultaneous_delayed_marks_for_all_switches_of_a_mixed_radix_permutation.md) and all its switch permutations have $\mathcal C(c_0)$ with a uniform $c_0>0$. Then $y$ has $\mathcal C(c_1)$ for some $c_1>0$ depending only on $c_0$.

Fix $k$ for [the exception count](1638_counting_the_exceptions_of_a_delayed_mark_by_two_digit_scales.md). At any switch of radix $b>k$ choose a local coupling and turn its entries into a table $Q$. For a pair of digit labels take the larger time digit $u$ and the smaller ordinate digit $f$ and put half the corresponding matrix entry at $(f,u)$. Either digit value can be supplied by at most two units of the coupling, so both marginal sums of $Q$ are at most one. Also $u\ge\pi^{-1}(f)$ for the local permutation $\pi$.

Choose the local parameter
$$
                   h_b=\left\lceil A k\log_2(2b/k)\right\rceil
$$
for a sufficiently large $A$ depending only on $c_0$. If $h_b>b$ take a zero table and charge all $b$ digits. Otherwise
$$
            \frac{c_0 h_b}{2\log_2(4b/h_b)}
                  \ge\frac{c_0 A k}{4}\ge k+3
$$
on increasing $A$. Hence $e_r(k)=O_{c_0}(k\log(2b/k))$. For $b\le k$ the zero table suffices. The [simultaneous exception estimate](1638_counting_the_exceptions_of_a_delayed_mark_by_two_digit_scales.md) gives one global delay table with at most
$$
                       C_0 k\log_2(2n/k)
$$
exceptions at threshold $k/6$.

Given $h$, let $L=\log_2(4n/h)$ and $k=\lfloor\eta h/L\rfloor$ for a sufficiently small fixed $\eta>0$ depending on $C_0$. When $k\ge1$ we have $k\ge\eta h/(2L)$ and
$$
 C_0 k\log_2(2n/k)
            \le C_0\eta h\big(1+\log_2(L/\eta)/L\big)<h.
$$
When $k=0$ put the entire unit at its arrival. Thus $\mathcal D(\eta/12)$ holds.

Exchanging point coordinates reverses the order of the radices, exchanges the specified prefixes and complements their digits. Each new switch permutation is the reflected inverse of an old one. Hence the same delay argument applies to $y^\star$, and Lemma 1 proves the theorem. $\square$

## 3. Unconditional examples

Suppose the labels of each switch are a union of at most $d$ monotone subsequences, with $d$ fixed. These may be interleaved. We may make them disjoint. On each increasing subsequence take a cyclic shift forward by $s$ labels in its own order. On each decreasing one use the identity. This gives a permutation matrix on the switch.

In a query, the eligible labels of each subsequence are consecutive. In an increasing one, a candidate at position $i$ in this segment, with positions starting at one and segment size $l$, receives at least $s$ units if $s\le i\le l-s$. Indeed the $s$ pairs starting at $i-s+1,\ldots,i$ move forward by $s$ without wrapping and lie in its rectangle. For a decreasing subsequence each eligible successor contributes at the original point. Thus at most $2ds$ candidates receive less than $s$. Taking $s=\lfloor h/(4d)\rfloor$ if positive, and the identity otherwise, proves a uniform local $\mathcal C(c_0)$ depending only on $d$. Theorem 2 applies.

This includes digit reversal of any mixed radices, allowing arbitrary choices of increasing or decreasing order at each switch. The global permutation may need many monotone subsequences. In the reversal of two digits of the same radix $b$, an increasing subsequence follows a chain in the product order on the two digits and has length at most $2b-1$. A decreasing one uses at most one label per first time digit. Thus bounded local complexity suffices even when this global covering number is unbounded.

The prefix hypothesis matters. A single switch can itself be an arbitrary permutation. The result leaves [the unrestricted coupling problem](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) open.
