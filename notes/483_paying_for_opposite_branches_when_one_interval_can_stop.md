# 483　分裂时允许一个区间当场停止，余下项向对侧计费

2026-12-18 · [English proof](#english) · [二叉分裂](481_a_direction_incidence_bound_from_joint_rectangle_counts.md#opposite) · [每条基线的三份表](484_uniform_exception_lists_from_joint_counts_and_minimax.md#main)

<a id="main"></a>

## 1　带单个终止项的树

取实数 $z>0$，设
$$
           \eta=e^{-z/4},\qquad \beta=\frac{\log 2}{z},
           \qquad \gamma=10\beta e^z .
$$
有根有限树的每个节点 $v$ 给一个数 $m_v\ge1$，至多两个孩子。每个对象在树上沿一条根出发的路径走，在某节点停止。每节点至多一个对象停止，允许空节点。每个有孩子的节点给两个数 $p,q\in[0,\eta]$。走第一侧要求 $m_{\rm child}\le q m_v$，费用为 $p$。走第二侧要求 $m_{\rm child}\le p m_v$，费用为 $q$。可以只有一侧有孩子。停止没有费用。

**引理 1。** 记每个对象的总费用为 $c_i$。则
$$
          \sum_i e^{-\gamma c_i}\le 200m_{\rm root}^{\beta},
     \qquad
          \#\{i\}\le 200m_{\rm root}^{\beta}+\gamma\sum_i c_i .
                                                                    \tag{1}
$$
特别地，整条路径的累计费用参与筛选，单独一次分裂的高费用并不必然排除该对象。

<a id="sum"></a>

## 2　两个带权幂的和

断言
$$
                 q^\beta e^{-\gamma p}+p^\beta e^{-\gamma q}\le1.
                                                                    \tag{2}
$$
令 $x=e^z\max(p,q)$。若 $x\le1$，则两项各至多 $1/2$。否则左式至多 $x^\beta(1+e^{-10\beta x})/2$。写 $u=10\beta x$。若 $u\le2$，函数 $\log(2/(1+e^{-u}))$ 在 $[0,2]$ 的导数至少为 $1/(1+e^2)>1/10$，从而该函数值至少为 $\beta x\ge\beta\log x$。若 $u>2$，则
$$
       \log\frac{2}{1+e^{-u}}>\log\frac{2}{1+e^{-2}}
           >\tfrac34\log 2\ge\beta\log x
$$
用了 $x\le e^{3z/4}$。这证明 (2)。

从底向上证明，每个子树内从该根起算的指数和至多 $200m_v^\beta-8$。叶节点显然。对实际存在的孩子，记过边费用的指数权重之和为 $S$，权重各乘其对应环境比例上界的 $\beta$ 次幂后求和为 $T$，则
$$
                         T\le\min(1,2^{-1/4}S).
$$
新总和至多 $1+200m_v^\beta T-8S$。若 $S\ge9/8$，用 $T\le1$ 即够。若 $S<9/8$，则 $T<0.95$，且 $m_v^\beta\ge1$，也够。再用 $e^{-a}\ge1-a$ 得 (1)。$\square$

<a id="intervals"></a>

## 3　从不交区间得到这种树

给有限个两两不交的闭区间 $[l_i,r_i]$，允许单点。对每个至少有两个区间的子族，取全跨度 $D=\max r_i-\min l_i$。分别给左、右端点一个主格，均长至多 $D/2^{15}$。要求

1. 每个区间的两个端点中，至少一个落在对应主格；
2. 长度至少 $D/4096$ 的区间，两个端点都落在对应主格。

**引理 2。** 在每个这样的子族中，至多一个区间两端都落在主格。把它在当前节点停止。只落在左主格和只落在右主格的两群各为一个孩子，空群略去。左群、右群按哪个端点落在主格命名。没有长区间时，左群完全可能位于右群的右侧。每个非空孩子的全跨度至多 $D/2048$。左群每个右端点离右主格至少 $9D/10$，右群每个左端点离左主格也至少 $9D/10$。

**证明。** 若所有区间都短于 $D/4096$，左端同格的区间全跨度至多 $D/2^{15}+D/4096<D/2048$，右端同理。两群合盖全族，因此必都出现且无共同成员。全跨度迫使两群相距至少 $(1-2/2048)D$。计入主格宽度后仍大于 $9D/10$。

若有长区间 $I$，其两端都落在主格。任何在 $I$ 左边的区间右端不可能与 $I$ 右端同格，因而只能入左群，必短。右边同理。故 $I$ 唯一，其左右端点离全族相应极端都不超过 $D/2^{15}$，余下各群的跨度和距离均满足所述要求。$\square$

若只知道每个区间至少有一个端点落在**外部比例至多 $\eta$** 的主格，而长区间两端都满足这一加强条件，则每个分裂节点两边的外部比例其实都至多 $\eta$。在全短情形两群都用到，长区间情形由该区间本身给出。

<a id="english"></a>

## English proof

Fix $z>0$, $\eta=e^{-z/4},\ \beta=(\log 2)/z,\ \gamma=10\beta e^z$. Each node $v$ of a finite rooted binary tree has an ambient size $m_v\ge1$. Objects follow paths from the root, with at most one stopping at any node. Given $p,q\in[0,\eta]$ at an internal node, the first child has ambient ratio at most $q$ and passage cost $p$, the second ratio at most $p$ and cost $q$. Either may be absent. Stopping is free. If $c_i$ is the total cost of object $i$, then
$$
 \sum_i e^{-\gamma c_i}\le200m_{\rm root}^\beta,\qquad
 \#\{i\}\le200m_{\rm root}^\beta+\gamma\sum_i c_i.
$$

First, $q^\beta e^{-\gamma p}+p^\beta e^{-\gamma q}\le1$. For $x=e^z\max(p,q)\le1$ each term is at most $1/2$. Otherwise the sum is at most $x^\beta(1+e^{-10\beta x})/2$. At $u=10\beta x\le2$, $\log(2/(1+e^{-u}))\ge u/10\ge\beta\log x$ by its derivative on $[0,2]$. For $u>2$ the same function exceeds $\tfrac34\log 2\ge\beta\log x$ since $x\le e^{3z/4}$.

Induct on subtrees to bound the exponential sum starting at $v$ by $200m_v^\beta-8$. Leaves are immediate. Let $S$ sum the exponential edge weights for existing children, and $T$ sum these weights times the corresponding ambient ratio bounds to power $\beta$. Thus $T\le\min(1,2^{-1/4}S)$. The new sum is at most $1+200m_v^\beta T-8S$. For $S\ge9/8$ use $T\le1$, and otherwise $T<0.95$. This proves the induction. The second bound follows from $e^{-a}\ge1-a$.

**Interval form.** Take pairwise disjoint closed intervals, allowing singletons. In each subfamily of size at least two let $D$ be the full span. Give the left and right endpoints respective main cells of lengths at most $D/2^{15}$. Suppose each interval has at least one endpoint in its corresponding main cell and each interval of length at least $D/4096$ has both. Then at most one interval has both, and it may stop at this node. The terms left group and right group refer to the captured endpoints. With no long interval their spatial order may be reversed. The two groups with just one endpoint in its main cell have spans at most $D/2048$ each. Every right endpoint of the left group is at distance at least $9D/10$ from the right main cell, and symmetrically for the other group.

Indeed if all intervals are short, the intervals captured by either main cell span at most $D/2^{15}+D/4096<D/2048$. The two groups cover the full span, so both occur, are disjoint and are separated by at least $(1-2/2048)D$. This leaves the required margin even after including the cell width. If there is a long interval, both its endpoints are in the corresponding cells. Every interval to its left misses the right main cell, hence is short and captured on the left only. The other side is symmetric. The long interval is unique and its endpoints lie within $D/2^{15}$ of the two extremes. The same bounds follow. If each required endpoint is also required to belong to a main cell of outside fraction at most $\eta$, both cells have this property at each split, either by the two groups or by the long interval. $\square$
