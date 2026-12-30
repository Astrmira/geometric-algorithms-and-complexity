# A real fixed-latitude spherical shallow-pair obstruction in arbitrarily small polar patches

For every \(h,m\ge2\), there is a real \((h+m)\)-site stock on \(S^3\), with a fixed latitude of unit query normals
\[
n=(r u,D),\qquad u\in S^2,\quad 0<r,\quad D>0,\quad r^2+D^2=1,
\]
such that all \(hm\) cross pairs between two classes of sizes \(h,m\) are genuine strict two-label cap traces with these normals and variable threshold. The sites and normals can all be rational, lying arbitrarily close to the north pole. Each query corresponds to a bounded Euclidean ball in one common stereographic chart. Thus fixed latitude, even in an arbitrarily small polar patch, does not alone yield a linear shallow co-hit pair graph. The construction does **not** force superlinear strong nets at a large threshold, or a bounded mean-residual-to-margin ratio in the ten-equation model.

## Exact two-orbit construction

Use a fixed rational unit pair \((D,r)\), with \(3/4\le D<1\), \(0<r\le D\); it may be arbitrarily near \((1,0)\). Write
\[
v(t)=((1-t^2)/(1+t^2),2t/(1+t^2)),\qquad
\lambda=1/[1024(m+1)^2],\qquad
a=(r/D)(1-\lambda).
\]
Write \((d_g,g)=v(a)\), and \(t_j=j/(m+1),\ j=1,\ldots,m\). The guard labels are
\[
y_j=(g v(t_j),0,d_g)\in S^3 .
\]
Their common maximal score at equatorial query latitude is just above \(D\), by the exact identity
\[
rg+Dd_g-D=rg\lambda.
\tag{1}
\]
In particular \(g\) is just below the nonzero equality value \(2rD\); no asymptotic freedom of the guard weights is assumed.

Put \(K=1000(m+1)(h+1)^2\), \(p_i=i/K\), \(b_i=(r/D)p_i\). Define \((d_i,z_i)=v(b_i)\), and core labels
\[
x_i=(0,0,z_i,d_i),\quad i=1,\ldots,h .
\]
For the latitude of a prospective witness to the i-th core, choose \((c_i,w_i)=v(p_i)\); its query normals have the form
\[
n_i(t)=(rc_i v(t),r w_i,D)\in S^3 .
\tag{2}
\]
This is the same fixed last coordinate \(D\) for every query, and all four coordinates are rational when t is rational.

## Unique core and unique angular guard

Let \(C_i=n_i(t)\cdot x_i\), independent of t. For any core candidate \(x_j\), the score divided by \(D\) is \(d_j+A_i z_j\), with \(A_i=2b_i/(1+p_i^2)\). For \(i\ne j\),
\[
\frac{n_i(t)\cdot(x_i-x_j)}{D}=
\frac{2(b_i-b_j)[A_i(1-b_i b_j)-(b_i+b_j)]}{(1+b_i^2)(1+b_j^2)}.
\]
The bracket equals
\[
(b_i-b_j)-\frac{2b_i(p_i^2+b_i b_j)}{1+p_i^2}.
\]
The correction has magnitude at most \(4(r/D)(h/K)^3<\tfrac12(r/D)/K\), because \(4h^3/K^2<1/2\). Since distinct b's differ by at least \((r/D)/K\), every such product is strictly positive. Therefore the i-th core is the unique core winner at every t in (2). Also direct substitution gives
\[
0<C_i-D=\frac{2D b_i^2(1-p_i^2)}{(1+p_i^2)(1+b_i^2)}\le2D b_i^2.
\tag{3}
\]

For each guard j consider the t interval \([t_j,t_j+1/(8(m+1))]\). All parameters are in (0,1). The angular derivative of \(v(t)\) equals \(2/(1+t^2)\in[1,2]\). Hence in this interval the angular distance to guard j is at most \(1/[4(m+1)]\), whereas distance to any other guard is at least \(7/[8(m+1)]\). All angles lie in a quadrant. Thus guard j is the strict unique guard winner throughout the interval. Its score is
\[
G_{ij}(t)=r g c_i[v(t_j)\cdot v(t)]+D d_g.
\]

