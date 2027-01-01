# 265. Inscribed rank-five geometry as a sufficient route to actual 3D ball lower bounds; complete covariance dual for a fixed affine realization

This packet gives a geometric route independent of the saddle and the exact all-level digital-table obstruction. It separates three distinct problems: a sign/oriented-matroid realization, inscribability of a *fixed affine configuration* or of its realization class, and an ordinary-ball realization in one lower dimension. The quantitative theorem shows that, in fixed dimension, a short-bit rational affine stock that admits a real ellipsoid through its points does not need a separate quantitative ellipsoid-fit assumption.

## 1. Selecting one physical pole loses at most one hitting point

Let Z be a finite stock of distinct points on the unit sphere S³ in R⁴, with any finite family of actual spherical caps (intersections with affine halfspaces). Boundary may be open or closed. For a fixed threshold k>=1 let τ_k be its minimum strong net of stock labels. Then one can delete one stock point and discard all queries containing it, and obtain actual ordinary balls in R³ on the remaining N-1 points, with the same k and strong-net minimum at least τ_k-1.

**Proof.** On each finite cap trace make all signs strict by perturbing its affine threshold. For an open cap increase the threshold by a sufficiently small positive amount to preserve all its included labels and exclude every boundary label strictly; for a closed cap decrease it analogously. Full and empty traces, if present, are trivial strict cases. Orient every cap as

    a·z > b.

Choose any stock point z0 to be the pole. Retain only queries with a·z0<b. Remove z0 from the stock. Every retained original trace avoided z0, so its actual label count is unchanged, in particular the threshold k remains exactly the same.

Apply an orthogonal transformation sending z0 to e4=(0,0,0,1), and let u=(u_vec,u4) be the transformed cap normal. The corresponding physical point is stereographic projection x=z_(1:3)/(1-z4), with inverse z=(2x,||x||²-1)/(1+||x||²). Because u4<b for each retained query, eta=b-u4>0. The exact sign identity is

    (a·z-b)(1+||x||²)
       = 2 u_vec·x - eta||x||² - (b+u4)
       = eta [r²-||x-c||²],

    c=u_vec/eta,    r²=||c||²-(b+u4)/eta.                      (1)

A nonempty retained cap has positive actual ball power at some stock site, hence r²>0. An empty cap can use a remote ordinary ball of positive radius instead. Thus precisely these retained traces are actual ordinary balls on the physical R³ projection, with no exterior-ball or halfspace exception. Distinct nonpole points remain distinct. All signs are strict.

Any strong k-net on the retained traces, together with the one deleted original label z0, is a k-net for the original entire family: discarded queries all contain z0, while other queries keep the same heavy criterion. Thus τ_retained>=τ_k-1, proving the claim.

For repeated labels at z0, they all belong or do not belong to any cap together. Delete all their copies when projecting; the hitting-count loss is still at most one, since one representative hits every discarded query, and the retained k remains unchanged. But the number of remaining distinct labels can then be substantially smaller. The quantitative theorem below uses distinct sites.

Conversely the inverse stereographic map of any finite ordinary-ball stock in R³ gives cap traces in S³. Consequently a large strong-net lower bound for a spherical-cap stock yields a 3D ordinary-ball lower of the same order, losing at most one label and one hitting point, without requiring all original cap queries to exclude a common pole. This conclusion is about a finite prescribed query family, and hence also lower bounds the full ordinary-ball range space on the resulting stock.

## 2. Exact ellipsoid-fit criterion and an affine covariance dual

Now start with an arbitrary fixed finite affine configuration x_i∈R^4, at least two distinct points, together with specified strict affine halfspace traces. To use section 1 without changing any of these traces, it is sufficient that one nondegenerate ellipsoid passes through every x_i.

Such an ellipsoid exists if and only if the following *linear constraints with one open positive cone condition* are feasible:

    A=A^T positive definite,  b∈R^4, c∈R,
    x_i^T A x_i + b·x_i + c=0    for every i.                   (2)

Indeed completing the square gives center o=-A^-1 b/2 and ρ²=o^T A o-c. Since at least two distinct sites satisfy the equation and A is positive definite, ρ²>0; otherwise all sites would equal o. The invertible affine map

    z_i=A^(1/2)(x_i-o)/ρ

