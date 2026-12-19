# 775　截线和截点共用一张表，先不看余量

2026-12-19 · [English proof](#english) · [新端线](774_new_terminals_with_the_same_closed_layers_and_retention_bound.md#main) · [计数](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [同时抽薄](771_the_first_filled_direct_wall_survives_joint_thinning.md#joint) · [两侧截线](742_reading_a_transversal_in_every_opposite_run_even_at_a_singleton.md#main) · [有界重](744_two_starting_records_price_all_common_switches_of_the_actual_input.md#main) · [端价](710_real_triangle_prices_at_two_ends_plus_one_edge_list.md#main)

<a id="main"></a>

## 1　选中端线可以用到余量，条件实验不能预看它

取 774 的分割，不作初次截短。像 742 那样，每只格、每一排、每条有普通交段开部的端线 $t$，按接头、方向作记录。只用在相应排有一侧可前进的方向。带格原零终端不计。每份记录 $\alpha$ 指定一条红侧，作预定微移，得到起点 $P_\alpha$ 及向内截线。微移只依赖固定输入、侧支撑和所取岸。对所有有限可能同时取得足够小，详见 727。

沿线作 739 的扫描。使用全部 $R$ 真截段、全部 $L$ 端点竖切。底面翻转。对两侧起步，取下列各项之和为 $Z_{\alpha\beta}$，每一项均可单独取最大值。

* 744 的 $A_{\alpha\beta}$，即共同换面上两实际开弦名单的对称差与负起步名单，权为 $p+{\bf1}_G$。
* 满足 765 的共同换面上的同向正起步交集权。用 772、773 的生效条件，按该篇的首点及底高检验。
* 769 的内线及提前走出版本上的同类权。也包括抵达旧零厚端的情形，见第 3 节。

后两项取固定步数 $k$ 和固定个数的末列例外。检测的名字限于选定方向。只在证明了所需门槛增长、底高及区间条件的地方使用。

**定理 1。** 可以指定上述截线，使任意一批真实起步对在每条真交线轴上起点闭区间重数至多 $d$ 时，有
$$
          \boxed{\displaystyle
            \mathbb E\sum_{(\alpha,\beta)}e^{c Z_{\alpha\beta}}
                            =O_{k,d}(N).}                         \tag{1}
$$
$c>0$ 可依赖固定参数。一份记录单独使用时，令 $B_\alpha$ 为扫描中所有普通换面处实际开弦的负起步名单最大权。还有
$$
       \mathbb E\sum_\alpha
          e^{c(B_\alpha+p u_{Q_\alpha}+\omega(\widehat t_\alpha))}
                               =O(N).                            \tag{2}
$$
不论如何在全部端线和余量上选取，710 式 (1) 因而仍成立。

<a id="table"></a>

## 2　列出所有小代价候选

按 770 第 3 节同时抽薄。旧分点产生的端线，按 742 取产生侧。梯形外缘从小外缘的子弦读。对岸特殊片在所用侧普通直通，用对岸子弦读。要读普通直接侧，沿用 771 的有界步数。若外缘远端不是普通位置，按 742 直接试保留小梯形的斜边支撑，因大梯形的两条斜边在每一小条均保留，仍可提供同一条向内微移的截线。若需读横侧，按 742 第 2 节的读法，从该外缘沿交段试过各个小梯形。所有投影和真片保持见 771 第 2 节。每只大梯形的外缘及其在两头的这类使用有常数界。729 引理 3 的开部不交论证仍逐份适用。故保留常数个状态后，所有成功的这类读法的路长之和期望为 $O(N)$。原带的老选择只在来源侧相邻的子带使用，相应侧红线不动。旧选择即使与新选择重合，也只用一种指定来源。

对新选择，取产生侧。由 774 第 2 节，给定原记录，保留常数个状态可得产生点和真定义对，包括先读回收缩端的情形。记录对应的余量记为 $K_\alpha$，旧选择令其为零。在大表中
$$
                   \mathbb E\sum_\alpha e^{cK_\alpha}=O(N).
$$
由 772 和 774，每条产生记录只供有界次。单独的 $p u_{Q_\alpha}+\omega(\widehat t_\alpha)$ 也已由 774 及 648 第 2 节支付，原外缘用 623、630 和 648 的原估计。

给定整数 $j\ge1$，只读小状态表，**不读随机余量**。对旧外缘枚举前 $\lceil e^j\rceil$ 步，对新记录列出 $h_v^0\le j$ 的全部名字及各自离中心秩至多 $j$ 的全部真实高度，然后作上述有界步读取。名单长度 $M_j$ 由 773 式 (2) 满足
$$
                       \mathbb E M_j\le C e^{C j}N.               \tag{3}
$$
每份原记录有一事件，由保留常数个状态保证，称为成功。成功却超过上述步数或余量的记录数期望至多 $C N e^{-c j}$。同时用常数份成功，概率仍有统一正下界。给定实际起点、定义对及方向，紧贴内侧的开部给出唯一的格和进入的片，故使用重数有绝对界。相同的局部入射只计一次。

<a id="fixed"></a>

## 3　固定候选的条件估计

给定小表后，剩余状态按 770 独立，余量仍是原来的独立分布。固定一对候选的实际截面、起点、定义对及方向。起点必须在两张保留真支撑上，不合者舍弃。固定的 $A$ 截段、竖切和外框给出基础格。按 739 第 4 节，实际选中段的自由端竖切只要进入开部就贯穿。接着读每个大表状态自己的真截段及所有端点竖切。

放回一张未入样者会添段及竖切。放回纯标记会添段而保留它的竖切。因此 739 第 2、3 节的逐次恢复证明同样成立。提前截止若由新竖切造成，报告它的来源。已在的竖切不会成为原换面以前的新截止。用 763 式 (1)，$D=10$，对未入样、纯标记先取权 $p,1$，最后至多加倍。这样给出对称差、负起步的条件指数矩。单条截线的负起步完全相同，或把同一图列两份。

截点部分用 765、769。新出现的来源只报 773 的一份最优下端。旧高度不变时竖列秩不减，若原高度到新高度之间只有 $e$ 个旧例外，则秩至多增加 $e+|J|$。这里扣掉中心高度，旧上高即使有并列也原在闭列中或恰为扣掉的中心。加删除代价可取 $b=2+e$。在 769 中也允许内线的末点另有 $e$ 个开间隙例外，只在应用末点秩估计时加上它们。遇到闭端 $F=H$ 可不用任何截点。事实上若已覆盖到那里且无额外接触，769 式 (3) 给出末点取等，紧接以前给出 $F$ 的旧支撑在该点也取等。它若是拼图支撑，紧接以前新图不高于它，与严格大于 $F$ 矛盾。若不是，已是额外接触。这里要求末点严格在两射线之间，走出时另用 769 第 4 节。

以上给出统一常数 $c_0,C_0>0$，对每对**事前**候选有
$$
               \mathbb E(e^{c_0 Z_{\alpha\beta}}\mid T_*)\le C_0.
                                                                    \tag{4}
$$
条件右边没有出现余量。候选不需要在每次恢复后仍会被原构造采用。

<a id="sum"></a>

## 4　先枚举，再套指数矩

给定 $z\ge1$，取 $j=\lceil\gamma z\rceil$。先去掉成功而超长或超余量的记录。按区间重数，涉及它们的成功对数期望 $O_d(N e^{-cj})$。对其余，在轴上按全部候选排序。令 $H=\lceil e^{(C+1)j}\rceil$。区间内有超过 $H$ 项的成功对至多 $d M_j/H$。较短者由首项试其后 $H$ 项，重合也照全部重数计。由 (3)、(4)，$Z_{\alpha\beta}>z$ 的短查找成功对数期望至多
$$
                    C_d N e^{(2C+1)j-c_0 z}.
$$
取 $(2C+1)\gamma<c_0/2$，转回成功概率并积分即可。单项 $B_\alpha$ 只要枚举 $M_j$ 项。和已知两项合并得 (2)。

<a id="end"></a>

## 5　从负起步回到端价

710 第 3 节除去原边、两头真实交段和 $p u_Q$ 后，给出见证格内的一张完整实际截面。它在负端的整道横线上严格负，在另一端横线上严格正。微移截线沿同一排依次通过两条横线的开部。梯形开部无内部填满直接墙。子带紧贴所选侧微移时在最外条格中。有限性保证所有要求同时成立。因此 739 的字读到另一端普通换面及其后一小片。不论那一头是否选为端线，这张截面都横穿真端高之间的开弦，且为负起步。故 710 的证明可直接用
$$
              C_q=1+p u_Q+\omega(\widehat q)+B_\alpha
$$
并对两个可用方向相加。这给出所称端价。$\square$

<a id="english"></a>

## English proof

### 1. Terminals may use the reserves before they enter the lookup

Use the partition of 774 without initial trimming. As in 742 record each terminal $t$ with ordinary open part by cell, run, joint and direction into the run. Omit the original zero ends of bands. Assign each record $\alpha$ a red side with a predetermined inward shift as in 727, giving the point $P_\alpha$ and transversal. The shift depends only on the fixed input, side support and bank. Take it sufficiently small for all finitely many possibilities.

Read as in 739 with all true segments of $R$ and all endpoint cuts of $L$. Reflect the bottom case. For two starts define $Z_{\alpha\beta}$ as the sum of the following terms, each maximized separately.

* The term $A_{\alpha\beta}$ of 744, namely the symmetric difference of actual open chord lists and the negative starts at common switches, with weight $p+{\bf1}_G$.
* The common positive starts of 765 at eligible switches, using the active rule of 772 and 773 with the first post and floor tests there.
* The analogous terms under the trace and exit tests of 769, including a trace reaching a zero end as explained in Section 3.

Use a fixed step bound $k$ and a bounded number of final column exceptions. Use posts of the specified orientation, with the growth, floor and interval conditions required by these tests.

**Theorem 1.** Transversals can be assigned so that for any family of actual start pairs with closed intervals of depth at most $d$ on each true axis,
$$
            \mathbb E\sum_{(\alpha,\beta)}e^{c Z_{\alpha\beta}}
                            =O_{k,d}(N).                          \tag{1}
$$
Here $c>0$ may depend on the fixed bounds. For a single record let $B_\alpha$ be the maximum actual negative start weight over all ordinary switches. Then
$$
       \mathbb E\sum_\alpha
          e^{c(B_\alpha+p u_{Q_\alpha}+\omega(\widehat t_\alpha))}
                               =O(N).                            \tag{2}
$$
In particular 710 (1) holds for selections using the entire sample and its reserves.

### 2. Enumerating all low cost candidates

Use the joint thinning of 770 Section 3. For a terminal from an old mark take its producing side as in 742. Read an outer fold from a smaller outer subchord. At an ordinary continuation from an opposite special face take the opposite subchord. Ordinary direct sides use bounded steps by 771. For a nonordinary far end of an outer edge, try the slant supports of the retained small trapezoid as in 742. Both slants of the large trapezoid persist in every small strip, giving the same shifted transversal. For a transverse side try successive smaller trapezoids along the outer segment by 742 Section 2, with projection and panel retention from 771 Section 2. Each large trapezoid gives boundedly many outer edges and such uses at their ends. The disjointness argument of 729 Lemma 3 still applies pointwise. When the bounded retention requirements hold, the expected sum of successful route lengths is $O(N)$. Old band choices are used only on the original producing side in the subband touching that side. Choose a single source in case of coincidences.

For new choices use the producing side too. By 774 Section 2, retaining boundedly many states recovers the producing point and defining pair, also when first reading a collapsed tip. Write $K_\alpha$ for the reserve used and zero for old choices. In the large table
$$
                   \mathbb E\sum_\alpha e^{cK_\alpha}=O(N)
$$
by 772 and 774 and bounded uses per producing record. The separate costs $p u_{Q_\alpha}+\omega(\widehat t_\alpha)$ have already been paid by 774 and 648 Section 2, with 623, 630 and 648 for original outer edges.

For integer $j\ge1$ read only the smaller state table, **without the random reserves**. Enumerate the first $\lceil e^j\rceil$ steps for old outer edges. For new records use all names with $h_v^0\le j$ and all true heights of rank at most $j$ from their centers. Then perform the bounded reads. By 773 (2) the list size satisfies
$$
                       \mathbb E M_j\le C e^{C j}N.               \tag{3}
$$
Call retention of the bounded states for each old record a success. The expected number of successful records exceeding the step or reserve bounds is at most $C N e^{-c j}$. Any bounded number of successes have jointly uniformly positive probability. For each actual point, pair and direction, the immediately inward opening gives a unique cell and incident panel. This bounds the use multiplicity. Count each local incidence just once.

### 3. Conditional estimates at a fixed candidate

Given the smaller table, states are conditionally independent as in 770 and reserves still have their original independent laws. Fix the sections, starts, pairs and directions of two candidates. Their starts must be on retained true pairs. Use the fixed $A$ segments, cuts and frame for the base cells. By 739 Section 4, free endpoint cuts of selected segments traverse the full open column whenever they enter. Read the true segments and all endpoint cuts of each large state.

Restoring an absentee adds its segment and cuts. Restoring a ghost adds its segment and keeps its cuts. The recovery proof of 739 Sections 2 and 3 still works. Report the source of a new early stopping cut. A retained cut cannot cause a new stop before an old switch. Apply 763 (1) with $D=10$ and weights $p,1$ for the two nontrue states, losing at most a factor two for actual weights. This gives the conditional exponential bounds for differences and negative starts. The single transversal case also follows by copying one chart twice.

Use 765 and 769 for posts. For a new source report one optimal lower certificate from 773. At unchanged height the vertical rank cannot drop. With $e$ old exceptions between old and new heights the increase is at most $e+|J|$. The center height is excluded. Old ties at the old height were already counted or were at that center. Including deletion cost we can take $b=2+e$. In 769 also allow $e$ open gap exceptions at the very last point, adding them only to the final rank estimate.

A closed end with $F=H$ needs no post. If the patches reach it without extra contact, 769 (3) forces equality in the limit. A support giving $F$ immediately before the endpoint agrees there. If it is a patch support, the new roof is no higher than it immediately before, contradicting the strict lower inequality. Otherwise it is an extra contact. This version takes the endpoint strictly between the lateral rays. Use 769 Section 4 for exits.

This gives uniform $c_0,C_0>0$ for each candidate fixed in advance,
$$
               \mathbb E(e^{c_0 Z_{\alpha\beta}}\mid T_*)\le C_0.  \tag{4}
$$
No reserves are conditioned on. Actual reuse of the candidate after restoration is unnecessary.

### 4. Enumeration before the exponential bound

For $z\ge1$ put $j=\lceil\gamma z\rceil$. Successful pairs with either record exceeding the step or reserve bounds have expected count $O_d(N e^{-cj})$ by depth. Sort all candidates on each axis and take $H=\lceil e^{(C+1)j}\rceil$. At most $d M_j/H$ successful pairs have more than $H$ items in their closed intervals. For shorter lookups try $H$ successors per start, counting ties with full multiplicity. By (3) and (4) short successful pairs exceeding $z$ have expected count at most
$$
                    C_d N e^{(2C+1)j-c_0 z}.
$$
Choose $(2C+1)\gamma<c_0/2$, transfer back by success probability and integrate. For $B_\alpha$ enumerate only $M_j$ items. The two known estimates then give (2).

### 5. Prices from negative starts

After charging edges, both true intervals and $p u_Q$, Section 3 of 710 gives a complete actual section in the witness cell. It is strictly negative on the entire negative terminal and positive on the other fold. The shifted transversal passes through both open segments in the run. There are no internal filled direct walls in an open trapezoid. In a subband a shift near the chosen bank stays in the outermost strip. Finiteness allows all requirements simultaneously. Thus the word of 739 reaches the other ordinary switch and its next short panel. Whether or not that switch is selected, the section crosses the open chord with negative start. Use
$$
              C_q=1+p u_Q+\omega(\widehat q)+B_\alpha
$$
in the argument of 710 and sum for both available directions. $\square$
