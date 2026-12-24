# 1303　割线斜率区间的无对数关联界，包括两侧极不平衡的情形

2026-12-24 UTC · 手册第 2 问 · [先前的分层界](397_ordering_parallel_chains_for_unbalanced_incidence_bounds.md#main) · [对偶切分](1302_a_weighted_local_cut_for_rows_and_their_duals.md#dual) · [过点行束](417_counting_pencils_by_the_cells_crossed_by_intermediate_rows.md#proof) · [English proof](#english)

<a id="main"></a>

## 1　关联数

**定理 1。** 给 $N$ 个平面标号和 $J$ 行。每行内横坐标互异，所有割线斜率落在该行的有限闭区间内。共用标号的两行要求区间不交。设 $A$ 为总关联数，则
$$
                 A=O\big(N+J+(NJ)^{2/3}\big).                     \tag{1}
$$
无须等行长、方向区间等宽或正比例分隔。对未共用标号的行，其区间可以任意重叠。真直线关联在一般射影坐标下是这种表的一例。

**证明。** 略去至多 $J$ 条单项行关联。任意两标号至多共现一次，否则共同割线斜率同时属于两个不交区间。因此剩下的 $A$ 至多为 $N(N-1)$。若 $J\ge N^2$ 已够。若 $J^2\le N$，用两行至多共用一个标号，点度 $d_u$ 满足
$$
                   A^2\le N\sum_u d_u^2\le N(A+J^2),
$$
故 $A=O(N)$。空表显然。

在 $N<J^2,\ J<N^2$ 内取 $r=(J^2/N)^{1/3}$，有 $1\le r\le N$ 且 $r^2\le J$。用 1302 推论 3，取充分大的绝对常数 $K$，损失至多
$$
                       A/2+O(rN).
$$
这里 $rA/N\le rN$，与抽样本身的删项一起计。每个组有 $n\le KN/r$ 个标号和 $j$ 条余行，所有组的 $j$ 之和至多 $J$。在组内重复上面的二次计数，得 $O(n+j\sqrt n)$ 条关联。对 $O(r^2)$ 组求和可得
$$
               A/2=O(Nr+J\sqrt{N/r})=O((NJ)^{2/3}).
$$
加回最初的单项行即可。$\square$

特别地，$g\ge g_0$ 时，度至少 $g$ 的标号合计承担
$$
                            O(J+J^2/g^2)
$$
次关联。设这批标号有 $B$ 条关联，标号数至多 $B/g$，代入 (1) 吸收 $O(B/g)$ 即得。行与标号可交换计数。

<a id="pencils"></a>

## 2　行束与穿块数

在 417 的条件下，令 $A$ 为关联数，允许行长不等。沿用其连通块 $C_D$，过标号 $u$ 在其同一侧于块 $D$ 有项的行数 $d_\pm(u,D)$，以及第 $j$ 条延长折线穿到的各块中的全部标号集 $X_j$。记 $V=\sum_j|X_j|$。可略去没有第二项的行。若三元组 $(u,i,v)$ 在同行且 $u\ne v$，$v$ 所在块于相应侧满足 $d_\pm(u,D(v))\ge2h$，则此类三元组合计至多
$$
               O\left(A+\frac Vh+
                 \frac{V^{2/3}}{h^{1/3}}
                 \left(\sum_j |S_j|^2\right)^{1/3}\right).         \tag{2}
$$
这里 $S_j$ 为该行标号集。对等长行即把 417 式 (1) 的 $L$ 全部换成一。

按 417 的次序，每个三元组向同束一侧紧接着的 $h$ 行各收费一次。中间行因连通性必穿块。第 $j$ 行收取的费用至多是 $X_j$ 与至多 $2h|S_j|$ 条邻行的关联数。每次对应不同关联，因为两行至多共用一个标号。用 (1)，将混合项求和时可用
$$
 \sum_j (|X_j|\,|S_j|)^{2/3}
       \le V^{2/3}\left(\sum_j |S_j|^2\right)^{1/3}.
$$
对等长行，(2) 的混合项等于 $h^{-1/3}V^{2/3} A^{2/3} J^{-1/3}$。这个证明没有用新折线重新指派标号，因而可以保留原来的穿块统计。

<a id="english"></a>

## English proof

**Theorem.** On $N$ planar labels let $J$ rows have internally distinct abscissae and bounded closed intervals containing all their respective secant slopes. Intervals of rows sharing a label are disjoint. Then the number $A$ of incidences satisfies (1), with an absolute constant. Unrelated rows need obey no separation condition.

Discard singletons at cost at most $J$. Two labels occur together at most once because the slope of their common secant would have to lie in disjoint intervals. Thus $A\le N(N-1)$ for the remaining table, which suffices for $J\ge N^2$. Also any two rows share at most one label, giving $A^2\le N(A+J^2)$ by the degree second moment. This suffices when $J^2\le N$.

In the remaining range put $r=(J^2/N)^{1/3}\in[1,N]$. Corollary 3 of 1302 with a sufficiently large absolute $K$ deletes at most $A/2+O(rN)$ incidences since $A/N\le N$. In a group of $n\le KN/r$ labels and $j$ rows, the same second moment bounds the count by $O(n+j\sqrt n)$. Each surviving row belongs to just one group. Summing over $O(r^2)$ groups and absorbing the losses gives $A=O(Nr+J\sqrt{N/r})=O((NJ)^{2/3})$. Restore the singletons. Restricting (1) to the labels of degree at least $g$ and absorbing the linear term in their count gives $O(J+J^2/g^2)$ incidences for $g$ above an absolute constant.

In the connected blocks of 417 let $X_j$ comprise all labels of blocks visited by the extended graph of row $j$, and $V=\sum_j |X_j|$. A triple with at least $2h$ rows of its pencil visiting its target block on the same side charges the next $h$ rows in one direction. The intermediate rows must cross the block by continuity. Each charge at row $j$ determines a distinct incidence between $X_j$ and at most $2h|S_j|$ neighboring rows, where $S_j$ is its set of labels. Apply (1), sum and divide by $h$. Hölder gives the mixed term in (2), which removes the logarithms of 417 for equal row sizes. $\square$
