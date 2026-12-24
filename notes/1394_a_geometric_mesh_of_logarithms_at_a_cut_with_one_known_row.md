# 1394　切口只读出一侧时，在对数上再作等比网格

2026-12-24 UTC · 手册第 2 问 · [正组合的切口](1387_adjacent_blocks_need_only_ratios_between_two_visible_row_growth_rates.md#main) · [未定切口](1391_preselecting_all_but_a_bounded_number_of_adjacent_coefficient_ratios.md#main) · [English proof](#english)

<a id="main"></a>

## 1　用得到的一侧给出起点

对重子表抽取的有序组，考虑一处块间切口，左右两行分别为 $U,V$，令 $S=V/U$。两侧标记为 $A,B$，其余切口的相邻系数比均已能预选。为了应用 1387，可以用任意有充分余量的中间门槛 $s$，目标系数比有两种写法：
$$
                \frac{U(A)}{V(B)}s
                =\frac{V(A)}{V(B)}\frac{s}{S(A)}
                =\frac{U(A)}{U(B)}\frac{s}{S(B)} .                 \tag{1}
$$
假设只读出右行 $V$，即预选函数 $W$ 在保留标号上满足 $c V/C\le W\le Cc V$，其中 $c>0$ 未知，$C$ 固定。则只需为 $\log(s/S(A))$ 提供一个候选。只读出左行时同时翻转行序和组序，改用 $\log(S(B)/s)$，最后将指数取负。

**引理。** 设任意先后两个不同组的任意标号 $x,y$ 满足
$$
             1<\log H<\log(S(y)/S(x))\le L, \qquad L\ge2 .          \tag{2}
$$
对每个固定正整数 $m$，若可预留足够多的组，则只须预选
$$
                   O_m\big(L^{1/m}\log(2L)\big)                    \tag{3}
$$
个数 $z$。有一份固定的槽位安排，使每对标记中至少一个候选
$$
                          \frac{W(A)}{W(B)}\exp(z)                  \tag{4}
$$
满足 1387 所需的比较条件。这里候选下标可随标记变，参考单形不变。只读左行时改用 $\exp(-z)$。预选数表仅依赖 $m,L$。

<a id="tel"></a>

## 2　连续增长量的连乘

用 $m+2$ 个依次出现的固定列 $W_0,\ldots,W_{m+1}$，相邻两列间都留足一整块及额外的空组。把右块安排在 $W_{m+1}$ 之后。令
$$
                  w_i=\log(S(W_{i+1})/S(W_i))\quad(0\le i\le m).
$$
因 $w_m/w_0>1/L$，至少有一个 $0\le i<m$ 满足
$$
                         w_{i+1}\ge L^{-1/m} w_i.                  \tag{5}
$$
把左块的全部槽位安排在 $W_i,W_{i+1}$ 之间。无论从该标记组取哪一列 $A$，都有
$$
      1<x=\log(S(W_{i+1})/S(A))<w_i,\qquad
                x+w_{i+1}=\log(S(W_{i+2})/S(A))\le L .
$$
区间 $[x,x+w_{i+1}]$ 的端点比至少为 $1+L^{-1/m}$。故从一开始、相邻倍数为 $1+L^{-1/m}$ 的等比序列，取至首次达到或超过 $L$，一定有一项落在此区间。项数满足 (3)。该项 $z$ 给出 $s=S(A)\exp(z)$，夹在 $S(W_{i+1})$ 和 $S(W_{i+2})$ 之间。整个左块在前，右块在后，余量至少为 $H$。由 (1)，(4) 与目标相差至多因子 $C^2$。若翻转，用原比值 $S$ 则 $s=S(B)\exp(-z)$。其他块可全部放在这段预留区外。$\square$

<a id="inverse"></a>

## 3　一个无须知道 $L$ 的反向说法

若给出任意 $T>1$ 和比值为 $1+\xi$ 的同类网格，$0<\xi\le1$，截到首次越过 $T$，则对于每个尝试位置 $i$，只有
$$
                        w_i>T\quad\text{或}\quad w_{i+1}<\xi w_i    \tag{6}
$$
才可能让网格对某一列 $A$ 失败。事实上若 $w_i\le T$，首个不小于 $x$ 的网格值至多为 $x+\xi x$，无须预先知道右端多大。特别地，若每个位置都失败且 $w_0,\ldots,w_{m-1}\le T$，则 $w_0>\xi^{-m}$。式 (6) 只排除这一份网格在全部位置均失败的情形，不能把任意增长量的上界自动设成输入项数的多项式。

<a id="english"></a>

## English proof

At a block cut write $U,V$ for its two rows, $S=V/U$ and $A,B$ for the left and right marks. The desired coefficient ratio at threshold $s$ is
$$
           U(A)s/V(B)=(V(A)/V(B))s/S(A)=(U(A)/U(B))s/S(B).
$$
Assume first that we have a reading $W$ of $V$ up to a common unit and a constant factor $C$. Suppose the logarithmic growth of $S$ between any two groups lies between $\log H>1$ and $L$. For each fixed integer $m\ge1$ it suffices to take $O_m(L^{1/m}\log(2L))$ possible values $z$ and use $(W(A)/W(B))\exp(z)$.

Reserve $m+2$ fixed columns $W_0,\ldots,W_{m+1}$ with enough room for a block between each consecutive pair. Put the right block entirely after this span. Set $w_i=\log(S(W_{i+1})/S(W_i))$. Since $w_m/w_0>1/L$, some $i<m$ satisfies $w_{i+1}\ge L^{-1/m}w_i$. Place the entire left block between $W_i$ and $W_{i+1}$. Then for every choice of $A$ the number $x=\log(S(W_{i+1})/S(A))$ lies between one and $w_i$. The interval $[x,x+w_{i+1}]$ contains a member of the geometric progression starting at one with ratio $1+L^{-1/m}$ and ending at its first value at least $L$. The number of terms is as claimed. Thus $s=S(A)\exp(z)$ lies between the ratios on $W_{i+1}$ and $W_{i+2}$. The two blocks are separated from these thresholds by factors at least $H$, and the actual coefficient ratio is accurate to a factor $C^2$. The references remain fixed for all choices. With only $U$ read, reverse both orders and use $\exp(-z)$ in the original formula. $\square$

For a grid of ratio $1+\xi$ truncated at the first value at least $T$, failure for some mark at position $i$ requires $w_i>T$ or $w_{i+1}<\xi w_i$. Indeed the first grid value at least $x$ is at most $x+\xi x$ when $w_i\le T$.
