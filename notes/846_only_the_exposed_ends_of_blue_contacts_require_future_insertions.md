# 846　压缩后只有朝向原缺口的蓝端还需等待红接触

2026-12-19 · [English proof](#english) · [普通横穿](581_thinning_red_seams_by_splitting_only_the_ends_of_blue_contacts.md#thin) · [初态](845_starting_at_arbitrary_red_seams_and_compressing_full_row_contacts.md#main) · [动态块](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md#main) · [可变延长](839_extending_merge_intervals_by_a_variable_distance.md#main) · [实际费用](841_paying_for_the_swept_layers_of_an_arbitrary_red_order.md#main) · [复原](833_restoring_trimmed_singletons_and_the_middle_cutting.md#main)

<a id="main"></a>

## 1　哪些小段仍要处理

在原曲面上一条蓝接触 $b$ 的一头，若这头是相邻两条极大行在该方向的共同端点，称为对齐端。否则称为未对齐端。定义不看 $F$。一条原接触分别计两头。

按 845 用 $F$ 切成行段并压缩。每只初态矩形当一行，内部仍保留全部原列分隔。沿 $b$ 处理它在 $F$ 横穿之间及外侧的小段。若小段两岸已压入同一行，称其已压缩，其余称为余段。

**引理 1。** 每一余段至少有一头是原未对齐端。两头都是 $F$ 内部横穿的段无一留下。每个原未对齐端至多给一段。

**证明。** 小段内部没有 $F$ 横穿，故在每一岸都在一条行段内。内部没有单岸的 $F$ 分界，因为原接触在普通内点延续。若一头是 $F$ 的内部横穿，则两条行段在此都停。原对齐端也有同一性质。若两头都属于这两类，就已整侧相接。一个未对齐端在切开后也可能成为共同端点，只会减少余段。$\square$

<a id="update"></a>

## 2　把人工端当作已经插入的红线

保留 $F$，按任意次序插入其余原红接触，已插入集记 $R\supseteq F$。在压缩行内，经过第一行单位的每道未插入红分隔都穿过全高，故同一原红接触在压缩后仍为一条连续接触，沿行序读。给每条余段列出它内部的已插入红线，**哪一端是 $F$ 的内部横穿就把这一端也列入**。只保留第一道与最后一道之间的蓝配对，表长不足二时全部开着。初态余段没有配对。已压缩的蓝配对始终保留，在其两行同步插入红线。

**引理 2。** 这给出从 845 初态出发的矩形拆并。对每次操作，838 的见证及距离结论、839 的延长和 840 的重数均成立。若 $T_\pi^F$ 用压缩后实际受红拆的旧块按原宽度计算，则降到原列图的切割费用期望为
$$
                               O(N+\mathbb E T_\pi^F).            \tag{1}
$$

**证明。** 在任一余段上，这个保留规则恰是把 838 的原接触规则限制在两条相邻预切线之间或两头。过 $F$ 的内部横穿等价于一侧已有红线。新配对横贯同宽行段，内部竖分隔完全一致。相接压缩行时，原分隔也贯穿各自全部原行。故展开后每个块仍为完整矩形。沿原列确定次序，不会从压缩行的中间进入或退出。

逐项核对如下。

1. 当前块的一道蓝端若在某列有原端线就用它。否则接触原来跨整宽。若两红侧都在接触内部，均是 $R$ 中的横穿，蓝配对应已保留。因而仍可在一侧找到真正的原端点。两端见证沿原第一行读取。
2. 新插入的 $e$ 横过每只所遇块的完整高度。经过压缩行内部时不换块。在余段上横过旧蓝切口，等价于至少一头到交点之间尚无先插入的红线，包括预置横穿。因而发生纪录的方向总通到原端点。一侧释放蓝段时，未插入的一侧向原端点退 $\delta_z$ 列，另一侧到先插入的第一道红线为止，后者可以在 $F$ 中。若从 $e$ 看右侧释放，则两条相邻压缩行都从左方原接触端直通右界，且它们内部的每条原行都如此，因为每只压缩行具有完全相同的内部红分隔。因此 838 式 (1) 及 839 的共同延长对展开的行区间成立。在一头已有 $F$ 横穿时不会借此向外越过该横穿。
3. 840 的重数从原记录沿所用区间的**一条原行**到 $e$ 即可计数。每道 $e$ 只插一次。高度估计中的四角图均在原矩形上取，压缩行的初图已是 845 的 $V_E$。所用蓝端仍在真高度上，故 841 的下降、闭接触及取体论证成立。

所有红接触插入后，各块宽一。未合的蓝单位只可能是某原接触首尾各一格的子集。因为余段在预置横穿处把该横穿列入，已压缩的接触则无须再开缝。833 第 1 节的列内归还对这样的子集同样适用。它只用开缝总量、每个新端至原记录的有界距离和同档重数，平衡树按实际子列构造。取此一步即得 (1)。$\square$

将已压缩的行当作一个单位只改变组合次序。没有把它的真实屋面当成一张平面，也没有从人工切口无条件恢复真实端价。

<a id="english"></a>

## English proof

Call an end of an original blue contact aligned if both incident maximal rows end there in that direction. This definition precedes $F$. Cut into row intervals and compress as in 845. Split every original blue contact at its internal crossings in $F$. Disregard pieces already inside a compressed row.

**Lemma 1.** Each remaining piece has at least one original unaligned end. Indeed no one-sided separator from $F$ can occur at a regular interior crossing. Each bank lies in one row interval. At an internal crossing in $F$ both intervals stop, as they also do at an original aligned end. If this holds at both ends the piece was compressed. Some originally unaligned ends may also become aligned after cutting. Each supplies at most one piece. $\square$

**Lemma 2.** Keep $F$ and insert the other red contacts in any order. In each remaining piece list the inserted interior crossings, also including a piece endpoint whenever it is an internal crossing in $F$. Retain the pairing between first and last listed positions, retaining none with fewer than two. Keep all compressed pairings permanently, splitting their incident rows synchronously. Starting at the graphs of 845, the expected cost down to the original column graphs is $O(N+\mathbb E T_\pi^F)$, using the old blocks split after compression and their original widths.

On each remaining piece the rule restricts the original rule of 838 to that piece. The initial list has at most one entry. Paired intervals coincide and their internal separators match. Each separator of a compressed row continues throughout its original height. The blocks expand to full rectangles in original columns.

For the witnesses, if no column ends at a current blue end the original contact covers the width. Both red sides cannot be interior crossings of this contact, since both would belong to the inserted set and would force pairing. Thus a genuine original endpoint is available as in 838.

An inserted $e$ crosses every affected block on a full chord. It cannot change blocks inside a compressed row. At an old cut a record direction is free of earlier crossings including those of $F$, so it reaches an original endpoint. For a release to the right, the leftward distance $\delta_z$ reaches that original endpoint, and the right limit is the first earlier crossing, possibly in $F$. Both incident compressed rows extend across this width, and so do all their original rows by equality of internal separators. Hence (1) of 838 and the extensions of 839 hold on expansion. No extension through a preinserted crossing is used.

Count multiplicity as in 840 along a single original row from the witness to $e$. Each seam is inserted once. All four-corner graphs are taken on expanded rectangles, starting from $V_E$ in 845, with true values on blue ends. The descent and contact argument of 841 now applies.

In the last state the width is one. Only a subset of the first and last units of each original blue contact may be open, since crossings in $F$ counted as inserted and compressed pairings were permanent. Section 1 of 833 restores any such subset. It uses the total number of opened units, bounded distances to original records and bounded overlap at each scale of the balanced tree on the actual subcolumns. This proves (1). $\square$
