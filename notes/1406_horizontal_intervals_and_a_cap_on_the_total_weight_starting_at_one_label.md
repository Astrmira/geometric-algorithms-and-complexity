# 1406　按起点截断同组权重，横距档只损失一次

2026-12-24 UTC · 手册第 2 问 · [竖直截面](1405_joining_records_above_a_vertical_cut_removes_the_angular_scale_charge.md#main) · [横距集中](1098_vertical_segments_at_unknown_heights_and_logarithmic_horizontal_concentration.md#lines) · [共用分割](1088_a_common_distribution_of_partitions_for_convex_sets_spanning_a_slab.md) · [English proof](#english)

<a id="main"></a>

## 1　把一个粗带分成短区间

设 $P$ 有 $n$ 个标号，横坐标互异，无三点共线。写 $k=\lceil n/R\rceil$，$T=\lceil\log_2(2R)\rceil$。给定有限粗带 $\ell<x<b$，其中有 $s\ge2$ 个按横序排列的细条。记 $L=\lceil\log_2 s\rceil$。所有分界都避开标号。

固定常数 $\delta>0,C_0\ge1$。每个紧凸集 $K$ 含一条基边 $pq$，$x_p<\ell<b<x_q$。带内选了至少 $\delta k$ 个在基边上方且属于 $K$ 的标号，每条至多 $k/(CT)$ 个。假设 $K$ 内每个三角形含少于 $h=\eta k/r$ 个输入标号。带内有一份共用随机分组，$K$ 相遇的组数期望至多 $C_0 r$。每对 $i=(u,v)$ 按 $x_u<x_v$ 定向，记 $\rho_i$ 为同组概率，$U=\sum_i\rho_i$。

**定理。** $C$ 充分大，$\eta$ 充分小，$k/r$ 充分大时，这样的任意有限族可用
$$
                 O_{\delta,C_0}\left(R^{5/4}
                       +{U r T L^2\over k^2}\right)                 \tag{1}
$$
个点刺穿。可用的常数只依赖于 $\delta,C_0$。没有按点对的斜率或角度秩分档。

在粗带左半，把 $x-\ell$ 的每个二进档均分成 $128$ 个区间，再截到左半；右半对 $b-x$ 同做。取半开边界使每个标号只有一个区间，用闭包计算长度。每段长 $w$，两头各向外延长 $100w$ 仍在粗带内。由 1098 推论 3 分别对两种正横距取门槛 $\lceil\delta k/8\rceil$、指数 $1/4$，费用 $O_\delta(R^{5/4})$。每个未命中的 $K$ 仍有至少 $\delta k/2$ 个所选标号落在至多 $A T$ 个区间，$A$ 为仅依赖 $\delta$ 的常数。以下只用这些标号。

<a id="cap"></a>

## 2　不用分割次数控制同一标号的负担

设 $g$ 为基边所在的直线。逐次观察分组，组内有 $m$ 个保留标号。保留一对 $i=(u,v)$ 的条件是 $uv$ 所在直线 $L_i$ 在 $[x_p,x_q]$ 上始终不低于 $g$。若在右端失败，则 $v$ 在三角形 $puq$ 中；若在左端失败，则 $u$ 在三角形 $pvq$ 中。两种失败合计不超过 $2hm$ 对。

取 $\alpha=\delta/(8C_0)$，$D=\alpha k/r$。只用 $m\ge D$ 的组，设 $D\ge8$、$h\le D/16$。每组有至少 $m^2/4$ 对通过，给每一通过对权重 $D/m\le1$。于是

* 每个起点付出的权重至多 $D$；
* 每组给出至少 $mD/4$，小组内标号数的期望至多 $D C_0r=\delta k/8$。

取期望得到每个 $K$ 自己的权重 $0\le \sigma_i(K)\le\rho_i$，总和至少 $\delta kD/16$，每个起点的总额仍至多 $D$。这里同一对的终点可以在另一个横距区间内。每条记录只使用起点和过两点的整条直线。

<a id="cut"></a>

## 3　两侧都有足量记录的截线

有一个短区间 $I$ 中的起点权重至少 $W=\delta kD/(16 A T)$。取 $C\ge64 A/\delta$，每个细条中的起点权重至多 $W/4$。预先对细条次序按数目平分建高至多 $L$ 的二叉树，仅统计 $I$ 内的起点。沿每次较重的一侧下降，最后的叶至多有 $W/4$，所以必有一次两个孩子各有至少 $W/(2L)$。两孩子的分界 $t$ 在 $I$ 内。

逐短区间、逐树内节点使用 1405，只对起点在该区间与节点细条内的记录收费，采用固定权 $\rho_i$。经过上述选择的 $K$ 在 $t$ 两侧各有至少 $W/(2L)$ 的通过权，满足延长后的基线及记录线条件。每一记录只在一个区间和至多 $L$ 个节点付费，无标号的区间及不在区间内的截线无需处理。总费用至多 $8UL^2/W$，给出 (1)。$\square$

<a id="english"></a>

## English proof

Work in a bounded slab with $s$ ordered strips. Each set contains a base across the slab and selects $\delta k$ or more labels above it, at most $k/(CT)$ per strip. Put $T=\lceil\log_2(2R)\rceil$, $k=\lceil n/R\rceil$. Each contained triangle has fewer than $h=\eta k/r$ labels. A common random grouping has at most $C_0r$ expected visits per set. Let $\rho_i$ be the probability of grouping pair $i$ together and $U$ the sum of these probabilities.

On each half divide each dyadic distance bin from the nearer slab endpoint into 128 equal intervals, clipping to the half. Each interval can be extended by 100 lengths on each side. By 1098, at cost $O_\delta(R^{5/4})$, each missed set has at least $\delta k/2$ selected labels in at most $AT$ intervals.

In each realization take groups with $m\ge D=\delta k/(8C_0 r)$ such labels. An oriented pair fails if its line drops below the base at either endpoint. One of its points then lies in the triangle of the other with the base. At most $2hm$ pairs fail. For $D\ge8$ and $h\le D/16$ at least $m^2/4$ pairs pass. Give them weight $D/m$. A start contributes at most $D$. Smaller groups contain at most $\delta k/8$ labels in expectation. Thus averaging gives weight at least $\delta kD/16$, dominated record by record by $\rho_i$.

Some interval has weight at least $W=\delta kD/(16AT)$ from starts. No strip has more than $W/4$ for large $C$. On the balanced binary tree of strips follow the heavier child down to a leaf. At some split each child has weight at least $W/(2L)$ for $L=\lceil\log_2 s\rceil$. Apply 1405 at the split, using all records starting in the interval and node with fixed weights $\rho_i$. Each record pays once per level at most. The additional cost is $O(UrTL^2/k^2)$.
