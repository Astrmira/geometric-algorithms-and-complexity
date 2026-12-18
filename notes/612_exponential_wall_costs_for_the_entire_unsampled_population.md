# 612　平行补墙的全部仿射侧片对原输入有指数矩

2026-12-18 · [English proof](#english) · [一次转弯](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main) · [恢复失效位置](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode) · [自选列的反例](606_the_sharp_cost_of_one_adaptive_column_per_crossed_channel.md#main)

<a id="main"></a>

## 1　先定哪些高度需要同步

给一般位置的 $n$ 张三角形，$1\le r\le n$，$p=r/n$。各标签独立以概率 $p$ 入 $A$。在其余标签上独立以概率 $p$ 作边标记，得 $S$。每个标记标签另以概率 $1/2$ 入 $B$。记 $R=A\cup B$，$L=A\cup S$。

用 [611 的构造](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#direct)。在每个保留墙格 $D$ 上，列出两端的完整闭截面，包括收缩端。对直接墙格，再列出每次横带实际接入本格的整列。相同位置去重。取每两条相邻列的凸包 $P$，得表 $\mathcal P$。它们允许是三角形或线段。侧面若按相邻空间格分开记录，可以使用原来的整列或其子段。记
$$
        w(P)=\#\{i\notin R:T_i\cap P\ne\varnothing\},\qquad
        g(P)=\#\{i\in S\setminus B:T_i\cap P\ne\varnothing\}.
$$
按闭集相交，保留原边自身的可能贡献。假设没有额外的边界偶合。

**定理 1。** 存在绝对 $c>0$ 使
$$
 \boxed{\displaystyle
    \mathbb E\sum_{P\in\mathcal P}\exp\big(c(pw(P)+g(P))\big)
                                      = O(r^2).}                 \tag{1}
$$
各列及各片可各自按常数重数计。这给出所有固定阶矩，包含转到另一墙时原边已被新面挡住的情形。投影拐角数和的期望为 $O(r^2+mp^3)$。

这里的 $w$ 包括**没有作过边标记**的全部未选标签。估计没有把事后自选列当成从固定起点事先给定的列。下面只为单次出发查看少量边标记，并让另一批标签保留独立性。

<a id="launch"></a>

## 2　逐个固定出发事件

出发事件分两类。

* 原边分段的一个端站及一个方向。可以从站上的任一小区间出发。每个直接带靠近 $e$ 的起点也记到其中一端，即使站收缩仍记。
* 第 611 篇的一个起始事件及其横带方向。可在横带尽头转到直接带。

端站的实际位置来自一个原顶点、两条原边的投影交点或一条原边与一张输入面的实际交点。每个可能事件指定至多两个标签及它们在 $A,S$ 中的身份。单标签事件的概率为 $O(p)$，异标签的为 $O(p^2)$，重合的强制关联按单标签处理。总概率和为 $O(r^2)$。下面逐事件条件于这些身份。

先查看整个 $A$。记 $D_0$ 为在出发竖线上，从给定事件高度向上下各数到第一张其他 $A$ 面以前的原标签数，暂略去指定标签。原边投影交点采用本边的高度。需用的站列是这些区间的子列，加上指定标签即可。因此
$$
                           \mathbb E e^{c_0 pD_0}=O(1).         \tag{2}
$$
这是固定位置上沿有序表的两次几何尾，允许表在首次成功以前结束。若一个位置需同时处理两个原边高度，可分别计。

查看这份表上所有边标记，以及正标记是否入 $B$。给定 $A$，新增正标记数 $D_1$ 至多有 $\operatorname{Bin}(D_0,p)$ 的尾。故减小常数后，
$$
                 \mathbb E (1+D_1)\exp(c_1(pD_0+D_1))=O(1).     \tag{3}
$$
出发高度数为 $O(1+D_1)$。这些点由已查看的资料指定，站侧可直接取内侧极限。

<a id="scan"></a>

## 3　只查看走到第一张标记时需要的标签

以后始终知道 $A$，并记住已查过的身份。每次只需在一个给定次序中找到第一项正标记或走到一个已知界。跳过已知阴性项，遇到已知阳性项也停止。同一标签出现若干次只查一次。给定前史，查新的次数以参数 $p$ 的几何变量控制。各次再看已查正标记的 $B$ 状态。

**原边出发。** 从站沿 $e$ 向指定方向找下一个分段位置。先看已知 $A$ 的事件和原边终点。在此以前，所有可能的投影原边交点和原面横穿按实际位置排好。只要另一标签入 $S$，就须在那里分段。查到第一处即可。靠近 $e$ 的起点现在也可固定。

**横带出发。** 在辅助平面中先只用 $A$、起始列及指定标签的边标记。沿所定间隙走到封口或已知端点切缝。在此以前，凡另一个截段端点落在所走开带中，只要其标签被标记，就会竖切该开带。按横标找第一处。由此确定真正的旧横带及可能的远端 $f$。它若存在，从 $f$ 上相应位置向左右各查一次，确定接入的直接带。**不查看远端列上的全部标记。** 已知门及终带就够了，此时还不用知道新间隙能否走到门。

共至多三次这种搜索。给定第 2 节的资料，新查不同标签总数 $D_2$ 满足
$$
                         \mathbb E[e^{c_2pD_2}\mid\text{资料}]=O(1).
                                                                    \tag{4}
$$
新增正标记最多三个。每个仍未查的、非 $A$ 的标签在所用每条带内只有完整直弦或为空。否则真实内端在横带中会触发更早的竖切，在直接带中会给出投影原边交点。若一条截痕横过开段 $e$，也已按分段位置查过。所有可能在所用列上恰有自由端的强制关联，都由定义标签或搜索到的标签给出。不同带在门上用的是真实空间中同一条开竖段。

<a id="route"></a>

## 4　条件于这一次搜索，再走新间隙

未查标签的抽样仍为独立同分布，成为真面概率 $q=p/2$。已查的 $B$ 支撑可先作为固定障碍。在带内它们也都是完整直弦，因为它们已作边标记。可在每一带预先取它们划出的相应格作为新框。从起点走固定框，若已失败，加面也不会成功。若能通过，每道门取两个固定框截面与旧门的公共部分。这样对未查标签正好是 [610](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#main) 的模型。

对每个起点取一条只到本带的路线。横带起点另取至多一条转到直接带的路线。对每条实际成功的路线 $a$，令 $K_a$ 为末格两端及入列的凸包。取
$$
        d_a=1+D_0+D_2+C_*+
           \#\{\text{未查且未入真面的标签遇到 }K_a\}.
$$
$C_*$ 是可覆盖指定标签及有意边界关联的绝对常数。于是 $w(K_a)\le d_a$。第 610 篇的条件指数矩、(3)、(4) 和出发事件概率和给出
$$
                       \mathbb E\sum_a e^{c_3 p d_a}=O(r^2).     \tag{5}
$$
每次只条件于**这一条路线**的查看结果。别处为确定墙面而用过的身份，不加入本次前史。期望求和不要求路线独立。

另为 $g$ 直接条件于整个 $A,S$。分段、起点和门已定，各路线另固定自己的原边标签及到达的 $f$ 的真面身份。其余 $S$ 为完整截弦，略去的自身可另加常数。对每条路线用 610，概率为 $1/2$。由 (3) 得起点数及 $H$ 的期望均为 $O(r^2)$，故
$$
                       \mathbb E\sum_a e^{c_4 g(K_a)}=O(r^2).   \tag{6}
$$

<a id="adjacent"></a>

## 5　同一张墙被反复接入时怎样计费

在每个保留格 $D$ 上，给每个内部接合列选一条真的从该处进入的路线。给两端列各选任意一条到达本格的路线。对每个相邻列凸包 $P$，记所用路线为 $a,b$。有
$$
           w(P)\le d_a+d_b,\qquad g(P)\le g(K_a)+g(K_b)+O(1).
$$
第一式中，路线 $a$ 已查的标签已由它自身支付。其余的截痕在 $D$ 内是完整直弦。若遇选定列，则相应路线的核已遇它。若避开两列仍遇凸包，直线在两列有相反的严格符号。$K_a$ 横跨整个 $D$，因此它也遇到该截痕。强制接触按定义标签处理。第二式用同一证明。每条路线至多给自己的一个内部入列和两端作证，每列用于至多两个相邻片。由 (5)、(6) 和凸性即得 (1)。又 $\mathbb E m_R\le (3p/2)^3m$，由 611 得投影计数。$\square$

**范围。** 该结论控制相邻整列之间的仿射侧片。整张墙的弯曲上下沿、跨过投影内部的对角线，以及抹去墙片后的填充仍需分别计费。

<a id="english"></a>

## English proof

Use [611](611_parallel_transverse_walls_with_one_turn_on_direct_edge_walls.md#main) with $p=r/n$. Independently select $A$ with rate $p$, mark the remaining labels with rate $p$ to obtain $S$, then independently take half in probability of $S$ as $B$. The real set is $R=A\cup B$. Work in general position.

On each retained wall cell $D$ list its full closed end sections, including tips. On a direct cell list also the full section at each **actual** transverse arrival in it. Suppress repeats. Let $\mathcal P$ contain the hull of each consecutive pair of sections, allowing lower dimension. Use bounded multiplicities if necessary. For closed contacts let $w$ count all labels outside $R$, and $g$ count those in $S\setminus B$. Then for an absolute $c>0$
$$
                 \mathbb E\sum_{P\in\mathcal P}
                    \exp(c(pw(P)+g(P)))=O(r^2).
$$
In particular this prices unmarked triangles too. The expected sum of numbers of projected corners is $O(r^2+mp^3)$.

**Launch data.** Enumerate one fixed edge station with an outgoing direction, or one transverse launch event with a direction. Assign a seed right next to an edge also to one end of its piece, even at a tip. Each possible event is determined by one or two labels with specified memberships in $A,S$, using an original vertex, a projected crossing of two edges or an actual edge-face crossing. Count forced coincidences by one label. The probabilities are $O(p)$ and $O(p^2)$ respectively, summing to $O(r^2)$. Condition separately for each such event.

Inspect $A$. On the launch vertical let $D_0$ count the other original labels up and down from the prescribed height until the first other $A$ face, omitting the defining labels. Use the height of the current edge at a projected crossing. All the initial heights needed lie within these runs up to the defining labels. Thus $\mathbb E e^{c_0pD_0}=O(1)$ by the geometric tails at a fixed position. Reveal the marks on this list and the $B$ status of its positives. The number $D_1$ of additional marks has at most the binomial tail with parameters $D_0,p$ given $A$. Consequently
$$
                  \mathbb E (1+D_1)e^{c_1(pD_0+D_1)}=O(1).
$$
There are $O(1+D_1)$ launch heights. Use one-sided limits.

**Search only to the first mark.** In a prescribed order look for the first marked label or a known boundary. Skip known failures, stop also at known successes, and query each label only once. The number of fresh queries is dominated conditionally by a geometric variable of parameter $p$. Reveal also the $B$ status of new positives.

For a direct launch search along the edge up to the next event determined by $A$ or the original endpoint. The possible earlier events, projected edge crossings and actual face crossings, are sorted by position. The first positive determines the actual piece. The seed next to its edge may now be fixed.

For a transverse launch first use the $A$ traces, the launch column and the defining marks. Follow the initial gap up to closure or a known endpoint cut. Every other trace endpoint inside this strip would cut it if marked. Search by position for the first such mark. This fixes the old transverse strip and a possible far edge $f$. If present, search both ways along $f$ from that position for the ends of the direct piece. **Do not reveal the list on the remote column.** The old gate and the final strip suffice. There are at most three searches, so the total number $D_2$ of fresh labels satisfies
$$
              \mathbb E[e^{c_2pD_2}\mid\text{launch data}]=O(1),
$$
with at most three fresh positives. Every still uninspected non-$A$ label cuts the strips used in complete chords or is absent. A free endpoint inside would have induced an earlier cut or a projected edge crossing. A trace crossing the actual edge of a direct strip was also tested in the search. Forced endpoint incidents at the indicated columns are determined by the specified or queried labels. Both sides of a gate use the same real vertical segment.

**A single conditional route.** The fresh labels are still independent with probability $p/2$ of becoming real. Use already revealed $B$ chords as permanent obstacles. They too are complete in these strips since they were marked. One may first follow their cells as fixed frames and intersect the gate with both incident frame sections. Failure for the fixed frames precludes later success. This gives exactly the setting of [610](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#main).

Use a route ending in the initial strip from every seed, and at most one further route turning from a transverse strip to a direct one. For each successful route $a$ let $K_a$ be the hull of its final end sections and entry section. Let $d_a$ be $1+D_0+D_2+C_*$ plus the number of still uninspected omitted labels meeting $K_a$, with an absolute constant for defining labels and forced contacts. Then $w(K_a)\le d_a$. The preceding exponential bounds, 610 and summation over launch events yield
$$
                             \mathbb E\sum_a e^{c_3p d_a}=O(r^2).
$$
This conditions only on the search for the individual route. The searches elsewhere need not be independent. Separately condition on all of $A,S$ for $g$. The routes and gates are fixed, the status of the defining edge and that of the far $f$ can be conditioned on separately per route, and 610 applies with rate $1/2$ to the remaining complete $S$ chords, charging the ignored edge separately. The expected number of seeds and the expected $H$ of 611 are $O(r^2)$ by the launch estimate. Thus $\mathbb E\sum_a e^{c_4g(K_a)}=O(r^2)$.

**Repeated visits.** In each retained cell assign to every interior arrival section a route actually entering there. Assign to the two ends any route reaching this cell. For consecutive sections assigned to $a,b$ we have
$$
                 w(P)\le d_a+d_b,\qquad
                 g(P)\le g(K_a)+g(K_b)+O(1).
$$
Labels already inspected on route $a$ are paid by its price. Every other trace in the cell is complete. If it hits either listed section the corresponding hull pays. If it misses both and hits their hull, its supporting line gives opposite strict signs on the two sections. The hull $K_a$ spans the whole cell horizontally, so that line hits it too. Use the same argument for marked labels. Each route pays for at most one interior entry and the two ends, each used at most twice. Convexity proves the claim. The projection count follows from 611 and $\mathbb E m_R\le (3p/2)^3m$.

The estimate is for affine side panels. It does not count curved portions of the original wall boundaries, interior diagonals or a filling after wall removal.
