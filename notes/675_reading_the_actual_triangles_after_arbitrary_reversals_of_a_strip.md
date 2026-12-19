# 675　两条端点序列任意折返时，实测接触数以外的费用已可求和

2026-12-19 · [English proof](#english) · [降面](629_closed_layers_without_marked_edges_and_the_four_old_sides.md#sweep) · [整列拆分](635_all_red_splits_of_aligned_full_columns_have_summable_conflicts.md#main) · [阶梯次序](637_one_ending_column_pays_for_every_red_split_of_a_histogram.md#main) · [边界质量](673_weighted_records_for_boundaries_with_contained_columns.md#mass) · [从一点查两侧](674_exponential_tail_for_the_excess_over_observed_contacts_at_weighted_anchors.md#main)

<a id="main"></a>

## 1　只剩纯标记的费用

对全部 673 的路径分支，沿用该篇的分组、凭据和公共内部折线。以下给出一批操作 $X$，每份包括本步的新旧图和所取闭层。对闭集 $X$，以 $w_X$ 计与它接触的非真面实际三角形数，以 $g_X$ 计其中的纯标记数。

**定理 1。** 令 $p=r/n,\ N=r^2+mp^3$，这里 $m$ 计原三重交。任意多次折返、任意相邻包含、任意重复列宽度下均有
$$
       \boxed{\displaystyle
                 \mathbb E\sum_X e^{c(p w_X-8g_X)_+}=O(N).}     \tag{1}
$$
从真上沿降至各块四角图的全部步骤都包括在内。因此这些分支上的余层与 631 的中间部分有期望
$$
                        O\left(N+\mathbb E\sum_X g_X^3\right)   \tag{2}
$$
只四面体的切割，开内部两两不交、避开 $L$ 且各遇至多 $1/p$ 张输入。式 (1) 包括未标记原边在步骤内部截停的实际截段。这里尚未给出一般路径上第二项的线性界。

<a id="schedule"></a>

## 2　从内部分界向外做两次阶梯

给定一组和它的 $f$，先向上。在任一行 $y\ge f$，取本组中含该行的极大连续块段。每段有一份**添行**。从 $y=f$ 的整组开始，第一行用真上沿。其余各行把真行与下方交来的 $[f,y)$ 四角图作一次蓝并，得 $[f,y+1)$ 的图。

在 $t=y+1$ 处分项。每个上端恰为 $t$ 的块各占一项，其余继续的极大连续块段各占一项。若有多个项，按项数平衡二分，作**红拆**直到各项单独。继续项将其图交给下一行。止块留下自己的 $[f,t)$ 图。若只有一个项直接交出或留下。下半翻转行方向做同样的事。最后在每块合并这两张半块图，称为**归并**。分组时已经允许在组间从头分开真行。

上述步骤中每次拼合或分开的都是完整矩形，重复的原列始终一起移动。每条原列的每行恰参加一次添行，两半交齐后恰达该块的目标图。按 629 逐点降低。对一组，首次遇到的行段数，即添行数，向上至多
$$
                       b_l-f+\sum_{l\le i<r}(b_{i+1}-b_i)_+ .
$$
从左端开始的行段用首项，其他行段必从一次上升处开始。下半同理。若某段有 $e$ 个止块，项数至多 $2e+1$，非平凡红拆只出现在 $e>0$ 时。故每组 $O(H)$ 步，全体 $O(P)$ 步。按一个红拆母块的项数属于 $[2^j,2^{j+1})$ 分档，路径上每档至多两次，故第 $j$ 档期望 $O(2^{-j}N)$ 步。

<a id="axes"></a>

## 3　主轴取新行的外蓝边

下面在 $A,B$ 不变、$G$ 减半的小表上使用 674。向上时取新行的**外线 $t=y+1$** 所在普通真交段作轴，向下反向。知道此线在一条入射列中的位置，就知道行 $y$ 以及其内侧蓝线。所有方向按常数种入射分别试。给一列报 $f$ 指从本列选一道严格内部折线，记录其实际支撑和直线。

先列**行段外墙**在 $t$ 轴上的记录。在每个外侧只选以下一种。

* 若为组边界，用 673 该侧报告的候选列 $E$，对每条可能的新行给质量 $w/h_E$。此处 $w$ 是该篇的凭据权。
* 若在组内，该行不到相邻块，因此最外一列的这个单位正对已删单格。保留这两列即给位置，每份质量一。

如还须在同一记录报 $f$，把质量再除以 $h_E$，对每个可能的 $f$ 列一份。普通行段外墙表和加报表的期望总质量都是 $O(N)$。后一类未报 $f$ 时只需按单格列计。前一类用 673 的总权。这里不要求这一行在小表中仍然终止。

**添行。** 从左外墙出发，报 $f$。向右沿 $t$ 找另一外墙，不用在那里再报 $f$。二者确定三条蓝线 $f,y,t$ 和两条侧线。蓝线在段内直通，交点给出全部图、闭层和名单。$f=y$ 时只列真行。两个组边界若同时使用必不同。由 673 的两点上界和指定 $f$ 的条件概率，给定两样本时每种读法的期望使用数至多常数乘两项质量之积。确切的两侧和行已知，使用位置只有常数种。查找区间在固定轴上有界重叠，因同一格只在这一方向添一次，空间位置按实际真面和扇区计。

<a id="split"></a>

## 4　从止块的端线向左右查

**红拆。** 仍用 $t$ 的轴。在项与项间的任一墙上至少有一岸是止块。在该墙取止块的极端原列 $D$，其上端 $t$ 已定。为每份这样的候选给质量一，若兼报 $f$ 就每个 $f$ 给 $1/h_D$。按候选列计，两张表的期望总质量为 $O(N)$。

每次从内部拆线出发，用此处止块的记录报 $f$。沿 $t$ 向两头各走到本次母块的外墙。若在所在行段的外侧，用第 3 节的普通记录，否则用此节的项间记录，不再报 $f$。三条墙和两条蓝线确定本次降面。每种完整读法中实际拆线只开一次。至多使用两处组边界，仍用 673 乘上所取 $f$ 的概率。按第 2 节分档后，固定轴上任一点对应的该向添行位置只有常数种，每处在同档至多两次。因此两条查找区间的深度有统一上界。

**归并。** 每块用两条极端原列的最上真实横线为共同轴。左端报 $f$，每项 $1/h_D$，右端只报整列，质量一。整块的蓝线直通，故这也读出两半及全块。查找的深度与使用重数均按整块不交计，确切公共线的概率给乘积界。只有一条原列时也可如此做。

以上各步只保留常数条 633 的候选列、单格和 673 的凭据。每份实际读法以统一正概率在小表上成功，无须读到整条路径，也不依赖分组在小表重现。对添行和归并用 674 式 (1)，对红拆用该篇式 (2)，即得本篇 (1)。再用 674 第 3 节、635 的整列拆分以及 631 即得 (2)。$\square$

选择新行外线作轴还有一个作用。即使同一条内部分界被许多次使用，计查找深度时仍只按各行在各档的实际占用来计。内部分界只需在读法的一端报告一次。

<a id="english"></a>

## English proof

Use all path components of Note 673, with its grouping, common interior fold $f$ and random boundary records. For each operation $X$ include its old and new graphs and the closed layer swept out. Count all actual nonreal triangles meeting $X$ by $w_X$ and their pure marks by $g_X$.

**Theorem.** With $p=r/n$ and $N=r^2+mp^3$ for the original triple count $m$,
$$
                 \mathbb E\sum_X e^{c(pw_X-8g_X)_+}=O(N).
$$
This covers every step from the true roof to the four-corner graphs of the blocks. Including the middle and the final division into original columns, the expected cutting cost is $O(N+\mathbb E\sum_X g_X^3)$. The open tetrahedra have disjoint interiors, avoid $L$ and meet at most $1/p$ inputs each. The second term remains to be bounded for general paths.

**Schedule.** Above $f$, for every $y\ge f$ take each maximal successive run of blocks of this group containing row $y$. Start with the true row for $y=f$. Otherwise merge the incoming graph on $[f,y)$ with this new true row. Call both cases additions. At $t=y+1$ make each block ending there a separate item and each maximal continuing run one item. Split the graph by balanced bisection of the items down to individual items. Pass continuing graphs to the next row and keep the others. Process the lower half in reverse vertical orientation, then join the two halves of each block. Full rows can start subdivided at group boundaries. Each step is a full rectangular operation of Note 629. Every cell is added once and the final graph on each block is the required one.

For a group $[l,r]$ the upper additions number at most $b_l-f+\sum_{l\le i<r}(b_{i+1}-b_i)_+$ by counting their left ends. Use the reflected estimate below. With $e$ terminating blocks in a run there are at most $2e+1$ items. Thus there are $O(H)$ steps per group and $O(P)$ overall. Classify splits by parent item count in $[2^j,2^{j+1})$. Each item is charged at most twice per class, giving expected class size $O(2^{-j}N)$.

**Reading an addition.** Thin $G$ as in Note 674. For an upper addition the axis is the ordinary true intersection interval containing the outer blue line $t=y+1$ of the new row. Reverse directions below. At each outer wall of this run use one of the following records.

* At a group boundary, take the reporting column $E$ of Note 673. For every possible new row assign mass $w/h_E$, with $w$ its boundary weight.
* Inside the group, the corresponding red unit faces a deleted singleton because the new row is absent from the neighboring block. Keep both columns and give this record mass one.

For a version also reporting $f$ in $E$, divide by $h_E$ and list each possible internal fold. Both tables have expected mass $O(N)$ by the singleton count and Note 673. The left record reports $f$ and the right record is read along $t$. They determine the two walls and the straight lines $f,y,t$ and hence all closed pieces and the actual list. The case $y=f$ is recognized. If both records use group boundaries these are distinct. Their joint estimate and the conditional fold probability give the product bound of Note 674. A specified reading has bounded possible locations, and the search intervals have bounded depth since a cell is added only once. At shared locations use the bounded number of incident sectors.

**Reading a split.** At an internal item boundary at least one block ends at $t$. Its extreme original column $D$ gives a candidate record on that axis with mass one, or mass $1/h_D$ per internal choice if also reporting $f$. Start at the splitting wall and report $f$ there. Search both ways along $t$ to the two outer walls of the parent. At a run end take the ordinary outer-wall record above, otherwise take an item-boundary record. These three walls and two blue lines determine the entire operation. An actual splitting wall in this run is opened only once. At most two selected group boundaries are required. The product bound follows again, and the intervals have bounded depth in each class by the bisection count at the corresponding new row.

**Joining the halves.** On the common top line of the extreme original columns of the block, report $f$ on the left with mass $1/h_D$ and the right column with mass one. The blue lines run straight across. The depth bound follows from the disjointness of the blocks, and the fold probability gives the product estimate.

All readings require only boundedly many specified records of Notes 633 and 673 and succeed with uniformly positive probability. The smaller sample need not reproduce the partition. Apply Note 674 to the additions and joins and its class estimate to the splits. Its cubic bound, followed by Notes 635 and 631, gives the stated cutting cost. The choice of axis keeps the search depth bounded even when the same interior fold is used many times.
