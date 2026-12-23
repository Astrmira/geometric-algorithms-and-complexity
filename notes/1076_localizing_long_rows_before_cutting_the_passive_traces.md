# 1076　先忽略被动截痕，除少数例外外整条长行留在同一叶室

2026-12-23 UTC · [平面片上围盘](885_counting_distinct_strips_at_each_bank_by_cutting_the_surface.md#main) · [活跃面片](886_keep_one_heaviest_strip_per_bank_and_bound_the_truncated_loss.md#good) · [顶点通路](881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#main) · [宽度指派](1030_a_real_stop_is_next_to_a_blue_contact_as_wide_as_the_walk.md#main) · [连线](1059_zero_detour_for_every_surviving_red_contact.md#main) · [观察表](1075_sampling_the_unmarked_pairs_without_moving_any_wall.md#inspection) · [English proof](#english)

<a id="main"></a>

## 1　要定位真实面上的行

取 1075 的表 $H$、$u=|H|$、深度 $k\ge1$，按 879 用全部 $H$ 原边建树。活跃总按 $H$ 判定。在 881 中底表也取 $H$，抽样表为初始真集 $A$。记
$$
 B_k=(1+k)^2 2^{-k}u^2,\qquad
 Y_h=\#\{\text{在同一叶室活跃的三张板的三重交，且 }d_A\le h\}.
$$
这里“在同一叶室”要求交点位于该开室。$E_k$ 为 1075 式 (3) 的总表。每个上、下端分别看。

把 1030 的一条极大行沿真高度画在其支撑三角形上。若行端有一格在删单格前与它红配对、后来被删除，将这格也接上，两端各至多一格。称为加长行。删去的单格本身不作为加长行的起点。内部连线只数原极大行内部的 1059 连线，加长部分不算。称加长行已定位，若整张真实图落在同一开叶室，且支撑三角形在该室活跃。

**定理 1。** 对每个整数 $t\ge1$，至少有 $t$ 条内部连线而未定位的加长行数 $D_{k,t}$ 逐样本满足
$$
 \boxed{\displaystyle
 D_{k,t}\le C\left(\frac{E_k+u^2}{t}+B_k+Y_1\right).}             \tag{1}
$$
因此有
$$
 \mathbb E D_{k,t}
 \le C\left(\frac{r^2\mathcal A(c^k)}t+
         N[(1+k)^2 2^{-k}]^\eta\right),                         \tag{2}
$$
其中 $0<\eta<1$ 来自 881。这里连线不必在同一真交段间隔中跨行相配。一条真交段可被第三张真面截断任意多次。

<a id="early"></a>

## 2　只在活跃板上分组

由 1057 的普通配对，原行在一张真三角形上沿两条直蓝边直通。其内的每条红连线横截两边，开段不碰其他真面截痕。两端均为普通真换面，故两岸所在直线分别是同一支撑面与另外两张真面的交线。加上一格时仍沿原直线直通到这一格的末端。整个图是两条横截线之间的闭凸四边形。固定一张真面和一端，原行的开部不重叠，因为紧贴该面的一侧只有一只开隙。加长后内重数至多三，一只被删单格只可能向两端各借一次。

按 879 称连线好，若两端均近且整段在同一叶室。用 1059 的零绕行、879 式 (2) 的逐截段证明及 1075 的扩大表，坏连线数至多 $C(E_k+u^2)$。每条原连线仅在一条原行内，所以无好连线的长行已由 (1) 第一项支付。

现在只处理好连线。对每个开室 $C$，在 $C$ 内活跃的**真面**上取板，沿同室活跃的其他**真面**截痕切开。暂不切被动真面的截痕，不挖孤立原边命中点，也不切观察时新增的非真面。好连线在本道切分中仍是恰当弧，因其两端定义面在该室活跃。按活跃真三重交和板边界断岸。各接点在岸内部，可缩短各岸同时保住有限个接点。取含好连线的片。

这些片的总边界分段、片数及孔数之和为 $O(B_k+Y_1)$。这是 886 第 2 节切入被动截痕**以前**的估计，这里核对扩表。由 540–541，板边界和成对区间数在三重交以前合计 $O(B_k)$。若活跃真三重交 $v$ 邻接所用片，就从 $v$ 沿片的开部走向某条好连线的一个端点，再用 1059 的路径走到原边，出室可提前停。前段沿一张定义面，在端点至多再遇一张活跃真面。新增观察面均不在 $A$。故 $v$ 在按 $H,A$ 计的 $Y_1$ 内。每点局部扇区数有界。只计含好连线的片，因而无需控制其他活跃三重交。

在这批片上按 885 引理 1 的围盘关系分组，得到至多
$$
                         C(B_k+Y_1)                              \tag{3}
$$
组。这里用的是该引理的**组数**界。若先切开所有被动截痕，原估计仅能控制同岸的多余组，不能推出 (3)。

<a id="ends"></a>

## 3　每组两端各收常数次

一组的连线都横截同两条支撑直线，并在两岸有一致的次序。取最前、最后连线。它们与所接岸段围出的闭四边形全在该开室内。一条连线的组把它本身当作此闭集。理由是 885 的围盘在板内，直边四边形在平面上只有一个有界内部。取传递闭包也不改变结论，能首尾拼接的这些盘在两岸间连成同样的盘。岸段位于开室内，内部不能穿出室再返回，否则盘中会缺少开部或出现裂口。可等价地在开室中取带裂口两份边界的片，只把连线端所在的岸收进来。

给一条尚未定位的加长行指定其中任一条好连线及其组。该行和这组的闭四边形在同两条蓝直线之间。若整行在该四边形中，则已经定位。否则它必越过一条极端连线，或本身包含该极端连线。具体地，在指定的好连线两侧分别读两岸上的坐标。若行端在两岸上均不超过该侧的组端，则凸性给出该侧包含。若有一个岸段超过组端，则这条极端连线有一段贴着该岸落入该行；若刚好取到组端，改用闭入射。

固定极端连线和其中一端点，该端点在同一张真面上只有有界个行扇区。也可只计严格超过时端点旁的同侧开邻域，重数至多三。若指定线本身就是组端，直接用它作为原行内部连线的唯一性。于是每组只收常数条未定位行。合并 (3) 和坏连线估计得到 (1)。

条件于 $H$，由 881 定理 2，
$$
          \mathbb E(Y_1\mid H)\le C m_H^{1-\eta} B_k^\eta .
$$
$m_H$ 为 $H$ 中有公共点的三元组数。用 $\mathbb E m_H\le64mp^3$、$\mathbb E u^2=O(r^2)$、Hölder 和 1075 式 (3)，即得 (2)。$\square$

<a id="english"></a>

## English proof

On a fixed true triangle extend each maximal row by at most one formerly matched deleted singleton at each end. These closed quadrilaterals have bounded interior multiplicity. Count only the original internal connectors. A row is localized if its entire extended true graph lies in one open leaf in which its support is active. The number of unlocalized rows with at least $t$ connectors satisfies (1).

Bad connectors cost $O(E_k+u^2)$ by the two-prefix argument of Note 879. For the good ones cut active real plates only by other active real plates. Before putting in passive traces or isolated edge hits, the pieces containing a good connector have total boundary complexity and number of holes $O(B_k+Y_1)$. Indeed any incident active real vertex can travel through a used piece to a connector endpoint and then reach the generating edge, with at most one other active initial label on the way. The extra observation labels are never initial. This proves the enlarged-list version of the first part of Note 886.

Apply the group-count inequality of Note 885 at this early stage. In each group the two extreme connectors enclose a closed quadrilateral with the two straight banks, contained in the open leaf by the disk condition. Assign an unlocalized row with a good connector to its group. The row has the same two bank lines. Unless its assigned connector is itself extreme, some bank of the row must extend strictly beyond an endpoint of an extreme connector. On the inner side of that bank near this endpoint all rows extending through it have a common interior neighbourhood. Bounded multiplicity pays a constant per endpoint. An extreme connector itself belongs to one original row. This proves (1). Average with Note 881 and Hölder for (2).
