# 624　未列截面不从一侧走到另一侧，就要用一次真实三重交

2026-12-18 · [English proof](#english) · [整排的两层](621_extreme_fold_chords_survive_parallel_subdivision.md#hull) · [已付费的名单](623_exponential_cost_for_the_hull_of_all_outer_chords.md#main) · [完整截面](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#cap)

<a id="main"></a>

## 1　单张、两张和三张一起看

用 623 的格与名单。只看进入 $Q^\circ$ 且未列入 $I_Q$ 的标签，称本格的余项。每个余项位于唯一一排。将排所在的一端翻到上方，投影为凸四边形。两条终端边和其间各条真折线合称横线，它们都从一条侧边接到另一条。侧边指 621 中未被选为终端的那一对相对边。横线包括整条闭段，在空间中取上界高度。记

* $e_1(Q)$ 为余项与开排中真折线的接触次数，同一标签遇不同折线分别计；
* $e_2(Q)$ 为两个余项在 $Q^\circ$ 中的真实公共段中，闭段端点落在真上界或真下界上的次数。逐无序对计，按两端分别数；
* $e_3(Q)$ 为三个余项在 $Q^\circ$ 的真实公共点数，逐无序三元组计。

接触若在闭折线端点也计入第一项。用 $e_j^G$ 记只许所用的 $j$ 个余项均为纯标记。以下常数不依赖 $p$。

**定理 1。** 在三维的一般位置下有
$$
 \mathbb E\sum_Q\sum_{j=1}^3
                 \big(p^j e_j(Q)+e_j^G(Q)\big)=O(mp^3).         \tag{1}
$$
三项分别有以下意义。

1. 一张余项若没用第一项，它在整格中的真实闭截面是一只凸四边形。两边在排的两侧，另两边各在一张真实屋面片上横贯。严格在该面以上的屋面横线构成非空连续的一段。
2. 两张余项在开格相交，必在同一端的同一排。只要该对未用第二项，其开格内公共段便从这排的一侧直通另一侧。即使其中某张单独已用第一项也成立。
3. 从一侧到另一侧的两条真实公共段，若在同一余项面上开部相交，必有第三项。因而在这张面内，去掉有此相遇的贯穿段后，两侧余下的公共段端点有相同的线性次序，按同一终端为起点。

<a id="proof"></a>

## 2　符号和端点

对上方余项，$h$ 在全投影上严格高于原角列凸包的上界，在全部外缘和标记上严格高于 $U_Q$。带格终端的真实高度为两端点的线性插值，也严格在 $h$ 之下。若没用第一项，$U_Q-h$ 在每条横线上有固定严格符号。确实发生等号时，余项的完整闭截面经过此点，给出一次真实相交。

负号贯穿两条终端。至少一条内部横线为正，否则每个仿射片的四角全负，不能进入开格。正号横线连续，因为 $\{U_Q-h>0\}$ 为凸集，连接任意两条正横线的内部点必依次经过中间各横线。在正负号转换的片上，仿射等值线从一条侧边走到另一条。两次转换之间所有片上全正，之外全负。$h$ 又处处高于真实下界。故截面投影恰是两条等值线间的四边形，边界按闭包取。这给出第一条。

公共开段中每点在同一端同一排，因为两张余项各只在一排出现，而这些开部互不交。沿公共段趋于端点。余项各给完整平面截面，故不能在格内停止。所选同一端的插值界在开段上严格位于两面之下，在闭段上也由原角列和外缘的严格不等式排除了在终端出走。若未在真界上结束，投影只剩排的两条侧边。真交段的投影是直段，不能两端都在同一直侧边，因已有点在开部。第二条成立。第三条由同一平面上的直段和四边形两侧的次序得出，公共段开部的交点属于三个实际三角形。

<a id="count"></a>

## 3　按原三元组付费

每个第一项由两张入 $R$ 的面和一个不同的余项给出；第二项由一张入 $R$ 的面和两个余项给出；第三项用三个余项。涉及框面的相交为空。每个原三元组只有一个实际公共点。空间中同一位置的局部使用重数有常数界。开格内最多一次，闭接触按入射支撑和局部扇区计。具体地，前两项若落在投影侧边，这还要相应竖墙或平行切口通过第三面给出的点。一般位置可排除非定义标签造成的偶合；即使保留强制关联，每点只有有界张不同局部支撑。平行切口同位置按同一支撑计，带格合并不增加重数。

不再条件于输出的格。固定一份原三元组和角色分配。只要求其中 $3-j$ 张入真面，概率 $O(p^{3-j})$。若还要求其他 $j$ 张为纯标记，概率为 $O(p^3)$。各角色常数种，乘权求和即得 (1)。$\square$

(1) 是按真实交点的一阶估计。它没有给任一排中贯穿的余项数作上界，也不推出例外余项数的三次矩。尤其在同一真实直段依次通过许多格时，不能每进一格就用一次 (1)。

<a id="check"></a>

## 4　有理数核对

[程序](../experiments/verify_outer_chord_prices.py)用整张仿射面在方形上生成凹屋面，先在三面点切开，再按 621–623 求两次样本的仿射片、外缘和每一排的四角上壳。它独立检查各上壳支撑在所有生成点的上方、保留旧邻片时存在完整新子弦、子弦能读出共同截点，并对余项核对第一条的二分。

180 份删样加切口共检查 1,553 只梯形、4,165 条真折线、742 只四角上壳。632 次外缘见证中有 417 次原弦被分段，其中 95 次原中点不在任何合格的子弦上。82 个只入一排的测试截面中，39 个遇真折线，另 43 个均给出贯穿四边形。程序在投影层检验，不模拟整个空间的横墙接入；整墙的有限核对见 [619 第 5 节](619_unscaled_exponential_moments_for_all_spatial_column_cores.md#check)。

<a id="english"></a>

## English proof

Take the cells and lists of 623. Call an input entering the open cell and omitted from $I_Q$ a residual label of $Q$. It enters just one chain. Turn its roof upwards. In the projected quadrilateral the two terminal edges and all intervening folds are crossbars, running between the two lateral sides. Lift each crossbar to the true roof.

Let $e_1(Q)$ count incidences of residual labels with the closed internal fold chords of their chains. Let $e_2(Q)$ count the ends on either true roof of pair segments of residual labels meeting the open cell. Count each end separately. Let $e_3(Q)$ count true triples of residual labels inside the open cell. Use $e_j^G$ for the restriction requiring the $j$ residual labels to be ghosts.

**Theorem.** In generic position,
$$
                  \mathbb E\sum_Q\sum_{j=1}^3
                        (p^j e_j(Q)+e_j^G(Q))=O(mp^3).
$$
A residual label without a first incidence has a quadrilateral closed section crossing the whole chain from one lateral side to the other. Its two remaining edges lie on individual true roof faces. A pair meeting the open cell is in one chain on one side. Unless it incurs a second incidence its intersection runs between the two lateral sides, regardless of the first incidences. On any residual face, two such traversing pair segments that cross in their interiors incur a third incidence. On deleting the segments with these crossings the remaining endpoints have the same order on both sides, oriented from a common terminal.

**Proof.** Let $h$ be the residual height. It lies strictly above the original hull top throughout and above the true height on all marked points and outer chords of this upper roof. A band has affine terminal heights, giving the same strict comparison. On each crossbar $U_Q-h$ has constant strict sign if there is no first incidence: equality would give a true intersection by completeness of the section. Both terminal signs are negative. Some internal sign is positive, since otherwise all four corners of each intervening affine face are negative. The positive crossbars are consecutive by convexity of $\{U_Q>h\}$. Each sign change gives an affine equality line joining the two lateral sides. The region between the two equality lines is exactly the section projection, proving the first assertion.

A common interior point determines one chain and orientation. The complete plane sections cannot end inside the cell. On the chosen side both heights are strictly above the original hull and avoid the terminal edges. Thus without a true roof contact a pair segment ends on the lateral sides. Its straight projection has interior points and cannot end twice on the same lateral line. The order statement follows from planar straight segments on the common face. Each interior crossing belongs to all three actual triangles.

Every incidence in $e_j$ uses $3-j$ real labels and $j$ other distinct labels of an actual triple. The frame meets no inputs. There is a single intersection point per triple with bounded local multiplicity. For boundary contacts unrelated coincidences of a vertical wall or parallel shot with the third intersection can be excluded by genericity. Forced incidences still have boundedly many distinct local supports and sectors. Coincident parallel cuts count as one support. Fix the original triple and roles before sampling. The required real labels occur with probability $O(p^{3-j})$. Requiring the remaining labels to be ghosts as well gives $O(p^3)$. Sum over the bounded number of role assignments to obtain the estimate. $\square$

This is a first-moment bound on actual intersection events. It neither bounds the number of traversing sections in a chain nor gives a cubic moment for exceptions. A segment crossing many cells cannot be charged as a fresh event in each.

The [rational check](../experiments/verify_outer_chord_prices.py) constructs affine roofs over a square, cuts at triple points and rebuilds the face and outer-chord lists after deletions and extra cuts. The 180 trials covered 1,553 trapezoids, 4,165 folds and 742 four-corner hulls. Among 632 outer-chord checks, 417 used a subdivided chord, with 95 cases losing the original midpoint from every eligible fragment. Of 82 residual probes in a single chain, 39 met an internal fold and the other 43 traversed as quadrilaterals. This tests the projection arguments. The spatial wall checks are separate in 619.
