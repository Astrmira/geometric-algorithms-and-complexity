# 1067　一条旧折线每列最多读三段，小表侧面也不会横过任何旧缝

2026-12-23 UTC · [五段恢复](1066_only_marks_of_the_facing_gaps_are_needed_to_keep_a_long_column.md#keep) · [旧重叠计数](799_bounded_overlap_of_the_refined_cells_under_deletion_of_pure_marks.md) · [移动一侧](642_a_moving_red_side_can_be_tested_without_nested_conflict_lists.md#test) · [移动蓝端](712_reading_one_moving_end_and_batching_backwards_by_powers_of_two.md) · [English proof](#english)

<a id="main"></a>

## 1　任意删纯

取 1066 的两份表。固定出发资料和真面，删任意纯标记。暂不考察各排内部所选的横线，只看 1055、1056 的格 $Q$ 和小表的格 $Q'$。

**引理 1。** 在实际空间中，
$$
      \#\{Q':(Q')^\circ\cap Q^\circ\ne\varnothing\}\le 3.       \tag{1}
$$
若 $Q$ 是非条格，上界为一。因而一条连续的普通真折线在同一真间隔上直通 $k$ 个旧列时，向本端空隙微移，只须读至多 $3k$ 个小格的开区间。这里每旧列在本格内横贯，按列出现次数计，不数小表选线。

**证明。** 小原始格只能扩大，每个大原始格都落到其中一个，故大非条格直接成立。大带格内的未留原始弦只会减少，保留下来的弦仍未留。若剩下 $h$ 道弦，在相邻两弦之间，真界不变，截面仍由同两条零边及这两条弦围出。确实两道竖切和两端相反的真面约束已经封住投影，且真截高不动。旧条格合并后不含真实内点事件，因旧内弦没有三真面点。因此 $h\ge2$ 时这些中间条格又合在一起。只在第一弦以前和末弦以后可能分别遇到一只别的小格。若 $h\le1$，直接用原始格只合并即可。由凸性每只小格在微移的直线上只占一个区间。先在所有待计开区间取有限个一般点，再同时取充分小的移量，得到最后一项。$\square$

**端点读取。** 若原真折线在某个旧列内与一张保住的正侧开部横交，沿上述区间进入或离开时，只须列出相应的出入侧。微移后在同一小格内，交点趋向原上沿。旧端点在正侧的投影开部，所以相应的投影支撑唯一。两头都试，另试两种真侧方向即可。**不能**按每小格的全部投影边数收费。若保住了一段 1066 定理 2 的原列，则经过该列的横线旁指定的一张常规片也固定。小表里该片所属的排和列唯一，可试该列所在的至多五列之并的两端，备选数有绝对界。

<a id="nocross"></a>

## 2　所有小表真侧都可用

令 $K$ 是大表完整矩形。小表的一条正侧开段从 $K$ 的一条蓝端通到另一条，沿途同一真实上沿、同一紧邻间隙。段含在 $K$ 内，允许沿原墙。

**引理 2。** 此段不可能横过 $K$ 的内部列缝。用它从 $K$ 截下的完整四边形 $J$ 满足 $Y_J=[V_J,U]$ 避开所有大表标记原边。

**证明。** 在假设横穿点前的一个开投影区间中，选紧贴上沿的一般高度，小表侧面在该处来自一张原始墙。不论直接部分还是延长部分，这张墙仍在大表，位置没有变。在一个大表开格内只能是带格中被压掉的原始弦。这样的直弦贯通两条零边，不能到达本格正侧的投影开部。横穿点在长列侧面开部，沿这段直线在到达前不可能先从别处离开。矛盾。这里不需要按墙的投影方向分类。

$V_J$ 在每段所用原列的两道蓝线上取等，故不低于该格凸的下沿。各切下的小带用四个角和凹性比较即可。若在原红侧上，$V_J$ 不低于这一段两真端高度的弦，因而不低于原整列侧弦。在投影内点时标记原边不进本格整列，在正侧时用 1057 的闭侧回避。沿蓝端用真实高度。即使新壳在原列内部低于旧壳，这个论证仍有效。$\square$

<a id="test"></a>

## 3　单一阈值只用一张名单

以下取独立删半 $G$。给定小表，给一边的两个蓝端位置、真实支撑及向内方向。对向远端的候选，只用跨两条蓝线、紧贴同一真上沿且格在靠已知边一侧的小表正侧段，开段在投影正侧相对内部。允许要求中间一条指定红缝保留，并按它拆出的两块取 $Y$ 层的并。按 642 第 3 节，给定资料下有一只**能由这些候选读出的实际大表矩形**的原边权 $x$ 达到 $u>0$ 的条件概率至多
$$
                               e^{-u/4}.                         \tag{2}
$$
这里不先条件于读取成功。

事实上由已知侧的真间隙逐点延拓，两个候选在重叠域上使用同一真高度。若远端直段交错，两个向已知边的开半面在交点附近有开重叠，紧贴上沿的两个小格开部就重叠。若是同格则凸投影也不允许。故按投影包含可排序，取首个达到阈值者。若存在一次实际成功，它含在那只成功矩形的投影中。用引理 2，必要时分成两只使用，首个名单内没有大表标记。固定 $R_0,B$ 及小表，余下标签独立补回为纯标记的概率至少 $p/4$，即得 (2)。横向扩宽时原边名单本身不必嵌套。

若改成已知一条蓝端及两侧的投影支撑，另一条蓝端沿同一排方向向外走，则 $Y$ 层本身嵌套。取短块的四角壳，在其余部分接回真高度。沿公共蓝线取等，整个图凹，故不低于长块的四角壳。真屋面从已知一端唯一延拓，另一端是同一顺序中的横贯折线，仍可用首次达到阈值的估计。此时不要求给出终端的选线证据。

<a id="english"></a>

## English proof

Under arbitrary deletion of pure labels the raw cells can only merge. In a band, the surviving internal chords remain unregistered. Every two consecutive surviving chords still bound a strip with the old zero sides. No interior event appears because the old deleted chords contain no real triple. All intermediate strips merge. Only the two outer ranges can meet further cells, proving (1). Read the entering and exiting sides at ordinary crossings of a true pair line by an infinitesimal shift. This avoids paying for the number of sides of a nonband.

Every small positive side comes from a raw wall still present at exactly the same position in the large table. Inside a large cell it could only be a compressed chord, which cannot reach the interior of a positive side. Hence a spanning small side cannot cross an old seam transversely. A subrectangle cut by such a side has a layer free of all marked rims, using the true endpoints on old sides and the full vertical cell in its projected interior.

With a fixed red end the candidate opposite sides are ordered by inclusion, since crossing would give overlapping open small cells next to the common contour. The first list reaching the threshold is free of restored rims whenever any actual large candidate reaches it. This proves (2), also with one prescribed internal split. With fixed lateral supports and a moving blue end the layers themselves are nested by the concavity of the short corner graph continued by the actual roof.
