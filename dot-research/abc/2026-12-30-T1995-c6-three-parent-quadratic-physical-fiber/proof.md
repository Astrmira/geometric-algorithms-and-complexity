# Quadratically many true 2+1+1 facets near one fixed triangular face

## Theorem

There is a fixed rational inscribed 4-simplex with one triangular face \(F=\{A,B,C\}\) such that, for every integer \(m\ge1\) and every sufficiently small neighborhood radius of the three vertices, replacing A,B,C by respectively \(m,m+1,m+1\) rational points on the unit 3-sphere (and keeping the other two old vertices singleton) gives an inscribed 4-polytope with at least \(2m^2\) distinct strict tetrahedral facets, **all touching exactly these three parent clusters**, with contact partition \(1+2+1\) (one A, two B, one C). Every one of their normal limits supports the same old triangular face. The central two-dimensional fiber section through the old triangle barycenter has at least \(2m^2\) distinct boundary edges. The order is optimal for a total stock of \(3m+4\) points, since the number of tetrahedral facets in a simplicial 4-polytope is at most \(N(N-3)/2\); the strict prescribed facets persist under tiny generic perturbation preserving inscribedness.

This is a positive result about **three-parent local repeated contacts**, complementary to the exactly-one theorem for four distinct parents in ../c6-universal-transversal-simplex-lift/proof.md. It refutes a general linear count for three-parent facets near a triangular support. It is not a general high-transversal construction: its repeated contacts are consecutive in one common B-label order.

## 1. Fixed old rational simplex

Use coordinates \((x,y,z,w)\) and choose positive rational \(s,c\) with \(s^2+c^2=1\), \(c<1\), for instance \(s=3/5,\ c=4/5\). Set
\[
A=(-s,c,0,0),\quad B=(0,1,0,0),\quad C=(s,c,0,0),\quad
D=(0,0,-1,0),\quad E=(0,0,-4/5,3/5).
\]
These five unit points are affinely independent: A,B,C span the base xy-plane affinely, and D,E add independent z,w directions. For every \(0\le t\le1\), the nonzero outward normal \(n^0(t)=(0,0,1,t)\) supports exactly the old triangular face ABC, at height zero; D has height \(-1\) and E has height \(-4/5+3t/5\le-1/5\).

## 2. Two interleaved convex envelopes and a third programmable fan

Define the convex piecewise-affine functions of \(0\le t\le1\)
\[
f_A(t)=\max_{0\le p<m}\{a_p+b_p t\},\qquad
a_p=-1-4p(p+1),\quad b_p=4m+8mp,
\]
\[
f_C(t)=\max_{0\le p\le m}\{c_p+d_p t\},\qquad
c_p=-4p^2,\quad d_p=8mp.
\]
The consecutive A-line intersection times are \(p/m\) for \(1\le p<m\); the consecutive C-line intersection times are \((2p-1)/(2m)\) for \(1\le p\le m\). Both sequences of times are strictly increasing and both sequences of slopes strictly increasing, so these actually are the envelope breakpoints, and every open segment has a unique winning line. Equivalently \(f_A=-1+4mt+8m\sum_{j=2,4,\ldots,2m-2}(t-j/(2m))_+\) and \(f_C=8m\sum_{j=1,3,\ldots,2m-1}(t-j/(2m))_+\). Thus
\[
g(t)=f_A(t)-f_C(t)
\]
is a continuous triangular wave, starting at \(-1\), with slopes alternating \(+4m,-4m\) on the \(2m\) intervals \((j/(2m),(j+1)/(2m))\), \(0\le j<2m\), and traversing the full range \((-1,1)\) exactly once on each. The winning A,C index pair is \((\lfloor j/2\rfloor,\lceil j/2\rceil)\), different on every interval.

Build a B-envelope in a separate variable \(X\):
\[
X_\ell=\frac{2\ell/(m+1)-1}{2s},\quad 1\le\ell\le m,\qquad
x_\ell=\ell,\quad z_\ell=\frac{\ell(m-\ell)}{2s(m+1)},\quad 0\le\ell\le m .
\]
Here \(z_\ell-z_{\ell-1}=-X_\ell\), so the lines \(x_{\ell-1}X+z_{\ell-1}\) and \(x_\ell X+z_\ell\) cross at \(X_\ell\). Their strictly increasing slopes and increasing crossings imply at each such parameter they are the only two maximizing lines; all others are strictly below. These are the \(m\) ordinary consecutive upper-envelope breakpoints, within \((-1/(2s),1/(2s))\).

