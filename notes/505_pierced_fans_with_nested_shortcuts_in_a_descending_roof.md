# 505　向下换扇心时，中间的底边可以在不同时刻退出

2026-12-18 · [English proof](#english) · [全部支撑](504_global_support_for_a_fan_and_all_its_removed_ears.md#main) · [两层凸体的填充](469_separating_a_few_side_patches_between_convex_bodies.md#main) · [上升情形](506_shortcuts_of_a_rising_fan_cancel_the_entire_ear_history.md#main)

<a id="main"></a>

## 1　允许每步用新弦缩短底链

初始底链为 $B_0,\ldots,B_b$，$b\ge1$，扇心依次为 $A_0,\ldots,A_r$，$r\ge1$。写 $S_i$ 为第 $i$ 步结束时仍在底链上的有序下标，$S_0$ 为全体，
$$
                     S_0\supseteq S_1\supseteq\cdots\supseteq S_r .
$$
始终保留首末两条初始边，即 $0,1,b-1,b\in S_r$。记 $f^i_{cd}$ 为通过 $A_i,B_c,B_d$ 的仿射高度，其中 $c,d$ 为 $S_i$ 中相邻下标。要求如下。

* 以 $O=A_0$ 满足 [503](503_supporting_chords_seen_from_the_first_fan_center.md#main) 的初始角度与支撑条件。每一态的 $\bar A_i$ 都在每条当前有向底边的严格左侧。末态扇面均支撑末态全体底点。
* 第 $i$ 态变到第 $i+1$ 态时，每条新底边 $B_c B_d$ 与原来在 $c,d$ 之间的子链围成的部分按 [504](504_global_support_for_a_fan_and_all_its_removed_ears.md#main) 补耳片。用的是 $S_i$ 的点。投影严格正向。旧耳片永远保留。在每一态，当前扇面与接在其上的全部耳片组成的树上，每条父子边两侧都局部凹。
* 每一步把**新扇面和这一步新添的耳片**分别与 $A_i$ 取锥。旧心在这些新片平面上或上方。所有得到的满维四面体开内部两两不交。允许退化四面体。

记满维四面体的并为 $J$。这些是假设在一整块上可直接检查的局部条件。特别是没有要求任一中间态的投影域为凸集。

**定理 1。** $J$ 可以用
$$
                \boxed{O\left(\min\left\{\sum_{i<r}|S_i|,\
                                      b+r^3\right\}\right)}        \tag{1}
$$
只内点不交的四面体填满，允许附加点。原来的 [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#main) 要求底边一直不变。这里可以不断跳过不同的中间底点，且单步新增耳片数量不受限制。

<a id="outer"></a>

## 2　所有中间态都在同一外凸体内

沿任一未改动的有向底边，高度平面可写成一个固定仿射式加上在左侧为正、边上为零的仿射式的倍数。因为旧心在新平面上或上方且两心投影都在左侧，该倍数不增。因此在第 $i$ 态，凡当前仍是初始相邻对的 $c,d$，都有 $A_i\le\pi_{cd}$。特别包括两端，其中 $\pi$ 由 503 定义。

若当前相邻对 $c,d$ 跳过了初始顶点，沿 $B_c B_d$ 有一张耳片，第三顶点为 $B_e$，$c<e<d$。由 [504 式 (2)](504_global_support_for_a_fan_and_all_its_removed_ears.md#inside)，$f^i_{cd}\le\pi_{cd}$ 在该边左侧成立，故 $A_i\le\pi_{cd}$。这只用此处局部凹性与初始扇形，无需中间态支撑整个底链。

每个 $A_i$ 因而通过 503 式 (2) 的检查，在全部初始扇面下方或面上。取一只含全部点于开内部的大盒子，与初始扇面以下的闭半空间相交，得到凸体 $C$。所有顶点都在 $C$ 内，所有初始扇面三角形都在 $\partial C$ 上。

<a id="inner"></a>

## 3　末态的耳片也全部在内凸体表面

把所有耳片按其弦的包含次序排列。逐步缩短子列只会在原有小树之上添新根，所得正是 504 的递归。因 $A_r$ 已通过 503 式 (2)，由 504 定理 1，末态扇面和历次耳片的所有平面都支撑 $A_r$ 与全部初始底点。用这些平面以下的闭半空间再裁 $C$，所得 $K$ 含 $A_r$ 和全部底点，末态扇面及所有耳片都在 $\partial K$ 上。$C,K$ 合计有 $O(b+1)$ 个面，故总复杂度为 $O(b+1)$。

除这两端外，$\partial J$ 只可能落在
$$
             [A_i,A_{i+1},B_0],\quad [A_i,A_{i+1},B_b]
                                  \qquad(0\le i<r)                 \tag{2}
$$
上。具体地，新扇面按 $[A_{i+1},B_c,B_d]$ 定向，耳片按 $[B_c,B_e,B_d]$ 定向，水平投影均为正。把旧心放在四面体顶点表首位，所有非零体积符号相同。共边取锥的侧面符号相反，余下旧底边取锥恰与上一步的扇面相消。旧耳片只出现一次。因而只剩初始扇形、末态扇形、历次耳片及 (2)。按 [470 §2](470_many_changes_of_apex_over_the_same_polygonal_chain.md#boundary) 对光滑向量场取通量，退化项亦可参加相消。

沿两条一直保留的端边，平面系数不增，所有 $A_i$ 都在相应末态平面上或上方。故 (2) 中的三角形均含在 $C$ 中，并分别由这两张末态平面与 $K^\circ$ 分开。

<a id="cost"></a>

## 4　不必判断整个内体在哪一侧

若 $J$ 非空，$C$ 满维。由上段，$K^\circ$ 不遇 $\partial J$，所以其开内部若非空，要么全在 $J$ 中，要么全在外面。前者直接取锥填好 $K$。在 $C$ 内、$K^\circ$ 外照 [469 §2–3](469_separating_a_few_side_patches_between_convex_bodies.md#clip) 使用两张分离平面和至多 $2r$ 只侧片，得到 $O(b+r^3)$ 只开内部不遇 $\partial J$ 的四面体。逐只选取内部在 $J$ 中的那些，取闭包即可。$K$ 低维时同一证明适用。

第 $i$ 步有 $|S_{i+1}|-1$ 只新扇面和 $|S_i|-|S_{i+1}|$ 只新耳片，直接取锥也只用 $|S_i|-1$ 只。取小即得 (1)。$\square$

<a id="english"></a>

## English proof

Start with $B_0,\ldots,B_b$, $b\ge1$, and apices $A_0,\ldots,A_r$, $r\ge1$. The active index sets decrease from the full $S_0$ to $S_r$ with $0,1,b-1,b\in S_r$. For consecutive $c,d$ in $S_i$ denote the plane through $A_i,B_c,B_d$ by $f^i_{cd}$. Assume the initial angular and support conditions of [503](503_supporting_chords_seen_from_the_first_fan_center.md#english) with $O=A_0$. Each apex projects strictly to the left of each current directed edge. The final fan planes support all final active base points.

At each step, between a new edge $B_c B_d$ and the old subchain of $S_i$ put ears as in [504](504_global_support_for_a_fan_and_all_its_removed_ears.md#english), with positive projected orientation. Old ears persist. At every stage the current fans and the trees of all attached ears satisfy local concavity across parent-child edges. Cone the new fan faces and just the newly added ears to $A_i$. The old apex lies on or above their planes. The full-dimensional tetrahedra over all steps have pairwise disjoint interiors. Degeneracies are allowed.

**Theorem.** The union $J$ of the full-dimensional tetrahedra admits an interior-disjoint filling, with Steiner points allowed, of size
$$
                       O\big(\min\{\sum_{i<r}|S_i|,\ b+r^3\}\big).
$$
The intermediate projected regions need not be convex. Arbitrarily many intermediate vertices may drop out at different steps.

Over an unchanged base edge write the height as a fixed affine function plus a coefficient times an affine function zero on the edge and positive to the left. The coefficient is nonincreasing, by the old apex comparison and strict left sides. Thus for every current original edge, including both end edges, $A_i\le\pi_{cd}$ in the notation of 503. Over a current shortcut the adjacent ear and the parent-child inequality of 504 give $f^i_{cd}\le\pi_{cd}$ on the left. Therefore every $A_i$ satisfies the hypothesis of 503 for $S_i$, and lies below or on all original planes. Intersect their lower half-spaces with a large box containing the points strictly inside. The resulting $C$ contains every vertex and the original fan triangles are on its boundary.

All ears are nested since a step only adds new roots above previous trees. Apply 504 with $A=A_r$. The final fans and all ear planes support $A_r$ and the entire original base. Cut $C$ further by their lower half-spaces to form $K$. The final fan triangles and all ears are on $\partial K$. Both polytopes have total complexity $O(b+1)$.

Apart from these two sets of faces, $\partial J$ is covered by the $2r$ side triangles $[A_i,A_{i+1},B_0]$ and $[A_i,A_{i+1},B_b]$. Indeed orient each new face by positive projection, ordering it as $[A_{i+1},B_c,B_d]$ or $[B_c,B_e,B_d]$. Prepending $A_i$ gives a common sign to all nonzero volumes. Cones on shared edges cancel. Cones on old base edges cancel the previous fan faces. Each ear remains once. Flux against smooth vector fields as in [470](470_many_changes_of_apex_over_the_same_polygonal_chain.md#english) justifies cancellation even for degenerate terms. The planes of the two persistent end edges have nonincreasing coefficients. Every apex is on or above the corresponding final plane. Thus the side triangles lie in $C$ and are separated from the interior of $K$ by just two such planes.

For nonempty $J$, $C$ has full dimension. The interior of $K$ misses $\partial J$, so if nonempty it is wholly inside or outside. In the former case fill $K$ by coning. Apply the construction in [469](469_separating_a_few_side_patches_between_convex_bodies.md#english) outside the interior of $K$, with two separating planes and at most $2r$ side triangles. Among $O(b+r^3)$ tetrahedra with open interiors missing $\partial J$, retain those inside and take closures. This includes lower-dimensional $K$. Direct coning uses $|S_{i+1}|-1$ new fan faces and $|S_i|-|S_{i+1}|$ new ears at step $i$, proving the other option. $\square$
