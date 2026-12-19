# 784　侧线离开原格的三种方式和两条不能共用的高度区间

2026-12-19 · [English proof](#english) · [到侧线的短段](783_an_interior_trace_and_a_distant_stop_on_one_probe.md#main) · [同截面传递](779_activating_transverse_sections_at_true_and_edge_only_probes.md#same) · [切开格](780_single_round_transverse_cuts_and_clipped_four_sided_strips.md#main) · [起步](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [扩宽](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#height) · [内线取等](769_an_interior_trace_to_a_post_beyond_the_target_join.md#trace)

<a id="main"></a>

## 1　从扩宽的外侧起步

在 782 的 $\mathcal Q_3$ 上作 741 的扩宽。记两条蓝端为 $t,s$，也用这两个字母称延长到两侧微移线的接线。两者在所借排均为真的普通折线，按 782 指定探针，读过 $s$ 后仍有一小片。假设一侧探针 $r$ 靠近所借格 $Q'$ 的一条直接红侧 $e$。本篇只用前进方向。逐步数费用时以下各处 $k$ 均为固定常数。

**引理 1。** 从起步后到 $s$ 端点含端点，$r$ 上没有 779 的生效侧线检验。从 $s$ 继续，取探针首次离开 $Q'$ 开投影之处。若两射线先相交，可先截停。在截停以前，离开时必有其一。

* 侧图在此自然封口，或被实际竖切停止。
* 侧图在此有正厚度，正好有一份生效的 779 侧线检验。

第二项只需一份检验，允许其他检验在 $s$ 以后更早生效。

**证明。** 探针在 $Q'$ 的开部。切开格内没有撤过的填满直接墙。若为带格或子带，探针在所用部分紧靠外侧的第一只原条格内。确实沿该侧的紧子段，未露出的内墙闭投影不碰这条侧；在带角处内墙各有不同的收缩点，故到紧靠角的区域也能避开。微移量可对全部有限选择同时取得足够小。在此区间内，实际扫描给出 $Q'$ 的真实上下沿，既没有真实截段进入开格，也无额外端切能穿入。若有生效侧线检验，原整墙格会在这个内部横标被切开，按 780 即使是条格也一样。故直至 $s$ 无此检验。

探针不经过任何所用投影角。走出零边时上下界合拢，走出直接边时，直接边的标号在 $L$，实际竖切贯穿所用开高度。若沿这条边的真实截高是本边高度，按内侧间隙取闭包，贯穿仍到该高度。这些终止在补入任何真面后只能提前。带格两头的斜侧以外只有零边，故只剩切开格的横侧，设其横标为 $c$。

先核对资格。微移线在横侧开部相遇，取靠近 $e$ 的极限，$e$ 的闭投影侧也在 $x=c$ 有一点。因为一切可能横标及实际侧段只有有限多个，凡有严格横标间距的，均不可能靠微移越过。若此点是 778 第 2 节的例外位置，$e$ 的检验可在任一 $P$ 中使用。否则沿所用侧，取原直接侧闭列的一个一般内高。该列正厚。若它在此处收缩，则是原边和两面交线的投影相遇，或本边一次实际边面相交，已列例外。在邻近的两张单侧平面中，本边端切仍在这一内高处。它沿 $e$ 只能在实际顶点、实际边面相交、原边投影相交处发生相关阻挡的突变，均已排除。微移线在 $c$ 处可用同一内高。若 $e$ 属于 $A$，端切给出所用 $P$ 的竖侧。否则它贯穿 $P$。这个判别对两种 $\sigma$ 都成立。整个所用开高度在同一只 $P$ 内，故适用于紧靠上高的读数。

若本横侧来自 620 原梯形，取 $e$ 上对应角列的上端 $o$，零列用唯一端。779 第 1 节给 $h_o^0=0$。用朝原格内部的 $\sigma$。横侧开截面内点在这个方向可移入原整墙格。由凸性，可从所试高度沿本横侧接近 $o$，再从格内逼近。因此 $o$ 在该方向的 $[P]$ 以及各个 $[P_i(q)]$ 中，取它作锚得 $d_o=0$。若为附加切口，使用产生这道切口的一份见证。779 第 4 节从同一开截面给出探针的生效性，原位置给两向，侧线见证给其原方向。微移量已使此处避开其他换面及原边。故在侧图上可以读到这份检验。$\square$

<a id="separate"></a>

## 2　短内线先碰到别格的探针

考虑一条从 $t$ 开部穿过 $s$ 开部的短内线。在穿出两侧射线之间以前，它在一只格 $Q$ 的开投影中，$F,H$ 是这只格的真实下、上界，$s$ 后至多 $k$ 片。设它先在 $q$ 横穿另一只格 $Q'\ne Q$ 的直接侧探针 $r$，且 $q$ 在 $Q$ 的开投影中。允许在一小段选择中改变起点，使 $q$ 避开固定投影顶点、两真支撑等高和射线交点。取所有输入支撑的两两等高线，包括以后才放回的支撑。有限性与一般微移使禁点有限。

**引理 2。** 这些 $s$ 的两侧同向正起步权的最大值有 782 第 4 节所需的条件指数矩。

**证明。** 若引理 1 的第二种离开在 $q$ 或以前，直接用 783 第 2 种，终点取 $q$。若第一种在 $q$ 或以前，补面后仍不能用完整片到达 $q$。769 第 3 节的额外接触或末尾读法足够。

最后是 $q$ 仍在 $Q'$ 的开投影中，原探针尚未离开。这里不能凭投影说两只空间格有重叠。取这一类目标的最大值，不用随机余量作检测。只要求在给定状态有一份上述几何见证，允许从所有可能的分割中取。沿用 765、769 的报告，信号只取其他实际接触。若报告尚未成功，新完整片已越过 $s$。沿短内线用 769 式 (3)，在额外接触以前只有至多 $k$ 张旧片可在 $s$ 后给出正长部分。故只须排除无信号地覆盖到 $q$。

若真的覆盖到，令 $z$ 为新图在 $q$ 的高度。取内线极限有
$$
                    L_Q(q)<z\le U_Q(q).
$$
左式严格是因为若极限取等，末小段的新图与旧底高要么由不同支撑在 $q$ 等高，已排除，要么在末小段上就相同，违反 769 的严格不等式。同时 $q$ 在侧图的上沿开段或内部换面处，按 739 的开格缩小及正厚度，
$$
                    L_{Q'}(q)<z\le U_{Q'}(q).
$$
两式迫使 $z$ 下方一段正长开高度同时在两格内部，矛盾。至此只需 763 的无余量版本。两类估计可分别取最大后相加。$\square$

<a id="far"></a>

## 3　短内线到达横标更大的位置

还有一项便于后面使用。设向右探针 $r$ 的 $x$ 增加，且从 $t$ 至 $s$ 的每条共同接线均向右增加横标。一条短内线在两射线之间到达点 $w$，$x(w)$ 至少是 $r$ 离开原格时的横标。则也有引理 2 的条件指数矩。

确实若探针离开时有生效位置，就用 783 第 3 种。若先有实际竖切、自然封口或两线相遇，给 783 的读取规则只留额外实际接触和接线方向两种信号。若不出现信号，达到 $w$ 的整片右后角须已达到截止横标，与完整片不能到达此处矛盾。若原探针上从 $s$ 至离开位置本来只有常数片，则不需方向条件，直接用 783 第 1 种或 738 短尾。反向同理。

<a id="english"></a>

## English proof

### First exit

Use the expansion of 741 on $\mathcal Q_3$ of 782. Write $t,s$ also for the extended joins between the two preset probes. Both are ordinary true folds in the borrowed run and both scans continue a little past $s$. Suppose one probe $r$ is near a direct red side $e$ of its borrowed cell $Q'$.

**Lemma 1.** After the start through the endpoint of $s$ inclusive, there is no active probe test of 779 on $r$. Proceed from $s$ to the first exit of the open projection of $Q'$, stopping earlier if the rays meet. At exit before this cap either the side scan closes naturally or stops on an actual vertical cut, or the scan has positive thickness with an active probe test of 779. Other tests may activate earlier after $s$.

**Proof.** In a sliced cell no filled direct wall has been merged away. In a band or subband the probe stays in the outermost original strip along the required part. Over a compact portion of the side all internal wall projections miss that side. Their pinches also differ from the band corners. The offsets can be chosen small enough for all finite possibilities. The scan therefore reads the actual two roofs until exit. No real segment or endpoint cut can enter the open cell there. Any active test inside would have cut that full-wall cell at the internal abscissa by 780, even for a strip.

The probe misses projection corners. Exit on a zero side closes the gap. On a direct side the edge belongs to $L$ and the vertical cut spans the relevant open height, reaching the edge height itself by closure where necessary. These stops can only move earlier under insertion. A band has only zero sides in addition to its direct sides. It remains to consider a transverse exit of a sliced cell at $x=c$.

The closed side on $e$ also reaches $c$ in the zero-offset limit since no strictly positive abscissa separation in the finite list can be overcome by the offsets. At an exceptional position of 778 Section 2 the edge qualifies in every $P$. Otherwise take a general interior height on the old direct side at this position. The column has positive length, since a pinch would project to an intersection with a two-face line or an actual edge-face hit, both exceptional. In both nearby sections this endpoint cut persists at the chosen height. A relevant blocking change along $e$ can occur only at a vertex, actual edge-face hit or projected edge crossing. The probe can use that same interior height. For $e$ in $A$ the cut supplies a vertical side of $P$. Otherwise it spans $P$. The whole relevant open height is in this same $P$, so either sign qualifies also for readings just inside the top.

For a transverse side from an original trapezoid of 620 take the upper endpoint $o$ of the corresponding corner fiber on $e$, using the unique endpoint at a pinch. By 779, $h_o^0=0$. Use the sign pointing into the cell. From the interior of the transverse facet one can approach $o$ along the facet and approximate from inside the full-wall cell, by convexity. Thus $o$ is in $[P]$ and all required $[P_i(q)]$ for this sign. Using it as anchor gives $d_o=0$. For an added cut use a witnessing test. Section 4 of 779 transfers it through the open section, giving either sign for a primary witness and the original sign for a probe witness. Offsets avoid other switches and edges at this position, so the side scan reads the test. $\square$

### When a short trace reaches another cell's probe

Consider a short trace from the open $t$ through the open $s$ with true bounds $F,H$ of a cell $Q$ and at most $k$ pieces after $s$. Until leaving the wedge the trace runs in the open projection of $Q$. Suppose it first crosses the direct-side probe $r$ of another cell $Q'\ne Q$ at $q$ in the open projection of $Q$. Allow varying the start in a small interval so that $q$ avoids projected vertices, equality of any two distinct input supports including possible inserted supports, and the ray intersection. These exclude only finitely many locations by generic offsets.

**Lemma 2.** The maximum common positive-start weight over these $s$ has the uniform conditional exponential moment required by 782 Section 4.

**Proof.** If an active exit of Lemma 1 occurs at or before $q$, use type 2 of 783 ending at $q$. If there is a hard stop at or before $q$, complete panels cannot reach it after insertion, and the contact or suffix reading of 769 suffices.

Suppose instead the original scan is still inside $Q'$ at $q$. Projection overlap alone does not imply spatial overlap. For this case take the maximum without using reserves in the decoder. It suffices to require existence of such geometry for the state, allowing all possible partitions. Use the reports of 765 and 769 with only extra actual contact as a signal. Unless already successful the new complete panels have passed $s$. By (3) of 769 at most $k$ old panels have positive length after $s$ on the short trace before an extra contact. It suffices to exclude reaching $q$ without a signal.

Let $z$ be the new height at $q$ if reached. The trace limit gives
$$
                         L_Q(q)<z\le U_Q(q).
$$
Equality on the left would require distinct supports meeting at $q$, excluded by choice, or equality throughout the preceding small interval in violation of strictness in 769. On the probe $q$ is on an open piece or an interior switch. Nesting of the scan cell in 739 and positive thickness give
$$
                        L_{Q'}(q)<z\le U_{Q'}(q).
$$
A positive open vertical interval just below $z$ would be inside both cells, a contradiction. Thus the no-reserve version of 763 applies. Take the separate maxima and combine. $\square$

### A larger abscissa on a short trace

Suppose $x$ increases along the right probe $r$, and every join from $t$ through $s$ has larger abscissa at the right. If a short trace strictly between the rays reaches $w$ with abscissa at least that of the first exit along $r$, the same conditional estimate holds.

Use type 3 of 783 for an active exit. For a prior vertical cut, closure or meeting of the rays use only the contact and direction signals of 783. Without a signal the final right corner of the complete panel reaching $w$ must have reached the stopping abscissa, which is impossible. When the probe itself has only boundedly many pieces from $s$ to exit, no direction hypothesis is needed. Use type 1 of 783 or the short tail of 738. Reflection gives the reversed versions.
