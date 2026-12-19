# 722　只用一只固定平面格，按候选折点数与列高的比值付费

2026-12-19 · [English proof](#english) · [原边墙](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct) · [填满](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [保留下来的墙](620_slicing_all_interior_roof_vertices_without_a_moment_loss.md#main) · [起步](705_starting_an_interior_scan_from_each_end_of_a_whole_column.md#read) · [局部深度](720_local_depth_over_the_final_chord_without_any_row_repetition_fee.md#residual) · [三段路](721_pricing_three_segment_connections_between_fixed_intersection_intervals.md#path)

<a id="main"></a>

## 1　结果

采用 720 的任意路径，以及每块一条原列的选择。先不额外截短。给定 $A,S$，如 721 以概率 $1/4$ 在 $S$ 中抽出 $B_0$，再以概率 $1/3$ 独立恢复余下的每个标签。等价地，从大样本的新增真面 $B$ 中独立保留一半。令 $N=r^2+mp^3$。

对每条所选列 $D_i$，用 705 在原端 $t$ 成功给出的**一份**小表起步 $\alpha$。成功只要求该篇的有界个支撑保留，按固定读法选取。记 $M_\alpha$ 为下一节一只固定平面格在起步方向上的上界折点数。该格只看 $A,S,B_0$ 和这份起步。令
$$
 \mathcal H=\sum_{i:\,\alpha(i)\ {\rm 成功}}
              \log^3\left(2+\frac{M_{\alpha(i)}}{h_i}\right),
 \qquad h_i=b_i-a_i .
$$
任选一头时，选择在大样本上作出。

**定理 1。** 对任意这批路径，720 的切割规模可取
$$
                    \boxed{O(N+\mathbb E\mathcal H).}             \tag{1}
$$
可容许有界初次截短。也可在两头同时成功时，取两个比值中较小的一个。若有多种起步，取最小值须先确定一组同时能以常数概率保留的读法，且下文的折点保留事件要保证所用读法仍被覆盖，详见第 4 节。此处不对一张真交段被多少列共用作任何限制。

<a id="gap"></a>

## 2　为什么可以固定整条扫描经过的平面格

起步给出投影中的直横截线、方向、起点所在的真交线和跨入的一侧。按 705 预先取一般位置，过横截线的竖直平面为 $\Pi$。在 $\Pi$ 中放入 $A\cup B_0$ 的全部真截段。另在 $L$ 每条原边与 $\Pi$ 的接点处，向上、下画到首张其他 $A$ 面或外框的竖切。这里一律用 $A$ 作截停，不用 $B_0$。框内的每个开面都是凸的。确实截段的自由端有竖切，相交处有贯穿支撑，额外竖切也只在贯穿支撑处终止。可按 611 第 4 节的可见性证明，或直接用开面上下界的逐次转向。起点处试下方格及入射方向，取这只闭凸多边形为 $D^0_\alpha$。无所需入射时舍去。

在成功读法上，原列的整段横截面，或 705 所借的对岸横截面，**都在同一 $D^0_\alpha$ 内**。为此须区分两种情形。

* 在非条格切出的梯形中，所有直接墙在 616 已填满，原边至第一张其他 $A$ 面的竖切在此横截面开部不能出现。竖切恰过直接带分点时用两侧闭包。小真面本来就不进入开部。整个开截面连通，起步侧为同一格。
* 在 616 合并的带格中，按 705 只用紧贴一条红侧而稍移入内的横截线。带格在这一端若有长列，红侧是原有的直接侧面。合并时删掉的内墙均跨两条零厚边，两端都不同于所用红侧的端点，见 616 第 2、3 节。选得足够近即全在最靠该侧的原条格中。可对有限个可能样本预选扰动。带格无来自零厚原终端的长列起步，借对岸外缘时实际走的是对岸梯形。

这一步用平面中所有原边发出的固定竖切。重新构造较小的**空间**分割时，新增的平行补墙可能把旧格切开，不要求空间格完整保留。

大样本第 $y$ 道内部真折线的两支撑也在 $A\cup B_0$ 时，其截点 $Q_y$ 是 $D^0_\alpha$ 的上界折点。原开高度仍在这只小表格内，两个局部真片又都限制它。不同 $y$ 给不同折点。记起点为 $P$。对上界在起步方向的每个折点 $Q$，在恢复前列出实际横穿开弦 $PQ$ 的待恢复标签集 $J_{\alpha Q}$。下文只在没有其他待恢复面经过两端时使用，可以舍去例外记录。一般位置下，所需记录不会被舍去。

<a id="probe"></a>

## 3　每个保留折点只检验一条弦

给定大样本，以 $d_i^*(y)$ 数 720 第 4 节的四角正、整条内线负的实际纯标记。起步成功且 $y$ 的两张支撑也保留时，
$$
 J_{\alpha Q_y}\cap(B\setminus B_0)=\varnothing,\qquad
 d_i^*(y)\le |J_{\alpha Q_y}|+C_i+T_{iy}.                        \tag{2}
$$
这里 $\mathbb E\sum_i C_i^3+\mathbb E\sum_{i,y}T_{iy}^3=O(N)$。

弦在原凸格中，不横穿其余真面，同一张真面上的弦也如此。若扫描在本列，每张所计标记在 $P,Q_y$ 严格异号，在本格的平面截面完整，故必在名单内。

若借用对岸，先在共享红侧的 $t,y$ 两个位置检查。符号一正一负，两点间真实高度直弦在两岸的闭截面内。实际横穿点不在标记原边上，按 671 的开格论证，标记在对岸格内也有完整实际截面。沿两条蓝线延伸到对岸的 $P,Q_y$。如果符号都未变，则仍在名单内。如有等高，$t$ 上用 633 的整段价格 $C_i$。在 $y$ 上只计从共享红侧到对岸截线之间的实际交点数 $T_{iy}$。同一格仅有常数条这类对岸原外缘，且各从有界个入射端点供给起步。故这些局部蓝段在空间逐点有界重，按 706 第 1 节的证明，在 615 式 (3) 的各普通间隔内先合计交点再立方即可。第 2 节的有限扰动可以一次对全部可能读法适用。若同一原外缘有多种小子弦，给 $T_{iy}$ 取借用四边形的整道蓝线即可。

初次有界截短时仍从原端起步。在截短端为正、原端为非正时，若发生蓝线等高用 633、676 的整段价格，否则以原端为负、截短端为正，用 671。全计入 $C_i$。原列高度与现高相差常数，扫描用原列。

<a id="ratio"></a>

## 4　不先对实际列高作条件化

给定小表，记
$$
 Z_\alpha=1+\frac{1}{1+M_\alpha}
    \sum_Q e^{c|J_{\alpha Q}|}\,
         {\bf1}_{J_{\alpha Q}\cap(B\setminus B_0)=\varnothing}.
$$
对 $0<c<\log(3/2)$，每项条件期望至多一，故 $\mathbb E(Z_\alpha\mid A,S,B_0)\le2$。选中折点即使依赖全部恢复结果，只要重数一、数目至多 $h$，也有
$$
 \frac1h\sum_{\rm 选中}(1+|J_{\alpha Q}|)^3
    \le C\left[1+\log^3(2+M_\alpha/h)+\log^3 Z_\alpha\right]      \tag{3}
$$
其中只选观测为空的项。确实补足到 $h$ 项，补项长度为零。对 $u\ge1$ 用凹函数 $(3+\log u)^3$ 和指数的平均值至多 $1+(1+M_\alpha)Z_\alpha/h$。这对所有正整数 $h$ 同时成立。

给定大样本，任意一份 $(i,y)$ 的起步和两支撑一起保留的概率至少为常数。以该成功指示乘 (2) 的立方和 $1/h_i$。左边取条件期望后至少保留常数比例。右边先逐样本对同一起步用 (3)，再按 705 的有界使用重数对小表求和。每份起步的 $\log^3 Z_\alpha$ 的期望有界，表长期望 $O(N)$。由 720 得 (1)。若在两头取较小比值，则要求这两份起步一起保留，另加所用 $y$ 的两支撑。对每个 $i$ 先选较小的一头，再在该头应用 (3)。常数种同时成功的读法同理。不能先逐 $y$ 选掉所有会保留它的读法。$\square$

举例而言，若全部成功读法的 $M_\alpha$ 之和期望为 $O(N)$，则 (1) 已达目标。即使该和很大，只要在对应实际列高上比值的三次对数仍可求和也够。尚未给任意输入证明这一比值界。

<a id="english"></a>

## English proof

Use the paths and one representative original column per block of 720. Fix $A,S$, select $B_0$ at rate $1/4$ from $S$, then restore each remaining label independently at rate $1/3$. This amounts to keeping half of $B$ given the large sample. Write $N=r^2+mp^3$. Use a start $\alpha(i)$ supplied by 705 at an original end $t$ of $D_i$, on its bounded retention event. The choice of end can be made on the large sample. Write $h_i$ for the block height.

**Theorem.** If $M_\alpha$ counts the forward upper vertices in the fixed planar cell below, the expected cutting size for these paths, with the guarantees of 720, is
$$
 O\left(N+\mathbb E\sum_{i:\,\alpha(i)\ {\rm succeeds}}
               \log^3(2+M_{\alpha(i)}/h_i)\right).
$$
One can require both starts to succeed and use the smaller ratio. A bounded initial trim is allowed. No restriction on the load of an intersection interval is needed.

**The fixed polygon.** In the vertical plane of the straight transversal from 705 put all traces of $A\cup B_0$. At the intersection of the plane with each original edge of $L$, cut vertically up and down to the first other $A$ face or frame. Use the generic offsets of 705. These cuts close all free ends. Every open face is convex by the visibility argument of 611, since every corner sector has angle at most $\pi$ and the extra cuts end on continuing supports. Use the closed polygon $D^0_\alpha$ immediately under the starting fold, in the given direction. Discard a record without the required incidence.

On successful reconstruction the entire vertical section used for scanning between the original ends lies in this one polygon. Indeed in a trapezoid from a non-strip cell all direct walls are filled out to the first other $A$ face by 616. None of the vertical cuts can meet the open section. Neither can any pilot face. Connectedness and the starting sector suffice. In a band obtained by gluing strip cells, use the transversal just inside a direct side. The removed internal chords run between the two zero-thickness sides and their endpoints are distinct from the endpoints of the chosen side by 616, Sections 2 and 3. A sufficiently close transversal stays inside the outermost constituent strip. A finite common generic offset works. The original zero-thickness ends of a band cannot launch a long column. A borrowed outer fold in 705 uses the neighboring trapezoid. These arguments only require the fixed cuts in this plane, even when new parallel transverse walls subdivide the spatial cell on thinning.

If both supports of an actual internal fold $y$ are retained, its point $Q_y$ is an upper vertex of $D^0_\alpha$. The old open heights remain, and both local upper constraints remain. Distinct folds give distinct vertices. For the starting point $P$ and each forward upper vertex $Q$ record the set $J_{\alpha Q}$ of eligible labels actually crossing the open chord $PQ$. Ignore records with an extra eligible label through an endpoint, which do not occur in the required readings by general position.

**Transfer.** Write $d_i^*(y)$ for the actual ghosts of 720, Section 4, positive at all four corners and negative along the entire interior fold. On joint retention of the start and the supports of $y$,
$$
 J_{\alpha Q_y}\cap(B\setminus B_0)=\varnothing,\qquad
 d_i^*(y)\le |J_{\alpha Q_y}|+C_i+T_{iy},\qquad
 \mathbb E\left(\sum_i C_i^3+\sum_{i,y} T_{iy}^3\right)=O(N).
$$
The chord lies in the original convex cell and cannot cross another real face. In the original column the signs at the two points are opposite and the section is complete. For a borrowed transversal, first use the chord joining the two true heights on the common red side. It lies in both cells, and its actual transverse crossing avoids all marked edges. The interior argument of 671 gives a complete actual section in the neighboring cell. Continue both signs along the blue segments to $P,Q_y$. An equality on the starting fold is paid by the whole ordinary interval price in 633. On $y$ count only actual intersections along the portion in the borrowed quadrilateral, denoted by $T_{iy}$. Each cell has only a bounded number of such original outer folds with bounded incidence, so these segments have bounded pointwise multiplicity. Sum the intersections before cubing on each ordinary interval of 615, equation (3), as in 706, Section 1. The full borrowed crossbar suffices even for different pilot subchords of the starting fold.

After a bounded trim still start at the old end. If a positive trimmed end gives a nonpositive original end, use 633 and 676 for equalities on the two crossbars or 671 for the negative original and positive trimmed crossbars. Include all these terms in $C_i$.

**Counting.** Set
$$
 Z_\alpha=1+(1+M_\alpha)^{-1}
    \sum_Q e^{c|J_{\alpha Q}|}
               {\bf1}_{J_{\alpha Q}\cap(B\setminus B_0)=\varnothing}
$$
for $0<c<\log(3/2)$. Its expectation conditional on the pilot is at most two. For every positive integer $h$, any selection of at most $h$ distinct observed-empty vertices satisfies
$$
 \frac1h\sum_{\rm selected}(1+|J_{\alpha Q}|)^3
       \le C(1+\log^3(2+M_\alpha/h)+\log^3 Z_\alpha).
$$
Pad to $h$ with zero lengths and use concavity of $(3+\log u)^3$ for $u\ge1$. The mean exponential is at most $1+(1+M_\alpha)Z_\alpha/h$.

Given the large sample, the joint retention for each $(i,y)$ has probability bounded below. Multiply the cubed transfer inequality by this indicator and $1/h_i$. Take the conditional expectation on the left. On the right first apply the simultaneous bound for each start, then use bounded multiplicity and expected pilot size $O(N)$ from 705. Each $\log^3 Z_\alpha$ has bounded conditional expectation. Apply 720. For two starts require both to be retained together with the supports of the given $y$. Choose the smaller ratio once per column, then apply the same counting inequality. This works for a bounded collection with a common positive retention probability. The argument gives no unrestricted bound on the sum of the logarithmic terms. $\square$
