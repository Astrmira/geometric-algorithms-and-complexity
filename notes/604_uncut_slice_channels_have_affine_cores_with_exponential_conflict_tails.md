# 604　未被别墙截停的凸通道有指数尾的仿射内核

2026-12-18 · [English proof](#english) · [起点恢复](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#main) · [端点的次序](591_ordered_endpoint_lists_under_random_edge_cuts.md#main) · [实穿通道](268_cuttings_from_the_channels_met_by_input_edges.md#first)

<a id="main"></a>

## 1　保留两端整列和参考段

取 267 的一般位置线段表，框内 $n$ 条线段各有一个标签，另有固定的测试段 $e$，自身不作障碍。各标签独立以概率 $p>0$ 加入 $R$，另将每个原端点独立以概率 $p$ 标记，与 $R$ 独立。由 $R$ 作真段排列，从其所有自由端点及所有标记点向上、下切至首个真障碍或外框。标记点所属的段可未被选作真段。只取与 $e$ 的相对内部有开接触的通道，集合记为 $\mathcal D$。

在每个 $D\in\mathcal D$ 上，列出下列横标，去重排序。

1. 通道的左右端；
2. $e\cap D$ 的左右端。

每一列取原通道在此处的完整闭截面，退成点也保留。令 $K_D$ 为这至多四列的凸包，$w_D$ 为遇到 $K_D$ 的所有未选真段数，含边界接触。即使左右两列都退化，也照此定义。$K_D\subseteq\overline D$，且包含 $e\cap D$。

**定理 1。** 存在绝对常数 $c>0$ 使
$$
           \boxed{\displaystyle
                   \mathbb E\sum_{D\in\mathcal D} e^{cp w_D}
                       =O(1+np).}                                \tag{1}
$$
常数不依赖沿上下界的换线次数。以各列相邻上端相连、下端相连所得到的全部仿射条带都在 $K_D$ 内。还可以在看过数据后选取 $K_D$ 里的任意子集，冲突数按并计。

<a id="prices"></a>

## 2　分三笔计费

**列。** 对每一列记 $h$ 为相遇的未选段数。所有列的 $e^{cph}$ 期望和为 $O(1+np)$。横标与列上一个点的高度可从如下表中读出。

* $e$ 端点，或 $e$ 与一条入样段的交点；
* 一个已触发竖切的真端点。若要从这里确定 $e\cap D$ 的端，也可以用同横标处 $e$ 的高度。

第一类用参考段高度，第二类用端点的高度即可控制该次切缝上的整列。每个事件最多供常数只通道使用。条件于表项所需的一个标签或标记，竖线上其余段仍独立入样。向两侧到第一次成功，失败数各有尺度 $1/p$ 的几何尾。条件中涉及的标签单独加一，单侧极限的约定不改变估计。表项数的期望为 $O(1+np)$。余下列是通道缩到一点的端，未选段不能通过这种真真交点。通道数至多一加 $e$ 遇到的横穿和切缝数，期望同阶。

**完整跨越。** 令 $g_D$ 为在开横区间内连接上下真界的未选段数，要求两个端点为原段内部的横穿。对 $e$ 进入 $D$ 的起点，使用上表的一个事件，在该点沿 $e$ 向内指定通道。对起点两侧分别使用 603。为看清标记不干扰这一用法，先抹去所有额外标记竖线。$D$ 是较大原通道 $D_0$ 的一段竖条，两真界在开条内不变。$D$ 中的每一条完整跨越仍是 $D_0$ 中的完整跨越。用起点在 $D_0$ 内的对应侧，必要时以微小射线从同一顶点进入其内部。若起点只因额外切缝而出现，抹去后就在 $D_0$ 开部。条件于表项所指定的标签状态，除去该单条段的费用，可以用 603 的两侧估计。横跨起点列的另按该列支付。因此
$$
                   \mathbb E\sum_D e^{cp g_D}=O(1+np) .        \tag{2}
$$

**自由端点。** 记 $b_D$ 为开通道内的原端点数。给定 $R$，在每个抹去额外切缝的 $D_0$ 中，按横标排列真实内端。每个位置独立以概率 $p$ 切断整条竖截面，余下各开带内的端点数就是未标记串的长度。所有表的总长至多 $2n$。按串中位置计费，如 [591](591_ordered_endpoint_lists_under_random_edge_cuts.md#main)，
$$
                  \mathbb E\sum_D b_D e^{cp b_D}=O(n).
$$
这里可对所有非空串求和，无须它碰到 $e$。利用 $e^z-1\le z e^z$ 和所选通道数的估计，得到 $\mathbb E\sum_D e^{cp b_D}=O(1+np)$。

<a id="cap"></a>

## 3　同侧返回的段

考虑尚未由上述三笔支付的一条未选段。它若碰到 $K_D$，则接触在开横区间内。若仅从外侧擦到一条真界，接触地点必须是真界折点、共线段或未选段的端点，均与一般位置矛盾。因此它在 $D$ 内有开弦，两端都在同一条真界上。

若两端在上界，弦支撑在自身横区间之外始终不低于上界，且在框内的其他横标处严格较高。这里用上界凹及两次真横穿。各指定列均避开该弦，故全部在支撑直线严格下方，凸包不可能遇到原段。下界的情形翻转高度。故
$$
                  w_D\le b_D+g_D+\sum_{\text{所列竖截面}} h .
$$
固定项数的指数可按最大一项或凸性估计，缩小 $c$ 即得 (1)。$\square$

<a id="space"></a>

## 4　三维读法

给三维一般位置的 $n$ 张三角形，$p=r/n$。独立抽取 $R$，另给每条真实原边独立概率 $p$ 作标记。固定 $e$，在 $P_e$ 中删去自身标签。一个截段的每个端点来自一条其他原边，这些边在本表中不重复，故有上面的独立标记。于是
$$
       p\,\mathbb E\sum_e\sum_{D\in\mathcal D_e}
                              e^{cp w_{e,D}}=O(r^2).             \tag{3}
$$
若只使用自身标签在 $R$ 或自身原边已标记的 $e$，可以去掉外乘的 $p$，仍为 $O(r^2)$。本表与这两个事件独立。

这里只按真实截段端点或其标记在相应高度层作竖切。在另一张竖墙后来到达 $D$ 中部的地方要求保留完整高度，会扩大 $K_D$。

**同标签标记。** 允许另以概率 $p$ 独立抽标签 $U$，入选时标记它的所有原边，也可叠加独立边标记。每个位置的边际概率仍为 $O(p)$。给定 $R$ 后在一张表的任意连续 $k$ 个位置中至少有 $k/2$ 个不同的标签，整串不切的概率至多 $(1-p)^{k/2}$。故自由端点估计仍成立，只须减小常数 $c$。给定一个额外标记事件时，$R$ 在其余标签上仍独立，列和完整跨越的论证不变。由此也可只对 $R$ 外标签抽 $U$。

<a id="english"></a>

## English proof

In a generic planar table of $n$ segments, sample each with probability $p$ for the real arrangement $R$. Independently mark each free endpoint with probability $p$. Send verticals from all sampled endpoints and all marks as far as the first real obstruction or the frame. Use an additional fixed segment $e$ as a test only. Keep the open channels $D$ met in an open interval of $e$. In each take the full closed sections at the two ends of the channel and the two ends of $e\cap D$, using one-sided limits and retaining singletons. Write $K_D$ for the convex hull of these at most four sections and $w_D$ for the number of absent segments meeting $K_D$, including boundary contacts. Then $e\cap D\subseteq K_D\subseteq\overline D$ and
$$
                 \mathbb E\sum_D\exp(cp w_D)=O(1+np)
$$
for an absolute $c>0$. This controls the union of any pieces chosen inside this hull.

For the listed columns, the sum of exponential moments with the same scaling is $O(1+np)$. Collapse points of the channel meet no absent segment by genericity. Otherwise the column contains an endpoint of $e$, a crossing of $e$ with a sampled segment, or a free endpoint triggering a vertical cut. Use the corresponding height as a seed. After conditioning on the one label or mark specifying this event, the searches for the first success on either side have geometric tails for the other labels. Add one for the conditioned label. The events have expected total count $O(1+np)$ and each serves only constantly many sections. The expected number of retained channels is of this order by counting cuts and crossings along $e$.

For the number $g_D$ of absent chords between opposite real boundaries with both crossings strictly inside the horizontal interval, use the event specifying the start of $e\cap D$. Erase all extra marked verticals. The old channel $D_0$ containing $D$ has exactly the same real boundaries on the open strip occupied by $D$. Each full crossing remains a full crossing there. Use [603](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#english) on each side of the seed that exists in $D_0$, using a germ into the appropriate sector at a boundary seed. The local sector is specified by the triggering segment and the side of approach, or the seed becomes interior upon erasing an extra mark. The segment of a conditioned label can be charged separately. Chords passing through the seed column are paid there. Summing over seed events gives $\mathbb E\sum_D e^{cp g_D}=O(1+np)$.

For $b_D$ free endpoints in the open channel, condition on $R$ and order the endpoints in each $D_0$ by abscissa. Each marked position cuts that whole vertical section, so the remaining lengths are runs of unmarked positions. All tables together have at most $2n$ positions. Charging to positions as in [591](591_ordered_endpoint_lists_under_random_edge_cuts.md#english) gives $\mathbb E\sum_D b_D e^{cp b_D}=O(n)$, even over all nonempty runs. Apply $e^z-1\le z e^z$ and the bound on the number of retained channels.

Any unpaid segment meeting the hull must have a chord returning to the same boundary. A contact from the exterior only would require tangency at a kink, coincidence or a free endpoint on a true boundary, excluded by genericity. For a chord returning to the ceiling, its line is strictly above the ceiling outside the closed interval of its two transverse crossings, by concavity. No listed section meets the chord, so all listed sections are strictly below its line. The hull misses it. The floor case is symmetric. Thus $w_D$ is bounded by the sum of the at most four column counts, $b_D$ and $g_D$. Reduce $c$ and use convexity to conclude.

In a vertical plane through a fixed original edge $e$ in space, omit its label. Mark original edges independently. Each other edge supplies at most one point of the table. For $n$ triangles, $p=r/n$, summing over $e$ and multiplying by $p$ therefore gives $O(r^2)$. The same bound holds without this multiplier if only edges with sampled label or with their own mark participate, since these events are independent of the table for $e$.

One may instead select whole additional labels with probability $p$, marking all their edges, or superpose such marks with independent edge marks. Marginals remain $O(p)$. Conditional on $R$, every $k$ consecutive positions in a table of free endpoints use at least $k/2$ different labels. The probability of no cut is at most $(1-p)^{k/2}$, sufficient after decreasing $c$. Conditioning on one trigger still leaves the other real labels independent. This also permits drawing additional labels just outside $R$. A later vertical wall meeting the interior of a strip may demand a full column outside the hull. The bound above does not include such an extension.
