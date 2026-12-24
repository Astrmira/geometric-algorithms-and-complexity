# 1251　把两项斜率检验从预选锚点转回真实行

2026-12-24 UTC · 手册第 2 问 · [局部尺度](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks) · [窄带](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart) · [所有原点的距离档](369_uniform_control_of_distance_bins_about_every_origin.md#main) · [English proof](#english)

<a id="main"></a>

## 1　需要转移的两个不等式

沿用 $R,E,k$ 和两条窄带。设三维凸集 $K$ 在两条带内各含至少 $c_0 k$ 个输入标号，指定这些标号。记 $H=\{x=1/2\}$，$p_H(a,b)=[a,b]\cap H$。

**定理 1。** 只看输入，可在 $H$ 上预取 $R^2E^{O(1)}$ 个点。若仍未命中，则交换两侧并反射 $x$ 如有必要，在两批指定标号中各有一张子表 $A,B$，长度都至少为 $c_1 k$，其中 $c_1>0$ 为常数。用 [1249](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks) 的记号及 $\Gamma=10^{12}$，有
$$
\begin{split}
  \Pr_{a,b}\left[\#\{w\in B:|\theta(a,w)-\theta(a,b)|
                  \le L_B/\Gamma\}<|B| E^{-40}\right]&=o(1),\\
  \Pr_{a,b}\left[H_A>L_B/D\right]&\le20p+o(1).
\end{split}                                                         \tag{1}
$$
概率取独立均匀标号，误差对输入一致。第一条的例外能取得比任何给定正常数小，后面会用到它小于 $p$ 的一小部分。

