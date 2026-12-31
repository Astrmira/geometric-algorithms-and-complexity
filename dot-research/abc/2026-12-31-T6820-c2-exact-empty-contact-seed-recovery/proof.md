# C2: exact empty-contact center-line obstruction and algebraic seed reconstruction

## 1. Geometric restriction and model

Let P be N distinct points in real three-space. Consider M indexed positive-radius **empty open spheres**: every point of P is on or outside the sphere, and each indexed row is its entire set of stock contacts, of size at least three. Let λ≥1 bound the number of indexed rows containing any two distinct actual labels. Coincident spheres and identical contact sets are allowed with their multiplicity included in λ. For this exact finite model, each row can be turned into a genuine strict ordinary-ball trace with exactly those labels by a sufficiently small positive radius-square expansion (choose below the actual positive gap to all noncontacts). Thus the class is a physical C2 subclass, but the exact empty contact premise below is not an assumption about arbitrary shallow strict traces.

**Center-line lemma.** Fix an actual stock label p. Among the row spheres touching p, any line in the space of actual centers contains at most \(2\lambda\) indexed spheres. If at least three distinct centers on that line occur, the bound strengthens to \(\lambda\).

Indeed translate p to zero. An empty sphere through zero with center c has radius \(\|c\|\); its positive power is
\[
                         g_c(q)=2c\cdot q-\|q\|^2\le0
                       \quad(q\in P).
\]
If a center c is strictly between two distinct extreme centers \(c_-,c_+\) along the relevant line segment, then \(g_c\) is their strict convex combination on all actual labels. For any other contact \(q\ne p\) of this interior sphere (there is one by row richness), equality forces \(g_{c_-}(q)=g_{c_+}(q)=0\). Power at q is affine in the center on the line, so *every indexed center on the line* has both actual contacts p,q. Hence there are at most λ such rows, including any repeated centers. If at most two distinct centers occur, each center determines its radius through p, so repetitions of that sphere have identical rich contact set and multiplicity at most λ. This gives the claimed \(2\lambda\) bound. In particular for pair codegree one, no three distinct centers of actual empty spheres touching the same rich-stock label can be collinear.

Emptiness matters: without the inequalities \(g_{c_\pm}\le0\) at all stock points, the convex-combination equality need not force equality of either endpoint.

## 2. Support recovery and finite candidate degeneracies

The true contact set of a positive-radius sphere with ≥3 distinct labels has affine dimension either 2 or 3 (a line meets a sphere in at most two points). If dimension 3, use its entire sphere as the row's support; any four affinely independent contacts determine that sphere via the three linear subtracted power equations. If dimension 2, use the unique circle cut out by its affine plane and sphere; three noncollinear contacts determine the circle, plane, center and radius squared exactly. This deliberately does not determine the original sphere center from coplanar contacts, which can have one free parameter.

Call a contact incidence (p,i) **recoverable** if deleting that label does not lower the contact set's affine dimension. For such an incidence choose a fixed defining tuple of three or four distinct other contact labels, as appropriate, not including p. Its coordinates determine the support by exact rational operations over the field they generate. The choice is made before the random seed.

At most four labels are nonrecoverable per row: choose any affine basis of its contact set, of size at most four; deleting a label outside that basis cannot lower the dimension. This argument is independent of numerical conditioning, which is irrelevant to the current exact result.

A support through p carries ≥3 stock contacts. Any collection of identical supports has at most λ indexed rows, because all such rows contain these same labels. For circle supports this follows from the entire-contact-set convention: any original sphere containing that circle touches every stock label on it. More generally, for any circle \(\mathcal C\) through p, at most \(2\lambda\) supports through p contain the whole circle:
* if a row's circle support is \(\mathcal C\), it contains at least three stock labels, so all supports containing it give actual co-contact rows, at most λ;
* otherwise only full sphere supports can contain it, and their centers lie on the line perpendicular to the circle plane through its circumcenter. Use §1.

The intersection of two distinct supports through p is either at most two points or a complete circle (two spheres intersect in a circle or point, and restricting a circle to another sphere or distinct circle gives at most two points unless the whole circle is contained). A further support not containing that circle reduces the intersection to at most two points. Thus an arbitrary family of supports through p whose intersection is infinite must either consist of one identical support, or be contained in the class of supports containing one circle specified by a pair of distinct candidate supports. Any finite nonempty intersection arising from these supports has at most two points.

## 3. Seed reconstruction theorem

Let U be a set of stock labels such that every p in U has at least d recoverable indexed row incidences, where \(d\ge4\lambda\). Let
\[
 q=\min\left(1,\left(\frac{32\lambda\ln(4N(1+M)^2)}{d}\right)^{1/4}\right).
\tag{1}
\]
There exists a seed label set of size at most
\[
                          N-|U|+2qN                              \tag{2}
\]
containing all labels outside U, such that each remaining physical point is determined up to at most two positions by supports reconstructible from just these seed label coordinates. In particular if \(\mathbb F\) is the real field generated over \(\mathbb Q\) by the coordinates of the seed labels, every point's complete coordinate tuple has algebraic degree at most two over \(\mathbb F\) individually. The single joint extension for all nonseed points may have higher degree; no degree-two claim is made for that joint field. A full-dimensional row sphere's center and radius squared are algebraic over \(\mathbb F\) (degree at most \(2^4\) suffices, using four contacts); a coplanar support circle likewise (degree at most \(2^3\)); the original sphere through a coplanar contact circle retains its undetermined normal-position parameter.

Proof: if q=1 the claim is trivial by seeding all points. Otherwise independently seed each physical label with probability q. A chosen row support becomes available if all labels of one relevant defining tuple are in the seed.

