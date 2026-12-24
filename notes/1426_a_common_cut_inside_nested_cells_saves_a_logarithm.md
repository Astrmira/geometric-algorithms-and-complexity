# 1426　嵌套小块共用分界，树分割费用降至对数与二重对数之比的平方

2026-12-24 UTC · 手册第 2 问 · [树问题](1420_from_spanning_bases_to_separating_cuts_in_a_tree.md#main) · [相邻高值块的计数](1425_charging_changes_between_consecutive_large_cells_along_parameter_paths.md#charge) · [English proof](#english)

<a id="main"></a>

## 1　树分割上界

**定理。** 对 1420 中任意有根森林及任意记录次序，$s\ge2$ 时
$$
           B(s)=O\left({\log^2(2s)\over(\log\log(4s))^2}\right).        \tag{1}
$$
无需增加对选权次序的假设。以下对数取二进。

序号树用 $K=2^k$ 叉，令
$$
 L=\lceil\log s\rceil,\quad k=\lfloor(\log L)/6\rfloor,
       \qquad H=\lceil L/k\rceil .
$$
只考虑足够大的 $L$，较小参数用 1421。补空位到 $K^H$，所有区间均先与原序号域相交再取值，包括截断单点以后。根深度为零，深度 $H$ 为单序号。对每一非叶块 $B$，称其 $K$ 个孩子为小块。令
$$
   m={q\over100 H},\qquad \delta={m\over k},\qquad
                   P=K^2m,\qquad A=4kP .                            \tag{2}
$$
于是 $A\le q/16$，并且
$$
           4A\,P/\delta=16k^2 K^4m=o(q).
                                                                        \tag{3}
$$

自下而上处理参数树，用 1425 的区间值。对固定分界 $t$，记 $D_t(J)$ 为在当前参数结点只放这个记号时，区间 $J$ 上的下降量。取所有非叶块内任意一串连续小块的并作为区间表 $\mathcal J$，允许重复。每个序号在表内出现不超过 $HK^2$ 次。

<a id="operations"></a>

## 2　两种操作

凡全序号区间的值仍至少为 $q$ 时，先检查能否用一个分界使
$$
                          \sum_{J\in\mathcal J}D_t(J)\ge P.          \tag{4}
$$
若能则放该记号。用区间表总值付费，整个参数森林至多放 $HK^2U/P=HU/m$ 个。

若 (4) 不成立，在每个 $V(B)\ge3q/4$ 的非叶块用 1425 的名单和下限 $b$。任何一串非高值小块的并，其值至多为
$$
                         b-A/2+kP\le b.                             \tag{5}
$$
确实，按小块数平衡二分，任一中分在这一子区间上损失小于 $P$，向下至多 $k$ 次。整块 $B$ 不可能没有高值小块。对每个相邻区间 $G$，(5) 保证 $V(G^\circ)\le b\le F_G$。若 $V(G)>F_G+m$，就按 1425 切开端块。每次至多两个记号，按该引理合计所有块只需
$$
                     O\big(HU/m+HKU/A\big)=O(HU/m)                 \tag{6}
$$
个记号。每次操作之后重新开始检查。只记入实际所做的操作，其他各块照常更新其分段。

<a id="descent"></a>

## 3　若两种操作都不能做

设 $V(B)\ge3q/4$。对一串连续小块 $J$ 和其中一个高值小块 $C$，令 $J_-$ 从 $J$ 左端到 $C$ 右端，$J_+$ 从 $C$ 左端到 $J$ 右端。两段均包含整个 $C$。定义
$$
                 g(J,C)=V(J)-\max\{V(J_-),V(J_+)\}.
$$
凡分界在 $C$ 内或恰在其边上，都有 $D_t(J)\ge g(J,C)$。

* 若有 $g(J,C)\ge\delta$，就向这个 $C$ 下降。由 1425，本步损失至多 $4A$。
* 否则，取高值小块中值最大者下降。本步损失至多 $3m$。证明如下。若有 $p$ 个高值小块，用其中一个把 $p+1$ 个首尾及相邻区间按数量尽量平分，左右两段共用该高值小块。在每段重复，深度至多 $\lceil\log(p+1)\rceil\le k+1$，故 $m+(k+1)\delta\le3m$。每次至多损失 $\delta$，终段是一个 $G$，值至多 $F_G+m$。如果最大高值尚小于 $b$，会有 $V(B)\le b+3m$，与 $b\le V(B)-A/2$ 矛盾。故有某个小块的值至少为 $V(B)-3m$。

从序号根开始，直到首次到达值小于 $3q/4$ 的块。因单点上界 $q/4$，必在 $H$ 步内停止。所有第一类下降所入小块嵌套，**同一个**分界可用来计入它们的全部 $g$。具体取最终小块右边界。有第一类下降时该边界可取在整个序号域内部，因为正 $g$ 要求 $C$ 的两边在 $J$ 中都非空。补空位不产生正下降量。每一层的区间在表中分别计数，由 (4) 的失败，第一类步数小于 $P/\delta$。

全程损失至多
$$
                     3Hm+4AP/\delta<q/4
$$
对充分大的 $L$ 成立。这与从至少 $q$ 降至小于 $3q/4$ 矛盾。因此每次需要操作时总有一种可做。两种计数都对任意有限操作前缀成立，所以算法终止。总量 $O(HU/m)=O(H^2 U/q)$ 即 (1)。$\square$

<a id="english"></a>

## English proof

Use binary logarithms. For sufficiently large $L=\lceil\log s\rceil$ set $k=\lfloor(\log L)/6\rfloor$, $K=2^k$ and $H=\lceil L/k\rceil$. Pad to a full $K$-ary label tree of height $H$. Evaluate every interval on its intersection with the original label domain, even after singleton caps. Use
$$
    m=q/(100H),\quad \delta=m/k,\quad P=K^2 m,\quad A=4kP.
$$
Then $A\le q/16$ and $4AP/\delta=16k^2K^4m=o(q)$.

At each parameter node add the profiles of the children, cap singleton values at $q/4$ and work until the full value is less than $q$. A cut replaces each interval value by the maximum of the values on its two sides. Take the multiset of all intervals made of consecutive children in every internal label block. The load at each label is at most $HK^2$. If a cut drops the sum over this list by at least $P$, make it. There are at most $HK^2U/P=HU/m$ such marks.

When no such cut exists, apply Note 1425 to each label block $B$ with value at least $3q/4$. Every run of nonhigh cells has value at most $b-A/2+kP\le b$, by balanced bisection and a loss below $P$ per step. Thus some cell is high. In the initial, intervening and final intervals $G$, the interior value is at most $b$. If $V(G)>F_G+m$, isolate the ends, using at most two cuts. Note 1425 bounds the total over all blocks by $O(HU/m+HKU/A)=O(HU/m)$. Recheck after each operation.

Suppose neither move is available while the full value is at least $q$. Descend in the label tree while $V(B)\ge3q/4$. For consecutive cells forming $J$ and a high cell $C$ in it, use the prefix and suffix $J_-,J_+$ both including $C$. If
$$
                V(J)-\max(V(J_-),V(J_+))\ge\delta,
$$
descend to that cell, losing at most $4A$. Any cut inside or at the boundary of this cell gives at least this drop on $J$.

Otherwise descend to a highest cell, losing at most $3m$. Indeed split the list of at most $K+1$ successive intervals $G$ into halves recursively at shared high cells. Their unions are consecutive cells and each split loses at most $\delta$ when following the larger value. After at most $k+1$ steps the value is at most the maximum of $b$ and the largest cell value, plus $m$. The floor cannot dominate since $b\le V(B)-A/2$ and $m+(k+1)\delta\le3m<A/2$.

Stop at the first value below $3q/4$, reached by the singleton cap. All cells entered in the first case are nested. One cut at the final cell's right boundary captures every certified drop, counting the interval once per level. A positive drop of this kind requires an interior cell, and padding contributes no drops. Hence fewer than $P/\delta$ steps were of the first kind. The total loss is at most $3Hm+4AP/\delta<q/4$, a contradiction. This proves termination and the bound
$$
             B(s)=O(H^2)=O\left({\log^2(2s)\over(\log\log(4s))^2}\right).
$$