then puts all labels on S³ and retains every affine halfspace trace. Conversely an invertible affine image on S³ gives (2) by expanding its squared norm. Degenerate semidefinite quadrics and indefinite quadrics are not sufficient for this statement. In particular the positive definiteness in (2) cannot be replaced by the existence of some common quadratic relation.

There is a complete alternate description of failure of (2). Let

    E={lambda∈R^N: sum_i lambda_i=0,  sum_i lambda_i x_i=0}
    L={sum_i lambda_i x_i x_i^T : lambda∈E} ⊂ Sym_4.

These are linear subspaces. Then exactly one of the following holds:

* (2) has a positive definite solution;
* there exists lambda∈E for which S=sum_i lambda_i x_i x_i^T is a **nonzero positive semidefinite matrix**.

The latter is an exact dual certificate of impossibility for the given affine configuration (not for all realizations of its oriented matroid).

**Proof.** For a symmetric A, the vector of evaluations (x_i^T A x_i)_i can be canceled by some affine expression b·x_i+c exactly when it is orthogonal to all affine dependencies E. This is the standard row-space/kernel identity for the affine evaluation matrix with rows (1,x_i). Equivalently tr(A S)=0 for all S∈L. Thus feasibility of the full system (2) is L^perp intersecting the open cone PD of positive definite symmetric matrices.

If A is in this intersection and S∈L is nonzero PSD, tr(AS)>0: diagonalizing the nonzero nonnegative matrix S and evaluating the positive quadratic form A on its eigenvectors proves it. This contradicts orthogonality.

Conversely, if the linear subspace U=L^perp and the open convex cone PD are disjoint, the finite-dimensional separating hyperplane theorem for an open convex set and a disjoint convex set provides a nonzero symmetric S and e.g.

    tr(S X) <= alpha <= tr(S Y)
       for all X∈U, Y∈PD.

Since U is an unbounded linear subspace in both directions, tr(S X)=0 on U and alpha>=0. Since PD is closed under arbitrarily small positive scalings, alpha<=0. Thus alpha=0 and S∈U^perp=L. The inequality tr(S Y)>=0 for every Y positive definite implies S is PSD: evaluate Y=ww^T+epsilon I and let epsilon decrease to zero to obtain w^T S w>=0 for every w. The separating functional is nonzero, hence S is the certificate asserted. This proof specifically handles the strict positive-cone infeasibility case, including when some nonzero semidefinite degenerate fit exists. It does not require the dual certificate to be positive definite or to have rational entries.

There is a useful probabilistic interpretation. Split any nonzero affine-dependence coefficient vector lambda into its positive and negative parts, whose total masses agree, and normalize them to two probability mixtures. The two barycenters coincide. Their covariance difference is proportional to S (the common mean cancels). A nonzero positive-semidefinite covariance dominance of one mixture over the other therefore prevents a common positive-definite ellipsoid radius, and conversely every failure to fit such an ellipsoid produces a covariance dominance witness. For example, if one point is a nontrivial convex average of others, the other mixture has nonzero covariance while the point mass has none, giving the certificate. Convex position is necessary but not generally sufficient for an ellipsoid fit. Here are two explicit distinctions. In R⁴ take the eight sites ±e_i and the sixteen sites (±1/3,±1/3,±1/3,±1/3). Every site is exposed: a coordinate functional exposes a cross-polytope vertex, and the matching sign-sum functional exposes a cube vertex (value 4/3>1 on the cross-polytope). Both uniform mixtures have mean zero, but their covariance matrices are I/4 and I/9. Their difference (5/36)I is a positive-definite dual certificate, so this convex-position fixed stock has no fitting ellipsoid. For a degenerate-only fit example, take the product of the four planar unit coordinate-axis sites in the first two coordinates and the eight planar sites ±e_1,±e_2,(±3/5,±3/5) in the last two. All product sites are exposed by sums of exposing linear forms; they satisfy x_1²+x_2²=1, a semidefinite common quadratic equation. Restrict to any fixed first-coordinate site and compare the two uniform last-coordinate mixtures (axis and square); common mean and covariance difference diag(0,0,7/50,7/50) give a nonzero rank-two PSD certificate. There is no positive-definite fitting ellipsoid even though a degenerate one exists.

