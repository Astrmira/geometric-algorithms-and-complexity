# 1458　只算近端横距合格的弦，改用左右割线的斜率差

2026-12-24 UTC · 手册第 2 问 · [移动原点](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#main) · [弦高与前缀抽样](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#main) · [局部面积](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#main) · [English proof](#english)

<a id="main"></a>

## 1　逐点计数

给定横坐标互异的平面有限支撑概率 $\mu$，$R\ge2$，$L=\log_2(2R)$。对每个点 $p$，考虑 $x_u<x_p<x_v$ 的三元组。以 $p$ 为公共端点的左右两条割线有斜率差的绝对值 $s$。令 $S_p$ 为所有正值 $s$ 的二进档数，$S=\sum_p\mu_p S_p$。

还可直接计算到弦 $uv$ 的竖距，只保留近端横距 $r=\min(x_p-x_u,x_v-x_p)$ 落入 $[\Delta,2\Delta)$ 且满足
$$
          R^{-2}\le \mu(B(p,\Delta/8))
                           \le \mu(B(p,8\Delta))/2
$$
的弦。$\Delta$ 为二的整数次幂，$B$ 只看横坐标。记这种竖距的正值二进档数为 $A'_p$，取平均得 $A'$。则对固定 $\xi>0$，
$$
 \begin{split}
       f(\mu,R)&=O_\xi(R^{1+\xi}+R L^2 A'),\\
       f(\mu,R)&=O_\xi(R^{1+\xi}+R L^3 S).
 \end{split}
$$

## 2　怎样选到同一端点

在横跨度左半段先取一档质量至少 $c_\xi/(RL)$ 的点。对档内的点对 $p,q$，只要二者互看的小球都有质量下限，就有一端通过加倍检验。以 $q$ 作原点，漏网点只占据对数多个距离档，故不满足质量下限的点对很少。平均得到一个固定的 $q$，有足够多的 $p$ 通过检验。对在 $q$ 左侧的 $p$，用原左端点和 $q$ 作弦，对在右侧的 $p$，用 $q$ 和原右端点作弦。同档保证 $q$ 是近端。对这条新弦再用预定区间表和前缀抽样。

在点集 $(\pm 8^i,i8^i)$ 上，普通弦高档平均有线性多个，左右割线斜率差只占对数多个档。这个例子本身处于凸位置，作用是区分计数量。

<a id="english"></a>

# The nearer endpoint and differences of opposite secant slopes

**Abstract.** In the planar weak-net estimate by chord heights we may discard all chords whose nearer endpoint fails a local mass test, at the price of one logarithm. This yields a second estimate using only the number of scales of differences of slopes of oppositely directed secants at a site. Two applications of concentration suffice, with the origin in the second one chosen by averaging over ordered pairs.

## 1. The two counts

Let $\mu$ be a probability on a finite planar set $P$ of distinct abscissae with positive masses. Write $R\ge2$, $L=\log_2(2R)$ and $[t]=\lfloor\log_2 t\rfloor$ for $t>0$. At $p$ consider triples with $x_u<x_p<x_v$. Write $s$ for the absolute difference of the slopes of $up$ and $pv$, and $S_p$ for the number of occupied bins of positive $s$. Let $r=\min(x_p-x_u,x_v-x_p)$, $\Delta=2^{[r]}$ and $B(p,t)=\{z\in P:|x_z-x_p|\le t\}$. Count the occupied bins $A'_p$ of positive vertical distances from $p$ to the chord $uv$ using only triples satisfying
$$
          R^{-2}\le\mu(B(p,\Delta/8))
                         \le\tfrac12\mu(B(p,8\Delta)).              \tag{1}
$$
Use the notation $A'=\sum_p\mu_p A'_p$ and $S=\sum_p\mu_p S_p$.

**Theorem.** The minimum weak $1/R$-net size for all convex sets satisfies, for fixed $\xi>0$,
$$
 \begin{aligned}
       f(\mu,R)&=O_\xi(R^{1+\xi}+R L^2 A'),\\
       f(\mu,R)&=O_\xi(R^{1+\xi}+R L^3 S).
 \end{aligned}                                                       \tag{2}
$$

Indeed (1) permits $O(L)$ scales per site, by splitting exponents modulo six as in the [local area argument](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english). The vertical distance equals
$$
                 s\frac{(x_p-x_u)(x_v-x_p)}{x_v-x_u}
                           \ \in\ [sr/2,sr].
$$
Each choice of a bin for $s$ and a scale for $r$ gives at most three bins for the distance. Thus $A'=O(LS)$.

## 2. A common nearby endpoint

It suffices to prove the first estimate of (2) for $0<\xi\le1$ and sufficiently large $R$ depending on $\xi$, by the [elementary quadratic bound](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). We use the [moving-origin estimate](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#english) and the [prescribed lists and sampling lemmas](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) with exponent parameter $\xi/3$. We will use thresholds specified by constants depending only on $\xi$ before any convex set is given.

Include a strong segment net on the input at threshold $c/(1000RL)$, with $0<c\le1$ specified below. Take the hull $K$ of the sites of any missed heavy set, with horizontal extremes $u,v$. Apply moving-origin concentration with tolerance $1/(16R)$ to each side of every cut. All but this mass on the left half of the span of $K$ lie in $O_\xi(L)$ bins for $x-x_u$, ignoring $u$. The corresponding assertion on the right uses $x_v-x$. By the segment net each atom in $K$ is below the segment threshold. Reflecting to the heavier half, we obtain a group $T$ of mass $w\ge c/(RL)$ in a single bin on the left half, for a fixed sufficiently small $c>0$. Only the bound $c\le1$ was used in controlling the endpoint.

Include in advance the moving-origin guards also at tolerance $c/(1000RL)$. Fix $q\in T$ and for $p\in T$ different from $q$ let $\Delta=2^{[|x_p-x_q|]}$. Outside mass at most $2c/(1000RL)$ there are only $O_\xi(L)$ bins on the two sides of $q$. Divide each signed bin into sixteen equal intervals. If an interval contains a $p$ failing the lower bound in (1), its entire mass is less than $R^{-2}$, since it fits in $B(p,\Delta/8)$. Hence for every $q$ the mass of such $p$ is at most
$$
              2c/(1000RL)+O_\xi(LR^{-2})\le w/50 .
$$
Count pairs with product weights. The diagonal has mass at most $w^2/1000$. After discarding it and either lower-bound failure, more than $9w^2/10$ remains. For each remaining pair, the small balls of radius $\Delta/8$ at its two sites are disjoint and both are in each ball of radius $8\Delta$. Thus the endpoint with smaller small-ball mass passes (1). By symmetry and averaging there is one $q\in T$ for which mass at least $2w/5$ of $p\in T$ passes (1) at the scale of $|x_p-x_q|$.

Choose a side of $q$ with at least $w/5$ of these $p$. If they lie to its left, use the chord $uq$. The common bin gives $x_p-x_u\ge x_q-x_p$. If they lie to its right, use $qv$. Membership in the left half gives $x_v-x_p\ge x_p-x_q$. Thus $q$ is a nearer endpoint throughout the chosen group. Discard those on the chord, losing less than $w/1000$ by the segment net. Keep a common strict side of the line and a common half of the new horizontal span. A group of mass at least $w/25$ remains. By reflections take the upper side and the left half. Its heights above the new chord are among the distances counted in $A'_p$.

## 3. Hitting the group

Prepare the prescribed lists of [Lemma 1](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) at parameter $R_*=32RL/c$, with origin to be chosen later, in both horizontal orientations. The two moving-origin guard systems and these guards together cost
$$
                      O_\xi((RL)^{1+\xi/3})=O_\xi(R^{1+\xi}).
$$
Apply the lemma at the left endpoint of the new chord to the group just obtained, whose mass exceeds $1/(8R_*)$. Its hull is contained in $K$. Some prescribed list of $O_\xi(L)$ disjoint intervals captures mass $\Omega_\xi(1/(RL))$ and has distance ratio at most two on each interval. Clip to the left half of the new chord.

At each site prepare both vertical translates by distances $m2^j/16$ for $14\le m\le29$ integral and each bin $j$ counted in $A'_p$, with weight $\mu_p$ each. In each clipped interval take the strip above the new chord up to half the maximum group height there, using height zero on empty intervals. As in [the proof for all chords](1454_a_prescribed_family_of_horizontal_intervals_and_a_single_logarithm_for_chord_heights.md#english) the triangle to a maximizing site puts this entire strip in $K$, and one translate of each captured site is in its strip. Only containment of the chord and the sites in $K$ is used. Neither endpoint has to be extreme in $K$.

The translated weight is $32A'$. If it is too small to supply the asserted capture, there is no missed hull. If $A'\ge R$ use the quadratic bound. Otherwise use the sampling lemma on the translates with normalized threshold a sufficiently small constant times $1/(RL A')$, using all reflections. The polynomial number of lists, their lengths $O_\xi(L)$ and the logarithm of the reciprocal threshold give cost $O_\xi(RL^2 A')$. The initial segment net costs $O_\xi(RL^2)$. This proves (2). $\square$

## 4. A separation of parameters

Take the $2n$ sites $(\pm8^i,i8^i)$ for $1\le i\le n$, with equal weights. In increasing abscissa the slopes on the positive side from index $i$ to $i+1$ are $i+8/7$. The negative side gives their negatives in reverse order and the middle edge is horizontal. Adjacent slopes increase by at least one. Each secant slope is an average of consecutive edge slopes. At a middle site the difference of opposite secant slopes is therefore between one and $2(n+1)$, giving $S=O(\log(2n))$.

For a site of either sign with index $i\le n/2$ take chords between the two sites of each index $j>i$. Their heights at the site are $j8^j-i8^i$ and successive values grow by a factor greater than eight. The mean number of unrestricted chord height bins is $\Theta(n)$, since every positive height is at least one by the slope formula and the least horizontal gap, and at most $n8^n$. These sites themselves are in convex position. The example separates counts and gives no new lower bound for [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
