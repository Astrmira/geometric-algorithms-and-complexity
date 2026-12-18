# 622　少放真面时，从短表读回一条完整子弦

2026-12-18 · [English proof](#english) · [保留投影角](617_local_retention_of_trapezoids_bands_and_exposed_tips.md#tip) · [内点事件](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#retention) · [平行细分](621_extreme_fold_chords_survive_parallel_subdivision.md#parallel)

<a id="main"></a>

## 1　不指定读到的位置

固定 $A,S$，从 $B$ 删去一部分真面身份，按 620 全部重建。对非条格切出的每只梯形格 $Q$，在投影上使用其拐角和 620 的分点作标记。若任一端有两条真折线共端也须标记。这样的点若不在角上必是新分点。确实两折线共端需要三真支撑，不能落在直接墙或辅助横墙上；同一横标至多一个三面点。只有三张面在一点相交，标记的入射数有界。框的情形同样处理。

小表在每只新梯形的每端，列 [621](621_extreme_fold_chords_survive_parallel_subdivision.md#main) 的全部外缘，逐条取开弦中点并记本端朝向。表长为
$$
                          O(1+|L|^2+H+m_L).                      \tag{1}
$$
带格不用入表。本篇处理大样本中任一只梯形格 $Q$ 的一条外缘 $f$，以其投影表示直弦；指定上端时按该处真实上高提升到空间。

**定理 1。** 可以指定至多常数个 $B$ 标签。只要这些标签未删，小表中就有一项的开弦整段包含在 $f$ 的开弦中，且空间高度相同、端的朝向相同。对同一对大小样本，每个小表项至多供常数个大样本外缘使用。

不保证大弦的中点不变。即使小表中同一条真交线经过很多不相连的格，读到的也只是一段。这里所需的包含方向是小弦在大弦内。

<a id="domain"></a>

## 2　把大梯形的整个投影保留为若干小梯形

记 $P$ 为给出大梯形的整墙非条格，$D=\pi Q$，开横标区间为 $(a,b)$。先在 $P$ 上保留 620 第 2 节的非条格见证，再保留下列资料。

1. 两条斜边，即开区间内 $y$ 的上、下界。直接墙覆盖固定。若为零厚边，保留给出该段的两张真支撑。
2. 两端横标的来源。若为原投影角，保留 617 第 3 节的邻边及角列支撑；若为内点事件，保留 620 第 3 节的三列支撑。横墙侧面本身在减 $B$ 时不会缩短。极端横标只有一个角时保留它的两条邻边。保留两端原标记的全部入射真支撑。

这些支撑有常数张。取旧 $Q$ 的开部。能新进入的只有相互平行的横墙。若一张横墙在某个横标切进，就切满本格在这里的整个开截面。因为沿该原截面走，旧开部没有真面、收缩或填满的直接墙，新横墙不会在中途停。相邻横墙之间的部分各含在一只新非条格内。

固定中间横标，原开截面在该新格中。其 $y$ 区间不可能向两侧延伸。对直接墙，在该侧面的相对开片上已有正厚接触，仍只能在其同一半空间。对零厚边，保留的两真面在原边处相遇，在从旧开部读到的一侧给出上、下约束。保留后的凸格既含原开截面，又避开这两个局部面片，不能跨过它们共同给出的投影界线。可在边的开段取无额外入射的一般点，沿边用闭包。故原两条斜边在每个所用开区间上不动。开高度可以增大。

两端若本来是横墙侧面，该侧的接触不消失。其余端横标仍为所用邻格的切口或投影端。对角点，紧邻原角的两条支撑仍给出同角，若有新横墙恰过角点，该横标也已截开，见 617 第 3 节。对内点事件，保持的三面点仍在原水平位置，那里没有辅助横墙。原横标上的事件标记仍在。因而 $\pi Q$ 由小表所用的新梯形**完整分成若干平行条**。每条上旧开体包含在新开体中，接触端点按单侧极限读。没有要求两表的上下沿全同。

<a id="plate"></a>

## 3　保住一张仿射片

以大格的上外缘 $f$ 为例。另保留它的一个特殊邻片 $D_0$ 的真支撑，以及沿 $D_0$ 每条真折线相邻的那一片的支撑。个数有绝对上界，见 621 引理 1。单个格上 $d$ 有绝对上界。若支撑为框或 $A$，本来就有。

在任何所用小梯形中，$D_0$ 的被截部分若有正面积，原屋面在这里仍为新屋面。事实上每个原片开部上都有真三角形相对内部的面片，紧邻其下的旧开高度仍在新格内。新格不能越过该面。对所保留的相邻片也如此。因此开部遇到的每条原折线均仍为折线。新仿射片不会比该交更大。它是凸的，若还有别的开部，连接内部一般点就会越过所保留的一条真折线，而其另一侧的开片已用不同的支撑。故 621 引理 2 的整片假设成立。该引理立即给出所需的小表项。

同一小表项的开弦中点在大格开投影的折线上，其空间位置与端朝向都固定。紧贴这个点的竖直内侧短段在相应大开格内。不同大格开部不交，同一大格上又没有两个开折线在此相遇。按几何项计，使用次数至多一；若重复列入局部入射，仍有常数界。下端翻转即可。$\square$

<a id="english"></a>

## English proof

Fix $A,S$, decrease $B$, and rebuild 620. On each trapezoid from an ordinary full-wall cell mark the projection corners and the additional points of 620. Shared fold endpoints are marked: off a corner they require three true supports and can only occur at an event section. Direct walls and transverse launch planes avoid triple points. Incidence is bounded, also for the frame.

List all outer chords of 621 on both roofs of each small-sample trapezoid, recording the midpoint and the inward vertical direction. Bands are omitted. By 620 and 621 this list has size $O(1+|L|^2+H+m_L)$.

**Theorem.** For each outer chord $f$ of a large-sample trapezoid $Q$, keeping an absolute constant number of labels of $B$ ensures that a complete open chord in the small list lies in the open chord $f$, with the same heights and orientation. For any two samples the multiplicity of use of a small item is bounded.

**Proof.** Let $P$ be the parent ordinary cell. Write $D=\pi Q$ with abscissa interval $[a,b]$. Keep the ordinary witness of 620. Retain the two supports of each zero side giving a $y$ bound over $(a,b)$; the full direct walls are fixed. At each end retain its source, using the corner data of 617, Section 3, or the event data of 620, Section 3. An original transverse side cannot shrink. Keep both adjacent sides for a single extreme corner and the incident true supports for all old marks. These data use boundedly many labels.

Only parallel transverse walls can newly cut the old open body. Any such entry spans its whole open section at that abscissa: it cannot end at a pinch, a true support or a filled direct wall in the old open section. The parts between consecutive such walls are each in an ordinary new cell. At an intermediate abscissa its projected interval cannot extend beyond either old $y$ bound. For a direct side it has open contact with a retained wall. For a zero side the two local true patches meet and give opposing height inequalities with the old projection bound. A convex cell containing the old open part and avoiding these patches satisfies the same bound. One can use generic points in an open side interval and then take closures.

An old transverse end remains a boundary. A corner source is still a corner on the relevant side unless a new transverse wall separates it at this very abscissa, which itself makes the cut. This is the one-sided argument of 617, Section 3. A retained event is still an interior event and cannot be on a launch plane. The old marks remain. Thus the entire projection $D$ is subdivided into parallel strips that are **whole** new trapezoid projections on this layer. In each the old open heights survive. Other heights are allowed to increase the interval.

For an upper outer chord keep also the support of one special incident face $D_0$ and all supports immediately across its folds. Their number is bounded by Lemma 1 of 621 since the number of marks on $D$ is bounded. In every strip meeting the interior of $D_0$, its clipped portion is still on the new upper roof. The true patch survives and the old heights just below it are still inside. This applies to each retained neighbor as well. Thus every edge of the clipped face inside the strip remains a fold. The new affine face is exactly the clipped face: any additional open part would, by convexity, give a generic crossing of one of these folds into a retained patch of a different slope. Apply Lemma 2 of 621.

The small midpoint lies over the interior of the large projection. Just inside the specified vertical direction a short interval belongs to that large open cell. Different cells cannot use this same interval, and two open folds of its roof cannot meet there. This gives bounded multiplicity, with the same reasoning for the reversed lower roof. $\square$
