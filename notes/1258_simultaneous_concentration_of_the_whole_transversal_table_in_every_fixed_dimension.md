# 1258　任意固定维数，整张横截表共用一份距离档

2026-12-24 UTC · 手册第 2 问 · [原标记与列多边形](1257_carrying_arbitrary_marked_tuples_through_deletion_with_a_bounded_column_polygon.md#main) · [平面引理及三维应用](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english) · [English proof](#english)

<a id="main"></a>

## 1　所有行共用档号

固定 $d\ge3$，$t=d-1$，$E=\exp\sqrt{\log(2R)}$。输入 $P$ 有 $n>R^{d-1}$ 个标号，$k=\lceil n/R\rceil$。预给一个二维仿射平面 $H$ 和其上一个非恒定仿射坐标 $x$。用 [1257](1257_carrying_arbitrary_marked_tuples_through_deletion_with_a_bounded_column_polygon.md#main) 的横截定义及记号。以下的一个档指 $x-c$ 的正负号和绝对值的二进档，零另列。

**定理 1。** 任意固定 $L>0$，可预取 $H$ 上至多 $R^t E^{O_{d,L}(1)}$ 个点。若一个凸集 $K$ 未被命中，则对任意 $k$ 项 $S\subseteq P\cap K$ 及任意实数 $c$，在 $S^t$ 上全部横截元组中，除去至多 $k^t/E^L$ 项后，其截点的 $x$ 坐标共占至多 $E^{O_{d,L}(1)}$ 个档。

结论只要求 $R$ 充分大。$K,S,c$ 可在取网后选择。档号表也可依赖这三者，但不能再随锚元组变化。可同时预给 $E^{O(1)}$ 个平面及其坐标，逐项取网。若在投影 $\mathbb R^{d-1}$ 中预给一条直线，则它在 $\mathbb R^d$ 中的原像恰好是这里的 $H$。取线上坐标可读出投影单形与直线的交点分布。

<a id="test"></a>

## 2　把对一行的计数交给一份预选样本

设 $a$ 是 $t-1$ 个位置的有序元组，$U$ 是 1257 允许的区域。对余下位置，允许任意选一份不超过 $k$ 项的子表 $B$，并在各列 $b$ 上附加固定个数的任意实数。用有界复杂度半代数条件检验 $(a,b)$ 与附加参数，只在 $a\in U$ 上关注结果。

令 $\epsilon=E^{-A}$，$A$ 为任意给定正常数。可预取 $R^{t-1}E^{O(1)}$ 个行元组，保证若至少 $\epsilon k^{t-1}$ 个真实行在 $U$ 中且各自通过至少 $4\epsilon k$ 列，就有一个预选行在 $U$ 中且通过至少 $\epsilon k$ 列。

事实上，把列及其参数视为一个定维实向量。在 $B$ 中补始终不通过的空列到 $k$，用等权样本同时以误差 $\epsilon$ 逼近全部行的通过比例。由有限 VC 维可用预定长度 $E^{O(1)}$ 的有放回样本。在 $P^{t-1}$ 上对“$a\in U$ 且样本比例至少 $2\epsilon$”作门槛 $\epsilon k^{t-1}$ 的强网。样本、$U$ 和各附加参数全部可以变化。固定长度的符号计数有 $E^{O(1)}$ 的 VC 维，理由见 [1256 第 1 节](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english)。此网无需知道真实子表。满足前提时取得的预选行必有要求的真实比例。以下只使用两种检验，对每个末位置都预取。

<a id="proof"></a>

## 3　为什么逐行的档号不会累积

用 1257 在 $\delta=E^{-L}$ 时的保留密度下界 $\eta=c_d\delta^{C_d}$。取 $A$ 使 $\epsilon=o(\eta)$。对第 2 节的每个预选行 $a$，遍历最后位置上的**全部输入** $b$，把所有横截项 $z(a,b)$ 列入一张平面表。对各表同时作

* [369 定理 1](369_uniform_control_of_distance_bins_about_every_origin.md#main) 的移动原点网，门槛 $\lfloor\epsilon k/10\rfloor$，外部参数 $R$；
* 允许退化的三角形强网，门槛 $\epsilon k/E^{40}$。

短表跳过，第一项所需比值至多 $R^2$。每行费用 $RE^{O(1)}$，总价如所述。

给定 $K,S,c$，大档定义为原横截表中至少有 $\epsilon^2 k^t/E^{50}$ 项的档，数目至多 $E^{50}/\epsilon^2$。假如其余小档仍有超过 $\delta k^t$ 项，标记所有这些元组，将 1257 用于 $S^t$ 与 $D=H\cap K$。在 $U\times B$ 中至少保住 $\eta k^t$ 个原标记。对列多边形 $D_b$ 的顶点记录坐标 $v_{bi}$，不足时重复，固定为 $M_d$ 项。用 $w=x(z(a,b))$。分两种情形。

**远离全部顶点。** 若至少一半保留标记满足 $w\ne c$ 且所有 $|w-v_{bi}|\ge |w-c|/4$，用此条件作第 2 节检验。计数给出至少 $\epsilon k^{t-1}$ 个真实行各自通过 $4\epsilon k$ 列，否则通过总数不到 $5\epsilon k^t$。因此某预选行有 $\epsilon k$ 个通过项，其截点均在 $D_b$ 中。每个截点在 $D_b$ 内有一条过它的线段，沿 $x$ 两向都有至少 $|w-c|/4$ 的余量。把顶点凸组合按两侧分别取重心即可。

逐行移动原点网保证这些项除去不足 $\epsilon k/5$ 项，只占 $O(E^{30})$ 个档。每个档再按倍率 $1+1/16$ 细分。某一组有 $\Omega(\epsilon k/E^{30})$ 项，所有相应线段都跨越这一组的整个坐标区间。取边线交点各自两端，所得四点凸包在 $D$ 内并包含这组截点。三角形强网必命中，矛盾。

**靠近某个顶点。** 否则，先忽略 $w=c$ 的标记。零档若为大档没有标记，若为小档至多损失 $\epsilon^2 k^t/E^{50}$ 项。在不属于上种远离情形的剩余标记中，对每项取一个下标 $i$，使
$$
                        |w-v_{bi}|\le |w-c|/4 .                      \tag{1}
$$
取一个最常用的 $i$，至少有 $\eta k^t/(3M_d)$ 项。只留有至少 $\epsilon k^{t-1}$ 个此类原标记的列，至多又损失 $\epsilon k^t$ 项。

这份列名单中，同一个非零档内的 $v_{bi}-c$ 至多有
$$
                             3\epsilon k/E^{50}                     \tag{2}
$$
项。确实，(1) 保持符号，且 $3/4\le |v_{bi}-c|/|w-c|\le5/4$。一个顶点档只会用到至多三个原小档。每列有 $\epsilon k^{t-1}$ 个原标记作证，除法给出 (2)。

只对这份列名单用第 2 节检验 (1)，并要求 $v_{bi}\ne c$。同样有一个预选行通过至少 $\epsilon k$ 列。不要求该行仍带有原标记。它的通过项在每个截点档中至多有 $9\epsilon k/E^{50}$ 列，因为又至多用到三个顶点档。可是移动原点网要求至少 $4\epsilon k/5$ 项只占 $O(E^{30})$ 个档，矛盾。$\square$

这里不能先固定一个锚元组，再把逐行得到的不同档号直接求并。列多边形与原标记一起保留，才允许先在整张表上确定小档，再用列的重复数得到 (2)。

<a id="english"></a>

## English proof

Fix $d\ge3$, $t=d-1$, $E=\exp\sqrt{\log(2R)}$, $n>R^{d-1}$ and $k=\lceil n/R\rceil$. Prescribe a two-plane $H$ and a nonconstant affine coordinate $x$ on it. For every fixed $L>0$, $R^t E^{O_{d,L}(1)}$ points in $H$ suffice to ensure the following. For every missed convex $K$, every $k$-sublist $S$ inside it and every real $c$, all transverse tuples of $S^t$, except at most $k^t/E^L$, use a **single** list of $E^{O_{d,L}(1)}$ signed dyadic bins of $x(z)-c$, with zero separate. Use [1257](1257_carrying_arbitrary_marked_tuples_through_deletion_with_a_bounded_column_polygon.md#main) for transversality. A fixed line in a projection to $d-1$ dimensions is covered by taking its inverse image as $H$.

Here is a row selection device. Let $a$ be a $(t-1)$-tuple in the semialgebraic region $U$ of 1257. Consider any sublist of at most $k$ columns with a bounded number of attached real parameters per column and a fixed bounded-complexity semialgebraic test. Write $\epsilon=E^{-A}$. If at least $\epsilon k^{t-1}$ actual rows in $U$ each pass at least $4\epsilon k$ columns, a preselection of $R^{t-1} E^{O(1)}$ rows supplies one in $U$ passing at least $\epsilon k$ columns. Pad with failing columns to length $k$. Take a prescribed-length uniform $E^{O(1)}$ sample approximating all row fractions to error $\epsilon$ by VC sampling. On the original row product preselect a strong net at threshold $\epsilon k^{t-1}$ for membership in $U$ and sampled fraction at least $2\epsilon$, allowing all parameters and samples to vary. Fixed sign counting has VC dimension $E^{O(1)}$ as in [1256 §1](1256_nearly_quadratic_weak_epsilon_nets_for_convex_sets_in_three_dimensions_full_proof.md#english). This proves the device.

Use $\delta=E^{-L}$, $\eta=c_d\delta^{C_d}$ from 1257 and take $A$ so $\epsilon=o(\eta)$. At each selected row for both tests below and every last position, project all transverse input columns. Use [369](369_uniform_control_of_distance_bins_about_every_origin.md#main) at threshold $\lfloor\epsilon k/10\rfloor$ with external parameter $R$, and a triangle strong net at threshold $\epsilon k/E^{40}$. The former ratio is at most $R^2$ and each row costs $RE^{O(1)}$.

Call a bin large at $\epsilon^2 k^t/E^{50}$ tuples. There are at most $E^{50}/\epsilon^2$ large bins. If the smaller bins together have more than $\delta k^t$ tuples, mark them and use 1257 with $D=H\cap K$. At least $\eta k^t$ original marks remain in $U\times B$. Write $w=x(z(a,b))$ and list the $M_d$ vertex coordinates $v_{bi}$ of the column polygon, padding by repetition.

If at least half the retained marks have $w\ne c$ and $|w-v_{bi}|\ge|w-c|/4$ for every vertex, use this test. The row selection hypothesis follows by counting, since otherwise fewer than $5\epsilon k^t$ tuples pass in $U\times B$. At the selected row each of the $\epsilon k$ passing projections lies on a segment in its column polygon extending at least $|w-c|/4$ both ways in $x$, by splitting a vertex combination above and below it. The moving-origin net puts all but fewer than $\epsilon k/5$ of these in $O(E^{30})$ bins. Subdivide each by ratio $1+1/16$. In a group of $\Omega(\epsilon k/E^{30})$ labels the segments span the whole coordinate interval. Two extremes on each boundary give a quadrilateral in $D$ covering this group, contradicting the triangle net.

Otherwise omit the zero bin, costing at most one small bin of marks. Assign every remaining near mark a vertex index satisfying (1). One index occurs at least $\eta k^t/(3M_d)$ times. Drop columns with fewer than $\epsilon k^{t-1}$ such marks at cost at most $\epsilon k^t$. Each signed bin of the remaining $v_{bi}-c$ contains at most (2) columns: each column has at least $\epsilon k^{t-1}$ witnesses in at most three corresponding small bins of $w-c$, by the ratio in (1). On these columns apply the selection device to (1) with $v_{bi}\ne c$. The selected row passes at least $\epsilon k$ columns. Its entries need not be marked, but each of its crossing bins uses at most three vertex bins and hence at most $9\epsilon k/E^{50}$ columns. This contradicts the moving-origin net. $\square$
