# 1337　只切一次，从少量整行或整束出发恢复接近全规模的两侧

2026-12-24 UTC · 手册第 2 问 · [整行归属](1302_a_weighted_local_cut_for_rows_and_their_duals.md#dual) · [关联上界](1303_sharp_unbalanced_incidence_bounds_for_disjoint_secant_intervals.md#main) · [两侧分色](1305_two_independent_degrees_in_a_local_decomposition_of_incidence_tables.md#apply) · [只用真实种子的生成](962_joint_recovery_of_every_site_from_an_arbitrarily_small_power.md#main) · [English proof](#english)

<a id="main"></a>

## 1　出发时给什么数据

有 $m^{3+o(1)}$ 个点及 $m^{3+o(1)}$ 条行，所有度在 $[m^{1-o(1)},m^{1+o(1)}]$。点为 $(x_v,y_v)$，行参数为 $(s_i,b_i)$，指定关联满足 $|y_v-s_i x_v-b_i|\le\tau$。每个行内长 $\omega$ 的闭横区间、每个点束内长 $\omega$ 的闭斜率区间各自至多容纳 $g=m^{o(1)}$ 项，且 $4\tau<\omega^2$。两项横距至少 $\omega$ 才许连线，两行斜率差至少 $\omega$ 才许求交。生成过程始终按真实指定关联选输入。

任选一侧作中心侧 $A$，另一侧记 $D$。点可作中心，行也可作中心。预先标记任意 $m^{4-o(1)}$ 个指定关联。一个中心的出发数据是它自己的两坐标和每条标记关联上的一个实数。点中心给经过它的各标记行的 $s_i$，行中心给邻点的 $x_v$。因此可在所取每个中心直接读出全部标记邻居，按原关联有至多 $\tau$ 的单次误差。暂时把读出理解成图上的操作。

**定理 1。** 任给固定 $0<\alpha,\lambda<1$。可以选至多 $m^{\alpha+o(1)}$ 个中心，从其出发数据连线求交，读出每一侧至少 $m^{3-\lambda}$ 个顶点。每个输出的表达式按完全展开计，出发的标记关联数以及运算次数均至多一个**只依赖 $\lambda$** 的常数。中心个数的指数可在给定该常数之后再取任意小的固定正数。

给一个变体。若所有出发标记均以误差不超过 $\eta$ 读取其所列单个邻居参数，而所选中心自身用实际坐标，且坐标绝对值均至多 $B\ge\max(2,1/\omega)$，则全部结果误差至多
$$
                            B^{C_\lambda}(\eta+\tau) .            \tag{1}
$$
这里要求 $\eta+\tau\le B^{-2C_\lambda}$，$C_\lambda$ 充分大。中心的真实坐标只用于第一次读出标记邻居。

<a id="block"></a>

## 2　一次不平衡切分

按 1305 第 2 节给标记关联分至多 $4g+1$ 色，取关联最多的一色，仍有 $m^{4-o(1)}$ 条。该色中任意两个共同邻居的参数间距均合格，且两侧各自的割线条件成立。故两中心最多有一个共同邻居，1303 的绝对常数界适用于所有子表。完整原图也有至多 $m^{o(1)}$ 倍该界，由同样的分色求和即知。

以 $A$ 为行侧，$D$ 为标号侧。在选中的颜色上用 1302 推论 3，参数
$$
                            r=m^{1-\alpha},\qquad K=10\log(2m).
$$
两侧计原顶点数，包括不用者。损失至多
$$
             m^{4-\alpha+o(1)}+O(m^{-5}m^{4+o(1)})
                 =o(\text{该色标记数}).
$$
所得 $O(m^{2-2\alpha})$ 块中，有**一块**保留至少 $m^{2+2\alpha-o(1)}$ 条标记关联，且
$$
          |A_0|\le m^{1+2\alpha+o(1)},\qquad
          |D_0|\le m^{2+\alpha+o(1)}.                              \tag{2}
$$
只在这一块工作。以起始边数 $e_0$ 为准，反复删除当前度小于 $e_0/(4|A_0|)$ 的中心，或者小于 $e_0/(4|D_0|)$ 的另一侧顶点。两类共损失至多 $e_0/2$。故在余图每个中心至少接 $m^{1-o(1)}$ 条边，另一侧每个顶点至少接 $m^{\alpha-o(1)}$ 条边。并且
$$
                               |D'|\ge m^{2+\alpha-o(1)}.          \tag{3}
$$
确实 1303 给 $e_0/2\le C((|A_0||D'|)^{2/3}+|A_0|+|D'|)$，由 (2) 线性项可忽略，解出 (3)。

<a id="sample"></a>

## 3　用两个不交的邻居组命中每个中心

对余图每个中心 $u$，把它的邻居任分为两个大小相差至多一的组。取其中一组。每个邻居都另接至少 $m^{\alpha-o(1)}$ 个中心，来自不同邻居的这些中心均不相同，因为各自已与 $u$ 共用一个邻居。因此组内全部备选中心至少有
$$
                                   m^{1+\alpha-o(1)}
$$
个。均匀抽一次中心命中这组的概率至少 $m^{-\alpha-o(1)}$。独立抽取最小命中概率倒数的 $\lceil10\log(2m)\rceil$ 倍向上取整，对全部中心的两组取并，存在至多 $m^{\alpha+o(1)}$ 个中心的共同清单。

先读这些中心的标记邻居。每个 $u$ 两组各选一个已读邻居，即可读出 $u$，因为同色中输入间距已合格。再用两个已读中心读其余的每个 $D'$ 顶点。到达 (3) 的规模只须两次二输入运算层，每个 $D'$ 的展开至多用四次初始标记读取。此时撤销块、颜色和标记限制。

<a id="expand"></a>

## 4　一侧规模超过平方后，指数亏损逐步减半

设完整图某侧已读出 $b\ge m^{2+\alpha-o(1)}$ 个顶点。另一侧未能选到两个间距合格的已读输入的顶点，各自至多接 $g$ 个已读输入。损失至多 $m^{3+o(1)}$，相对于 $b m^{1-o(1)}$ 可略。设可读顶点数为 $c$，由第 2 节对完整图的关联界，
$$
       b m^{1-o(1)}
          \le m^{o(1)}\big((bc)^{2/3}+b+c\big),
                 \qquad c\ge m^{3/2-o(1)}\sqrt b .
$$
两项线性量也至多 $m^{3+o(1)}$。故若原指数亏损不超过 $\zeta$，下一侧亏损不超过 $\zeta/2+o(1)$。走 $\lceil\log_2(1/\lambda)\rceil+2$ 次交替更新即可使两侧均达标。二输入层数至多
$$
                    4+\lceil\log_2(1/\lambda)\rceil .
$$
每层展开叶数至多翻倍，由此所需常数与 $\alpha$ 无关。$\alpha$ 只影响多大规模以后能忽略线性项。

式 (1) 也随之成立。点中心用 $(s_i,y_v-s_i x_v)$ 估计行，行中心用 $(x_v,s_i x_v+b_i)$ 估计点。以后连线和求交的一次公式都是固定复杂度的有理式，实际分母模至少 $\omega$。从实际输入出发，一次操作误差至多 $B^{O(1)}\tau$，且在分母模至少 $\omega/2$、坐标至多 $2B$ 的邻域有 $B^{O(1)}$ 的导数界。按上述固定层数递推，取足够大的 $C_\lambda$ 即得结论。$\square$

该定理未声称少量给定的**单个点**可在与 $\alpha$ 无关的深度生成上述对象。每个所选中心另有整行或整束的单参数数据。其用途是这些数据各自可借助同一份行内数据计算的情形。

<a id="english"></a>

## English proof

Use a table with $m^{3+o(1)}$ vertices on both sides, all degrees $m^{1+o(1)}$, incidence errors at most $\tau$, and at most $g=m^{o(1)}$ entries in each abscissa window of length $\omega$ on any row or slope window of length $\omega$ at any point, where $4\tau<\omega^2$. Mark any $m^{4-o(1)}$ edges. Choose either side $A$ as centers. At a chosen center one has its coordinates and one parameter for each marked neighbor, namely the abscissa for a point or slope for a row. For fixed $0<\alpha,\lambda<1$, at most $m^{\alpha+o(1)}$ centers suffice to read at least $m^{3-\lambda}$ vertices on each side. Each output uses a bounded number of operations depending only on $\lambda$.

Color marked edges as in 1305 and keep the largest color. It has $m^{4-o(1)}$ edges and the secant interval property in both directions. In particular two centers share at most one neighbor. Apply Corollary 3 of 1302 with centers as rows, $r=m^{1-\alpha}$ and $K=10\log(2m)$. The loss is negligible. One of $O(m^{2-2\alpha})$ blocks has at least $e_0=m^{2+2\alpha-o(1)}$ edges and sizes bounded by (2). Prune vertices below one quarter of the original average degree of their side. At least half the edges survive, with minimum degrees at least $m^{1-o(1)}$ and $m^{\alpha-o(1)}$. The bound of 1303 gives (3), as its linear terms are negligible.

Split each surviving center's neighbors evenly into two groups. The other centers incident to each group number at least $m^{1+\alpha-o(1)}$ by disjointness. Sampling $m^{\alpha+o(1)}$ centers uniformly with replacement hits every group simultaneously for some choice, by (2) and the union bound. Read the sampled marked neighbors, then each center from two such neighbors, then each remaining opposite vertex in the block from two centers. All gaps are admissible within the color.

Restore the full table. From $b\ge m^{2+\alpha-o(1)}$ known vertices, unavailable receivers cost at most $m^{3+o(1)}$ edges. Apply 1303 summed over colors. At least $m^{3/2-o(1)}\sqrt b$ vertices on the opposite side become known. The exponent deficit thus halves up to $o(1)$ terms. Another $\lceil\log_2(1/\lambda)\rceil+2$ steps suffice for both sides. This bound is independent of $\alpha$. At each step the true denominator is at least $\omega$ in magnitude, the true input gives error $B^{O(1)}\tau$, and derivatives near it are bounded by fixed powers of $B$. This gives (1) for the stated sufficiently small initial errors. $\square$
