# 1442　平面格点凸集弱网与 Danzer–Rogers 问题等价

2026-12-24 UTC · [手册第 2 问](https://arxiv.org/pdf/1702.03676#page=21) · [格点强网](1440_a_sharp_number_of_summands_for_weak_nets_from_projective_sumsets.md#english) · [English proof](#english)

<a id="main"></a>

## 1　两边的参数

令 $D_d(R)$ 为刺穿单位立方体内所有体积至少 $1/R$ 的凸体所需的最少点数。令 $L_d(R)$ 为任意有限非空格点凸集 $P=\operatorname{conv}(P)\cap\mathbb Z^d$ 上，均匀权下全体凸集弱 $1/R$ 网所需的最大点数。允许低维情形。则
$$
     D_2(R)\ \le\ L_2(2R),\qquad
     L_2(R)\ \le\ D_2(48R)+4R .
$$
实际上第一个方向只用边长为 $O(R)$ 个格点的方格。第二个方向允许任意格基、任意长宽比以及共线重集。由 [Solomon–Weiss 定理 1.4](https://arxiv.org/pdf/1406.3807#page=2)，平面 $L_2(R)=O(R)$ 等价于存在增长为 $O(t^2)$ 的 Danzer 集。两个方向都不要求找到最优常数。

<a id="proof"></a>

## 2　共线和非共线须分别处理

设 $n=|P|$，$k=\lceil n/R\rceil$。取不超过 $k$ 的最大二次幂 $q$，每个坐标选出现最少的一个模 $q$ 剩余类。任一含 $k$ 个格点的线段都含至少 $q$ 个按本原方向连续排列的格点。该方向总有一个奇坐标，故两个剩余类的并在 $P$ 中用不到 $4R$ 点就能处理这类线段。任意固定维的直线也有同一结论。

非共线的 $k$ 个格点张成面积至少 $k/6$ 的多边形。用 $P$ 中面积最大三角形给全体点定标，单位方形内所占面积至少 $1/(48R)$。反向用足够细的方格离散化。证明还给出任意固定维下细方格强网与连续体积网的双向比较。对任意平面输入，第 2 问的紧阶仍待确定。

<a id="english"></a>

# Planar lattice weak nets and the Danzer–Rogers problem

**Abstract.** Linear weak nets for uniform measures on arbitrary planar lattice polygons, including all their lattice points, are equivalent to a finite-density Danzer set in the plane. We give explicit parameter comparisons. Segments are handled by two residue classes, independently of the aspect ratio. In every fixed dimension we also compare strong nets on sufficiently fine grids with volume nets.

## 1. Three net functions

For real $R\ge1$ let $D_d(R)$ be the minimum number of points in the unit cube meeting every compact convex subset of volume at least $1/R$. Write $L_d(R)$ for the supremum, over all finite nonempty
$$
             P=\operatorname{conv}(P)\cap\mathbb Z^d,
$$
of the minimum size of a weak $1/R$-net for convex sets, with uniform mass on $P$. In a weak net the points are unrestricted. A strong net uses only sites of $P$. For the $N^d$ cell centers of the regular subdivision of the cube into $N^d$ cubes, denote the two minima by $W_{d,N}(R)$ and $S_{d,N}(R)$. In the discrete problems it suffices to hit convex hulls of heavy sets of sites. Thus no closedness assumption on the query sets is needed.

**Theorem 1.** For $N\ge4dR$,
$$
       D_d(R)\le W_{d,N}(2R)\le L_d(2R),
       \qquad S_{d,N}(R)\le D_d(2R).
                                                        \tag{1}
$$
For every $R\ge1$,
$$
                       L_2(R)\le D_2(48R)+4R .            \tag{2}
$$
Consequently a linear bound for $L_2$ is equivalent to a positive answer to the planar Danzer problem. Here we use the finite-to-infinite equivalence of [Solomon and Weiss, Theorem 1.4](https://arxiv.org/pdf/1406.3807#page=2). In that formulation one can also work with arbitrarily oriented boxes, since a convex body contains a box of at least a dimension-dependent fraction of its volume.

## 2. Fine grids

Write $B=[-1,1]^d$. For compact convex $K$ in the unit cube let
$$
               K_{-t}=\{x:x+tB\subseteq K\}.
$$
Eroding in one coordinate direction removes at most $2t$ in volume. Indeed every nonempty fiber is an interval, and the projection has measure at most one. Eroding successively in all coordinates gives
$$
                    |K_{-t}|\ge |K|-2dt .                \tag{3}
$$
Here $|\cdot|$ on bodies denotes volume. For $|K|\ge1/R$ the cells with centers in $K$ cover $K_{-1/(2N)}$, so their fraction is at least $1/(2R)$. A weak net on the centers therefore hits all these bodies. Delete points outside the cube. The grid is affinely equivalent to a lattice box, proving the first two inequalities in (1).

Conversely, let $K$ be the hull of at least $N^d/R$ centers. The union of their cells is contained in $A=K+B/(2N)$, itself inside the unit cube. Hence $|A|\ge1/R$. For a closed convex set $K$ one has $(K+tB)_{-t}=K$ by separation, or by comparing support functions. Thus
$$
           |K_{-1/(2N)}|=|A_{-1/N}|\ge 1/R-2d/N\ge1/(2R).
$$
Round each member of a volume net at parameter $2R$ to a nearest cell center in the sup norm. At least one such member belongs to $K_{-1/(2N)}$ and its rounded image belongs to $K$. This proves the strong assertion, including any fixed convention for ties.

## 3. Lines at every scale

**Lemma 2.** Let $P$ be as above in any dimension, $n=|P|$, and $1\le k\le n$ an integer. Fewer than $2dn/k$ sites suffice to hit all segments containing at least $k$ sites.

**Proof.** Take the largest power of two $q\le k$. For each coordinate choose a residue class modulo $q$ containing at most $n/q$ sites, and take the union of these $d$ selections. When $q=1$ the assertion is immediate. Otherwise the sites of a segment form a contiguous string on a lattice line by convexity and saturation. Its primitive integer direction has an odd coordinate. In that coordinate any $q$ consecutive sites cover every residue. The cost is at most $dn/q<2dn/k$. $\square$

The segment itself may be a subsegment of a much longer lattice chord. The selection works simultaneously for all primitive directions.

## 4. Arbitrary planar lattice polygons

Let $k=\lceil n/R\rceil$. Use Lemma 2 for the collinear queries. We can assume the whole set spans the plane. For a noncollinear subset of $s\ge k$ sites, triangulate its convex hull using every site in that subset. There are at least $s-2$ triangles, each of area at least $1/2$, by integrality of the determinant. The area is therefore at least $s/6\ge k/6$.

For the entire set $P$ the area is at most $n$. For completeness, in a triangulation using all its sites every triangle has area $1/2$. A triangle of larger area would, after moving one vertex to zero, have a nonzero lattice point in the half-open parallelogram on its two edge vectors, by the index formula. Either this point or its reflection in the parallelogram center is a lattice point of the triangle other than a vertex. Saturation rules this out. The triangulation has fewer than $2n$ faces of dimension two.

Choose a maximum-area triangle from $P$ and send it by an affine map to $0,e_1,e_2$. Each of the two coordinates of any other site has absolute value at most one, by replacement of a vertex. The inverse image of $[-1,1]^2$ is a parallelogram of area at most $8n$ containing $P$. After normalizing that parallelogram to the unit square, every noncollinear heavy hull has area at least $k/(48n)\ge1/(48R)$. Pull back a volume net and add the at most $4R$ sites from Lemma 2. This proves (2). $\square$

If a probability measure on such a polygon has individual masses at most $M/n$, use the uniform bound at parameter $MR$. In particular, arbitrary holes in the sample are allowed at the cost of the reciprocal density in the lattice completion. All comparisons for discrete weak nets are invariant under invertible affine maps.

For general inputs in [Handbook Problem 2](https://arxiv.org/pdf/1702.03676#page=21), there need be no lattice completion of bounded relative size. The estimate for $L_2$ concerns this specific class.
