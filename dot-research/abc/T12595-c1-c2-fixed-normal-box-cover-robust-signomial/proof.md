# Fixed-normal polytope covers and robust signomial nets in dimension at most three

This generalizes and sharpens packet 229 (root archive T12570; the gamma^(-3) spherical bound below supersedes its gamma^(-6) bound). The underlying geometric lemma is independent of balls or epsilon-nets: in a fixed dimension, every polytope whose facet directions come from a fixed finite list has an exact constant-size cover by parallelepipeds in finitely many fixed orientations, independently of its offsets, aspect ratios, bit lengths or degeneracies. The mechanism combines finite type cones and Minkowski addition with elementary simplex and zonotope covers. Applied in logarithmic coordinates, it gives a uniform near-linear net theorem for robust positive traces of any fixed finite polynomial/signomial feature dictionary in at most three variables. For 3D sphere powers it improves the relative-cancellation loss from gamma^(-6) to gamma^(-3), without even the approximate norm subdivision of 229.

The result is about fixed normal directions in transformed coordinates and robust signs. It does not cover arbitrary variable-direction halfspace arrangements or near-cancellation residual traces.

## 1. Exact fixed-normal cover theorem

Fix d and a finite list of nonzero vectors a_1,...,a_s in R^d. There is a finite family of invertible linear coordinate maps L and an absolute finite cover number C (depending only on this list and d) with the following property. For every nonempty bounded polyhedron

P(b) = {x : a_j dot x <= b_j for every j},

it is the union of at most C closed parallelepipeds, possibly degenerate in some directions, each a box in one of the charts L, and each entirely contained in P(b). The chart family and C do not depend on b. If the listed normals do not force bounded recession cones, adjoin the normals ±e_i and suitable bounding-box offsets; for a fixed finite point stock this lets us cover all original traces of possibly unbounded such polyhedra without altering their label memberships.

