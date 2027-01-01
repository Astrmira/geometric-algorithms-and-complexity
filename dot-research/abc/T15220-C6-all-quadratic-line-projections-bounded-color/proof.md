# C6: Universal bounded weak coloring for every four-feature quadratic planar line-contact model

## Main result and actual scope

Let P be any finite set of distinct points in an affine plane. Consider any collection of marked maximal collinear sets, each with at least four labels. Suppose each marked set is exposed by an actual real polynomial q of degree at most two: q=0 on the set, q>0 on all other labels of P. Suppose further that all these q belong to a common linear space annihilated by a nonzero homogeneous symmetric bilinear form in the following sense:
for factorization q=L L′ into affine linear forms, with homogeneous coefficient vectors ℓ,ℓ′ in coordinates (x,y,1),
B(ℓ,ℓ′)=ℓᵀ M ℓ′=0,
where M is a fixed nonzero real symmetric 3×3 matrix.

**Theorem.** The marked hypergraph has weak chromatic number at most 39. In particular it has an independent set of size at least N/39 (N=|P|), and transversal ratio at most 38/39. This is a uniform sufficient bound, not a claim of sharpness. If M is singular, ≤26 colors suffice.

A common four-dimensional affine projection of the planar quadratic Veronese embedding ν(x,y)=(x²,xy,y²,x,y) necessarily gives exactly such a nonzero functional. Its allowed affine scores form a space of dimension at most five in the six-dimensional space of quadratics, containing constants. Any nonzero annihilator has coordinates α,β,γ,δ,ε on coefficients x²,xy,y²,x,y and zero on constants; then M=[[α,β,δ],[β,γ,ε],[δ,ε,0]]. This establishes a **general negative result for all unperturbed quadratic planar line-exposure projections, including arbitrary finite stock, stock-dependent projection, sparse marked line subsystems, any aspect ratio, and any degeneracies**. Even letting N increase cannot make transversal ratio approach one in this line-contact model.

It is not a theorem about arbitrary four-dimensional polytopes, arbitrary nonlinear embeddings, or original C6 in full. In particular it does not address the unrestricted statement of Dobbins–Lee's external Conjecture 1.4 (*Polytopes with large transversal ratio*, arXiv:2603.16298v1, https://arxiv.org/html/2603.16298v1). The current main monograph records a four-dimensional inscribed construction with transversal ratio tending to one and α≤(1+o(1))N√(ln ln N/(2 ln N)) (paper/geometric-transversals/chapters/13-facets.tex, summarized in docs/geometry-frontiers.md). The unresolved C6 objective here is the stronger polynomial suppression α=O(N^(1−δ)); this scoped obstruction is consistent with the repository's recorded construction. Their Section 2.2 five-dimensional Veronese line mechanism motivates this model; after their planar square-root shear the four-point contacts are no longer collinear, so this theorem is not automatically a bound for arbitrary sheared conic-contact models. Separate earlier packets exclude sufficiently small near-Veronese affine projections of all HJ(4,n) contacts, with different hypotheses.

## 1. Pair graphs and the cross-leading positivity lemma

Any nonzero quadratic vanishing at four distinct points on L must vanish identically on the line and factor as L L′, since restriction to the line has degree at most two. This includes affine linear q and constant affine L′, which is the projective line at infinity as a homogeneous linear factor. Exact outsider signs require every other stock label on L to be included in the mark; in particular each line has at most one marked set.

Choose one pair of consecutive contacts along each marked line, using rules below. The selected simple pair graph has the property that any proper graph coloring is a weak hypergraph coloring. A family of pairs with no proper interior-interior segment crossings is a planar graph: no unrelated label can be in the interior of a chosen consecutive segment, because all stock labels on that line are its contacts. Distinct marked lines cannot yield overlapping collinear segments. Endpoints may be shared.

A union of k such planar simple graphs is (6k−1)-degenerate: every induced subgraph on m≥3 labels has ≤k(3m−6) edges and average degree <6k, and the m≤2 cases are immediate. Hence ≤6k proper colors suffice.

We use the following observation throughout. Suppose two selected segments on distinct marked lines cross at a point z interior to each; then each endpoint of either segment is an outsider for the other's mark. In ANY affine projective chart containing the two entire selected segments and preserving z between each pair (a chart with nonzero same-sign homogeneous denominator along each segment suffices), both support quadratics still have their strict positive outsider signs. In chart coordinates write the two lines as z+t e_i with the two endpoint parameters of opposite signs. If Q_i denotes the homogeneous quadratic product for the i-th mark, then f(t)=Q_i(z+t e_j) vanishes at 0 and is strictly positive at one negative and one positive t. Writing f(t)=t(A t+B), division by the endpoint parameters yields A t_-+B<0<A t_++B, so A>0. Its leading coefficient is Q_i(e_j). Thus a necessary crossing condition is
Q_i(e_j)>0 AND Q_j(e_i)>0.                              (Cross)
This applies even when the limit score is linear: then leading coefficient zero is incompatible with a proper crossing. Projective sign preservation follows because each linear homogeneous factor transforms with the same chart denominator and their product is multiplied by its positive square or reciprocal square.

