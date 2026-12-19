# 667　往两头各延长一次，任意子矩形只须看两条行

2026-12-19 · [English proof](#english) · [实际横贯](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#through) · [选中端点作弦](640_any_coarsening_of_the_selected_endpoints_on_one_red_side.md#chord) · [负号端](648_the_two_blue_ends_of_a_graph_can_be_paid_on_different_red_sides.md#negative) · [单调带](666_random_boundaries_and_a_common_fold_in_monotone_strips.md#main)

<a id="main"></a>

## 1　每条行的两份费用

在 666 的单调带中，暂设每个内间隙两端各自的移动量和每带首末高度都至多固定 $k\ge2$。不限制内部高度。采用 633 的长列，$G$ 为纯标记标签，$N=r^2+mp^3$ 中的 $m$ 恢复为输入实际三重交数。

**定理 1。** 可以为每行 $y$ 指定一个非负数 $B_y$，使
$$
                  \mathbb E\sum_y e^{c_k B_y}=O_k(N).          \tag{1}
$$
对带内每只完整矩形 $K$，列范围为任意连续原列，行范围为 $[s,t)$，均有
$$
                         |G(V_K)|\le B_s+B_{t-1}.              \tag{2}
$$
同一行可供任意多只矩形使用。(1) 只给每行付一次。以下专门把两种方向分开，下端 $s$ 用行 $s$ 的最右位置，上端 $t$ 用行 $t-1$ 的最左位置。

<a id="extend"></a>

## 2　不经过任何中途截短

一只矩形横跨从 $i$ 到 $j$ 的列。将它向右延长，直至行 $s$ 的右端。其间每列都有下端不大于 $s$，上端又不低于第 $j$ 列的上端。因此区间 $[s,t)$ 全部保留。反过来向左延长到行 $t-1$ 的左端，也全程保留 $[s,t)$。按 653，经过的行都整边配对，故延伸部分各是一只完整矩形。蓝边一直沿同一普通真交段，接头没有第三真面。

先把每条行的两条蓝侧的整段 $\widehat f$ 所遇纯标记数记入 $B_y$。用行的任一外露端的单格列作证，由 633 和 648 第 2 节，一条旧记录只供应有界多份，这一项满足 (1)。

再取 $i\in G(V_K)$，且它不碰所用的两条蓝整段。按 637，接触在四角图上横贯，蓝端严格异号。若 $s$ 为负号端，取右红弦上的实际触点。延伸部分若非空，它的左红弦是同一条弦。将 637 再用于这**一只**延伸矩形。由于没有整段接触，实际触点一直传到行 $s$ 最右处，负号端仍为 $s$。这里可以越过任意多列。若 $t$ 为负号端，同理向左。这一步用到了连续配对和 629 的闭层无标记原边，故支撑平面上的传播始终给出实际三角形的接触。

<a id="anchor"></a>

## 3　同一负号端只选最贵的一条补弦

以行 $s$ 最右的红侧为例。对岸与此行相配的是已删单格列，在该侧的 $s$ 有选中端点。按 641 第 3 节，对岸同一排仍覆盖本岸整条长列的高度范围并共享真高度。按 648，从 $s$ 朝 $t$ 补到不早于 $t$ 的第一道选中端点。在实际红弦接触和负号端之间，必实际遇到这条补弦，或属该侧常数个定义标签。

在这条行的这个端，取上述补弦纯标记数对所有可能 $t$ 的**最大值**，加一个常数计入 $B_s$。这是有限取大。对反向的另一端同样处理。每个极端原列的一个外红侧上，暴露行数在内间隙至多为移动量，在带端至多为首末高度，故最多 $k$。在对岸同一排侧上，各本岸长列的原区间开部不交，端点重数有界。于是取大所选的原区间深度是 $O(k)$，即使最贵的选择依赖全部标记。按 648 第 4 节，向外补齐仍有此深度界，640 的任意选弦定理给出 (1)。联合蓝整段和定义标签得 (2)。$\square$

不等式 (2) 的几何延长不要求小步移动。移动量上界只用来控制最后所选弦在同一侧的重数。

<a id="near"></a>

## 4　当一头能就近找到列端

(2) 的两项可以**各自**改用局部费用。若从 $K$ 出发，保留整个 $[s,t)$ 可到一条以 $t$ 为上端的原列 $D$，也允许 $D$ 在 $K$ 内，则可将 $B_{t-1}$ 换成
$$
                   C(D)=\omega(b|_D)+
                             \omega(\widehat f_D^-)+
                             \omega(\widehat f_D^+).
$$
下端同理。把蓝线接触逐端给各自名单。否则若为负号端，按第 2 节搬到 $D$，在 $D$ 的小带上由 637 朝该端真角走，途中实际遇到 $b|_D$。位于 $K$ 内时直接由 637 横贯折线取 $D$ 上的点。这一证明与另一端的见证选择无关。按 630、633，$\mathbb E\sum_D e^{cC(D)}=O(N)$。一头连续很多块不变时，每块可用各自的列端。

<a id="english"></a>

## English proof

### 1. Row prices

Consider the monotone strips of 666. Bound the displacement of each end in one step and the first and last heights by a fixed $k\ge2$. Interior heights are unrestricted. Write $N=r^2+mp^3$ with $m$ again the actual triple count.

**Theorem 1.** Give each row $y$ a price $B_y$ with $\mathbb E\sum_y e^{c_k B_y}=O_k(N)$. For every full rectangle $K$ on consecutive original columns and rows $[s,t)$ we can do this so that
$$
                        |G(V_K)|\le B_s+B_{t-1}.
$$
The price is paid once per row in the moment bound. We will separately estimate its multiplicity in the schedule.

### 2. Extending without clipping

Extend to the right end of row $s$. Each intervening column starts at or below $s$ and ends at least as high as the last column of $K$. Thus the full interval survives. Extending left to the start of row $t-1$ works by the reverse argument. Contacts are complete on these intervals by 653. Each extension is a full rectangle, with each blue side on the same ordinary real run as before.

Include both extended blue run counts of each row in $B_y$. Use a deleted singleton at an exposed end of the row as witness in 633 and Section 2 of 648. The record multiplicities are bounded. Consider a ghost meeting the four-corner graph and missing both extended runs. By 637 it crosses between the two red chords with opposite signs at the blue ends. If $s$ is negative, the actual contact on the right chord of $K$ is also a contact on the left chord of its right extension, when nonempty. Apply 637 to this one extension to reach the right end of row $s$ with the same negative end. For negative $t$ go left. The closed layers avoid marked edges by 629, which keeps the contacts on the actual triangle throughout.

### 3. Maximizing over the positive end

At the right end of row $s$ the opposite deleted singleton has a selected endpoint at $s$. The same opposite chain covers the entire height of the incident long column and shares its true roof by Section 3 of 641. Complete the chord from $s$ to the first selected endpoint at or beyond $t$. By 648 the triangle actually meets this chord or is one of a bounded number of defining labels on the side.

Add to $B_s$ the largest such ghost count over all possible $t$ and a constant. Do the reverse at the other end. At most $k$ rows are exposed per side of an extreme column since exposure is the displacement at an internal gap or the height at a strip end. On any given opposite chain side the intervals of the incident columns have disjoint interiors and bounded endpoint multiplicity. Thus the chosen intervals have depth $O(k)$ even after taking a sample-dependent maximum. Completion preserves this depth bound by Section 4 of 648. The arbitrary chord estimate of 640 gives the required moment. Combining with the two real runs proves the theorem. $\square$

The extension itself allows unbounded jumps. The bound on jumps enters in the multiplicity of the maximizing chords.

### 4. Independent local substitutions

Either endpoint charge can be replaced on its own. If a column $D$ ending at $t$ is in $K$ or can be reached while retaining all of $[s,t)$, replace $B_{t-1}$ by
$$
             C(D)=\omega(b|_D)+\omega(\widehat f_D^-)
                                +\omega(\widehat f_D^+).
$$
The lower end works likewise. Pay a blue hit at its own end. Otherwise, for this negative end extend to $D$ as above. At $D$ use the crossing in 637 and move toward the corresponding true corner until meeting $b|_D$. If $D$ was already inside, use the original crossing. This does not depend on the other witness. By 630 and 633, $\mathbb E\sum_D e^{cC(D)}=O(N)$. Many consecutive blocks with the same end can use their own columns.
