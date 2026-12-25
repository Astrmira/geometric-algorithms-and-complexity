# 1542　指定多个过点，曲面次数、曲线族维数和有限重数的统一界

2026-12-25 UTC · 手册第 2 问的关联几何支线 · [一个光滑点](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#main) · [曲面的逆定理](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md#main) · [English proof](#english)

<a id="main"></a>
## 1　让同一条曲线在几个点分别承担消失阶数

在次数为 $e$ 的复不可约射影曲面上，固定 $s$ 个不同的光滑点。考虑同时经过这些点、次数至多 $D$ 的不同不可约曲线。

* 若有无穷多条，则 $e\le D^2/s$。
* 若 $e>D^2/s$，这些曲线的次数总和至多 $16s(D+1)^4 e$。
* 特别地，$e>D^2/2$ 时任意两个不同光滑点至多共用有界多条，界不依赖曲面系数。[逆定理](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md)中的维数判断还可以由此独立得到。

更一般地，在 $r$ 维不可约簇上，若过这 $s$ 个光滑点的曲线的并 Zariski 稠密，则次数至多 $D^r/s^{r-1}$。当 $s$ 整除 $D$ 时，每个维数、每个参数都能取等号。

例如 $r=2$，令 $a=D/s$。在曲面 $Z=(Y-X^D)^a$ 上取曲线
$$
           (X,Y,Z)=(t,t^D+f(t), f(t)^a),\qquad \deg f\le s.
$$
曲面次数为 $D^2/s$，曲线族有 $s+1$ 个参数。给定横坐标不同的 $s$ 个点后还有一维自由度，曲线的并覆盖除了这批横坐标以外的全部仿射纤维。这里只断言整除时的精确取等，不主张舍去小数后对所有整数参数都能达到。

<a id="english"></a>
# Several points and the degree cost of a family of curves

**Abstract.** Let $s$ smooth points on an irreducible variety of dimension $r$ be fixed. If the union of the curves of degree at most $D$ containing all the points is dense, the variety has degree at most $D^r/s^{r-1}$. There is equality in every dimension whenever $s$ divides $D$. On a surface above the threshold we give a uniform finite bound on the total degree of the curves through the prescribed points, even for special positions of the points.

## 1. Sharing the order of vanishing

We work over the complex numbers, take projective degrees and require curves to be irreducible. Density is Zariski density. Fix distinct points $p_1,\dots,p_s$ on an irreducible projective variety $X$ of dimension $r\ge2$. Write $m_j=\operatorname{mult}_{p_j}X$, with value one at a smooth point.

**Theorem 1.** Suppose the union of the curves on $X$ of degree at most $D$ containing all the $p_j$ is dense in $X$. Then
$$
              \deg X\le
            {D^r\over\left(\sum_{j=1}^s m_j^{-1/(r-1)}\right)^{r-1}}.   \tag{1}
$$

*Proof.* Work in an affine chart containing all the points, and use the notation $A_h$ of [the one-point argument](1540_the_sharp_degree_of_a_surface_infinitely_ruled_by_curves.md#english). If a polynomial of degree at most $h$ vanishes to orders at least $k_j$ on a curve $C$ at the indicated points, in the sense of membership in powers of the local maximal ideals, and
$$
                         \sum_j k_j> h\deg C ,
$$
it vanishes identically on $C$. Indeed repeat the argument of Lemma 2 there with the direct sum of all the local quotients. Its dimension is at least $\sum_j k_j$. For each fixed choice of the orders, restrictions of sufficiently large degree surject onto this sum by the Chinese remainder theorem for powers of distinct maximal ideals. Localization does not change the quotients. If the polynomial is nonzero on $C$, its multiples have codimension $h\deg C$ in all sufficiently large degrees, a contradiction.

Take positive real weights $\theta_j$ summing to one and put $k_j=\lfloor\theta_j D h\rfloor+1$. The map from $A_h(X)$ to the sum of the local quotients on $X$ is injective. Indeed any kernel element vanishes identically on each of the curves in the hypothesis and hence on $X$. Comparing the leading coefficients of the Hilbert and Hilbert–Samuel polynomials gives
$$
                          \deg X\le D^r\sum_j m_j\theta_j^r .
$$
Take $\theta_j$ proportional to $m_j^{-1/(r-1)}$. This gives (1). $\square$

## 2. Uniform finite bounds on a surface

**Theorem 2.** Suppose $r=2$, all $p_j$ are smooth, and $e=\deg X>D^2/s$. The sum of degrees of the distinct curves in Theorem 1 through these points is at most
$$
                               16s(D+1)^4 e .                         \tag{2}
$$
No hypothesis of density, general position or smoothness of the curves is needed.

*Proof.* For a surface in three-space put $b=16s(D+1)^4$, $u=\lfloor D^2/s\rfloor+1$ and $k=\lfloor Db/s\rfloor+1$. Since $e\ge u$, the dimension of $A_b(X)$ is at least
$$
               \sum_{i=0}^{u-1}\binom{b-i+2}{2}
                 \ge \tfrac12 u(b-u)^2
                 > \tfrac12 s(Db/s+2)^2
                 \ge s\binom{k+1}{2}.
$$
For the strict inequality, divide by $b^2/2$. The lower estimate is at least $u-2u^2/b\ge D^2/s+7/(8s)$, while $D^2/s+4D/b+4s/b^2<D^2/s+1/(2s)$.

The right side is the dimension of the sum of order-$k$ local quotients. The kernel gives a polynomial cutting the surface properly and containing all the curves, by the first paragraph of the preceding proof. Bézout gives (2).

In a higher ambient space, the same lower bound for $\dim A_b(X)$ follows by general linear projection to three-space. For completeness, choose a projective center of codimension four disjoint from $X$. For each distinct pair of points of $X$, meeting the line through that pair imposes three conditions on the center. Thus for a general center the locus of such pairs identified by projection has dimension at most one, by the dimension bound $4-3=1$. The projection is birational onto its image in characteristic zero and the degree is preserved, since the hyperplane bundle pulls back to the given hyperplane bundle. Pull back the degree-$b$ restrictions from the image before imposing the local conditions on $X$. A planar $X$ can simply be embedded in three-space. This proves the full assertion. $\square$

For instance, when $e>D^2/2$ each pair of smooth points has bounded common multiplicity. This gives a second proof of the parameter restriction in the [inverse theorem](1541_an_inverse_theorem_above_half_the_maximum_degree_for_infinitely_ruled_surfaces.md#english). More generally a positive-dimensional irreducible family of dimension $h\ge2$ has infinitely many curves through $h-1$ general points. At each step a positive-dimensional family of distinct curves sweeps a dense set on a surface. The incidence variety with one point has dimension one more than the family, so a general point leaves dimension one less. Iterating on a component of the expected dimension proves the claim. Consequently $e\le D^2/(h-1)$. The finite assertion is useful even when one is given just a list of curves.

## 3. Simultaneous sharpness

Take $s\mid D$ and put $a=D/s$. In affine $r$-space with coordinates $(t,u_2,\dots,u_r)$ use the polynomial embedding
$$
       X_1=t,\qquad X_2=t^D+u_2,\qquad
       X_i=u_{i-1}^a+u_i\ (3\le i\le r),\qquad X_{r+1}=u_r^a .
$$
Its image is a smooth graph. Recover $u_2=X_2-X_1^D$ and then $u_i=X_i-u_{i-1}^a$. The last equation gives the irreducible equation of a hypersurface of degree $D a^{r-1}=D^r/s^{r-1}$, unchanged on taking the projective closure.

Use all graphs $u_i=f_i(t)$ of polynomials of degree at most $s$. The image curves have degree at most $D$ by their polynomial parametrizations, with first coordinate $t$. Given $s$ points of the affine image with distinct first coordinates, interpolate each $f_i$ separately. At any one other abscissa one may prescribe all the values arbitrarily. Thus the union of the curves through the $s$ points is dense. This proves sharpness. In dimension two the family has dimension $s+1$, since the inverse recovers every coefficient of its single polynomial. $\square$

The estimate concerns exact curves and common points. It does not apply an order-of-vanishing test to noisy incidence data.
