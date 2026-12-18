# 637　一条在此终止的列足以控制整段拆分

2026-12-18 · [English proof](#english) · [拆并次序](328_linear_roof_filling_on_quadrangulated_disks.md#schedule) · [避开闭层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [整列与端线](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [小表读法](634_reading_sampled_records_with_unknown_gaps_in_sorted_lists.md#levels) · [两端对齐](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main)

<a id="main"></a>

## 1　从一条平底边出发

使用 633 的选择。629 的一个阶梯形分支由一行整列 $D_1,\ldots,D_w$ 组成，长为 $h_i\ge2$。齐头的一端称为底，两列相邻时从底起直到较短列结束，各格都沿红边配对。没有别的配对。其余边外露。底可取任意一头，每个分支只计一次。列全满时即 636 的矩形。

按以下树形次序处理，每个节点 $A$ 有一个连续列区间，进入时已处理到第 $d$ 行。根取所有列，$d=0$。置
$$
       t=\min_{i\in A} h_i,\qquad E_A=\{i\in A:h_i=t\},\qquad
                            \ell_A=t-d>0 .
$$
这里 $t,d$ 均指从原底算起的行数。取 $A$ 全宽、从底到第 $t$ 行末的矩形 $K_A$。把 $A$ 分成若干项，每条止于此处的列各占一项，每个继续上行的极大连续组各占一项。后者分别递归，令新 $d=t$。项数 $q_A$ 介于 $|E_A|$ 与 $2|E_A|+1$ 之间。每条列恰好终止一次。

每个 $A$ 先从原底到 $t$ 取四角上壳 $V_{K_A}$，本篇只处理接下去的**红线拆分**。按项数平衡二分直至单项，每一步都保留从原底到 $t$ 的全高。对拆分树的每一块 $K$，记 $X_K$ 为其四角图和本步降到两个孩子四角图所取的闭层之并，单项只计图。使用 630 的 $\omega$ 和 $N=r^2+mp^3$。

**定理 1。** 同时计所有阶梯形分支的所有节点及各自的所有二分块，有
$$
                         \mathbb E\sum_{A,K} e^{c\omega(X_K)}=O(N).   \tag{1}
$$
因此可以期望 $O(N)$ 只四面体支付全部红线拆分。每只开内部避开 $L$ 且遇到至多 $1/p$ 张原输入。这个结论也计入每次开始拆分及递交下层的图。

<a id="through"></a>

## 2　在两条红侧之间横贯

**引理 2。** 若 $D$ 是 $E_A$ 中的任意一列，$f_0,f_t$ 是它的两端线，则每张遇到 $V_{K_A}$ 的纯标记三角形都遇到
$$
                      b|_D\quad\text{或}\quad
                               \widehat f_0\cup\widehat f_t .       \tag{2}
$$
这里 $b|_D$ 表示终态图，带帽者是 633 的整段。

两条蓝边各自直通，且没有真实三面点，故包含在相应整段内。设有接触却没有实际三角形碰到蓝边。将 $V_{K_A}$ 沿一条对角线分成两张仿射三角片。由 629 的闭层避边，沿图片内等高线走，不能在原边截止。若片与三角形同面，则整片都能走到，已遇蓝边。若接触落在角点或沿着对角线、外边整段，同样能到蓝边。

余下的接触给一条由一侧红边开部经对角线开部到另一侧红边开部的折线。确实每片内等高段两端属于不同边，不能在蓝边或顶点终止。过对角线时，等高线在对角线上横穿，故另一片也有一段。于是仿射高度 $h$ 减去图高，在每片的红边两端异号，在对角线两端也异号。沿两条蓝边，一条处处为正，一条处处为负。此处符号取自整张支撑平面。

折线投影必经过 $D$。取其在 $D$ 中的一点 $x$，有 $b(x)\le h(x)\le U(x)$。从 $x$ 直走向负号蓝边上属于 $D$ 的一个角，$U-h$ 凹且始终非负，终点有 $h<b=U$。至迟在该角以前遇 $b$。到第一次相遇一直在长列闭层内，故接触是实际的。这就证明了 (2)。$\square$

由 629 第 4 节，逐步追溯，每张碰到 $X_K$ 的纯标记都碰到开始图 $V_{K_A}$。这里闭层的侧面也可以追溯，遇旧图已经足够，其余点往新图的一角走即可。因此 (2) 中的任一止列都能作证。对一张开始图，所有 $K$ 合计至多 $2q_A-1\le 5|E_A|$ 次。将这些次数均分给止列，由 630、633 的指数矩得到
$$
               \mathbb E\sum_{A,K} e^{c_0 |G(X_K)|}=O(N),         \tag{3}
$$
其中 $G(X)$ 只计实际接触的纯标记。这一步允许某个极端列在很多层重复出现。

<a id="read"></a>

## 3　端点不一定是止列

小样本仍按固定 $A,B$ 两类真面后将 $G$ 减半，这里的抽样类别 $A$ 与树节点无关。用 633 的端线表和 636 第 2 节的附加表。具体在每根端线的红侧端点，记录该列及同排至多九个相邻新列之并的四角，端线为这个并的一端。还允许在一岸的端线端点处，读另一岸同一真折线经过的红侧和包含该位置的至多九列之并。小表以真面实际交段为轴，这些位置以真正的空间点计。每个位置只有常数局部读法，表长期望为 $O(N)$。

取 $I_K$ 为二分块在高度 $t$ 处的整条蓝边。要读回 $X_K$，只须读两侧和本次内部拆线各自的上下两角。

* 在项与项之间，至少有一项是止列，故用这条止列在第 $t$ 行末的端点和它的另一端即可。
* 在 $A$ 的外侧，第 $t$ 行的红小边外露。若那里仍有相邻的原列，它至迟在 $d$ 结束。由 633 定理 2，保留外侧被删单格的上端线和本侧极端整列。本侧在 $t$ 的位置、底端的位置都由这项小记录给出，即使整列还要继续很远。

所有位置都在 $I_K$ 内，端点也算。保留所用常数项的概率有统一正下界。由四角及拆线可直接求 $X_K$ 与非真面接触名单，无需知道样本的其他项如何分组。

按 $K$ 包含的项数在 $[2^j,2^{j+1})$ 内分档。沿二分路径每档至多两次。不同树节点的结束行在实际小格上不重合，因互不包含的节点列集不交，祖先与后代的 $t$ 严格递增。因此同档内 $I_K$ 在各轴上的覆盖次数有绝对界，连端点也只多局部扇区倍数。每档块数期望为 $O(N2^{-j})$，因为 $\sum_A q_A\le3\sum_A|E_A|$。以 (3) 代入 634 式 (2)，得 (1)。切割沿用 635 第 4 节。$\square$

本篇未拆散新接入的 $\ell_A$ 行。将它们与前一层交来的图一起降到 $V_{K_A}$ 时，顶面数可以任意大。

<a id="english"></a>

## English proof

Use 633. A histogram component is a sequence of full columns of lengths $h_i\ge2$ starting at a common end, the base. Adjacent columns match along red edges up to the end of the shorter column. There are no other matches and all remaining edges are exposed. Either orientation is allowed. Process each component once.

Start with all columns and $d=0$. At a node $A$, a consecutive run reaching past row $d$, let $t=\min_{i\in A}h_i$ and $E_A=\{i:h_i=t,\ i\in A\}$. Its rectangle $K_A$ extends from the original base through row $t$ across the run. Each ending column is an item and each maximal group continuing farther is an item. Recurse on every continuing group with new value $d=t$. There are $|E_A|\le q_A\le 2|E_A|+1$ items. Every column ends exactly once.

Start the red splits of $A$ at its four-corner graph $V_{K_A}$. Bisect by item count, keeping the full height from the base to $t$, until single items remain. For each block $K$ of this binary tree let $X_K$ include its graph and the closed volume down to its two child graphs, just the graph at a leaf.

**Theorem.** With the double count of 630,
$$
                 \mathbb E\sum_{A,K}\exp(c\omega(X_K))=O(N).
$$
All red splits together thus cost an expected $O(N)$ tetrahedra with interiors avoiding $L$ and meeting at most $1/p$ original labels. This also prices the graphs at the beginning of each tree and those handed to the next run.

**A witness in any ending column.** Let $D$ be any column in $E_A$. Each ghost triangle meeting $V_{K_A}$ meets the final graph $b|_D$ or one of the extended terminal segments of $D$ from 633. Indeed, both blue sides belong to those segments by straight continuation without real triple points. Suppose neither blue side is actually hit. Triangulate the four-corner graph along a diagonal. By 629 any segment of equal heights on a triangular piece can be followed to its ends without leaving the actual input triangle. A coplanar piece, contact at a vertex or equality along an entire side or diagonal would give a blue contact.

The remaining trace goes from the relative interior of a red side through the open diagonal to the other open red side. Each piece of the trace has endpoints on two different edges of its facet and cannot reach a blue side. It crosses the diagonal transversely, so the other facet supplies the continuation. The affine height $h$ of the input minus graph height has opposite signs at the ends of either red side and at the ends of the diagonal. It is strictly negative on one blue side and positive on the other. Take a point of the trace over $D$, where $b\le h\le U$. Go straight to a corner of $D$ on the negative blue side. Concavity gives $U-h\ge0$ throughout and at the corner $h<b=U$. Up to first contact with $b$ the path stays in the closed layer, so this is actual contact.

By 629, going back through the splits, any ghost meeting $X_K$ hits the initial graph. This holds on closed side panels too, by following a segment toward a new corner until old height is reached. Any ending column therefore witnesses the entire ghost list. There are $2q_A-1\le5|E_A|$ blocks. Averaging over ending columns and using 630 and 633 gives a total exponential moment $O(N)$ for the ghost counts.

**Reading endpoints.** Keep the real labels fixed and halve the ghosts. Use the terminal table of 633 with the additions in 636 §2. Record each terminal endpoint with the corners of a union of at most nine consecutive columns in its chain that ends there. At the same point also allow the red side across the wall with that real fold and a union of at most nine consecutive columns containing the position. Each point has bounded local choices. The expected table size is $O(N)$.

Use as interval the top blue side of $K$ at $t$, on the axis of its actual pair of real triangles. Reading the bottom and top positions of the two extremes and the internal split when present suffices. Between items there is an ending column on at least one side. Use its terminal endpoint together with the base. At the boundary of $A$ the last red unit is exposed since any former neighbor ended by $d$. By 633 preserve the deleted singleton's terminal there and the inside full column. The record gives both positions even when that column continues beyond $t$. All positions used as keys lie on the interval. Simultaneous retention has constant probability, and the heights and contacts are then determined.

Group blocks by item count in $[2^j,2^{j+1})$. A binary path stays in one class at most twice. Ending rows of different runs do not reuse a unit cell, since runs are disjoint or have strictly increasing $t$ down the tree. Thus interval depth in each class is bounded, counting local incidences at endpoints. Each class has expected size $O(N2^{-j})$ since $\sum_A q_A\le3\sum_A |E_A|$. The result follows from 634 (2) with the ghost estimate. Cut as in 635 §4. $\square$

The mass of the $t-d$ new rows before the red splits is treated separately.
