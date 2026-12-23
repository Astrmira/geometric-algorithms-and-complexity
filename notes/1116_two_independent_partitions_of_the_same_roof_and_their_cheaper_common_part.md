# 1116　两套互不对齐的行分段，一次取低只让少数旧片进入内层

2026-12-23 UTC · [原拼接图](936_counting_actual_pairs_once_in_a_whole_blue_merge.md#cost) · [沿蓝线的包含](1067_three_intervals_survive_and_a_moving_side_never_crosses_an_old_seam.md#test) · [按出口分行](1109_selecting_whole_rows_at_actual_exits_and_controlling_the_inner_graph.md#main) · [直线上的两段](1110_a_linear_arrangement_price_for_any_disjoint_complete_roof_layers.md#incidence) · [English proof](#english)

<a id="main"></a>

## 1　第二次分段不必沿第一次的端点

设完整矩形 $K$ 上有凹折面 $U$，每条蓝线横贯全宽且沿线仿射。任意两条蓝线间记四角上凸壳图为 $V_J$，原矩形的相应图为 $V$。给任意两套将整行分段的方案 $\mathcal L,\mathcal J$，分别有 $h$ 段、$1+b$ 段。定义
$$
   F|_L=V_L\ (L\in\mathcal L),\qquad
   G|_J=V_J\ (J\in\mathcal J),\qquad
   H=\min(F,G).
$$
应用时第一套为蓝批原叶，第二套才从实际出口构造。三个图均在 $V$ 和 $U$ 之间且凹，后者因每一拼接处取真值且取低保凹。

**定理 1。** 体积 $[V,F]$ 可分为内层 $[V,H]$ 和各段中 $G<F$ 的上部 $[G,F]$。只取正体积。内层沿 $V$ 的对角线分至多两个凸父体。上部逐段沿 $G$ 的对角线分，每段至多两个凸父体。有下述三项估计。

1. 内层父体面数合计 $O(1+b)$，与 $h$ 无关。$b=0$ 时没有内层正体积。
2. 上部面数合计 $O(h+1+b)$。任一直段在上部各父体的开部最多出现四次，在内层至多两次。
3. 用 $a_C$ 记进入父体开部的非真三角形权和，$s_C$ 为其实际凸截面顶点数的加权和。对上部有
$$
        \sum_{C\ {\rm 上部}}(a_C+s_C)
                       \le C_0\left(x_K+\sum_{L\in\mathcal L}
                                              \omega(V_L)\right).       \tag{1}
$$
这里 $x_K$ 和 $\omega$ 如 1114、1115。允许闭接触的右端。无需将一张很长的旧叶片按经过的新段数复制。

<a id="facets"></a>

## 2　只有被新端截开的旧叶可能压低内层

若 $L\subseteq J$，则在 $L$ 上有 $V_L\ge V_J$。在 $J$ 中仅将 $L$ 处的 $U$ 换成 $V_L$，接缝处取真值，所以所得图仍凹并保留 $J$ 四角，故支配 $V_J$。不能仅凭两图凹和四角比较得出此结论。

这样，在 $H$ 的上边界上，除 $G$ 的面外，只需要那些内部被 $\mathcal J$ 的新端截开的旧叶 $L$ 提供 $F$ 的面。若其余处取等，可用 $G$ 自己的面。被截开的旧叶至多 $b$ 张。每张只有两个面，每个仿射支撑在凹图上只给一个凸取等区，故内层面数如称。$b=0$ 时 $G=V$。在上部，一段 $J$ 中用 $O(1+\#\{L:L^\circ\cap J^\circ\ne\varnothing\})$ 个面即够。两份有序分段的公共细分至多 $h+b$ 段，给出总数。

对一直段，限制投影在开矩形内，严格低于 $F$ 的部分是区间，删掉不高于 $G$ 的一个区间即得上部。每道新分界上 $G=U\ge F$，故余下至多两个分支，各在一个 $J$ 中。每段的对角线至多再截一次。内层本来至多两只凸体，得到第 2 项。这里不要求直段是两个标签的交线。

<a id="labels"></a>

## 3　把实际截面数留在旧叶上

取上部父体的开部命中点。对应的原片高度 $P$ 在该处满足 $V_J<P<F$。取 $V_J$ 在此处达到的仿射上支撑 $l$。由于 $P-l$ 在一点为正，在 $J$ 的四个角至少有一处为正。向该角走，沿途始终有 $P>l\ge V_J$，而角上 $V_J=U\ge F$。只要继续留在原片上就必到达 $F$。否则先遇到实际原边。可在投影开部取得命中，沿路不必留在原对角线的一侧。整段仍在同一只 $J$ 内。

遇原边的情形由第 2 项的直段论证按每条原边常数次支付，也可先不分对角线。若只在离开时同时碰到 $F$，优先按上图命中。其余情形给一处实际的 $F$ 接触且该处 $F>G$。固定一张原片及一只旧叶的一个仿射面片。二者的闭交是空、一个点或一直段。没有非真的平面与它重合时，交段上严格高于 $G$ 的部分至多两段，仍不能跨越新分界。因此它只能给至多两个 $J$ 供这样的位置。同一 $J$ 只有两父体。由此给出 (1) 中的 $a_C$ 估计。

截面顶点数按截面边数计。原片自身三边、投影侧边和下图约束给每次进入至多常数条边。其余边在 $F$ 上。对固定原片、旧叶面重复上段的论证。父体的开截面达到上图时，若 $F=G$，需另作如下处理。

<a id="limit"></a>

## 4　不在零厚部分重复计数

可先在每只满维凸父体内作等比内缩，中心取内点，比例趋于一。选各内缩比和后续小扰动，使各截面顶点的常规计数适用。为避免不同内缩中心让同一条直段变成不同直段，先固定原片和旧叶面片，看未经内缩的极限位置。凡在任意充分小内缩下仍在对应面的交点，极限必在原面片上且不低于 $G$。若来自上部的第 $J$ 段，则极限投影在闭 $J$ 中。

沿旧面片上的实际交段，高度减 $G$ 是凸函数。其非负部至多两段，必须处理跨过 $G=F$ 的新分界。实际交段在新分界上只能于 $F=U$ 处达到非负。若该线穿过旧叶内部，则因原叶至少含两行且内折严格，由 1106 第 2 节知其开横线处处 $F<U$。若是旧叶端，则是这个旧面片自身的边。故就同一旧叶面片而言，非负段不能穿越任何内部新分界。红侧上的交点同样有严格折角，故也不能借角穿越。旧叶的两个端点至多再涉及相邻段。这样即使只作闭比较，固定的一张实际片和一个旧面也只给常数个 $J$。若旧叶仅一行，内部没有新分界。若允许共面，此时按整个叶计也只有常数段。

一般位置下两行以上的四角图面不能与另一非真标签整面重合，除非出现由共用支撑强制的关联。所需结论也可直接对这种关联处理。同面时一张片 $T_i$ 必须是定义标号之一。在 $V_L$ 一个三角形的三个角中，有两角同在一条红侧，另一角在相对红侧。若该标号为前一红侧墙主，它的平面与竖墙相交仅在其原边支撑线上，不能同时含此侧两个不同的普通换面点，见下段。若为另一墙主，交换两侧，任一普通换面点也不能落在其墙主的原边支撑线上。其余四角由真面和墙主以外不再有非真支撑。给定三角形的原边支撑线并不因观察时刻而改变。

具体地，在任一普通换面处，若真定义面不含墙主，一般位置排除该原边的支撑线与两真面的交线相交。若包含墙主，实际换面就在墙主原边上，违反闭层回避。外框同样可选一般。故共面不会造成次数增加。最终截面边的计数亦可只用实际承载开面的支撑，先去掉冗余约束。每个上图面在相应凸父体中只给一条截面边。内缩足够小时，原不相交的闭集不会产生新关联，且不进入原开体的标签不必参与该体的内缩切割。这样证明了 (1) 在 1034 所用极限下的版本。$\square$

<a id="english"></a>

## English proof

Two unrelated partitions of the same ordered rows give two concave graphs $F,G$ made of four-corner upper hulls. If an old leaf lies in a new interval its graph dominates the graph of that interval, by regluing the true roof outside the leaf. Thus the inner roof $\min(F,G)$ only needs the new facets and the old leaves actually split by new dividers. Its size is linear in the number of new intervals. The upper pieces between $G$ and $F$ use linear total complexity in the sum of the two sizes.

A segment strictly below $F$ and above $G$ has at most two components and cannot cross a new divider. Splitting each lower diagonal gives at most four visits. For a face entering such a piece move toward a corner where its height exceeds an affine support of the lower graph. This reaches either a physical rim or an old upper facet. On that facet the actual trace is a segment. Its part at or above $G$ cannot cross any interior new divider, since the old facet is strictly below the real roof there. The nonnegative set consists of at most two intervals. This pays the entering labels and all upper section sides, including incidences surviving a limit of inner approximations. Other section sides cost a constant per entering label.
