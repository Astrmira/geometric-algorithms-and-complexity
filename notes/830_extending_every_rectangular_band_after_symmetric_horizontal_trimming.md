# 830　从蓝接触的两头同步开缝后，剩下的长列都能横向延长

2026-12-19 · [English proof](#english) · [完整矩形](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [对岸排](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [两端截短](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#main) · [蓝接触](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [附加端线](820_extending_the_column_tree_bound_to_broken_cycles.md#main) · [切口估计](826_a_cutting_bound_by_the_actual_load_on_a_feedback_set.md#main)

<a id="main"></a>

## 1　开缝规则

取 782 的长列曲面。允许先做 652 的固定 $k$ 行纵向截短，见 820。以下把这一步后的列和端线叫旧列和旧端。蓝接触为两条极大行间的一段连续蓝配对。两相邻单位只有在接头处有全部四个相配时才继续，按扇区记录。列朝上或朝下仅是行序的局部选择。

固定整数 $s\ge0$。对**每一条**蓝接触，从左右两端各开前 $s$ 个蓝单位，不够则取并集。只做一轮。红配对暂时不动。被打开的蓝单位是其旧列内的一道新端线，连同旧端把每条旧列分成子列。称至少两行的为长子列，只有一行的为单格。以下只在长子列上用新矩形。讨论延长时总回到开缝**以前**的旧曲面。

每道新端线预选一头给出它的蓝接触端点。按 656 第 2 节，该处有一份旧端记录，可能在对岸。新端线所在列是从那头数的第 $d$ 列，$1\le d\le s$。沿该蓝线到这份旧记录都在同一普通真交段中。原来就在列端的用自己的记录。下文称这份固定旧记录为来源。一份来源至多供应 $O(1+s)$ 份端线和红侧入射，因为沿同一蓝接触的每一步都唯一，出发方向和扇区有界。

<a id="extend"></a>

## 2　同一列的所有行能一起延长

**引理 1。** 若 $D$ 是长子列，高度区间为 $[v,w)$，则它的整个行区间在旧曲面中向两侧各延长 $s$ 列，得到一只宽 $2s+1$ 的完整矩形。两端 $v,w$ 的来源均可取在该矩形的旧列上，而且是包含 $[v,w)$ 的旧列的相应端。

**证明。** 取 $D$ 内任意两相邻行。两者间的蓝单位保留，故向两侧各有至少 $s$ 个旧单位与其属于同一接触，这两个行单位能一起穿过相应的红缝。连续的两对相邻行共享中间一行。该行每一步只有一个直通方向，且一个单位属于唯一旧列。因此两对的延长在每个位置都落在同一旧列上。按行从头到尾接起来，得到整段同时延长。沿任一行严格前进，不会重复列，629 给出凸矩形。

若 $v$ 是新端，朝来源走到第 $d$ 道红缝。穿越该缝以前在同一次蓝接触内。朝 $[v,w)$ 的第一行还要过缝，因上段证明涵盖第 $d$ 步。越过后这一行所在的旧列一定以 $v$ 为端。否则在 $v$ 的另一侧也有相邻行在同一列中，653 的继续配对会使原蓝接触再走一步，矛盾。若来源原来按同一道端的另一入射记，固定改用包含第一行的这份端线记录即可。$w$ 同理。旧端直接用本列。$\square$

<a id="outside"></a>

## 3　允许从矩形外紧邻的单格作证

取长子列上的完整矩形 $K=X\times[a,b)$。将最左、最右列的延长各取朝外的 $s$ 列，限到所需区间，得旧曲面中的矩形 $K^+$。它是沿原行继续走到的同一串。即使 $b-a=1$ 也成立，因为两头所用的子列各有至少两行。

**引理 2。** 若 $K$ 的一道端线由串内或紧邻的子列端作证，允许紧邻单格，则该端线的来源是 $K^+$ 内或紧邻的旧见证，满足 710 的整排覆盖条件。若见证来自 $X$ 内，来源就在 $K^+$ 内。沿端线走回来源处不经过第三真面。

**证明。** 在 $X$ 内用引理 1，或将其横向范围限制到 $K^+$ 的相应部分。若见证在紧邻一列，来源从 $X$ 端列算起最多相距 $s+1$ 列。若所走方向朝内，就沿本矩形的端线走。若朝外，则在前 $s$ 步由端列延长得到的整段也走到同一位置。逐步核对如下。来源与新端之间的蓝接触的每一内接头在两行都配对，朝矩形内的第一行必走同一条路。在来源处若整个矩形还继续，含这第一行的旧列必在所需蓝端停止，与引理 1 相同。若仅在最外侧紧邻，则用 641，承载端线的对岸排覆盖最后一条列的整侧。紧邻旧端本身无须再走。开部都是同一普通真交段，端点用所在侧的入射。$\square$

这两个引理同时用了**每条**蓝接触和**相同的截短量**。任意挑选几条蓝线，即使每条都能在很近处找到来源，也不一定有这样的延长。

<a id="english"></a>

## English proof

### 1. Opening from both ends

Start with the long columns of Note 782, optionally after the fixed vertical trim by $k$ rows of Notes 652 and 820. Call these the old columns and ends. A blue contact is a continuous string of matched blue units between two maximal rows. Continue at a junction only through four matched sectors. Use a local row orientation.

Fix $s\ge0$. On every blue contact open the first $s$ units from either end, taking their union. Do this once. Keep red matches for now. The opened units subdivide old columns. A subcolumn of at least two rows is long. A one-row subcolumn is a singleton. Use new rectangles on long subcolumns. All extensions below use the old surface before opening.

For each new end fix a contact end from which it was opened. There is an old terminal record there by Section 2 of 656, possibly on the opposite bank. The unit is the $d$-th from that end, $1\le d\le s$. The entire passage uses one ordinary true intersection interval. Old ends use their own records. Call these records sources. Each supplies $O(1+s)$ new ends and side incidences, since continuation is unique and the initial directions and sectors have bounded multiplicity.

### 2. Extending a column

**Lemma 1.** Every long subcolumn $D$ with row interval $[v,w)$ extends in the old surface by $s$ columns in each direction over its full height. This gives a rectangle of width $2s+1$. Both sources can be taken at actual ends of old columns of this rectangle containing $[v,w)$.

Indeed each consecutive pair of rows in $D$ retains its common blue unit. Hence the pair extends together for at least $s$ old units on each side. Two successive pairs share a row, whose continuation is unique, and the shared unit determines the old column at each step. This joins all the extensions. Progress along a row is strict and Note 629 yields a convex rectangle.

For a new end $v$ follow the fold towards the source to the $d$-th seam. The first row on the inside crosses even this seam by the extension just proved. The old column containing that row on the far bank ends at $v$, since otherwise the pairing rule of 653 would extend the contact by one more unit. Use the terminal incidence of this column, changing the incidence at the same end if necessary. Apply the same argument at $w$. An old end uses the column itself. $\square$

### 3. Exterior witnesses

Given a complete rectangle $K=X\times[a,b)$ of long subcolumns, extend its outside columns outwards by $s$ each and restrict to the indicated height. The result $K^+$ is a complete old rectangle. Even a single row extends, since its two extreme subcolumns are long.

**Lemma 2.** If an end of $K$ is witnessed by a subcolumn in $X$ or immediately adjacent, including an adjacent singleton, its source gives an old witness in $K^+$ or immediately adjacent, with the full run coverage of 710. Interior witnesses give interior sources in the sense of belonging to columns of $K^+$. No third true face intervenes.

For a witness in $X$ use Lemma 1. For an adjacent one the source is at most $s+1$ columns from the extreme column of $X$. An inward passage follows the rectangle's end. An outward one agrees for the first $s$ steps with the extension of the extreme column. Indeed at every intervening joint of the blue contact both rows match, so the first inside row takes the same route. If this row continues at the source, its old column there ends on the specified fold as in Lemma 1. If the source is just outside, Section 3 of 641 gives an opposite run covering the entire last side. An adjacent old end needs no additional steps. All the passages are on the specified ordinary true intersection interval. $\square$

The extension uses a common trimming distance on every contact. Merely having some nearby sources for an arbitrary set of cuts need not give the same property.