Fix p in U, and let J be its full recoverable bank (size \(d_p\ge d\)). The tuple choices for these rows avoid p. For each tuple label \(r\ne p\), at most λ rows of J can contain r, by the actual pair (p,r) codegree. Therefore the intersection graph of any collection of the chosen tuples has degree at most \(4(\lambda-1)\), and a greedy independent subcollection of any size-s collection has size at least \(s/(4\lambda-3)\). The events that the defining tuples of this independent subcollection are fully sampled are independent, each with probability at least \(q^4\), since tuple size is three or four and q≤1.

The bad candidate classes of available supports are the identical-support classes and those containing a common circle specified by a pair in J as in §2; there are at most \(d_p+d_p^2\le M+M^2\) such classes. Each has at most \(2\lambda\) indexed rows. Its complement has size ≥\(d_p-2\lambda\ge d/2\), and at least \(d/(8\lambda)\) pairwise disjoint defining tuples. Thus the probability that no support is activated outside this particular class is at most
\[
       (1-q^4)^{d/(8\lambda)}
                        \le e^{-q^4d/(8\lambda)} .
\]
This also covers the possibility of zero activated supports, which is contained in every candidate class. A union bound over all p in U and at most \(M+M^2\) candidate classes per p makes the probability of any infinite activated-support intersection <1/4 by (1). On the complementary event every p in U lies in a finite intersection of available supports and hence at most two positions, specified by at most three reconstructed supports. Markov gives probability at least 1/2 for seed size at most \(2qN\), so both conditions can hold simultaneously. Add the labels outside U to the seed, which only helps; this proves (2).

For the algebraic statement, each available support equation can be constructed over \(\mathbb F\) by rational linear algebra. The circle includes its plane equation and a sphere equation for convenience. Intersect the chosen supports, subtract the sphere equations to cancel the common quadratic term, and retain the linear plane equations and one sphere equation. The result is an affine subspace cut by one sphere. A nonempty finite real intersection is either a single affine point, a line with one or two roots of a single quadratic, or a tangent point in a larger affine subspace. The tangent point is the orthogonal projection of the sphere center to that affine subspace, hence obtained by rational linear algebra over \(\mathbb F\). Thus each coordinate tuple is in an extension of degree at most two over \(\mathbb F\), as claimed. If both quadratic choices exist one discrete bit identifies the actual position. The method is an existential algebraic compression with the fixed incidence label/table and choices of support tuples available as discrete information. It does not say that the incidence table itself is obtained from the seeds, nor does it claim bounded coordinate bits or a bound on condition numbers.

## 4. A dense exact contact core and sublinear number of continuous seed parameters

Suppose each row has at least k contacts, \(k\ge12\), and total flags \(E=\sum_i |I_i|\ge kM\). Peel any point whose remaining degree is less than \(E/(4N)\), or sphere row whose remaining length is less than \(k/4\), successively until none remains. All removed-point flags sum to at most \(E/4\) and all removed-row flags sum to at most \(kM/4\le E/4\), so the remaining stock/row core has at least half the original flags. These are still true empty spheres with their entire contacts on the remaining stock, pair codegree λ unchanged, and at least three contacts per surviving row. The minimum point degree is at least \(d_0=E/(4N)\).

A core row has at most four nonrecoverable incidences by §2. Therefore the number of core points with fewer than \(d_0/2\) recoverable incidences is ≤\(8M_{\rm core}/d_0\le32N/k\), with no regularity assumption on maximum point degree. Take U to be the other core points. When \(d_0/2\ge4\lambda\), the theorem applies with d essentially \(E/(8N)\); rounding real thresholds down only changes absolute constants. The total number of seeds in the core is at most
\[
 O\left(\frac{N}{k}+
 N\min\left\{1,\left(\frac{\lambda\,N\ln(4N(1+M)^2)}{E}\right)^{1/4}\right\}\right).
\tag{3}
\]
In particular if λ is fixed, \(k\asymp\ln N\) and \(M\ge N^{1+\gamma}\) for some fixed \(\gamma>0\), then (3) is \(O(N/\ln N+N^{1-\gamma/4})\). Pair counting bounds M polynomially in N (every row has ≥k≥3 labels). All core point coordinates are algebraic over a field generated by at most three times this many real seed coordinates. Thus an exact rich empty-contact high-average-degree construction, if it exists, cannot require independent continuous coordinates at a linear number of sites: there is a genuine sublinear-transcendence-degree core carrying ≥half its flags. This is an algebraic necessary condition, not a contradiction or a bound on the possible number of rows.

## 5. Replay and limits

The companion replay constructs two families of genuine exact empty sphere stars with one common stock point and arbitrarily many distinct center orientations, private rational contacts in full affine span and strict separation from every other sphere's interior. It checks support determination by actual private defining tuples and finite candidate intersections through the common point, including a two-position ambiguity in which the second possible intersection point is not in the stock. It separately uses actual circles supported by coplanar rich contacts, and a cubic-lattice empty sphere bank with overlapping indexed contacts of bounded pair codegree. It also tests the common-center-line equality case with repeated same-contact spheres and an exact nonempty countercontrol showing why emptiness is necessary. Every original physical sphere power is checked exactly.

The result is for exact physical *empty contact* rows including their entire boundary label sets. It allows ordinary-ball trace realizations via a small expansion of the individual empty spheres, but arbitrary strictly positive shallow powers need not have any exact common-contact representative with the same fixed stock. No approximate stability or bounded-bit consequence is implied by the field-degree argument. In particular it does not close the full precision-free C2/103 problem, the arbitrary spatial/angle comb obstacle, or the C1 all-scales question.