This follows from standard elementary type-cone geometry plus a finite covering argument, given in full. The normal-fan/type-cone ingredients themselves are classical (see, for example, the normal-fan deformation background in Ardila, Castillo, Eur and Postnikov, *Coxeter submodular functions and deformations of Coxeter permutahedra*, https://arxiv.org/abs/1904.11029, or the type-cone discussion in the broader polytope literature). We do not claim Minkowski support linearity is new. The useful consequence here is the fixed finite orientation exact box cover of all offset choices, including lower-dimensional ones.

### 1a. Finite parameter cones on which support functions add

We may assume the homogeneous recession cone

{v : a_j dot v<=0 for every j}

is {0}. Otherwise no nonempty P(b) is bounded; the additional bounding normals fix this for the applications. For each independent d-element list B of row normals, define the candidate vertex

v_B(b)=A_B^(-1) b_B

and, for every row j, its linear feasibility/active slack

l_(B,j)(b)=b_j-a_j dot v_B(b).

Partition parameter space R^s into the finite sign cells of these homogeneous linear forms (signs negative, zero, positive). A nonempty cell C is a relatively open convex polyhedral cone. Its closure is exactly the same system with strict signs weakened: any point satisfying all the weak conditions can be approached by its convex combinations with one fixed b0 in the sign cell. Feasible candidate bases are constant on C, determined by having all their slacks nonnegative, and any such feasible basis in C remains feasible on its closure. Slacks identically zero on C also remain zero on its closure.

Consider a sign cell C for which P(b0) is nonempty at some b0 in C. A bounded nonempty polyhedron has a vertex, and at each vertex there are d independent active normals, including for lower-dimensional polyhedra: otherwise a nonzero vector orthogonal to all active normals could be added and subtracted by small amounts without violating any inactive strict slack, contradicting extremality. Thus at least one feasible basis exists in C, and by the weak conditions all P(b) for b in closure(C) are nonempty and bounded.

For an arbitrary fixed objective vector u, choose a maximizing vertex v_B(b0). The vector u is a nonnegative linear combination of its active row normals. This elementary normal-cone assertion follows by separating u from their finitely generated closed cone if not: the separating direction then satisfies every active homogeneous inequality and strictly improves u, while small enough motion keeps all inactive inequalities valid. Its active normals remain active at v_B(b) for every b in closure(C), so the same positive-combination certificate shows that v_B(b) maximizes u there. Consequently the support value

h_(P(b))(u)=u dot v_B(b)

is one linear function of b throughout closure(C), for this u. No uniform optimizer choice across different u is needed. In particular for b,b' in this closed convex cone and lambda>=0,

P(b+b')=P(b)+P(b'),       P(lambda b)=lambda P(b).

These equalities follow by equality of the support functions in every direction; the sets are compact convex. P(0)={0} by the recession assumption. This argument also handles parameter-cell boundaries where an originally full-dimensional P degenerates, because the same feasible bases and active-normal certificate continue to work.

Each closure(C) is a closed finitely generated polyhedral cone. For completeness one can obtain a finite generating list even with lineality: quotient (or restrict orthogonally) by the lineality subspace, leaving a pointed polyhedral cone described by homogeneous linear inequalities. A linear form strictly positive on its nonzero points is the sum of its defining nonnegative forms; if that sum vanishes all inequalities are equalities, putting the vector in the removed lineality. Its section at value one is a bounded polytope (an unbounded sequence would yield a nonzero recession direction with form value zero), generated as a convex hull by finitely many vertices. These vertices generate the pointed cone, and add a basis and its negatives for the lineality subspace. The zero-dimensional cases are immediate. This gives a finite list g_1,...,g_m in closure(C) such that every b in it is a nonnegative linear combination b=sum lambda_i g_i.

By the support identities,

P(b)=sum_i lambda_i P(g_i).                                     (1)

There are only finitely many parameter cells and finitely many generator polytopes over all of them. Every generator polytope P(g_i) is a fixed bounded nonempty set determined by the original normal list and our chosen finite generation, independent of future offsets. Equation (1) is exact, not an approximation. No separate treatment of lineality generators is necessary; their polytopes are actually translations or points in the relevant cone, and including them preserves the equality.

### 1b. Cover each fixed generator polytope by fixed-oriented boxes

Any fixed bounded polytope is covered by the finitely many simplices spanned by its affinely independent vertex subsets of size at most d+1 (Caratheodory). It suffices to cover a fixed simplex S of intrinsic dimension l. If l=0 it is a point. Otherwise use its barycentric coordinates lambda_0,...,lambda_l, nonnegative with sum one.

Every point admits an index i with lambda_i>=1/(l+1). For that index round the other l barycentric coordinates upwards to the fixed grid of denominator L_l=2 l(l+1), giving upper bounds u_j. Then

sum_(j!=i) u_j <= 1-1/(l+1)+l/L_l < 1.

The region in the affine span of S given by 0<=lambda_j<=u_j for all j!=i is a parallelepiped entirely contained in the simplex, because lambda_i=1-sum_(j!=i)lambda_j remains nonnegative. These are boxes in the directions of the l independent simplex edges from vertex i. There are finitely many such rounded bound tuples for each i, and their union covers S exactly. Boxes with some zero upper bounds are allowed. This establishes a fixed finite cover for each generator polytope using only finitely many directions from that actual fixed generator's vertex simplices. Lower-dimensional boxes can always be viewed in ambient coordinates by extending their direction basis and setting other side lengths zero.

Combining across the finite generator list produces a finite pool V of direction vectors. Every generator box can be written as a translated Minkowski sum of at most d intervals [0,t v] with t>=0 and v in V. Multiplying by a nonnegative coefficient lambda_i in (1) scales all these interval lengths but leaves their directions in V.

### 1c. Minkowski sums of the generator covers remain finite box covers

Minkowski addition distributes over finite unions. Thus (1) is the union of finitely many zonotopes, each a Minkowski sum of one scaled generator box from each fixed generator polytope's cover. Each such zonotope has the form z0+sum_(j=1)^m [0,w_j], with m bounded by a constant and each w_j a nonnegative multiple of one fixed vector in V. The zonotope itself has a direct exact finite parallelepiped cover using only those directions.

For any point z of the zonotope, choose an extreme point of its compact nonempty coefficient fiber

{t in [0,1]^m : sum_j t_j w_j = z-z0}.

At such an extreme point the directions w_j for which 0<t_j<1 are linearly independent. Otherwise a nonzero linear dependence supported on these free indices allows a small signed perturbation of t in both directions inside the cube and fiber, contradicting extremality. There are at most d free indices. Fix all other coordinates at their values 0 or 1, let the free ones range independently in [0,1], and take the affine image of that coefficient face. This is a parallelepiped (possibly a point), entirely contained in the zonotope, containing z. Taking all coefficient faces whose free vectors are independent gives a finite cover with at most 3^m pieces. This argument needs no zonotopal tiling theorem and permits zero-length generators and degeneracies.

The directions of all these parallelepipeds are subsets of the same finite pool V. Complete each independent subset to an ambient basis in one fixed way (e.g. using additional standard coordinate directions where possible), and use its inverse-coordinate map as an allowed chart. There are finitely many such maps. All component boxes are actual subsets of their generator sum, hence of P(b). The products of the finite covers and finite face choices yield the asserted uniform C. This finishes the fixed-normal cover theorem.

For open/half-open inequalities on a finite stock, first perturb each scalar threshold inward or outward by a sufficiently small amount to make it a weak inequality with exactly the same finite label trace condition. Add any fixed axis bounding box containing the finite stock, then apply the theorem. Although the continuous perturbed polyhedron need not be exactly the original open one, its label trace is exactly the original query trace and all component boxes are contained in it. Our applications below already use only closed code inequalities.

## 2. Net consequence for fixed-normal polytopes

For d<=3, use the strong epsilon-net theorem of Aronov, Ezra and Sharir for axis-parallel boxes in three dimensions, O((1/eps)[1+ln ln(4/eps)]) (DOI 10.1137/090762968, https://www.math.tau.ac.il/~michas/epsrect.pdf); lower dimensions can be padded with zero coordinates. A fixed finite set of invertible linear charts just multiplies the constant. Since each fixed-normal polyhedron trace is a union of at most C such boxes, one box contains at least ceil(k/C) labels whenever the trace contains k. Taking a box net in each fixed chart at this threshold proves

tau_k <= O_A( R[1+ln ln(4R)] )                                (2)

for any fixed-normal polytope range system on N labels at threshold k, R=N/k, capped by N. The constant depends on the fixed normals and dimension, not offsets or real precision. This also describes an exact finite-chart representation of their traces; no assumption of fatness or bounded aspect ratio is needed. It does not apply if the normal directions themselves vary without a fixed finite bound.

## 3. Robust signomial ranges: relative-margin positivity

Fix d<=3 and a finite dictionary A of monomial exponents in nonnegative integers, of arbitrary but fixed degrees (or any fixed real exponents on the strictly positive orthant, giving ordinary signomials). For each query q consider an arbitrary real-coefficient polynomial

f_q(p)=sum_(alpha in A) c_alpha(q) p^alpha.

The query coefficients may vary in any manner; no regularity or bound is imposed. For polynomial monomials use the usual convention p_j^0=1, including p_j=0. At a given point let S_q(p)=sum |c_alpha(q)p^alpha|. Call a label gamma-robust positive if f_q(p)>0 and f_q(p)>=gamma*S_q(p), for 0<gamma<=1.

**Theorem.** On every fixed finite stock of N distinct sites in R^d, there is a strong net of physical labels hitting every query having at least k gamma-robust positive labels, with size

O_A( min{N, gamma^(-d) R [1+ln ln(4 gamma^(-d) R)]} ),           (3)

where R=N/k. The constant is absolute once the dictionary and d are fixed. In d=1 one may drop the loglog factor by the elementary interval net theorem; the stated form suffices uniformly. If the robustness threshold is only alpha*k, replace R by R/alpha. The conclusion is a subrange statement: each component box used to hit robust positive labels contains only genuine f_q>0 labels, even when the other positive labels have arbitrary cancellation or the excluded labels have exact equalities. The same robust result holds for fixed Laurent monomials on nonzero coordinates and real signomial exponents on positive coordinates.

### 3a. Logarithmic safe code subranges

Partition the stock by its fixed coordinate sign/zero pattern, finitely many groups. On one such group omit every monomial that vanishes identically there due to a zero coordinate. Monomials with zero query coefficient are also omitted for that query. For the remaining active nonzero coordinates set u_j=ln|p_j|. The log chart is injective on a distinct-point stock of fixed signs and zero pattern, and its active dimension d' is at most d. The all-zero group has at most one distinct site and may be included separately. Each nonzero term has fixed sign in this group for the query, and its absolute magnitude is

|t_l|=|c_l| exp(alpha_l dot u),

where alpha_l is the exponent vector restricted to the active coordinates. If no term is nonzero at all, the stock group has no robust positive hit of this query and can be discarded. Otherwise every active term is nonzero at every point in the group, and choose any winner w attaining T=max_l |t_l|>0 at that point. Winner ties are harmless.

Let n_A=max(1,|A|) and h=gamma/(4 n_A). Partition [0,1] into closed ratio bins of width at most h (neighboring endpoints shared, shorten the last bin). For every other active term choose the bin containing |t_l|/T; the winner has fixed ratio one. A code specifies winner and all these bins. Given the term signs on this group, compute a conservative normalized signed lower sum by using the lower bin endpoint for every positive term and minus the upper bin endpoint for every negative term (winner exact). Keep only codes whose lower sum is strictly positive. Every point satisfying such a code is a true positive label. A gamma-robust positive label has f_q/T>=gamma, since S_q>=T, and bin rounding decreases the lower sum by at most n_A h<=gamma/4. Hence it belongs to a kept code. Thus the union of kept codes contains all robust positives and no false positives.

For a fixed winner and active sign group, the log ratio of term l to the winner is

(alpha_l-alpha_w) dot u + ln(|c_l|/|c_w|).

Requiring it to lie in its log-bin interval (lower bound absent if the lower ratio endpoint is zero) is a system of fixed-normal halfspace inequalities. Their directions are only exponent-vector differences, independent of query coefficients and bin choices. The upper ratio endpoints are <=1, so every point in a code indeed has winner w as a largest-magnitude term. Exact zero coefficients or zero-coordinate vanished terms were omitted beforehand; a ratio is only logged for a nonzero term. Constant log ratio comparisons (when a difference vector is zero) are either tautological or infeasible and need no normal. The finite sign/zero grouping and active exponent restrictions leave finitely many possible fixed normal lists.

### 3b. Only gamma^(-d) nonempty codes, not gamma^(-number of terms)

For one query, fixed winner and group, consider the arrangement in R^d' of all break hyperplanes

(alpha_l-alpha_w) dot u + ln(|c_l|/|c_w|) = ln(j h)

for every positive ratio bin endpoint j h<=1 (including final endpoint 1) and each nonconstant ratio form. There are O_A(1/gamma) such affine hyperplanes. Their total number of faces in fixed dimension d', including lower-dimensional faces, is O_A(gamma^(-d')). For example choose for the affine span of a face a set of at most d' independent defining hyperplanes; on each codimension-r span, the remaining full-dimensional faces have O((1+n)^(d'-r)) possibilities by the usual incremental hyperplane arrangement recurrence, and there are O((1+n)^r) choices of defining set. Summation over r gives the bound including all degeneracies and coincident hyperplanes.

