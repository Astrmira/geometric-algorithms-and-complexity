# 805　固定一个下端见证，用整条链上互不相交的穿出位置收费

2026-12-19 · [English proof](#english) · [实际端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#graph) · [横贯](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#two) · [前弦](793_return_to_the_preceding_chord_on_the_same_outer_wall.md#back) · [列层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#closed)

<a id="main"></a>

## 1　三张图可以有不同宽度

在 782 的输出上用一条原长列的同一面红墙 $W$。给定有序折线 $s<v<w$，各位置都在这条闭红侧上。取下列三张完整矩形的四角图，沿同一组真折线配对。

* $A$ 的高度为 $[v,w]$，以 $W$ 为一侧，或含 $W$ 在内。$w$ 有 710 的见证 $q_w$。
* $B$ 的高度为 $[s,v]$，经过 $W$，$v$ 有见证 $q_v$。
* $C$ 的高度为 $[s,w]$，经过 $W$，$s$ 有见证 $q_s$。

经过 $W$ 允许用 $W$ 作外侧或内缝。三份图在公共真折线上用同一无真三面点的交段，见证也允许紧邻。$B$ 不必有与 $C$ 相同的列数。以 $\mathcal L_q$ 表示 710 第 2 节的端价名单的纯标记部分，包括碰到 $\widehat q$ 者和有完整截面且负端为 $q$ 者。它由见证本身给定，$|\mathcal L_q|\le C_q$。记
$$
 R_s(v,w)=\#\{i\in\mathcal L_{q_s}:
            g_i(v)<U(v),\quad g_i(w)>U(w)\text{ 在 }W\text{ 上}\},
$$
其中 $g_i$ 为支撑平面高度，比较符号时即使实际三角形未到该处也使用支撑平面。

**引理 1。** 纯标记的实际接触满足
$$
        \boxed{|G(A)|\le C_{q_v}+C_{q_w}+R_s(v,w).}              \tag{1}
$$
对固定 $W,s,q_s$，只要区间 $(v,w)$ 的覆盖重数至多 $D$，就有
$$
                   \sum_{(v,w)} R_s(v,w)\le D C_{q_s}.           \tag{2}
$$
各端价可含有界倍的常数，按 740 的一般位置约定。翻转行序也成立。

<a id="proof"></a>

## 2　先退到墙上的直弦

去掉碰到 $\widehat v,\widehat w$ 的标签。每个余下的实际接触由 740 横贯两红侧，在两条蓝端严格异号。若 $w$ 负，用 710 第 3 节的 $q_w$ 付费。否则 $v$ 负、$w$ 正，实际横贯经过 $W$。这里 $W$ 上图高未必等于端点弦。

写 $[a,b]_U$ 为 $W$ 上的真端高直弦。横贯在 $W$ 的一处真实接点满足 $[v,w]_U\le g\le U$。沿 $W$ 退向 $v$，必到达 $g=[v,w]_U$ 的点 $c$，此前 $g\le U$，因为 $g-U$ 凸且在 $v$ 负，且 $g\ge[v,w]_U$ 直至第一次取等。整段在该原长列闭层中，故实际三角形也在。若原接点就在弦上，直接取它。沿整面墙 $[s,w]_U$ 不低于该列的整侧直弦。