At the left endpoint, (1) gives
\[
 G_{ij}(t_j)=D+rg[\lambda-(1-c_i)]\ge D+rg(\lambda-2p_i^2).
\]
Since \(a\le1\), \(g=2a/(1+a^2)\ge a\ge(r/D)/2\), and (3) gives \(C_i-D\le4rg p_i^2\). Since \(6(h/K)^2<\lambda\), the guard peak strictly exceeds \(C_i\). At the right endpoint \(t'=t_j+1/(8(m+1))\), the exact identity
\[
1-v(t_j)\cdot v(t')=
\frac{2(t'-t_j)^2}{(1+t_j^2)(1+t'^2)}\ge\frac1{128(m+1)^2}=8\lambda
\]
and positivity of the dot product give
\[
G_{ij}(t')\le D+rg[\lambda-(1-v(t_j)\cdot v(t'))]<D<C_i.
\]
Thus the unique guard score crosses the unique core score strictly inside this rational parameter interval.

## Every cross pair is a real two-label trace

For each i,j choose some crossing parameter \(t_*\); the two labels \(x_i,y_j\) tie for global maximum, strictly above all other labels. By continuity there is an open subinterval about \(t_*\) where both remain strictly above all other labels (they need not tie). Choose a rational t in this interval and a rational threshold k strictly between the smaller of their scores and the largest score among other labels. Then \(n_i(t)\) is a real rational unit normal at the fixed latitude and the positive-score cap trace is precisely these two labels. All decisions have a positive margin; for any finite stock take the minimum margin among the finitely many chosen witnesses.

One may, if desired, first use the exact crossings and choose one common threshold \(k_i\) per core row, using the minimum positive pair-vs-runner gap over the finite m guard crossings of that row. By continuity, rational nearby query normals and a rational threshold in the common interval still preserve all m pair traces of that row. The principal claim does not require this refinement.

All sites approach the pole as r tends to 0, because \(g=O(r)\), \(b_i=O(r)\) and \(d_g,d_i\to1\). All query normals also lie on the fixed latitude with \(n_4=D\to1\). Arbitrarily small prescribed stock and normal patches are therefore possible. The number of distinct exact pair traces is at least \(hm\), so for h,m both of order N the shallow pair count is quadratic. This invalidates a proposed uniformly linear hereditary pair count based only on the fixed-latitude restriction. A convex polyhedral cell restricted to the query sphere can indeed have many separate components; one must not apply ordinary unweighted planar or spherical Voronoi complexity here.

## Common stereographic chart and exact controls

The positive cap test with unit normal \(n=(n_T,D)\) and threshold k is a bounded physical ball in the same south-pole chart \(u=x_T/(1+x_4)\): put \(c=D+k>0\), center \(n_T/c\), squared radius \(\|n_T/c\|^2+(D-k)/c\). The coefficient is positive because even the other core scores in this construction are positive for the selected latitude, so k can be taken positive. The selected pair shows that the radius is positive. The exact identity is
\[
 c[R^2-\|u-n_T/c\|^2]=(n\cdot x-k)(1+\|u\|^2).
\]
The query center norms and radii need not be fixed; changing k matters. No claim about realizing all cross pairs at a *single fixed threshold* is part of the theorem.

Run `node replay.js`. It uses rational v(t) for the points and normals, checks (1), strict winning core and bracket at every guard angle, bisects rational t until the desired pair scores dominate every runner, and verifies the true sphere identity, exact common latitude, margin, and real same-chart ball power for every label. Five independent banks down to latitude parameter \(2^{-24}\) contain 156 true sphere labels, 1,701 genuine pair witnesses, 87,690 individual margin and 87,690 bounded-ball power identities. All assertions are exact. The analytic proof above is uniform in h,m and arbitrary pole proximity; the controls are not a substitute for those quantifiers.

## Relationship to the C2 problem

This is a failure of a candidate general pair-count route, not a lower bound for the ten-equation bare-first-mean endpoint. Core and guard points can have very different geometric residual scales, and their minimum margin can shrink quickly with h,m; the construction does not assume \(N^{-1}\sum\delta_i=O(\gamma)\). Indeed a complete bipartite graph of two-label traces alone only forces a linear-size hitting set. The genuine C2 endpoint still needs exploitation of its residual geometry or a stronger direct hitting argument. The example also does not rule out fixed-latitude nets by a method that bypasses shallow-pair counting.
