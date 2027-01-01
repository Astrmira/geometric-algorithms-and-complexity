# Ordinary convex-polytope facets for all half-degree linear uniform hypergraphs

## Theorem

For every integer d≥3, every finite linear d-uniform hypergraph of maximum label degree at most floor(d/2) can be realized as a selected family of actual simplex facets of a rational convex d-polytope. For small stocks with fewer than d+1 labels one may include auxiliary vertices to ensure full dimension; for stocks of at least d+1 labels, no auxiliary physical vertex is needed. In particular every linear 4-uniform degree-two hypergraph is realized by actual tetrahedral facets of an ordinary convex 4-polytope.

This strengthens the ordinary straight proper-simplex realization for a degree bound established in prior C6 Voronoi packets T8855/T8960, by a different polar construction. It does **not** assert inscribed realization or strict Euclidean Delaunay realization, hence is not an acute-root theorem.

## 1. Owner faces of a neighborly primal polytope

Associate one owner index to every selected hyperedge. Add a sufficient number of auxiliary owner indices to obtain at least d+1 total indices, and at least one unused owner if there are isolated target labels. These extra owner indices are used in constructing an ambient polytope of allowable face domains, not necessarily as extra physical output sites.

Choose distinct rational moment-curve points v(t)=(t,t²,…,t^d), one per owner index, and take their convex hull P. It is full-dimensional by the Vandermonde determinant on d+1 distinct parameters. Every subset A of owner indices of cardinality r≤floor(d/2) forms an actual simplex face: the polynomial ∏_(a∈A)(t−t_a)² has degree≤d and is nonnegative on the stock, zero exactly at A. It corresponds to an affine supporting functional on P and excludes all other vertices strictly. The contacts are affinely independent by the same Vandermonde argument.

Translate by a generic rational point o in the interior of P, and denote translated owner vectors by u_i=v_i−o. Choose o outside the affine hull of every subset of at most d primal indices; this is possible in the nonempty interior because these finitely many affine subspaces are proper. Then every subset of at most d vectors u_i is linearly independent. Indeed, a linear dependence whose coefficients sum to zero would be an affine dependence among those v_i; one whose coefficients sum nonzero would put o in their affine hull.

Consider the polar polytope

P*={x∈R^d : u_i·x≤1 for every owner i}.

It is bounded and full-dimensional since 0 is interior to the translated P. For every owner set A of size≤floor(d/2), choose its exposing normal n and positive support value h>0 in the translated P (the latter is positive because 0 is interior). Then x=n/h satisfies u_i·x=1 exactly for i∈A, and strict u_j·x<1 for every j∉A. Consequently the allowable point domain D_A, defined by these exact equalities and strict inequalities, contains a nonempty relatively open subset of the affine flat whose equalities are u_i·x=1, i∈A. Its dimension is d−r by independence of the owner vectors. It is a rational domain since all equalities and inequalities have rational coefficients, and it has rational points densely.

For each nonisolated target label v, let A_v be its set of owning hyperedges. Maximum label degree ensures |A_v|≤floor(d/2). Assign its physical point to domain D_(A_v). In particular every point of a selected hyperedge i has u_i·x=1, while every target label not in that hyperedge has u_i·x<1. Thus in the final convex hull owner i will give exactly its designated contacts, provided they span a nondegenerate (d−1)-simplex. This is addressed by the next step.

## 2. Simultaneous affine independence within each owner facet

Fix one selected owner i and its d target labels. Within the common affine plane F_i={x:u_i·x=1}, the domain of label v through i has direction space L_v=(span{u_j:j∈A_v})^⊥.

For two different labels v,w in this owner hyperedge, the sets of other owners A_v minus {i} and A_w minus {i} are disjoint, by linearity of the hypergraph. Their union including i has cardinality at most 2 floor(d/2)−1≤d−1; its owner vectors are linearly independent by the generic translation above. Hence the two owner-vector spans intersect precisely in the line span(u_i), and their orthogonal complements satisfy

L_v+L_w = (span(u_i))^⊥,

which is the full (d−1)-dimensional direction space of F_i. The conclusion also holds when one label is private to i, whose direction space is already all of this hyperplane.

