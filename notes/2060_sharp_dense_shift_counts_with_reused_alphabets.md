# 2060　原位与移后位共用值集时，接近全数平移的精确计数

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [固定比例](690_the_seven_fourths_exponent_for_four_translated_positions.md#main) · [分别计数](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) · [单集判据](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [有限核验](../experiments/handbook_20261223/reused_alphabets_and_mixed_resampling.py) · [English proof](#english)

<a id="main"></a>

## 1　两种取值限制的差别

给实数集 $I_0,\ldots,I_{r-1}$，各有至多 $K$ 个元素。取 $x_i\in I_i$，要求至少有 $M$ 个不同的 $v$ 满足所有 $x_i-v\in I_i$。固定 $r\ge2$ 及非零整数 $\alpha_i$，记
$$
 F(x)=\sum_i\alpha_i x_i,\qquad c=\sum_i\alpha_i,\qquad s=K-M .
$$
取不同 $F$ 的最大个数，记为 $A_\alpha(K,M)$，其中 $K\ge M\ge1$ 为整数。再记
$$
 L=\max_{0\le i<r}\sum_{j=1}^{r-1}|\alpha_j-c\,\mathbf1_{i=j}|,\qquad
 B=\max(2,L+|c|).
$$

**定理。** 若 $4Bs\le M$，则
$$
            A_\alpha(K,M)\asymp_{\alpha}
           \begin{cases}
              K+s^{\,2-1/r},&c\ne0,\\
              1+s,&c=0 .
           \end{cases}                                               \tag{1}
$$
下界允许 $I_i$ 全是同一个整数集。对 $(-1,1,1,1)$ 有 $L=3,\ B=5$，故 $20s\le M$ 时答案为
$\Theta(K+s^{7/4})$。若每个原位与移后位可以分用两套各有 $K$ 个值的集合，[2054](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main) 给出 $\Theta(K(s+1)^{3/4})$。

[690](690_the_seven_fourths_exponent_for_four_translated_positions.md#main) 在 $M/K$ 为固定正比例且小于一时给出了两列与四列的主幂。本篇在接近一的范围内给出常数倍结果，包括比例随 $K$ 变化的情形。

## 2　只用一列的近似周期

每个输出选一条记录。若非空，按一条参考记录把第 $j>0$ 列及其值集整体减去该记录的 $x_j-x_0$，$F$ 只平移常数。以下用调整后的值。置 $D=I_0$。参考记录保证
$|I_i\cap D|\ge M$，所以 $|I_i\setminus D|\le s$。按 [2054 式 (3)](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#main)，每条记录均有
$$
 x_j-x_0\in E=E_{2s}(D),\qquad
 F-cx_i\in LE\quad(0\le i<r).
$$
$E$ 关于零对称，$nE$ 表示 $n$ 重和集。若 $4ns\le M$，则
$$
           nE\subset E_{2ns}(D),\qquad |nE|\le8ns+1.                \tag{2}
$$
这已经给出 $c=0$ 的上界。$s=0$ 时 $E=\{0\}$，以下设 $s\ge1,\ c\ne0$。

还要用一条局部计数。若剩余记录的每列各只用至多 $b$ 个值，令 $H=|BE|$，则记录数至多
$$
                              r b H^{1-1/r}.                         \tag{3}
$$
只要某一列 $i>0$ 有至少 $H^{1/r}$ 个在用值落在 $a+E$ 内，就删去这一列使用这些值的记录。输出落在 $ca+BE$，所以每次至多删 $H$ 条。其余记录固定 $x_0$ 后每列有少于 $H^{1/r}$ 种选择。和 2054 一样相加即得 (3)。

## 3　和集增长慢与快的两种情形

令 $N$ 为满足 $4BNs\le M$ 的最大 $B$ 的非负整数次幂。依次对 $n=1,B,\ldots,N$ 找第一个
$$
                            |BnE|\le B^3|nE|.                        \tag{4}
$$
若不存在，取 $n=N$。在两种情形下均有
$$
                             H\le C_B s/n^2.                         \tag{5}
$$
$n=1$ 时用 (2)。若 $n=B^j>1$，前面诸比值均大于 $B^3$，故
$|nE|\ge B^{3(j-1)}|BE|$，再用 (2) 即得。

若找不到 (4)，将 (5) 代入 (3) 并取 $b=K$。因 $N>M/(4B^2s)$ 且 $2(1-1/r)\ge1$，得到 $O_\alpha(s^{2-1/r})$。

若找到 (4)，称 $x\in D$ 合格，当至少一半 $t\in nE$ 满足 $x+t\in D$。每个 $t$ 至多排除 $2ns$ 个 $x$，故 $D$ 内至多 $4ns$ 个值不合格。对记录中任意一个合格的 $x_i$，有至少 $|nE|/2$ 个不同的有序对
$$
           (y,w)=(x_i+t,F-c(x_i+t))\in D\times BnE .
$$
这里 $L+|c|n\le Bn$。有序对确定 $F=cy+w$，因此含合格值的记录总数至多 $2K|BnE|/|nE|\le2B^3K$。

没有合格值的记录每列最多用 $b=4ns+s$ 个值。代入 (3)、(5) 后为
$O_\alpha(s^{2-1/r}n^{-1+2/r})=O_\alpha(s^{2-1/r})$。这就给出 (1) 的上界。这里先前增长太快带来的 $n^{-2}$ 正好足以支付不合格值的数量。

## 4　同一个整数集上的构造

$c\ne0$ 时取 $K$ 个整数，所有列相同的记录已经给 $K$ 个值。$c=0$ 时至少有一个输出。以下可设 $s$ 足够大，令 $Q$ 是 $|\alpha_i|$ 的最小公倍数，取
$$
 d=\lfloor(s/(8Qr))^{1/r}\rfloor,\qquad J=3Qd^r .
$$
$c\ne0$ 时取 $q=\lfloor s/(2rd)\rfloor$，$c=0$ 时取 $q=1$。用 $0\le e<q$ 及独立数字 $0\le a_i<d$，置
$$
         x_i=Je+(Q/\alpha_i)d^i a_i,\qquad
         v=Je-Qd^r-j,\quad 0\le j<M .
$$
公共集合收下所有原位的值和整数区间 $[0,M+2Qd^r-1]$。区间容纳全部移后值，集合大小至多 $qrd+M+2Qd^r\le K$。输出为 $cJe+Q\sum_i d^i a_i$，共 $qd^r$ 个不同值。两种情形分别给 $\gg_\alpha s^{2-1/r}$ 和 $\gg_\alpha s$。与简单构造取较大者即得结论。

---

<a id="english"></a>

# Sharp dense-shift counts when each slot reuses its alphabet

## 1　Two alphabet conventions

Take real sets $I_0,\ldots,I_{r-1}$ of size at most $K$ each. A record has $x_i\in I_i$ and at least $M$ distinct shifts $v$ with $x_i-v\in I_i$ for every $i$. Fix $r\ge2$ and nonzero integers $\alpha_i$. Put
$$
 F(x)=\sum_i\alpha_i x_i,\qquad c=\sum_i\alpha_i,\qquad s=K-M .
$$
Let $A_\alpha(K,M)$ be the largest number of distinct outputs for integers $K\ge M\ge1$. Define
$$
 L=\max_{0\le i<r}\sum_{j=1}^{r-1}|\alpha_j-c\,\mathbf1_{i=j}|,\qquad
 B=\max(2,L+|c|).
$$

**Theorem.** For $4Bs\le M$,
$$
            A_\alpha(K,M)\asymp_{\alpha}
           \begin{cases}
              K+s^{\,2-1/r},&c\ne0,\\
              1+s,&c=0 .
           \end{cases}                                               \tag{1}
$$
All $I_i$ may be the same integer set in the lower bound. For $(-1,1,1,1)$ one has $L=3,\ B=5$. Thus the answer for $20s\le M$ is $\Theta(K+s^{7/4})$. With two separate alphabets of size $K$ at each original and translated position, [2054](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#english) gives $\Theta(K(s+1)^{3/4})$.

[690](690_the_seven_fourths_exponent_for_four_translated_positions.md#english) gives the leading exponents for two and four slots at a fixed ratio $M/K$ in $(0,1)$. Here the estimate is up to constants for ratios close to one and allows the ratio to vary.

## 2　Approximate periods from one slot

Choose one record per output. If the list is nonempty, subtract $x_j-x_0$ of a reference record from each column $j>0$ and its alphabet. This translates $F$ by a constant. Use the adjusted coordinates below. Let $D=I_0$. The reference record gives $|I_i\cap D|\ge M$, so $|I_i\setminus D|\le s$. By (3) of [2054](2054_the_sharp_order_for_four_columns_with_few_extra_values.md#english), every record satisfies
$$
 x_j-x_0\in E=E_{2s}(D),\qquad
 F-cx_i\in LE\quad(0\le i<r).
$$
The set $E$ is symmetric and $nE$ denotes the $n$-fold sumset. If $4ns\le M$, then
$$
           nE\subset E_{2ns}(D),\qquad |nE|\le8ns+1.                \tag{2}
$$
This proves the upper bound when $c=0$. At $s=0$ we have $E=\{0\}$. Assume $s\ge1,\ c\ne0$ from now on.

We also need a local count. If each slot uses at most $b$ remaining values, put $H=|BE|$. The number of remaining records is at most
$$
                              r b H^{1-1/r}.                         \tag{3}
$$
Whenever a slot $i>0$ has at least $H^{1/r}$ active values in a translate $a+E$, delete all records using those values there. Their outputs lie in $ca+BE$, so at most $H$ records are deleted per step. Afterward, for fixed $x_0$ each other slot has fewer than $H^{1/r}$ choices. Sum as in 2054 to get (3).

## 3　Slow and fast growth of the sumsets

Let $N$ be the largest nonnegative integral power of $B$ satisfying $4BNs\le M$. For $n=1,B,\ldots,N$ look for the first
$$
                            |BnE|\le B^3|nE|.                        \tag{4}
$$
If none exists take $n=N$. In either case,
$$
                             H\le C_B s/n^2.                         \tag{5}
$$
For $n=1$ use (2). For $n=B^j>1$ all prior ratios exceeded $B^3$, giving $|nE|\ge B^{3(j-1)}|BE|$. Apply (2) again.

If (4) never holds, substitute (5) into (3) with $b=K$. Since $N>M/(4B^2s)$ and $2(1-1/r)\ge1$, this gives $O_\alpha(s^{2-1/r})$.

Otherwise call $x\in D$ good if at least half the $t\in nE$ have $x+t\in D$. Each $t$ excludes at most $2ns$ values, so at most $4ns$ elements of $D$ are bad. If any $x_i$ in a record is good, there are at least $|nE|/2$ different pairs
$$
           (y,w)=(x_i+t,F-c(x_i+t))\in D\times BnE
$$
since $L+|c|n\le Bn$. Each pair determines $F=cy+w$. The number of records with a good entry is therefore at most $2K|BnE|/|nE|\le2B^3K$.

The records with no good entry use at most $b=4ns+s$ values per slot. By (3) and (5) they number
$O_\alpha(s^{2-1/r}n^{-1+2/r})=O_\alpha(s^{2-1/r})$. This proves the upper bound. The factor $n^{-2}$ due to previous fast growth pays for the number of bad values.

## 4　A construction in one integer set

For $c\ne0$, take $K$ integers and use diagonal records to give $K$ outputs. For $c=0$ at least one output is available. For large $s$, let $Q$ be the least common multiple of the $|\alpha_i|$ and take
$$
 d=\lfloor(s/(8Qr))^{1/r}\rfloor,\qquad J=3Qd^r .
$$
Take $q=\lfloor s/(2rd)\rfloor$ if $c\ne0$, and $q=1$ otherwise. Use $0\le e<q$ and independent digits $0\le a_i<d$ to set
$$
         x_i=Je+(Q/\alpha_i)d^i a_i,\qquad
         v=Je-Qd^r-j,\quad 0\le j<M .
$$
Put all original readings and the integer interval $[0,M+2Qd^r-1]$ in the common alphabet. The interval contains all translated readings and the size is at most $qrd+M+2Qd^r\le K$. There are $qd^r$ distinct outputs $cJe+Q\sum_i d^i a_i$, giving $\gg_\alpha s^{2-1/r}$ and $\gg_\alpha s$ in the respective cases. Take the better of this and the elementary example.
