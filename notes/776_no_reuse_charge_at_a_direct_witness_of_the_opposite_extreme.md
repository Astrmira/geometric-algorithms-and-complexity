# 776　反端有一条直接红侧就不再付复用费

2026-12-19 · [English proof](#english) · [截线](775_probe_prices_without_conditioning_on_the_random_reserves.md#main) · [端线](774_new_terminals_with_the_same_closed_layers_and_retention_bound.md#main) · [直接侧证据](771_the_first_filled_direct_wall_survives_joint_thinning.md#main) · [内线](769_an_interior_trace_to_a_post_beyond_the_target_join.md#main) · [扩宽](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#main) · [原界](745_the_opposite_blue_side_is_free_on_paths_with_a_common_fold.md#main) · [两树](719_an_arbitrary_path_bound_charging_only_reused_extremal_columns.md#main)

<a id="main"></a>

## 1　结论的范围

使用 774 的长列，取列邻接成路径、且整条路径有一道共同严格内部真折线的分支。只在这些整路径上做，不额外截短。允许行段两端任意变动。直接逐列作 711、719 的两棵中位树，相同端点的相邻列也可以各作一项。对上树节点 $X$，从 $t=\min_X b_i$ 向 $s=\max_X a_i$ 读，下树翻转。用 $V_X$ 表示全高四角图，$H_X$ 用 745 第 1 节的同向接触名单权。

若 $X$ 中有任一列达到 $s$，且该列所属排至少有一条红侧为直接墙，就把 $X$ 放入 $\mathcal D$。这包括所有以带格或子带作反端见证的情况。其余放入 $\mathcal X$，即达到 $s$ 的每一列都在一排两侧均为 $x=$ 常数的梯形中。令 $j(X)$ 为任选的反端见证，$C_{j(X)}$ 为 775 第 5 节给它的价格。

**定理 1。** 有非负量 $E_X$ 和绝对常数 $c>0$ 满足
$$
 \boxed{\begin{aligned}
     \mathbb E\sum_X e^{cE_X} &=O(N),\qquad \omega(s)\le E_X,\\
     \omega(V_X)&\le E_X+
               {\bf1}_{X\in\mathcal X}\min\{H_X,C_{j(X)}\}.
 \end{aligned}}                                                    \tag{1}
$$
因而中间部分及这些路径的余层可切为开内部不交、避开 $L$、各遇原输入至多 $1/p$ 张的四面体，期望个数为
$$
              O\left(N+\mathbb E\sum_{X\in\mathcal X}
                              \min\{H_X^3,C_{j(X)}^3\}\right).
                                                                    \tag{2}
$$
这里 $N=r^2+mp^3$。特别地，若此类路径上的每排至少有一道直接红侧，便达到目标阶。这个条件在按 774 作完新选择后判断。没有假设路径在增加选择前后相同。

<a id="open"></a>

## 2　两条截线之间没有更早的生效记录

先固定一个节点。按 745 第 2 节，在两条外墙上各从对岸一排取得端线 $t$，使用 775 的截线作 741 的扩宽。相邻列若与 $t$ 齐平，用该列端线。早于 $t$ 停下或已在整路径外，用对岸单格。641 第 3 节的同排证明及 774 的整边配对给出整段。两条截线读过 $s$ 后均有一小片。它们的初始横线是扩宽的 $t^*$。

在以下讨论中，把换面处的生效记录归给前一片。扩宽后的 $t^*$ 和 $s^*$ 之间，各完整仿射片都是实际片，开部没有其他真接触。内部接线处也只接触相邻两面，$s^*$ 处包括下一张。事实上原矩形用 629 的闭层、直通及无三面点。外加条只到对岸格内部的截线，其开部真屋面由 620、621 给出，沿原外墙仍是同一对普通支撑。两条侧线和起边不在检测范围。

**严格在 $t^*$ 与 $s^*$ 之间没有任何生效记录。** 若有，按 772 式 (1)，紧靠真上高下方有填满的直接墙。

* 在梯形格的开投影内，填满直接墙不可能切入开格。
* 在子带的开投影内，若有这样一道直接墙，必须是原先撤掉的内墙。该处的生效高度已使它恢复。
* 在格的接缝上，普通位置排除直接带的站及本边高度。紧邻真上高的实际直接墙必为这条红侧本身。确实若有横交，在正厚的邻近高度可沿墙进入一岸的开格；在横侧与直接墙横交时，相同的论证在两岸使用。若进入带内而原墙被合并，带格的红侧都是直接墙，两个直接墙投影相遇已列为站。因此只可能在实际直接红侧上。每条这样的接缝至少有一岸属于本节点的长列。该列的开红侧没有生效记录，由 774 第 3 节即得矛盾。

同一理由适用于 $s^*$ 上的记录，除了最后的矛盾。此时在节点某只格的一道红侧，存在从 $t^*$ 的相对内点穿过该格开部到此点的直段。取其真下界为 $F$，该点的竖列开间隙内至多有常数个原边例外，见 627 第 3 节。格的侧面在这个普通点正厚。若有多份，取 765 所规定的第一份即可。因此，只要 $s^*$ 上有生效记录，就能用 775 的首点项，步数为零。

<a id="sources"></a>

## 3　直接见证的三种情形

取 $X\in\mathcal D$，选一只达到 $s$ 且有直接红侧的列。$s$ 是这只长列的端线，两端均为普通换面，避开原分点。直接侧上还满足 771 的条件。具体地，若落在本边实际高度，原边接触长列闭层，与 774 矛盾。两张定义真面在此均为相对内部，否则也有原边接触。其余站的意外投影重合由一般位置排除。

**旧选择。** 梯形格由 771 定理 1 在直接红侧得到零代价名字，即使选择最初来自横侧。在子带，来自原带选择的端线仍接触实际产生它的直接侧，772 第 1 节给同一结论。原零厚终端不会出现在长列上。由 773，零代价保持。$s$ 上的点在扩宽后严格位于两截线之间，故已由第 2 节支付。

**新截点。** 若在 $s$ 上就已处理。否则按 774 第 1 节，选择来自直接红侧上一只小格的开边。位置 $w$ 必在 $s$ 的另一面，若在 $s,t$ 之间，那只小格会自成单格列。从本列内 $t$ 的相对内点连到 $w$。线段在本格开投影中穿过 $s$ 开部，其后只用一片。旧底高取格下界，终列例外有常数个。若 $w$ 仍在两条侧射线之间，用 769 第 1 节和 775。直接带的开下界在 $w$ 处不高于格下界。确实这整列的正厚侧由同一填满带支撑，故在首次额外接触前，新的上高仍在允许范围。

**新墙的收缩端。** 若由恢复墙的角在前两次变化内选出 $s$，从 $t$ 内点走到该收缩端，$s$ 以后至多两片。若端点严格在两条射线之间，也可把终点移入同一零厚边的邻近开部。用 775 第 3 节的闭端版本。

<a id="exit"></a>

## 4　若见证在扩宽的侧射线之外

上一节后两种的直接侧在 $t$ 和 $s$ 处都严格位于外射线之间。若抵达所用末点以前必须穿出，先沿该直接侧本身确定首次出界位置 $q$。其竖列全在本边发出的竖切内。沿用 739 的截线图时，只要本边标签在场，此切口在旧表以及所有放回后都在。切口与某个旧上片的内部换面不会恰好同横标，截线微移时同时避开这些有限等式。即使本边属于 $A$，相应开格也不能越过这一竖切。

这里用一个单侧极限。取 $t$ 上一列内点趋向直接侧与 $t$ 的交点，分别连向上述末点。各段在出界前都可在本格开投影中取到，$s$ 以后仍至多两片。若出界点极限在 $q$，在 769 第 4 节证明中对这些线分别使用 $F<U'\le H$，然后在出界处取极限。若在 $q$ 以前拼图已用尽或已有信号，仍由末尾或首信号读到放回者。否则有
$$
                      F(q)\le U'(q)\le H(q).
$$
$U'(q)$ 在相应侧图上。该处旧竖切排除正在读取的开段及内部换面。若恰为扫描终止点，公共前缀的最后一片不作完整片，故完整片未盖到此处。两条射线若先相交，可事前共同截停，按 765 的规定办理。末点恰在侧线上时，使用相同的竖切或取零厚端极限，预定微移可避开无关端点。这个极限论证避免把沿直接墙本身的原边高度当作开格内部的无障碍高度。

综上，$\mathcal D$ 中的同向交集由 775 的固定步数项支付。此处用的是**扩宽后的**两弦，无须证明原同向符号延伸到两条新截线上。

<a id="trees"></a>

## 5　总计

按 712、745 的并列数分档。每档节点数期望 $O(2^{-j}N)$，扩宽起点区间在同一轴上有界重。证明只用相同终线的中位递归、极大行的局部入射和向外只扩一片，对 774 的格仍成立。整图的原边 $x_X$ 用 712 的一次嵌套检验。所需两岸记录由 774 第 4 节提供。用 741 式 (1)、775 的 (1)、(2)，每档中所有节点的反端蓝线权和 $\mathcal D$ 中的终图权都有期望 $O(N)$ 的指数和。减半指数后与节点数作柯西估计，按 $2^{-j/2}$ 求和。

对 $\mathcal X$ 再在原图内按 745 第 3 节去掉原边、蓝边接触和负起步。负起步由本节点取走的中位列端价支付，每列每向只取走一次。余下是 $H_X$，另可用 775 第 5 节的反端价。由此得 (1)。

最后说明为何可以只用 774 的保留结论。整路径的根公共带，两侧在每行都正对单格，可与非根新增行一起用 718 第 2 至 4 节的外露行证明。确实所有这种行段都是完整极大行，按 711 第 3 节恰好加入一次。根用整个公共带一次，以下两树分别只加各自方向的新行。故 718 式 (2) 所需的两侧记录只用 774 的对岸单格，真行平方和直接用 630，公共段的端点数用 632。一次分界的两张半图仍由 775 第 5 节的外露端价支付。这样先取到根和各批新行图，期望费用 $O(N)$。

在共同内部折线两侧使用同一根图，按 719 第 3 节接入新增行、降面和红拆。各止项就是单列，最后直接落到 630 的终态。止列的原边项按 712 在同一条蓝端的两头用 774 的端线及闭层空表检验。各止列在端线轴上按实际交段及入射有界重。每张终图仅用常数次。由 (1) 得 (2)。$\square$

没有共同折线的整路径、其他邻接形状和高维仍不在本定理内。即使有共同折线，也还没有给 $\mathcal X$ 的同向项一个无条件的总界。

<a id="english"></a>

## English proof

### 1. Scope

Use the long columns of 774. Consider components whose column adjacency is a path with a strict interior fold common to the whole path. Work on these entire paths without initial trimming. Endpoints can vary arbitrarily. Use the two median trees of 711 and 719 on individual columns, keeping adjacent equal columns as separate items if desired. In an upper tree node $X$ read from $t=\min_X b_i$ toward $s=\max_X a_i$. Reflect the lower tree. Write $V_X$ for the full height four-corner graph and $H_X$ for the same-sign contact weight of 745 Section 1.

Put $X$ in $\mathcal D$ if any column attaining $s$ belongs to a run with at least one direct red side. This includes all cases with a band or subband witness. In the remaining class $\mathcal X$ every attaining column is in a trapezoid run whose two red sides are at constant $x$. Write $j(X)$ for any attaining witness and $C_{j(X)}$ for its price of 775 Section 5.

**Theorem 1.** There are nonnegative $E_X$ and an absolute $c>0$ with
$$
 \begin{aligned}
     \mathbb E\sum_X e^{cE_X} &=O(N),\qquad \omega(s)\le E_X,\\
     \omega(V_X)&\le E_X+
               {\bf1}_{X\in\mathcal X}\min\{H_X,C_{j(X)}\}.
 \end{aligned}                                                    \tag{1}
$$
Thus the middle and the remainder layers of these paths can be cut into interior-disjoint tetrahedra with interiors avoiding $L$ and meeting at most $1/p$ inputs each, of expected total size
$$
              O\left(N+\mathbb E\sum_{X\in\mathcal X}
                              \min\{H_X^3,C_{j(X)}^3\}\right).
                                                                    \tag{2}
$$
Here $N=r^2+mp^3$. In particular the target order holds if every run on these paths has a direct red side. Test this condition after the new choices of 774. The paths may have changed.

### 2. No earlier active record between the probes

Fix one node. As in 745 Section 2, obtain $t$ on an opposite run at each outer wall, and extend by 741 with the transversals of 775. For a neighbor tied at $t$ use that terminal. For an earlier stop or an actual path end use the opposite singleton. The single-run argument of 641 Section 3 and whole-edge pairing of 774 give the entire range. Both readings continue a short way past $s$. Their starting segment is the extended $t^*$.

Assign active records at switches to the preceding panel. Between $t^*$ and $s^*$ each complete panel is actual, with no other true contact in its interior. The joins have only their two consecutive supports, including the next one at $s^*$. This follows inside the old rectangle from the closed layers of 629, continuation and absence of true triples. Each extension stops at an interior probe of the opposite cell, whose true roof satisfies 620 and 621. Across the old outer wall the same ordinary pair continues. The lateral rays and starting edge are excluded from the test.

**There is no active record strictly between $t^*$ and $s^*$.** Otherwise 772 (1) gives a filled direct wall just below the true top.

* In an open trapezoid projection no such wall can enter the open cell.
* In an open subband projection it would have to be a discarded internal wall. This active height would have restored it.
* At a seam, ordinariness excludes stations and the edge's own height. A direct wall immediately inside the upper boundary must be the red side itself. A transverse intersection would let the wall enter an adjacent open cell at nearby positive thickness. At a constant-$x$ side this argument works on both banks. If entering a band with the wall merged away, its red side would itself be direct and the two projected edges would give a station. Thus only a direct red side remains. Each seam has at least one bank belonging to a long column in the node. Its open red side has no active record by 774 Section 3.

At $s^*$ the same reasoning applies except for the last contradiction. A segment from a relative interior point of $t^*$ to the post can go through the opening of an incident node cell. Its lower boundary gives $F$. At this ordinary point the side has positive thickness, with only bounded edge exceptions in its open height by 627 Section 3. Use the first eligible post as prescribed by 765. Thus any active record at $s^*$ suffices for the first-post term of 775 at zero steps.

### 3. Three possible direct witnesses

For $X\in\mathcal D$ choose a column attaining $s$ with a direct red side. Both endpoints of its terminal $s$ are ordinary switches avoiding old marks. The direct side satisfies 771. Indeed equality at the edge height would meet an original edge in a closed long layer, contradicting 774. The two defining faces have this point in their relative interiors for the same reason. General position excludes accidental projection coincidences with other stations.

**Old choice.** A trapezoid supplies a zero cost name on a direct side by 771 Theorem 1, also if the choice came from a constant-$x$ side. In a subband, any retained old choice touches the original producing direct side, so 772 Section 1 applies. A long column never reaches an original zero end. Zero cost persists by 773. This point on $s$ is strictly between the extended probes and Section 2 applies.

**New post.** Unless it is at $s$ itself, the choice by 774 Section 1 comes from an open elementary edge of a direct red side. Its position $w$ is beyond $s$, since between $s$ and $t$ the panel would have been isolated as a singleton. Connect an interior point of $t$ in this column to $w$. The trace through the open projection crosses the open part of $s$ and uses just one subsequent panel. Use the cell floor and bounded final column exceptions. If $w$ stays between the rays, apply 769 Section 1 and 775. The open lower limit of the direct belt at $w$ is no higher than the cell floor. The entire positive thickness side column is supported by that filled belt. Thus the new height remains in the allowed interval before extra contact.

**Tip of a new wall.** If a restored corner selected $s$ within two changes, go from inside $t$ to that collapsed end with at most two panels beyond $s$. When strictly between the rays one may also move the endpoint slightly into the same open zero edge. Use the closed end version in 775 Section 3.

### 4. A witness outside the extension

In the last two cases the direct side is strictly between the rays at both $t$ and $s$. If it must exit before the chosen endpoint, locate its first exit $q$ along that side. The entire column there lies in the vertical cut issued by this edge. As long as its label is present, the cut is present in the old chart of 739 and under all restorations. Choose the probe shifts to avoid unintended coincidences of this cut with an interior switch. A corresponding open cell cannot pass this cut even for a permanent edge.

Use a one-sided limit. Let interior points on $t$ approach its intersection with the direct side and join them to the chosen endpoint. Each segment stays in the open cell projection until exit, with at most two panels after $s$. For exits converging to $q$ apply $F<U'\le H$ in the proof of 769 Section 4 on the approaching segments and take limits. An earlier exhaustion or signal is covered by the suffix or first signal read. Otherwise
$$
                      F(q)\le U'(q)\le H(q).
$$
This value is on the corresponding lateral chart. The old vertical cut excludes an open segment or an internal switch there. If the scan ends there, the last common label is never a complete panel, so the complete panels did not reach it. If the rays meet first, stop both there as in 765. At an endpoint on a ray use the same cut or the zero end limit. Predetermined shifts avoid unrelated endpoints. This limit avoids treating the height of the actual edge on a direct wall as an unobstructed interior height.

Thus on $\mathcal D$ the fixed step terms of 775 pay the common positive intersection on the **extended** chords. Persistence of the old signs all the way to those probes is unnecessary.

### 5. Summation

Stratify by tie count as in 712 and 745. Stratum $j$ has expected size $O(2^{-j}N)$ and bounded depth of the extended start intervals on each axis. This uses only the median recursion at equal terminals, local row incidences and extension by one panel, all valid in 774. Apply the single nested test of 712 to the full graph edge cost $x_X$ with the records retained by 774 Section 4. By 741 (1) and 775 (1), (2), the opposite blue weights of all nodes and the terminal graph weights on $\mathcal D$ have expected exponential sums $O(N)$ per stratum. Halve the exponent and combine with the node count by Cauchy–Schwarz. Sum the factors $2^{-j/2}$.

For $\mathcal X$ also remove the edges, blue contacts and negative starts inside the original graph as in 745 Section 3. Negative starts use the removed median column price, once per direction. The remainder is $H_X$, also bounded using the opposite price of 775 Section 5. This proves (1).

To see that the retention of 774 suffices, the entire root common band on a whole path faces singletons on both sides at every row. Treat it together with nonroot new rows by the exposed row proof of 718 Sections 2 to 4. These are complete maximal rows, each added once by 711 Section 3. Take the entire common band once at the root and let each tree add only the new rows in its own direction. Thus the two records for 718 (2) need only opposite singletons from 774. The true row square sum comes from 630 and the segment endpoints from 632. The two pivot half graphs use the exposed prices of 775 Section 5. The root and all new row graphs therefore cost $O(N)$ in expectation.

Use the same root graph on both sides of the common interior fold. Attach each new batch, lower the graph and split as in 719 Section 3. Each stopping item is a single column ending directly at the terminal state of 630. Test its edges by 712 with the two endpoints of one blue edge from 774 and the empty closed layer test. These stopping intervals have bounded depth by actual segment and incidence. Each terminal graph occurs only constantly many times. Apply (1) to obtain (2). $\square$

Whole paths without a common fold, other adjacency types and higher dimensions are outside this theorem. Even for common-fold paths the total same-sign weight on $\mathcal X$ still needs an unconditional estimate.