## 2. Singular annihilator, including all directional forms

If M is singular choose a nonzero k∈ker M and an invertible projective transformation H of homogeneous point coordinates whose last row is kᵀ. Since the bilinear form on line coefficients becomes H M Hᵀ, its last row and column are zero. Thus on the new finite chart it reduces to a nonzero symmetric 2×2 directional block. Put any stock labels on the new infinity line in a separate palette of two colors (at most one wholly-contained mark on that line, and any mixed mark is automatically multicolored). The finite transformed points may now be considered independently.

An affine coordinate transformation normalizes the nonzero directional block to one of three forms. Apply (Cross) directly in the ordinary affine chart, where Q_i(e_j) is the leading homogeneous quadratic in the two directional coordinates.

**Definite.** Normalize to ±I. For a nonconstant L′ the two directional normals are perpendicular. With e_i a unit tangent to L_i and R the fixed oriented quarter-turn of the plane, its leading quadratic is
Q_i(X)=κ_i (e_i·X)(R e_i·X), κ_i≠0.
The sign of κ_i is independent of e_i reversal. If L′ is constant, its leading quadratic is zero so its chosen pair cannot cross any mark pair and may join either class. Otherwise classify by sign κ_i, choose any consecutive pair. For crossings within one class, Q_i(e_j) and Q_j(e_i) have opposite signs or both zero, since dot product is symmetric and the oriented cross product antisymmetric. Contradiction to (Cross). Two planar classes give ≤12 colors.

**Rank one.** Normalize to n_x n′_x=0. All marks with n_x=0 are horizontal, so choose any consecutive pairs in their own planar class. For the remaining marks, L′ is horizontal or constant. In the nonconstant case choose unit line tangent e_i oriented with positive y coordinate. The leading quadratic is
Q_i(X)=κ_i det(e_i,X) X_y, κ_i≠0.
Classify by sign κ_i. At a crossing of two same-class pairs, det signs reverse and both e_i,y and e_j,y are positive, so (Cross) fails. Constant-factor pairs cannot cross and may join either class. Three planar classes give ≤18 colors.

**Indefinite.** Normalize to n_x n′_y+n_y n′_x=0. For non-axis L the directional normal has both components nonzero. Unless L′ is constant, its leading product is
Q_i(X)=A_i X_x²+C_i X_y²,
with A_i,C_i nonzero of opposite signs (the mixed coefficient vanishes by orthogonality). Its line tangent has both coordinates nonzero; vanishing on e_i gives C_i/A_i=−(e_i,x/e_i,y)². Classify by sign A_i and choose any consecutive pair. The cross products at e_j and e_i equal respectively A_i e_j,y² times the difference of the squared ratios, and A_j e_i,y² times the opposite difference. Same sign A gives a contradiction to (Cross). Constant-factor pairs are harmless. Horizontal and vertical marked lines each add one planar class. Four classes give ≤24 colors.

The finite chart therefore uses ≤24 colors and the infinity labels ≤2 additional colors. This proves the singular bound ≤26, improving the earlier cutoff/direction proof.

## 3. Nonsingular symmetric form: projective setup

The relevant matrices M from a score space containing constants are indefinite because their last diagonal entry vanishes and M is nonsingular (an isotropic nonzero vector cannot occur for a definite form). The definite nonsingular case cannot arise in that application and is treated separately at the end of Section 6 for completeness. The following sections concern the indefinite nonsingular case.

Multiply by −1 if necessary, and use a real invertible projective transformation of point coordinates to put M into
J=diag(1,1,−1)
by congruence. Choose an affine chart in which homogeneous points are p=(x,y,1). Give all stock labels on the new infinity line a separate two-color palette. Partition finite stock into interior I (x²+y²<1), exterior E (x²+y²>1), and the absolute conic C (x²+y²=1). Marks using more than one of these groups are automatically multicolored if palettes are separate. The conic group needs only one color because a line meets a nondegenerate conic in at most two points. We handle the marks wholly in I or wholly in E; strict outsider signs hold within these groups. Projective changes do not alter cardinalities or exact signs.