On each one of the \(2m\) triangular-wave intervals, the equation
\[
g(t)=2sX_\ell
\]
has a unique solution \(t_{j,\ell}\) in that open interval for every \(\ell=1,\ldots,m\). At it A,C have unique winners and B has its strict two-way tie. Moreover \(g'(t_{j,\ell})=\pm4m\ne0\).

## 3. Physical rational inscribed realization

For unit \(U\) and tangent \(v\perp U\), use the rational sphere chart
\[
S_U(v)=\frac{(1-\|v\|^2)U+2v}{1+\|v\|^2}.
\]
Let \(\epsilon,\delta>0\) be small. (They can simply be taken equal; the separate notation makes the hierarchy transparent.) Define
\[
P_{A,p}=S_A\bigl((\epsilon/2)(a_p e_z+b_p e_w)\bigr),\quad
P_{C,p}=S_C\bigl((\epsilon/2)(c_p e_z+d_p e_w)\bigr),
\]
\[
P_{B,\ell}=S_B\bigl((\delta/2)(x_\ell e_x+\epsilon z_\ell e_z)\bigr).
\]
All indicated directions are tangent at their respective old unit vectors. For rational small \(\epsilon,\delta\), the points are rational and exactly unit. The finitely many points inside each cluster are distinct, and the old parents separate the different clusters for small parameters.

Consider a spatial normal normalized as \(n=(\epsilon X,\epsilon Y,1,t)\). Heights divided by \(\epsilon\) at A/C have the uniform expansions
\[
H_{A,p}=-sX+cY+a_p+b_p t+O(\epsilon^2),\qquad
H_{C,p}=sX+cY+c_p+d_p t+O(\epsilon^2)
\]
on bounded \(X,Y,t\). For B,
\[
H_{B,\ell}=Y+\delta(x_\ell X+z_\ell)+O(\delta^2),
\]
again uniformly, and the B comparison between any two labels divided by \(\delta\) is the difference of their B-envelope lines plus \(O(\delta)\). These follow directly from the rational chart, with exact z,w height terms; in particular the B vertical base-coordinate change is order \(\delta^2\), and its normal-coordinate displacement is order \(\delta\epsilon\). The expansions hold jointly as \(\epsilon,\delta\to0\) along any positive path.

Fix one event \(t_{j,\ell}\). Use its winning A-index \(p\), winning C-index \(r\), and the two B-indices \(\ell-1,\ell\). The equations for their four actual heights to agree are *three linear equations* in \(X,Y,t\): take A−C, A−B, and the B-pair difference, the last divided by \(\delta\), after the common height normalization by \(\epsilon\). As \(\epsilon,\delta\to0\), these linear systems converge to
\[
2sX=a_p+b_pt-c_r-d_rt=g(t),\qquad
-sX+(c-1)Y+a_p+b_pt=0,\qquad
X=X_\ell .
\]
The limiting coefficient matrix is nonsingular because \(s>0,c<1\) and \(b_p-d_r=\pm4m\ne0\). Thus the actual coefficient matrix is nonsingular at sufficiently small \(\epsilon,\delta\), its solution converges to the ideal \(X_\ell,Y,t_{j,\ell}\), and the four actual contact points are affinely independent (the three contact differences are independent already on the three tested normal coordinates). The actual normal has the stipulated positive z component.

At this unique actual contact normal, every other A-label and C-label lies strictly below by the limiting strict winning inequalities in the heights divided by \(\epsilon\). Every other B-label lies strictly below by the limiting strict B-envelope inequalities in the differences divided by \(\epsilon\delta\). The two outsiders D,E lie strictly below because their unscaled heights remain separated from the common contact height near zero, by the old uniform gaps. So the four prescribed points form a **strict supporting tetrahedron** of the actual inscribed 4-polytope, not merely a formal or projected envelope event. For finitely many events, take one sufficiently small common rational \(\epsilon=\delta>0\); the clusters can be made arbitrarily small. The old limiting support normal is \(n^0(t_{j,\ell})\), with \(0<t_{j,\ell}<1\). All label quadruples are distinct, because each interval has a different A,C pair, and each threshold a different B pair.

This proves the claimed \(2m^2\) true tetrahedra in \(3m+4\) vertices. If a generic simplicial hull is desired, arbitrarily tiny independent rational sphere-chart perturbations preserve every strict prescribed support and avoid every affine 5-point degeneracy. All points on a sphere are extreme.

## 4. Distinct edges of a true two-dimensional section

Let \(\pi\) be orthogonal projection to the base xy-plane and \(q=(A+B+C)/3\) its triangular barycenter. The fiber \(L=\pi^{-1}(q)\) is a two-dimensional affine plane. For sufficiently small clusters, the projection of every triple containing one representative from each of A,B,C contains q strictly in its triangle, by nonvanishing determinant and positive barycentric coordinate continuity. This is uniform over all representatives.

Each prescribed tetrahedron has two such triples, formed by retaining either of its B contacts. Their intersection with L consists of two distinct interior-triangle barycentric points (if they were equal, that would contradict affine independence of the actual tetrahedron). The full tetrahedron meets L in the line segment between those points: the projection of its affine 3-plane has rank two and hence its fiber has dimension one, and the endpoints are on opposite triangular faces missing one of the B vertices. Every interior point on this segment has all four tetrahedron barycentric weights positive. The segment therefore contains points in the relative interior of the actual supporting facet.

The intersection \(P'\cap L\) is a genuine 2D convex polygon; q lies in the interior of the base projection and the full-dimensional P' has nonempty interior intersecting the fiber. Each facet's segment is one of its boundary edges: the restriction of the supporting equation to L has nonzero linear part \((1,t)\). Two such facets cannot give the same maximal polygon edge, or even distinct collinear subsegments of it. If they did, both supporting inequalities restricted to L would have the same equality line through that polygon edge, so an interior point of the first segment would lie on both supporting hyperplanes and in both actual facets, contradicting its membership in the relative interior of the first tetrahedron. Hence there are at least \(2m^2\) distinct edges in the physical section.

The quadratic order is asymptotically the maximum possible from N total vertices in dimension four: for a simplicial 4-polytope, each triangular ridge lies on two tetrahedral facets, so \(f_2=2f_3\); the Euler relation \(f_0-f_1+f_2-f_3=0\) gives \(f_3=f_1-N\le{N\choose2}-N\). The prescribed strict tetrahedra persist under a generic perturbation, so their quadratic count already has the optimal order without any genericity assumption on unexamined other facets.

## 5. Remaining challenge

The above facets are abundant but each contains two consecutive B labels. Taking every other B and all A,C prevents every prescribed facet, so counting alone does not give any strong C6 transversal. The construction exposes a genuine *multiplication* mechanism using two independent convex envelopes whose **difference** oscillates; with one such spectator envelope a single scalar convex function cannot create this many traversals. A useful further question is whether different triangular supports and different local pair orders can couple these oscillatory families so that no single low-cost independent choice survives. The theorem here makes no claim in that direction.
