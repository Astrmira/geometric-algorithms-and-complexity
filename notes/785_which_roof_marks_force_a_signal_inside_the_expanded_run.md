# 785　扩宽以后，哪些屋面分点一定给出内部信号

2026-12-19 · [English proof](#english) · [新增端线](781_exponential_prices_and_terminal_selection_after_transverse_refinement.md#main) · [第二次选线](782_two_independent_reserves_and_direct_signals_at_corners.md#main) · [横侧的对岸](729_reading_both_ends_across_parallel_subdivisions_of_a_trapezoid.md#cross) · [站](612_exponential_wall_costs_for_the_entire_unsampled_population.md#launch) · [扩宽](741_extending_a_comparison_graph_into_the_two_neighboring_rows.md#main) · [首点读取](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main) · [内线](769_an_interior_trace_to_a_post_beyond_the_target_join.md#main) · [原直接侧](776_no_reuse_charge_at_a_direct_witness_of_the_opposite_extreme.md#open)

<a id="main"></a>

## 1　分点和角

在 $\mathcal Q_3$ 说上端，下端翻转。内部信号分开用两族，每次只检测其中一族。

* 779 的原位置。检验真实高度紧下方的间隙。
* 782 的直接位置。用 772 的填满带及闭竖列秩。

**引理 1。** 在一只切开格 $Q$ 上，以下位置的上高都给出至少一族生效信号。

1. 正厚的投影角。
2. 外缘与直接侧的正厚端点。
3. 633 在横侧开部保留的分点，包括由于对岸改变而保留的点。

在第 1、2 种中若用直接位置，填满带的下界不高于 $Q$ 在该点的下界。三种的闭列内除两头外都只有常数个实际真截高，按标号计。

**证明。** 正厚投影角至少有一条直接侧。因为斜侧若非直接侧就是零边，且两条横侧平行。沿所用直接侧到达正厚列时，开侧面由该原边所发的墙覆盖。先在侧面开片看，取到端部的单侧极限。除本边没有别的原边可在整段给出同一投影支撑。因此在非站位置整段开高度都在同一填满带里。若不属于全输入的任何可能站，782 引理 1 的角或外缘名字费用为零，中心正是上高，给出第二族信号。

若为实际固定站，沿所用原边趋近的直接带端列在 779 第 1 节的补表范围内，包含此真实上高。用此上高自身为源，给出原位置信号。这里可能是本边的实际高度。说明为何站的两种说法足够。所用端点只由当前 $L$ 和框的支撑确定，即使横标来自附加切口，有限的 $h_o^0$ 也要求有一份仅用现有标号的定义。一个要用缺席标号的非强制站不能恰取同一位置。固定其他标号，移动缺席标号即可排除，所有可能定义只有有限多种。原边自己的端点本来就在场。故全输入可能站若用在这里就是实际站。

现在看横侧开部。原三面标记和落在闭列内的 627 第 2 类记录都是原位置，每份有零费用源。若记录高度和真实上高不同，中间开列内每张实际真面都须在自己的边界相遇，否则进入本格开部。这些原边投影都通过同一点，只有常数个，连同并列者由 779 的固定宽限支付。三面标记在下端也可由同列上端的 627 原点读取。投影角和直接侧的竖列例外用相同的开格论证。

还要处理只因对岸读数改变而保留的点 $w$。横侧上沿不能沿原边终止一整段，因为原边对 $x$ 严格单调。沿用 729 引理 2，在 $w$ 两旁各一小段中，对岸整片开高度的邻格局部不变。取 $w$ 处一般开高度 $z$。如果朝对岸的一小半邻域中没有从对岸来的真面或填满直接墙趋近这个点，对岸的读数就会通过该半邻域连在一起。其余横墙和切口全平行，同横标的平面也不隔断这一开半邻域。故读数不同要求每个这样的一般高度都有障碍趋近。实际真截高在一列只有有限个，因而必有一条直接墙从对岸到达，且可取其闭高度范围达到上高。这里对趋于上高的高度序列在有限个墙段中取同一段。

若所用边在这里不是固定站，它的填满带会沿原边向本岸继续。在所查一般高度上取正的高度余量，就有直接墙进入本岸整墙开格。这不可能，因为本岸是切开格，内部从未合并直接墙。故有固定站在此。产生接触的一侧极限站列仍由 779 第 1 节覆盖。该上高是实际支撑高度，因此有一份以它为中心的原位置检验。$\square$

<a id="inside"></a>

## 2　扩宽内部不会有比目标更早的信号

使用 776 第 1 节的树节点 $X$ 和 741 的扩宽，从 $t$ 读到 $s$。两条微移侧线不参加本节检测。只看严格在它们之间、去掉 $t$ 的真实图。每份内部接线的常规片都在其真实高度。端线 $s$ 邻接的下一张真支撑也存在。没有其他实际接触，见 776 第 2 节。该篇所用的闭层和直通在 781、782 保持。

**引理 2。** 严格在 $t,s$ 之间没有第 1 节两族中的任何生效信号。

**证明。** 直接位置沿用 776。切开格的开部没有填满直接墙，子带内若有该墙，相应高度已经令它恢复。在接缝上，合格位置避开固定站。横交的直接墙会在正长高度范围进入邻近开格，若为带内的墙则已被恢复。故只可能是接缝自己的直接侧。至少一岸在 $X$ 的长列中。该列开红侧没有生效记录，矛盾。允许中心位于本边的推广不改变这个论证。若接缝自身遇到本边实际高度，长列闭层也已经禁止这次接触。

对原位置，先看投影落在某只切开格的开部。紧贴上高的正长间隙已令整墙格在这里切开，矛盾。在带格或子带开部，取同一位置上紧贴上高的一小段。即使一条撤下的直接墙投在该点，至少一只原条格的闭列同它有正长重合。该条格在这个横标必已切开，不能并入带格。开直接接缝的处理相同。在侧面的相对内部，直接侧的横标严格单调。任一紧邻的原格都在内部横标被点到，整道横切会把该接缝分断。若接缝在合并带的外侧，用接触本侧的第一只原条格即可。故只余横接缝。此处一岸的长列横侧上已有 781 第 1 节的选择，不能有开部生效。$\square$

<a id="read"></a>

## 3　这些信号怎样用于短内线

有一族在 $s$ 上生效时，取该族的首个信号。由引理 2 它就在 $s$ 上。取长列紧靠它的一只格，从该格中 $t$ 的开部连到此点。确实两种信号都不能落在外加窄条的开投影内，理由同上。信号所处接缝在正厚红侧上。本格的下沿作底，末列只有引理 1 证明中的常数例外。原位置的间隙秩用 779 第 3 节，直接位置的填满带包含所用正侧的整段开高度。于是 765 的首点读取适用。对前者只用 782 第 3 节的第二种表，后者只用第一种表。765 中的门槛比较只需高度不变时严格降低能报告新增来源、下降后总增长有界，见该篇第 3 节。两种检验均有该性质。

若在 $s$ 之后才有一份所用信号，且从 $t$ 的开部穿过 $s$ 开部到它有一条 769 的短内线，终点严格在两射线之间，就按 769 处理。先排除同族在 $s$ 上生效的情形。给定状态时，只用门槛比较可靠的作证方式取最小。对引理 1 的末点，格内真下界及末列例外保证该比较。在角处若末点还有其他接触，按 775 第 3 节仍可读。若到零厚端则无须名字，按该节的取等论证即可。

以上均给 782 第 4 节所需的条件指数矩。对达到 $s$ 的一列只要有一条直接红侧，776 的处理也保持。781 原选择在直接侧用 782 引理 1，恢复墙及新直接选择用 776 第 3、4 节。其直接侧若必须走出探针，仍有本边实际端切贯穿所用开高度。

<a id="english"></a>

## English proof

### Which positions are active

Use the upper roof of $\mathcal Q_3$ with the lower roof obtained by reversal. Use two separate families of interior signals. The primary test of 779 reads the gap just below the actual height. The direct test of 782 uses the filled belt and closed rank of 772.

**Lemma 1.** On a sliced cell $Q$ the upper heights at each of the following have an active signal in at least one family.

1. A positive-thickness projection corner.
2. A positive endpoint of an outer chord on a direct side.
3. A mark of 633 inside a transverse side, including a change of opposite cell.

In the first two cases, when using a direct signal the bottom of its filled belt is at most the lower height of $Q$ there. In all three cases only boundedly many actual real heights by label occur strictly inside the fiber.

**Proof.** At least one incident side of a positive corner is direct, since a nondirect slant is a zero side and the two transverse sides are parallel. Approaching a positive fiber along the given direct side, its relative open facet is covered by the wall from this edge. Take the one-sided limit. No other edge can give that same support over an interval. Thus at a nonstation the entire open height lies in that filled belt. Away from every possible full-input station the corner or outer-chord name of 782 Lemma 1 has cost zero at precisely the true upper height.

At an actual station the limiting direct belt column is included in the range of the additional list of 779 Section 1. Its actual upper height gives a primary source, including the case of the edge height itself. To see why these alternatives suffice, the endpoint uses only supports from the present $L$ and frame. Even an added abscissa with finite $h_o^0$ has a definition using only present labels. A nonforced station requiring an absent label cannot coincide with this position. One could perturb that label with the others fixed, and there are finitely many definitions. Endpoints of the given edge already use present data. Hence a possible full-input station coinciding here is actual.

In the interior of a transverse side the original triple marks and actual records of the second class in 627 lying in the closed fiber have primary positions and zero-cost sources. Between the recorded height and the true upper height, any real face strictly in the column must have a boundary there or would enter the open cell. Only boundedly many edges project through one position. Including ties, the fixed allowance in 779 suffices. A lower triple mark also has the upper endpoint of the original column in 627. The same open-cell argument bounds vertical exceptions at corners and on direct sides.

Consider now a mark $w$ retained only for an opposite-side change. An upper roof cannot end along an original edge on a transverse segment since every edge is strictly monotone in $x$. By Lemma 2 of 729 a small open interval on either side has one local neighbor over the open heights. At a general interior height at $w$, if no real face or filled direct wall approached from the opposite bank, a small open half-neighborhood there would connect the two readings. Other transverse walls and cuts are parallel, and even a plane at this same abscissa does not separate this half-neighborhood. A change therefore requires an approaching obstruction at every such general height. Real heights in one fiber are finite. A direct wall must approach, and by taking a sequence up to the roof one of the finitely many incident wall segments has limiting coverage reaching the upper height.

Away from a station its filled belt would continue along the edge into the given bank with positive clearance at a general height. This would put a direct wall inside the full-wall cell, impossible in a sliced cell. Thus there is a station. The limiting column on the supplying side is covered by the additional list of 779 and its upper height is actual. This gives a primary source centered at that height. $\square$

### No early signal in the expansion

Use a tree node of 776 and the expansion of 741 from $t$ to $s$. Exclude the two shifted probes and the starting edge. The regular panels are actual and there is a succeeding true support at $s$. There are no extra real contacts by 776 Section 2, since 781–782 retain the closed layers and straight continuations used there.

**Lemma 2.** Neither family has an active signal strictly between $t$ and $s$.

**Proof.** For direct positions use 776. Sliced cells contain no filled direct wall inside. In a subband the indicated height would already have restored such a wall. At a seam, eligible positions avoid stations. A transverse crossing by a direct wall would penetrate a neighboring open cell at positive heights, and an internal band wall would have been restored. Thus only the direct side of the seam itself is possible. A bank belongs to a long column of the node, with no active record in its open red side. Centers at edge height cause no change. Contact with the edge height on the seam itself is also forbidden by the closed layer.

For a primary position inside a sliced cell the short open height just inside its roof would have required a transverse cut there. In a band or subband take the same short interval. Even at a removed direct wall, an original strip has a closed fiber with positive overlap. It would have been separately cut at the internal abscissa. The same applies to an open direct seam. The direct side is strictly monotone in abscissa, so an incident original cell is reached at an interior abscissa and a transverse cut breaks the seam. In a band use the first original strip adjacent to that side. The remaining possibility is a transverse seam, whose long-column bank has the choices of 781 Section 1 excluding active primary positions inside. $\square$

### Short traces

If a family is active on $s$, take its first signal, on $s$ by Lemma 2. Use the adjacent long-column cell and join the interior of its portion of $t$ to the signal. Neither family can occur inside the added open side strips by the same reasoning. Its seam is positive. The cell's lower roof gives the floor, with bounded exceptions in the last fiber as above. Use 779 Section 3 for the primary rank. A direct belt covers the full open height on the relevant side. Thus the first-signal reading of 765 applies. Use the second prior in 782 Section 3 for primary tests and the first for direct tests. The threshold comparison in 765 needs only a report after a strict decrease at unchanged height and bounded growth after lowering the height, both available here.

For a signal strictly after $s$ with a short trace of 769 ending strictly between the rays, first exclude an active signal of the same family on $s$. Apply 769, minimizing thresholds only over witnesses with the required comparison. At the endpoints in Lemma 1 the actual lower roof and the bounded last-fiber exceptions give that comparison. Further contact at a final corner is allowed by 775 Section 3. A zero endpoint needs no name by its equality argument.

These give the conditional moments required in 782 Section 4. If an attaining column has a direct red side, the argument of 776 still applies. Use 782 Lemma 1 for the choices of 781 and 776 Sections 3–4 for restored walls and new direct choices. If the latter direct side must exit the probes, its own actual cut still spans the required open height.
