# 941　减真面后沿旧带格找回一堵墙

2026-12-23 · [条格和带格](616_compressing_parallel_chords_between_zero_thickness_sides.md#bands) · [投影保持](780_single_round_transverse_cuts_and_clipped_four_sided_strips.md#chord) · [小格使用次数](729_reading_both_ends_across_parallel_subdivisions_of_a_trapezoid.md#strips) · [恢复的直接墙](782_two_independent_reserves_and_direct_signals_at_corners.md#two) · [English proof](#english)

<a id="main"></a>

## 1　要找的是格的侧面，不是该侧面上每一道端线

用 782 的分割 $\mathcal Q_3$，按 770 §3 同时减少真面和纯标记，得 $T_*$。$A$ 不动，全部横切与直接墙的几何余量 $K,J$ 也不动。大格指原输出，小格指 $T_*$ 上的输出。本文只计下列两种任务。

* 一只切开格 $Q$ 的一排，给出一条横侧 $H$，即在 $x=c$ 上的红侧。该排的真折线从 $H$ 到另一条红侧。只要求找回这条横侧。
* 一只带格 $Q$，给出任一条直接侧 $H$。两条收缩边分别在两条空间直线上。上、下端分开，所用方向有一条从一侧通到另一侧的普通真折线。允许这个带格只是两道恢复墙之间的子带。

切开格的任务区域是该排开投影内的全部开高度。带格取全格开部。每格任务数有绝对界，切开格在这里按 621 的排计，不按排中被选的线计。记任务为 $\sigma$。

**引理 1。** 每个任务有一个成功事件，只须保留常数份原状态，条件于大表有统一正概率。在成功时可标出一批小格 $\mathcal D_\sigma$，满足以下结论。

1. 任务区域的开部除小格边界外都落在这些小格中。进入任务区域的原三角形边有相对开段进入其中某一只小格。
2. 同时对全部成功任务，逐表有
$$
               \sum_{\sigma\ {\rm 成功}}|\mathcal D_\sigma|
                       \le C|\mathcal Q_3(T_*)|.                   \tag{1}
$$
3. 给定任一所标小格和整数 $s\ge|\mathcal D_\sigma|$，只从小表能列出 $O((1+s)^2)$ 个候选，含所需墙的支撑、所用岸、沿它起步的一个端点及该处紧靠内侧的上下支撑。可用它们固定一条足够近的内侧平行截线，从一头扫到另一头。这里不要求小格直接报告旧排的端线身份。

下、上支撑只须在起步后的第一个开片上读。投影角处有常数张可能入射时全部试。以下采用 729 的一般位置及有限个单侧微移。开侧面上避开一切输出顶点的实际面面相交在所需微移下持续。横侧任务实际只需该排在墙上的部分，但允许从同一格整条直边的一头开始。

<a id="cut"></a>

## 2　平行细分

对切开格保留 780 定理 1 的投影见证，再保留所需墙的角列、该角内侧所用的真支撑。若投影角是新增切口端点，用 780 §4。取排的两道真终端中在另一侧离 $x=c$ 最远者，保住两张真定义面。这条直弦的横标区间覆盖整排，原因是四边形的另外两角在 $x=c$。取所有横标与排内部有正长重合的小条。它们在相应区间上占满旧格的全部开投影，开高度包含原开高度。该折线上紧靠旧屋面的内侧高度仍在小格中，真定义面又限制该处的高度。因此每个小条上至少有一点的上沿不动。下端同理。

这给出 (1) 的本部分。确实，若两只大格都使用同一小格，它们都在小格整个开投影上有非空开高度。这两段开高度不交，连通性使上下次序固定。下面的大格在任何开投影点上的上高都不能等于小格上高。这里取 729 引理 3 的证明，每只大格只另乘常数个排。折线端点在新横切上的情形可在开小条内另取一点。

说明从小条向横侧找路的细节。每次只过一道与 $x=c$ 平行的侧面，取侧投影内部避开一切原边投影、真换面、墙的交点及角的一个纵坐标，在该处取正厚开高度中的一点。要求跨越的是旧格内部的人工分界。这里小格两边的开高度相同。事实上，真障碍在这个一般纵坐标处要么在两岸都在，要么都不在；填满的直接墙不与横侧共面。竖直整截面分割不改开列高度。两岸各包含同一个非空旧开列，故是同一对相邻真高度。由此小表唯一给出下一小条。若最后一条的横侧是旧目标侧，报告其两个投影端及内侧支撑，不必真的跨过它。向两向各试 $s$ 步即可。不知道正确停止时把所有可能终点列出。

<a id="band"></a>

## 3　带格内可能多出两种切口

在旧带的两条零厚边上保留定义它们的上下真支撑，在两直接侧保留原边及所需两端收缩支撑。还要保证两侧不被小表重新并掉。这里分来源核对。

* 带的外侧来自启用的直接间隙或非条格旁的外露间隙。用 617 §2–3、771 §2 的原启用或外露见证。若出现新的横墙接入，改由启用留下。
* 原条格被横切后外露的一侧，用 780 §4 保留一刀。新横墙使对岸改成非条格时按上一条处理。
* 由直接检验恢复的一侧按 772 §2 和 782 §2，保留一份费用的下端证据、生效高度、相邻间隙支撑及收缩对。固定余量时，减表不使该名字的费用或该高度的闭列秩增加。它如仍在待合并的带中，原检验仍恢复该墙。若它已经启用或成了分界，本来就没有并掉。

以下说明旧投影如何分块。先用 616 的填满直接墙，暂不合并。旧带开部能遇到的小表直接墙必是旧的内部整截面的一部分，因为直接覆盖只减。每个留下的原边有同样的填满带。该墙原来跨两条零厚边，保留的两对真支撑仍使两头收缩，墙在旧带内部的开列上不缺任何高度。因此留下的是**整道**从一条零厚边到另一条的弦。顺序不变，两两不交。

任意相邻两道留下的弦之间，原来合并过的直接墙已没有剩下的。此时和 780 §4 中的被切条格相同，新进入的辅助横墙在旧开部内沿一整个横截面继续。它不能停在中间，因为中间既无真障碍也无填满直接墙。若这块被切开，小表的投影片正是当前四边形在若干相继横标区间的限制。确切地，当前两条直边墙都是支撑，另两条零边的真支撑在原接触高度处仍相等，迫使小格不得沿投影越出旧边。每个开条原有的全部高度仍在。内部横墙使所得格有横侧，故按非条格处理；780 追加的横截面仍平行。若未切开，则整块仍保有全部投影及开高度。未切开的几块可以按 616 合并，或按 782 再沿原有内墙分开。两侧已保留，所以不会并出旧带。

综上，小表在旧带上给出一个有序的四边形序列。每块有两条收缩边与两条直接侧。块内要么只是一只小格，要么是该块的平行横切细分。这里的有序指沿任一收缩边的先后，不要求直接侧彼此平行。取所有这些小格作 $\mathcal D_\sigma$。

<a id="walk"></a>

## 4　穿过没有收缩边的小条时不必猜测停止位置

不能声称旧带的一条固定折线穿过每个小条。若两条收缩边的横标范围不交，中间可以有许多小条与这条折线错开。

在一块里，若某个小条同收缩边有正长交，直接选这一段。否则它位于两条收缩边的横标范围之间。它的纵向截线两端在两道直接侧上，除两道横切外只见这两道直接侧。沿横标增大的方向走到**第一只出现收缩边的小条**。在到达以前，第 2 节的一般纵坐标读法唯一给出下一只。此处确实不可能中途走出当前块。四边形在最大横标处的极点是一条收缩边和一条直接侧的共同端点；两者均不平行于横切，所以最后一个正宽小条必有正长收缩边。若不作横切，整块本来就有收缩边。这里每一步都在同一块的内部相邻横侧间前进，绝不从一道直接侧上猜测对岸。

从而任一给定小格只能属于一只成功旧带。先看有正长收缩边的小格。该段不能来自人工横切或旧带内的正厚直接墙。任一使用该格的旧带都占满它的开投影，都必须在这一段收缩到相同的两张真支撑上。取避开所有端点和三面点的相对开段，真实普通交线在指定投影侧只有一个紧靠它的正厚间隙。两只大带若都占这个间隙，开部必相交。再看不含收缩边的小格。对每只使用它的旧带，刚才的唯一走法都到达同一只有收缩边的小格，故也只有一只旧带可用。由此得 (1)。该论证没有把一个开部重叠界用在单纯的闭边界接触上。

沿已找到的收缩边，按真实空间交线与指定侧，顺次列出小表中具有正长收缩边的侧区间。只列该间隙内侧的开入射。整个旧段内真实定义对都保留，故各区间覆盖旧段的开部，内部不重叠。所经过的小格数至多 $|\mathcal D_\sigma|$，垂直切口恰落在端点时取单侧极限。从所读区间向两头各走至多 $s$ 个区间，遇到每个区间端点都列出与所行收缩边相接的直接侧候选。旧侧内的一段正长墙必从正确端点发出。若端点横标上另有人工切口，取紧靠该侧的开入射。按 729 的一般位置，局部选择有常数种。保留该角的内侧上下支撑后，在这条侧上靠近角的第一处内侧扫描仍读到原高度。收缩处两端支撑在角后立即分开。原墙若为已恢复的内墙，两道收缩端也可由 772 §2 的小表恢复。整个步骤列出的候选数为 $O((1+s)^2)$ 以内，实际不需要枚举无收缩边路径的长度。

在第 2、3 节中同一原边进入开任务区域时可在开部取相对开段。该原边属于未入样者。它不落在小表任何壁面或真支撑内，因而可避开有限条分界。切开格的相应小条或带格的相应小格收到了这条边。三项结论均已证明。$\square$

<a id="price"></a>

## 5　让入格原边给出检验线

给定成功与否以前的大表，给每个任务 $\sigma$ 记 $I_\sigma$ 为有原边进入任务区域的非真标签集。每张只带 $p$，因为开格避开所有 $L$ 的原边。用 $H$ 的内侧微移，扫整条侧面内侧的正厚间隙。令 $D_{\sigma i}$ 为与 $i$ 的延长线在该开间隙内实际横穿的其他非真段权之和，无截线者取零。令
$$
                   R_\sigma=\sum_{i\in I_\sigma}pD_{\sigma i}.
$$
则
$$
                   \mathbb E\sum_\sigma e^{c\sqrt{R_\sigma}}=O(N).     \tag{2}
$$

**证明。** 先有 $\mathbb E\sum_\sigma e^{c p|I_\sigma|}=O(N)$，用 780、782 的纯标记保持和 619 的补回，或对带用 772 §4。对 $T_*$ 的所有小格也有 $\mathbb E\sum_P(1+p u_P)=O(N)$。这里 $u_P$ 计原边进入开部的标签。说明分布问题：小表每标签的两种入样概率为 $p/4,3p/8$，仍是 $p$ 的固定正倍数，$A$ 不动。计表长用 770、773 的同一保留下端估计，固定比例再减表后仍是 $O(p)$ 的入样率。若须缩小直接及横切余量的公比，在一开始对有限种分布统一取值。对边数，只须在小表分布上固定真面后将纯标记再减半，按 780 §3、782 §2 及 772 §4 保持该格。每个候选入边标签独立补为纯标记的概率仍至少为 $c p$。开格不含这些标记边，所以用 619 的同一证明。这里不需要小格有内部端线。

设 $s\ge1$。对每只小格 $P$，枚举引理 1 的候选及所有原边进入 $P^\circ$ 的标签 $i$。只取小表未入样者。条件于小表和全部余量，再固定 $i$ 未入样，其余状态独立。候选指定的第一对上下支撑如不在小表就略去。在候选给出的平行截线上用 939 定理 1。它不要求所遇的其他段完整，也不需要检验线的第一入隙位置。这给出绝对 $c_0>0$ 及
$$
  \mathbb E\sum_{\sigma\text{ 成功},\ |\mathcal D_\sigma|\le s}
      \sum_{i\in I_\sigma}p\,e^{c_0D_{\sigma i}}
        \le C(1+s)^2 N .                                         \tag{3}
$$
每个 $(\sigma,i)$ 只指定一个提供该边的小格。给定候选的墙、岸和开起步高度，紧靠内侧只能有一只实际格。排和方向最多另乘常数。候选检验实际只用一次上界，不能在同一格中再按选中端线的数目重复。对倾斜直接侧，扫描取内侧极限方向。若需把直侧内所有实际交点同时读到，先对有限个一般位置的墙内交点选足够小的微移，保持它们及其入射。按侧支撑与岸统一选取，靠角起步也取更小的正向偏移，避免所有非规定关联。由保留第一片的真支撑保证大、小表在起步处相同。

设 $z\ge1$，$s=\lceil\exp(\delta z)\rceil$。成功但超出长度的任务由 (1) 至多有期望 $O(N/s)$ 份。令 $U_\sigma=p|I_\sigma|$，$B_\sigma=\sum_{i\in I_\sigma} p e^{c_0D_{\sigma i}}$。其余成功任务用 (3) 估计 $\log(1+B_\sigma)>z$，取 $0<2\delta<1$ 后期望仍为 $O(Ne^{-c'z})$。用统一正成功概率转回，不在条件恢复中预看成功。由 Jensen，
$$
       c_0 R_\sigma\le U_\sigma\log(B_\sigma/U_\sigma)
                    \le U_\sigma\log(1+B_\sigma)+1/e .
$$
空和按零处理。于是得 (2)。$\square$

一个应用是两张非真面在指定侧的实际开间隙相交，且其中一张在任务区域有原边。若相交点在两张三角形的相对内部，其权积可用 (2) 的这份总价支付。该项是逐格、逐排的，需要另证出现次数。它没有按该排内每一道选中线给一份相同的指数和。

<a id="english"></a>

## English proof

For a cut cell and a run ending on a transverse side, keep the two true supports of the fold extending furthest in the transverse coordinate. It crosses every relevant small slice. The open vertical intervals of distinct old cells covering the same small projection are ordered, so at most one of them can agree with the retained upper height somewhere. A parallel artificial boundary inside the run has a unique successor on an ordinary fiber. This is the parallel-subdivision argument of Notes 729 and 780.

For a band retain the defining supports of both zero-thickness edges and the certificates for its two direct sides. The surviving internal direct walls cross the old band completely, in order. Between two successive walls only parallel cuts can be new. Untouched strips can merge, without crossing either preserved outer side. In a resulting block, a small slice missing both zero edges has a unique successor toward increasing transverse coordinate until the first slice with a zero edge. It cannot leave that block first. Such an edge fixes the ordinary wedge on the chosen side of its two true supporting planes. Two different old bands cannot use this wedge. This proves (1) even for slices far from both zero edges. Walking along the zero edge now lists the possible ends of the old band. In particular no hypothesis that a single retained fold crosses all transverse slices of a band is used.

Each actual rim entering the task enters a small open cell. For every such small incidence list the side probes up to length $s$. After conditioning on the smaller table, the reserves and the absence of the rim label, the other states remain independent. The fixed-line estimate of Note 939 bounds the weighted exponential sum by (3). The long successful tasks have expected count $O(N/s)$ by (1). Taking $s$ exponential in a small multiple of the threshold and applying Jensen with the rim weight proves (2). The charge is per run or band, not per terminal on it.