## 3. Short-bit affine realization plus real ellipsoid feasibility suffices

Here is a quantitative statement aimed at the short-bit ordinary-ball issue. Let all distinct x_i∈Q^4 have coordinates of numerator and denominator bit length at most B>=1. Suppose a given finite family of signed subsets of these labels can each be strictly separated by a real affine halfspace, and suppose merely that (2) is feasible over the reals. No bound on the bit size of the original separators or ellipsoid parameters, no ellipsoid condition number bound, and no initial margin assumption is required.

Then the following can be achieved, with absolute constant in O(B) (dimension is fixed):

* a real ellipsoid through the x_i whose quadratic coefficients A,b,c are rational of O(B) bits, with A positive definite and positive squared radius after completion of the square;
* an actual unit-sphere cap realization of the entire signed family with distinct rational sphere points and rational affine row coefficients, all of O(B) bits, strict margins at least 2^-O(B) and inter-site separations at least 2^-O(B) (after fixed bounded row normalizations);
* after selection of one labelled pole and discarding all queries including it, rational ordinary-ball points, centers, and squared radii in R³ of O(B) bits, with every genuine signed comparison having absolute squared-distance gap at least 2^-O(B). Actual radii can be made rational of O(B) bits by strict rounding if desired. The hitting lower retains the τ_k-1 conclusion with the same k.

This theorem is existential for the given rational stock and its real ellipsoid-fit feasibility. It is not a theorem that all rank-five sign factors admit ellipsoid fits, or that an abstract oriented matroid has a short-bit realization.

### 3.1. A small rational strictly positive-definite fit

The unknowns in (2) are 15 real entries (ten symmetric A entries, four b entries, one c). The equations are homogeneous linear in those unknowns, with rational coefficients of O(B) bits because the monomial degrees are at most two. Taking at most 15 independent equations preserves their full solution subspace regardless of N. Exact Gaussian elimination in this fixed dimension gives a rational basis for the subspace with O(B)-bit entries (each coordinate is a ratio of fixed-size determinants of bounded rational entries).

Parameterize the solution vector by this basis, with at most 15 free real parameters. Requiring A positive definite is equivalent to its four leading principal minors being strictly positive, by Sylvester's criterion. Substituting the rational parameterization gives four strict polynomial inequalities of degrees at most 4 with integer coefficients of O(B) bits after clearing constant number of denominators. They have a feasible parameter point by hypothesis. Their feasible set is open in the full parameter space (no other equality remains). A zero-dimensional parameter space would already supply the rational unique vector, and the all-zero homogeneous space is not feasible; this harmless case need not be processed by an open-cell argument.

We use the following standard fixed-dimensional bit consequence of cylindrical algebraic decomposition (CAD). For a fixed number of variables, fixed degree bound, and fixed number of integer polynomials of coefficient bits <=H, any feasible simultaneous collection of strict sign inequalities has a rational solution of O(H) bits. To recall the height argument rather than assume generic complexity bounds: the usual sign-invariant CAD projection construction uses factors, coefficients, discriminants, resultants and their refinements through finitely many projection stages (Collins 1975, Quantifier elimination for real closed fields by cylindrical algebraic decomposition, DOI 10.1007/3-540-07407-4_17; see also Basu–Pollack–Roy, Algorithms in Real Algebraic Geometry, Springer). With all initial dimensions, degrees and counts fixed, all resulting polynomial degrees, counts, and coefficient heights in bits are bounded respectively by constants and O(H). Determinants defining resultants are of bounded size; factor heights at bounded degree have the same O(H) bound. Zero projection polynomials are ignored. A nonempty open feasible set contains a point in a full-dimensional open sign-invariant cell (one avoids the finitely many nonzero lower-dimensional polynomial zero sets). Choose a rational sample by successively lifting through the open sectors of this cell. After specialization at the already chosen rational lower coordinates, the relevant polynomials in the next variable have bounded degree and coefficient bits O(H), because only a constant number of substitutions of rational O(H)-bit scalars is made. Nonzero specialized root values lie within 2^O(H), and distinct roots have distance >=2^-O(H), by the usual fixed-degree Cauchy bound and root-separation bound; one can apply the latter to the squarefree product of the finitely many relevant polynomials to compare roots of different polynomials. In each required open sector between successive roots (or unbounded outer sector), a rational dyadic with numerator and denominator O(H) bits exists. Choosing it lifts inside that sector, so the cell's invariant signs are retained. Repeating in the fixed number of variables proves the asserted O(H) rational sample bound. The argument is for full-dimensional strict feasible cells after equality elimination; it would not give a rational point on an arbitrary nonempty equality variety.

