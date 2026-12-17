# 311　固定叶序的树上，怎样给带权弦安排短路

2026-12-17 · [English proof](#english) · [手册第 7 问](151_handbook47_cuttings_and_exact_subdivisions.md) · [同边端点的合并](312_coalescing_chord_ends_along_polygon_sides.md#main)

<a id="main"></a>

## 1　一种与几何尺度无关的费用

在圆周上依次放 $k\ge3$ 个点。给每一无序点对一条权 $w_{ij}\ge0$ 的弦，允许零权。记
$$
 d_i=\sum_j w_{ij},\qquad
 X=\sum_{\{ij,ab\}\ \mathrm{交替}}w_{ij}w_{ab}.
$$
只计四个端点互异且沿圆周交替的无序弦对。树在圆盘内无交叉，叶子就是这些点，其他顶点度三。树边长都为一。

**定理 1。** 存在保持所给圆周次序的树 $T$ 满足
$$
 \boxed{\displaystyle
 \sum_{i<j} w_{ij}\,\operatorname{dist}_T(i,j)
 \le C\left(k+\sum_i d_i^{3/2}+X\right).}                         \tag{1}
$$
常数绝对。特别地，若各点恰是一条单位弦的端点，总路长为 $O(k+X)$。另一用法是把给定负载除以 $K>0$。还原后右边为 $C(Kk+K^{-1/2}\sum d_i^{3/2}+X/K)$。

每条树边分开圆周上的一个连续区间和它的补集。把穿过这次分隔的弦权加起来，称为此边的流量。总路长恰为全部树边的流量和。圆周次序不许重排。此处计给定弦的带权总量，未对任意单条新直线给出最大值界。

## 2　合并的规则

把相邻若干项合成一项，向外的权相加，内部的弦消去。新出现的交替各由旧的交替给出，故 $X$ 不增。若两个被并项各向并集外送出弦，且这两条弦原来交替，这一对的乘积必从 $X$ 中消失。以下的 $d_i,X$ 随当前表更新。用势
$$
                    P=\sum_i d_i^{3/2}+10^9 X .
$$

若表长至多三即可结束。有相邻两项度都不超过一时，先并这两项，费用及势的可能上涨都是 $O(1)$。否则，令 $\delta=10^{-4}$。在一份临时循环表中，只要仍有至少四项，且某项的度至多为两邻度中较小者的 $\delta$ 倍，就把该项从临时表划掉。**此时不改弦或度。** 留下项称代表，相邻代表间的原项叫间隙。若两代表度为 $a,b$，间隙内各项的度数和 $G$ 满足
$$
                         G\le2\delta\min(a,b).                  \tag{2}
$$
从空间隙归纳。划去度为 $s$ 的项时，新间隙质量至多 $(1+4\delta)s$，满足 (2)。间隙内不可能有相邻两项度都不超过一，故项数至多 $2G+1$。

隙内可以按项数平衡地二分，组成一棵有序二叉子树。每层的子区间度数和至多 $G$，所以内部树边流量总和是 $O(G\log(2+G))=O(1+G^{3/2})$。若只剩三个代表，先做各个间隙，再把至多六个根按环序连接，所需总量 $O(1+\sum d_i^{3/2})$，由末势支付。

<a id="choice"></a>

## 3　由分位数找到可以合并的一段

还有至少四个代表。每个代表的度都正，且至多有一邻的度大于自己的 $10^4$ 倍。对代表 $i$，从紧接它的原项开始向前读一圈，按发自 $i$ 的权取分位点 $f_i$，遇到累计权首次达到 $q_i d_i$ 的原项就停。规定
$$
 q_i=\begin{cases}
 1/2+6\delta&\text{若后一代表的度大于 }10^4 d_i,\\
 1/2-6\delta&\text{若前一代表的度大于 }10^4 d_i,\\
 1/2&\text{其余情形}.
 \end{cases}
$$
把圆周解开成周期表，$i<f_i<i+\text{周期长}$。走完一圈 $f_i$ 增加一个周期长，故有相邻代表 $i,j$，按前后顺序满足 $f_i<f_j$。把它们及中间间隙合并。设 $s=\min(d_i,d_j),\,B=\max(d_i,d_j),\,w=w_{ij}$，新度 $D$ 满足
$$
            B-s-G\le D\le B+s+G-2w.                            \tag{3}
$$

若同时有 $w<(q_i-3\delta)d_i$ 及 $w<(1-q_j-3\delta)d_j$，从 $i$ 发往 $(j,f_i]$ 的权至少 $\delta d_i$，从 $j$ 发往 $[f_j,i+\text{周期长})$ 的权至少 $\delta d_j$。这是因为两端的间隙各排除至多 (2) 的质量，且两份尾部质量都包含分位点处的权。两组弦两两交替，端点均在并集外。故 $X$ 至少下降 $\delta^2 sB$。当 $B\ge1$ 时，$D^{3/2}-B^{3/2}\le3s\sqrt B$，而交替项节省至少 $10sB$。

否则至少一个门槛达到。分两种情形。

- 若 $B\le10^4s$，则 $w\ge(1/2-9\delta)s$，$D\le B+20\delta s$。由中值定理 $D^{3/2}-B^{3/2}\le0.31s^{3/2}$。
- 若 $B>10^4s$，较大端不可能用 $w\le s$ 达到自己的门槛。较小端朝着大端的分位量增加了 $6\delta$，故 $w\ge(1/2+3\delta)s$，$D\le B-4\delta s$。

因此 $B\ge1$ 时有统一的势降
$$
                     P_{\rm old}-P_{\rm new}\ge c\,s\sqrt B      \tag{4}
$$
供某个绝对 $c>0$。若 $B<1$，本次势的上涨及费用均有常数界。所有合并共不足 $k$ 次。

## 4　大度一端不能逐次收钱

先保留合并记录。对每个出现过的区间，所有从中出去的弦权就是其合并时的度，和后来怎样合并无关。$B\ge1$ 且 $B\le10^4s$ 时，(4) 支付两端与间隙的连接、隙内的二分及新度 $D$，连同每次 $O(1)$ 的预算已足够。其余需要专门处理的是 $B\ge1,\ B>10^4s$ 的合并。这时把较小端和间隙先合为一棵侧树，费用 $O(1+s^{3/2})$ 可付，侧树对外度至多 $(1+2\delta)s$。暂时不沿大端逐次收费。

在这些合并中，只从大端向合并结果连箭头。得到互不分支的链。每条链的起点是原项，或不由这种合并产生的项。所有起点度数和已由初始预算及上段支付。一个中间项即使作为另一条链的小端，也只按小端使用一次。

在链上分段。以当前大端度 $b\ge1$ 开始，依次纳入后续合并，直到小端度数之和 $S$ 首次达到 $b/4$ 或链走完。由 (2)–(3)，每步大端度变动不超过 $(1+2\delta)s$，最后一次的 $s$ 又小于当时大端度的 $\delta$ 倍。故全段大端度都在 $[b/2,2b]$，$S\le b/3$。

保留原来的起始子树。所有左添的侧树在其左、所有右添的在其右，保持最终次序。左右各自按棵数平衡地二分，最后连接这至多三部分。若本段添了 $h$ 棵，所需新流量至多
$$
      O\big(b+S\log(2+h)\big)
           =O\big(b+S\sqrt b+h\big).
$$
确实 $\log(2+h)\le\log(2+b)+h/b$。这里二分只对侧树做，起始大端没有放进二分。$S\sqrt b$ 由 (4) 支付。每段的 $b$ 由链起点或前一完整段支付，因为前一段若完整，其小端和至少为其起点度的四分之一，且两段起点度相差至多两倍。全部的 $h$ 之和至多为 $k$。

重新连接保持每段合成的叶集合，且保持环序。对所有链作这种替换，最后将根处的二度点消去即可。内部子树的费用不因外面的重接改变。把 (4) 求和，并计入每次有界的势上涨和末势，得到 (1)。$\square$

[整数核验](../experiments/verify_weighted_chord_routing.py)在 34,286 份有序表上检查分位点合并、交替费用与重接前后的叶序，并独立按树边和按端点对计算总路长。最长的一条大端链有 45 步。这些有限核验不用于推出 (1)。

<a id="english"></a>

## Routing weighted chords on a tree with fixed cyclic leaf order

For $k\ge3$ terminals on a circle, let $w_{ij}\ge0$ be demands on unordered pairs, $d_i=\sum_j w_{ij}$ and $X$ the sum of the products over unordered pairs of chords with four alternating ends. There is a plane tree in the disk with these leaves in order and all internal degrees three such that
$$
         \sum_{i<j}w_{ij}\operatorname{dist}_T(i,j)
              =O\left(k+\sum_i d_i^{3/2}+X\right).
$$
A tree edge costs the weight separated by it. The sum of these costs is the left side.

**Proof.** Contract consecutive intervals, adding outgoing weights and dropping internal demands. Every alternating pair in a quotient lifts to alternating pairs, so $X$ cannot grow. Use the potential $P=\sum_i d_i^{3/2}+10^9 X$. When at most three items remain, connect them directly. Contract any adjacent pair of degrees at most one at bounded cost and bounded potential increase.

Otherwise temporarily strike out items of degree at most $\delta=10^{-4}$ times the smaller neighboring degree while at least four items remain. Degrees and demands are unchanged during this selection. The gap between surviving neighbors of degrees $a,b$ has total degree $G\le2\delta\min(a,b)$. Indeed removing degree $s$ creates a gap of mass at most $(1+4\delta)s$. Since no two consecutive original items both had degree at most one in this step, a gap has at most $2G+1$ items. A balanced ordered binary tree on the gap costs $O(G\log(2+G))$, by summing at most $G$ outgoing weight per level. With three survivors, form the gap trees and connect at most six roots in order at total cost $O(1+\sum_i d_i^{3/2})$, using the final potential.

With at least four survivors, all have positive degree. Each has at most one surviving neighbor heavier by a factor greater than $10^4$. From survivor $i$ scan all original items forward starting immediately after $i$. Stop at the first item $f_i$ where the cumulative demand from $i$ reaches $q_i d_i$. Use $q_i=1/2$, increased by $6\delta$ if the next survivor is that heavy neighbor and decreased by $6\delta$ if it is the preceding one. Unroll the cyclic list with period $p$. As $f_{i+p}=f_i+p$, consecutive survivors $i,j$ exist with $f_i<f_j$. Contract them and their intervening gap. Write $s,B$ for their smaller and larger degrees, $w=w_{ij}$ and $D$ for the resulting degree. Then
$$
              B-s-G\le D\le B+s+G-2w .
$$

If $w<(q_i-3\delta)d_i$ and $w<(1-q_j-3\delta)d_j$, at least $\delta d_i$ goes from $i$ to $(j,f_i]$ and at least $\delta d_j$ from $j$ to $[f_j,i+p)$. In both estimates include the quantile atom and discard weight to the neighbor and the gap. These two sets cross completely and the crossings vanish. For $B\ge1$ the saving $10sB$ exceeds the possible increase $D^{3/2}-B^{3/2}\le3s\sqrt B$.

If either test fails and $B\le10^4s$, then $w\ge(1/2-9\delta)s$ and $D\le B+20\delta s$. The increase above $B^{3/2}$ is at most $0.31s^{3/2}$. If $B>10^4s$, only the test at the smaller end could have failed. Its quantile was biased toward the larger end, so $w\ge(1/2+3\delta)s$ and $D\le B-4\delta s$. Thus for $B\ge1$ the potential decreases by at least $c s\sqrt B$ for an absolute $c>0$. For $B<1$ both the cost and any increase are bounded.

With $B\ge1$ and $B\le10^4s$ the decrease plus constant credit pays for the gap tree, the join and the new degree. For $B\ge1$ and $B>10^4s$, form a side tree from the gap and the smaller end at cost $O(1+s^{3/2})$. Its outgoing weight is at most $(1+2\delta)s$. To avoid paying for the large end repeatedly, trace chains from larger children to their parents for these joins only. The sum of starting degrees is covered by the initial budget and the other kinds of joins.

Start a block at degree $b$ and stop when the sum $S$ of smaller degrees first reaches $b/4$, or at chain end. Every change is at most $(1+2\delta)s$ and the last addition has $s<\delta B$. Hence the larger degrees throughout lie in $[b/2,2b]$ and $S\le b/3$. Keep the starting tree intact. Combine all side trees added on the left by a balanced binary tree in their final order, and do the same on the right. Join these at most three trees. For $h$ additions this costs $O(b+S\log(2+h))=O(b+S\sqrt b+h)$ since $\log(2+h)\le\log(2+b)+h/b$. The drops cover $S\sqrt b$. Cover $b$ by the starting degree or the preceding completed block, whose initial degree was within a factor of two and whose smaller degrees summed to at least a quarter of that initial degree. The sum of the $h$ is at most $k$. This reassembly preserves the interval of each block and changes no costs internal to attached subtrees. Suppressing any final degree-two root and telescoping proves the result. $\square$
