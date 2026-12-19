# 820　按距旧端的行数付费，允许在看过样本后补线断环

2026-12-19 · [English proof](#english) · [定长截短](652_trimming_both_ends_of_every_column_preserves_the_cutting_estimates.md#main) · [弱接触](653_weak_contacts_can_break_cycles_and_narrow_dominoes_can_be_removed.md#erosion) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#price) · [未查名单](715_a_uniform_fresh_list_on_coherent_transversals.md#scan) · [保留](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#keep) · [候选](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [双端](802_pricing_a_rectangle_from_both_extremes_near_one_end.md#second) · [已知墙](806_two_ways_to_read_a_chord_and_a_moving_wall_from_one_record.md#main) · [起步](812_opposite_scans_for_a_row_band_with_two_selected_witnesses.md#main) · [森林](819_the_three_dimensional_cutting_for_all_column_trees.md#main)

<a id="main"></a>

## 1　先选线再看接触图

用 819 的输出。给每条原长列 $D$ 任选一些内部真实折线作附加端线。按这些线把它切成连续子列，长度一的子列按单格处理，长子列才参加新的接触图。令 $\tau_D$ 为所加线到**较近的旧端**的行数的最大值，不加取零。补线和 $\tau_D$ 均可在看过大表后决定。仍写 $N=r^2+m(r/n)^3$。

**定理 1。** 只要有固定 $\theta>0$ 使
$$
                     \mathbb E\sum_D e^{\theta\tau_D}=O(N),       \tag{1}
$$
则对补线后全部树分支及扩大的中间部分仍有 819 式 (1)。特别地，若补线后几乎处处为森林，即有三维全体积的目标阶。结论也允许只为消去部分环而补线。隐常数可依赖 (1) 中的常数及 $\theta$。

约定一份原列在补线后有至多 $2\tau_D+1$ 个子列。以下可将每个旧记录的可求和指数价复制 $O(1+\tau_D)$ 次并加上 $O(1+\tau_D)$，仍有可求和指数矩。取小指数后用 (1) 和柯西不等式即可。多项式次数的复制同理。

<a id="prices"></a>

## 2　为补线补上 710 的价格

从原端 $q$ 朝列内走 $j$ 步得新端 $q'$，$j\le\tau_D$。先证有原起步的非负量 $Z_q$，$\mathbb E\sum_q e^{cZ_q}=O(N)$，使以下两项同时至多 $C(1+j+Z_q)$。

* 在 $\widehat q'$ 上的纯标记数。
* 在 671 的负号名单 $J_Q(q')$ 中且未被 $J_Q(q)$ 或 $\widehat q$ 支付的纯标记数。

用 812 从旧端起步，沿同一排读任意长度的普通前缀。该篇第 1、2 节对单一起步成立，给出原记录余项。按 715，前 $j$ 步主扫描问过的失败数至多 $C(1+j+Z_q)$，因可恢复成功数至多 $j$。对第 $j$ 道折线**单独取一张表**，沿该普通真交段向两端走，715 引理 1 的两个终点可分别指定。所有未问过的纯标记至多 $C\log(2+j)+Z_q$，这里在尾参数加 $3\log(2+j)$ 再对 $j$ 求和。故得第一项。对第二项，完整截面在 $q'$ 全负。若在 $q$ 也全负，存在全正横线的条件没有改变。若取等则碰 $\widehat q$。其余在 $q$ 全正，故在截线前 $j$ 步内有实际的从正到负穿入，已被主扫描问过。

对全部实际非真面，从旧记录只删纯标记。保住旧记录和该排后按秩读 $q'$。名单 $\widehat q'$ 及要求完整截面的 $J_Q^*(q')$ 由旧格和真面给定，给定小表时可对每个 $j$ 分别检验。用 710 第 2 节的实际名单超额估计，在尾参数加 $C\log(2+j)$ 后求和，各起步余项仍有可求和指数矩。旧格的 $p u_Q$ 没有改变。故 710、805 的端价及纯标记名单全部可用，按旧记录价加 $O(1+\tau_D)$ 收取。

<a id="core"></a>

## 3　不重算新中间凸体的逐面费用

在每条旧列内，把各子列的四角图沿蓝线合并到旧列图。只为估计费用，把所得闭层加到旧的中间部分。这样剩余的恰是各长子列的余层。子列的上下界、闭层避边及相配直接继承 629，单格列顶到真高度。在同一格的投影上，加入的上端层恰将上图改为各子列的新四角图，下端对称。也可按 621、626 把新增两端点加入凸包。以下只需旧凸体与所加闭层的并。

对单列任意子区间，其 $Y$ 都在旧列的 $Y$ 中。旧列原边费可用 806 或 815。每只子列和每次蓝并的图权用第 2 节两个端价及旧列原边费，取出的闭层用两旧图和原边费。每个旧列只用 $O(1+\tau_D)$ 次，故单格列的真图权有可求和指数矩，所加各常面数凸父体的非真面闭接触权加一后的立方和有期望 $O(N)$。按 635 第 4 节切割。每个新极大行两端仍正对单格，因此 630 第 4 节对全部新极大行成立，原行可被切开多次。具体地，两红端用单格，蓝边仍在普通真交段上有界重，行内短截段仍靠互不交的无标记凸四边形计数。

对 811 所需的 632 交段估计，从旧余域减去所加闭层即可。每对每遇一只新增凸父体至多多断一段，费用由上述闭接触权平方控制。即使有零厚拼接片也可保留相应退化闭凸体用于此计数。相邻子列所在格的旧中间凸体下沿已不高于任意两真角的弦，新增上端高度不改变 811 第 3 节的侧点论证。故无需另证新中间凸体的面数矩。

<a id="reads"></a>

## 4　只删纯标记时仍能检验所有移动矩形

给大表一次实际使用，所需常数份新列和新端只保住**所属旧列**和对应旧记录。概率有统一正下界。小表中每份旧列仍是至多九列之并，见 781。补线后的两端可从该并的两端按秩试出。不要求小表重复选择这些附加线。

以下说明为何自选的长距离不损坏指数尾。

* 800、802、806 第 2 节和 815 式 (2) 的每次小表枚举，另试所需的旧端方向和新秩。若所有所读新秩至多 $b$，枚举量至多乘 $(2+b)^{C_0}$。在 802 及 806 的宽度读法中，先按指定第一行找含它的旧列之并，至多常数种，再试新端的秩。无须按经过的每一列试补线。799 的空间格数不变，801 的不横穿及首次阈值检验仍用原长列的墙。矩形里的实际高度范围可以缩短，保留旧外侧已足以让实际候选在场。
* 以 $2^t\le 1+b<2^{t+1}$ 再分档。对每个原起步、原参数档和 $t$，如有超过阈值的实际使用，先指定一份再要求保留。把阈值另加 $C_1(1+t)$，$C_1$ 足够大。由原来的指数尾及上述多项式倍数可对 $t$ 求和。归还时这笔费用由所读两端的 $O(1+\tau_D)$ 给出。具体在 802 用两个极值列，在 806 的宽度读法用出发端和读到的停止列，在秩读法及 815 用起步或本列。801 仅作存在性检验的远墙无需读其新秩，故不向远墙分摊任何费用。这些已定价记录在 803、808、809、815 中原有的同档有界重不变。
* 806 第 3 节在轴上作成对检验时，测试费用超过 $z$，先除去任一端来自 $\tau_D>z$ 的对。由 (1) 及该批区间的有界重，期望损失 $O(e^{-c z}N)$。余下只枚举秩至多 $\lceil z\rceil$ 的旧端偏移。期望表长至多 $C(2+z)^{C_0}N$。在 806 的长短间隔证明中取 $k=\lceil e^{z/64}\rceil$，多项式倍数仍留下指数尾。此论证在每个需要的档单独使用。

<a id="scan"></a>

## 5　同时删真面时重新建立起步

在 812 需要从新端开始主扫描。用旧端朝新端的那条截线，走到第 $j$ 次换面再以新端所需的方向起步。它仍是同一排内的截线，真实方向所需的整段都在该排。只为此项，在 782 旧记录的保留要求上再保留走到新端的全部真支撑，含端点定义对。共至多 $j+O(1)$ 张。给定大表，两份起步同时保留的概率至少为 $c_0e^{-C_2(j_1+j_2)}$。原保留要求是固定见证同时留下，增加的真支撑与之相容。保住后沿线只看小表真段，先前的普通支撑次序不变，因为小表真段是原真段的子集，实际所需的全部支撑仍在。试两种起步方向。给定候选后仍按 812 给定原 $S$，各未保真位的条件恢复率仍为 $1/3$。不再对保留事件条件化。

具体计余项超过 $z$ 的实际使用。按 (1) 先扔掉 $\max(\tau_{D_1},\tau_{D_2})>\delta z$ 的使用，期望 $O(e^{-c\delta z}N)$，因为新起步有界重。对其他使用，取 782 表参数 $\lceil\gamma z\rceil$，每份旧起步试 $\lceil\delta z\rceil$ 步以内的所有新起步及方向。成功但旧起步遗漏者按 782 支付。实际成功时一笔余项超过 $z/2$ 就按单候选条件尾支付。与 812 第 2 节相同取所有共同成功读法的最小和，则剩余坏项的期望至多
$$
 C N(2+z)^{C_3} e^{2C_2\delta z}
        \big(e^{-c_3\gamma z}+e^{C_4\gamma z-c_4z}\big).
$$
多项式倍数含一条旧列上新起步的重数。先取 $\gamma$ 小，再取 $\delta$ 更小，上式有指数尾。扔掉的使用在这里只指计尾，全部实际使用均保留在切割中。于是 812、813 对新列成立。

至此 819 所用的端价、移动检验、行权、起步、交段及中间切割已逐项恢复，组合证明原样适用，得定理。$\square$

<a id="weak"></a>

## 6　固定长度断环

**推论 2。** 固定 $k\ge0$，在 653 的 $H_k$ 中，只要求剩余接触图为森林，无须该篇的路径交错条件。

确实每条原列两端各把前 $k$ 行切成单格，不够则取并集。长度不足二的剩余也按单格处理。按 653 式 (3)，新图恰为 $H_k$。此时 $\tau_D\le k$，由原列数界得 (1)。同样允许逐端自选截短量。特别地，只要每个圈都有一段长度至多 $2k$ 的接触或一列长度至多 $2k+1$，便满足条件。推论只用一次同时截短，不允许无价地反复截短。

<a id="english"></a>

## English proof

In the output of 819 add any selected subset of internal true folds of each original column $D$ as new terminals. Split it there, treating one-row subcolumns as singletons. Let $\tau_D$ be the largest distance in rows of an added fold to its nearer old end, zero for no addition. Both the selection and radii may depend on the full sample.

**Theorem.** If for some fixed $\theta>0$
$$
                         \mathbb E\sum_D e^{\theta\tau_D}=O(N),
$$
then the bound of 819 still holds for all entire tree components after splitting, together with the enlarged middle region. In particular an almost sure forest suffices for a full three-dimensional cutting. An old column gives at most $2\tau_D+1$ subcolumns. By Cauchy–Schwarz, an old price with a summable exponential moment can be copied polynomially many times in $1+\tau_D$ and increased by $O(1+\tau_D)$, reducing the exponent.

### Endpoint prices

Start at the nearer old end $q$ and walk $j\le\tau_D$ steps to a new end $q'$. With an excess $Z_q$ of summable exponential moment, both the number of pure marks on $\widehat q'$ and that in $J_Q(q')$ of 671 outside the accounts of $J_Q(q)$ and $\widehat q$ are $O(1+j+Z_q)$.

Use the single-start version of Sections 1 and 2 of 812 at the old end. The first $j$ steps query at most $C(1+j+Z_q)$ failures by 715 since there are at most $j$ recoverable successes. Use just one list at the last fold in Lemma 1 of 715, extending in both directions to the ends of the ordinary true intersection interval. Add $3\log(2+j)$ to the tail parameter to sum over $j$. This covers the unqueried marks on the entire fold. For the second claim a complete section wholly negative at $q'$ that is wholly negative at $q$ already belongs to $J_Q(q)$ whenever it has the required positive crossbar. Equality gives an actual contact at the old fold. Otherwise it is positive throughout $q$ and has an actual downward entry during the first $j$ steps.

To price actual nontrue labels, thin only pure marks. Retain the old record and its run, then read by rank. The extended intersection and the complete-section list $J_Q^*(q')$ are determined by the retained cell and true sheets. Use the excess estimate of Section 2 of 710 separately for each rank, adding $C\log(2+j)$ to the tail parameter and summing. The cell edge term $p u_Q$ is unchanged. This supplies the lists and prices of 710 and 805 with the asserted allowance.

### Enlarging the middle region

Inside each old column join the subcolumn graphs back to the old graph along blue boundaries. Add these closed layers to the original middle region. The remaining layers are precisely those of the long subcolumns. Avoidance, height bounds and continuation follow from 629 by restriction. Singletons reach true height. One may equivalently add the new endpoints to the hull as in 621 and 626. Only the union with the additional layers is needed here.

For any subinterval of the old column its closed layer up to the true roof is contained in the original one. Use the old edge price from 806 or 815 throughout. All intermediate graphs use two endpoint prices by 710, and each join costs the two old graphs and the edge charge. Each old column uses $O(1+\tau_D)$ steps. Thus singleton true graphs have summable exponential moments, and the expected sum of cubes of one plus the closed nontrue contact weights of the added bounded-facet parents is $O(N)$. Cut by Section 4 of 635. The maximal-row argument of Section 4 of 630 still applies, even if an old row splits many times. Use singleton contacts at red ends, bounded overlap on ordinary true blue segments, and the disjoint mark-free convex quadrilaterals for interior short traces.

For the pair bound needed by 811, subtract the added closed parents from the old remaining domain of 632. Each hit of a parent adds at most one component per pair, paid by the square of the closed contact weight. Keep degenerate closed pieces for this count if necessary. The opposite old core already has its lower graph below the chord between any two true upper corners. Enlarging upward preserves the side-point argument in Section 3 of 811, and likewise at the other end. This avoids any new estimate of the facet counts of the enlarged cores.

### Moving rectangles under pure-mark thinning

For any use retain the boundedly many old columns and records underlying the required new ones. This has uniformly positive probability. Each retained old column is still a union of at most nine smaller columns by 781. Try offsets from both ends of that union, without reproducing the adaptive selection.

For 800, 802, Section 2 of 806 and (2) of 815, trying the directions and offsets up to $b$ multiplies the candidate count by at most $(2+b)^{C_0}$. In 802 and the width reading of 806 find the old union containing the designated first unit, with boundedly many choices, then try its new end. There is no guessing of offsets along the intervening walk. The cells in 799 are unchanged. Noncrossing and the first-threshold test of 801 still use the old column walls, restricting to the needed heights. Retaining the old far column suffices for the actual far side to be an eligible candidate.

Bin again by $2^t\le1+b<2^{t+1}$. For each old start and pair of bins preselect a violating use before thinning. Increase the threshold by $C_1(1+t)$ to sum the polynomial candidate factor against the exponential tail. Pay the increase by $O(1+\tau_D)$ on the ends actually read. These are the two extremes in 802, the start and the stop in the width reading of 806, and the starting record or the specified column in the rank readings and 815. The unresolved far wall of 801 uses no offset. The per-bin multiplicities in 803, 808, 809 and 815 remain bounded on the new records.

For the paired test on an axis in Section 3 of 806 at level $z$, pairs involving an endpoint from $\tau_D>z$ have expected number $O(e^{-cz}N)$ by bounded depth and the hypothesis. For the rest enumerate offsets up to $\lceil z\rceil$, giving expected table size at most $C(2+z)^{C_0}N$. The long and short interval argument of 806 with $k=\lceil e^{z/64}\rceil$ still gives an exponential tail in each required bin.

### Starts when true sheets are also thinned

For 812 take the old transversal toward the new end, move it forward along its run by $j$ changes and start at that position in the desired direction. The same line serves the required run. In addition to the old retention requirements of 782 keep the at most $j+O(1)$ true supports through the new end, including its defining pair. For two starts, conditional on the original data simultaneous success has probability at least $c_0 e^{-C_2(j_1+j_2)}$. The old requirements retain fixed witnesses and are compatible with keeping those extra supports. On success reading the smaller true segments along the same line recovers that prefix since they are a subset of the original true segments and the required supports remain. Try both directions. For each fixed candidate condition on the original $S$ as in 812. Recoverable bits still have conditional success probability $1/3$. This tail calculation does not condition on retention success.

For an excess above $z$, first bound the number of uses with $\max(\tau_{D_1},\tau_{D_2})>\delta z$ by $O(e^{-c\delta z}N)$ in expectation by bounded use of the new records. For the rest use table parameter $\lceil\gamma z\rceil$ in 782, trying all positions within $\lceil\delta z\rceil$ steps from each old record. Charge omitted successful old starts by 782 and an included excess above $z/2$ by its individual conditional tail. As in Section 2 of 812 minimize the sum over simultaneous successes. The remaining expected number of violations is at most
$$
 C N(2+z)^{C_3}e^{2C_2\delta z}
     \big(e^{-c_3\gamma z}+e^{C_4\gamma z-c_4z}\big).
$$
The polynomial includes repetitions on the same old column. Choose $\gamma$ small and then $\delta$ sufficiently small. This proves the required exponential tail over all actual uses. Thus 812 and 813 apply. The prices, moving tests, row bound, scans, pair charges and middle cutting of 819 have all been restored, proving the theorem. $\square$

**Corollary.** For fixed $k\ge0$ it suffices for $H_k$ of 653 to be a forest, without the additional condition on crossing path intervals. Make the first and last $k$ rows of each original column singletons, taking their union when they overlap. A residual singleton is also discarded. By (3) of 653 the remaining graph is exactly $H_k$. The hypothesis holds since $\tau_D\le k$ and the expected number of original columns is $O(N)$. In particular it suffices that every cycle have a contact of length at most $2k$ or a column of length at most $2k+1$. Individual end choices are also possible. The argument charges all added lines relative to the original ends.
