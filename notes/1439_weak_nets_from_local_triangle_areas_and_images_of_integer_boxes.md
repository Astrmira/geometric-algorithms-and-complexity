# 1439　从逐点三角形面积到平面弱网，整数盒的任意实仿射像和射影像

2026-12-24 UTC · [手册第 47.6 节第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [一般上界](1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　直接上界

设 $P$ 是任意有限平面点集，权重为概率 $\mu$。令 $R\ge2$，$L=\log_2(2R)$。对每个 $p$ 记 $D_p$ 为以它为顶点、另两点也在 $P$ 的全部非零三角形面积能给出的最长倍增序列长度。给定任意固定 $\xi>0$，全部凸集有大小
$$
              O_\xi\left(R^{1+\xi}
                         +R L^4\sum_{p\in P}\mu_pD_p\right)
$$
的弱 $1/R$ 网。第 1 节给出的局部版本只算横向有足够质量增长的尺度，且只看该尺度上的三角形。

若输入为 $[-H,H]^q$ 内任意整数向量经同一个实仿射映射或实射影映射所得，进一步有
$$
\begin{array}{ll}
\text{仿射像} & O_\xi(R^{1+\xi}+R L^4 q^2\log(2qH)),\\
\text{射影像} & O_\xi(R^{1+\xi}+R L^4 q^3\log(2qH)).
\end{array}
$$
允许逐点任意非零分母，映射系数无需有理。$q,H$ 可随 $R$ 增长。对 $H=R^{O(1)}$，$q\le R^{1/4-\delta}$ 的仿射像或 $q\le R^{1/6-\delta}$ 的射影像已省一个固定正幂，$\delta>0$ 固定。

<a id="route"></a>

## 2　证明思路

[固定顶点](1436_many_separated_triangle_areas_at_a_single_prescribed_vertex_outside_a_small_set.md)和 [算术限制](1437_affine_and_projective_integer_coordinates_for_the_planar_weak_net_obstruction.md)从临界表推出必要条件。这里直接造网。先用[所有原点的距离档控制](1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md)找到两簇点，它们在水平方向分离，且每个点在凸包内都能向下走一段。把两簇相对于局部弦的最大偏差记作 $D$。两簇中的**每个**点都能从经过自己的三角形估出 $D$。其中至少一簇的每个点还能从预先准备的短表读出横向尺度。因此按估值下移后，有一批点共同落入凸包内的一个梯形。最后只需对梯形取强网。

[整数线性形式的区间覆盖](1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md)同时用于分子和分母。分母各组单独使用不同门槛，以免对最大组宽重复计费。与[有位数界的竖移方法](282_planar_weak_nets_from_a_finite_list_of_vertical_shifts.md)的区别在于这里按顶点分别指定移量，即使非零面积比可以任意大也可使用。小位数整点上的原界可另取较小者。本文没有给一般点集上的 $D_p$ 合适的上界，手册紧阶仍待解决。

<a id="english"></a>

# Weak nets from local triangle areas and images of integer boxes

**Abstract.** At each planar site consider the maximum length of a doubling sequence of areas of triangles through it. For a finitely supported probability, let $D$ be the weighted average of these lengths. For every fixed $\xi>0$ we obtain weak $1/R$-nets for all convex sets of size $O_\xi(R^{1+\xi}+R\log^4(2R)D)$. A local form uses only certain horizontal scales at each site. For real affine or projective images of integer vectors of dimension $q$ and height at most $H$, one may replace $D$ in this estimate by $q^2\log(2qH)$ or $q^3\log(2qH)$, respectively. No height bound on the map is imposed.

## 1. The local estimate

Let $\mu$ be supported on a finite point set $P$ in the plane, with positive masses summing to one. Let $f(\mu,R)$ be the smallest number of points of the plane meeting all convex sets of mass at least $1/R$. Take $R\ge2$ and put $L=\log_2(2R)$. Choose axes so distinct sites have distinct abscissae. Write
$$
           B(p,r)=\{v\in P: |x_v-x_p|\le r\}.
$$
For each site $p$, use the powers of two $\Delta$ satisfying
$$
    R^{-2}\le \mu(B(p,\Delta/8))
                \le \tfrac12\mu(B(p,8\Delta)).                    \tag{1}
$$
There are $O(L)$ such powers. In any one of six residue classes of the exponent modulo six, the mass at least doubles from one test to the next.

Write $J(p,\Delta)$ for the set of binary logarithms rounded down of the nonzero absolute affine determinants on $p,u,v$ with $u,v\in P$ and horizontal span of the triple between $\Delta/2$ and $4\Delta$. The determinant is twice the area. Put
$$
             G=\sum_{p\in P}\mu_p\sum_{\Delta\ {\rm in}\ (1)}
                                    |J(p,\Delta)|.
$$

**Theorem 1.** For each fixed $0<\xi\le1$,
$$
 \begin{aligned}
          f(\mu,R)&=O_\xi(R^{1+\xi}+R L^3 G),\\
          f(\mu,R)&=O_\xi\left(R^{1+\xi}+R L^4\sum_p\mu_pD_p\right),
 \end{aligned}                                                     \tag{2}
$$
where $D_p$ is the longest sequence of positive triangle areas through $p$ with each term at least twice its predecessor. Indeed at most $2D_p$ bins are occupied, by keeping one parity of the bin index. Thus the second estimate follows from the first.

We use [the moving-origin estimate](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1438_logarithmically_many_distance_bins_simultaneously_at_every_origin.md#english), which follows from [the fixed-origin estimate, Lemmas 4 and 5](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1434_from_rectangle_selection_to_weak_nets_for_planar_convex_sets.md#english). For any tolerance $e\le1/2$ and fixed $\eta>0$ there are $O_\eta(e^{-1-\eta})$ guards such that for every missed convex set and every real $c$, on either side of $c$ the distances $|x-c|$ of all but mass $e$ occupy $O_\eta(\log(2/e))$ dyadic bins. We also use the finite VC dimension strong net theorem for triangles, segments and trapezoids, each of which is an intersection of a bounded number of halfplanes. The elementary quadratic weak-net bound is recalled in the same fixed-origin reference, Section 3.

## 2. Two groups with vertical room

Use the moving-origin estimate with $\eta=\xi/2$ at tolerances $1/(100R)$ and $c_1/(100RL)$, where $c_1>0$ will depend only on $\xi$. Their combined cost is $O_\xi(R^{1+\xi})$. Include strong nets for triangles and segments with mass threshold $c_2/(RL^2)$ for a sufficiently small fixed $c_2>0$. This costs $O_\xi(RL^3)$. We work with sufficiently large $R$ depending on $\xi$ throughout, using the quadratic bound in bounded ranges.

Suppose a convex set of mass at least $1/R$ misses these guards. Replace it by the hull $K$ of its sites. Join its two horizontal extremes by a line with graph $b$. The set cannot be a segment. Outside the segment, some side supplies mass at least $1/(3R)$. Reflect vertically if necessary so this side is above $b$. One horizontal half of the span supplies at least $1/(6R)$ there. Reflect horizontally if necessary to use the left half. The test (1) and the absolute determinants are unchanged by either reflection.

Measure abscissae from the left endpoint. By the first tolerance some positive dyadic bin in the left half contains at least $2c_1/(RL)$ mass above $b$, for an appropriate $c_1$ fixed using only that tolerance and $\xi$. At these sites the maximum height above $b$ is $A>0$. The triangle on a maximizing site and the two extremes reaches height at least $A/2$ at every such abscissa. On the left of the maximizing site this follows from the common bin, and on its right from the choice of half. By the triangle net we can retain a group of mass at least $c_1/(RL)$ whose heights lie in $[A/2,A]$. Every retained site carries the full downward segment of length $A/2$ in $K$.

Split this group at a vertical line $x=c$ avoiding its sites with at least a third of its mass on each side. This is possible since each atom in $K$ has mass less than the segment threshold. Use the second tolerance on both sides. On each side choose one distance bin $[d,2d)$ and then one of its 128 equal subintervals. The two resulting groups $P_1,P_2$ each have mass at least $c_3/(RL^2)$ for $c_3>0$ depending only on $\xi,c_1$. Take $c_2$ smaller than $c_3/10$ and $c_1/10$. The choice of $c_3$ does not use $c_2$.

Let $\Delta$ be the larger of the two left bin endpoints $d$ before subdivision. Each group has span at most $\Delta/128$. All cross distances are between $\Delta$ and $4\Delta$. The smaller of the two quantities
$$
                \max_{p\in P_i}\mu(B(p,\Delta/8)),\qquad i=1,2,
$$
identifies a group in which every site passes (1). Indeed each small ball contains its own group. Small balls centered at maximizing sites from opposite groups are disjoint and both are contained in every $B(p,8\Delta)$ for $p$ in the union. Also $c_3/(RL^2)\ge R^{-2}$ for large $R$.

## 3. One trapezoid inside the hull

Let $g$ be the line through the horizontal extremes of $P_1\cup P_2$. Write $W$ for the horizontal span of the union and put
$$
                  D=\max_{p\in P_1\cup P_2}|y_p-g(x_p)|.
$$
Here $0<D\le A/2$. Positivity follows from the segment net. The upper bound follows since $g-b$ interpolates endpoint heights in $[A/2,A]$.

For each $p$ in the group passing (1), some two other sites in the union form with it a triangle of absolute determinant at least $DW/3$. In fact the triangle on the two extremes and a site realizing $D$ has absolute determinant $DW$, and inserting $p$ writes its signed determinant as the sum of three signed determinants through $p$. Every triangle of the union with span $w$ has absolute determinant at most $2Dw$, by subtracting $g$. Therefore the chosen triangle cannot lie in just one of the two groups. It has span between $\Delta$ and $4\Delta$, and determinant between $D\Delta/3$ and $8D\Delta$.

Prepare, before any query, both vertical translates of $p$ by distance
$$
                          2^j/(32\Delta)
                \qquad (j\in J(p,\Delta))
$$
for every pair passing (1). Give each translated copy weight $\mu_p$. By the preceding paragraph, for each site of the chosen group one of the available downward distances belongs to $[D/192,D/4]$. Partition $[-D,D]$ into 2048 equal intervals. Some interval $[u,v]$ contains $y_p-g(x_p)$ for mass at least $c_3/(2048RL^2)$ of the group. Restrict the abscissa to the span of these sites and take the trapezoid
$$
                  g(x)+u-D/4\le y\le g(x)+v-D/192 .
$$
Both vertical ends lie inside the available downward segments of length at least $D$, since $v-u=D/1024$. Thus the trapezoid lies in $K$ by convexity. It carries at least the displayed mass in translated copies. In the other orientation use upward copies. Degenerate trapezoids are allowed.

The total weight of the list is $2G$. If $G\ge R$, the quadratic weak-net bound suffices. Otherwise a strong trapezoid net on this list costs $O_\xi(GRL^3)$, by normalizing the measure and using $\log(2+GRL^2)=O(L)$. If the whole list weighs less than the threshold, no such missed $K$ exists. This proves Theorem 1. $\square$

## 4. Arbitrary real images of integer vectors

Let $q,H\ge1$ be integers. Assume the support points are obtained from $z_p\in[-H,H]^q\cap\mathbb Z^q$. Repetitions in the image can be combined, choosing one representative per site. Write $U=\log_2(2qH)$.

**Theorem 2.** For an affine map $\widetilde p=b+Tz_p$ we have
$$
                      f(\mu,R)=O_\xi(R^{1+\xi}+R L^4 q^2 U).
$$
For a projective map $(\widetilde p,1)=Tz_p/d_p$ with arbitrary nonzero denominators we have
$$
                      f(\mu,R)=O_\xi(R^{1+\xi}+R L^4 q^3 U).
$$
An extra constant coordinate handles an affine numerator and denominator. No bound is imposed on the map's real coefficients.

**Proof.** By [the logarithmic cover lemma](https://github.com/Astrmira/geometric-algorithms-and-complexity/blob/main/notes/1435_sharp_counts_of_doubling_values_of_integer_linear_forms_and_their_quotients.md#english), the nonzero absolute readings of an integer vector of length $s$ and coefficient bound $K$ against a fixed real vector have logarithms in at most $s$ intervals of total length at most $s\log_2(3K\sqrt s)$. For the affine image, fixing $p$ leaves the readings
$$
                     \det(T(z_u-z_p),T(z_v-z_p)).
$$
They use $q^2$ coefficients of magnitude at most $4H^2$ against a fixed list of determinants of pairs of columns of $T$. Thus each $D_p=O(q^2 U)$. Apply Theorem 1.

For the projective image cover the logarithms of $|d_p|$ by at most $q$ intervals of lengths $w_j$ summing to $O(qU)$. Assign each site to one containing interval. In class $j$, for fixed $p$ the absolute determinant on three image points equals
$$
             \frac{|\det((\widetilde p,1),Tz_u,Tz_v)|}{|d_ud_v|}.
$$
The logarithms of positive numerators have a cover by $O(q^2)$ intervals of total length $O(q^2U)$ as before. Subtracting an interval of length $2w_j$ from each gives $D_p=O(q^2(U+w_j))$ within the class.

Let $\mu_j$ be the class mass, $a_j=U+w_j$, $a=\sum_j a_j=O(qU)$. Assign class $j$ threshold $a_j/(aR)$ in the original measure. Any heavy set reaches at least one threshold. Skip classes below their own threshold, and use Theorem 1 on each remaining normalized class with
$$
                       R_j=\max(2,Ra\mu_j/a_j).
$$
We may assume $q\le R$, by the quadratic bound. Then $\log(2R_j)=O(L)$, $\sum_j R_j=O(Rq)$ and $\sum_j R_j a_j=O(RqU)$. Apply Theorem 1 with exponent loss $\xi/3$. The first cost sums to $O_\xi((Rq)^{1+\xi/3})$. For $q\le R^{\xi/3}$ this is $O_\xi(R^{1+\xi})$ when $0<\xi\le1$, and otherwise it is $O_\xi(Rq^3)$. The remaining cost sums to $O_\xi(RL^4 q^3 U)$ as claimed. $\square$

Thus for polynomial $H$ the affine estimate saves a fixed power over $R^{3/2}$ for $q\le R^{1/4-\delta}$, and the projective estimate does so for $q\le R^{1/6-\delta}$, for each fixed $\delta>0$. Arbitrary point sets need not have short representations. The tight order in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21) remains open.
