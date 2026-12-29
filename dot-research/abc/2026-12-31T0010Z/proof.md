# A4 — Radial support boundary bound: K=d has gap at most d−1 plus interior mass; in particular K=3 on S² has gap at most 2

**Main result.** Fix dimension \(d\ge2\) in shared-site strict Euclidean single-source unit-cost navigation. Invert the non-source sites about the source \(0\), obtaining a finite set \(V\subset\mathbb R^d\setminus\{0\}\). Write \(x_p\ge0\) for any feasible fractional outgoing-neighbor cover with total \(W\), \(P=\{p:x_p>0\}\), and
\[
 I=\sum_{\substack{p\in P\\p\in\operatorname{int}\operatorname{conv}(P\cup\{0\})}}x_p,
 \qquad \theta=I/W .
\]
Here interior is ordinary ambient-dimensional interior (if the hull is lower-dimensional it is empty). If integer optimum \(K\ge d\), then
\[
             (d-1)W+I\ \ge d,\qquad
             W\ge \frac{d}{d-1+\theta}. \tag{1}
\]
For \(K=d\), the integrality gap with this fractional solution is at most \(d-1+\theta\). In particular if all positive support lies on the boundary of \(\operatorname{conv}(P\cup\{0\})\), then \(W\ge d/(d-1)\) for \(K\ge d\), and the \(K=d\) gap is at most \(d-1\).

All points on a literal equal-radius sphere have this radial-hull boundary property. Hence, in \(\mathbb R^3\), for same-radius shared-site inputs, \(K\ge3\Rightarrow W\ge3/2\). For \(K=3\) the gap is at most 2; together with the independent exact \(K=2\) sphere construction, this settles the supremum over \(K\le3\) as 2. We do **not** assert a matching lower bound 2 for \(K=3\) itself. On the full unrestricted varying-radius input, (1) is a quantitative conditional bound: for example, a chosen optimal LP with inverted radial-interior weight proportion \(\theta<0.737\) already improves the earlier \(K=3\) global upper \(2.737482979943\). The hypothesis is about the hull *with the origin added*, not merely the boundary of the hull of support points alone.

## 1. Coverage in inverted coordinates and the small-weight common point

For inverted target \(w\) and candidate \(p\), direct spherical inversion of the strict improvement inequality gives
\[
 p\text{ covers }w\quad\Longleftrightarrow\quad 2p\cdot w>\|w\|^2 .
\]
Thus each target's open halfspace \(H_w=\{y:w\cdot y>\|w\|^2/2\}\) has positive offset from the origin. Its complement is closed, and every real positive scaling of a member by a factor at least one remains a member.

If \(W\ge d/(d-1)\), (1) is automatic. Assume \(W<d/(d-1)\). The total missed weight of any one target is at most \(W-1\); any at most \(d\) missed sets together have weight at most \(d(W-1)<W\), so there exists a **positive-support** candidate in all of the corresponding target halfspaces.

We need one point \(q\in\operatorname{conv}(P)\cap\bigcap_{w\in V}H_w\). For arbitrary inverted radii, use the first part of main note 42 (notes/42_euclidean_three_dimensional_gap.md, §5, Theorem 2): the maximum-origin-containing-simplex/volume argument under common coverage of each \(d\) targets proves \(0\notin\operatorname{conv}(V)\). Its hypotheses hold as just shown; its choice of common candidates can be within \(P\), a subset of \(V\). A strict separating direction, scaled sufficiently far, lies in every \(H_w\), since \(V\) is finite and all its inner products with that direction are strictly positive. Apply finite Helly to the convex sets consisting of all \(H_w\) and \(\operatorname{conv}(P)\). Any \(d+1\) sets without the convex hull intersect by the separating direction; those with the hull contain at most \(d\) target halfspaces and intersect at a positive-support candidate by the union bound above. Hence a common point \(q\) in the hull exists. This adapts the hull step of note 42 from all candidates to just the positive support.

For clarity, the equal-radius case intended in the main result has a shorter completely self-contained no-origin argument, independent of that volume proof. Normalize all inverted points to unit length. If \(0\in\operatorname{conv}(V)\), take an inclusion-minimal positive convex combination of at most \(d+1\) unit sites summing to zero (Carathéodory). At most \(d\) sites are impossible by the common candidate condition. For exactly \(d+1\), choose a coefficient \(\lambda_i\le1/(d+1)\le1/3\). Let \(y\) be a unit candidate covering all the other \(d\), i.e. each \(y\cdot u_j>1/2\). Since \(y\cdot u_i\ge-1\),
\[
 0=\sum_j\lambda_j y\cdot u_j
 >\tfrac12(1-\lambda_i)-\lambda_i\ge0,
\]
a contradiction. Therefore the separation and Helly proof above applies directly on a single sphere in every \(d\ge2\).

