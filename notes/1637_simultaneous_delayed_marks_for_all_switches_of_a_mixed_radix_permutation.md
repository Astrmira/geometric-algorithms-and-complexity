# 1637　混合进制排列的全部局部标记共用每列五份预算

2026-12-25 UTC · 手册第 2 问 · [独立延后](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) · [排列耦合](1477_from_permutation_couplings_to_the_sharp_order_of_tree_marks_a_conditional_reduction.md) · [English proof](#english)

<a id="main"></a>
## 1　互补前缀

时间和高度从零编号，各为 $0,\ldots,n-1$。第 $j$ 个标号在时刻 $j$ 到达，高度为 $y_j$，各高度不同。标记只能沿时间向后移动，仍在原高度。收取标记的时刻没有总量限制。

写 $n=b_0\cdots b_{m-1}$，各进制至少为二。时间从高位到低位使用 $b_{m-1},\ldots,b_0$，高度反过来。取前 $m-r$ 位时间和前 $r$ 位高度，假定**每个组合恰有一个标号**，对 $0\le r\le m$ 成立。固定前 $m-r-1$ 位时间 $H$ 和前 $r$ 位高度 $L$，下一对数位在 $b_r$ 个标号上给出一个排列 $\pi$。每处的排列可独立变化。

在每处给一张非负表 $Q_{fu}$，行列和分别至多一。$f$ 是高度位，$u$ 是标记到达的时间位，要求 $u\ge\pi^{-1}(f)$。局部表可来自耦合，也可直接给出。

**定理。** 存在同一份延后标记，每个原标号用量至多五。对每一处及每个 $f,u$，时间以前缀 $Hu$ 开头、高度以前缀 $Lf$ 开头的格子得到的标记质量至少是 $Q_{fu}$。唯一放弃的是 $H$ 全零时 $\pi^{-1}(f)=0$ 这一行。预算与层数、进制和局部表无关。

## 2　预算为什么不随层数增加

时间前缀代表一段连续时间。对靠后的整段，取完全在它之前的一段同长时间作供给。互补前缀保证在供给段内，每个所需的高度前缀恰有一个原标号。把每处的表补成双随机表，按它分流后，每一处的下一层仍有各一单位。给每个标号记住原高度，最终时刻必在它之后。补出的质量不要求在每一位都向后。

最前面没有供给的部分需要单独处理。全零前缀以下只取下一位非零的原标号。前缀的数值为一时使用本段标号。其余按最高非零位是否为一分两类，分别使用一份和两份预算。下文逐类给出构造。

<a id="english"></a>
# Simultaneous delayed marks for all switches of a mixed radix permutation

**Abstract.** We realize local substochastic tables at all complementary prefixes of a permutation by one global measure, with at most five units per original column. The receiving times have no capacity constraint. Each supplied block starts later than its source block, so after that step we can route mass by completed doubly stochastic matrices. The cost does not grow with the number of digits.

## 1. Complementary prefixes

Use times and ordinates in $\{0,\ldots,n-1\}$, with one label $(j,y_j)$ at each time and each ordinate. A delayed mark uses mass of label $j$ at $(t,y_j)$ with $t\ge j$. This is the [delay convention](1547_permutation_couplings_are_equivalent_to_delaying_each_column_independently.md) with indexing starting at zero.

Write $n=\prod_{r=0}^{m-1} b_r$ with integers $b_r\ge2$. From most to least significant, time uses radices $b_{m-1},\ldots,b_0$, and ordinate uses $b_0,\ldots,b_{m-1}$. All words have leading zeros as needed. Assume the following condition.

* For every $0\le r\le m$, fixing the first $m-r$ time digits and the first $r$ ordinate digits specifies exactly one label.

At level $r<m$, fix the first $m-r-1$ time digits $H$ and the first $r$ ordinate digits $L$. Call this pair of prefixes a switch. Write $b=b_r$. The next time digit $d$ and the next ordinate digit $f$ are related by a permutation $f=\pi(d)$. Indeed fixing either digit specifies one label. The permutation can depend on both prefixes and on $r$. Conversely arbitrary choices at all switches give a permutation with the specified property. Starting with a time word, read its least significant digit first, using the remaining time prefix and the ordinate digits already obtained. This produces the ordinate, and the reverse procedure recovers the time. The procedures meet uniquely at any prescribed complementary prefixes.

Let $X(Hu)$ and $Y(Lf)$ be the intervals of times and ordinates beginning with the indicated words. At the switch prescribe an arbitrary nonnegative matrix $Q=(Q_{fu})$ with row and column sums at most one and
$$
                         Q_{fu}=0\qquad(u<\pi^{-1}(f)).
$$
All these data are fixed before making any marks.

**Theorem 1.** There is one measure $q$ of delayed marks, using at most five units of each label, with
$$
                   q\big(X(Hu)\times Y(Lf)\big)\ge Q_{fu}              \tag{1}
$$
simultaneously at every switch. We omit the requirement in the single row $f=\pi(0)$ if the integer represented by $H$ is zero, including the empty prefix.

## 2. Routing an entire time block

Take a time block $V$ given by fixing all digits at positions $s,\ldots,m-1$. Its number of times is $P_s=\prod_{r<s}b_r$. Suppose we may use one unit of each label from a strictly earlier block of the same kind and length. By the prefix condition the supply consists of one label at each ordinate prefix of length $s$.

Complete every matrix inside $V$ to a doubly stochastic matrix $\widehat Q$ by adding the product of the row and column deficits divided by their common sum, adding nothing for zero deficit. Starting at $r=s-1$ and working downwards, route the mass in a switch with ordinate prefix $Lf$ to time prefixes $Hu$ in proportions $\widehat Q_{fu}$. Every incoming prefix initially has one unit. At the next step each pair of complementary prefixes again receives one unit by the column sums. Split any mixed supply proportionally, retaining its actual ordinate throughout. After the last step the full time has been assigned.

Every mark is delayed since the source block lies entirely before $V$. At a switch, all mass sent through entry $(f,u)$ ends up in the rectangle of (1). This realizes (1) throughout $V$ in one pass. The cases $s=0$ require no routing.

## 3. Supplying all blocks

Read a prefix $H$ as an integer, including zero. First treat two types of switches directly.

* If $H=0$, take just those original labels there with digit $d>0$. For each such label send $Q_{\pi(d),u}$ to the last time of $X(Hu)$ for each $u$. This is feasible by the support condition. Each label is used at most once since $r$ is its highest nonzero time position.
* If $H=1$, do the same for all digits $d$. A contributing label has highest nonzero position $r+1$ and digit one there. Thus each label pays at most one additional unit.

Every other switch lies in a supplied block of the following two types. In the descriptions omit leading zeros above the specified leading position.

1. For each leading digit $c\ge2$ at position $s$ take the block with that leading digit and all lower digits free. Supply it from the block with leading digit $c-1$ at the same position. These source blocks are pairwise disjoint over all $s,c$.
2. For a leading one at position $s\ge1$ fix also the next digit $e$ at position $s-1$. Supply this block from the block with highest nonzero position $s-1$ and digit $\max(1,e)$ there. The two blocks have the same length and are in strict chronological order. The supply is used at most twice, because only $e=0,1$ share an image.

Indeed for $H\ge2$ with leading digit one there is at least one further digit already fixed in $H$. Thus the switch is inside a block of the second type. If its leading digit exceeds one it lies inside a block of the first type. Applying Section 2 and adding the budgets gives $1+1+1+2=5$. This proves (1). $\square$

The assertion is simultaneous. Summing local prescriptions over levels as separate expenditures would give no such constant bound. In later applications we sum (1) only over disjoint cells of one switch at a time.
