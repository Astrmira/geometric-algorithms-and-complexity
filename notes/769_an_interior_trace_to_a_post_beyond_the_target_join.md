# 769　目标之后的截点，只须一条内线能走到

2026-12-19 · [English proof](#english) · [两侧拼图](765_recovering_a_mark_inside_a_strip_from_two_lateral_scans.md#main) · [平面截点](764_chords_ending_near_the_first_active_post_in_a_planar_scan.md#main) · [局部定义](763_a_geometric_reserve_for_the_first_observed_stop.md#main) · [实际弦](740_red_side_parity_and_the_price_of_the_opposite_blue_edge.md#main)

<a id="main"></a>

## 1　不要求公共字读到截点

用 765 的两张固定图。一个名字 $v$ 有预定投影 $w_v$、至多 $a$ 个来源和独立余量 $K_v$。在给定状态和任意指定高度时可以求它的非负整数或无穷门槛。要求不加来源且高度不变时门槛不减。若从旧上高降到旧开间隙中，或上高不变，旧门槛有限时门槛至多增加 $b|J|$。例如 764 第 3 节的竖列秩加删除代价可用。允许不同名字给同一位置。

先不读余量。称第 $l$ 道公共换面 $s$ 与名字 $v$ 能配合，若满足下列条件，$k\ge1$ 固定。

1. 从 $t$ 至 $s$ 的完整片满足 765 第 1 节的实际接触条件。
2. 从 $t$ 的相对内点出发有一条直段穿过 $s$ 的相对内部，继续到严格在 $s$ 另一侧的 $w_v$。它在两条外侧线之间。以下也给出允许中途离开的版本。
3. 这条直段上有连续的旧真上高 $H$ 和连续的旧底高 $F<H$。两者逐点由实际旧真面或常驻面给出。$H$ 在 $s$ 以前等于拼图，在 $s$ 以后至 $w_v$ 只用至多 $k$ 张旧支撑，分段仿射。各处 $(F,H)$ 中没有任何旧真面或常驻面。除起点外，$H$ 的普通点只接触本片，换面处只接触相邻两片。换面取低者。允许在末点另有接触。

若同一对有多种作证方式，选在 $H(w_v)$ 处门槛最小的一份，再按固定规则打破并列。有限标号使可用末高只有有限个。若无有限门槛则略去。旧状态中允许使用 $l$，须有一个与之配合的名字在上述末高处生效，且**从起边到 $s$ 的前 $l$ 片没有生效记录**。后一个检验按 765 第 1 节的分配，在旧拼图上做。

令 $Z_k$ 为全部允许使用的 $l$ 中，两侧实际正起步开弦共同穿越名单的最大总权。没有可用者计零。

**定理 1。** 使用 763 的状态、权重和余量分布，令 $d=2k+a+20$。则
$$
               \boxed{\displaystyle
   \mathbb E e^{Z_k/(2+2dD\lambda^{-b})}\le 2(k+1).}                \tag{1}
$$
不要求两侧读到目标以后还有哪几张共同支撑，不给读取规则这条内线或它的底面。

<a id="cone"></a>

## 2　一个名字只有相邻几次机会

在原表上固定一个名字，设它与 $l_1<l_2$ 都能配合。使用从 $t$ 穿过第一条目标线到该名字的直段。由于终点在第二条目标线之后，这条直段也经过第二条目标线，在此前穿过每一只完整片。两条外射线之间的区域是凸的。

在这段上，直到第二条目标线，原拼图和 $H$ 一致。确实两者在第一条以前相同。每次实际换面处必须取同一个低支撑。若中途提前换面，就会有未列出的实际接触。若不随原图换面，则右侧紧邻处原来的较低支撑严格落入 $(F,H)$，与条件 3 矛盾。全程各片在该内线上都有正长，故
$$
                              l_2-l_1\le k .                     \tag{2}
$$

按 $l$ 模 $k+1$ 分组。在一组内，每个名字只供一个目标。固定 $T$，按名单权从大到小选可用目标，再在它的合格名字中取第一个。给所选名字增加 $bq$ 的余量，原选择不变。事实上它的投影在本目标之前没有出现，故本目标仍可用。别的目标不能因它新获末点见证，原先已有的阻挡也不会减少。名字次序不变。

因此对正阶 $q$ 的计数，可以像 763 第 2 节那样要求所选名字的余量多出 $bq$，损失至多 $\lambda^{-bq}$。直接看，固定 $T$ 和选中的目标及名字，增加这一坐标是单射，像仍选同一对，几何分布把每份概率乘以 $\lambda^{bq}$。这不要求选中事件只看该坐标的一次比较。

<a id="trace"></a>

## 3　放回后沿内线数旧支撑

向所选名单放回非空的 $J$。第 2 节取 $q\ge |J|$。先照 765 第 2 节报告至多五张。其余情形，新的完整片已经盖过 $s$。凡碰 $s$ 的片都来自 $J$，新高度在 $s$ 上严格低于 $H$。任何保留的旧片要么是缩短的原前 $l$ 片之一，要么两侧区间均严格起于 $s$ 之后。前一类整个落在原片上。

仍用 765 第 3 节的两个信号，即生效记录和其他实际接触。若有信号，取最早的完整片及其前 $k+2$ 片、后一片，另列触发信号的来源或接触面。再列新公共前缀的末 $k+4$ 张。总数在 $d$ 以内。

若信号出现在 $s$ 以前的保留旧片，765 第 3 节的接触论证给出一张放回者。这里原前 $l$ 片全无生效记录，所以在未变高度处新生效也必有新增来源。若信号片来自 $J$ 更直接。

现在由 $s$ 沿作证直段往后走。在首次出现实际接触信号以前，只要新完整片还覆盖这条线，就有
$$
                             F<U'\le H .                          \tag{3}
$$
从起边开始，新图在内线上连续凹。在到达 $s$ 时，下界由 765 的首次取等论证给出。更一般地，若首次降到 $F$，取紧接该点**以前**给出 $F$ 的一张旧支撑。它在该点取等。若没有额外接触，它必须是该点的拼图支撑之一。新图在换面处取低者，所以在左侧紧邻处不高于这张支撑，和此前严格高于 $F$ 矛盾。底面本身在接触点换面也无妨。有限张实际面和连续性保证能取这样一张单侧支撑。

对于上界，从 $s$ 处的严格不等式出发，若将首次出现严格超过 $H$ 的开段，取其左端。在该点紧接**以后**给出 $H$ 的一张旧支撑在那里也取等。若没有额外接触，它必须是新图支撑之一，故新图在右侧不高于它，矛盾。这证明 (3)。

在严格间隙内没有旧面。故过了 $s$，到末点、首次信号、完整片用尽三者之早者为止，所有有正长的保留旧片只能沿 $H$，总共至多 $k$ 张。这里用同一标号在公共字中只出现一次。若信号先到，在本片或前 $k+2$ 片中必有新增者；若完整片先用尽，用公共前缀末尾即可；若走到 $w_v$ 仍无信号，由 (3) 和余量保证，原末点在新高度仍生效，矛盾。

读取候选只用新表。按 763 逐次删除，同一组给出指数矩至多二，再对 $k+1$ 组求和，即得 (1)。$\square$

<a id="exit"></a>

## 4　直段可以走到外射线即止

有一个无需截点的版本。对某个 $l$，从 $t$ 穿过 $s$ 后，上述直段走到一条外射线，在此与该射线横交。设交点处的 $[F,H]$ 对相应侧图是固定的终止位置，或在所有本次允许的放回后都不能处于正在读取的上沿开段及内部换面处。则这些 $l$ 的同向名单最大值在 (1) 中可用 $b=0$，右侧用二，且无需检查任何生效记录。

只取实际接触作信号。若完整片一直覆盖到横交点，沿内线由 (3) 取极限。极限允许与底高相等，这解释了条件中的闭段。若末端恰在公共前缀的最后接线，仍在内部换面处，故也已排除。其余情形与第 3 节相同。读法不需知道哪一条外射线先停。

例如从固定直接带沿投影原边取直段，若穿出一条侧扫描线时，旧竖列全在这条原边发出的贯穿竖切中，就可以在此截止。此项要求真正有竖切，单有两条投影直线相交不足以应用。

<a id="english"></a>

## English proof

### An interior trace can continue after the common word ends

Use the fixed pair of charts of Note 765. Each name has a fixed projected position, at most $a$ sources and an independent geometric reserve. Its threshold is defined for a specified upper height. At unchanged height the threshold cannot decrease unless a source is inserted. At unchanged height or on lowering it into an old open gap, a finite threshold increases by at most $b|J|$. The vertical rank and deletion costs of Note 764 are examples.

For fixed states call a common join $s$ of index $l$ compatible with a name $v$ if the following hold, for a fixed integer $k\ge1$.

1. The first $l$ panels meet the actual contact condition of Note 765.
2. A straight segment from the relative interior of $t$ crosses the relative interior of $s$ and continues to the position $w_v$ strictly beyond $s$, staying between the lateral rays.
3. The segment has continuous old upper and lower heights $H>F$, attained by actual observed or fixed faces, with no old face strictly between them. Up to $s$ the upper height agrees with the joined graph. Beyond $s$ it uses at most $k$ old supports and is piecewise affine. Away from the initial point only its own support touches an ordinary point of $H$, and only the two consecutive supports touch an ordinary switch, where the lower one is taken. Allow additional contacts at the terminal point.

Among witnesses for a given pair choose one minimizing the terminal threshold, with fixed tie breaking. There are finitely many heights. Discard infinite minima. To use $l$ require an active compatible name at its witness height and **no active post on the first $l$ panels**, with positions assigned as in Note 765.

**Theorem 1.** Let $Z_k$ be the maximum weight of the common positive-start crossings on both lateral chords at usable joins, or zero for an empty choice. Under the hypotheses of Note 763, for $d=2k+a+20$,
$$
          \mathbb E e^{Z_k/(2+2dD\lambda^{-b})}\le2(k+1).
$$
The decoder does not receive the interior trace, its floor or a common continuation of the lateral words.

### Opportunities for the same name

If a name works geometrically for $l_1<l_2$, follow the first witnessing segment. Its endpoint lies strictly beyond the second join, so it traverses every intervening full panel. The segment and the second strip stay between the two rays. On this segment the old joined graph through the second join agrees with $H$. They agree up to the first join. An earlier switch would be an extra actual contact. Failing to follow a prescribed switch would put the lowered support strictly inside $(F,H)$ immediately afterwards. Thus $l_2-l_1\le k$, since each intervening support occurs for positive length.

Split the indices modulo $k+1$. Within one class a name serves at most one target. Choose the heaviest usable target by a fixed order, then its first eligible active name. Increasing the chosen reserve by $bq$ preserves the choice. Its position is beyond this target, hence cannot block it, and cannot give another target in the class a new witness. All old obstructions persist. For fixed states the increase is therefore injective on the cases with a choice, as the image selects the same pair. It multiplies the probability by $\lambda^{bq}$. This proves the reserve comparison required for the order-$q$ count of Note 763.

### Counting the surviving old panels

Insert any nonempty subset $J$ of the chosen crossing list, with the reserve increased as above for $q\ge |J|$. Report the first five candidates of Note 765, Section 2. In the remaining case the new complete panels cover the strip through $s$. All panels meeting $s$ are inserted, with new height strictly below $H$ on $s$. Retained old panels either lie in their old panels among the first $l$ or start strictly beyond $s$ on both sides.

Use the first active post or extra actual contact as in Note 765, Section 3. Report the first signaling panel, the preceding $k+2$ labels and its successor, together with the chosen sources or contacting face. Also report the last $k+4$ letters of the new common prefix. These reports use at most $d$ labels.

A signal on a retained panel before $s$ succeeds by the contact argument of Note 765 or by an inserted source, since there were no active posts through $s$. An inserted signaling panel succeeds directly.

Follow the witness beyond $s$. Until an extra actual contact occurs and as long as the new panels continue, we have
$$
                                F<U'\le H .
$$
For the lower inequality one may start at $t$. At a first equality with $F$ take an old floor support valid immediately to the **left**. It is active at equality. Without an extra contact it must be a support of the new graph there. The new graph takes the lower side of any switch, hence immediately to the left is at most that support, contradicting the previous strict inequality. Finiteness and continuity give the one-sided support even at a change of floor. For the upper inequality start strictly below $H$ at $s$. At the left endpoint of a first interval strictly above $H$ take the old upper support valid immediately to the **right**. Without an extra contact it must support the new graph there, precluding the strict inequality on the right.

Every retained support used for positive length beyond $s$ before the terminal point, first signal or exhaustion of the complete panels must thus follow $H$. There are at most $k$ such letters since a support cannot recur in the common word. If a signal occurs first, the panel or the preceding $k+2$ labels include an insertion. If the complete panels run out, the suffix suffices. Reaching the terminal position without a signal is impossible since the extra reserve keeps the post active at the new height.

The decoder uses only the result. Apply Note 763 within each residue class and sum the exponential moments. $\square$

### A trace ending on a lateral ray

There is also a version without posts. Suppose the segment crosses $s$ and ends in a transverse meeting with one lateral ray. Require the closed interval $[F,H]$ there to be excluded from the forward upper graph at interior abscissae, including switches, after every allowed nonempty insertion. For the maximum over joins admitting such a trace one may take $b=0$, right side two and no post tests.

Use only contact signals. If the complete panels extend to the exit point, continuity from the interior gives a height in $[F,H]$, which is excluded. The final join of the complete panels is still an interior switch. Otherwise the same termination and contact arguments apply. A persistent cut across the whole old vertical interval, for example from a fixed direct strip, supplies the exclusion. A projected crossing alone does not.
