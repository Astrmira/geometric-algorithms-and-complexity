# 2078　两点张成的坐标盒，用盒内质量的倒数计费

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [多份坐标](494_a_common_scale_or_a_prescribed_order_of_projected_gaps.md#main) · [两份坐标的量级](1827_slope_scales_about_arbitrary_site_centres_on_approximately_straight_rows.md#main) · [共同方向](2077_arbitrary_real_clocks_and_a_two_sample_criterion_for_rich_directions.md#main) · [有限核验](../experiments/handbook_20261223/boxes_binary_depth_and_hyperbolic_orbits.py) · [English proof](#english)

<a id="main"></a>

## 1　带下限的估计

给有限标号分配正质量 $\mu_p$，总质量至多一。给每个标号 $b$ 个实坐标，写为 $Z_j(p)$。只考虑每个坐标都不相同的有序对 $(p,q)$，令 $d_j=|Z_j(p)-Z_j(q)|$。记 $B(p,q)$ 为端点张成的闭坐标盒，各段向两端各扩 $\gamma d_j$，固定 $0<\gamma<1$。记 $\mu$ 为标号质量，允许重合。

**定理。** 设 $0<\sigma\le1$，$L=\log_2(2/\sigma)$。当 $1\le b\le3$ 时，
$$
          \boxed{\quad
           \sum_{p,q}\frac{\mu_p\mu_q}
                {\max\{\sigma,\mu(B(p,q))\}}\ll_\gamma L^b .\quad}    \tag{1}
$$
不限制总项数。$b\ge4$ 时连 $O(L^C)$ 对任意固定 $C$ 也不成立。$b\le3$ 时各对数次数都可达到。

## 2　一对中至少一端能记录足够多的距离

对坐标 $j$ 和标号 $p$，记以 $Z_j(p)$ 为中心、半径 $r$ 的闭区间内的全表质量为 $M_{pj}(r)$。先删去在某坐标满足 $M_{pj}(2d_j)<\sigma$ 的有序对，其总贡献至多 $b$。确实固定 $p,j$ 后，这些 $q$ 落在最远的这样的区间，合计质量小于 $\sigma$。反向再删一次。

给余下的一对和一份坐标，赋给满足
$$
   M_{pj}(d_j/4)\le M_{qj}(d_j/4)
$$
的一端 $p$，相等任选。两个小区间不交，都在该端半径 $2d_j$ 内。若 $a=2^{\lfloor\log_2 d_j\rfloor}$，就有
$$
                 M_{pj}(4a)\ge \max(\sigma,2 M_{pj}(a/4)).
$$
因此每端每坐标可遇到的 $a$ 至多 $O(L)$ 种。把指数按模四分组，同组相继的外、内区间嵌套，第一次外质量至少 $\sigma$，以后每次至少翻倍。

由于 $\lceil b/2\rceil\ge b-1$，总有一端分到至少 $b-1$ 个坐标。按这端 $p$ 归组，选出 $b-1$ 个分到的坐标，空集也允许。固定这批坐标上与 $p$ 的差值的符号，并把每个 $[a,2a)$ 再分成 $O_\gamma(1)$ 个相邻端点比至多 $1+\gamma$ 的小段，逐项固定段号。最后一个坐标也固定符号。给定 $p$，所得组数至多 $O_\gamma(L^{b-1})$。

每组按最后一个坐标的距离非降排序。排到 $q$ 时，本组已见的标号包括 $q$ 都落在 $B(p,q)$ 内。前 $b-1$ 个坐标用段比界，末坐标用顺序。若各项质量为 $x_i$，部分和为 $s_i$，则
$$
              \sum_i\frac{x_i}{\max(\sigma,s_i)}
              \le\int_0^1\frac{dt}{\max(\sigma,t)}=1+\ln(1/\sigma).
$$
乘以 $\mu_p$ 后按组、按端点求和，反向归组至多多计两倍，得 (1)。$\square$

<a id="limits"></a>

## 3　对数次数和坐标数

取 $\{1,\ldots,m\}^b$ 上均匀质量，$\sigma=m^{-b}$。按各坐标正增量 $1\le d_j\le m/2$ 计，每个增量向量有 $\gg_b m^b$ 对，每个盒质量至多 $C_b m^{-b}\prod_j d_j$。故和至少为 $c_b(\log m)^b$。

在四个坐标取各 $m$ 个点的两组
$$
       (4^i,4^{-i},0,0),\qquad (0,0,4^j,4^{-j}),
                 \qquad 1\le i,j\le m .
$$
用等质量及 $\sigma=1/(2m)$。跨组一对的盒只含这两个点。第一组其他项在前两个坐标之一至少超过该端四倍，第二组用后两个。只算一向便得 $m/4$。增加坐标时重复第一坐标即可。

这说明用某个标号处的单向排序替代两端分配会有风险。即使两个坐标，固定在原点，只看对着 $(4^i,4^{-i})$ 的有序对时，每个盒都只含两项。式 (1) 需要对两端共同求和。

---

<a id="english"></a>

# Charging pairs by reciprocal mass in their coordinate boxes

## 1　A bound with a cutoff

Assign positive masses $\mu_p$ of total at most one to finitely many labels. Give each label $b$ real coordinates $Z_j(p)$. Consider ordered pairs $(p,q)$ differing in every coordinate and write $d_j=|Z_j(p)-Z_j(q)|$. Let $B(p,q)$ be the closed coordinate box spanned by the endpoints, expanded at both ends of each interval by $\gamma d_j$, for fixed $0<\gamma<1$. Coincident labels are allowed.

**Theorem.** For $0<\sigma\le1$ and $L=\log_2(2/\sigma)$, when $1\le b\le3$,
$$
          \boxed{\quad
           \sum_{p,q}\frac{\mu_p\mu_q}
                {\max\{\sigma,\mu(B(p,q))\}}\ll_\gamma L^b .\quad}    \tag{1}
$$
The number of labels is unrestricted. When $b\ge4$, even $O(L^C)$ fails for every fixed $C$. For $b\le3$ the logarithmic powers can all be attained.

## 2　Assigning enough distances to one endpoint

Let $M_{pj}(r)$ denote the mass within distance $r$ of $Z_j(p)$ on coordinate $j$. First remove ordered pairs with $M_{pj}(2d_j)<\sigma$ on some coordinate. Their contribution is at most $b$. For fixed $p,j$, all such $q$ lie in the largest such interval, of mass less than $\sigma$. Do the same in the other orientation.

For each remaining pair and coordinate, assign the coordinate to the endpoint $p$ satisfying
$$
                    M_{pj}(d_j/4)\le M_{qj}(d_j/4),
$$
breaking ties arbitrarily. Both smaller intervals are disjoint and contained in the interval of radius $2d_j$ about that endpoint. With $a=2^{\lfloor\log_2 d_j\rfloor}$,
$$
                      M_{pj}(4a)\ge\max(\sigma,2 M_{pj}(a/4)).
$$
Only $O(L)$ values of $a$ are possible per endpoint and coordinate. Group exponents modulo four. Successive outer and inner intervals within a group are nested, the first outer mass is at least $\sigma$, and each subsequent outer mass at least doubles.

Since $\lceil b/2\rceil\ge b-1$, one endpoint gets at least $b-1$ coordinates. Group by that endpoint $p$ and by a choice of $b-1$ assigned coordinates, possibly none. Fix the signs of the differences and subdivide each of the selected dyadic intervals $[a,2a)$ into $O_\gamma(1)$ intervals of endpoint ratio at most $1+\gamma$. Fix their indices and the sign on the remaining coordinate. This gives $O_\gamma(L^{b-1})$ groups per $p$.

Sort each group by nondecreasing distance on the remaining coordinate. Upon reaching $q$, all labels seen in that group including $q$ belong to $B(p,q)$. Use the interval ratios on the first $b-1$ coordinates and the order on the last one. For successive masses $x_i$ and partial sums $s_i$,
$$
              \sum_i\frac{x_i}{\max(\sigma,s_i)}
              \le\int_0^1\frac{dt}{\max(\sigma,t)}=1+\ln(1/\sigma).
$$
Multiply by $\mu_p$ and sum over groups and endpoints, allowing a factor two for the orientations. This proves (1). $\square$

## 3　The logarithmic powers and the number of coordinates

Take uniform mass on $\{1,\ldots,m\}^b$ and $\sigma=m^{-b}$. For each positive increment vector $1\le d_j\le m/2$ there are $\gg_b m^b$ pairs, each box of mass at most $C_b m^{-b}\prod_j d_j$. Thus the sum is at least $c_b(\log m)^b$.

In four coordinates take two groups of $m$ points each,
$$
       (4^i,4^{-i},0,0),\qquad (0,0,4^j,4^{-j}),
                 \qquad 1\le i,j\le m .
$$
Use equal masses and $\sigma=1/(2m)$. Each cross pair has just its two points in the box. Any other point from the first group is at least four times as large in one of the first two coordinates, and the last two coordinates work for the second group. One orientation already gives $m/4$. Additional coordinates can repeat the first.

A one-sided ordering at a prescribed label can be costly. Even in two coordinates, from a fixed origin facing $(4^i,4^{-i})$ every box contains only two points. Estimate (1) uses summation over both endpoints.