Apply this with H=O(B). The rational parameter point gives rational A,b,c of O(B) bits, with every leading minor strictly positive. This establishes the first assertion. It also specifically rules out a concern that only an extremely ill-conditioned fitting ellipsoid with superpolynomial bit size might exist for such a fixed short-bit affine stock. The coefficients of some feasible strictly positive-definite fit are short-bit, even if a chosen other real fit is arbitrarily ill-conditioned.

### 3.2. Short rational separators and normalization to the unit sphere

For each strictly separable finite signed row, choose an affine separator (a_q,b_q) whose positive/negative margins at all the x_i have absolute value at least one; this is possible by scaling any real strict separator, since the stock is finite.

The inequalities s_i(a_q·x_i+b_q)>=1, s_i∈{+1,-1}, form a nonempty rational polyhedron in five variables with coefficient bits O(B). A feasible rational vector of O(B) bits exists by the fixed-size LP vertex argument: split every variable into a difference of two nonnegative variables, giving dimension ten. Minimize the sum of these nonnegative variables; it is coercive on the nonnegative orthant, its minimum over a nonempty closed feasible set is attained, and an extreme point of the compact optimal face is a vertex of the full polyhedron. Select ten independent active constraints at a vertex, including coordinate nonnegativity when needed. Their coefficient determinants have O(B) bits because size is fixed, so the coordinates, and hence their differences, have O(B) bits. This works independently for every row, with constants uniform over all rows and N. All/empty signed rows also admit trivial strict constant separators.

For the rational SPD matrix A obtained above, all eigenvalues are bounded above by 2^O(B) and below by 2^-O(B): the determinant is a positive rational of O(B) bits, while the other eigenvalues have the upper bound. Its inverse and the center o have rational O(B)-bit entries and polynomial-in-2^B magnitude. The squared ellipsoid radius ρ² is positive rational of O(B) bits (two distinct sites as assumed), hence ρ,ρ^-1 are each at most 2^O(B).

The affine sphere map z_i=A^(1/2)(x_i-o)/ρ gives real unit vectors. Distinct input rational points are separated by at least 2^-O(B); the lower singular value of the map then gives the same kind of lower bound between the z_i. The transformed row inequality is

    (ρ A^(-1/2) a_q)·z + (a_q·o+b_q) >0.

Its coefficients have magnitude <=2^O(B), and its signed absolute gap at every stock point is at least one in this original scaling. Divide the coefficient vector and constant by a positive bound so all are bounded by one; the signed margin remains at least 2^-O(B). This scaling and the spherical coordinates may involve square roots or other irrational coefficients, so we make them rational next.

### 3.3. Rational unit-sphere approximation preserving all signs

A real unit point z∈S³ is approximable by a rational unit point to precision 2^-H with O(H) bits, uniformly over z. Choose one of the two poles ±e4 opposite to the sign of its last coordinate, so after a rational orthogonal reflection the transformed last coordinate is nonpositive. The stereographic parameter x=z_(1:3)/(1-z4) then has norm <=1. Approximate this parameter on a rational dyadic grid of step a fixed small constant times 2^-H. The inverse rational stereographic formula is Lipschitz with an absolute constant on that bounded parameter cube, yields an exact unit vector with O(H) bits, and approximates the old unit point to the desired accuracy. Undo the rational reflection. This uses two fixed charts, not an unbounded projection near a pole.

Choose H=O(B) large enough to make all these rational sphere-point changes smaller than a fixed small fraction of both the uniform row sign margin and the minimum inter-site separation from 3.2. Independently approximate each normalized affine cap row coefficient, including threshold, by a rational grid of the same precision; its change in evaluation on unit points is at most a fixed dimensional constant times the coordinate precision. Every signed row remains strict with at least half its old margin. The resulting stock has distinct rational unit points, rational cap coefficients, uniform strict gap and separation bounds 2^-O(B). The argument works for an arbitrary finite number of rows, since each row has the same coefficient and margin bounds independent of the number of rows.

