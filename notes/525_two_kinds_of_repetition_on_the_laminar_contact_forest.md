# 525　同弦与同组的重现走向不同树枝

2026-12-18 · [English proof](#english) · [连续串](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record) · [同组退出](518_expiration_and_nesting_in_the_inner_zone_of_convex_graphs.md#main) · [单组可无界重现](519_one_endpoint_group_can_recur_with_arbitrarily_many_prior_and_later_uses.md#main)

<a id="main"></a>

## 1　可有任意长的包含链

沿用 517–518 的一般位置和名单约定，$2\le f''\le2M$，$K=256M^2$。每个非空名单选一个接触 $t$，记
$$
             A_t=\max_{h\in S(t)}a_h,\qquad I_t=(A_t,t).
$$
按包含取森林，根在外侧。518 §4 已证明这些区间层流。叶的秩为零。内部结点取子结点的最大秩，若至少两个孩子达到这个最大值就再加一。这是 Horton–Strahler 数从零计起的约定。空林秩也取零。令 $h_+$ 为最大秩，对横轴反射后用相同接触取 $h_-$。

**定理 1。** 整个内区的复杂度为
$$
                         O_M\big(n(1+h_++h_-)\big).                 \tag{1}
$$
计算每个方向的秩时，可以仅留下该方向有内部记录的接触，按包含重新取森林。也可只留第 2 节删减后还有记录的接触。特别是，即使树高和每个结点的孩子数都不受限，只要两个方向的秩有界，就有线性界。

此界和一般三阶序列界可以取小。任意森林的秩可达对数级，故 (1) 还没有给出一般线性界。第 4 节给出一个能逐棵树优化的版本。

<a id="fork"></a>

## 2　两个后继的交叉次序

只写一个方向。内部记录 $e$ 是接触 $t$ 处的 $k\to j\to i$，进入位置 $y$，$d=y-a_j$。依 518 先在每个中心 $j$ 删去末两条记录。保留原序号，用序号模四区分颜色。同色内把端点对 $(a_j,a_k)$ 用 510 引理 2 分组。组名包含颜色。每组删去第一条。记录的总删减费用为 $O(n)$，因为原来就只有 $O(n)$ 个组。以后仅在剩下的记录中找后继。

写 $I(e)=I_t$。若有同组下一条，用 $g(e)$ 表示，并写 $G(e)=I(g(e))$。若有同一中心同色的下一条，写成 $p(e)$。所有后继按接触坐标递增取。由 518 定理 1，同组记录的接触互异，留下来的每条都有 $t-a_j>100d$。

**引理 2。** 只要 $G(e)$ 有定义，便有
$$
 I(e)\subsetneq G(e),\qquad
 a_j+0.8d<\inf G(e)\le A_t<t<b_j<\sup G(e).                       \tag{2}
$$
若 $p(e)$ 和 $G(p(e))$ 也有定义，则
$$
 G(p(e))\subsetneq G(e),\qquad t<\inf G(p(e))<b_j.                \tag{3}
$$
特别地，在 $G(e)$ 下方，$I(e)$ 和 $G(p(e))$ 分别落在左、右两个互不相交的子树中。它们的最低公共祖先可能严格低于 $G(e)$。

**证明。** 同组后继的量用撇号。由 517 式 (2) 和 518 式 (4) 的分组估计，
$$
 a_j+0.8d<a_{k'}\le A_{t'}<y'<a_j+1.2d<t.
$$
故 $A_{t'}\le A_t$。518 的退出定理给 $b_j<t'$，得到 (2)。

在原来的同中心表中，从 $e$ 往后数两次，进入位置 $Y$ 满足 $Y>b_i>t$。再数两次，进入位置到 $a_j$ 的距离大于 $129(Y-a_j)$，均由 518 式 (3)。而 $p(e)$ 至少隔了四步，进入位置随接触递增。因此 $d_{p(e)}>129(t-a_j)$。把 (2) 用在 $p(e)$ 上，得到 $\inf G(p(e))>t$。两个 $G$ 都含 $b_j$，且后一个的左端严格靠右。由层流性得 (3)。$\square$

<a id="rank"></a>

## 3　秩的两次求和

没有 $G(e)$ 的记录每组至多一条。对具有 $G(e)$ 的记录，按中心和颜色重新列出子表。各子表末项合计 $O(n)$。在子表中用 $q(e)$ 表示下一条。引理 2 对 $p(e)$ 的证明只需要同色且较晚，故 (3) 对 $q(e)$ 仍成立。

对其余任一 $e$，由两个分离的后代，以下两条严格不等式至少有一条成立。
$$
 \operatorname{rk} I(e)<\operatorname{rk} G(e)
 \quad\text{或}\quad
 \operatorname{rk} G(q(e))<\operatorname{rk} G(e).                 \tag{4}
$$
否则最低公共祖先会有两个孩子的秩至少等于 $G(e)$ 的秩。第一种严格上升沿同一组的 $I$ 链至多 $h_+$ 次。第二种严格下降沿同一中心同色的 $G$ 链至多 $h_+$ 次。两类链数都是 $O(n)$。加回删减费用，反射后再做一次，并用 517 定理 1 补齐其余部分，即得 (1)。$\square$

<a id="cover"></a>

## 4　可以不收整棵树的最大秩

仍用第 3 节的 $q$。在森林内取两族树上路径，分别连接每对 $I(e),G(e)$ 和每对 $G(q(e)),G(e)$，只取两对都有定义的记录。路径允许重复，边权 $w(v,c)$ 是经过父子边 $vc$ 的路径条数。定义
$$
           B=\sum_{v\text{ 非叶}}
             \left(\sum_{c\text{ 为孩子}} w(v,c)
                                -\max_{c\text{ 为孩子}}w(v,c)\right).
$$
每个方向各得一个 $B$。

**定理 3。** (1) 右端可改成 $O_M(n+B_++B_-)$。

**证明。** 每个非叶点只保留一条通向孩子的最大权边。所保留的连通分支都是链。一个记录的两条路径不可能都完整留在同一条链内，因为下端互不可比。故每个记录贡献至少一次未保留边的权数，总和恰为 $B$。若某条路径经过多条未保留边，右端容许重复计费。$\square$

若第 2 节后又任意抽掉一批记录，按余表重取 $g,q$，上述证明照旧成立。特别是可以先忽略长度有绝对上界的连续串和只出现有界次数的组与中心。对于固定 $M$，若真有复杂度除以 $n$ 趋于无穷的一族输入，则经过这些删减，至少一个方向仍需有无界的秩与无界的 $B/n$。秩达到 $h$ 就能从对应森林取出高度 $h$ 的完整二叉树的细分，按秩的递推在首次分叉处向两个孩子递归即可。这给出了一个必要的分叉条件。

<a id="english"></a>

## English proof

### 1. The height can be arbitrary

Use the general position and mask conventions of 517–518, with $2\le f''\le 2M$ and $K=256M^2$. For each nonempty mask choose one contact $t$, put $A_t=\max_{j\in S(t)}a_j$ and form the containment forest of the laminar intervals $I_t=(A_t,t)$ from 518 §4. Roots are outermost. Assign rank zero to leaves. At an internal node take the maximum child rank and add one if at least two children attain that maximum. This is the Horton–Strahler number starting at zero. Let $h_+$ be the maximum rank, zero for the empty forest, and $h_-$ the corresponding maximum after reflection with the same contacts.

**Theorem 1.** The total inner-zone complexity is $O_M(n(1+h_++h_-))$. In each orientation one may first restrict the forest to contacts carrying internal records in that orientation, or even to those still represented after the deletions in §2, taking containment anew. Bounded rank suffices for linearity even at arbitrary depth and degree. In general the rank may be logarithmic, and one should also take the minimum with the usual order-three bound.

### 2. A fork from two successors

Fix the orientation. A record $e$ has contact $t$, switches $k\to j\to i$, entry $y$ and $d=y-a_j$. As in 518 remove the last two records of each centre. Keep the original ordinal modulo four as a colour. Group the pairs $(a_j,a_k)$ by Lemma 2 of 510 within each colour. The colour is part of the group. Remove the first record of each group. These deletions cost $O(n)$. All successors below are taken in the surviving lists by increasing contact.

Write $I(e)=I_t$. Denote the next record of the group by $g(e)$ and its interval by $G(e)=I(g(e))$ when defined. Write $p(e)$ for the next record of the same centre and colour. By Theorem 1 of 518 contacts in a group are distinct and every retained record satisfies $t-a_j>100d$.

**Lemma 2.** Whenever $G(e)$ exists,
$$
 I(e)\subsetneq G(e),\qquad
 a_j+0.8d<\inf G(e)\le A_t<t<b_j<\sup G(e).
$$
If $p(e)$ and its $G$ exist as well,
$$
 G(p(e))\subsetneq G(e),\qquad t<\inf G(p(e))<b_j .
$$
Thus $I(e)$ and $G(p(e))$ are disjoint descendants of $G(e)$ in left-to-right order. Their least common ancestor can lie strictly below $G(e)$.

**Proof.** Use primes for the group successor. The estimates in 517 (2) and 518 (4) give
$$
 a_j+0.8d<a_{k'}\le A_{t'}<y'<a_j+1.2d<t.
$$
Consequently $A_{t'}\le A_t$. The expiration theorem of 518 gives $b_j<t'$.

Two steps after $e$ in the original centre list, the entry $Y$ satisfies $Y>b_i>t$. Another two steps give an entry at distance greater than $129(Y-a_j)$ from $a_j$, by 518 (3) both times. Entries increase, and the next record of the same colour is at least four steps away. Thus $d_{p(e)}>129(t-a_j)$. Applying the first part to $p(e)$ gives $\inf G(p(e))>t$. Both $G$ intervals contain $b_j$, and the second begins strictly later. Laminarity proves the claim. $\square$

### 3. Summing two rank changes

At most one record per group lacks $G$. List those with $G$ by centre and colour, and use $q(e)$ for the next member of this sublist. Its last members cost $O(n)$ in total. The second assertion of Lemma 2 still holds for $q(e)$ since it only needs a later member of the same centre and colour.

For every remaining record, either the rank strictly increases from $I(e)$ to $G(e)$ or it strictly decreases from $G(e)$ to $G(q(e))$. Otherwise the least common ancestor of the two disjoint descendants would have two children of rank at least that of $G(e)$. The first changes cost at most $h_+$ per increasing group chain of $I$ intervals. The second cost at most $h_+$ per decreasing centre-colour chain of $G$ intervals. Both families have $O(n)$ chains. Add back the deletions, reflect, and use Theorem 1 of 517 for all other features. $\square$

### 4. A weighted version

For records admitting both paths, take the tree paths from $I(e)$ and $G(q(e))$ to $G(e)$, with multiplicity. Give each parent-child edge $vc$ the number $w(v,c)$ of paths using it. Let
$$
 B=\sum_{v\text{ internal}}\left(\sum_{c\text{ child of }v}w(v,c)
                     -\max_{c\text{ child of }v} w(v,c)\right).
$$

**Theorem 3.** The bound in Theorem 1 can be replaced by $O_M(n+B_++B_-)$, using the two orientations.

**Proof.** Retain a maximum-weight child edge at every internal node. Each retained component is a chain. At least one path of each record uses a discarded edge since the lower endpoints are incomparable. The total weight of discarded edges is exactly $B$, possibly counting one path several times. $\square$

One may further thin the records arbitrarily after §2 and take successors anew. In particular, runs, centres and groups of bounded multiplicity may first be discarded at linear cost. A superlinear example for fixed $M$ would still need unbounded rank and unbounded $B/n$ in some orientation along a subsequence. Rank $h$ forces a subdivision of a complete binary tree of height $h$, by recurring at the first fork witnessing the rank.
