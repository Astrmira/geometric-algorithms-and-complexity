# 782　给横切和直接侧分两次留出余量

2026-12-19 · [English proof](#english) · [切开格](780_single_round_transverse_cuts_and_clipped_four_sided_strips.md#main) · [原位置](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#main) · [直接名单](771_the_first_filled_direct_wall_survives_joint_thinning.md#cases) · [恢复内墙](772_selective_direct_walls_inside_a_merged_band.md#main) · [免费减少](773_free_deletion_of_edge_marks_by_fractional_witness_counting.md#main) · [新选择](774_new_terminals_with_the_same_closed_layers_and_retention_bound.md#main) · [条件实验](775_probe_prices_without_conditioning_on_the_random_reserves.md#table)

<a id="main"></a>

## 1　第二张直接侧名单

先做 779–781。记横切余量全表为 $K$。对固定 $K$ 作下列名单 $\mathcal D(T,K)$。

* 用 771 第 3、4 节和 772 第 1 节的直接侧读法，把梯形换为 780 的切开格。起点补入 781 第 3 节所列的点，含原位置生效间隙两端。带格仍只在来源侧报告。
* 将所有切开格的正厚角列的上下端点分别与所用直接侧一起列入。对外缘，从小表外缘开子弦向两端读第一道填满直接墙，允许恰在交段用尽时或角处读到。

本篇只用以下名字。给出原边 $e$、空间点 $(w,z_0)$ 和上下方向，$w$ 在本边投影开段，避开全输入可能的 611 固定站。角列及外缘的名字也可用本边真实高度。要求所用一侧紧贴 $z_0$ 的竖段在填满带中。相同名字合并。在 $T$ 中遇真实固定站时留给横切表处理。所用 $e$ 身份总在证据下端。

将 773 式 (1) 的名单换为 $\mathcal D$。另要求一份证据附带至多 $a$ 个源的集合 $D$，在整个 $P\le V\le U$ 上，对每份 $0\le K'\le K$ 且 $K'_D=K_D$ 的余量表，都要在 $\mathcal D(V,K')$ 中读到名字。取所得费用 $\ell_v(T,K)$。给定 $K$ 时，下端可以任择合格的 $D$。

**引理 1。** $a$ 取充分大的绝对常数，以下名字的 $\ell_v$ 均为零。

1. 781 中切开格任一排的端线在直接红侧的普通位置。带格在产生选择的一侧用同一结论。
2. 正厚角列在所用直接侧的相应端高。
3. 切开格任一外缘在直接侧开部、正厚而非固定站的端高，所用方向为该真实屋面的方向。

只对符合上述名字约定者断言。对固定 $K$，773 的三条单调性成立。若同时减少 $K$，保留所用 $D$ 和下端，费用不增。只删纯标记且固定 $K$，费用不降。还有
$$
          \mathbb E\#\{v:\ell_v\le j\}\le C e^{Cj} N .              \tag{1}
$$

**证明。** 对角列用 780 第 4 节，保留本边和端高支撑。对一条外缘，先保住 780 第 5 节的一条开子弦。沿实际交段到所需端点，紧贴内侧高度在原开格内，故中间没有填满直接墙。减少以后留下的直接墙覆盖仍是原覆盖。允许忽略中途的平行切口。若在终点实际遇本边的支撑，按单侧入射读到那里即可。保留所用交线的实际支撑。

对端线，分点或原位置检验用 781 第 3 节，外缘用上一段，从未配对红边借来的端线仍按 771 第 4 节最多跨一次直接墙。非条格及被切条格的开投影都未合并过内墙。以子弦为起点时不要求它的位置固定，只要求每次减少后都有一条。在带格不能跨过许多已合并的直接墙，故仍限于来源侧。各步保持的标号及余量数由 780、781 有界，结论对证据区间内所有减表成立。

固定 $K$ 时可把下端 $P$ 的资格理解为存在某个合格 $D$。773 第 2 节对同一 $P$ 只分一份质量，缩小状态区间时原 $D$ 仍可用。也可直接用普通费用作下界，因为加强要求只会提高费用。$\mathcal D(T,K)$ 在所需小表分布下期望长 $O(N)$，用 779–781。以 773 式 (2) 对普通费用计数并平均 $K$ 得 (1)。固定 $K$ 的两种状态比较照 773 第 3 节。减小 $K$ 而保住 $D$ 时，证据要求的范围缩小。$\square$

减小 $K$ 又没有保留 $D$ 时，不要求费用不降。后面保留整只子带或整条长列的纯标记实验始终固定全部余量。

<a id="direct"></a>

## 2　内墙和角位置

另给每个直接名字一份独立几何余量 $J_v$，与横切余量和状态独立，公比充分小。按 772 式 (1) 把门槛换为 $\ell_v+n_v(z)$，用 $J_v$ 检验。这里 $n_v$ 是该篇闭竖列秩，扣掉中心高度。在 781 的带格内恢复被点到的内墙，再按 774 的三条规则选线。切开格用 781 已有的全部选择，再加直接记录。原位置检验只在横侧上引出 781 的新选择，带格的两侧均为直接墙。记最后的分割为 $\mathcal Q_3$。

**定理 2。** 781 定理 1 全部保持。另有
$$
              \mathbb E\sum_{v,\text{生效实际高度}}e^{\gamma J_v}
                        =O(N).                                     \tag{2}
$$
在任何长列的开红侧上，相应真实高度没有生效的直接记录。恢复墙的角不引出新横切。

**证明。** 每名有 $O(1+J_v)$ 个生效实际高度，故 (1) 给 (2)。被点到的未启用内墙不含本边，故即使允许角位置的名字或中心在本边上的名字，实际恢复时所用的内墙开高度仍在两站之间、避开本边。只要保住生效高度、紧邻间隙、端支撑及一份下端，就能用 772 第 2 节读回两个收缩点。该表中只要求给出生效记录和收缩对。对两侧新墙的子带用 772 第 3 节的有序查找，老带费用由 781 提供。只删纯标记时固定 $K,J$，引理 1 及 780 第 3 节保证带内不能新增恢复墙。因此 772 第 4 节的原边按记录计数和 774 第 4 节的整子带保持均成立。

旧选择按来源侧计入，真实高度间隔不动。新选择在给定生效记录后读至多两次换面，直接平面上的原边例外仍用 627 第 3 节。若中心恰为本边真实高度，只在这个高度允许本边的一份定义例外。角按单侧读。774 的证明其余只用生效位置为固定投影、每名费用可求和、给定余量时下端保持、旧格的 781 估计，故同样给出 781 式 (1)及九列保持。切开格的两横侧排上没有新增的直接侧选择。一条长列的开红侧若有生效直接记录，换面已被选中或该片被孤立，矛盾。$\square$

<a id="two"></a>

## 3　怎样保留起步又给横切留出独立余量

在 779 令
$$
 K_o=K'_o+U_o,\qquad
 \Pr(K'_o\ge j)=\lambda_1^j,\qquad \Pr(U_o\ge j)=\lambda_2^j,
 \qquad 0<\lambda_2<\lambda_1 .
$$
所有量独立生成，$\lambda_1$ 充分小。条件于整份 $K$，分拆在各坐标独立，且
$$
            \Pr(K'_o=K_o\mid K)\ge1-\lambda_2/\lambda_1 .            \tag{3}
$$
将 $U_o$ 的各个可能值按 $0,\ldots,K_o$ 列出，概率正比于 $(\lambda_2/\lambda_1)^{U_o}$，即得。反过来给定 $K'$ 后，$U$ 仍为独立几何量。

现在按 775 取一份实际起步 $\alpha$，从对岸一排的端线 $t$ 出发，走向另一条普通换面。取截线时作以下加强。切开格若有直接红侧，指定其中任意一条。若两侧都是横侧，只要求 742 的一条。带格或子带仍指定产生选择的一侧。所有微移事前按红侧的原支撑和所用岸指定。在同时抽薄至 $T_*$ 后，有如下两种候选表。

* 用直接检验时给定 $T_*,K$，不看 $J$。
* 用原位置或侧线检验时给定 $T_*,K'$，不看 $U,J$。

对整数 $j\ge1$，两张表的期望长均至多 $C e^{Cj}N$。每份大表记录有一成功事件，常数份可同时以统一正概率成功。成功但长度或第二层余量超限的记录数期望至多 $C e^{-c j}N$。成功又未超限的记录以原来的截线、起点和方向入表。

**证明。** 对第一种候选，用 775 第 2 节。对第二种，在横切步骤只用 $K'$。每份早期选择、角、未配对来源或小子弦都可按 780、781 保留常数份 $K_o$ 的值，所用 $K'_o=K_o$ 由 (3) 给出同时成功的概率。第二层直接选择用引理 1 的下端，并要求其指定的 $D$ 满足同样条件。于是直接费用不增，即使其他源的 $K'$ 变小也如此。这里不按 $K'$ 重建原来的整条带。只从已保住的记录读出产生点及真支撑对，恢复墙端点用第 2 节的事前候选。两张表都枚举 $\ell_v\le j$ 且闭列秩至多 $j$ 的来源，代入 (1) 即得相应长度界，(2) 控制超限。$K'$ 自身满足 779 的尾界。

若指定的是切开格的直接侧，从分点、角或原位置开始，或从一条本格或对岸外缘的开子弦开始，按引理 1 读至指定侧即可。此处也列在实际交段尽头遇本边或站的情形。起步在该排的外缘上时，仍有一张常规片邻接，故两端在所用正侧上。若为第二层直接选择且要从另一直接侧读取，沿实际真交段穿过本格，不遇别的填满直接墙。带格不需要这种横穿。微移后的起点在真实开弦内，入射唯一。横侧读法仍按 742 的三种来源。沿所借外缘枚举前 $\lceil e^j\rceil$ 个小格，780 第 5 节给成功路径总长期望 $O(N)$。本格若须在两横侧之间走动，781 的常数端线数也给同一界。故未列完的成功记录期望 $O(e^{-j}N)$。这些论证只在实际记录上按保留要求计成功，**枚举候选本身不读成功事件**。$\square$

<a id="prices"></a>

## 4　使用方式

每个固定候选的前向截段和端点竖切仍按 739。实际使用时，假如某一项给定相应小表后有统一条件指数矩，那么 775 第 4 节逐字给出有界重起步对的可求和指数矩。第一种表给直接截点用 $J$，第二种给横切用 $U$，其门槛扣掉已知 $K'$，截到零。用 763 只改动正在检验的一层。两种检验分别取最大，再以凸性合并。不能把所有点混到一张表中后对已知的余量再次使用几何尾。

负起步、两侧名单差和短尾均可用第一种表。由 781、定理 2 及 775 第 5 节，单独反端价格、真实交段间隔价格和所借格的 $p u_Q$ 仍有逐起步指数和。对真实横切记录的条件读取还须另证几何停止性质。

<a id="english"></a>

## English proof

### A second list of direct positions

First perform 779–781 with transverse reserves $K$. At fixed $K$ use a list $\mathcal D(T,K)$ as follows.

* Use the direct-side readings of 771 Sections 3–4 and 772 Section 1 with the sliced cells of 780 and the starting points of 781 Section 3, including active primary gap endpoints. In bands report only on the generating side.
* Include the top and bottom of each positive corner fiber of a sliced cell with its incident direct side. From an open outer subchord read the first filled direct wall in each direction, including a hit at an actual interval end or a corner.

Use names consisting of edge $e$, spatial point $(w,z_0)$ and roof orientation. Require $w$ interior to the projected edge and away from all possible stations of 611 for the full input. Allow the edge height for corners and outer chords. Require the short fiber immediately inside the indicated height to be in the filled belt. Merge equal names. Actual stations will use the transverse list. Always include the edge in the lower certificate.

Use (1) of 773 with the new list. Require in addition a set $D$ of at most $a$ sources such that throughout $P\le V\le U$ and for all $0\le K'\le K$ with $K'_D=K_D$ the name is in $\mathcal D(V,K')$. Denote the resulting cost by $\ell_v(T,K)$.

**Lemma 1.** With $a$ a sufficiently large absolute constant, each of the following qualifying names has cost zero. These are ordinary positions of terminals of 781 on direct red sides of sliced cells or generating sides of bands, heights of positive corner fibers on incident direct sides, and positive nonstation endpoints of outer chords in open direct sides with their true roof direction. At fixed $K$ the three comparisons of 773 hold. With simultaneous reserve reduction and thinning, retaining $D$ and the lower certificate prevents an increase. Deleting pure marks at fixed $K$ cannot decrease cost. Also
$$
                   \mathbb E\#\{v:\ell_v\le j\}\le C e^{Cj}N.       \tag{1}
$$

**Proof.** For corners apply 780 Section 4 keeping the edge and height supports. For an outer chord use a surviving subchord of 780 Section 5. The original open cell on the inner side of the actual intersection contains no filled direct wall. Surviving walls retain their coverage. Ignore intermediate parallel cuts, allowing endpoint incidences from the chosen side. Keep the intersection supports.

For terminals starting from marks and primary tests use 781 Section 3, for outer chords the preceding argument, and for unmatched red edges the at most one extra direct-wall crossing of 771 Section 4. Neither type of sliced cell has merged away an interior wall. The subchord can vary with the thinning. In a band use only the generating side. These arguments require boundedly many retained labels and reserves throughout the certificate interval.

For fixed $K$, admissibility of a lower certificate allows any witnessing $D$. The mass splitting of 773 counts each lower certificate once, and shrinking its state interval preserves the same witness. For (1) one may simply use the ordinary cost as a lower bound. The expected length of the list on the smaller distributions is $O(N)$ by 779–781, so use (2) of 773 and average over $K$. The state comparisons at fixed $K$ follow as in 773. Reducing $K$ while keeping $D$ shrinks the required reserve range. $\square$

When $K$ decreases without keeping $D$, no monotonicity is needed. The pure-mark experiments retaining a whole subband or column always fix all reserves.

### Direct restoration and corners

Give each direct name a geometric reserve $J_v$ of sufficiently small ratio, independently of all other variables. In (1) of 772 use $\ell_v+n_v(z)$ with this reserve. Here $n_v$ is the closed rank omitting the center height. Restore internal walls in bands of 781 and make the three choices of 774, retaining all choices of 781 in sliced cells and adding direct selections. Additional primary choices occur only on transverse sides. Let the result be $\mathcal Q_3$.

**Theorem 2.** Theorem 1 of 781 still holds and
$$
                \mathbb E\sum_{v,\ {\rm active\ actual\ height}}
                         e^{\gamma J_v}=O(N).                       \tag{2}
$$
No direct test is active at the relevant height in an open red side of a long column. New tips induce no transverse cuts.

**Proof.** There are $O(1+J_v)$ active heights per name, giving (2) by (1). An inactive internal wall requiring restoration misses its own edge and has its open height strictly between stations. Allowing corner names and centers at edge height does not change this. Keep the active height, adjacent gap, tip supports and a lower certificate. Section 2 of 772 reads both tips from a candidate list requiring just the active record and the pinches. For subbands between two new walls apply the ordered search of 772 Section 3 with the old band prices of 781. Fix both reserve tables during pure deletion. By Lemma 1 and 780 Section 3 no new restoration can occur inside a retained band. Thus the edge count of 772 Section 4 and the whole-subband retention of 774 Section 4 apply.

Use old choices on the generating side, with unchanged true intervals. New ones need at most two switches after an active record. Use the original edge exceptions of 627 Section 3 including the generating edge at its own height, and read corners from one side. The remaining proof of 774 uses fixed positions, summable active records, lower certificates at fixed reserves and the old prices now given by 781. It proves (1) of 781 and nine-column retention. No direct selections are added to a run with two transverse sides. An active position inside a long red side would have selected a switch or isolated a singleton. $\square$

### Keeping an independent reserve after reading the start

In 779 take
$$
 K_o=K'_o+U_o,\quad
 \Pr(K'_o\ge j)=\lambda_1^j,\quad
 \Pr(U_o\ge j)=\lambda_2^j,\quad 0<\lambda_2<\lambda_1
$$
with independent variables and $\lambda_1$ sufficiently small. Given $K$, the splits are independent across coordinates and
$$
                  \Pr(K'_o=K_o\mid K)\ge1-\lambda_2/\lambda_1.       \tag{3}
$$
The conditional masses of $U_o$ on $0,\ldots,K_o$ are proportional to $(\lambda_2/\lambda_1)^{U_o}$. Conversely $U$ stays independent geometric given $K'$.

Use a start of 775, from a terminal $t$ in the opposite run towards another ordinary fold. In a sliced cell with a direct red side one may specify any such side. With both transverse use one as in 742. In a band or subband use the generating side. Use offsets preset by side support and bank. After joint thinning to $T_*$ there are two prior lists. For direct tests condition on $T_*,K$ without $J$. For primary or probe tests condition on $T_*,K'$ without $U,J$.

For $j\ge1$ both expected lengths are at most $C e^{Cj}N$. Boundedly many specified original records succeed simultaneously with uniformly positive probability. The expected number successful but exceeding the length or second reserve allowance is at most $C e^{-cj}N$. Successful records within allowance give the original probe, start and direction.

**Proof.** Use 775 Section 2 for the first list. For the second use only $K'$ in the transverse construction. Early selections, corners, unmatched sources and subchords require keeping boundedly many reserve values by 780–781. Simultaneous equality on them has uniformly positive probability by (3). For a second-stage direct selection retain its lower certificate and the specified $D$ of Lemma 1. Thus its cost cannot increase even when other $K'$ coordinates decrease. We do not reconstruct the entire original band with $K'$. Read the generating point and true support pair from the retained record, using the prior tip candidates above. Both lists enumerate $\ell_v\le j$ and closed rank at most $j$, using (1) for length and (2) for overflow. The table $K'$ itself satisfies the tail hypothesis of 779.

For a specified direct side in a sliced cell, start at a mark, corner or primary position, or at a subchord in this cell or across the side. Read to the specified wall as in Lemma 1, also listing endpoint and station incidences. Even a terminal on the run boundary has an adjacent regular panel and both ends on the indicated positive sides. For a second-stage choice read from the other direct side along the actual intersection across the full-wall cell when needed. Bands require no such crossing. The offset starts in an open true chord with unique local incidence. For transverse sides use the three sources in 742. Enumerate the first $\lceil e^j\rceil$ small cells of an outer-chord traversal. Section 5 of 780 bounds expected successful total length by $O(N)$. If passage between two transverse sides of the cell itself is needed, 781 bounds terminals per such run. Unfinished successful readings therefore have expectation $O(e^{-j}N)$. Success is used only to count actual records. Enumeration does not inspect success. $\square$

### Use

For a fixed candidate use 739 on forward segments and endpoint cuts. A uniform exponential moment conditional on the indicated prior gives summable moments for bounded-overlap pairs by 775 Section 4. Use $J$ with the first prior and $U$ with the second, subtracting known $K'$ from thresholds and truncating at zero. Change only the tested reserve layer in 763. Take maxima separately and combine by convexity. A geometric tail cannot be used a second time on already revealed reserves.

Use the first prior for negative starts, differences and short tails. By 781, Theorem 2 and 775 Section 5 the individual opposite-end prices, extended intersection intervals and borrowed $p u_Q$ are still exponentially summable per start. The stopping property for actual transverse tests remains to be proved.