Let U_v be the linear span of the affine homogeneous lifts (x,1) in R^(d+1) of the points of D_(A_v), all lying in the d-dimensional linear homogeneous plane (X,s) with u_i·X=s. The relative openness of the domains implies U_v contains every (l,0) with l∈L_v and one vector (x,1). Therefore for any pair v,w the sum U_v+U_w equals the full d-dimensional homogeneous plane of F_i. In particular for any nonempty subset J of the d labels, dim(Σ_(v∈J) U_v)≥|J|: for a singleton there is a nonzero affine lift, and for ≥2 labels the sum already has dimension d.

Use the elementary independent-transversal (Rado) lemma: subspaces U_1,…,U_m with dim(sum over every subset I)≥|I| have independent representatives, one in each. Its short induction is as in T8960: if a proper nonempty subset is tight, choose its independent reps by induction and quotient by their span; all remaining subset dimension conditions follow by adding the tight set. If none is tight, choose any nonzero representative of the last space and quotient its line; all remaining proper subsets lose at most one dimension from their former at-least-one surplus. This proves the lemma.

Applying it to the homogeneous spans gives independent vectors, one from each U_v. Each is a linear combination of actual permissible affine lifts by definition; expanding a nonzero determinant in a fixed coordinate basis of the homogeneous plane via multilinearity shows that some choice of one actual permissible lift from each label is independent. Thus the d-contact volume determinant for owner i is not identically zero on the product of its permissible affine domain coordinates.

Take the product parameter space of all target label domains. For each owner the relevant nonzero minor is a polynomial in those parameters not identically zero by the preceding individual-owner proof (all other labels can be arbitrary). The product of these finitely many nonzero polynomials is nonzero, so cannot vanish on the nonempty relatively open product of permissible domains. Rational choices are dense in their rational affine flats and the nonzero tests open; hence all owners can be made affinely independent simultaneously with rational points.

In the final convex hull, each selected owner plane now supports precisely its d designated affine-independent points, forming an actual (d−1)-simplex face and hence a facet if the hull is full-dimensional. All those contact labels are extreme vertices of the hull. Distinct labels with a common owner are distinct by the affine independence; labels with different owner sets and no common owner are separated by their strict/exact supporting inequalities. If two labels have the same multiple-owner set, they would violate linearity; if their owner set is the same singleton, independence again distinguishes them.

## 3. Isolates and small cases

If there are isolated target labels, choose them all in the relative interior of a single unused owner facet of P*, in convex position there (a small rational planar moment-curve stock within its relative interior suffices, since d≥3 gives a plane). The previously chosen nonisolated labels are strictly outside that unused owner's contact equality, so these isolated labels form the full contact set on its supporting plane and each is extreme in the final convex hull. They are strictly below every selected owner plane. Their relative-interior domains exclude every other ambient owner facet.

If there are two or more selected hyperedges, the hull is full-dimensional: the d affine-independent contacts of one owner plane together with a label of another edge not in the first (guaranteed by linearity and d≥3) supply a point strictly outside that plane. If there is exactly one selected hyperedge, any additional isolated label supplies the same full dimension; when there are exactly its d labels, add an unused auxiliary rational point strictly below its plane within P* to obtain full dimension, which does not change the selected tetra facet. With no selected hyperedges the assertion is trivial (take arbitrary convex-position labels and if necessary auxiliary vertices to span dimension d). This completes the stated scope.

## 4. Significance and limits

The proof uses genuine supporting hyperplanes and simplex exposed faces, not just geometric disjointness of selected simplices. The dimensional degree bound comes from neighborliness of the primal owner polytope and independent normal spans of two label domains at each owner. For d=4 the result says every degree-two linear tetrahedral hypergraph is ordinary facet-realizable regardless of its incidence cycles, extending the prior pure proper-embedding result.

The chosen target points lie in relative interiors of polar faces, not on one common sphere in general. Projecting them radially to a sphere would not preserve the owner plane equalities. No implication for the inscribed/strict Delaunay version or for the acute-root conjecture is made. The entropy theorem makes arbitrary large-degree linear hypergraphs nonrealizable in general; the half-dimension sufficient degree bound is not claimed optimal.
