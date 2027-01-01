# Mixed-repeat surface cluster obstruction and full two-scale independence anti-amplification

## Theorem A (all repeated-parent cross facets)

Fix finitely many distinct macro points on a C² surface M⊂S³, each at a nonumbilic point, or on the fixed diagonal model F(x,y)=(x,y,x²,y²). No full-dimensionality or simpliciality of the macro hull is assumed in this first theorem. For each parent prescribe full tangent cluster parameters ε(u,v) in one local C² chart, with fixed finite planar offset bank. In the sphere case let W_i be its two-dimensional pure ambient normal plane. In the diagonal case use the tangent-normal plane of the fixed quadratic embedding. Define the outward pure support cone
C_i={n∈W_i : n·(p_i−p_j)≥0 for all other macro labels j}.
The cone has a strict interior direction: the radial p_i for the sphere, and the negative linear-functional gradient of (x−x_i)²+(y−y_i)² in the diagonal feature coordinates (outward orientation). Indeed these linear feature forms expose the single parent strictly and have zero tangent derivative. Consequently for at least two parents the cone is proper in W_i and its boundary consists of exactly two rays, denoted n_i^± after any fixed unit normalization. A common pure support with even one other parent must lie on an endpoint ray: its equality is a nonzero active constraint on the plane, since the strict direction exists.

Let the two endpoint-specific quadratic feature banks at i be
H_i^±={(u,v, q_i^±(u,v))}, q_i^±(u,v)=(1/2)n_i^±·D²q_i(0)[(u,v),(u,v)],
where q_i is the chosen local chart. These quadratic forms are nonzero: for a nonumbilic sphere point radial and shape second fundamental forms are linearly independent; for the diagonal model the two independent normal forms are x² and y², after nonsingular chart coordinate transformation. Assume the planar offsets have no three collinear and each H_i^± has no four coplanar for banks of size at least four.

For all sufficiently small positive ε, **every actual strict supporting tetrahedron containing vertices in at least two clusters and at least two vertices in one cluster** contains a local pair that is a convex-hull edge of one of the two H_i^±. This includes multiplicities 2+2, 3+1 and 2+1+1; the earlier 2+2 theorem extends to all repeated-parent cross facets. Their entire marked subfamily admits an independent set of at least N/12 labels, where N is the total number of local labels.

### Proof

Assume a bad cross facet at arbitrarily small ε. Fix its contact labels and parents along a subsequence and take its unit outward support normals n_ε→n_0. Choose any repeated parent i and two contact labels there. Passing the signed supporting inequalities to the limit gives a macro supporting functional (possibly constant over the entire macro stock) attaining its maximal value at all parent labels involved. In particular p_i and at least one other parent p_j have equal limiting support.

If the tangent derivative ℓ_ε=n_ε·Dq_i has norm/ε unbounded, pass to a diverging subsequence and divide the differences from one selected local contact by ε||ℓ_ε||. All higher-order terms vanish, giving nonzero planar support on the offsets, equal at both selected labels and one-sided at every other. No three collinear ensures the selected pair is a true planar hull edge. This is also an edge in both H_i^±: its strict exposing linear functional ignores the third coordinate. Similarly a nonzero limiting tangent derivative is covered by this case.

Otherwise ℓ_ε/ε remains bounded along a subsequence and converges. Then n_0∈W_i and, from equality with p_j, its direction lies on one of the two specified boundary rays of C_i. Divide local support differences by ε² and use the Taylor expansion to obtain an affine supporting functional on the corresponding H_i^±, with nonzero coefficient in the quadratic feature. It contains the selected pair. In a bank of size≥4, no-four-coplanar makes the 3D feature hull full-dimensional, and a proper supporting face with both labels contains at most three affinely independent labels. Thus the pair is a hull edge. Banks of size≤3 are trivial under the planar distinctness/noncollinearity hypothesis. This contradicts badness. Finite contact choices give one threshold for all cross facets. The proof does not require pure limiting normals at the other endpoint, which is why it applies to every repeated-parent cross multiplicity.

Each 3D convex hull skeleton is planar, and their two-graph union has ≤6(|U|−1) edges on every nonempty label subset U, hence degeneracy at most 11 and a proper 12-coloring. Choose a largest graph color class in each cluster and union them. Every repeated-parent cross facet is hit by a local pair conflict, so no such facet is contained. Summing yields at least N/12 independent labels.

## Theorem B (generic thin directions, one feature graph)

Under the same fixed macro assumptions, use instead thin cluster chart increments ε b w_i+ε² c z_i with independent directions w_i,z_i, distinct local b values, no three collinear offsets (b,c), and no-four-coplanar feature bank (b,c,b²). Choose each w_i so that q_i^+(w_i) and q_i^−(w_i) are both nonzero. This is possible: each nonzero binary quadratic form vanishes on at most two real projective directions (or none), so a generic direction avoids all of them.