## 2. A positive-offset far facet and an empty simplex on it

We prove the necessary geometric lemma for arbitrary finite \(P\subset V\) with such a \(q\). If \(q\) is a convex combination of at most \(d-1\) support candidates, these candidates already cover all targets: for a target whose open halfspace contains the combination, not all contributing candidates can lie in its closed convex complement. This contradicts \(K\ge d\). In particular the affine dimension of \(\operatorname{conv}(P)\) must be at least \(d-1\).

The common-halfspace region is open, so perturb \(q\) slightly *within* \(\operatorname{conv}(P)\) to its relative interior, retaining all strict inequalities. It is nonzero because every \(H_w\) has positive offset. Cases:

* Full affine dimension \(d\): move along the ray from the origin through \(q\) to the last point \(z\) of \(\operatorname{conv}(P)\) on it. This is positive scaling by a factor \(\lambda>1\), retains membership in every \(H_w\), and lies on the hull boundary. Its minimal face has dimension \(d-1\): otherwise Carathéodory in that face would cover all rows with at most \(d-1\) support candidates. Let \(m\cdot y=h\) be the supporting facet hyperplane, oriented so all of \(P\) lies in \(m\cdot y\le h\). Since \(q=z/\lambda\) was interior, \(m\cdot q<h=m\cdot z=\lambda m\cdot q\), which forces \(h>0\).
* Affine dimension \(d-1\): if its affine hyperplane contains the origin, the ray through the relative-interior \(q\) exits at a point on the relative hull boundary, giving a representation by at most \(d-1\) points and the same contradiction. Otherwise use the affine hyperplane itself, oriented so \(h>0\), with \(z=q\); every support point is on it.
* Affine dimensions at most \(d-2\) are already excluded as explained.

In the applicable hyperplane, choose a \((d-1)\)-simplex \(\Delta=\operatorname{conv}(a_1,\ldots,a_d)\) of support sites on that facet containing \(z\), of minimum \((d-1)\)-dimensional volume among such simplices. Such a simplex exists by Carathéodory in the facet and affine independence; any representation on a lower-dimensional simplex would have too few candidates. The point \(z\) lies in its relative interior (else its boundary face gives at most \(d-1\) candidates). Its relative interior contains no other support site \(p\): cone triangulation of \(\Delta\) from an interior \(p\) has strictly smaller positive \((d-1)\)-simplex volumes. The point \(z\) either lies on one of their lower-dimensional faces (contradicting \(K\ge d\)) or in one of the smaller simplices (contradicting minimal volume). This argument also includes \(d=2\), when the simplex is a shortest containing segment.

## 3. Each simplex facet has a true missed-target witness; common support is forced into an open pyramid

For each \(i=1,\ldots,d\), the \(d-1\) candidates \(\{a_j:j\ne i\}\) fail to cover every target (since \(K\ge d\)). Choose a genuine missed target \(w_i\). Its closed miss-halfspace contains the entire opposite face of \(\Delta\), and \(H_{w_i}\) contains the common point \(z\). The chosen targets \(w_i\) are necessarily distinct: a target witnessing two different omitted vertices would miss the union, all \(d\) vertices, and hence their convex combination \(z\).

Let the common intersection in the facet plane be
\[
 Q=\{y:m\cdot y=h\}\cap\bigcap_{i=1}^d H_{w_i}.
\]
It is nonempty (contains \(z\)) and contained in the relative interior of \(\Delta\). Indeed from \(z\) any ray in its plane to a point on or outside the simplex first intersects an opposite face at parameter at most one. That face is contained in the corresponding closed miss-halfspace, whereas \(z\) lies strictly on the covered side; subsequent points on the same ray remain in the closed miss-halfspace by affinity. Thus \(Q\) is bounded.

Take any positive-support candidate \(p\in P\) simultaneously covering all \(d\) witness targets. We will locate it exactly.

