# Addendum: quantitative odd-face hitting obstruction, and sharpness of the cap-cover method

The nerve and linear-cap theorem of proof.md yields a useful restriction even when a small odd-polygon hitting set has nontrivial complementary first homology.

## 1. Quantitative bound without a homology assumption on S

Let \(P\) be a \(d\)-polytope, \(d\ge4\), with \(n\) vertices, and let \(S\) be a nonempty set of \(r<n\) vertices meeting every odd polygonal 2-face of P. Write \(Q=\operatorname{conv}(S)\), \(p=\dim Q\), and let \(f(Q)\) count its relative facets (zero if \(p=0\)). Then
\[
\boxed{\alpha(P)\ \ge\
 \frac{n-r}{2\,[f(Q)+2(d-p)]}
 \ =\ \Omega_d\!\left(\frac{n-r}{1+r^{\lfloor d/2\rfloor}}\right).}
\]
The ceiling may be obtained by first rounding the largest cap size up and then its bipartite color-class size up. For \(S=\varnothing\), all 2-faces are even and \(\alpha(P)\ge n/2\); for \(S=V\) the asserted numerator is zero.

To see the bound, all original vertices outside S lie outside Q (they are extreme in P). Cover this exterior vertex set by strict linear caps disjoint from S as follows. If \(p<d\), choose a basis of the orthogonal complement of the affine direction space of Q. Each normal yields two strict open affine halfspaces bounded by the affine hyperplane through Q. Their \(2(d-p)\) caps cover every vertex outside \(\operatorname{aff}(Q)\). Every remaining exterior vertex is outside a relative facet inequality of Q; extend those \(f(Q)\) supporting inequalities to the ambient space by orthogonal projection. Their strictly violating caps cover the remaining vertices. Every cap excludes S. Thus at most \(M=f(Q)+2(d-p)\) caps cover all \(n-r\) vertices, and one contains at least \((n-r)/M\).

Each such cap is a proper initial-height subcomplex after reversing and generically perturbing its linear functional, as in proof.md. None contains a whole odd 2-face, since it avoids the S-hitting set. The cap's graph is bipartite, so its larger independent color class is a facet-independent subset of P of size at least half its vertices. This applies to every cap even if the union of caps has nonzero first homology. It proves the first inequality.

For the asymptotic bound use McMullen's Upper Bound Theorem for relative dimension \(p\), valid for every convex polytope irrespective of simpliciality: the number of facets of an r-vertex p-polytope is at most that of the cyclic polytope, hence \(O_p(r^{\lfloor p/2\rfloor})\). The p=0,1 cases follow directly. Reference: P. McMullen, *The maximum numbers of faces of a convex polytope*, Mathematika 17 (1970), 179–184, DOI 10.1112/S0025579300002850.

For \(d=4,5\) the bound gives \(\alpha(P)=\Omega_d((n-r)/(1+r^2))\). In particular a family with \(n/\alpha(P)\to\infty\) must have odd-2-face hitting number \(r\to\infty\); quantitatively if \(r\le n/2\), then \(r=\Omega_d((n/\alpha(P))^{1/\lfloor d/2\rfloor})\) along such a family. If \(r>n/2\), divergence already holds. This is independent of the S cofacial-nerve condition.

## 2. The cap count exponent cannot be reduced in this method

There are actual rational d-polytopes with an r-vertex set S meeting every odd 2-face, for which every strict linear cap disjoint from S contains at most one vertex outside S. The outside set has \(\Theta_d(r^{\lfloor d/2\rfloor})\) vertices. Consequently a cover by caps avoiding this S requires at least that many caps. In d=4 and d=5 the exact minimum is respectively \(r(r-3)/2\) and \((r-3)(r-4)\).

