# 614　跨过一张竖直侧面上的所有中间分点

2026-12-18 · [English proof](#english) · [相邻列](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main) · [沿路线恢复](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode) · [延伸到整张切片](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode)

<a id="main"></a>

## 1　只用凸格自己的两条端列

用 612 的分布与 $w,g$。逐只空间凸格 $C$，在它自身的每一张竖直侧面 $F$ 上，取水平投影两端的完整闭截面作凸包 $P_F$。一端或两端可以收缩。即使对面有很多邻格，$P_F$ 也只用本格这两列。

**定理 1。** 有绝对 $c>0$ 使
$$
         \boxed{\displaystyle
        \mathbb E\sum_{C,F}\exp(c(pw(P_F)+g(P_F)))=O(r^2).}      \tag{1}
$$
这里一张很长的侧面在本格只付一次。若同时保留 612 的中间分点，该篇的分片估计也仍成立。两者有不同用途。

<a id="end"></a>

## 2　端列和横墙

先在每张实际墙上看 612 的分片。直接墙在原边 $e$ 处允许两种读法。

* 站在本面没有延向的一侧，或者自身面未入 $R$，用忽略 $e$ 的完整间隙；
* 站在该真面延向的一侧，若 $e$ 在间隙内，则按 $e$ 分开高度。

每个分片的开横区间内，各空间侧面所取的高度要么是原墙格的整段，要么以 $e$ 为一界。真实横穿 $e$ 的位置已分段。其他真实面相互交换上下支撑只会改变同侧沿，不改变在场的空间格。另一竖墙的停靠已在实际所用的高度格内记列，忽略 $e$ 的整格也已记同一位置。故每个 $F$ 的端列是相应某只分片端列的子段，按常数重数计。特别地，端列的指数和已有 (1) 的界。这里不沿同一横标把记号传给隔着完整真面的无关高度。

在辅助平面上，同一事件每侧发出常数条初始横带，开横区间中没有另一竖墙。$F$ 在起始列每侧至多使用一个保留横带格。若两侧连成一面，按两段看。遇 $P_F$ 而不遇两端列的截痕，若是穿过 $F$ 的完整直弦，则其支撑在两端有相反的严格符号，故也遇按起始列分成的仿射片之一。若有实际自由端在面内，已在 612 的第一次查找中登记。横带出发及搜索费用有 612 式 (3)–(5) 的指数矩，标记截痕没有内端。强制的起始事件另计常数。横墙的结论成立。

<a id="extend"></a>

## 3　从一个已到达的间隙继续走

考虑 $P_e$ 上的直接侧面。沿该面看第 2 节的两种读法。在 $P_e$ 的**整张**真段排列上，按所用读法删去或加入自身 $e$，仅从真自由端点作竖切。面 $F$ 的相对内部是一条连续真间隙的一段。具体地，在 $F$ 的开投影内，上下沿由真实面或框支撑。除刻意略去的 $e$，没有真截段或其端点可落在 $F$ 的相对内部，否则相应真面也进入 $C^\circ$。另一原边在一个上沿或下沿点发竖切若会改变所用间隙，则该点只能是本面的端。确实，凸侧面在开投影内两界连续，若一条真截段在支撑界时终止，须有等高的另一段接替。这样的偶合在开段上由一般位置排除。自身的两端已是直接墙的端点。故横过若干人造站，仍可在这一整条真间隙中追踪 $F$。

在 $F$ 选用的某个 612 分片中找出发资料。正长固定站的相邻格都有站起点。横带实际接入的列有转弯路线。若分片两端均为收缩点而在内部没有接入，所保留格必须含本边，已有沿边起点。因此可以用一条 612 路线抵达本面上的一个横标 $x_0$，允许从一侧紧邻到达。一条路线只用常数次，它的入列、两侧和邻接的空间格都只有常数个选择。以下对每一条可能路线在每一侧使用估计，选择本身不需要独立。

按 612 第 2–4 节固定这条路线的前史，暂不查看其余标签的抽样。到 $x_0$ 时始终先用略去 $e$ 的入列间隙。如果所看空间格要用 $e$ 的一侧，再与该固定半列求交。若交为空便停，若为正长，用指定侧的极限取得整张切片上的起始真间隙。这里 $x_0$、$e$ 及最后取哪一侧可在条件于这份前史后列出。可用足够小的横向移动处理横标恰在原站的情形。对有限多份样本同时取移动量，保存全部相邻关系及需计的严格横穿。

**继续追踪引理。** 从此处向指定方向跟踪整张切片的间隙直到上、下界首次相遇或遇真端点竖切。数其间未查未选截段连接相反两界的完整开弦，要求两端均严格在所走开段内。以 $J$ 表示名单。给定前史，
$$
          \mathbb E\binom{|J|}{k}\le (2(1-q)/q)^k,
                 \qquad q=p/2.                                \tag{2}
$$

证明仍是两支撑恢复。把原名单的一批标签加成真面。若前面的路线先失败，按 610 读出两个候选。若在 $e$ 的半列处失败，读 $x_0$ 的上下支撑。若成功，新的起始间隙在旧的里面。所加的每一截段在最后所走旧间隙内只给一条完整弦，没有自由端。它在间隙外的端点所发竖线不能穿过旧的真界。于是按 603，第一次封口在旧端之前，至少一条相遇支撑是新加的。整张切片在远处可以有任意多的自由端点。恢复只用到第一次封口。逐个删回即得 (2)。对 $g$ 则固定 $A,S$ 和所需定义标签的真面身份，用 $q=1/2$。

<a id="free"></a>

## 4　另一个方向的条件化控制自由端

在同一路线的 612 前史之后，现在先给出全部 $B$。未查且未入 $B$ 的标签各自仍以概率 $p/(2-p)$ 作纯边标记。起始间隙和第 3 节的整条延伸都只用给定的真面及这条路线的资料。沿指定方向列出延伸中所有未查标签的内端，按横标走到第一个纯边标记为止。

在实际 $F$ 的开部没有已标记的其他原边点。一条其他原边在这里与 $P_e$ 横截，若在 $F$ 相对内部，就会有一小段进入 $C^\circ$，与 611 矛盾。故 $F$ 在此方向的内部自由端至多为首次命中以前的一串。每个标签至多出现两次，串长乘 $p$ 有统一指数矩。此前已查的原标签由 612 的 $D_0,D_2$ 与定义标签支付。$g$ 无须用这一项。

最后，避开端列及内部自由端而遇 $P_F$ 的截痕必是贯穿相反两界的弦。实际在 $x_0$ 处出现的部分由路线入列支付，余下由两侧 (2) 支付。纯擦碰若在面内真折点，需要额外巧合，若在端列则已计。按每条路线的有界重数、612 的出发概率和及其式 (3)–(5)，再用凸性合并各项，得到 (1)。$\square$

这里的延伸只用于读出费用。它可以经过别格和辅助墙，不要求全段留在同一空间格。

<a id="english"></a>

## English proof

Use the distribution and counts $w,g$ of [612](612_exponential_wall_costs_for_the_entire_unsampled_population.md#main). For each vertical facet $F$ of each actual space cell $C$, take the hull $P_F$ of the two complete closed end sections of that facet. Either or both may be points. We claim
$$
            \mathbb E\sum_{C,F}e^{c(pw(P_F)+g(P_F))}=O(r^2).
$$
These ends belong to the convex cell itself, irrespective of the number of intervening marks on the opposite side.

On a direct wall $P_e$, read the full gap ignoring $e$ if the cell is on the side away from the incident triangle, or if that triangle is absent. On the incident side of a real triangle split the interval along $e$ when it is inside. These are the only possibilities on each elementary panel of 612. All edge crossings with real faces are already divided, as are transverse arrivals on the whole carrier gap ignoring $e$. A same-side change of support does not change the incident space cells. Thus the end sections of $F$ are covered by panel ends, of bounded multiplicity. For a transverse facet there is at most one retained strip cell on either side of the launch. A complete trace missing both end columns and crossing their hull separates them, so it also meets one of the panels split at launch. Interior free endpoints were counted in the first search in 612, with the stated exponential moment. Marked labels give no interior endpoints, up to the fixed launch incidences. This proves the transverse case.

For a direct facet read the entire true arrangement in $P_e$, including or suppressing $e$ according to the side above, with vertical cuts only from real free endpoints. The relative interior of $F$ is part of one continuous gap. Its boundaries are given by real faces or the frame. No other real trace or endpoint can lie in its interior, as that would put a real face in $C^\circ$. If a trace supporting its boundary ended at an interior horizontal coordinate and changed that gap, continuity of both boundaries of the convex facet would require an accidental tie with a replacement at the endpoint. The ends of $e$ itself bound the direct wall.

Use one elementary panel in this facet. It has a source in 612 at a positive station, a turn at an arrival column or, if retained with two collapsed ends and no interior arrival, a seed next to $e$. Thus a route reaches some position $x_0$ on this facet, allowing a one-sided germ. Each route can be used a bounded number of times since only a bounded number of incident sides, pieces and space cells are possible at its entry. Apply the estimates to all candidate routes and both directions.

Condition on the inspection history of the individual route as in 612. At $x_0$ first enter the interval ignoring $e$ and, if required, restrict to the prescribed side of its height. Stop on empty overlap. Otherwise use the corresponding true gap in the whole carrier. One may displace the column infinitesimally to the indicated side at a station, preserving all strict witnesses simultaneously for the finitely many samples. The necessary positions and choices are available from the inspection history.

Follow the true gap in either specified direction to closure or to a true endpoint cut. For the uninspected omitted chords crossing between opposite boundaries strictly within this run, let $J$ denote their list. Then, conditionally on the history,
$$
             \mathbb E\binom{|J|}{k}\le(2(1-q)/q)^k,
                          \qquad q=p/2.
$$
Indeed restore any subset. Read the first two candidates from [610](610_first_failure_decodes_a_gap_after_any_fixed_sequence_of_turns.md#decode) if the route fails earlier, or the supports at $x_0$ if the final restriction fails. On success the new initial interval is contained in the old one. Each restored segment gives a complete chord inside the old run. Its endpoints outside the gap cannot send vertical cuts through the old true boundaries. By [603](603_exponential_tails_for_all_floor_to_ceiling_chords_from_one_seed.md#decode) the first closure is before the old end and at least one support there is new. Repeated deletion proves the bound even with arbitrary free endpoints elsewhere. For $g$, condition on $A,S$ and the defining statuses, using $q=1/2$.

To count free endpoints use a separate conditioning. After the individual inspection history reveal all of $B$. The remaining uninspected nonreal labels are independently edge-marked with probability $p/(2-p)$. The extended run is now determined. Order the uninspected free endpoints in its interior and stop at the first marked label. No such mark lies in the relative interior of $F$, since a transverse original edge would enter $C^\circ$. Hence endpoints inside the facet are bounded by this initial run of failures, each label occurring at most twice. The count times $p$ has a uniform exponential moment. Already inspected labels are paid by the search charges in 612.

A trace missing the ends with no interior free endpoint but meeting $P_F$ must cross opposite boundaries. Charge those present at $x_0$ to the route entry and the others to the two extended lists. Accidental tangencies at interior folds are excluded. The bounded multiplicities, launch sum and exponential estimates of 612 now give the claim by convexity. The extended runs only measure costs and need not stay in the same space cell.
