# 727　两头能从同一面墙读到时，按整列自己的斜率跨度归一化

2026-12-19 · [English proof](#english) · [平行细分](622_reading_one_subchord_on_the_smaller_real_sample.md#domain) · [分点](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [对岸](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#source) · [平面格](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap) · [目标价格](723_exponential_prices_at_internal_folds_chosen_by_a_linear_objective.md#main) · [两端表](726_two_unpaired_end_lists_normalize_the_objective_on_each_interval.md#main)

<a id="main"></a>

## 1　不要求两端在小表中相邻

给 633 的原长列 $D$ 指定一条红侧 $w$，以 $v$ 记沿侧选定的单位方向，后面一律按这个方向读前后。给 $w$ 作一条紧贴它、向列内平移的平行线。平移量可依输入和原支撑线选，预先对所有可能样本、入射和列取足够小的一般量。**同一条有向支撑线的同一岸使用同一条平移线**。

给定 $A,S,B_0$。若存在期望 $O(N)$ 长的小表，每项是红侧所在直线及岸、一道蓝端的真实定义对，且对每条所用列，只须保留有界个 $B$ 支撑，表内便有它的两头各一项，称这条侧可两端读取。要求两端的定义对都已保留。小表按真实记录的几何数据去重即可。可试常数种定向，$N=r^2+mp^3$。

取固定输入、$A$、有向红侧支撑及岸给定的无原子测度 $\nu$。用 723 的开斜率区间 $I_y$。按首末蓝端间的各个内部位置定义
$$
     L_D=\sum_{y}\nu(I_y),\qquad
               \bar\sigma_D(y)=\nu(I_y)/L_D\quad(L_D>0).
$$
若 $L_D=0$ 则全记零。$L_D$ 正好是首末两片的方向斜率之间的质量。两头本身没有计入分子。

**定理 1。** 对所有可两端读取的指定侧，按原列及每道内部折线计，有
$$
       \boxed{\displaystyle
          \mathbb E\sum_D\sum_y\bar\sigma_D(y)e^{cF_D(y)}
                    =O(N).}                                    \tag{1}
$$
$F_D(y)$ 是 723 计入**全部原输入**的价格。允许对每条原列两侧分别使用。无需假定 $L_D$ 有正的统一下界。

<a id="proof"></a>

## 2　上链上的顶点不会多付

在每张平移线的竖直平面内取 722 的固定多边形。每次小表的蓝端读法把定义交段与平移线相交，按真实高度在局部下方格作标记，若无普通相交或不是上链顶点则略去。只对有标记的多边形作表，总标记数在期望下为 $O(N)$。

在成功保留两头和一道 $y$ 的支撑时，722 第 2 节保证三点都是同一多边形上界的顶点。这里即使在合并的带格也用最靠该侧的原条格。$L_D$ 是 726 的 $\nu(I_{ab})$，因为首末两端朝内的第一、最后两片都保留。$I_y$ 也相同。各待恢复标签在这个多边形中都是完整弦或不进开部，因为原边点已经作了竖切。一般平移避开无关端点入射。

给定大小样本，来自实际列的三点记录满足 726 的两项重数要求。实际上，上链顶点给定了平移线上的空间点。成功读取的实际点在原格的开投影内，紧下方有该原格的开高度。因而在同一竖直平面和该点上只有一只实际格可用。贯穿这点的原排、折线及所用入射侧也只有常数种。一条折线在同一排至多作两列的端，只作一列的内部线。两端间的整个斜率范围却未必与别列分开。

对这次读取，从第一个端到 $y$ 的直弦未横穿其他真面，分开两点的标签全未恢复。按 723 第 2 节，在固定上链顶点 $q$ 定义沿其真交段向两头的次数 $H_q$，有统一条件指数矩。用 726 式 (1)，得归一化后弦的纯标记数和 $H_q$ 的指数和。$J_Q^*(y)$ 的纯标记部分照 723 用第一个端的价格、$H_q$ 和该弦支付，端价按列只计总质量一。每份 $(D,y)$ 成功率有统一正下界，故转回大样本得到纯标记估计。

固定真面再减半 $G$。按 633 定理 2 保住 $D$ 为至多九列的并以及它的红侧。每份候选并按自身首末片的斜率归一化，权完全相同，总质量至多一。无需在这次小表中判别两端是否原本可读。按 723 第 3 节转回原数，得 (1)。$\square$

初次有界截短可沿用原权。若要以截短后首末片重新归一化，给两端读取增加固定次普通换面，保留所经支撑。在同一平移线的固定格上沿上链往内读，所有中间真片仍为原来的片，故能读到新的候选端点。这里也可用 627 的有界分支读法。在减半纯标记的一侧列原候选并及固定种截短即可。

<a id="cases"></a>

## 3　可两端读取的几种情况

下列规则可对两头分别用，条件是最后报同一条侧 $w$。

* **从本侧分点选出。** 627 给出本侧线和真实定义对，包括闭边上的有限次普通换面。
* **本格外缘，指定侧为直接墙。** 保留 622 的小子弦及原梯形平行细分。小子弦所在梯形的两条斜边支撑给出原来的斜边，试两条即可。
* **从对岸特殊片产生，所借侧 $w$ 为直接墙。** 用 652 第 2 节的对岸原外缘。上条在对岸给出同一侧线和同一对真实支撑。定义交线沿格缝直通，平移点取本岸内侧。
* **从另一侧已有位置，指定侧为同格的直接墙。** 设本格是非条格切出的梯形，有一头的定义对和它在另一条红侧上的空间交点已可用小表常数次尝试列出。可由 627 在该侧取得，也可从对岸直接墙的特殊片取得。再保留本格的 622 第 2 节投影见证。在这一头沿蓝线往本格内取紧邻的开段，列小样本紧下方的梯形及它的两条斜边支撑。本格开部的平行细分保证其中必有指定的直接墙线，定义对一直沿用。取紧邻处可以按所有实际局部扇区试，因点、交线、方向和入射均已知，所需次数有常数界。

这几项的起点表分别由 622、627 给出，常数份保留要求可一并满足。因此非条格中两条红侧都是直接墙时，任选其中一条即可。**直接墙**在此包括 616 中填满后保留下来的内墙。若两头均从同一条 $x=$ 常数侧的分点发出，也由第一项得到结论。对只能从两条不同的平行侧发出的两个孤立记录，本篇没有假定能把它们平移到同一格中。

<a id="mass"></a>

## 4　只需比较相对斜率

把 (1) 的权加入 725。若同组各块能各取同向平行的这样一条侧，并用同一无原子测度，记 $L_J$ 为首末公共行斜率间的质量。在 $L_J>0$ 时以公共区间归一化，725 式 (6) 的本组项恰为
$$
                    \sum_{i\in J}\log^3(2+L_{D_i}/L_J).
$$
于是只要这些对数的和在原预算内即得目标阶。例如每组都保留各列至少固定比例的斜率质量时足够，即使各组的绝对跨度分别趋于零。该条件没有用小表的候选折点数。

<a id="check"></a>

## 5　有限复核

[有理数核验程序](../experiments/verify_internal_fold_objectives.py)把六张附加平面各分保留、补回、未补回三态，按 15 组输入重建大小包络。在 10,935 份小表上核对 67,423 组保留三点的斜率质量、目标顶点与弦的观察条件，其中 29,953 组的内部链确实发生变化。用一至四块的全部测试路径比较 1,480 次递推值与独立枚举的最小值，另核对 5,780 次共同分位数回读。在 22 组有理屋面上沿两棵树分别移动反端，逐片检验高度次序及分解前后体积相等。这些计算不检验渐近常数或指数矩。

<a id="english"></a>

## English proof

Specify a red side $w$ of an original column and a unit orientation $v$ along it. Use a common sufficiently small generic inward parallel offset for each oriented carrier and bank, fixed over all possible samples. Call this side readable at both ends if a pilot table of expected size $O(N)$ gives carrier, bank and defining pair for each of the two blue ends on keeping a bounded set of real labels, including the defining pairs. The entries need not be paired.

Use an atomless slope measure $\nu$ fixed by the input, $A$, the oriented carrier and bank. With the open slope intervals of 723 put $L_D=\sum_y\nu(I_y)$ over internal folds and $\bar\sigma_D(y)=\nu(I_y)/L_D$ for positive $L_D$, zero otherwise. By telescoping, $L_D$ is the mass between the first and last panel slopes.

**Theorem.** Over such columns and their internal folds, with the full actual price of 723,
$$
                \mathbb E\sum_D\sum_y\bar\sigma_D(y)e^{cF_D(y)}
                         =O(N).
$$
The absolute mass $L_D$ may be arbitrarily small.

In every fixed offset plane use the pilot polygons of 722. Intersect each recorded pair segment with the offset and mark the upper vertex of the incident polygon immediately below, skipping invalid candidates. The expected number of marks is $O(N)$. On retention of the two ends and the supports of $y$, all three points lie on the same upper chain by 722, also in the outermost constituent strip of a band. Both inward incident slopes at the ends and the slopes at $y$ are preserved. Thus the mass is exactly the ratio in 726. Eligible labels give complete chords or miss the open polygon because the original edge points have vertical cuts.

Given both samples, each used vertex gives a spatial point above the open projection of the actual cell, with an open height interval in that cell immediately below. This specifies a unique actual cell with bounded row and sector incidence. A crossbar can end at most two columns in a row and be interior to at most one. These are the multiplicities required in 726. The entire slope intervals need not be disjoint. The chord from the first end to $y$ crosses no other real face. At each fixed vertex take $H_q$ from the two ordinary intersection scans of 723. Apply 726, then charge the ghost part of the negative list by the first end price, the chord and $H_q$ as in 723. The first end is used at total mass one. Every required triple is retained with constant conditional probability. This gives the ghost estimate.

On thinning $G$ with the real faces fixed use 633 to retain the column as a union of at most nine consecutive columns with the same side. Each candidate union can normalize on its own first and last slopes, giving precisely the required mass and total weight at most one. The small table need not determine whether the original ends were readable. Transfer as in 723 to get the theorem. $\square$

A bounded initial trim can use the old weights. To normalize on the trimmed range instead, retain the bounded sequence of supports towards the inside at both ends. Their panels remain unchanged on the fixed upper chain. List these bounded offsets in both thinnings.

**Examples of readability.** Apply the following separately at either end with the same final carrier.

* A departure on the chosen side gives the line and pair by 627.
* For an original outer fold and a direct wall side, retain the small subchord and the parallel subdivision of 622. Try both sloping sides of its trapezoid.
* For a special neighboring panel across the designated direct wall, use the borrowed outer fold from 652. The preceding rule gives the same side line and defining pair, and the offset is on the original bank.
* In a trapezoid from a non-strip cell, suppose the designated side is direct and a bounded list gives the position of this blue end on the other red side and its defining pair. Examples are a departure on that side or a borrowed fold across a direct wall. Retain also the projection witnesses of 622, Section 2. Follow the known blue line just inside the original cell from that point. The adjacent pilot trapezoid immediately below this part of the fold has the designated line among its two sloping sides by parallel subdivision. Try the bounded local orientations and incidences.

All lists have the required size by 622 and 627. In particular either side works for a non-strip trapezoid with both red sides direct, including retained internal direct walls of 616. Two departures on the same constant-$x$ side also work. This does not identify two isolated records known only on distinct parallel sides.

**Common slopes.** Add these weights to 725. If each block in a group can supply such a parallel, consistently oriented side under a common atomless measure and $L_J>0$ is the mass between the first and last common slopes, normalize on that common range. The group term of 725, equation (6), is then exactly $\sum_{i\in J}\log^3(2+L_{D_i}/L_J)$. In particular a fixed positive fraction of each column's mass suffices, independently of the absolute scale and the number of pilot vertices.

[Finite verification](../experiments/verify_internal_fold_objectives.py) checks 67,423 retained triples, including 29,953 with changed internal chains. It also compares the recurrences with enumeration, couples the two trees by common quantiles and verifies the clipped volumes on 22 rational roofs. The exponential estimates use the proof above.