Use the Lorentz bilinear form ⟨u,v⟩=uᵀ J v on homogeneous vectors. For a finite interior point use its normalized lift z=p/√(−⟨p,p⟩), so ⟨z,z⟩=−1 and its third coordinate is positive. For an exterior point use z=p/√⟨p,p⟩, with norm +1, again positive third coordinate. These are continuous on each corresponding affine region.

If ℓ is a marked line covector and z lies on L, then Jℓ belongs to z^⊥ for the Lorentz form:
⟨Jℓ,z⟩=ℓᵀz=0.
Write Jℓ′=a z+w with w∈z^⊥. Orthogonality B(ℓ,ℓ′)=0 implies ⟨Jℓ,w⟩=0. For tangent homogeneous direction X∈z^⊥, the restriction of the support homogeneous quadratic is therefore
Q_L(X)=⟨Jℓ,X⟩⟨w,X⟩.
The tangent factor w vanishes precisely when z is the projective pole [Jℓ′]. This single projective point lies on L by the same orthogonality. It is the only possible tangent degeneracy for a non-null marked line, since Jℓ is nonzero and non-null in the corresponding tangent space below.

## 4. Interior disk: two planar classes

For each mark wholly in I choose a consecutive contact pair whose open segment avoids the one possible pole [Jℓ′]. Such a pair exists: there are at least three consecutive intervals, at most one contains the pole in its open interior. A pole equal to an endpoint is harmless. The whole interval is inside the convex open disk.

At any point z of this open interval (normalized timelike as above), the tangent space z^⊥ has positive-definite Lorentz restriction. The marked line's tangent direction is the unique perpendicular to Jℓ in this two-space, and Jℓ is nonzero. Choose a continuous unit vector e along that interval; a global orientation on the tangent two-plane is obtained from the usual orientation of the disk. Let R_z be its oriented quarter-turn (relative to the positive Lorentz metric). The preceding orthogonality gives
Q_L(X)=κ_L(z) ⟨e,X⟩ ⟨R_z e,X⟩, κ_L(z)≠0 .
Its coefficient sign does not depend on e reversal, and is constant along the open interval by continuity and avoidance of the pole. Group the chosen pairs by this sign, giving two classes.

Suppose two same-class pairs cross at interior point z. Normalize z on the future unit timelike hyperboloid. Use the affine homogeneous chart −⟨z,p⟩=1 with origin z and tangent directions in z^⊥. Every interior endpoint has positive denominator −⟨z,p⟩ because both normalized vectors are future-timelike (elementary Cauchy inequality in the first two Euclidean coordinates). Thus the entire original pair segments are in this chart and their crossing is preserved, with each endpoint order unchanged. Their tangent directions e_1,e_2 may be normalized in the positive tangent metric at z. Then Q_1(e_2), Q_2(e_1) have opposite signs or both zero, because ⟨e_1,e_2⟩=⟨e_2,e_1⟩ and ⟨R_z e_1,e_2⟩=−⟨R_z e_2,e_1⟩ and κ signs agree. This contradicts (Cross). The two classes are therefore planar in the original chart. Interior marks use ≤12 colors.

No global angular or metric assumption on the disk stock is needed.

## 5. Exterior disk: four planar classes

A marked line is null if ℓᵀJℓ=0, equivalently it is tangent to the absolute conic. The non-null lines are secants (positive norm) or disjoint from the disk (negative norm), as follows by comparing the Euclidean distance from the center to the line with one. The affine line at infinity itself has no finite labels. Consider all marked labels wholly in E.

### 5.1 Pair selection and chart control

For a secant line, the finite exterior portion of the line has two open rays. Among ≥4 contacts there are at least two intervals of consecutive contacts with both endpoints on the same exterior ray (at worst each ray contributes one less than its number of contacts). At most one of these intervals has the possible pole [Jℓ′] in its open interior. Choose another. Its entire segment lies outside the absolute conic. The span of homogeneous line vectors is a 2D plane of Lorentz signature (1,1). The normalized exterior lifts along this connected exterior interval lie on one branch of its unit spacelike hyperbola. Any two such points have strictly positive Lorentz product (in an orthonormal signature-(1,1) basis their product is cosh of the parameter difference).

For a line disjoint from the closed disk, its homogeneous line plane is positive definite. In that plane normalized exterior lifts lie on a unit circle and the affine condition that the third coordinate is positive restricts them to one open semicircle. The affine line parameter varies continuously and injectively along this semicircle, so the total arc between extreme contacts has length strictly less than π. Among at least three consecutive intervals, at most one contains the pole in its open interior; choose an eligible one of shortest arc. Its arc length is strictly less than π/2, since at least two eligible intervals have total length <π. Consequently for every interior crossing point along this chosen segment, both normalized endpoints have strictly positive Lorentz product with the normalized crossing point (cosine of an angular distance <π/2).