Then for sufficiently small ε, every repeated-parent cross tetra facet contains a local pair in the **single** 3D hull skeleton of (b,c,b²) at a repeated parent. Thus the entire repeated-parent cross subfamily has alpha≥N/6.

Proof: fix a hypothetical bad facet subsequence and choose one repeated parent with two selected labels. Equality and distinct b force (ℓ_ε·w_i)=O(ε). Divide local support differences by ε² as in the thin-cluster proof:
(ℓ_ε·w_i)/ε Δb + (ℓ_0·z_i)Δc + (n_0·D²q_i[w_i,w_i]/2)Δ(b²)+o(1).
If ℓ_0≠0, its vanishing on w_i gives ℓ_0·z_i≠0 and the limiting support nontrivial. If ℓ_0=0, another parent is on the same macro support, so n_0 is one of the two endpoint normals and the assumed nonzero q_i^±(w_i) gives nonzero quadratic coefficient. In either event the fixed 3D feature support contains the pair, which is a hull edge by genericity. Planar skeletons have six-colorings. Choose largest classes as before. The degenerate thin directions that lie in endpoint quadratic zero sets are specifically excluded here; they are covered in greater detail for the diagonal/torus special models in the preceding higher-order thin-pair notes, not claimed solved for an arbitrary surface.

## Theorem C (full-facet composite independence; anti-amplification law)

Now also assume the m fixed macro parents precisely form the vertex set of a full-dimensional simplicial convex 4-polytope Q_macro. Use either of the preceding full tangent or generic thin cluster models, with C=12 or C=6 respectively denoting its local conflict graph color bound. Let the actual full-dimensional convex hull of all cluster labels be Q_ε; suppose its facets are simplicial (or equivalently count only its strictly supporting tetrahedra for the weaker nonsimplicial version). Write k_i for each cluster size and N=sum k_i.

For each cluster let a_i be the independence number of the within-cluster actual tetra-facet family, and choose an independent set of size a_i. Intersect it with one largest local conflict graph color class to keep a set S_i of size≥a_i/C. Let A=sum |S_i|. Then for all sufficiently small ε,
A≥(1/(2C)) sum_i k_i^{2/3},
and
alpha(Q_ε) ≥ Ω( min(A, A^{4/3}/m^{2/3}) ),
with an absolute implied constant. Also alpha(Q_ε)≥A/chi_facets(Q_macro) when the latter finite weak coloring number is used. Only the local graph color constant C and the macro conditions specified above enter; the actual geometric thresholds may depend on the fixed macro and local banks.

For approximately balanced k_i of order k, this gives the explicit order
alpha(Q_ε) ≥ Ω( min(m k^{2/3}, m^{2/3} k^{8/9}) ).
Consequently a sequence of this fixed-then-small-scale balanced architecture with k=N^{gamma+o(1)}, m=N^{1−gamma+o(1)}, 0<gamma<1, cannot attain the conjecturally universal extremal 4D exponent 2/3:
alpha ≥ N^{ min(1−gamma/3, 2/3+2gamma/9) − o(1)}.
Both exponents in the minimum are strictly greater than 2/3 for every fixed 0<gamma<1. This assertion is only about the specified two-scale construction architecture; it allows alpha=o(N) and does not rule out the existence of a fixed 2D surface giving high transversal ratios. Nor does it apply to moving macro scales without the uniform-for-fixed-bank sufficiently-small choice or to nongeneric/higher-order local feature models.

### 1. Within-cluster count

A true strictly supporting tetrahedron whose four labels all lie in one cluster is also strictly supporting for the convex hull of those local labels. If that local hull is full-dimensional in R⁴, each such tetrahedron is one of its facets. Independently of local simpliciality, the total number of facets of any full-dimensional 4-polytope on at most k vertices is at most k(k−3)/2. Indeed Euler gives f_0−f_1+f_2−f_3=0; every 3D facet has at least four 2-faces, each shared by two facets, hence f_2≥2 f_3. Thus f_3≤f_1−f_0≤f_0(f_0−3)/2≤k(k−3)/2. In particular the number of strictly supporting local tetrahedra is at most k²/2.

If the local hull has dimension less than three, no affinely independent tetrahedron exists. If the local hull has dimension three, a strict actual tetrahedron in it spans the entire local affine hull, so its supporting hyperplane contains every other local point. Strictness requires there be none, i.e. k=4, and there can be at most one such facet. If the local hull is full-dimensional but some local points not vertices, the bound using at most k vertices still applies. Thus the k²/2 count holds for every cluster including k=1,2,3,4 and all degeneracies.

Randomly retain each local label with probability p=k^{-1/3}≤1, then delete one label from every wholly retained local tetra facet. Expected remaining size is at least
p k − p⁴ k²/2 = k^{2/3}/2.
So a_i≥k_i^{2/3}/2. Intersect with the largest local graph color class as described, preserving within-cluster independence and removing every repeated-parent cross facet, giving the claimed A bound.

