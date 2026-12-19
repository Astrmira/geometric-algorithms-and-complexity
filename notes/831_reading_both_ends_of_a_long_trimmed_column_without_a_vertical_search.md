# 831　从长子列的一头读另一头，无须枚举列内可能的全部新增端线

2026-12-19 · [English proof](#english) · [近处来源表](655_temporary_blue_cuts_with_nearby_witnesses_and_a_return_to_the_original_columns.md#table) · [真折线](800_reading_a_distant_red_wall_by_walking_one_true_fold.md#main) · [首次达到阈值](801_no_transverse_crossing_of_an_old_column_seam_by_a_small_table_side.md#test) · [同端极值](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#second) · [两种读法](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#transfer) · [对端短秩](815_turning_paths_in_the_cartesian_tree_of_a_column_piece.md#main) · [横向延长](830_extending_every_rectangular_band_after_symmetric_horizontal_trimming.md#extend)

<a id="main"></a>

## 1　给一条折线和一个行进方向

用 830，$s,k$ 固定。只减半纯标记，真面和余量不变，以下候选全由小表产生。旧记录及旧列按 781、782、820 保留，固定纵向截短额外只试固定次数换面。全篇的有界重数和常数允许依赖 $s,k$。

**引理 1。** 有期望长 $O_{s,k}(N)$ 的起步表，可以列出每份子列端点所在的红侧、位置、真实支撑和局部方向。对长子列还可在同一表项中给出该列的两端及两侧。任意常数份指定实际记录以统一正概率同时入表。表项无需知道自己是否为实际记录。

再给一条位置已知的普通折线，沿它经过至多 $a$ 列到某一条长子列 $D$，该列含从此折线向给定方向的第一行。能以每起步 $(2+a)^{O_{s,k}(1)}$ 份资料，列出 $D$ 的两侧和所给方向的终端真折线。另一方向的列端不要求与所给折线相同。

**证明。** 对单个新端用 655 第 2 节，从旧来源沿同一真交段读有限多道格墙。也可按 799、800 沿真实折线的屋面内侧走，试前 $11(s+2)+2$ 只小表空间格的各侧。保住来源记录、端点所在旧列及沿途常数份入射即可。单格端也可用。小表不需要重做同一次开缝。

关键在于读另一端。设已知折线 $v$，所求上端是 $w$。按 830 引理 1，从 $D$ 沿 $v$ 继续至多 $s$ 列，能到一条**以 $w$ 为旧端且含从 $v$ 向上第一行**的旧列 $D^*$。原因是旧来源沿整条 $D$ 的高度共同延长而来。固定 $v$ 的走向，向两边列到距离 $a+s+2$，既可找到 $D$ 所在格，也可找到 $D^*$ 所在格。按 799，在保住所需极端格和 $D^*$ 时，只需试 $O(1+a+s)$ 只小表格，每格至多六侧。在 $D^*$ 的保留格中，普通折线和第一行给出同一排的一只单位。列举包含该单位的至多九条相邻小表旧列之并，或 820 固定截短时的有界偏移，便能读出 $w$ 及其支撑。沿 $w$ 回到 $D$ 的红侧靠支撑直线求交。各个方向和格的选择总数是所述多项式。

取 $a=0$ 且 $v$ 为长子列端点，给出第一项所需的整列记录。每次成功只要求保住常数份旧记录及原格，不沿任意长的 $a$ 步逐格要求保留。固定新端或子列几何及扇区，在同一大表上只有有界份对应记录，因相应开行单位及两岸入射唯一。$\square$

<a id="transfer"></a>

## 2　原边费及实际短弦

对长子列上的完整矩形，保留 806 的 $x_H,\gamma_H$。仍用 $G(A)$ 表示接触整图 $A$ 的纯标记。下列估计同时成立。

1. 806 定理 2 的秩及宽度两种读法，改用子列端点及长子列。宽度读法所到的列必须包含朝目标端的第一行。
2. 815 式 (2) 的对端短秩，改用整条长子列的两端。
3. 806 第 3 节同墙有界重叠的端点对检验，改用子列端点。

前两项中以 $a$ 记所用距离或秩，存在起步余项 $Z$，$\mathbb E\sum e^{c Z}=O_{s,k}(N)$，使
$$
              x_H\le Z+C\log(2+a),\qquad
           x_H+\omega(\gamma_H)\le 9|G(A)|+Z+C\log(2+a).         \tag{1}
$$
第三项在每一批有界重区间上对 $x_H$ 有同样的指数和界。

**证明。** 秩读法由引理 1 的新记录在同一侧按秩读。所给记录在邻排时，保留贴住所需第一行的旧格及其侧，这一岸在该处唯一。对端短秩先用引理 1 的成对记录。宽度读法用引理 1 后半。给定一档 $1+a<2^{j+1}$，每起步至多 $C2^{Cj}$ 份角对和红侧入射。矩形两头的旧长列只作保留要求，不沿远侧再试所有的开缝。

给定资料后，所检区间在旧长列内，未更改真面和空间格。801 的禁止横穿及沿包含次序第一次达到阈值都适用，沿墙两向共得 $2e^{-u/8}$ 的原边费尾界。直弦的名单固定，806 的 $p b-8g$ 估计原样成立。对每个起步和档先指定一份超过阈值的实际使用再要求保留，扣去 $C'(1+j)$ 求和得到 (1)。同墙读法只需要按引理 1 将各个端点分别放到相应侧的有序表中，应用 806 第 3 节的长短间隔计数。它用区间重叠深度，不用同一旧列中子列的个数。$\square$

<a id="extreme"></a>

## 3　两个极值都在同一头

在 802 的情形取长子列，$h$ 仍从一头数到两份所选极值中较远的一列。由引理 1 从第一份端点经 $h$ 步以内读出另一份端点和指定外墙，因最大公共区间的第一行也在另一条极值列。故 (1) 同样给出该外墙的原边费与直弦界，取 $a=h$。此处用的是 $h$ 条**子列**，其中沿所用行每一步过一道旧红缝。沿第一行不能在同一旧列中数到多条子列。

下一篇控制 (1) 中的纯标记项。

<a id="english"></a>

## English proof

### 1. Reading the other end

Use Note 830 with fixed $s,k$. Keep true faces and reserves fixed and thin only the pure marks. All tables below use the smaller realization. Use 781, 782 and 820 to retain old records and old columns, with bounded rank offsets for a fixed vertical trim. Constants may depend on $s,k$.

**Lemma 1.** A table of expected length $O_{s,k}(N)$ can report the side, position, true supports and direction at each subcolumn end. For long subcolumns it can report both ends and sides together. Any fixed number of specified actual records occur simultaneously with uniformly positive probability. Enumeration need not know which records are actual.

More generally, along a known ordinary fold, pass at most $a$ columns to a long subcolumn $D$ containing the first row towards a specified end. Its sides and the terminal fold in this direction can be listed using $(2+a)^{O_{s,k}(1)}$ possibilities per start. The starting fold need not be the other end of $D$.

For a single new end use Section 2 of 655 from its old source along the same true intersection interval. Equivalently try the sides of the first $11(s+2)+2$ cells just inside the roof as in 799 and 800. Retain the source, the old column at the end and the bounded number of incidences. This includes singleton ends and does not require the smaller sample to repeat the opening.

Let $v$ be the known fold and $w$ the desired upper end. By Lemma 1 of 830 a further walk of at most $s$ columns along $v$ reaches an old column $D^*$ having actual old end $w$ and containing the first row above $v$. This uses extension over the whole height of $D$. Try distance $a+s+2$ in both directions along $v$. By 799, retaining the necessary extreme cells and $D^*$ leaves only $O(1+a+s)$ cells to try, with at most six sides each. In the retained cell of $D^*$, the fold and first row specify a unit of the run. Enumerate unions of at most nine consecutive small-table old columns containing that unit, with any bounded offsets from 820. This reads $w$ and its supports. Intersect the line of $w$ with the sides of $D$.

Taking $a=0$ with $v$ a subcolumn end gives the joint record. Only constantly many retentions are required, independent of the longer walk of length $a$. The geometry and sector of a fixed record have bounded multiplicity in the large sample by uniqueness of local incidences. $\square$

### 2. Edge and chord costs

For rectangles of long subcolumns keep $x_H,\gamma_H$ of Note 806 and let $G(A)$ count pure marks on the full graph. The following readings remain valid on long subcolumns.

* Rank and width in Theorem 2 of 806, with the width target containing the first inward row.
* The short offset from the other end in (2) of 815, using the full long subcolumn.
* Bounded-overlap endpoint pairs on one wall as in Section 3 of 806.

For the first two, with $a$ the distance or rank, there are starting remainders satisfying $\mathbb E\sum e^{cZ}=O_{s,k}(N)$ and
$$
              x_H\le Z+C\log(2+a),\qquad
           x_H+\omega(\gamma_H)\le 9|G(A)|+Z+C\log(2+a).         \tag{1}
$$
The third gives a summable exponential moment for $x_H$ in each such family.

For rank start with the record from Lemma 1 and read on the same side. When starting across the wall retain the old cell abutting the first row on the required bank, unique there. For the opposite offset use the joint record first. For width use the second assertion of Lemma 1. At scale $1+a<2^{j+1}$ this gives at most $C2^{Cj}$ pairs of corners and side incidences per start. Retention of the old extreme columns suffices at the far sides.

The interval is within an old long column. The noncrossing and first-threshold tests of 801 apply without changing any spatial cell or true face. The two directions cost a tail $2e^{-u/8}$ for edges. The chord list is fixed, so the $p b-8g$ estimate of 806 applies. Preselect a violating use per start and scale, then request retention and subtract $C'(1+j)$ before summation. This gives (1). For same-wall readings put the separate endpoint records of Lemma 1 on the ordered wall lists and apply the long and short interval argument in Section 3 of 806. It uses overlap depth, allowing arbitrarily many subcolumns of one old column. $\square$

### 3. Extremes near one end

For the situation of 802 on long subcolumns let $h$ be the distance from the chosen end through the farther of the two selected extremes. Read the other end and specified wall from the first record within $h$ steps by Lemma 1. The first row of the maximal common interval lies in the other extreme column. Along that row each step crosses an old red seam, and a single old column contributes at most one subcolumn. Consequently (1) holds there with $a=h$.
