# 742　对岸只有一道单格，也能从那里恢复整排的横截线

2026-12-19 · [English proof](#english) · [扩宽](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#main) · [未配对边](628_pricing_unmatched_sides_across_two_different_vertical_intervals.md#local) · [局部来源](627_recovering_the_first_roof_changes_from_boundary_points.md#read) · [小子弦](622_reading_one_subchord_on_the_smaller_real_sample.md#domain) · [平行切口](729_reading_both_ends_across_parallel_subdivisions_of_a_trapezoid.md#read) · [固定图](722_pricing_retained_folds_in_one_fixed_planar_gap_by_the_ratio_of_counts.md#gap)

<a id="main"></a>

## 1　只要求在所借排内找到一条截线

在 741 的一边，设从对岸看的 $t$ 是该排的一条端线。可以是排外缘，也可以是选中内线。$t$ 在原墙处为普通真换面，且该墙上的点接在本岸长列上。在对岸把记录按格 $Q'$、排、$t$、与原墙相接的一头、朝 $s$ 的行进方向计。只作 633 的原选择，不作额外截短。称这种记录为 $\alpha$。同一记录无需知道实际要走的 $s$。

给 $\alpha$ 选排内一条红侧。沿该侧取向内微移的平行截线，移量事前按侧支撑及岸选定，如 727。截线与 $t$ 交于 $P_\alpha$。对有两种选择的地方使用固定次序。下面的表项要给出**这条相同的截线**、起点、起步方向、紧下方的入射和 $t$ 的真定义对。下端上下翻转。$N=r^2+mp^3$。

**定理 1。** 可使下列三个结论同时成立。

1. 固定 $A,S$，从 $B$ 减半至 $B_0$。每份记录用保留常数张 $B$ 标签保证成功。对整数 $k\ge1$ 有只由小样本给出的表，期望长 $O(kN)$。每份成功记录有一个所需长度 $k_\alpha\ge1$，在 $k\ge k_\alpha$ 时必出现，且
$$
                    \mathbb E\sum_{\alpha\ {\rm 成功}} k_\alpha=O(N).       \tag{1}
$$
2. 固定 $A,B$，从 $G$ 减半。小表期望长 $O(N)$，每份记录只须保留常数张纯标记就能读到同一截线与起步，还可保持沿线由 $R$ 真截段及 $L$ 端点竖切所读的**全部**上界字。
3. 两种实验都可同时要求常数份指定记录成功。对每个实际 $t$ 上的开部探测点和局部方向，可能的原记录数有统一上界。每份记录另有
$$
     \mathbb E\sum_\alpha \exp\big(c[p u_{Q'}+\omega(\widehat t_\alpha)]\big)
                                                                 =O(N),   \tag{2}
$$
其中 $u_{Q'}$ 计有原边进入开格的输入数。

<a id="start"></a>

## 2　从哪个位置发起

以下各项先对一份实际记录指定来源，才减半 $B$。

* **分点。** 由分点沿该排的某侧在两次变化内读出 $t$，就选这一侧。627 的起点和常数步给出定义对与本侧线。若起点处在三面点，保留入射支撑，沿所需的这一对读。对岸整排已给定，起步选向排内。
* **本格外缘。** 若 $t$ 为本格原外缘，用 622 保留在其内的一条小外缘。若排有直接墙红侧，任选一条这样的侧，从小梯形的斜边支撑中试出。若排两侧都是 $x=$ 常数的横侧，任选一条。沿普通交线走过本外缘所经的小梯形，逐个试横侧，即可试到所选一条。带格与此项无关，零厚终端在原墙处不可能是本题的普通配对换面。
* **因未配对而选。** 若对应红小边含分点，已属第一项。否则按 628 第 2 节和 633 第 1 节，在这条侧的另一岸，未配对小边正对一张特殊片，$t$ 从同一普通换面直通到该格的一道外缘。此处的另一岸可在 $K$ 之外。选未配对小边所在侧。若为直接墙，从所借外缘的小子弦试其小梯形斜边，即得此墙；若为横侧，沿该外缘走到相接横侧，逐个尝试。此后立即在 $Q'$ 一端微移，所扫的是 $Q'$ 的整排，绝不要求提供外缘的第三只格也有这整排。

这三项用的是**一端**的来源。因前两次换面产生的选线可在另一侧形成单格，绝不要求包含起步的列本身长。每种情形都用保留 $t$ 的两张定义面及所调各项中的常数个真支撑。第三项若 $t$ 本身已是本格外缘，直接用第二项。

两处沿外缘走的花费只按所借梯形算。每只大梯形供给常数道外缘，每道仅在两头各供有界次。为此类记录保留 622 第 2 节的平行细分见证。所走的路长按经过的小梯形数算，729 引理 3 给出所有成功路长之和至多是小梯形数的常数倍。这里没有沿一只大梯形中无界多道内线逐个走动。对照 729 第 4 节，只需在每份初始读法上枚举前 $k$ 段及本地的常数个选项。第一项和直接查侧各用常数步。把局部入射的固定倍数吸收，得到 (1)。

<a id="fixed"></a>

## 3　两次删样分别做

第一次实验，所选截线一直在 $Q'$ 之内读需要的部分。若是合并的带格，紧贴任一红侧时都在最外原条格，见 722。任一指定 $s$ 若在此排是普通真折线，则紧接 $s$ 以后的一小片仍在同一真平面格的上沿，哪怕该片不属排内。实际 $t$ 处在排端也一样。因截点在真折线开部，局部有正厚度，下一支撑横穿，开截面在同一格中。

第二次实验先用 633 定理 2 保住 $Q'$ 和端线身份。只列每排端线的两侧和两个方向，故表长期望 $O(N)$。带格外侧支撑也保持。真截段完全不动。所有 $L$ 原边发往首张其他 $A$ 面的竖切只有删去，没有新增。要保持从 $t$ 起步的真格上界字，另保留第一次实际截停这只真格的竖切标签即可，若自然封口则不用。具体说，竖切在真截段排列的一只开格中一旦进入就贯穿相应开列，所以从起点向前走，在第一处上、下沿相遇或竖切之前，上沿由真实支撑唯一决定。删去起点背后的竖切不改变这个前向次序。可用 739 第 2 节的完整半平面证明，或把每条真段端点自己的竖切看成常驻。

截线竖平面、起点和面向给定时，真实大表中紧靠起点下方的小竖段只能占一只开格。截点在该格的开投影，故在指定方向只进一排。原墙可取这一排的两侧之一，入射常数多。若有多种局部读法，只给原记录使用一份。最后，(2) 的 $p u_{Q'}$ 用 630 第 3 节，逐端线计的整段用 648 第 2 节。本格外缘另一头若有三面点，仍用含探测点的普通交段间隔。合并即得。$\square$

<a id="cut"></a>

## 4　可额外指定的停止线

也允许在前述每份起步上另列常数种固定停止横标。要求第一次实验中每个小表项就能给出所用横标，第二次实验中以保留常数个额外纯标记即可保持横标。扫描到该处与自身终止之早者。举例说，取所选侧线上从真实 $t$ 起步处向前最近的一处 611 直接带固定站横标。可以试所有经过起步处的原边支撑，并沿各自原边读下一站。确定该站的顶点、面边或边边相交只用常数个 $L$ 标签，少放纯标记不会产生更近的站。一般位置下起点若恰为站，取严格向前的下一站。使用这个版本时，要逐次确认所问的 $s$ 以及随后一小片仍在停线以前。

<a id="english"></a>

## English proof

In 741 assume $t$ is a selected end or an original end in the opposite run $Q'$ on the side being extended. At the shared red wall it is an ordinary switch matched to a long column of the original rectangle. Record the cell, run, end, which end of this blue segment is at the original wall, and direction towards $s$. Denote this record by $\alpha$. Use the original selection of 633 with no further trimming.

One can designate a red side of the run and a probe parallel to it just inside $Q'$, with the offset fixed in advance by oriented support and bank. The entries returned include this same probe, its intersection with $t$, the incident side, direction and defining pair. They have the following properties.

* With $A,S$ fixed and $B$ halved, a bounded set of retained face labels ensures success. For each $k\ge 1$ a table of expected length $O(kN)$ suffices when $k\ge k_\alpha$. The expected sum of required lengths on successful records is $O(N)$.
* With $A,B$ fixed and $G$ halved, a bounded set of retained marks ensures recovery in a table of expected size $O(N)$, preserving the entire forward upper word of the true planar cell with all endpoint cuts.
* Boundedly many prescribed successes can be required together. A true probe point on $t$ with its local direction has bounded record multiplicity. The exponential sum (2) holds, with $u_{Q'}$ counting inputs with an edge entering the open cell and $\widehat t_\alpha$ the ordinary true intersection interval through the probe.

**Proof.** Choose sources before thinning. For an end selected within two switches of a station use the side of this reading. Section 3 of 627 gives its supporting line and the true pair. For an original outer fold use a retained subchord of 622. If a red side of the run is a direct wall, choose such a side. The small trapezoid reports its sloping supports. If both sides have constant $x$, choose either and walk along the outer fold through the small trapezoids, reporting successive transverse sides. A zero-thickness end of a merged strip cannot be the ordinary matched switch in the hypothesis.

For an interior selection caused by an unmatched red unit, a unit containing a station is covered by the first case. Otherwise, by 628 and 633, the unit faces a special panel and the ordinary switch extends to an outer fold on that bank. Designate the side of the unmatched unit. A direct wall is reported by the small trapezoid on the borrowed fold. For a transverse side walk along that outer fold to the common side. Shift immediately into $Q'$. The third cell supplying the outer fold need not contain the run through $s$.

These are single-end readings even when the column containing the start is a singleton. Keep the defining pair and the bounded witnesses of the specified readings. In both walks retain the parallel subdivision witnesses of 622 in the trapezoid supplying the outer fold. Each large trapezoid supplies boundedly many such folds and each supplies boundedly many readings at either end. Lemma 3 of 729 bounds the total walk length by a constant times the number of small trapezoids. Enumerating the first $k$ pieces from each starting option as in Section 4 of 729 proves (1). One never walks separately along unboundedly many internal folds of a single trapezoid.

The true portion of the probe lies in one planar chart by 722, including the outermost original strip in a merged band. At the switch at $s$ a short piece of the succeeding support is present even when that piece lies outside the run. The probe meets the fold in its relative interior with positive gap.

In the second experiment retain the cell and the selected end by Theorem 2 of 633. List both sides and orientations for each end. All true segments remain. A vertical cut from a marked endpoint to the first other $A$ face spans any open column of the true planar cell it enters. Keep the label of the first such cut stopping the word, if any. Cuts behind the start cannot change the forward word. Equivalently use the half-plane description of 739 with the cuts from true segment endpoints permanent.

The open vertical interval just below the probe point belongs to a unique true spatial cell of the full construction. With the direction specified, only one run starts there and there are boundedly many choices of the adjoining side. Use one reading per true record. The two estimates in (2) follow from Section 3 of 630 and Section 2 of 648, including the case of a triple point at the other end of the true segment. $\square$

A bounded list of earlier stopping coordinates can be used if available from the first table and preserved in the second experiment by retaining boundedly many marks. For example, on a designated direct wall use the next fixed station coordinate of 611 from the intersection with $t$ along the wall. Its defining labels suffice since deletion of pure marks cannot create an earlier station. In applying any stop one must verify that the common switch and a succeeding piece are still reached.
