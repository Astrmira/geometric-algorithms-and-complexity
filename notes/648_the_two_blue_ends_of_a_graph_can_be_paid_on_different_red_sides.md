# 648　两条蓝边各有一个选中端点即可，两点可以恰在对角上

2026-12-19 · [English proof](#english) · [旧边见证](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sides) · [端线](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep) · [负号端](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [跳过中间端点作弦](640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#chord)

<a id="main"></a>

## 1　对角的两条短记录

取 633 的长列曲面上的一族矩形 $K$。对每只矩形的两条蓝边，各给下面一种见证。

* **列端。** 在矩形内横穿该列的小带，所选蓝边正是这条长列的一条端线。只要求这个端相同。
* **侧端。** 在所选蓝边的一头，红侧的本岸或对岸有一条选中端线通过。所用的同一排沿这条红侧至少覆盖 $K$ 的整个侧区间，并给出相同的真高度。允许对应多个相邻的长列或单格列，故另一头可以没有端线。

后一项的同排要求在 641 第 3 节的长列对岸自动满足。令 $D$ 为固定常数。要求每个列端见证中的整列使用至多 $D$ 次。对侧端见证，按每只格、每一排、每条所用侧分别计，原矩形侧区间重数至多 $D$。因此允许一个点由一岸付、另一个由另一岸付。

**定理 1。** 写 $G(V_K)$ 为与四角闭图实际接触的纯标记标签集。有
$$
                     \mathbb E\sum_K e^{c_D |G(V_K)|}=O_D(N),
            \qquad N=r^2+mp^3 .                               \tag{1}
$$
不要求一条红弦的两端都被选中。若这样的图作 629 的旧图，每次至多用常数张，向后接有界步拆并且每张旧图使用次数有常数界，则相应取出闭层也满足 (1)。

<a id="cost"></a>

## 2　真实蓝边可以延伸

每张见证给一条长列或单格列上的端线 $f$，并给出 $K$ 的蓝边与它共用同一无第三真面交段的位置。若是单格列，这一点也在本岸长列的普通换面处。见证线段 $f$ 本身可向外走到三面点。沿 $K$ 蓝边无第三真面。因而只需计见证点所在的整段。

633 定理 3 在这里对单格列的相应端线也适用。复查其证明即可。用内部端线时，原起点或特殊片端线给出同一真实交段间隔的记录，长列的假定只用于排除三面点和带格原终端。这里相接点在长列上，绝无三面点。若见证 $f$ 的另一头恰有三面点，仍可用靠本端一侧的交段间隔，外缘的开子弦中点处于此间隔。若小表从另一头的三面点出发，就保住该点的三张真支撑，沿 $f$ 的定义对向本端方向读到第一个其他真面即可。纯边减半后只要求保住该端线及入射方向，633 定理 2 第一项足够。每道端线给常数次见证。故所有指定蓝边的真实纯标记数有可求和的指数矩。

<a id="negative"></a>

## 3　只向负号的一端走

一张 $G$ 中的三角形遇图而不遇蓝边时，按 637 沿两片追到横贯的折线。它在每条红侧上都交到图。其仿射高度 $h$ 减去 $U$ 在一条蓝边上处处为负，在另一条上处处为正。只用负号边的见证。

列端情形直接用 637 的最后一段。取横贯折线在该列中的一点，朝负号端的本列真角走。到第一次达到 $b$ 为止都在本列闭层内，故三角形实际碰到该列的终态图。由 630 支付。

在侧端情形，沿给出见证的红侧从负号点 $a$ 指向另一蓝端 $b_1$。沿同一排延伸至第一个不早于 $b_1$ 的选中端点 $b_2$，原排终端也可用。令 $s$ 为连接 $a,b_2$ 两个真实高度的空间弦。它在该格内，且在 $[a,b_1]$ 上不高于矩形红弦，因真高度凹。

取实际横贯折线碰到本侧红弦的位置 $x$。从 $x$ 沿红侧向 $a$ 走，仿射的 $h$ 在 $x$ 不低于 $s$，在 $a$ 严格低于 $s$，沿途不高于真高度。这最后一点由 $h-U$ 的凸性给出。若 $x$ 本已在 $s$ 上即可停止。否则直到第一次碰到 $s$，开路段都严格高于侧面下沿、严格低于真高度，投影在所用格的正厚直边开部。若三角形在到达前被自己的原边截停，则下列三种情况已经穷尽。

1. 原边横穿该侧，截点在边的相对内部。它向一侧进入格的开部，矛盾。
2. 原边在截点终止。这是侧面内一个标记原顶点，满足 627 的起点条件。若该位置低于本岸下沿，仍可在所用的对岸格内登记。这里若投影方向是平行切片，只可能是决定横标的那个原顶点。若在直接侧，按投影一般位置也只能是定义原边的一个端点。
3. 原边沿侧面走。按投影一般位置，只可能是定义该直接墙的原边。

所以除每侧常数个定义标签外，都得到 $s$ 上的实际接触。这里不曾要求新弦与矩形红弦之间的竖直区间仍在原列闭层内。

<a id="depth"></a>

## 4　向外补齐末端不增加无界重数

在一条排侧上，所有从左端出发的原区间 $[a,b_1]$ 深度至多 $D$。对固定位置 $y$，若它在延长段中而不在原区间中，则 $a$ 在 $y$ 之前或恰在此处的最后一个选中端点的左侧或等于该点。若 $y$ 本身是选中点，改用严格在它以前的最后一点。原区间必含这个先前的选中点，否则延长已提前终止。于是每个位置只多出至多 $D$ 个同向区间。反向也一样。由 640，全部延长弦的指数矩可求和。联合蓝边、两种负号见证和定义标签，应用凸性得 (1)。629 的向前追溯给出拆并结论。$\square$

对角两点解决了实际纯标记的计费。若要交给 639 求全部输入的矩，还需给出小样本中从一点到另一点的有界读法，不能把任意两个表项的配对当作线性表。

<a id="english"></a>

## English proof

For each blue end of a rectangular block $K$ on the surface of 633 choose one witness. It can be a long column traversed by the block, terminating at that blue end. It can also be a selected terminal at one endpoint of that blue end, on either bank of the incident red side, provided that the witnessing chain covers the full side interval with the same true roof. The opposite chain in 641 §3 has this property. Bound the multiplicity of the first type per column by $D$ and the depth of the original side intervals for the second type per oriented chain side by $D$.

**Theorem.** These blocks satisfy $\mathbb E\sum_K\exp(c_D|G(V_K)|)=O_D(N)$. The two records may be diagonally opposite. The result extends by 629 to bounded sequences of splits and mergers from boundedly reused old graphs.

Each blue side lies in the ordinary real intersection run of its witness. The run bound of 633 applies also to an endpoint supplied by a deleted singleton here. The meeting point is an ordinary switch on a long column and cannot be a band tip. If the other endpoint of the witnessing terminal is a triple, the open subchord in 622 is still in the same run. For a reading initiated at that triple retain its three faces and read in the direction of the present end up to the first other real face. Otherwise the sources in 633 §3 apply directly, including an opposite special piece with an ordinary crossing. The $G$ thinning needs only the terminal and the incidence direction by 633 Theorem 2. Each supplied terminal has bounded multiplicity. Thus the blue-side contacts have summable exponential moments.

A ghost meeting the graph away from both blue sides crosses between the red sides by 637, with its plane height $h$ strictly below the true height on one blue end and strictly above it on the other. Use only the negative end. For a column witness the crossing meets that column. Move toward its true corner on the negative end until hitting its final graph as in 637 and use 630.

For a side witness let $a$ be the selected negative end, $b_1$ the other end on this side and $b_2$ the first selected terminal at or beyond $b_1$ on the witnessing chain. Its original end is available. Join the true points at $a,b_2$ by $s$. This chord lies in the witnessing cell and is at most the block chord on $[a,b_1]$ by concavity. From the actual red crossing $x$ move along the side toward $a$. The affine $h$ is at least $s$ at $x$ and below it at $a$, and stays at most the true roof by convexity of $h-U$. Up to the first meeting with $s$ the open path is strictly above the floor and strictly below the roof. An edge stopping the path by a transverse intersection in its relative interior would enter the open cell. A vertex in the side plane can belong only to the defining edge in the direct case or be the unique vertex at that abscissa for a parallel cut. An edge running along the side must define the direct wall. Thus apart from a bounded number of labels per side we have actual contact with $s$.

Extending the unselected end to the next selected one keeps bounded depth. For rightward extensions newly covering $y$, the original intervals all cover the last selected point strictly before $y$. Otherwise the extension would have stopped sooner. Use the reverse order for leftward extensions. Apply 640 and combine the estimates by convexity. $\square$

Passing from these ghost moments to all actual contacts by 639 still requires a reading of the two positions. Arbitrary pairs of records cannot simply be listed at linear cost.
