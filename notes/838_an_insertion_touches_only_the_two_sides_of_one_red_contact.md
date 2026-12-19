# 838　逐条加入红接触，每次归并都在新缝的某一侧

2026-12-19 · [English proof](#english) · [次序](575_inserting_red_intervals_and_charging_only_blue_prefix_records.md#schedule) · [保留集](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#thin) · [两岸](641_sharp_cuttings_for_rooted_trees_of_nested_columns.md#ends) · [接触端](656_shortening_horizontal_contacts_even_when_both_rows_continue.md#ends) · [几何层](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main) · [复原](833_restoring_trimmed_singletons_and_the_middle_cutting.md#main)

<a id="main"></a>

## 1　用两个相邻状态定位所有变化

取 782 的原长列曲面。以下可在互不相交的一批整分支上做，允许重边。红为列间接触，蓝为行间接触。每次接触均沿普通内接头延续，在边界停止。相邻扇区的解释沿用 581。宽和距离均按**原列**数。用任意次序逐条加入红接触。

给定已加入集 $R$，取 581 的整列作为当前的块，展开到原曲面上。具体地，沿一条蓝接触 $b$，只在其内部遇到的第一条和最后一条 $R$ 之间保留蓝配对，遇到至多一条时全部断开。各行中仅在已加入的红接触和原边界处分段。保留的蓝配对将相等宽度、分隔一一对应的行段叠成完整矩形。即使同一真折线给出多段接触，也分别处理。

**引理 1。** 每块的两道蓝端均有 710 的原端线见证，位于块内或紧邻。

**证明。** 若端行上某列在此停止，取该端。否则每列都在原曲面上跨过这道蓝端，沿整宽属于同一条 $b$。确实相邻两列都继续时，另一行也沿同一道红侧相配，见 653 第 2 节。设端行段两侧的红分界都在 $b$ 的内部，则它们都是已加入的横穿，整段蓝配对保留，矛盾。因此至少一侧已到 $b$ 的原端点。按 656 第 2 节在对岸取端线，可以是被删单格的端。对岸的排覆盖本岸该原长列的整侧，见 641。行中各段横过的真折线连续且无三面点。$\square$

<a id="event"></a>

## 2　新红缝的一侧何时撤去蓝线

插入 $e\notin R$。令 $\mathcal D_e$ 是在开部被它穿过的所有旧块。先把每块沿 $e$ 拆成两块，再撤掉多余蓝线。

**引理 2。** 每个旧块只受一次红拆。$e$ 从一端起穿过第一块后，每开始一块都在某条蓝接触上遇到一个交点，该交点从至少一头看是新的前缀纪录，即这一头与 $e$ 之间没有先加入的红接触。反之亦然。两个方向都作纪录的交点只计一次。

设在 $e$ 的右侧撤去了一段蓝线，左右取局部方向。则它恰从 $e$ 走到右侧遇到的第一条已加入红接触，左侧直到原蓝接触端点都没有先加入的红接触。左侧撤线时方向相反。每一交点至多撤一段。

**证明。** $e$ 内部没有边界，进入完整矩形就沿整条红弦贯穿，沿直线严格前进。同一块不重复。每个内部交点在旧状态是切口，当且仅当交点左、右两边中至少一边未遇到 $R$。两边均未遇到时，插入后仍无配对。两边都遇到时，该处原来就配对。只有一边遇到时，从交点到这一边的第一条已插入红线成为新增配对。以上列尽配对变化。$\square$

<a id="bank"></a>

## 3　分批归并

所以每只需要归并的新块 $K$ 都有 $e$ 作为完整一侧。用右侧说明。新增配对的两行均在 $e$ 上，在其右侧各走到同一条已插入红线。配对继续叠起来时，行段左界仍是 $e$，右界及中间分隔都一致。无法绕过 $e$ 的端点继续叠，因为在 $e$ 的端点至少一条原列停止，若只有左列停止，右列的跨端蓝接触在此到头，从右不能配到紧邻 $e$ 的第一个单位。也可直接用 581 的整列对齐，保留的蓝配对经过红侧时必须有同一条保留红接触在其内部横穿。

在 $e$ 靠 $K$ 的一岸，每段待撤蓝线给出一个分界。沿该列的行序排列这些分界，初态是红拆后各块，合并任意相邻两段都是合法的整侧蓝并。记 $D$ 为 $K$ 的宽，分界 $z$ 到左方原蓝接触端点的距离为 $\delta_z\ge1$。于是紧邻 $z$ 上、下两行在红拆前各自所属的旧块宽度都至少为
$$
                                  D+\delta_z.                     \tag{1}
$$
因为这两行从左端点到右分界均直通，途中无旧红切口。红拆前沿 $e$ 的每个旧块至多邻接两道这类分界。由引理 2，可同时计两岸。

空集起步时的块是原极大行。全部插入后的块宽一，恰是 830 中 $s=1$ 的所有子列，含单格。最后须按 833 再作一次列内复原。

<a id="english"></a>

## English proof

Use the long columns of 782 on any collection of whole components. Count widths in original columns. For a set $R$ of inserted red contacts, expand the columns of 581 back to the original surface. A blue contact keeps the units between its first and last internal crossings in $R$, keeping none with fewer than two crossings. Rows split only at retained red contacts and original ends. Paired row intervals have identical internal separators and stack into rectangles.

**Lemma 1.** Each blue end of a current rectangle has an original witness as in 710, inside or immediately adjacent.

If a column stops on this end, use its terminal. Otherwise all columns continue across the end on the original surface. By 653 the opposite row pairs across the same walls, so a single blue contact spans the width. If both red sides were interior to that contact, both would be retained crossings, forcing the pairing across the whole interval. Thus at least one side is an original contact endpoint. Use the opposite terminal from 656, possibly on a deleted singleton. The opposite run covers the required original column side by 641. All continuations lie on one regular true fold. $\square$

**Lemma 2.** Insert a red contact $e$. First split the old blocks $\mathcal D_e$ crossed by its interior. The first block starts at the end of $e$. Each later block starts at a crossing where at least one direction on the blue contact sees no earlier insertion between the endpoint and $e$. These are exactly the prefix records, counting a two-sided record once.

Indeed, $e$ has no internal boundary and crosses each convex block on a full chord at most once. An internal crossing is on an old cut exactly when at least one of the two directions lacks an earlier crossing. If both lack one, there is still no pairing after insertion. With earlier crossings on both sides the pairing was already present. With one such side, precisely the segment from $e$ to the first earlier crossing on that side becomes paired. Thus each crossing releases at most one segment. $\square$

Every new block requiring a merge has $e$ for a full side. For a release to the right, the two rows start at $e$ and run to the same next red separator. Further paired rows must keep both separators and all intermediate divisions. At the end of $e$ at least one original column stops. Even if only the left one stops, the blue contact on the right then has its original endpoint here and cannot pair its first unit. Equivalently, continuation of a paired interval across its red side requires a crossing in the interior of the same retained red contact.

For a resulting block of width $D$, list the released boundaries in order along $e$. Any adjacent intervals can be merged on a complete side. If $z$ is a released boundary, let $\delta_z$ count columns to the original endpoint on the left. Both incident rows have old block width at least $D+\delta_z$, since they continue over this width with no earlier red cut. The same holds in reverse. Each old split block is incident to at most two releases, counting both sides by Lemma 2.

The starting blocks are maximal rows. With all red contacts inserted the width is one but the blocks are the subcolumns for $s=1$ in 830, including singletons. Use the additional restoration of 833.
