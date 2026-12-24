# 1460　组内割线延长到远端，射影像的维数幂降至 $5/2$

2026-12-24 UTC · 手册第 2 问 · [两组自由的面积计数](1459_a_partition_inequality_for_triangle_areas_and_projective_images_of_integer_vectors.md#main) · [近端点](1458_the_nearer_endpoint_and_differences_of_opposite_secant_slopes.md#main) · [局部面积法](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#main) · [English proof](#english)

<a id="main"></a>

## 1　只有一个顶点可以自由换组

给定平面有限支撑概率 $\mu$，令 $f(\mu,R)$ 为针对所有凸集的最小弱 $1/R$ 网大小，$R\ge2$，$L=\log_2(2R)$。把支撑任意分为 $b\le R$ 组，组号为 $c(p)$。在 $p$ 处，另两点取自第 $i,j$ 组，所得非零仿射行列式绝对值的二进档数为 $a_{ij}(p)$。记
$$
       A_0=\sum_p\mu_p a_{c(p)c(p)}(p),\qquad
       A_1=\sum_p\mu_p\sum_j a_{c(p)j}(p).
$$
则对任意固定 $\xi>0$、任意实数 $1\le t\le b$，
$$
 f(\mu,R)\ll_\xi (RL^2 b)^{1+\xi}
                  +R L^5 t A_0+R L^4 A_1/t .
$$
关键在于，一个点和它附近**同组**的另一个点可以确定一条割线。只要能把它向远端延长并同时控制与众多远端点的高差，面积档只须枚举远端的组号。一般输入未必凸独立。预先刺中足够重的三角形后，对违反所需割线次序的点对，可以固定其中一个点，把另一个点圈入两个质量都很小的三角形的并。下文先做两次这样的筛选，再从两端挑出横距档较少的一端。

## 2　射影像的后果

设 $(p,1)=Tz_p/d_p$，其中 $T$ 是公共实矩阵，$z_p\in[-H,H]^q\cap\mathbb Z^q$，$d_p\ne0$，$q,H\ge1$。分母符号不限，$U=\log_2(2qH)$。由分母绝对值的对数分组，$b=O(q)$，$A_0=O(q^2 U)$，$A_1=O(q^3 U)$。得到
$$
                f(\mu,R)\ll_\xi R^{1+\xi}+R L^{9/2}q^{5/2}U .
$$
因此 $H$ 为多项式量级且 $q\le R^{1/5-\delta}$ 时，对每个固定 $\delta>0$ 都能比 $R^{3/2}$ 省去固定正幂。[双自由组估计](1459_a_partition_inequality_for_triangle_areas_and_projective_images_of_integer_vectors.md#english)给出的门槛是 $3/16$，对数代价较小。两种估计各有适用区间。一般平面点集没有相应的低维表示保证。

<a id="english"></a>

# Extending a same-class secant to a distant group

**Abstract.** For a weak net for convex sets in the plane we give a partition bound using only triangles in which the designated site and one other site belong to the same class. The secant through these two sites can be extended across an entire distant group. Two averaging arguments justify this construction without a convex-position assumption. For projective images of integer vectors of dimension $q$ this yields a dependence of order $q^{5/2}$ up to logarithms.

## 1. Statement

Let $\mu$ be a finitely supported probability in the plane, with positive masses $\mu_p$ at distinct sites. Write $f(\mu,R)$ for the minimum weak $1/R$-net size for convex sets, $R\ge2$ and $L=\log_2(2R)$. Partition the sites into $b\le R$ classes, allowing empty classes. Write $c(p)$ for the class of $p$. Let $a_{ij}(p)$ be the number of bins $\lfloor\log_2 z\rfloor$ of positive absolute affine determinants $z$ on $p,u,v$ with $c(u)=i,c(v)=j$. Put
$$
       A_0=\sum_p\mu_p a_{c(p)c(p)}(p),\qquad
       A_1=\sum_p\mu_p\sum_j a_{c(p)j}(p).
$$

**Theorem 1.** For fixed $\xi>0$ and real $1\le t\le b$,
$$
  f(\mu,R)\ll_\xi (RL^2 b)^{1+\xi}
                  +R L^5 t A_0+R L^4 A_1/t .                        \tag{1}
$$

We prove this for sufficiently large $R$ depending on $\xi$. Bounded $R$ follows from the [elementary quadratic bound](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). Rotate the axes so abscissae are distinct. Use the notation $B(p,r)=\{v:|x_v-x_p|\le r\}$. Prepare at each $p$ the powers of two $\Delta$ satisfying
$$
         R^{-4}\le \mu(B(p,\Delta/8))
                      \le \tfrac12\mu(B(p,8\Delta)).                \tag{2}
$$
There are $O(L)$ such powers at a site by doubling in each residue class of the exponent modulo six.

## 2. Four short groups

Use the [moving-origin theorem](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#english) at three tolerances
$$
     1/(64R),\qquad c_1/(100RL),\qquad
     \theta=w/(10^6 b),\qquad w=c_2/(RL^2).
$$
The positive constants $c_1,c_2\le1$ will be chosen successively in terms of $\xi$ alone. At each tolerance and for every origin, on either side all but the tolerated mass in a missed convex set lies in $O_\xi(L)$ dyadic distance bins. This uses $b\le R$. Include a strong net on the sites for triangles, segments and singletons at threshold $\theta$. These guards cost $O_\xi((RL^2 b)^{1+\xi})$ by concentration and the bounded VC dimension net theorem.

Take the hull $K$ of the sites of any heavy convex set missing the guards. Every triangle, segment or singleton in $K$ has mass below $\theta$. Translate, shear vertically and reflect so that the horizontal extremes of $K$ are $(0,0),(d,0)$, and the sites with $0<x\le d/2$, $y>0$ in $K$ have mass at least $1/(8R)$. This uses the segment bound on the base. These changes preserve (2), absolute determinants and vertical lengths.

By the first tolerance some bin $[a,2a)$ of $x$ carries mass at least $c_0/(RL)$ of these sites, for $0<c_0\le1$ depending only on $\xi$. Let $H$ be their maximum height in this bin. The triangle from the two extremes to a maximizing site reaches height at least $H/2$ throughout their abscissae, by the common bin on the left and the half-span on the right. Remove the sites in this triangle. Subdivide $[H/2,H]$ into 512 equal parts. For $c_1=c_0/2048$ and $c_2\le c_1$ a heaviest part retains mass at least $c_1/(RL)$.

Split these sites at an abscissa avoiding them with at least a third of this mass on each side, possible by the atom bound. Use the second tolerance around this cut. On each side a distance bin carries mass $\gg_\xi 1/(RL^2)$. Subdivide each bin into 1024 equal parts and keep a heaviest part on each side. If $D$ is the larger of the two lower bin endpoints, then $D\le a$, the horizontal diameters are at most $D/1024$, and all cross distances lie in $[D,4D]$. Split each retained part into two consecutive groups to get, from left to right,
$$
                             P_0,\ A,\ B,\ V_0 .
$$
All have mass at least $w$ by taking $c_2$ sufficiently small after the second concentration bound. All heights lie in one interval of width $H/1024$ in $[H/2,H]$.

## 3. A line above both outer groups

Write $b_{ij}$ for the affine graph through sites $i,j$. Sample $r\in A,s\in B$ independently using normalized masses on the two groups and put $g=b_{rs}$. For fixed $p\in P_0$ and $s$, the inequality $y_p\ge g(x_p)$ is equivalent to $y_r\le b_{ps}(x_r)$. Such an $r$ lies between the chord $ps$ and the base over the span of the chord. This trapezoid is in $K$ by convexity, and has mass below $2\theta$ by triangulating it. Thus the probability is at most $2\theta/w$. The same estimate for $v\in V_0$ follows by fixing $r,v$ and varying $s$. The sum of the two expected fractions of mass on or above $g$ is at most $4\theta/w<1/2$.

Choose $r,s$ so at least half the mass on each outer side is strictly below $g$. There the deficit $g(x)-y$ is at most $H/512$, since the absolute slope is at most $H/(1024D)$ and the extrapolation distance at most $D/1024$. Take weighted medians of the positive deficits in the two surviving groups. Let $\delta$ be the smaller of the medians. In the group attaining it keep deficits at most $\delta$. In the other group keep deficits at least $\delta$. Reflect horizontally if needed, renaming $r,s$ in increasing order, so the resulting groups $P,V$ satisfy
$$
 \begin{gathered}
          P<r<s<V,\qquad \mu(P),\mu(V)\ge w/4,\\
      0<g(x_p)-y_p\le\delta\le g(x_v)-y_v\le H/512
                       \qquad(p\in P,\ v\in V).
 \end{gathered}                                                      \tag{3}
$$
The order is by abscissa. Write $\ell$ for the left base endpoint after any reflection. Every selected abscissa has distance at least $a$ from $\ell$, since before reflection both distances to the extreme abscissae were at least $a$. The selected span is at most $a$.

## 4. A secant through two sites of one class

Call a pair in $P$, sorted as $x_i<x_j$, good if the graph $h=b_{ij}$ satisfies
$$
                        h(x_\ell)\ge0,\qquad h(x_r)>y_r.             \tag{4}
$$
For fixed $j$, failure of the first test puts $i$ below the chord $\ell j$ and above the base. For fixed $i$, failure of the second puts $j$ on or below the chord $ir$ and above the base. Each of these regions has mass below $2\theta$ as in Section 3.

Since $h(x_j)<g(x_j)$, (4) gives $h(x_v)>g(x_v)$ for every $v\in V$. Also $h(x_v)\le 2H$ by the first test, $y_j\le H$ and $x_v-x_j\le a\le x_j-x_\ell$. Thus every good pair works for the entire far group, in the sense that
$$
       \delta\le z_v=h(x_v)-y_v
          =\frac{|\det(i,j,v)|}{|x_i-x_j|}\le 2H
                                     \quad(v\in V),                 \tag{5}
$$
where the determinant uses homogeneous coordinates with final entry one.

Discard the classes in $P$ of mass below $w/(16b)$ there, losing at most $w/16$. Fix one remaining class of mass $M$ in $P$ and count ordered pairs $p,u$ in this part with product weights. Diagonal and bad pairs have total weight at most $M\theta+8M\theta$. For a distinct pair let $\Delta$ be the power of two with $\Delta\le |x_p-x_u|<2\Delta$.

For fixed $u$ the mass of $p$ failing the lower bound of (2) is at most
$$
                    2\theta+O_\xi(LR^{-4})\le3\theta .
$$
Indeed the third tolerance around $u$ leaves $O_\xi(L)$ bins after the exceptions. Split each signed bin into sixteen equal intervals. Any interval containing a failure fits in the small ball of that site and has mass below $R^{-4}$. The final comparison uses $b\le R$ and sufficiently large $R$. The same argument works with $p,u$ exchanged.

More than $9M^2/10$ of pair weight survives. The two small balls are disjoint and fit in each of the two larger balls in (2). At least one endpoint therefore satisfies (2), as in the [nearer endpoint argument](1458_the_nearer_endpoint_and_differences_of_opposite_secant_slopes.md#english). By symmetry and projection, mass at least $M/3$ of first sites $p$ admits a good partner $u$ of the same class with (2) at $p$. Summing yields a set $P'\subset P$ of such sites of mass at least $w/20$.

## 5. Hitting one trapezoid

Independently of the hull, for every class of total mass $\mu_i\ge w/(8t)$ place a weak net on its normalized measure at parameter $R_i=\max(2,8\mu_i t/w)$. Use the [local area bound, Theorem 1](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english). Since a doubling sequence uses at most one term per bin, the cost is
$$
   O_\xi\left(\sum_i R_i^{1+\xi}
      + \sum_i R_i\log_2^3(2R_i)
                    \sum_{p:c(p)=i}\frac{\mu_p}{\mu_i}a_{ii}(p)\right)
       \ll_\xi (RL^2 t)^{1+\xi}+R L^5 t A_0 ,
$$
where only used classes are summed. Indeed $R_i\le16\mu_i t/w$ and $t\le b\le R$. If $K$ remains unhit, each class contributes less than $w/(8t)$ to $K$. Thus $V$ represents more than $t$ classes.

For every site $p$, every $\Delta$ satisfying (2), every class $j$ and every determinant bin $k$ counted by $a_{c(p)j}(p)$, prepare copies of $p$ displaced vertically by
$$
                  \pm 2^e\,2^k/\Delta\qquad(-4\le e\le1,\ e\in\mathbb Z).
$$
Give each weight $\mu_p$, preserving multiplicities. The total weight $W$ is $O(L A_1)$.

For $p\in P'$ choose the partner $u$ just proved to exist. For each class $j$ represented in $V$ choose one $v$ of that class there. With the determinant bin for $p,u,v$, (5) gives
$$
                   z_v/2<2^k/\Delta\le 2z_v .
$$
One of our lengths lies in $[\delta,H/4]$. Indeed the unscaled value is in $(\delta/2,4H]$. Double it if below $\delta$, or halve it at most four times if above $H/4$, using $\delta\le H/512$. Moving down by this length lands between the base and $g-\delta$ by (3) and $y_p\ge H/2$.

Over the span of $P'$ the trapezoid between these graphs is in $K$. At each end the upper graph has height between zero and that of the site there, so both vertical sides lie in $K$. Convexity gives containment, including the degenerate case. The shear and reflections preserve the family of trapezoids with vertical sides and the available moves. This one trapezoid has weight at least $wt/20$, counting a separate copy for each represented class at each such $p$.

If $W<wt/20$ there is no remaining hull. If $20W/(wt)\ge R^2$ the quadratic bound suffices. Otherwise a strong net for trapezoids at normalized threshold $wt/(20W)$ costs
$$
                    O(LW/(wt))=O_\xi(R L^4 A_1/t).
$$
This proves (1). $\square$

## 6. Projective images

**Corollary 2.** Suppose $(p,1)=Tz_p/d_p$ for one real matrix $T$, with $z_p\in[-H,H]^q\cap\mathbb Z^q$, $q,H\ge1$ and $d_p\ne0$ of either sign. Let $U=\log_2(2qH)$. Then
$$
                f(\mu,R)\ll_\xi R^{1+\xi}+R L^{9/2}q^{5/2}U .       \tag{6}
$$

*Proof.* Use the [denominator partition, Theorem 3](1459_a_partition_inequality_for_triangle_areas_and_projective_images_of_integer_vectors.md#english). In detail, the logarithms of $|d_p|$ lie in $O(q)$ intervals of width $U$ by the [integer reading bound](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english). Assign one such class to each site and pad with empty classes so $q\le b=O(q)$. At fixed $p$ the numerator $|\det((p,1),Tz_u,Tz_v)|$ is the magnitude of a linear form on $q^2$ integer products bounded by $H^2$. The logarithms of its nonzero magnitudes admit a cover by $O(q^2)$ intervals of total width $O(q^2U)$. Within each class pair the logarithm of $|d_ud_v|$ has width at most $2U$. Subtraction gives $a_{ij}(p)=O(q^2U)$, so
$$
                      A_0=O(q^2U),\qquad A_1=O(q^3U).
$$

We may assume $0<\xi\le1$ and $b\le R$ by the quadratic bound. If $q<L$, the [earlier bound with $L^3 q^3$](1457_one_horizontal_selection_for_local_triangle_areas_and_two_heavy_groups.md#english) suffices. Otherwise take $t=\sqrt{q/L}$ and exponent loss $\xi/4$ in (1). The last two terms give the second term of (6). If $q\le R^{\xi/4}$ then $(RL^2 b)^{1+\xi/4}\ll_\xi R^{1+\xi}$. For larger $q$, use $R^{\xi/4}<q$ to get
$$
           (RL^2 b)^{1+\xi/4}\ll R L^{5/2}q^{9/4}.
$$
This proves (6). $\square$

In particular if $H$ is polynomial in $R$, any fixed $\gamma>0$ and $q\le R^{1/5-\gamma}$ give a fixed power saving over $R^{3/2}$. This is a restriction on the input to [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21).