### 3.4. Rational pole selection and actual rational R³ spheres

Choose a rational unit stock point z0 as the pole. A rational orthogonal transformation sending it to e4 is supplied by the Householder reflection

    H=I-2 uu^T/(u^T u),    u=z0-e4,

if z0!=e4, and H=I otherwise. Direct evaluation uses ||z0||=||e4||=1 and gives H z0=e4. In fixed dimension all entries have O(B) bits. The pole is deleted, and every retained row has a strict negative sign there. For any other rational sphere point z_i the stereographic denominator
1-(H z_i)_4=1-z_i·z0=||z_i-z0||²/2 is a positive rational of O(B) bits and at least 2^-O(B). Thus all projected x_i have rational O(B)-bit coordinates and magnitude <=2^O(B).

The ball construction (1) has rational eta>0 of O(B) bits, because the retained cap's strict pole sign holds. Its center and squared radius are rational O(B)-bit expressions. The actual signed squared-distance powers at finite rational sites are nonzero rationals of O(B) bits, hence their absolute gaps are at least 2^-O(B); centers and nonempty radii are bounded above by 2^O(B). Every nonempty ball has positive radius squared by (1), and can be rounded to a positive rational radius on a sufficiently fine dyadic grid of O(B) bits, preserving all finite squared-distance signs. Empty-cap queries use a fixed far-away positive-radius ball with the same bit bound. Separation of distinct projected rational points has the same lower order. Finally the hitting-number argument of section 1 applies verbatim, with k unchanged and at most one lost hitting point. This completes the quantitative theorem.

## 4. Interpretation for rank-five oriented matroids and the critical band problem

A finite strict rank-five affine incidence realization consists of vectors (1,x_i) representing an acyclic rank-at-most-five oriented matroid, and every prescribed signed row is a strict covector (a tope on the labelled sites). If that same *oriented labelled matroid* has an inscribed realization in R⁴, then its strict sign covectors are retained by definition of realization, giving actual S³ cap traces. One can project after selecting a label as pole as above. No independent reorientation of individual labels is allowed in this argument; such a reorientation changes signs of rows. Similarly an arbitrary homogeneous sign-rank-five factorization without one common positive affine-coordinate normalization is not automatically a suitable affine oriented matroid.

The SDP/duality in section 2 is a test for whether a **given fixed affine realization** can be mapped affinely onto S³. A negative certificate for one affine realization does not rule out an inscribed realization of its oriented matroid or another incidence-compatible realization. Conversely if the SDP succeeds, the real fit is sufficient; the fitted ellipsoid need not have been known in advance, and the quantitative result supplies a short-bit fit for rational short-bit input.

This suggests a concrete sufficient target for the critical digital band of 262, or any alternative critical high-hitting table:

* find a rational O(n)-bit affine R⁴ configuration on the 2^n labels that realizes the needed strict halfspace traces and admits a positive-definite ellipsoid fit (or directly find short-bit inscribed cap points);
* no common exterior pole constraint, common sphere center relation, or precise 3D radius design is needed at that stage;
* project from one stock point after discarding queries containing it. At critical k=ceil((n-1)/4), the digital hitting lower τ_k>=N/8 (254,262) retains τ_k>=N/8-1 with N-1 remaining labelled sites, k unchanged. With O(n) bits this achieves the short-bit critical ordinary-ball hard bank. The standard clone/scale procedure in the 262 conjecture note adapts to this harmless loss.

In particular this target is weaker than the earlier conjecture that *all* critical traces themselves admit an exact 3D ball representation without deleting a point or any query. It remains a genuine open construction here. Rank-five feasibility, quantitative inscribability of selected configurations, and an actual universal critical band construction must not be conflated. The all-level sign-rank-six obstruction of 260 already forbids this target for the whole all-level reverse-bit table.

## 5. Native checks

Native exact controls verify actual rational S³ caps transformed by rational Householder maps and stereographic formula into actual ordinary balls, with strict signs and their squared-distance identities. Separate rational affine configurations have an exact SPD fitting-ellipsoid certificate or a nonzero covariance dual certificate. The fixed-dimensional CAD bit argument and geometric hitting-loss conclusion are analytical rather than finite experiments.
