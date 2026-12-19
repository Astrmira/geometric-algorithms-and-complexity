# 803　两极值分居两半就对分，同在一半就取走靠内的一列

2026-12-19 · [English proof](#english) · [两端重用](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#main) · [一次读两端](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#main) · [夹层](804_lowering_through_an_arbitrary_common_band_to_the_original_column_graphs.md#main)

<a id="main"></a>

## 1　一棵只看列区间的树

取一列序列，每项带有区间 $[a_i,b_i)$，全序列有公共行。对子串 $X$ 用 802 的 $s_X=\max_X a_i$ 和 $t_X=\min_X b_i$，各指定一列达到，允许相同。并列时任意选。下面构造树，并给每个节点一段计数用的连续子串 $H_X$，$h_X=|H_X|$。

* 单项是叶，$H_X=X$。
* 否则分成左 $\lfloor |X|/2\rfloor$ 项和其余右半。两份指定列分居两半时，令这两半为孩子，$H_X=X$。
* 两份同在一半时，从该半的外端向内走，取到两份中较远的那列 $u$ 为止。刚走过的含 $u$ 的一段为 $H_X$。取走 $u$，对其左、右两串非空者递归，另把 $u$ 本身作为单项叶。空串一律略去。

在最后一种分法中，外面的一串宽 $h_X-1$，里面的一串可任意长。计数段始终包含两个指定列。对每个孩子 $Y$，从 $[s_X,t_X]$ 扩大到 $[s_Y,t_Y]$ 时，满足下列两项之一。

1. 两区间共用至少一端。
2. $Y$ 与 $u$ 紧邻，$u$ 达到母区间的一个端点。先保留该端点，只改另一头。再改这个端点。

确实对分时每个孩子都含有一份指定列。取出单项 $u$ 时它也自带一端，其余孩子紧邻它。这是仅需一次临时改端的原因。

<a id="bins"></a>

## 2　只按走过的较短一段分档

**引理 1。** 对任意一条原列 $i$ 和一档 $2^l\le h_X<2^{l+1}$，有 $i\in H_X$ 的节点至多常数个。因而给定 $M$ 条原列分成的若干条序列，该档节点总数为 $O(2^{-l}M)$。

**证明。** 固定 $i$。所有有关节点都在一条祖先链上。在一次对分后含 $i$ 的下一子串宽至多 $\lceil h_X/2\rceil$。在取走单项的一步，若 $i\in H_X$，下一子串宽至多 $\max(1,h_X-1)$，因为 $i$ 不在可任意长的那一串。由此本档第一次计入以后，下一子串宽严格小于 $2^{l+1}$。若此后又有同档取走单项的一步，则其 $h$ 至多为当前宽度的一半上取整，即至多 $2^l$。在该步之后宽度降到 $2^l$ 以下，除非是单项叶。若是对分，下一宽度至多 $2^l$，再有一个非叶步骤就降到 $2^l$ 以下，$l=0$ 时只可能再有单项叶。中间未计入的步骤只减小宽度。故有统一常数界。按 $i$ 加总得第二项。$\square$

在一批列序列中每条原列使用至多固定次数时，两式同样成立，常数相应放大。无需把树的真正高度限制为对数。

<a id="sum"></a>

## 3　全体节点的价格

给 782 的长列任取一批这种序列，每条原列用有界次。允许看全部样本再选。用真实的完整行区间构树。
则存在绝对常数 $c>0$ 使
$$
       \boxed{\displaystyle
       \mathbb E\sum_X
       \exp\!\big(c(x_X+\omega(V_X)+D_{i(X)}+D_{j(X)})\big)
                      =O(N).}                                    \tag{1}
$$
其中 $D$ 用 802 的价格，$i(X),j(X)$ 是两份指定列。对分节点用 802 的全宽，取走单项的节点用其所处一端的 $h_X$。

**证明。** 两份价格之和记 $B_X$。引理 1 及 802 给出
$$
       \mathbb E\sum_{X\text{ 在第 }l\text{ 档}}e^{c_0 B_X}
                        =O(N),\qquad
       \mathbb E\#\{X\text{ 在第 }l\text{ 档}\}=O(2^{-l}N).
$$
第二式用原列总数的期望为 $O(N)$。由 802，(1) 括号内不超过 $2B_X+C(l+1)$。取 $4c\le c_0$ 且 $cC<(\log 2)/4$，在样本及节点的联合测度上用柯西不等式。第 $l$ 档至多 $C' N 2^{-l/4}$。求和即得。$\square$

若在任一端按固定方向逐列取出，极值列可以在许多步骤中反复出现。这里一次不平衡取列后，两个指定位置都落在小的一侧或被取走。

<a id="english"></a>

## English proof

### 1. A tree of intervals

Let the columns have intervals $[a_i,b_i)$ with a common row. In each contiguous subarray $X$, choose columns attaining $s_X=\max_X a_i$ and $t_X=\min_X b_i$. Ties are arbitrary and the two choices can coincide. Construct a tree and an accounting interval $H_X$ of length $h_X$ at each node.

* A single column is a leaf with $H_X=X$.
* Otherwise divide into the left $\lfloor |X|/2\rfloor$ columns and the right remainder. If the two designated columns are in different halves, recurse on the halves and set $H_X=X$.
* If both are in one half, walk from its outside end up to and including the farther designated column $u$. Take this walked interval as $H_X$. Remove $u$, recurse on the two nonempty sides when present, and include $u$ as a singleton leaf.

In the last case the outside part has width $h_X-1$, whereas the inside part can be arbitrarily long. Both designated columns always belong to $H_X$. For every child $Y$, the enlargement from $[s_X,t_X]$ to $[s_Y,t_Y]$ has at least one common endpoint, or $Y$ is adjacent to the removed column attaining one old endpoint. In the latter case retain that endpoint while changing the other, then change the retained endpoint. Indeed each half in a bisection retains one designated column, as does the removed singleton itself.

### 2. Bins by accounting length

**Lemma 1.** A fixed column belongs to $H_X$ for only boundedly many nodes in any bin $2^l\le h_X<2^{l+1}$. Thus for sequences with $M$ columns in total the bin has $O(2^{-l}M)$ nodes.

**Proof.** Follow the ancestor chain of the column. After a contributing bisection the next width is at most $\lceil h_X/2\rceil$. After a contributing removal the next width is at most $\max(1,h_X-1)$, since the column cannot be in the unbounded part. After the first contribution the width is strictly below $2^{l+1}$. A subsequent contributing removal then has accounting length at most $2^l$ and leaves width below $2^l$ or a singleton leaf. A subsequent bisection leaves width at most $2^l$, and one further nonleaf step reduces it below $2^l$ for $l>0$. For $l=0$ only the singleton leaf can follow at width one. Intervening steps only decrease the width. Sum this uniform multiplicity over columns. $\square$

Bounded reuse of original columns multiplies the bounds by a constant. There is no assumption on total tree depth.

### 3. Summing over nodes

Take any such family in the output of 782 with bounded reuse of original columns, possibly chosen after sampling. Use the full true intervals. For the prices of 802 and the chosen columns $i(X),j(X)$,
$$
 \mathbb E\sum_X
 \exp\!\big(c(x_X+\omega(V_X)+D_{i(X)}+D_{j(X)})\big)=O(N)
$$
for an absolute $c>0$. Use full width in 802 for a bisection and the corresponding outside length for a removal.

**Proof.** Put $B_X=D_{i(X)}+D_{j(X)}$. Lemma 1 and 802 give
$$
 \mathbb E\sum_{X\text{ in bin }l}e^{c_0B_X}=O(N),\qquad
 \mathbb E\#\{X\text{ in bin }l\}=O(2^{-l}N)
$$
using the expected $O(N)$ original columns. The expression multiplied by $c$ is at most $2B_X+C(l+1)$ by 802. Choose $4c\le c_0$ and $cC<(\log 2)/4$. Cauchy–Schwarz on the joint counting and probability measure bounds the bin by $C'N2^{-l/4}$. Sum over bins. $\square$

After an unbalanced removal both designated positions are either in the shorter outside part or removed. This prevents the repeated charge possible with peeling always from one prescribed end.
