# 605　按内核费用立墙，把截停位置接到早墙的内核

2026-12-18 · [English proof](#english) · [通道内核](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#main) · [直接墙及延长](268_cuttings_from_the_channels_met_by_input_edges.md#first) · [两侧插值](343_straight_pairs_in_the_actual_wall_graph.md#main)

<a id="main"></a>

## 1　每条通道单独排序

给三维一般位置的 $n$ 张三角形，$1\le r\le n$，$p=r/n$。各标签独立以概率 $p$ 作为真面 $R$，另以概率 $p$ 独立抽取 $U$，只用它们的原边。使用 $R\cup U$ 的全部原边。对每条使用的 $e$，在 $P_e$ 中略去自身标签，按 [604 第 4 节](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#space) 的同标签标记作表。表中直接用全部 $R$ 真截段和全部 $U$ 原边的截点，故端点竖切已包括两类边。取与 $e$ 有开接触的每条通道 $D$。以下把 $(e,D)$ 简记为 $D$，不同支撑的通道分别计。

在 604 的 $w_D$ 中，另计开通道内有自由端点的所有未选段，重复的标签去重，记新名单为 $L_D$，$d_D=1+|L_D|$。自身标签由加一支付。由 604 式 (3) 与该文自由端点估计，对某绝对 $c>0$，
$$
                   \mathbb E\sum_D e^{cp d_D}=O(r^2).           \tag{1}
$$

沿 $e\cap D$ 的开投影 $J_D$ 预留整列作为直接墙。**按 $d_D$ 递增**排列所有通道，自行打破并列。按此顺序从 $J_D$ 的两端向外延长至通道终点或最先遇到的已有墙，遇阻即止。只把严格在 $J_D$ 外侧、有正长度交叠的竖列当作截停。所有直接墙一开始就在。只在延长部分之间的接触处使用上述费用次序。

**引理 1。** 此规则得到凸格分割。每个两延长部的截停点有唯一的后墙和早墙，按后墙计至多两处。直接部分的相接和直接部分提供的阻挡合计为 $O(1+|R\cup U|^2)$ 处。

按 268 的局部证明。若过 $P_e,P_f$ 的交线，在一个真空隙中有原边点，则从该点竖切的直接墙在该层贯穿。即使只把 $f$ 作为额外标记，$P_f$ 中的通道横过 $f$ 的这一点，故该层左右都有直接墙。若同一层也有 $e$ 的原边点，竖切可能使两条通道都在此处分开；此时对每条边分别看左右短段，两段都在各自的直接部分。若真面只在竖线上截止，取所查一般高度与原边点之间没有别的真面的那一条边。相邻原边的公共顶点在本标签的两个表中都不另触发端点切缝，两边均向外延长，外侧没有第三支撑能恰在此点截停。

若没有直接墙，通道不能凭空在正厚处结束。一个延长部被另一延长部截停时，后者在此贯穿，不受更晚次序影响。故在任何两墙交线的一般高度至少一张局部完整截面存在。真面边界已由直接墙封住，三支撑共点和全局凸性同 268。直接相接处按两边固定的投影交点计，含其中一条边的真实点的相邻空隙只有常数个。公共顶点列只用紧邻该顶点的实际直接部分。两延长部之间的截停每侧最多一次。$\square$

<a id="join"></a>

## 2　先把早墙内核接进来

只看两延长部的截停，写 $D$ 为后墙，$F$ 为早墙，$q$ 为投影交点，$I$ 为所在开真空隙。若在原边共同顶点的同一竖线上另有远处的相遇，也按所在的开空隙分别处理。所查高度层没有实际边点，两通道在交线上给同一闭截面 $\overline I$。记
$$
                A=K_D\cap\pi^{-1}(q),\qquad
                B=K_F\cap\pi^{-1}(q).
$$
取竖线段 $[A,B]$ 为两者的凸包。把后墙内核在实际保留区间中截短，再加入 $B$ 取凸包，记所得为 $P_{D,F}$。这是在单个支撑平面中的常复杂度凸多边形，允许退化。定义 $Z(D,F)$ 为经过 $[A,B]$ 而不在两份名单、也非两边自身标签的未选真面数。

**定理 2。** 令 $w(P)$ 为遇到 $P$ 的非 $R$ 标签数。则
$$
                w(P_{D,F})\le 2d_D+ Z(D,F).                    \tag{2}
$$
对每个固定 $s\ge1$，有
$$
  \mathbb E\sum_{D,F} (1+p\,w(P_{D,F}))^s
       \le O_s(r^2)+O_s\!\left(\mathbb E\sum_{D,F}(p Z(D,F))^s\right). \tag{3}
$$

**证明。** 两名单和自身至多 $d_D+d_F\le2d_D$。考虑名单以外的 $T$。若其截段进了扩大的内核，因 $D$ 内无本段的自由端点，支撑线穿过扩大的部分就必须也截到加入的竖列或旧核。具体地，开通道凸，遇到其开部的段与整条支撑直线在那里给出同一截集，且闭部的额外切触只能在真界折点、共线或端点落在边界时发生。真实竖切的端点所在列已在旧核，退化端也已在其中。旧核不遇该段。若支撑在 $B$ 给另一侧的符号或零，则 $[A,B]$ 必遇该段。只在截停新侧边接触时直接使用这条新侧边。故 (2) 成立。每条后墙至多使用两次，(1) 给出 (3)。$\square$

<a id="opposite"></a>

## 3　余项必须同时在两张切片上返回

任何计入 $Z(D,F)$ 的 $T$ 都给出以下严格位置关系。必要时上下翻转。

* $A$ 严格低于 $T$，$B$ 严格高于 $T$，$T$ 穿过两者之间的开段。
* 在 $D$ 中，$T$ 的开弦两次都在上界横穿，且横标分别在 $q$ 的两侧。在 $F$ 中，它两次都在下界横穿，横标也在 $q$ 两侧。
* 在真面 $T$ 自身的平面内，所得两条弦在内部横穿，开部都避开 $R$。四个端点用的是四张两两不同的真支撑。外框没有进入输入内部，故这里用的支撑均来自 $R$。

第一项由两个闭区间都未被碰到。第二项用 $K_D$ 和 $K_F$ 在两端都含完整列。以 $D$ 为例，沿 $K_D$ 的任意连续纵值选择，从 $q$ 向左右走，均须先遇真界才会离开通道。没有内端，没有碰到核，且截段始终高于所选纵值，故只能从上界出去。第三项由两个竖直平面的横截和直线不能两次横过同一真支撑得到。还需排除两条弦共用支撑。若 $H_j$ 支撑第一条弦的一端，把它的仿射函数延长到 $q$。在该端内侧有 $H_j>H_T$，沿此直线不可能第二次取等，故 $H_j(q)>H_T(q)$。另一条弦两端各要求相反的严格不等式，即使 $q$ 不在 $T_j$ 的投影中也如此。故四张支撑不同。

(3) 估计的是**局部接到早墙原核**的费用。没有把早墙自己在别处改动所引起的高度变化传给后墙，也没有给整列 $\overline I$ 收费。若要求最终高度跨多次截停递归相容，仍需另证。

<a id="english"></a>

## English proof

In the generic spatial setting, let $p=r/n$, take two independent label samples $R,U$ at rate $p$, and use only the edges of $U$ in addition to the real triangles of $R$. For each participating edge, omit its own label in its vertical plane. Use [604](604_uncut_slice_channels_have_affine_cores_with_exponential_conflict_tails.md#english) with all endpoint marks from $U$. Treat each channel $D$ meeting the edge as a separate wall. Its list $L_D$ contains all absent labels meeting $K_D$ or having a free endpoint inside $D$. Write $d_D=1+|L_D|$, allowing one for the omitted label. The preceding estimates give
$$
                         \mathbb E\sum_D e^{cp d_D}=O(r^2).
$$

Reserve the full direct part of each wall over the open projection of its contact with the edge. In nondecreasing order of $d_D$, breaking ties arbitrarily, extend to either side up to the end of the channel or the first existing wall with positive overlap strictly outside the direct part. All direct parts are present from the outset.

This yields convex cells. Indeed, in a gap with an actual edge point the corresponding direct wall is locally complete at a general height of the incident gap. This applies to a mark as well. If both edges occur in that gap, each may split the other's channel, but the two short pieces on either side of each edge point are still direct. With a real triangle ending there, use the edge with no intervening real surface up to the test height. At a common vertex of two edges of the same label their own tables omit this label, so the incident pieces extend across the vertex with no third support stopping them. Away from direct pieces, a channel cannot end at positive thickness without a vertical coming from an edge point. Where a later extension stops against an earlier one, the latter continues. Hence on every intersection line the required full local section is present. The three-support and global convexity arguments of [268](268_cuttings_from_the_channels_met_by_input_edges.md#first) apply. Contacts involving direct parts cost $O(1+|R\cup U|^2)$, since only constantly many gaps are incident to the actual heights at each fixed projected edge crossing. Each later channel has at most two stops against earlier extensions.

At such an extension stop let $D$ be the later channel, $F$ the earlier one, $q$ the projected crossing, and $I$ the open real gap there. Count distinct gaps separately. There is no actual edge point incident to this layer, so the two original channels give the same closed section $\overline I$. Let $A,B$ be the sections of $K_D,K_F$ there, and $[A,B]$ their convex hull. Restrict $K_D$ to its retained horizontal interval and take the convex hull with $B$ to obtain $P_{D,F}$. Define $Z(D,F)$ to count absent triangles meeting $[A,B]$ outside the two lists and the two edge labels. Then
$$
 w(P_{D,F})\le 2d_D+Z(D,F),\qquad
 \mathbb E\sum_{D,F}(1+p w(P_{D,F}))^s
       \le O_s(r^2)+O_s\left(\mathbb E\sum_{D,F}(pZ(D,F))^s\right)
$$
for every fixed $s\ge1$, where $w$ counts non-$R$ triangles.

Indeed the lists and own labels cost at most $d_D+d_F\le2d_D$. Outside these lists, a trace entering the open channel agrees with its full line there, since it has no free endpoint in the channel. If it hits the enlarged hull and misses the original one, the new section must reach the line or go to the other side. Thus the trace hits $[A,B]$. Contact solely on a new vertical side is covered by that side. Original end sections were already included, and exterior tangencies at true kinks, endpoints on true boundaries and coincidences are excluded by genericity. Summing uses at most two charges per later wall.

Every triangle $T$ charged to $Z$ strictly separates $A$ from $B$. Say $A$ is below it. Follow its trace from $q$ in both directions. The core has a continuous height selection and contains the entire terminal columns. The trace cannot end inside or touch the core, so it exits through the ceiling on both sides of $q$. In $F$ it exits twice through the floor. These two chords cross in their relative interiors in the plane of $T$ and their open parts avoid $R$. Each chord meets two distinct real supports, since it cannot meet the same line twice and the outer frame is disjoint from the input. All four supports are distinct. A support of a ceiling exit satisfies $H_j>H_T$ just inside the exit and hence at $q$ by affine continuation on that line. This uses the extended affine function even if its triangle does not project over $q$. A floor exit requires the opposite strict inequality.

The estimate joins to the original core of the earlier wall locally. It does not bound the entire real column or propagate changes of heights through chains of earlier stops.