First \(m\cdot p>0\). Otherwise
\[
 v=p-\frac{m\cdot p}{h}z
\]
is tangent to the facet plane, and for every witness,
\[
 w_i\cdot v=w_i\cdot p-\frac{m\cdot p}{h}w_i\cdot z>0
\]
because both inner products on the right are strictly positive and \(m\cdot p\le0<h\). In particular \(v\ne0\), and the infinite ray \(z+tv\) for \(t\ge0\) stays in all \(H_{w_i}\) and the facet plane, contradicting boundedness of \(Q\).

Therefore \(0<m\cdot p\le h\) by the supporting inequality. Radially project outward to the facet:
\[
     p'=\frac{h}{m\cdot p}p.
\]
The factor is at least one, and every witness halfspace has positive offset, so \(p'\in Q\subset\operatorname{relint}\Delta\). If the factor is one, \(p=p'\) is an interior support site of the simplex, ruled out by its minimality. Otherwise \(p\) is a strict positive combination of the origin and an interior point of \(\Delta\). The simplex \(\operatorname{conv}(0,a_1,\ldots,a_d)\) is full dimensional because the facet offset \(h\) is positive. Thus \(p\) lies in its ordinary open interior, and consequently in the ordinary interior of \(\operatorname{conv}(P\cup\{0\})\).

In other words any positive-support point that covers **all** \(d\) distinct witness targets is forced into the **open pyramid** \(\operatorname{int}\operatorname{conv}(0,\Delta)\). No assertion is needed about zero-weight candidates, which do not enter the LP sum. In the equal-radius case one can also conclude directly: the projected \(p'\) has norm at least the common unit norm, while every strict-interior point of a simplex of distinct unit points has norm strictly smaller than one.

## 4. Weight accounting and the sharpness boundary

Let \(M\) be the total positive weight of points covering every witness target. Summing those \(d\) genuine coverage constraints, every support point other than these common covering points occurs at most \(d-1\) times. Hence
\[
 d\le (d-1)W+M,\qquad M\le I.
\]
This proves (1), and in the small-weight case gives the sharper localization
\[
 \sum_{p\in P\cap\operatorname{int}\operatorname{conv}(0,\Delta)}x_p
 \ \ge d-(d-1)W>0. \tag{2}
\]
If all positive support is on the radial-hull boundary, this contradicts the assumed small weight. All equal-radius points satisfy the boundary assumption: every unit \(p\in P\) exposes itself, via the functional \(p\cdot x\) whose value is 1 at \(p\) and strictly less at all other unit points and at zero. Site inversion and rescaling preserve equal radii.

For context, in \(d=2\) this recovers the single-circle fixed-\(K=2\) fact \(W\ge2\). In \(d=3\) it supplies the global no-radial-freedom \(K=3\) upper 2 and the quantitative arbitrary-radius conditional upper \(2+\theta\). It does not say that every unrestricted LP admits a support with \(\theta=0\); indeed (2) identifies the required interior-support mass for small-weight solutions of \(K\ge d\). It does not give the optimum for larger \(K\), nor prove a separate exact \(K=3\) lower bound on S².

## 5. Independent exact geometry control

The accompanying pure rational BigInt JavaScript constructs, for each \(d=2,\ldots,8\), a rational unit spherical simplex of \(d\) cluster directions in an affine \((d-1)\)-plane and a second true unit layer at a slightly lower positive height. One bank with only the upper layer has affine dimension \(d-1\); the second with both layers is full affine dimension. Candidate/target incidence is exactly the disjoint union of \(d\) nonempty complete cluster graphs, so integer optimum is exactly \(d\). In every bank the displayed common continuous point \(z\) is a strictly positive convex combination of the upper facet vertices and covers all genuine targets. The opposite-face witness choices then have no common actual candidate, and the outward projection has norm at least one. Additional non-boundary rational points of the open pyramid are independently checked to cover all witness targets, so the interior-support distinction is not vacuous at the geometric-lemma level. The tangent projection identities behind the facet are checked separately.

Approximate regular simplex directions are used only to choose rational unit vectors by stereographic parameters; their actual rational norms, affine coefficients, threshold signs, candidate coverage and projection inequalities are then checked exactly. There are 14 banks, 105 rational unit norm checks, 1,015 ordered coverage comparisons, 105 literal common-point checks, 336 opposite-face missed comparisons, 105 exact projections, 14 strict interior-pyramid witness controls, 70 behind-facet tangent controls, and 35 positive barycentric coefficients. These are finite controls of the geometric lemma, not examples with \(W<d/(d-1)\); the impossibility in that regime is the theorem proved above.
