# Four-dimensional dimensional control: logarithmic-size, linear-codegree ball traces on logarithmically many lines

The preceding uniform three-line pair-cover theorem is special to R³: it rules out polynomial average degree for logarithmically sized true ball traces of bounded pair codegree on \(N^{o(1)}\) straight lines with logarithmic coordinate bit length. In R⁴ all of these conditions can hold simultaneously. The following explicit construction uses just r pairwise disjoint line carriers and a shared stock of rational sites, rational centers and rational radii. It realizes a two-dimensional grid of actual tangent-contact traces and then strictly open-ball traces.

## 1. One family of spheres tangent to a continuum of differently directed lines

For a unit direction \(u=(a,b,0,0)\) of the first coordinate plane, define the foot point
\[
                 p(u)=\left(0,0,-\frac{a^2-b^2}{4},-\frac{ab}{2}\right),
                 \qquad L_u=p(u)+\mathbb R u .
\]
The foot is perpendicular to u and
\[
                           \|p(u)\|^2=\frac1{16}.
\]
For real x,y choose the center
\[
                            c(x,y)=(x,y,x^2-y^2,2xy).
\]
Its scalar orthogonal projection onto L_u is \(t_u=ax+by\). The cancellation identity is
\[
      t_u^2+2p(u)\cdot c(x,y)=\frac{x^2+y^2}{2}.
\tag{1}
\]
Indeed, expand \(t_u^2\) using \(a^2+b^2=1\); its angular dependence is precisely the traceless quadratic pair \((x^2-y^2,2xy)\), canceled by the two foot coordinates. Thus
\[
 \begin{split}
 d(c(x,y),L_u)^2
 &=\|c(x,y)\|^2-t_u^2-2p(u)\cdot c(x,y)+\|p(u)\|^2\\
 &=(x^2+y^2)^2+(x^2+y^2)/2+1/16\\
 &=\left(x^2+y^2+\frac14\right)^2 .
 \end{split}
\tag{2}
\]
In particular the sphere of radius \(b(x,y)=x^2+y^2+1/4\) is exactly tangent to every line L_u, at its orthogonal foot on that carrier. The tangent spheres, as well as the lines, are genuine Euclidean objects, unrestricted in radius. The two traceless quadratic coordinates are essential to this explicit realization; only one such extra coordinate exists in a three-dimensional center graph over a two-dimensional parameter plane.

## 2. Finite rational stock on r logarithmically many lines

Choose an integer q≥4, set \(r=\lceil\log_2 q\rceil\ge2\), and for \(\ell=1,\ldots,r\) put
\[
    A_\ell=1-\ell^2,\qquad B_\ell=2\ell,\qquad D_\ell=1+\ell^2,\qquad
    u_\ell=(A_\ell/D_\ell,B_\ell/D_\ell,0,0).
\]
These are rational unit directions, pairwise nonparallel: their polar angle is \(2\arctan\ell\in[\pi/2,\pi)\), strictly increasing and in an interval shorter than π. Their foot points \(p(u_\ell)\) are distinct, since the doubled-angle pair distinguishes unit horizontal directions up to sign. Therefore their lines are pairwise disjoint: points on different such carriers have different last two coordinates.

On L_{u_\ell}, place one assigned label at every rational scalar coordinate \(t=m/D_\ell\) with integer m between the minimum and maximum of \(A_\ell i+B_\ell j\) over \(1\le i,j\le q\), inclusive. Unused intermediate scalar labels are deliberately retained. The label count on this line is exactly
\[
      n_\ell=(q-1)(|A_\ell|+B_\ell)+1.
\]
The total N is \(\Theta(qr^3)\), because \(\sum_{\ell=1}^r(|A_\ell|+B_\ell)=\Theta(r^3)\). Each carrier is uniformly spaced at \(\Delta_\ell=1/D_\ell\), with overall ratio at most \((1+r^2)/2=\Theta(r^2)\). Thus global consecutive scalar gap spread is polylogarithmic, much stronger than polynomial spread.

For every integer grid center \(c(i,j)\), \(1\le i,j\le q\), its exact tangent point on L_{u_\ell} is \(p(u_\ell)+[(A_\ell i+B_\ell j)/D_\ell]u_\ell\), one of the assigned labels. The corresponding tangent sphere has no other label on or inside it since the squared distance from a label of scalar t to c exceeds the tangent squared radius exactly by \((t-t_{u_\ell})^2\).

## 3. All traces are strict actual open balls with rational radii

Let \(D_{\max}=1+r^2\), and choose the same rational radius increment for every query,
\[
                            \eta=\frac{1}{64q^2D_{\max}^2}>0.
\]
Use radius \(b(i,j)+\eta\), rational and positive. For all 1≤i,j≤q, \(b(i,j)\le2q^2+1/4\), so
\[
   0< (b(i,j)+\eta)^2-b(i,j)^2
                       =2b(i,j)\eta+\eta^2 < \frac{1}{4D_{\max}^2}.
\tag{3}
\]
Every selected tangent point is consequently a strict hit. Every other label differs in scalar value by at least \(1/D_\ell\ge1/D_{\max}\), so its new squared power is at least \(3/(4D_{\max}^2)>0\). Thus every query has exactly r hits, one per line, and all signs strict. We have not substituted an infinitesimal or an approximate sphere.

Each site is explicitly rational, of form
\[
                   p(u_\ell)+(m/D_\ell)u_\ell .
\]
All numerators and denominators here are polynomially bounded in q and r, as are the center coordinates (bounded by 2q² in magnitude) and the rational radius \(i^2+j^2+1/4+\eta\). Hence the bit length of every coordinate and every radius numerator/denominator is O(log q+log r)=O(log N). No hidden transcendental directions or unbounded bit precision are involved.

## 4. Exact pair codegree and average degree

The q² traces are distinct. Indeed take any two labels on different carriers. Their prescribed scalar values t_\ell,t_k give the two independent linear equations
\[
            \frac{A_\ell}{D_\ell}i+\frac{B_\ell}{D_\ell}j=t_\ell,
            \qquad
            \frac{A_k}{D_k}i+\frac{B_k}{D_k}j=t_k .
\]
Since the directions are nonparallel, these equations have at most one real pair (i,j). Thus each cross-carrier pair occurs in at most one trace; same-carrier pairs occur in none. The pair codegree is at most one.

The total incidence degree across the stock is \(rq^2\). Therefore
\[
                 \frac{r q^2}{N}
                   =\Theta(q/r^2)=N^{1-o(1)},\qquad
                 r=\Theta(\ln N),\quad g=r,\quad W=O(r^2).
\]
This is a logarithmic-size, bounded-codegree, polynomial-average-degree true ball hypergraph with logarithmic bit precision on just logarithmically many straight lines in R⁴. It is an exact dimensional counter-control for the three-dimensional uniform pair-cover obstruction.

The construction is not a claim of a large strong-net lower bound: the displayed designated trace family may have an inexpensive hitting set by selecting labels on one carrier. Also the radii vary with i,j, so it does not assert the analogous fixed-unit-radius property. Its purpose is the precise sparse-incidence, support and precision comparison. It does not transfer to R³ because the second traceless quadratic foot coordinate is genuinely used, and indeed the uniform three-line pair-cover theorem proves that no alternative R³ realization with the same logarithmic carrier/precision profile can retain the polynomial-degree, bounded-codegree inventory.