On any particular face, each ratio lies either in the interior of a unique bin, or identically at one bin boundary where it has at most two containing bins. Constant ratio forms likewise have at most two containing bins. Thus at most 2^n_A different codes can contain a given face. A nonempty code meets at least one face, whose bin inclusion conditions are constant on that face; its other faces may repeat it, which is harmless for an upper bound. Therefore the number of nonempty codes is at most O_A(gamma^(-d')), independent of how many terms are in the fixed dictionary. There are only constantly many winners and sign groups, so the whole query uses O_A(gamma^(-d)) codes.

Each safe code is a fixed-normal polyhedron in the active log space. Truncate by a fixed log-stock bounding box, without changing label traces, to handle unbounded codes. Apply §1 to cover it exactly by at most C_A boxes in a fixed finite family of log-coordinate charts. For inactive coordinates pad to d or three dimensions where needed. All labels in these component boxes satisfy the code and hence are genuinely f_q>0.

### 3c. Shared net for all robust code ranges

There are only constantly many log sign groups, each with finitely many fixed linear charts (determined by the fixed exponent difference sets and dimension). Per query the total number of actual box pieces in all these charts is <=C_A gamma^(-d), independently of coefficients. Their union contains every robust positive label. Take h_0=ceil(k/(C_A gamma^(-d))). If a query has at least k robust positives, at least one of these pieces contains >=h_0 labels (pieces may overlap; the argument is only a union cardinality bound). Build fixed-chart strong box nets at this threshold on the transformed labels of each disjoint sign group; groups with fewer labels can be omitted. By the known 3D box net theorem, summing across constant many charts and the disjoint stock groups costs

O_A((N/h_0)[1+ln ln(4N/h_0)])
   <= O_A(gamma^(-d) R [1+ln ln(4 C_A gamma^(-d) R)]).

Every label chosen by a chart net can be mapped back to its original physical point; no ball-dependent coordinate transform is used. Taking the whole stock if cheaper gives (3). The same argument with ceil(alpha*k) supplies the smaller robust-hit-threshold version. All strict f_q>0 requirements are respected, even when the physical query includes some boundary labels under a closed convention.

## 4. Ordinary 3D balls and improved cancellation necessity

For translated-origin physical 3D ball powers

g(p)=a+sum_(j=1)^3 b_j p_j - sum_(j=1)^3 p_j²

the fixed exponent dictionary is exactly {0,e_1,e_2,e_3,2e_1,2e_2,2e_3}; its absolute term sum S is precisely the relative sphere-power margin denominator of 229. Hence (3) gives the improved robust-hit bound

O( min{N, gamma^(-3) R [1+ln ln(4 gamma^(-3) R)]} ).            (4)

This no longer requires the auxiliary norm-ratio bins or planar diagonal-slab decomposition of 229; its geometric log-code cover is subsumed by the general fixed-normal theorem. In particular for fixed alpha>0 and gamma=(ln R)^(-a) with any a<1/3, the robust-hit net costs o(R ln R). If a physical-ball family requires cR lnR labels, the remaining heavy balls missed by this net still need at least cR lnR-o(R lnR) labels, and each missed ball has fewer than alpha*k labels with relative power margin at least gamma, so at least fraction 1-alpha of all its hits have smaller relative margin. This sharpens 229's range a<1/6. A fixed finite origin palette is again handled by taking its union of nets.

The broader statement also applies to quadratic forms with cross terms, ellipses, and other fixed-degree polynomial sign systems in dimension at most three, with arbitrary real query coefficients, insofar as their positive labels have the specified relative monomial margin. It applies to signomials with fixed real exponents on the positive orthant. It does not assert linearity or sublogarithmic nets for the entire unrestricted positive ranges of all such functions: robust margins may tend to zero or be absent on almost all true positive labels. In particular free C1 and free C2 are not closed. The result isolates cancellation as the precise missing feature for this otherwise finite-direction logarithmic model.

## 5. Independent controls and provenance

The exact cover theorem is a combination of classical finite normal-fan/type-cone support linearity, elementary barycentric rounding, and an elementary coefficient-fiber proof of zonotope covering. The net consequence uses the published Aronov–Ezra–Sharir 3D box bound cited in §2; we do not claim novelty for that theorem. The robust signomial log-code observation, arrangement count and combination are the research result of this packet. Native controls verify finite exact parametric vertex type-cell/support additivity, simplex barycentric corner boxes, zonotope coefficient-fiber compression, and robust polynomial/actual sphere sign-bin safety. The controls do not implement a general type-cone generator enumerator, the fixed orientation theorem itself is proved above, and no empirical asymptotic speed/size result is inferred.