**证明。** 以 $K\cap H$ 和指定标号的全表用 [277 第 3 节](277_slicing_spatial_weak_nets_by_a_plane.md#product)。以 $T$ 表示得到的左侧单形，$A$ 为其中的指定行，$B$ 为保留列。于是
$$
                  p_H(T,b)\subseteq K\cap H\qquad (b\in B).
$$
$T$ 全在 $x<1/2$。对任意左带输入 $a\in T$ 和 $b\in B$ 写
$$
 m(a,b)=\min_{v\text{ 为 }T\text{ 顶点}}
                       |\theta(v,b)-\theta(a,b)|.
$$
由 [秩估计](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks)，对实际的 $A\times B$，$m<H_A$ 的比例至多 $20p$。只须使 $m\ge L_B/D$ 的比例为 $o(1)$。

<a id="anchor"></a>

## 2　先固定一项预选的行

下节给出 $RE^{O(1)}$ 个预选行，对两种朝向都做。对每个这样的 $a$，取右带**全部输入**到 $H$ 的截点表 $q_b=p_H(a,b)$。预取两组网。

* [369 定理 1](369_uniform_control_of_distance_bins_about_every_origin.md#main) 的网，坐标为 $y$，门槛 $\lfloor k/E^2\rfloor$，外部参数 $R$，表长与门槛之比至多 $R^2$。
* 对平面三角形的强网，门槛 $k/E^{50}$，允许退化。

均只需 $RE^{O(1)}$ 项。两侧的表若不足相应门槛即略去。

对 $a\in T$，右侧只考察 $b\in B$，它们的截点全在 $K$ 中。写 $\rho_b$ 为 $|\theta(a,w)-\theta(a,b)|$ 在 $w\in B$ 上的 $q/4$ 分位数。下面证明，除去 $O(E^{-2})$ 比例的 $b$，同时有
$$
 \#\{w\in B:|\theta(a,w)-\theta(a,b)|\le\rho_b/\Gamma\}
              \ge |B|E^{-39},\qquad m(a,b)<\rho_b/D.                \tag{2}
$$

在 $\theta(a,B)$ 的排序中按不超过 $q|B|/8$ 的间隔取常数个参考项。每个 $b$ 分给与自己相距至多 $\rho_b$ 的一个参考项。因 $y(q_b)=y_a+(1/2-x_a)\theta(a,b)$，对每个参考项的截点纵坐标应用 369 的同一张网。除去合计 $O(k/E^2)$ 项，每个参考项只用 $O(E^{30})$ 个带符号二进档。等于原点的单列。将每一档等分成 $\lceil 100\Gamma D\rceil$ 份。于是每个小组中对每个成员 $b$，全组的斜率直径至多 $\rho_b/(100\Gamma D)$。小于 $|B|E^{-39}$ 的组共占 $O(E^{-9})$，其余即有第一个结论。

若一组内有 $m(a,b)\ge\rho_b/D$ 的项，只保留这些项。投影 $p_H(T,b)$ 是顶点投影的凸包，因从 $b$ 所作的中心投影在 $T$ 上分母同号。$q_b$ 在其中，且与每个顶点投影的 $y$ 差的绝对值至少为
$$
                (x_b-1/2)m(a,b)\ge \rho_b/(2D).
$$
故可在其中通过 $q_b$ 作一条线段，在两个 $y$ 方向都达到这一余量。比如以凸组合中低于和高于该点的两群顶点各取重心。所有线段都跨过这批保留截点的整个 $y$ 区间。取两条边线上的交点各自的两个极端，所得四点凸包在 $K$ 内，包含全部这些截点。单一高度时直接取两端。由三角形强网，保留项少于 $2k/E^{50}$。对各组求和得到 (2)。

<a id="transfer"></a>

## 3　不假设锚点属于指定行表

这里补足预选步骤。使用[有限 VC 维的抽样和强网定理](https://arxiv.org/pdf/1702.03676)。在固定维数中，$M$ 个有界次数多项式符号经一个**固定**布尔函数给出的范围族有 VC 维 $O(M\log(2M))$。确实，单项式提升后每个符号在 $l$ 项上只有 $(l+1)^{O(1)}$ 种迹，$M$ 个一起至多 $(l+1)^{O(M)}$ 种。以下使用的精度、质量倒数和符号个数均为 $E^{O(1)}$，只在最后对全输入作强网时另付 $R$。

1. 在 $B$ 上事后取长度 $E^{O(1)}$ 的等权样本 $C$，同时以加性误差 $E^{-44}$ 逼近从任意左带点看的每个闭斜率区间的 $B$ 比例。用 $C$ 的 $q/2$ 分位半径 $r_b$，则 $\rho_b\le r_b\le L_B$。可用有放回样本，长度预先固定。
2. 称 $(a,b)$ 被标记，若 $C$ 在半径 $r_b/\Gamma$ 里的比例小于 $2E^{-40}$，或 $m(a,b)\ge r_b/D$。满足 (2) 的项不会被标记。第一条 (1) 的例外及 $m\ge L_B/D$ 的项一定被标记。
3. 固定 $C,T$ 后，标记是关于 $b$ 的 $E^{O(1)}$ 个有界次数符号的固定函数，$a$ 是参数。两两比较绝对值排出半径，再逐项比较并计数即可，分母有确定符号。故能再取长度预先固定的 $E^{O(1)}$ 样本 $C'\subseteq B$（允许重数），使每个左带 $a$ 的标记比例误差至多 $E^{-1}$。
4. 在左带**原输入**上预取门槛 $k/E$ 的强网，范围为 $a\in T$ 且在 $C'$ 上标记比例超过 $3/E$。这里 $T,C,C'$ 都是任意参数。仍是同样的固定符号计算，长度固定，只有至多四个顶点的有限种情形。故只需 $RE^{O(1)}$ 项。这就是第 2 节的预选行，不需要知道 $K$ 或两张样本。

第 2 节保证每个在 $T$ 内的预选行的真实标记比例至多 $O(E^{-2})$。故上述实际范围内没有预选行，因而含不足 $k/E$ 个真实行。其他真实行的标记比例至多 $4/E$。这证明 (1)。$\square$

<a id="english"></a>

## English proof

Use the parameters of [1249](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks) and [1250](1250_selecting_planar_wedges_then_finer_directions_at_the_selected_centers.md#chart), with $\Gamma=10^{12}$. Suppose a convex $K$ contains designated lists of at least $c_0k$ input labels in both bands. We preselect $R^2E^{O(1)}$ points on $H=\{x=1/2\}$. If these miss, after a possible reflection there are sublists $A,B$ of size at least $c_1 k$ satisfying (1), uniformly in the data.

Apply [277 §3](277_slicing_spatial_weak_nets_by_a_plane.md#product) to the full array and $K\cap H$. It gives a left simplex $T$ containing the retained designated rows $A$ and $p_H(T,b)\subset K$ for $b\in B$. Let $m(a,b)$ be the minimum absolute slope difference to the vertices as above. The rank estimate of [1249 §1](1249_two_local_slope_scales_put_a_prescribed_chord_point_in_a_small_hull.md#ranks) gives $m<H_A$ on at most a $20p$ fraction of actual pairs.

For each of $RE^{O(1)}$ preselected rows on either side project the entire opposite input from that row. On the planar list take the net of [369](369_uniform_control_of_distance_bins_about_every_origin.md#main) in coordinate $y$ at threshold $\lfloor k/E^2\rfloor$ and external parameter $R$, and a strong net for triangles at threshold $k/E^{50}$. The first ratio is at most $R^2$ and each list costs $RE^{O(1)}$. Omit short lists. For a selected $a\in T$ all $q_b=p_H(a,b)$ for $b\in B$ lie in $K$. Let $\rho_b$ denote the $q/4$ quantile of angular distances in $B$ about $\theta(a,b)$.

Take $O(1/q)$ rank references spaced by at most $q|B|/8$ in slope order, assigning each $b$ to one within $\rho_b$. Since $y(q_b)=y_a+(1/2-x_a)\theta(a,b)$, the same net of 369 at each reference implies that after $O(k/E^2)$ exceptions we have $O(E^{30})$ signed dyadic bins, including separate zero bins. Split each into $\lceil100\Gamma D\rceil$ equal pieces. Each group has slope diameter at most $\rho_b/(100\Gamma D)$ for every member. Groups smaller than $|B|E^{-39}$ lose fraction $O(E^{-9})$, giving the first test of (2).

Within a group retain labels with $m\ge\rho_b/D$. Each $q_b$ is in the convex hull of the projected vertices, by the common denominator sign. Its absolute $y$ difference from each is at least $(x_b-1/2)m\ge\rho_b/(2D)$. Grouping the convex combination above and below $q_b$ gives a segment through it spanning the full retained $y$ interval. The extremes on its two boundary lines span a quadrilateral in $K$ containing all retained projections. At a single height use the two extremes. The triangle net bounds their number by $2k/E^{50}$ per group. This proves (2) with exceptional fraction $O(E^{-2})$.

To transfer, a fixed Boolean function of $M$ bounded-degree signs in fixed dimension has VC dimension $O(M\log(2M))$, by lifting to monomials and counting at most $(l+1)^{O(M)}$ traces on $l$ labels. By [VC sampling](https://arxiv.org/pdf/1702.03676) choose, after $B$ is known, a uniform multiset $C$ of prescribed length $E^{O(1)}$ approximating all closed slope intervals from any left point to error $E^{-44}$. Its $q/2$ radius $r_b$ lies between $\rho_b$ and $L_B$. Mark a pair if the $C$ fraction within $r_b/\Gamma$ is below $2E^{-40}$ or if $m\ge r_b/D$. Pairs passing (2) are unmarked. Failure of the first test in (1) or $m\ge L_B/D$ implies a mark.

For fixed $C,T$ this predicate on $b$ uses $E^{O(1)}$ bounded-degree signs, by pairwise comparisons to order the radii and then counting. A further fixed-length multiset $C'$ of $E^{O(1)}$ labels approximates the marked fraction for every $a$ within $1/E$. On the original left input preselect a strong net at threshold $k/E$ for the ranges $a\in T$ whose marked fraction on $C'$ exceeds $3/E$, with $T,C,C'$ arbitrary. The same sign bound with a fixed rule applies to the whole test, so this costs $RE^{O(1)}$ and requires no knowledge of $K$. These are the preselected rows. For the actual parameters all selected rows in $T$ have true marked fraction $O(E^{-2})$, hence the range contains fewer than $k/E$ actual rows. All other actual rows have marked fraction at most $4/E$. This proves (1). $\square$
