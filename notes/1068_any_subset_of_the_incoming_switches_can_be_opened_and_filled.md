# 1068　对岸传来的换面点可任取子集，沿真横线整列打开再归还

2026-12-23 UTC · [单侧高度](1063_one_sided_prices_synchronize_all_lateral_chords_of_the_long_columns.md#column) · [负端读法](1065_one_bottom_chord_replaces_the_sign_test_on_every_anchored_rectangle.md#proof) · [长列保留](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#keep) · [有序表转移](639_exponential_transfer_by_short_paths_in_several_ordered_tables.md) · [原插入终态](838_an_insertion_touches_only_the_two_sides_of_one_red_contact.md) · [English proof](#english)

<a id="main"></a>

## 1　无需再恢复横线另一端的整列

取 1066 的局部选线及 1063 的同墙分点，使用同步补带**以前**的长列。对每条长列 $D$，每个红侧内部传来的新点都在一道这里的真正换面上，故可标出从它出发、横贯本列的蓝线。两岸重复时任选一个来源。给定全部大表后，对这些蓝线任取子集作为开口，分成若干子列。子列图仍取自己四端点的上凸壳，单格取真高度。各旧列内按子列数平衡二分归并。

**定理 1。** 所有叶图、归并节点图及各次归并的闭层合计满足
$$
               \boxed{\displaystyle
                      \mathbb E\sum_H e^{c\omega(H)}=O(N)}.         \tag{1}
$$
这里 $H$ 遍历上述闭图或闭层，重复计出现次数。常数对大表上的选取方法一致，不要求各处作相同选择。因而全部归还的正体积均可按期望 $O(N)$ 个四面体切完，避开 $L$ 且每只开部原冲突不超过 $1/p$。特别地，这足以支付 838 在全部红接触插入以后的恢复。

<a id="pure"></a>

## 2　先只计纯标记

对子列的每个端点 $v$，固定一个红岸和该岸上从 $b_D$ 到 $U$ 的竖段 $W_v$。新点取送来切口的一岸，旧列端任选一岸，后者竖段退化为点。用 $F_v$ 记穿过它的本列真横线。由 1063 和 1065，$W_v$ 和 $F_v$ 的价格有按全部端点求和的指数矩。确实所有新点来自对岸原记录，$F_v$ 是同一条真交间隔的子段，没有三面交，旧列端也有原记录。每个来源只用有界次。

给归并树节点 $I=[v,w]$，令 $V_I$ 为节点图。每条红岸取原 $b_D$ 弦在 $I$ 的限制 $l_I^1,l_I^2$。**纯标记**若遇 $V_I$，必遇
$$
               F_v\cup F_w\cup W_v\cup W_w\cup l_I^1\cup l_I^2.       \tag{2}
$$
事实上 $V_I$ 在原闭层中，内无标记原边。除两横线外，用 1065 的负端读法，取负端所选的岸，在该岸上从截痕走向 $W$ 或原底弦。原底弦在本段的端点弦以下，整条所走截线都在 $[b_D,U]$，因为从 $z$ 到这两个目标的连接段在上凹下仿射的闭带中。标记原边不在其中，故无需另收入边名单。这里没有假定正端的来源也在这条岸上。

按节点的叶数在 $[2^j,2^{j+1})$ 分档。每一档内，旧列上的节点区间覆盖重数有绝对上界，闭区间也一样，因为每步二分到相差至多一。对 $l_I^1,l_I^2$ 分别使用整条旧弦的闭接触价格。纯标记截线在原弦上至多有一个命中点；若沿原弦重合，因无标记原边在层内，整段必须重合，由一般位置及墙主在端点处严格分离排除。每墙用一次指数减一的超可加性，按有限颜色拆开重叠区间即可。故按 (2)，每档所有 $V_I$ 上的纯标记数有期望和 $O(N)$ 的指数矩。每次归并的闭层位于母节点图和两个孩子图之间。按 629 第 4 节追向孩子图的角，纯标记无原边可以截停，故只需两个孩子图的名单。孩子所用档差有常数界。

<a id="transfer"></a>

## 3　直接在小表中给出所有读法

独立删半纯标记，固定所有真面。在小表每排列出至多五个连续列的每一种并 $D'$，包括单格。令这种候选有一张沿折线次序排列的表，先列自己的两端。再取小表中每个选线端点，沿所用正侧紧贴真高度看对岸，分别试有共同普通折线的接入方向。若传来的点在 $D'$ 的一侧且穿过 $D'$ 成为内部真横线，就在该表中登记这个位置及蓝线的两个真端点。每个来源只需试有界个 $D'$。确实一处普通换面紧邻的开单位在确定的排和列中，指定从哪一侧进入后，含此单位的至多五列之并只有常数种。不同局部扇区亦只有常数种。故全部表的期望长度为 $O(N)$；不把所有未入选的真实折线都列出来。

对每个欲读节点保住旧列及两个端点记录，归并层另保住分界记录。按 1066 和保留传来标点的同一局部证据，只需常数个标签，成功概率一致有正下界。所需表包括与旧列几何一致的 $D'$。若端点记录从对岸来，保住对岸传来的原选线、原始墙及局部副本，给定小表便能得到产生相同两端坐标的位置。几何相同的表项按格和局部位置去重。

从一端读到另一端，或从中间位置向两端各走一次。故每档每张轴上实际走的区间重数有界。给定两表，同一完整读法对应的旧列由几何开部及侧别唯一确定，节点也由端点与分界确定。读法给出实际图或归并闭层，未要求节点仍是小表里所选二叉树的一部分。对每档用 639 定理 1，将纯标记数变成全部非真面的权。每档有 $O(N)$ 的期望指数和，而节点个数期望为 $O(2^{-j}N)$。用柯西不等式将指数减半，求和即得 (1)。

照 629 归并时每次取常数个常面数凸体，局部切割用 631 副本。最后，838 的全部红接触到场时，每道蓝接触只在两个极端横穿之间留着配对。缺少的蓝单位恰为从两头各开一个，短段按并计。这些位置的外侧有一个对岸列端，可能是对岸已删单格的端点，见 656 第 2 节。若对岸两单位仍属同一列，则四单位完整，红缝在此直通，因而不可能是蓝接触端。故每个缺少的配对都是本篇允许的开口。$\square$

<a id="english"></a>

## English proof

In every old column open any subset of the internal true creases selected from the opposite sides, then merge back by a tree balanced on the number of resulting intervals. Use the side from which a cut was selected. Its lift from the old chord has an exponential price by Note 1063. The corresponding crossbar lies in the priced real interval of Note 1065. For pure labels a hit of a node graph is charged to its two crossbars, the two chosen lifts or either old chord restricted to the node. Indeed the negative-end walk stays in the closed old layer, which contains no marked rim. Restricted bottom chords overlap boundedly at each dyadic leaf-count scale. Charge both child graphs for a merge layer.

In the small table enumerate every union of at most five consecutive columns. On each such interval list the opposite selected endpoints that enter it, in switch order. A transmitted record belongs to boundedly many such lists by its incident regular unit. The expected total length is linear. Retain the original column and the endpoint and split records, without retaining the tree. At a fixed scale the intervals traversed on these lists have bounded overlap. Apply Note 639, then halve the exponent using the geometric decay of node counts. This proves (1) and pays for the terminal restoration in Note 838.
