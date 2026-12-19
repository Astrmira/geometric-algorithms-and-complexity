# 869　从没有对齐的一头按整组截短，如何找到原来的停止

2026-12-19 · [English proof](#english) · [共同延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#extend) · [变长延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [端的分类](846_only_the_exposed_ends_of_blue_contacts_require_future_insertions.md#main) · [整组](851_opening_a_blue_contact_between_two_original_stops.md#main) · [单侧](860_cutting_part_of_a_blue_contact_from_a_single_original_end.md#main) · [动机](867_an_output_bound_for_holes_with_few_changes_of_vertical_order.md#inverse)

<a id="main"></a>

## 1　只对行未同时停止的位置计步

取 851 的极大列组 $G$，原宽 $d_G$，所有原红配对暂时不动。固定正整数 $S$。一道原蓝接触 $b$ 是一段连续蓝配对，沿线经过的各组都是整宽。若在 $b$ 的一头，贴线的两个行单位至少有一个能沿红侧向外继续，就称它为未对齐端。否则为对齐端。这里的继续只指原长列之间的红配对，见 846。

从每个未对齐端 $e$ 沿 $b$ 向内走前 $S$ 组，不足则走完。将走到的每组在这条线处整宽打开，重复的只开一次。组 $G$ 上被选高度 $t$ 的距离 $\lambda(G,t)$ 取所有走到它的来源中最小的组序号，第一组计一。固定一只取到最小值的来源 $e(G,t)$，平局任选。原端距离为零，组内未选线距离记为无穷。每一来源至多供应 $S$ 个组内选线。选线同时切成段，保留单行段的资料。

沿一条原蓝接触，从一组靠近来源的一面墙到来源还需越过 $\lambda-1$ 条组间界。其间有 $\lambda-1$ 只完整组待补。以下延长时始终回到**原配对**，每一步越过一条组间界后，继续到所入组的另一面外墙。

<a id="extend"></a>

## 2　第一次不能整段通过的地方

**引理 1。** 给一组 $G$ 中的一段连续行 $J$，端点之一是 $t$。设从 $G$ 朝某侧，紧贴 $t$ 且属于 $J$ 的那一行能沿其蓝边连续经过另外 $a$ 组，$0\le a\le S$。若 $J$ 内部没有距离至多 $a$ 的横线，则整个 $J$ 都能沿该路延长这 $a$ 组。

**证明。** 假设第一次不能延长整段的是第 $j$ 次过界。此前各组上均有完整的 $J$。紧贴 $t$ 的行能过界，从这行向 $J$ 中走，到第一次不能把下一行沿同一组配对过去为止。当前两行间的蓝线 $z$ 在此墙停止。事实上，若它通过，则两道红配对都存在，且进入对面同一原列，在对面也有蓝配对。由 653 的继续规则，这两行就能一起过去。另一方面较早的那一行能过墙，所以这头未对齐。沿 $z$ 往回，前 $j$ 组正好走到 $G$，因为此前的延长在每组上均为完整矩形。于是 $\lambda(G,z)\le j\le a$，矛盾。若 $J$ 仅一行就只用给定的路径。每次进入一组后可横过全组，故归纳成立。$\square$

**推论 2。** 若 $J$ 的端 $t$ 是组内选线，且内部没有距离严格小于 $\lambda(G,t)$ 的选线，则可连同 $J$ 一直延到指定来源墙。若 $J$ 在切后单段内，结论自动成立。若两端都需延长，且每一内部分界的距离至少为两端距离的最大值，就能保住两份来源。

**证明。** 取 $a=\lambda(G,t)-1$。沿 $t$ 的原接触，两行在这些组中均继续。引理给出整段。两端若在不同方向就各延一侧，同向取较远的一份，较近的原见证在其中或紧邻。若越过较近的来源，贴该端且在 $J$ 内的行已到对岸，所入原列必在此端停止，否则原蓝接触还会继续。由 641 第 3 节及 656 第 2 节，在来源墙的见证排覆盖所用高度。$\square$

<a id="outside"></a>

## 3　借紧邻外侧的角

设 $K$ 由切后各段的完整宽度及共同的行区间 $J$ 组成。和 863 一样，允许在 $K$ 内及紧邻外侧给端角，紧邻单行段也可用。每端只给一份，所用端线的入射朝向 $J$，经过紧邻墙时使用同一真高度的配对行。

**引理 3。** 可向左右各补至多 $S$ 只原组，使两端的原见证均可用。每份补宽度不超过迫使这次延长的端角从来源到所在组的总原宽，含所在组。若只给一份端角，对这一份也成立。

**证明。** 原端直接用。内部选线从所给组沿水平线到来源，若经过矩形外墙，就从最后一只内部组用引理 1。若所给组选在外侧，先在共墙核对这道蓝线。若已是原停止，直接用共墙的原记录。否则原接触过墙。来源在朝内方向时按上面的内部情形处理。若在朝外方向，从 $K$ 的最边一组至多向外再走 $\lambda$ 组，即先进入紧邻的组，再走至来源墙。第一行确能走完，且最边段的 $J$ 中没有任何选线。因此引理 1 适用。在同一侧取所需最远的来源，推论 2 的最后一段仍适用。左右补带都在原矩形的行上，故能一起使用。$\square$

当共墙本身已停止时，这个就近记录可以预先加进该端角的名单。一只原停止除本地使用，还可能从接触的两头各向内供应至多 $S$ 组。即使把所有入射都计入，重数也是 $O(1+S)$。

<a id="english"></a>

## English proof

Use the maximal groups of 851, with original widths $d_G$. Each original blue contact traverses whole groups. An end is unaligned when at least one of the two adjacent row units continues across that red side in the original long-column surface. From each such end open the first $S$ groups along its contact, or all if shorter. Here $S$ is a fixed positive integer. At a selected level $t$ in $G$ let $\lambda(G,t)$ be the least group index from such an end, counting the first group as one, and fix a minimizing source. Give original ends distance zero and unselected interior levels infinite distance.

**Extension lemma.** Let $J$ be a row interval in $G$ with an end $t$. Suppose its row next to $t$ continues along that edge through $a$ further groups, $0\le a\le S$. If no level strictly inside $J$ has distance at most $a$ then all of $J$ extends through these groups in the original surface.

Indeed at the first unsuccessful boundary, say number $j$, walk within $J$ from its continuing row until the first transition where both rows cannot be carried into the same opposing original group with their blue pairing. This blue level stops there by the four-incidence rule of 653, and at least the preceding row goes through. The end is unaligned. All previous extensions were complete rectangles, so tracing that contact back reaches $G$ as its $j$th group. This gives an interior distance at most $j\le a$, a contradiction. Inside each matched group extension goes across its whole width. For a single row use the given continuation.

Thus an interval ending at a selected $t$ reaches its fixed source provided no interior level has distance strictly less than $\lambda(G,t)$. Take $a=\lambda(G,t)-1$. If this works for both ends, extend to the farther source on each side. On passing a nearer source, the original column entered by the row in the interval must stop at the indicated level or the contact would continue. The witness run on that wall covers the required height by 641 and 656.

For a common interval $J$ of complete piece widths take one witness per end inside or immediately outside the rectangle, including an adjacent singleton with the specified incidence. Original ends work directly. For an internal group follow the contact toward its source, extending from the last internal group if necessary. For an external group, if the original contact stops on the common wall use that local original record. Otherwise it continues. An inward source reduces to the internal case. For an outward source, start in the extreme internal group and traverse at most $\lambda$ additional groups including the outside group. The first row continues and the internal piece has no selected level strictly inside $J$, so the extension lemma applies. Keep the farthest requested extension on each side. Each added width is bounded by the total original width from the corresponding source through its assigned group. The local alternative can be fixed in advance. An original end supplies at most $O(1+S)$ incidences including these local choices.
