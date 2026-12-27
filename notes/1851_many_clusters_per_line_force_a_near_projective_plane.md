# 1851　同线多簇迫使近似有限射影平面，只剩次数临界的线束

2026-12-27 UTC · 手册第 47.6 节第 2 问 · [近射影平面](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main) · [选取结论](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#pick) · [有限核验1](../experiments/handbook_20261223/veronese_and_hessian_costs.py) · [有限核验2](../experiments/handbook_20261223/balanced_cuts_and_exact_fits.py) · [English proof](#english)

<a id="main"></a>

沿用 [1850 第 3 节](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#pick) 的结论。特别有 $K$ 个点组 $X$，各有一批经过组中实际点的线 $L_X$。在以下证明中 $\asymp_D$ 表示相差 $D^{o(1)}$ 因子。

**命题。** 必有
$$
      D=m^{2+o(1)},\qquad K\le m^{1+o(1)},\qquad
               (v,t)\notin Z,\qquad\text{线侧为 B}.                 \tag{1}
$$
可保留 $K D^{-o(1)}$ 个组并把各自的 $L_X$ 缩成两两不交的线集，质量仍为 $m^{-1+o(1)}$。每条线都在组中心所定线束的 $e^{-t}$ 邻域中。

## 1　按一条线经过的点组数分档

令 $r_l=\#\{X:l\in L_X\}$。由 1850 式 (3) 和组间不交，$r_l\le D^{1/2+o(1)}$。因 $\sum_l\nu_l r_l\asymp_D K/\sqrt D$，可选二进档 $r\le r_l<2r$，记此档线集为 $L'$，使
$$
                  B=\nu(L')\asymp_D K/(r\sqrt D).                   \tag{2}
$$
取子列使 $\log r/\log D$ 收敛。先假设极限为正。

在 $L'$ 取间距至少 $e^{-t/8}$ 的极大子集，大小记作 $M$，将 $L'$ 分配给这些代表，得到 $M$ 个线球中的不交组。每个**代表自身**经过至少 $r$ 个点组的实际点。两个不同点组的球心距离至少 $e^{-o(t)}$，因此至多有一个代表同时经过这两个组。确实二者的单位代表可补成行列式模至少 $e^{-o(t)}$ 的基。对任一同时经过两组的线，它与这两个球心的配对模至多 $e^{-t}$。在此基中解前两个分量可知，两条这样的线距离至多 $e^{-t+o(t)}$。无穷处的固定常数由 $t\to\infty$ 吸收。故
$$
                             Mr^2\le C K^2 .                         \tag{3}
$$

令 $b=B/(2M)$。质量至少 $b$ 的线组共含至少 $B/2$ 质量，而且 $b\ge D^{-3-o(1)}$，由 (2)、(3) 和 $K\le 2D$ 即可。若 $b$ 超过最大线质量的两倍，则各该组的 $e(U)\ge1/2$。用 1850 式 (5) 的 $k_0$ 球估计和 $g_{k_0}(a)/a$ 的单调性，得到
$$
            B\min(\sqrt b,k_0 b)\le D^{o(1)}KD^{-3/2}.
$$
连同小于两倍最大线质量的情况，得
$$
 b\le D^{o(1)}\max\{r^2/D^2,r/(k_0D),m^{-3+o(1)}\}
                      \le D^{o(1)}r D^{-3/2}.                       \tag{4}
$$
最后一步用 $r\le D^{1/2+o(1)},\ k_0\ge D^{1/2-o(1)},\ D\le m^{2+o(1)}$。另一方面 (2)、(3) 给 $b\ge D^{-o(1)}r/(K\sqrt D)$。故 $K\asymp_D D$，再由 $B\le1$ 和 (2) 得
$$
                     r\asymp_D\sqrt D,\qquad B\asymp_D 1.           \tag{5}
$$

## 2　换成分离的线代表

为使线代表也有 $e^{-o(t)}$ 的间距，重新在 $L'$ 取间距至少 $e^{-t/s}$ 的极大子集，$s=\lceil\log(2D)\rceil$。对这一新子集，(3) 仍成立，1850 式 (5) 只多一个 $D^{o(1)}$ 因子，故 (4) 同样成立。由 (5)，新代表数为 $D^{1+o(1)}$。以它们和原来的 $K$ 个点组中心作两侧，按每条代表自身经过的组取旗。

置 $n=\sqrt D$。两侧规模为 $n^{2+o(1)}$，同侧分离至少 $e^{-o(t)}$，有 $n^{3+o(1)}$ 面误差至多 $e^{-t}$ 的旗。无穷处的欧氏单位代表换成最大模单位代表只付常数。由 [1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#main)，必须在有限处且 $p\le D^{1/2+o(1)},\ \log p\ge(1-o(1))t$。这恰好落入 1850 式 (2) 排除的范围。排除了 $\log r/\log D$ 的正极限。

## 3　每条线只计一次

因此 $r=D^{o(1)}$，$K\le D^{1/2+o(1)}$。将 $L'$ 中每条线任意分给一个使用它的组。各组所得质量至多 $D^{-1/2+o(1)}$，和为 $B\asymp_D K/\sqrt D$，故有 $K D^{-o(1)}$ 个组各得 $D^{-1/2+o(1)}$。由于每条线穿过实际点，线束条件在精度 $e^{-t}$ 成立。

若 $\log D/\log m$ 有小于二的子列极限，则这些质量均远大于 $1/k_0$。用 1850 式 (5) 的近线估计，
$$
                 K D^{-1-o(1)}\le D^{o(1)} K D^{-3/2},
$$
矛盾。线侧为 A 时即使极限是二，用 $k_+$ 也给相同矛盾。故必为 B，$D=m^{2+o(1)}$。此时 $W=KD^{-3/2}\le m^{-2+o(1)}$，1850 式 (4) 保证 $(v,t)\notin Z$。$\square$

---

<a id="english"></a>

# Many clusters per line force a near projective plane, leaving only pencils at the critical degree

Use the conclusion of [Note 1850, Section 3](1850_selecting_point_clusters_at_one_place_and_depth_from_large_heights.md#english). There are $K$ point groups $X$, each with lines $L_X$ through actual points of the group. Write $\asymp_D$ for equality up to factors $D^{o(1)}$.

**Proposition.** Necessarily
$$
      D=m^{2+o(1)},\qquad K\le m^{1+o(1)},\qquad
               (v,t)\notin Z,\qquad\text{lines have type B}.        \tag{1}
$$
We can retain $K D^{-o(1)}$ groups and shrink their $L_X$ to pairwise disjoint sets of mass $m^{-1+o(1)}$ each. Each line is within the $e^{-t}$ pencil condition at its group center.

## 1. Group multiplicity of a line

Let $r_l=\#\{X:l\in L_X\}$. By Note 1850, (3), and disjointness of point groups, $r_l\le D^{1/2+o(1)}$. Since $\sum_l\nu_l r_l\asymp_D K/\sqrt D$, take a dyadic level $r\le r_l<2r$ with line set $L'$ such that
$$
                  B=\nu(L')\asymp_D K/(r\sqrt D).                   \tag{2}
$$
Pass to a limit of $\log r/\log D$. First suppose this is positive.

Take a maximal subset of $L'$ separated by at least $e^{-t/8}$, of size $M$. Assign $L'$ to these representatives in $M$ disjoint groups each lying in a line ball. Each representative itself passes through actual points in at least $r$ different groups. Two distinct group centers have distance at least $e^{-o(t)}$, so at most one representative can pass through both groups. Indeed complete the two unit centers to a basis of absolute determinant at least $e^{-o(t)}$. A line meeting both groups pairs with each center to absolute value at most $e^{-t}$. Solving in this basis shows that any two such lines have distance at most $e^{-t+o(t)}$. At infinity $t\to\infty$ absorbs fixed factors. Hence
$$
                             Mr^2\le C K^2 .                         \tag{3}
$$

Put $b=B/(2M)$. Line groups of mass at least $b$ carry at least $B/2$ mass. Also $b\ge D^{-3-o(1)}$ by (2), (3) and $K\le2D$. If $b$ exceeds twice the largest individual line mass then $e(U)\ge1/2$ on these groups. By the $k_0$ ball estimate in Note 1850, (5), and monotonicity of $g_{k_0}(a)/a$,
$$
            B\min(\sqrt b,k_0 b)\le D^{o(1)}KD^{-3/2}.
$$
Including the alternative of $b$ at most twice the maximum line mass gives
$$
 b\le D^{o(1)}\max\{r^2/D^2,r/(k_0D),m^{-3+o(1)}\}
                      \le D^{o(1)}r D^{-3/2}.                       \tag{4}
$$
Use $r\le D^{1/2+o(1)},\ k_0\ge D^{1/2-o(1)},\ D\le m^{2+o(1)}$. On the other hand (2) and (3) give $b\ge D^{-o(1)}r/(K\sqrt D)$. Thus $K\asymp_D D$, and then $B\le1$ and (2) give
$$
                     r\asymp_D\sqrt D,\qquad B\asymp_D 1.           \tag{5}
$$

## 2. Separated line representatives

To ensure separation $e^{-o(t)}$ also on lines, choose anew a maximal subset of $L'$ of spacing at least $e^{-t/s}$, where $s=\lceil\log(2D)\rceil$. Inequality (3) still holds, and using Note 1850, (5), costs only an extra $D^{o(1)}$ factor, so (4) holds too. By (5) the new representative count is $D^{1+o(1)}$. Take these representatives and the original $K$ group centers, with flags from the groups hit by each representative itself.

Put $n=\sqrt D$. Both sizes are $n^{2+o(1)}$ with separation at least $e^{-o(t)}$ on each side. We have $n^{3+o(1)}$ flags with error at most $e^{-t}$. At infinity replacing Euclidean unit lifts by maximum-norm unit lifts costs a constant. By [Note 1845](1845_near_projective_planes_at_finite_precision_force_a_small_rational_prime.md#english) the place is finite with $p\le D^{1/2+o(1)},\ \log p\ge (1-o(1))t$. This is excluded in Note 1850, (2), ruling out a positive limit of $\log r/\log D$.

## 3. Counting each line once

Thus $r=D^{o(1)}$ and $K\le D^{1/2+o(1)}$. Assign each line of $L'$ arbitrarily to one of its groups. Each receives at most $D^{-1/2+o(1)}$ mass, with total $B\asymp_D K/\sqrt D$. Hence $K D^{-o(1)}$ groups receive $D^{-1/2+o(1)}$ each. Incidence with an actual point gives the pencil condition at precision $e^{-t}$.

If $\log D/\log m$ has a subsequential limit below two then all these masses are much larger than $1/k_0$. The line condition estimate in Note 1850, (5), would give
$$
                 K D^{-1-o(1)}\le D^{o(1)} K D^{-3/2},
$$
a contradiction. With lines of type A even a limit of two would give the same contradiction using $k_+$. Thus lines have type B and $D=m^{2+o(1)}$. Now $W=KD^{-3/2}\le m^{-2+o(1)}$ so Note 1850, (4), ensures $(v,t)\notin Z$. $\square$
