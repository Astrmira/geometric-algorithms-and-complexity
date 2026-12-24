# 1322　非等价实现很少在单条线上相容，几乎每条长线都生成全域

2026-12-24 UTC · 手册第 2 问 · [单向相容](1315_global_projective_agreement_from_the_cross_ratios_of_individual_rows.md#propagate) · [公共域](1317_one_graph_and_one_field_simultaneously_for_all_real_realizations.md#whole) · [切分](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许每条线只对上一小部分

设一张表有两侧单射实射影实现，规模 $N,J$，$I=(NJ)^{2/3}$，$a=\min(I/N,I/J)$。给定 $\Delta>0$，指定关联至少 $\Delta I$，且 $a$ 足够大。按 1315 第 2 节取 $p=3/5$ 的最优矩形 $G$。

给 $G$ 的两份复单射实现。对每条行 $i$，允许在两份对应支撑线之间单独选射影同构，记它能匹配的最多指定点数为 $b_i$。对点 $v$，在两份对应线束之间独立选射影同构，记能匹配的最多指定线数为 $b_v^*$。对应中固定标号，不重新排列。

**定理 1。** 存在绝对 $\sigma>0$，若两份实现不由同一平面射影变换相连，则
$$
                   \sum_i b_i\le I a^{-\sigma},\qquad
                   \sum_v b_v^*\le I a^{-\sigma}.                 \tag{1}
$$
门槛可依赖 $\Delta$。同时还可对一列 $a\to\infty$、母表密度至少 $a^{-o(1)}$ 的表使用，仍取 $p=3/5$。此时结论对该列充分大的项成立。两侧规模比无上界。即使给定的两份实现是复实现，选表和切分用的也只是母图原有的一份实实现。

<a id="agree"></a>

## 2　从少量相容关联产生一批全局相符的对象

只证第一项，转置给第二项，最优矩形的选取规则对称。沿任何一列反例，假设
$\sum b_i\ge I a^{-o(1)}$。每行只留某个射影同构匹配的关联。以下临时子表可以用母图规模作上界，母图之外无需坐标。

若点侧较小，立刻用 1315，第 2 节的指数固定 $3/5$ 即可。得到同一个平面变换 $A$ 对上的指定关联至少 $I a^{-o(1)}$ 条。边的两个端点都相符，因为每条行有足够多相符点。

若点侧较大，写 $N=M^2a,\ J=Ma^2,\ M\ge a$。在匹配关联的一份实表示上只做 1305 的**第一次**切分，取 $t=a$，即原平面取样率参数 $M/a$，冲突常数 $10\log(2a)$。损失
$$
                       O(I/a+a^{-5}\textstyle\sum b_i)
$$
条，点的原块归属唯一。至多 $O((M/a)^2)$ 块，每块至多 $2a^3$ 点和 $O(a^3\log(2a))$ 行。只用保留下来者。删去低于现存平均关联数一半的块。每张剩余表有至少 $a^{4-o(1)}$ 条关联且至多 $a^{4+o(1)}$ 条。按两侧上界填充，仍让点侧较小，1315 给块内的一份平面变换和至少 $a^{4-o(1)}$ 条两端相符的关联。小量一致，因为否则可逐项选出例外表。这些关联合计仍至少 $I a^{-o(1)}$。

不同原块的变换可不同。但每个原点只归一块，故所留关联上，经过这个点的线束都由该块变换匹配。对偶之后，点侧较小且逐行相容。现在对整张转置表用 1315，得到所需的一份 $A$，换回后两端相符的关联至少有 $I a^{-o(1)}$ 条。

<a id="extend"></a>

## 3　临界图上排除例外

回到完整 $G$，对两端均标记与 $A$ 匹配的全部顶点。不匹配顶点各自至多接一个匹配邻居，理由是两点定线、两线定点。由第 2 节及 1315 的矩形界，匹配点、线各占至少 $a^{-o(1)}$ 的比例。跨组边占比至多 $(N+J)/|G|\le a^{-1+o(1)}$。由 1317 第 4 节的两块论证，匹配集合必须是全部 $G$。矛盾。

这给出绝对的正幂亏损。否则对每个 $j$ 都能找到尺度 $a\ge j$、密度至少 $a^{-1/j}$、局部匹配量至少 $I a^{-1/j}$ 的反例，正好构成已排除的序列。可相应把密度门槛和亏损指数都取为某个绝对正数。$\square$

<a id="field"></a>

## 4　多数单条行或单个线束都给出完整的域

**推论 2。** 固定 $\Delta>0$。在同一 $G$ 的任一实单射实现上取四点标架归一，记全体坐标生成的域为 $F$。除 $O_\Delta(Ia^{-\sigma})$ 条关联以外，每条关联的行上**仅用该行**指定点的有序交比即生成整个 $F$，且在该关联的点处**仅用该点**全部指定线的线束交比也生成整个 $F$。两侧失效顶点各占至多 $O_\Delta(a^{-\sigma})$。这里的例外可随实现改变。

为明确量词，直接对 $G$ 的每个实现用 1316 取得正比例在固定数域 $K$ 上的子表。由 1317 第 4 节在 $G$ 上扩张，整个实现都有 $K$ 坐标。固定任意四点标架只作域内运算。因此 $F\subset K$，而 $[K:\mathbb Q]$ 有只依赖 $\Delta$ 的界。

若行内交比域为 $F$ 的真子域，特征零保证有一个固定此子域的非恒等嵌入 $F\to\mathbb C$。它作用到归一坐标后给另一份复单射实现，绝不与原实现射影等价，因为四个标架点已固定。该行按交比相容，整行都计入此嵌入的 $b_i$。这样的嵌入总数至多 $[K:\mathbb Q]$，按 (1) 对它们求和。线束用 $b_v^*$。最小度给出顶点数的结论。$\square$

还可在每条行或线束中任选一个交比域为真子域的最大子列。完全相同的证明界住这些最大长度的总和，允许真子域逐行变化。域为 $\mathbb Q$ 时没有这样的真子列。这里未推出单个四点交比已足够，也没有估计生成元的高度。

<a id="english"></a>

## English proof

Let $I=(NJ)^{2/3}$ and $a=\min(I/N,I/J)$. In a real realizable table of fixed positive density, or density at least $a^{-o(1)}$, choose the maximizing rectangle $G$ of 1315 with $p=3/5$. In two inequivalent sidewise injective complex realizations let $b_i$ be the maximum number of labels matched by one projectivity on row $i$, and $b_v^*$ the analogous maximum for the pencil at point $v$. Then (1) holds for an absolute $\sigma>0$ and sufficiently large $a$.

Suppose the first sum is at least $Ia^{-o(1)}$. Keep just the matching flags for one optimizing map per row. With the smaller side as points, 1315 gives one plane projectivity matching both endpoints of at least $Ia^{-o(1)}$ flags. If the point side is larger, write $N=M^2a$, $J=Ma^2$. Use the first cut of 1305 on a real realization of the original table restricted to these flags, with sampling parameter $M/a$ and conflict parameter $10\log(2a)$. It costs $O(I/a+a^{-5}\sum b_i)$ and assigns each point to a unique block. There are $O((M/a)^2)$ blocks with at most $2a^3$ points and $O(a^3\log(2a))$ lines each. Retain those above half the average count. Each has between $a^{4-o(1)}$ and $a^{4+o(1)}$ flags. Pad to the side bounds and use 1315 in each, obtaining a map matching both endpoints of $a^{4-o(1)}$ flags per block, at least $Ia^{-o(1)}$ in total. Each point belongs to one block, so its surviving pencil is matched by one map. Transpose and apply 1315 again. This yields one common plane projectivity matching both endpoints of at least $Ia^{-o(1)}$ flags.

In the entire $G$ each mismatched vertex meets at most one matched neighbor. The matched side fractions are at least $a^{-o(1)}$ by the rectangle bounds. The crossing edge fraction is at most $a^{-1+o(1)}$. Section 4 of 1317 now forces complete agreement, a contradiction. The other direction follows by transposition. If no absolute power loss held, taking failures at density and agreement fractions at least $a^{-1/j}$ with $a\ge j$ would give the excluded sequence.

At fixed density every real realization of this same $G$ has normalized coordinate field $F$ in a fixed number field $K$, by 1316 followed by propagation in $G$. If the ordered cross-ratios on a row generate a proper subfield of $F$, some nonidentity embedding $F\to\mathbb C$ fixes it and gives an inequivalent realization, since the frame is fixed. The whole row is matched under this embedding. Sum (1) over at most $[K:\mathbb Q]$ embeddings, also for pencils. Thus outside $O_\Delta(Ia^{-\sigma})$ flags the row alone and the pencil alone each generate $F$. Minimum degrees give exceptional vertex fractions $O_\Delta(a^{-\sigma})$. The same estimate bounds the sum of the maximum lengths of sublists whose cross-ratios generate a proper subfield, allowed to vary with the row or pencil. No height bound is asserted. $\square$