For a null tangent line choose a consecutive pair in one of the two connected exterior rays, possible by the same counting. No pole avoidance or metric chart requirement is needed in the null case below.

### 5.2 A global choice of two null tangent directions

At any exterior point write its unit spacelike lift as
z=(r cosθ,r sinθ,t), t>0, r=√(1+t²).
The vectors
S=(-sinθ,cosθ,0), T=(t cosθ,t sinθ,r)
are in z^⊥, with norms +1 and −1 and mutual product zero. The two nonzero null vectors V_+=S+T and V_−=S−T therefore form a continuous global choice of the two null tangent directions on the exterior affine region. The formula is periodic in θ and well-defined because r>0; no angular branch choice is needed.

For a non-null marked line, Jℓ is non-null in z^⊥. The vector w from Section 3 is its orthogonal tangent vector, and is nonzero along the chosen open pair interval because the pole was avoided. In a null basis V_+,V_−, both linear factors restricted to the tangent plane have nonzero coefficients on both null basis vectors: in a two-dimensional Lorentz space a non-null vector cannot be perpendicular to a null direction, and w is also non-null (orthogonal complement of a non-null vector). Write the coefficient products as A=Q_L(V_+) and C=Q_L(V_−). Orthogonality (the inverse metric in a null basis has only off-diagonal entries) forces the mixed coefficient to be zero. Thus
Q_L(u V_+ + v V_−)=A u²+C v²
with A,C nonzero and opposite signs. The sign of A is continuous and constant along each chosen open interval, so this yields two classes of non-null pairs.

### 5.3 Crossing contradiction for each class

Suppose two non-null pairs of the same sign A class cross at exterior point z. The chart ⟨z,p⟩=1 has positive homogeneous denominator for each of their endpoints by the arc/branch controls of Section 5.1. The value is positive along both whole original segments (linear interpolation of homogeneous affine endpoint representatives), so z remains between both pairs after chart transformation. In this chart tangent directions e_i=u_i V_++v_i V_− satisfy u_i,v_i≠0 (the line tangents are non-null, since they are perpendicular to non-null Jℓ). The support vanishes on e_i, so
C_i/A_i=−(u_i/v_i)².
Consequently
Q_1(e_2)=A_1 v_2²[(u_2/v_2)²−(u_1/v_1)²],
Q_2(e_1)=A_2 v_1²[(u_1/v_1)²−(u_2/v_2)²].
Both cannot be strictly positive when the signs of A_1,A_2 agree. Contradiction to (Cross).

A null marked line has at every exterior point on it a null tangent direction (in z^⊥ it is the orthogonal complement of the null vector Jℓ and equals its own null line). Along its chosen connected exterior pair interval this tangent belongs to one of the two continuously labelled branches V_+,V_−, and cannot switch branches by continuity. Classify null pairs by that branch, giving another two classes. Two distinct tangent lines cannot have the same projective tangent direction at their crossing z; thus null pairs of the same class do not properly cross.

All four exterior classes are planar, giving ≤24 colors.

## 6. Total palettes and optional definite homogeneous case

For nonsingular indefinite M use at most 12 colors inside, 24 exterior, one on the conic, and two on the infinity line. Their disjoint union gives at most 39. The singular proof gives at most 26.

If the main theorem is interpreted for a homogeneous M that is positive or negative definite (not possible when constants are annihilated as in the affine projection application), multiply its sign to positive and by projective congruence take M=I. Use an affine chart with finite homogeneous stock and separate infinity palette of two colors. Normalize all finite point representatives to unit Euclidean vectors with last coordinate positive. Each marked line's points lie in a 2D plane through the origin, and their normalized lifts lie on an open semicircle. Choose among ≥3 consecutive intervals one whose open interior avoids the projective pole [Mℓ′], and whose lifted arc length is <π/2, possible by the two-eligible-interval argument. At a proper crossing z, the affine chart z·p=1 has positive denominator on both segments (cosine of distances <π/2). Tangent z^⊥ has a positive metric. The global orientation of the unit hemisphere supplies continuous R_z; M-orthogonality gives exactly the two-class tangent argument of Section 4. Thus ≤12+2 colors here. This closes even the optional definite nonsingular homogeneous form without relying on the score-space restriction.

In every case the weak chromatic number bound follows from actual pair graphs, not from a count of line contacts alone. A largest color class is an independent subset of size ≥N/39. As noted, it is crucial that the marked sets themselves are collinear in the original planar parameter stock; arbitrary tetrahedral facet incidence in R⁴ is not a consequence of this quadratic factorization.