Construct the cyclic polytope \(Q=C(r,d)\), \(r\ge d+1\), at the integer moment-curve points \(x_i=(i,i^2,\ldots,i^d)\). Let S be these r points. Each old facet F contains d points, and write its rational barycenter as \(b_F=d^{-1}\sum_{i\in F}x_i\). Use an outward integer normal \(n_F\), obtained from the nonconstant coefficients of the polynomial \(\prod_{i\in F}(t-i)\) with sign chosen so that it is nonpositive on all old points. Let \(h_F\) be the corresponding integer support value, so \(n_F\cdot x_i\le h_F\), equality precisely on F. Existence and completeness follow directly from the affine Vandermonde determinant and the root-sign characterization of the facets. The number of such facets is the standard cyclic-polytope count.

For each F add the new point
\[
y_F=b_F+\delta n_F,\qquad
\delta=\frac1{100d^2 4^d r^{2d}}.
\]
Let \(P=\operatorname{conv}(S\cup\{y_F\})\).

Here are explicit uniform strictness checks. Because each coefficient of \(n_F\) has magnitude at most \(2^d r^{d-1}\), one has
\[
\delta |n_H\cdot n_F|\le
 \delta d\,4^d r^{2d-2}=\frac1{100d r^2}<\frac1{8d}.
\]
For distinct old facets H and F, the old barycenter \(b_F\) has margin at least \(1/d\) in the supporting inequality for H: some member of F is outside H and has positive integer margin. Thus \(y_F\) strictly satisfies every old inequality except that for F, which it strictly violates by \(\delta\|n_F\|^2>0\). In particular each new point is strictly exposed in P by its own old facet normal and all new points are distinct.

Every old point also remains exposed. Use the linear functional with values \(i^2-(t-i)^2\) on moment-curve points t, namely \(2i x_1-x_2\). Its unique maximum over S is at \(x_i\); its margin at every old facet barycenter is at least \(1/d\) because each facet has a vertex different from \(i\). The outward perturbation changes the value by at most
\(\delta(2r+1)2^d r^{d-1}<1/(8d)\).
This preserves strict exposure against every new point. Consequently all designated points are actual vertices of the full-dimensional rational polytope P.

If F and G are distinct old facets, \((b_F+b_G)/2\) has margin at least \(1/(2d)\) in *every* old facet inequality: any third facet misses at least one point of F or G, and no old facet can equal both. After perturbation the midpoint \((y_F+y_G)/2\) still has positive margin, by the uniform normal-product estimate. It lies strictly in the interior of Q, hence in the interior of P. Thus no two new vertices lie in a common proper face of P. S therefore meets every 2-face (not only the odd ones).

If a strict linear cap avoiding S contained \(y_F,y_G\) with \(F\ne G\), it would contain their midpoint by convexity, impossible for a halfspace avoiding S and therefore avoiding all of Q. The cap-cover lower bound is precisely the number of old facets. It is attained by the cap beyond each old support \(n_F\cdot x>h_F\), which contains \(y_F\) alone. The old points and new points have rational coordinates with polynomial numerators and denominators at fixed d.

This sharpness construction deliberately has a very large independent set: all the new vertices are edge-independent, hence facet-independent. It does **not** establish tightness of the numerical lower bound on \(\alpha\), does not make any claim that P itself has no simplex facets, and does not negate the possibility of a stronger approach using cross-cap geometry. It proves only that a uniformly smaller cap-cover count cannot replace the power \(\lfloor d/2\rfloor\) in the argument of Section 1.

## 3. Independent exact controls

The cap-cover replay constructs 18 actual rational 4D/5D polytope banks and 545 arbitrary deletion sets. It determines relative affine charts and every old supporting facet of the deletion hull by exact rational rank and determinants, builds the strict affine-normal and relative-facet caps, and literally checks that they cover the complement and avoid S. It independently confirms vanishing first homology for each actual cap, graph bipartiteness in the even-face cases, and the independent color-class property.

The separate sharpness replay enumerates the exact cyclic supports for dimensions 4 and 5, sizes \(d+1\le r\le20\), and constructs the outward points at the displayed rational \(\delta\). Clearing the single denominator \(d/\delta\) reduces every check to integer arithmetic. It verifies strict exposures of old and new points and literal midpoint interiority for every pair of new points in every old facet inequality (only two potentially mixed-sign margins per pair need separate tests, since every other margin is already checked positive). This is direct physical geometry, not only a combinatorial cap inventory.
