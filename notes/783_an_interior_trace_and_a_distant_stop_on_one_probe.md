# 783　用短内线计片，用另一条长侧线保证停下

2026-12-19 · [English proof](#english) · [完整片](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#front) · [内线比较](769_an_interior_trace_to_a_post_beyond_the_target_join.md#trace) · [单图缩小](739_common_scans_with_finite_segments_and_persistent_endpoint_cuts.md#clip) · [余量](763_a_geometric_reserve_for_the_first_observed_stop.md#proof) · [横切检验](779_activating_transverse_sections_at_true_and_edge_only_probes.md#change) · [第二张先验表](782_two_independent_reserves_and_direct_signals_at_corners.md#two)

<a id="main"></a>

## 1　两处不同的终点

固定 765 的一对侧线图，从起边 $t$ 向前。两射线若相交就提前在交点截停。只用有正厚度的内部换面。把共同换面 $l$ 的接线记为 $s$。用 769 的短内线条件，即从 $t$ 开部直穿 $s$ 开部，沿线有连续实际上下界 $H,F$，开间隙无旧面，$H$ 在 $s$ 前是拼图，之后至多 $k$ 片，普通处和换面处无额外接触。要求前 $l$ 片满足 765 的实际接触条件。内线可以止在侧射线上，末点允许额外接触。

只指定**一条**侧射线 $r$。每个名字 $v$ 在它上面只有一个固定位置 $p_v$。门槛可由状态、名字及在那里读到的上高算出，不读随机余量。沿用 763 的独立几何余量和状态权。要求如下。

* 在高度不变时若门槛严格降低，后表可从这个名字报告至多 $a$ 个标号，其中有一张放回者。包括从无穷变有限。
* 在原侧图上沿开段或内部换面处，从旧高度降入旧开间隙或高度不动，放回 $J$ 后原有限门槛至多多付 $b|J|$。

取在 $s$ 的该侧端点**之后**的生效位置 $p=p_v$，须在原侧图的开段或内部换面处。从起步后至 $s$ 端点含端点，无生效位置。只用下列三种条件之一。

1. **侧线上走得短。** 从 $s$ 到 $p$ 在这条侧图上至多再读 $k$ 张上片，计有正长的片。
2. **先到侧线。** 一条短内线终止于 $r$ 上的 $q$，$q$ 不早于 $p$，在此前保持在两射线之间。不要求 $q$ 仍在旧图读得到的部分。
3. **到达较大的横标。** 把 $r$ 叫右线，在其上 $x$ 严格增加。令 $x(p)=c$。起边和截至 $s$ 的每道共同接线，右端横标严格大于左端。短内线可在两射线之间到达横标至少为 $c$ 的一点，末点也在其间。允许交换左右或翻转 $x$ 后使用。

**定理 1。** 以 $W$ 为在这些位置上，两侧正起步实际开弦共同穿越权的最大值，按固定类型计算。令 $d=2k+a+24$。则
$$
 \boxed{\displaystyle
     \mathbb E \exp\left(\frac{W}{2+2dD\lambda^{-b}}\right)
                   \le 2(k+1).}                                  \tag{1}
$$
$D,\lambda$ 用 763 记号。第二、三种允许从 $s$ 到 $p$ 沿侧线读过无界多张片。没有给读取规则短内线，也没有在不同侧线之间选第一次生效的名字。

<a id="lift"></a>

## 2　同一名字能服务哪些目标

给定状态，先不读余量。一个名字若适用于 $l_1<l_2$，两处该侧端点都在 $p$ 前。第一种直接有 $l_2-l_1\le k$。第二种中从第一处所用的短内线必穿过第二道接线，因为其终点在 $p$ 或其后。第三种中第二道接线两端和起边两端的横标都小于 $c$。它们夹出的整块也如此。内线终点在两射线之间但不在整块内，故同样穿过第二道接线。

到第二道接线以前，短内线的 $H$ 和原来第二份拼图一致。沿用 769 第 2 节的逐片证明。提前换支撑会在拼图上出现其他实际接触，推迟换面会使较低的真面进入 $(F,H)$。内线在两接线间的每一完整片上有正长，故均有 $l_2-l_1\le k$。

按 $l\bmod(k+1)$ 分组。组内一个名字只给一道目标。在每组按穿越权选最大，再取它的第一份合格生效名字，固定并列顺序。把该名字余量提高 $bh$，所选不变。它在目标端点以后，没有新增的目标可用它，其他目标的阻碍只会增加。故 769 的单射计数仍给阶数 $h$ 至多 $\lambda^{-bh}$ 的损失。

<a id="read"></a>

## 3　只在一边读横切信号

放回所选共同名单的任一非空子集 $J$，$|J|\le h$。先报 765 第 2 节的至多五个标号。否则新完整片已覆盖旧 $s$，穿过 $s$ 的片均由 $J$ 给出。旧前 $l$ 片的任何保留部分都包含在原片中。其他保留片在两侧均严格起于旧 $s$ 端点以后。

依新完整片次序看以下信号，接线上的信号归前一片。

* 765 的额外实际接触，限于起边和两侧线以外。
* 在 $r$ 上读到生效位置。
* 只对第三种，末接线第一次不再满足右端横标严格大于左端。

取最早的信号片和前 $k+2$ 片、后一片，末接线的后继也可取。另报所用实际接触标号或所选名字的一份报告。还取新公共前缀最后 $k+4$ 项。共不超过 $d$ 个标号。

若报在新增片上，已成功。若报在旧前 $l$ 片的保留部分，额外接触按 765 第 3 节处理。在 $r$ 上高度不变，旧位置尚无生效者，故新生效门槛严格降低，报告含放回者。对第三种，两个相邻的旧支撑若均保留，原相邻关系、实际交点和接线未变。故方向首次不合只能有新增者相邻。

下面只须检查过了 $s$ 后的读取。若新图在 $r$ 上的完整片部分已到 $p$，上高比旧值低或相同，且严格高于旧下界。因为新开格包含于原开格的闭包，内部换面仍有正厚度。由抬高后的余量，在 $p$ 必有信号。第一种中，$s$ 后任何保留上片在 $r$ 上只能用缩短的原区间。到 $p$ 或此前用尽时，经过的保留上片至多 $k$ 张。候选够用。

对第二、三种，在首次额外接触以前，沿短内线用 769 式 (3) 得
$$
                           F<U'\le H                               \tag{2}
$$
直到新的完整片用尽或到达末点，末点取极限。故过 $s$ 后沿这条线使用的保留旧片只能沿 $H$，至多 $k$ 张。若先有信号，或完整片在末点以前用尽，前述报告必含放回者。这里每道新接线横贯两射线，依序隔开整片，因而在达到所看末点的片以前不会跳过任何中间片。

第二种中若达到末点，沿 $r$ 已达到 $q$，必已读过 $p$ 或恰到 $p$。第三种中若达到末点且至该片的末接线仍无方向信号，该片的四个角以末接线右端的横标最大。因为右端沿 $r$ 前进，且每次右端横标超过左端。故至该片结束，必已读到 $x=c$ 的 $p$。两种都迫使不晚于该片出现信号。这一步不对侧线上出现过的其他旧片逐一计数。

用 763 第 2 节反复逆向删除，合并第 2 节的分组，得 (1)。$\square$

<a id="app"></a>

## 4　用于横切

固定 782 的第二张先验表和候选截线。指定一条直接侧微移作 $r$，$x$ 沿线严格单调。只检测 779 的侧线规则。每个源的 $c$ 唯一，故在这条线上至多一个投影位置。两种 $\sigma$ 若都可用，则在同一位置取最小门槛，扣掉 $K'_o$ 和固定宽限后截到零。用 $U_o$ 作余量。给新表报告一份达到最小的方向及其最优下端和所试边即可。若门槛严格降低，这一份必有新增来源。由 779 第 3 节，$b=3$ 可用。其他一切固定探针资料可先列有限种方向再各自作估计。不能在看了 $U$ 后才把同一源的两个不同位置当成独立名字。

<a id="english"></a>

## English proof

### Two endpoints

Fix the two probes of 765, proceeding from $t$ with a stop before their meeting if necessary. Use only positive interior switches. Write $s$ for common join $l$. A short trace has the conditions of 769. It runs straight from the relative interior of $t$ through the relative interior of $s$, with continuous actual bounds $F,H$, no old face in the gap, $H$ equal to the interpolation through $s$ and using at most $k$ pieces afterwards, and no extra contact at ordinary points or switches. Require the actual contact condition of 765 on the first $l$ complete panels. Allow the trace to end on a probe and allow extra contact at its endpoint.

Designate a single probe ray $r$. Each name $v$ has one fixed position $p_v$ on it. Its threshold uses only the state, name and upper height there. Use the independent geometric reserves and weights of 763. A strict threshold decrease at unchanged height, including from infinity, must give a report of at most $a$ labels from the new table containing an insertion. At an old open upper piece or interior switch, keeping the height or lowering it into the old open gap may increase a finite threshold by at most $b|J|$ when inserting $J$.

Use an active position $p=p_v$ strictly after the endpoint of $s$ on $r$, on an open piece or interior switch of the old scan. Require no active position after the start through the endpoint of $s$ inclusive. Consider any one of the three conditions.

1. The probe from $s$ to $p$ uses at most $k$ more upper pieces of positive length.
2. A short trace ends on $r$ at $q$ no earlier than $p$, staying strictly between the rays until then. The old scan need not reach $q$.
3. Call $r$ the right ray with $x$ strictly increasing and let $x(p)=c$. For $t$ and each common join through $s$ the right endpoint has strictly greater abscissa than the left. A short trace reaches a point of abscissa at least $c$ strictly between the rays. Allow reflection and exchange of sides.

**Theorem 1.** For a fixed type let $W$ be the maximum common positive-start actual open-chord crossing weight at these targets. With $d=2k+a+24$,
$$
     \mathbb E\exp\left(\frac{W}{2+2dD\lambda^{-b}}\right)
                 \le 2(k+1) .                                      \tag{1}
$$
Here $D,\lambda$ are as in 763. In types 2 and 3 the number of probe pieces from $s$ to $p$ can be unbounded. The reading rule does not receive the trace.

### Lifting a reserve

Fix the state before reading reserves. If one name can serve $l_1<l_2$, both corresponding endpoints precede $p$. In type 1 immediately $l_2-l_1\le k$. In type 2 the earlier trace crosses the second join because its endpoint is at or past $p$. In type 3 both endpoints of the second join and both endpoints of $t$ have abscissa below $c$. So does their whole quadrilateral. The earlier trace ends between the rays outside this quadrilateral and crosses the second join.

Until that join the $H$ of the earlier trace agrees with the second interpolation. An early switch gives an extra contact on that interpolation, and a late switch puts a lower actual face inside $(F,H)$, as in 769 Section 2. The line has positive length on every intervening complete panel. Thus $l_2-l_1\le k$ in every case.

Group by $l\bmod(k+1)$. In one class a name serves only one target. Maximize crossing weight within the class, then take its first qualifying active name with fixed tie breaking. Raising that reserve by $bh$ leaves the choice unchanged. Its position is later than the target, it creates no other eligible target in the class, and it cannot remove an obstruction. The injection of 769 therefore costs at most $\lambda^{-bh}$ in order $h$.

### Reading after insertion

Insert a nonempty subset $J$ of the selected common crossing list with $|J|\le h$. First report up to five labels as in 765 Section 2. Unless this succeeds the new complete panels already cover $s$, only inserted labels occur across $s$, retained portions of the first $l$ old pieces are contained in their original panels and all other retained pieces start strictly beyond the two old endpoints of $s$.

In order of new complete panels, assigning a join to the preceding panel, look for the first of these signals.

* An extra actual contact as in 765 away from the starting edge and the two probes.
* An active position on $r$.
* Only for type 3, a final join whose right endpoint no longer has strictly greater abscissa than the left.

Take that panel, the preceding $k+2$, the following one including a final successor when needed, and the contact label or the report for the chosen name. Also take the last $k+4$ common letters. These use at most $d$ labels in total.

A signal on an inserted panel succeeds. On a retained portion of an old panel through $l$, use 765 Section 3 for contacts. An active probe position now has unchanged height and had no active record, giving a strict threshold decrease. In type 3 adjacent retained old letters still give the original adjacency, intersections and join. A first direction failure here therefore has an inserted neighbor.

If the new complete portion on $r$ reaches $p$, its height is at most the old one and strictly above the old lower bound, by containment in the old closed cell and positive thickness at an interior switch. The lifted reserve forces a signal there. In type 1 retained intervals on $r$ can only shorten. At most $k$ retained pieces can occur after $s$ before reaching $p$ or running out. The report suffices.

For types 2 and 3 apply (3) of 769 along the trace up to the first extra contact, exhaustion of the complete panels or the endpoint, with limits at the endpoint. This gives
$$
                       F<U'\le H.                                  \tag{2}
$$
After $s$, retained pieces of positive length along the trace must follow $H$, hence there are at most $k$. An earlier signal or exhaustion before the endpoint gives an insertion in the report. Each new join spans both rays, so no intervening panel is skipped before the one reaching the endpoint.

In type 2 reaching the endpoint reaches $q$ on $r$ and thus reaches $p$. In type 3 if there has been no direction signal through the final join of the panel containing the endpoint, the corner of largest abscissa in that panel is the right endpoint of its final join. The right endpoints advance on $r$ and each exceeds its left counterpart. Thus by the end of this panel the scan has reached $p$ at $x=c$. In both cases the signal occurs no later than this panel, without counting old pieces along the long probe. Repeated reverse deletion as in 763 and the residue classes prove (1). $\square$

### Application

Fix the second prior list of 782 and the candidate pair. Designate a shifted direct side as $r$. Its abscissa is strictly monotone. Test only the probe rule of 779. A source has one abscissa and hence at most one position on this ray. Minimize the threshold over the two eligible signs there, subtract $K'_o$ and the fixed allowance, truncate at zero and use $U_o$ as reserve. Report a minimizing sign's optimal lower certificate and the probe edge. A strict decrease forces a new source label in this report. By 779 Section 3 one can take $b=3$. Keep different designated rays as separate estimates. Two different positions of one source do not have independent reserves.
