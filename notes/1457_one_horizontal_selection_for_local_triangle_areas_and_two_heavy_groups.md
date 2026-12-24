# 1457　局部三角形面积只需一次横向选档，并可只计两批重端点

2026-12-24 UTC · 手册第 2 问 · [原面积界](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#main) · [移动原点](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#main) · [弦高区间](1456_chord_intervals_for_two_groups_of_positive_mass_and_a_gap_in_the_convex_hull.md#main) · [English proof](#english)

<a id="main"></a>

## 1　完整省去一个对数

平面有限支撑概率 $\mu$，横坐标互异。$R\ge2$，$L=\log_2(2R)$。对每个点 $p$，只看下面的二进横距 $\Delta$，其中 $B(p,r)=\{q:|x_q-x_p|\le r\}$，
$$
 R^{-2}\le\mu(B(p,\Delta/8))\le\tfrac12\mu(B(p,8\Delta)).
$$
记 $J(p,\Delta)$ 为经过 $p$ 且横跨距离在 $[\Delta/2,4\Delta]$ 内的非零三角形绝对仿射行列式的二进档集。令 $G=\sum_p\mu_p\sum_\Delta |J(p,\Delta)|$，$D_p$ 是经过 $p$ 的正三角形面积的最长倍增序列长度。对任意固定 $\xi>0$，
$$
 \begin{split}
 f(\mu,R)&=O_\xi(R^{1+\xi}+R L^2 G),\\
 f(\mu,R)&=O_\xi\left(R^{1+\xi}+R L^3\sum_p\mu_pD_p\right).
 \end{split}
$$
[1439](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english) 中的两式各省去一个完整的 $L$。若是 $q$ 维、高度至多 $H$ 的整数向量经同一实仿射或射影映射得到的点，第二式中的平均长度可分别换成 $q^2\log_2(2qH)$ 和 $q^3\log_2(2qH)$。

## 2　为什么一次选档够用

以整个重凸包的左右端点为底，取底线上方、横跨度左半段的点。相对左端点，只要两个重档的编号相差至少二，就能从中各取一个短组。若没有这样的两个档，两个相邻档就装下了常数比例的重集。此时才需要在其中一个档内以中位横坐标为原点选一次。两种情形都能得到两组各有 $\Omega_\xi(1/(RL))$ 质量的点。

两组中有一组通过上面的横距条件。只对这一组要求竖直余量。用凸包在该组横坐标处实际达到的最高值 $H_0$，一只三角形保证各处至少达到 $H_0/2$。删去这只三角形里的点后，留下的点个个都能向下走 $H_0/2$。另一组可以更高，也可以更低。

对近组按高度短分段，再按横坐标分成两半。用一条中位线选出近处的目标组、近端组和远端组。任意两端连线在目标点处的竖距均同号且不超过 $H_0/64$。当目标点位于两端之间时，用凸包上边。当目标点位于两端之外时，用近端上支撑和远端下支撑相接的那条线。故只需取两批重端点所要求的竖距区间的放大版刺点，费用至多为 $2G$ 对应的费用。下文给出所有量词和延长线情形。

<a id="english"></a>

# One horizontal selection for local triangle areas and two heavy groups

**Abstract.** For weak nets in the plane we save one logarithm in the bound using local triangle areas. We also restrict the required vertical distances to intervals certified by two groups of endpoints, each of mass at least a constant times $1/(R\log(2R))$. The site being moved may be outside the horizontal span of the endpoints. A common separating tangent handles that case.

## 1. Counts at a site

Let $\mu$ be a probability on a finite planar set $P$ of distinct abscissae with positive weights. Write $f(\mu,R)$ for the minimum weak $1/R$-net size for convex sets, $R\ge2$ and $L=\log_2(2R)$. Put $B(p,r)=\{v\in P:|x_v-x_p|\le r\}$. Use powers of two $\Delta$ satisfying
$$
        R^{-2}\le\mu(B(p,\Delta/8))\le\tfrac12\mu(B(p,8\Delta)).     \tag{1}
$$
Let $J(p,\Delta)$ be the bins $\lfloor\log_2 z\rfloor$ of nonzero absolute affine determinants $z$ of triples through $p$ of horizontal span between $\Delta/2$ and $4\Delta$. Let $D_p$ be the maximum length of a sequence of positive areas of triangles through $p$, each at least twice its predecessor. Write
$$
           G=\sum_p\mu_p\sum_{\Delta\ {\rm in}\ (1)} |J(p,\Delta)|,
                \qquad D=\sum_p\mu_pD_p .
$$
Then $G=O(LD)$. In each residue class of the binary exponent modulo six the mass at least doubles from one test to the next. At most $2D_p$ bins of the determinant can occur, by taking a single parity of the bin index.

We define a smaller count. For a threshold $\lambda>0$ consider two groups $U,V\subset P$ of mass at least $\lambda$ each. Require, for one $\Delta$ in (1), that
$$
 \begin{split}
  |x_u-x_p|&\le\Delta/128,\\
  \Delta\le |x_v-x_p|&\le 4\Delta,\qquad
  \Delta\le |x_v-x_u|\le 4\Delta
 \end{split}                                                        \tag{2}
$$
for $u\in U,v\in V$. The three sets of abscissae of $\{p\},U,V$ must be strictly ordered with disjoint spans, with $V$ at an end. Require all $y_p-b_{uv}(x_p)$ to have the same strict sign, where $b_{uv}$ is the entire affine graph. If the minimum and maximum of their magnitudes are $l,h$, record the closed interval $[l/2,2h]$.

Let $Q_p(\lambda)$ be the maximum number of disjoint recorded intervals at $p$, taking the union over all eligible $\Delta$ before counting. Put $Q(\lambda)=\sum_p\mu_p Q_p(\lambda)$. We have
$$
                Q(\lambda)\le 2G,\qquad Q_p(\lambda)\le\lambda^{-2}. \tag{3}
$$
For the first inequality choose any pair from the two groups. Its determinant with $p$ has a bin $j\in J(p,\Delta)$. Dividing by $|x_v-x_u|$ gives a magnitude in $[2^{j-2}/\Delta,2^{j+1}/\Delta)$. At least one of $2^{j-1}/\Delta,2^j/\Delta$ belongs to the recorded interval. For the second inequality disjoint intervals require disjoint products $U\times V$.

**Theorem 1.** For fixed $\xi>0$ there is $c_\xi>0$ such that for $\lambda=c_\xi/(RL)$,
$$
 \begin{aligned}
      f(\mu,R)&=O_\xi(R^{1+\xi}+RL^2Q(\lambda)),\\
      f(\mu,R)&=O_\xi(R^{1+\xi}+RL^2G),\\
      f(\mu,R)&=O_\xi(R^{1+\xi}+RL^3D).
 \end{aligned}                                                      \tag{4}
$$
The last two bounds each save one logarithm over the [previous local area argument](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english).

## 2. Finding two short groups

We work for sufficiently large $R$ depending on $\xi$, using the [elementary quadratic bound](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) for bounded $R$. Use the [moving-origin concentration estimate](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#english) at tolerances $1/(64R)$ and $1/(1024R)$. At cost $O_\xi(R^{1+\xi})$, for any missed convex set and any origin, on either side all but the tolerated mass is in $O_\xi(L)$ dyadic distance bins. Also use a strong net for triangles and segments at threshold $\eta/(RL)$, with $\eta>0$ small enough in terms of $\xi$, of cost $O_\xi(RL^2)$ by the finite VC dimension net theorem. All constants determining $\eta$ below can be chosen from the concentration bounds alone.

Let $K$ be the hull of the sites in a missed heavy set. Join the two horizontal extremes. Translate, shear and reflect for the argument so that their chord runs from $(0,0)$ to $(b,0)$ with $b>0$, and the set
$$
                S=\{p\in P\cap K:0<x_p\le b/2,\ y_p>0\}
$$
has mass at least $1/(8R)$. This uses the segment net. The tests and vertical magnitudes in Section 1 are invariant under these operations. We will find groups $P_1,P_2\subset S$ and a power of two $\Delta$ with the following properties.

1. Each group has mass at least $c_0/(RL)$ with $c_0>0$ depending only on $\xi$.
2. Each horizontal diameter is at most $\Delta/1024$ and at most $1/1024$ of its group's least abscissa.
3. All cross distances lie in $[\Delta,4\Delta]$.

By the first tolerance all but mass $1/(64R)$ of $S$ lies in at most $C_\xi L$ bins of $x$. Discard from this list any bin carrying less than $1/(64C_\xi RL)$ of $S$. Mass at least $3/(32R)$ remains.

If two remaining bins have indices differing by at least two, write them as $[a,2a),[d,2d)$ with $d\ge4a$. Take $\Delta=d/2$. Divide each bin into 4096 equal pieces and take a heaviest piece in each. Their distances are between $d/2$ and $2d$ and the diameter conditions hold.

Otherwise one bin $[a,2a)$ contains mass at least $3/(64R)$ of $S$. Split its selected sites at a cut avoiding them so both sides have mass at least $1/(128R)$, possible by the atom bound from the segment net. At the second tolerance each side has a distance bin from the cut carrying $\Omega_\xi(1/(RL))$ of these sites. If the two lower bin endpoints are $d_1,d_2$, take $\Delta=\max(d_1,d_2)$. Keep a heaviest one of 4096 equal pieces in each bin. The cut is inside $[a,2a)$, so $\Delta\le a$. The three properties follow again. In particular there is no second logarithmic loss in the masses.

Choose as $P_*$ the group with smaller $\max_{p\in P_i}\mu(B(p,\Delta/8))$, breaking ties arbitrarily. Every site of $P_*$ passes (1). Indeed its small ball contains its group, of mass at least $R^{-2}$ for large $R$. The two maximizing small balls are disjoint and both lie in every $B(p,8\Delta)$ for $p$ in either group. Denote the other group by $V_0$.

## 3. Controlling the extrapolation

Let $m=\min_{p\in P_*}x_p$ and $w$ be the horizontal diameter of $P_*$. Take
$$
          H=\max_{p\in P_*}\max\{y:(x_p,y)\in K\}.
$$
This is positive. The triangle joining a maximizing point of the hull to $(0,0),(b,0)$ reaches at least $H/2$ at every abscissa of $P_*$. To the left this uses $w\le m/1024$, and to the right it uses the half-span. Remove the sites of $P_*$ in this triangle. The net removes less than $\eta/(RL)$ in mass. Subdivide $[H/2,H]$ into 128 equal intervals and take a heaviest one among the remaining sites, obtaining $P'$ of mass $\Omega_\xi(1/(RL))$.

For all $u,p\in P'$ and $v\in V_0$,
$$
             |y_p-b_{uv}(x_p)|\le H/64 .                             \tag{5}
$$
Indeed if $v$ is to the left then the segment from $v$ to $(b,0)$ gives $y_v\le2H$. If it is to the right then the segment from $(0,0)$ to $v$ gives $y_v\le Hx_v/m$ at abscissa $m$. Therefore, writing $d=|x_v-x_u|\ge\Delta$ and using $x_v\le m+w+d$,
$$
 \begin{aligned}
 |b_{uv}(x_p)-y_u|
       &\le H\max(2,x_v/m)\,w/d\\
       &\le H\big(2w/d+(1+w/m)w/d+w/m\big)
          \le 5H/1024 .
 \end{aligned}
$$
Together with $|y_p-y_u|\le H/256$ this implies (5). No lower bound on the heights in $V_0$ is needed.

## 4. A common graph for all the moves

Reflect in the horizontal coordinate if needed so $V_0$ is to the right. Split $P'$ by abscissa into a left and a right group of masses at least a third of its mass. This is possible by taking $\eta$ sufficiently small. Bisect the left group and $V_0$ by the median line of [the two-edge argument](1456_chord_intervals_for_two_groups_of_positive_mass_and_a_gap_in_the_convex_hull.md#english). A fixed positive fraction of the right group lies strictly on one side, since the mass on any line in $K$ is less than $\eta/(RL)$. Retain these sites and the parts of the left group and $V_0$ on the opposite closed side. All three retained groups have mass at least $c_\xi/(RL)$ for sufficiently small $c_\xi>0$. Concretely one may first fix $c_0$ in Section 2, then take $\eta\le c_0/10^6$ and $c_\xi\le c_0/10^5$.

Call the retained far group $V$. If the middle group was above the median line, use it as the target group $T$ and the left group as $U$. If it was below, take the left group as $T$ and the middle group as $U$. In both cases
$$
                       y_p>b_{uv}(x_p)
                    \quad(p\in T,\ u\in U,\ v\in V).
$$
In the second case this follows by solving the strict inequality at the middle abscissa for the left ordinate. Thus (1), (2) and the positive sign test all hold at every target.

There is a single affine graph $g$ that at every target abscissa equals the maximum of all $b_{uv}$.

- If $T$ lies between $U,V$, take the top edge over their horizontal gap.
- If $T$ lies to the left of $U,V$, choose a slope $s$ such that $\max_{u\in U}(y_u-sx_u)=\min_{v\in V}(y_v-sx_v)$. Such a slope exists by continuity and horizontal separation. The graph with this common intercept is through one point of each group, with $U$ on or below it and $V$ on or above it. Every $b_{uv}$ is below or equal to it to the left of $U$, by affine extrapolation.

For each $p$ choose a minimum transversal of its recorded intervals by successive smallest right endpoints, of size $Q_p(\lambda)$. For every selected number $t$ prepare copies of $p$ vertically displaced by $\pm 2t$, each of weight $\mu_p$. For $p\in T$ the interval from $U,V$ has $l=y_p-g(x_p)$ and $h\le H/64$ by (5). One downward move is therefore of size between $l$ and $4h\le H/16$. It puts the copy between the original base and $g$, since $y_p\ge H/2$.

Over the span of $T$ the trapezoid between the base and $g$ is in $K$. At its two ends $0<g(x_p)<y_p$, and both vertical sides lie in $K$ by the original chord and the two sites. Convexity gives the whole trapezoid even when $g$ is a supporting tangent extended beyond $U$. It contains weight at least $\lambda$ in the translated copies.

Their total weight is $2Q(\lambda)$. If it is below $\lambda$ no such missed hull exists. Otherwise a strong net for trapezoids at normalized threshold $\lambda/(2Q(\lambda))$ costs $O_\xi(R L^2 Q(\lambda))$ by (3). Undoing the shears and reflections preserves this range family and the available moves. This proves (4). $\square$

## 5. Integer vectors and arbitrary real maps

Put $U_0=\log_2(2qH_0)$ for integer vectors of dimension $q$ and height at most $H_0\ge1$. The estimates for the images under a real affine map or a real projective map with nonzero denominators are respectively
$$
 \begin{split}
           O_\xi(R^{1+\xi}+R L^3 q^2 U_0),\\
           O_\xi(R^{1+\xi}+R L^3 q^3 U_0).
 \end{split}
$$
Indeed the [determinant and denominator estimates](1439_weak_nets_from_local_triangle_areas_and_images_of_integer_boxes.md#english) give $D_p=O(q^2U_0)$ in the affine case. In the projective case split the sites by denominator magnitude into at most $q$ classes with logarithmic widths $w_j$ summing to $O(qU_0)$. Within a class $D_p=O(q^2(U_0+w_j))$. With $a_j=U_0+w_j$, $a=\sum a_j$ and class mass $\mu_j$, use (4) on the normalized class at $R_j=\max(2,Ra\mu_j/a_j)$ if $R_j>2$, or at $2$ when the unnormalized target $a_j/(Ra)$ is attainable but $Ra\mu_j/a_j\le2$. Skip classes below their target. A heavy convex set reaches a target by summation. It suffices to consider $q\le R$ by the quadratic bound. Then $\log(2R_j)=O(L)$, $\sum R_j=O(Rq)$ and $\sum R_j a_j=O(RqU_0)$. Use exponent loss $\min(1,\xi)/3$ in (4). The sum of the power costs is $O_\xi((Rq)^{1+\min(1,\xi)/3})$, absorbed by $O_\xi(R^{1+\xi}+R q^3)$ by splitting at $q=R^{\min(1,\xi)/3}$. This proves the two estimates. The unrestricted order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) is still open.