### 2. Fully transversal facets: at most one per macro facet

Any actual strict tetra facet with four different macro parents, if present at arbitrarily small ε, has a subsequence of unit outward normals converging to a unit normal supporting the macro hull at all four parents. Since the macro hull is full-dimensional simplicial, these four distinct parents must be precisely a macro facet. Finitely many possible label sets thus imply that for all sufficiently small ε no fully transversal facet has a different parent set.

Fix a macro facet with four affinely independent vertices in its three-dimensional supporting hyperplane H. Project all nearby actual cluster points orthogonally onto H. Any actual transversal tetrahedron with one label from each of those four clusters has projected vertices tending to the four corners of that fixed tetrahedron. Its projected simplex therefore contains a common open ball around the macro tetrahedron barycenter for all sufficiently small ε. For example choose a closed ball strictly inside the original simplex; the affine barycentric coordinate inverse is continuous under small perturbations of the four vertices in H, so all points of a slightly smaller ball remain strictly interior in every such projected simplex.

A supporting tetra facet with those parents has outward normal converging to the macro outward normal, since the four parent vertices spanning H give a unique normal line and full macro hull fixes its outward sign. Thus for sufficiently small ε it lies on the same-facing upper envelope of the actual convex hull along lines parallel to the macro outward normal. Every projected coordinate inside two such projected simplices must then have the same actual upper-envelope height. If two distinct transversal facets existed, their projections have a common open subset from the barycenter ball, forcing their affine height graphs to agree on an open subset of H and hence be identical. They would have the same supporting hyperplane. This is impossible for two distinct strict tetrahedron facets because at least one contact label of one would be a noncontact of the other. This proves at most one actual fully transversal facet per macro facet, without needing existence of each. It is the familiar transversal simplex lift uniqueness direction, rederived here for the required bound.

There are at most T=m(m−3)/2 such macro facets by the elementary 4D face count above. Thus the only facets which remain to exclude on the label union of size A are at most T fully transversal tetrahedra.

### 3. Thinning and macro coloring

If there are no remaining tetrahedra, all A labels work. Otherwise independently retain each of those A labels at probability p=min(1,(A/(4T))^{1/3}). The expected retained-vertex count is pA, and the expected number of wholly retained tetrahedra is at most Tp⁴. Delete at most one vertex per such tetrahedron. If p=1 then T≤A/4, so at least 3A/4 expected size; if p<1 then Tp⁴=pA/4, with expected at least 3pA/4. This yields
alpha≥(3/4) min(A,A^{4/3}/(4T)^{1/3}),
where the T=0 interpretation is A. Since T≤m(m−3)/2≤m²/2, the claimed absolute-constant min law follows, including all small cluster sizes and m≥5 forced by macro full dimensionality.

Alternatively choose a weak coloring of the macro facet hypergraph and assign parent i weight |S_i|. A largest macro color class has weight ≥A/chi_facets(Q_macro) and includes no entire macro facet. All fully transversal actual facets have a parent set that is a macro facet, so none can remain in that selected union. This gives the additional weighted coloring bound.

Finally for balanced k_i=Theta(k), A≥c m k^{2/3}. The function min(A,A^{4/3}/m^{2/3}) is nondecreasing in A, proving the stated balanced rate. Substituting logarithmic size exponents gives 1−gamma/3 and 2/3+2gamma/9; both exceed 2/3 when 0<gamma<1.

## Exact native controls

Construct a genuinely full-dimensional simplicial rational six-point macro stock on the fixed Clifford torus (six macro five-point determinants and nine macro facets), with five local offsets per cluster. Two actual N=30 rational clouds use full tangent and generic thin directions, respectively. They are generated via rational circle rotations after selecting the exact two pure-normal cone boundary rays at every parent; the thin direction is (1,1) and all endpoint quadratic coefficients on that direction are checked nonzero. Every local graph is computed exactly from its feature hull.

Each cloud has all 142,506 lifted five-point determinants nonzero and all 712,530 facet side comparisons exact. The full tangent bank has 138 actual facets: 8 within, 44 of type 3+1, 49 of type 2+1+1, 28 of type 2+2, and 9 fully transversal. Every one of the 121 repeated-parent cross facets is caught by the union endpoint graphs. The thin bank has 265 actual facets: 96 of type 2+1+1, 160 of type 2+2, and 9 transversal. All 256 repeated-parent cross facets are caught by the single 3D feature graph. In both banks the nine actual transversal facets have different parent sets, precisely the nine macro facets. These are exact rational physical witnesses demonstrating the full mixed-repeat classification and the unique parent-facet count, not a proof of rate optimality.

Run node check.js and compare control.json. Scope is standard generic local full tangent or specified nondegenerate thin geometry, with fixed macro bank and sufficiently small ε. This does not settle the fixed-two-dimensional-surface C6 conjecture.
