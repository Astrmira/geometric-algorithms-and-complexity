# C2: fat anchor triples imply linear nets even for a flat tetrahedron

This further restricts the possible ten-equation bare-first-moment obstruction, using the three paired-line products supplied by the common max-volume anchor basis. It addresses a gap in the previous tetrahedron-altitude conditions: a four-anchor simplex may have extremely small altitude even though every three-anchor triangle is well shaped. In that regime the first-moment endpoint is still linear.

Let \(A=\{a_1,a_2,a_3,a_4\}\subset S^3\) be the four distinct common anchor sites as before, with diameter \(D\). Let \(g>0\) be the smallest altitude over *all four anchor triples*, including the three choices of vertex in each. (Three distinct points of the unit sphere cannot be collinear.) Retain the simultaneous pointwise error \(E_i=rM+(r+1)\sigma_i\) from the anchor approximation. The already proved paired-line constraints are
\[
            d(x_i,\ell_{ab})d(x_i,\ell_{cd})\le B E_i
\]
for all three perfect pairings of the four anchors.

## A simultaneous pair-product geometric implication

For each of the three pairings, choose one of its two lines whose distance to \(x_i\) is at most \(t_i=\sqrt{B E_i}\). The resulting three distinct edges of the complete graph on four anchor vertices must contain two edges sharing an anchor: a matching has size at most two. Call these two lines \(\ell_{ab},\ell_{ac}\). The sine of their direction angle \(\theta\) is the altitude of \(c\) over \(ab\), divided by \(\|c-a\|\), so
\[
                      |\sin\theta|\ge g/D .
\]
If a point \(x\) lies within distance \(t\) of both intersecting lines with common anchor \(a\), write \(x-a=\alpha u+v\) with unit direction \(u\) along the first line and \(\|v\|\le t\). Its distance to the second line is at least \(|\alpha||\sin\theta|-t\), and at most \(t\). Thus \(|\alpha|\le2t/|\sin\theta|\), giving
\[
           \|x-a\|\le\frac{3t}{|\sin\theta|}.
\]
This elementary geometry holds in all ambient dimensions, including points displaced from the affine plane of the two lines. Consequently the previous common-anchor product bounds imply
\[
             \boxed{\quad\min_j\|x_i-a_j\|^2
                         \le9B(D/g)^2 E_i .\quad}
\]
No tetrahedron-altitude lower bound is needed. Averaging yields a mean squared nearest-anchor distance at most \(9B(D/g)^2(2r+1)M\). Assign each site to the nearest of the four fixed anchors; the paired-projection diameter estimate on spherical radius layers and geometric averaging (now either first- or second-moment version) then give
\[
                         \tau\lesssim R\ln(2+(D/g)^2 M/\gamma).
                         \tag{1}
\]
For example one may first use Jensen to bound the mean radius by the square root of its second moment, then use the mean-radius lemma already proved. The four groups cost only a fixed factor in the depth allocation.

Thus under \(M_1\le K\gamma\), if every anchor triangle has minimum altitude at least \(\eta D\) for some fixed \(\eta>0\), the bare-first-moment linear bound follows. This covers even sequences of almost affine-dependent tetrahedra for which the smallest tetrahedral altitude has no useful lower bound. It also applies when the tetrahedral altitude is exactly zero (which was already controlled by the plane bound, but is a consistent geometric limit here).

## Additional necessary degeneration

If cost is full logarithmic, \(\tau\ge cR\ln R\) under fixed \(M_1/\gamma\le K\), exponentiating (1) gives
\[
                                 g/D\lesssim R^{-\zeta}
\]
for some fixed \(\zeta>0\). In particular at least one triple of the four chosen common anchors must be nearly collinear to polynomial relative accuracy. Together with the previously proved scale constraints on their diameter \(D\) and tetrahedral thickness \(h\), any hypothetical full-logarithm bare-mean counterexample must therefore have a collapsing anchor cluster, a thin tetrahedron, **and a thin triangle within the same four-anchor scaffold**. This is a restriction on a precisely chosen set of anchor sites, not a claim that arbitrary triangles of the original sample are thin. The result does not exclude the remaining configurations with parabolic curvature or a much smaller anchor triple; these are natural targets for the genuinely degenerate geometry problem.

## Exact rational checks

The independent replay extends the six rational rank-four anchor controls used in the prior results. On each common four-anchor set compute the minimum triangle altitude squared exactly using rational squared distance to line, checking all twelve directed vertex altitudes. For each of its twelve sample sites, take the closer line in each of the three pairings by comparing exact squared distance values, find two of the resulting distinct edges sharing an anchor, and verify the exact squared sine lower bound \(g^2/D^2\) and the nearest-anchor squared-distance inequality above (using the safe monomial coefficient bound \(B=4\)). It also checks the weighted average consequence in exact rational arithmetic. There are 72 per-site triple-fat distance controls, in addition to 216 paired-line products and the earlier max-volume, plane, thickness and affine-coordinate checks. The controls include both genuinely affine-rank-four site selections and coplanar great-circle anchors with thin triangles. The code reports the actual minimum triangle aspect and mean nearest-anchor squared distance for each case.

The endpoint remains open without this or the preceding geometric conditions. No property of a different problem or a restriction of the query family is being promoted to the full free result.