若 $g(s)\ge U(s)$，在 $[s,v)$ 还有一点 $c'$ 满足 $g(c')=[s,v]_U(c')$。若 $g(s)<U(s)$，改在 $[s,w]$ 取 $g(c')=[s,w]_U(c')$，此点不晚于 $c$。两种情形中 $c,c'$ 的高度都在 $[s,w]_U$ 和 $U$ 之间。由下弦仿射、上沿凹，整段皆然。实际接点因而传到 $c'$。这一步只用 $W$ 所在原列的整侧避边，不要求 $[s,w]$ 的宽度涵盖另外两图。

<a id="internal"></a>

## 3　从弦升到内部缝上的图

第一种情形 $c'$ 在 $B$ 的端点弦上。若 $c'=s$，已碰 $\widehat s$。否则从 $c'$ 朝严格正的 $s$ 走，直到遇 $B$ 的图高。在 $c'$ 处图高至少为弦高，在 $s$ 处图高就是真高度，故相遇存在。相遇前 $g$ 不低于弦且不高于图，闭层保证真实到达。第二种情形用 $C$，改向严格正的 $w$ 走。若 $W$ 为外侧，图高本就等于弦高。

若碰到 $\widehat s$ 则计入 $R_s(v,w)$。否则分别对 $B,C$ 用 740 和 710。第一种在 $v$ 负，进入 $\mathcal L_{q_v}$。第二种在 $s$ 负，进入 $\mathcal L_{q_s}$，同时在 $W$ 上有定义 $R_s(v,w)$ 所需的两个严格符号。这证明 (1)。每张固定平面沿 $W$ 的 $g-U$ 为凸函数，负区间最多有一个右端。每次计入 $R_s(v,w)$，该端点都在 $(v,w)$ 内。故有 (2)。$\square$

特别地，一棵分档二叉树上的交出图不必每次都付完整的 $C_{q_s}$。在同一档内按 (2) 先加总，任意固定次幂也可由该和的相应次幂控制。这里证明的是纯标记估计。对未抽中的实际三角形，沿墙退回时可能先遇其边，下一篇用另一条已知弦转移。

<a id="english"></a>

## English proof

### 1. Three graphs with possibly different widths

Use a fixed red wall $W$ of one original long column of 782, and folds $s<v<w$ on its closed side. Take four-corner graphs of three complete rectangles using the same folds.

* $A$ has interval $[v,w]$, passes through $W$ and has a witness $q_w$ for $w$ as in 710.
* $B$ has interval $[s,v]$, passes through $W$ and has a witness $q_v$ for $v$.
* $C$ has interval $[s,w]$, passes through $W$ and has a witness $q_s$ for $s$.

The wall may be external or an internal seam. Shared folds use the same ordinary true intersection segment, including the witnesses, which may be immediately adjacent. The widths can differ. Write $\mathcal L_q$ for the pure part of the terminal list in Section 2 of 710, including hits of $\widehat q$ and complete sections with negative end $q$. It depends only on the witness, with $|\mathcal L_q|\le C_q$. Define
$$
 R_s(v,w)=\#\{i\in\mathcal L_{q_s}:
                 g_i(v)<U(v),\quad g_i(w)>U(w)\text{ on }W\},
$$
using the supporting affine heights for the sign tests even beyond the triangles.

**Lemma 1.** For actual pure contacts,
$$
 |G(A)|\le C_{q_v}+C_{q_w}+R_s(v,w).
$$
For fixed $W,s,q_s$ and intervals $(v,w)$ of depth at most $D$,
$$
 \sum_{(v,w)} R_s(v,w)\le D C_{q_s}.
$$
Allow bounded additive constants in the prices under the genericity convention of 740. Row reversal is allowed.

### 2. Returning to a wall chord

Remove hits of $\widehat v,\widehat w$. By 740 the remaining contacts cross both red sides with opposite strict signs on the blue ends. A negative $w$ is paid by Section 3 of 710. Otherwise $v$ is negative and $w$ positive. The actual crossing meets $W$, possibly above the chord.

Write $[a,b]_U$ for the true endpoint chord on $W$. At the crossing on $W$ we have $[v,w]_U\le g\le U$. Going toward $v$ reaches $g=[v,w]_U$ at a point $c$. Until then $g\le U$ by convexity of $g-U$ and the negative sign at $v$, and $g\ge[v,w]_U$. The original closed column layer thus guarantees actual contact all the way. If already on the chord, take that contact. Throughout $[s,w]$ the chord $[s,w]_U$ lies above or on the full original side chord.

For $g(s)\ge U(s)$ take $c'\in[s,v)$ with $g(c')=[s,v]_U(c')$. For $g(s)<U(s)$ take $g(c')=[s,w]_U(c')$ on $[s,w]$ at or before $c$. Both points lie between $[s,w]_U$ and $U$. Affinity below and concavity above give the same for the whole intervening segment. Thus $c'$ is an actual contact. Only edge avoidance on the original column wall is used. The width of $C$ need not contain both other rectangles.

### 3. From the chord to a graph on an internal seam

In the first case $c'$ lies on the wall chord for $B$. If $c'=s$ we have a hit of $\widehat s$. Otherwise go from $c'$ toward the strictly positive $s$ until reaching graph $B$. The graph is at least the chord at $c'$ and equals the true height at $s$. Until the meeting $g$ stays above the chord and below the graph, so the closed layer gives actual contact. In the second case use $C$ and go toward the strictly positive $w$. On an outer side the graph already equals the chord.

Hits of $\widehat s$ count in $R_s(v,w)$. Otherwise apply 740 and 710 to $B$ or $C$. The first case gives a negative $v$ and membership in $\mathcal L_{q_v}$. The second gives a negative $s$ and membership in $\mathcal L_{q_s}$, with both required signs on $W$. This proves the first bound. For each plane the negative interval of the convex function $g-U$ on $W$ has at most one right endpoint. Every contribution to $R_s(v,w)$ places this endpoint inside $(v,w)$. This proves the second bound. $\square$

In a bin of a binary tree one can sum these residuals first and bound any fixed positive integer power sum by the corresponding power of the sum. This lemma counts pure marks. A nonsampled triangle may end partway along the return, which motivates a separate chord test in 806.
