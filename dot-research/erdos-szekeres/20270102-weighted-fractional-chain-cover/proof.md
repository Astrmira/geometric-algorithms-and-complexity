# One-role weighted realization and exact fractional chain-cover reduction

## Scope and notation

A score stock P consists of actual triples (a,c,d) in the real plane a+c+d=0, with each coordinate injective. It represents the three ordinary strict chain orders: role r has increasing coordinate r and increasing coordinate r+1. The corresponding rectangle is x_r≥u, x_(r+1)≤v. Its unit longest-chain rank L_r(u,v) equals the number of its true critical arcs whose wedges contain the cut, with a wedge x_r≤input, x_(r+1)≥output. Let V be the count of all physically feasible triples of critical arcs, and J the subcount whose coordinate interval box [lower,upper] has a (possibly different) actual stock root at or above lower and at or below upper. Both are integer counts and J≤V. We work with the independently proved canonical pair formulas; no Erdős–Szekeres general closure is asserted. Rotate the roles so that the weighted role is 0.

For true role-1 arc g=(C,D) and role-2 arc h=(E,A), the pair is compatible iff D≤E. Its V rectangle in role 0 is

    a≥max(A,−C−E), c≤min(C,−A−D).                     (1)

For J let S={p∈P:a_p≥A,d_p≥D} and T={p∈P:c_p≤C,d_p≤E}. If either is empty the rectangle is empty. Otherwise its J rectangle is

    a≥max(A,min_{p∈T}a_p), c≤min(C,max_{p∈S}c_p).      (2)

Indeed a role-0 arc f=(u,v) forms a J triple with g,h exactly when u≥A, v≤C, D≤E and both an S witness with c≥v and a T witness with a≤u exist. Thus (2) counts precisely the allowed f by its rank. Presence of a lower and an upper witness ensures the physical coordinate-sum conditions automatically. Formula (1) follows from the simultaneous smallest feasible a and largest feasible c of the pair domain. V and J are sums of longest-chain ranks over all their respective compatible bucket rectangles.

For any nonnegative weights w_p, define V_0(P,w), J_0(P,w) by the same formulas but replace only the role-0 longest chain length at a bucket by its maximum total weight. The two opposite banks and all bucket eligibility are still those of the unweighted original stock. These are continuous positively homogeneous convex functions of w, each a finite sum of maxima of finitely many linear functions.

## 1. Exact integer-weight physical realization

For positive integer w_p replace each root p by w_p distinct roots of the form M p+δ, with the following zero-sum offsets:
* when w_p≥2, δ=(t,t,−2t) for t=0,1/(w_p−1),…,1;
* when w_p=1, the sole offset is (0,1,−1).

Use a common sufficiently large positive M. A finite minimum of all nonzero original coordinate differences and the nonzero scalar comparisons in (1) guarantees that their scaled magnitudes exceed, say, 10. (The argument does not require integral original points.) All intercluster role orders remain unchanged; within each cluster the roots form a role-0 increasing chain, while they form antichains in roles 1 and 2. Each coordinate is injective, and all roots are actual plane points.

In a role-1 rectangle c≥u,d≤v, a cluster is nonempty precisely when its last clone (maximal c and minimal d) is present. No role-1 chain uses two of a cluster's roots. Therefore every expanded role-1 rectangular height is the unweighted rectangular height on the representative stock of last clones. Its critical bank is exactly the original bank with each endpoint moved to the corresponding last clone: all other threshold rows/columns have zero change, and the representative order relations are unchanged. In role 2 the first clone (maximal d and minimal a) provides the analogous representative. In particular the expanded role-1 g has C'=MC+1, D'=MD+δ_D with δ_D∈{−2,−1}; the expanded role-2 h has E'=ME+δ_E with δ_E∈{0,−1}, A'=MA. If D=E, these d coordinates come from the same original root, whose last d≤first d; if D≠E, strict intercluster order is preserved. Thus correspondence of compatible pairs is an exact bijection, including the equality boundary.

For (1), a cluster is included in the expanded rectangle iff its original root belongs to (1), and then **all** its clones are included. Strict original scalar inequalities are preserved by M. At the possible equality a=A, every clone has a offset≥0, while A'=MA. At a=−C−E the threshold has offset −1−δ_E≤0, so all clones satisfy the lower cut. At c=C every clone has offset≤1, and at c=−A−D the threshold has offset −δ_D≥1. Conversely failure of any original weak inequality has a strict gap and excludes all clones. The two max/min inequalities are each equivalent to two simultaneous elementary inequalities, so the preceding argument remains valid at their ties.

For (2) the lower witness candidates S expand to exactly the union of the full clusters of S: a≥A' and d≥D' preserve membership including equality because A' is first a and D' last d. Likewise T expands to all full candidate clusters because C' is last c and E' first d. Empty candidates stay empty. For nonempty candidates, their extrema become

    max_{q∈S'}c_q = M max_{p∈S}c_p + 1,
    min_{q∈T'}a_q = M min_{p∈T}a_p.

The same elementary comparison proves full-cluster equivalence of the refined rectangle at every equality. Therefore these statements are exact for every compatible pair, not only for distinct threshold cuts.

Within either expanded rectangle all eligible clusters are full. Any expanded role-0 chain visits a role-0 chain of original eligible roots, since cross-cluster comparison is unchanged. Conversely the concatenation of all clones of any such original chain is a valid expanded chain. The expanded unit rank is exactly the original maximum weighted rank. Summing over the exact opposite-bank pair bijections proves

    V(P_expanded)=V_0(P,w),   J(P_expanded)=J_0(P,w),   |P_expanded|=Σ_p w_p.   (3)

The construction does not require generic noncollinearity. If one needs an actual no-three-collinear stock for a counterexample, take a sufficiently small generic perturbation inside the zero-sum plane preserving coordinate orders. The critical endpoint labels are then unchanged. Every infeasible physical triple of wedges had a strict failure of one of its finite coordinate or sum inequalities, and remains infeasible under a small enough common perturbation; hence V cannot increase. J is entirely specified by the coordinate comparisons and witness labels and is unchanged. A generic perturbation avoiding the finite determinant-zero sets exists. Thus (3) yields a stage-generic actual stock equality, and any strict V/J count violation can also be made strictly geometrically general-position. We do not claim perturbation necessarily preserves physical V equality.

## 2. Exact universal reduction, including zero weights

For X=V or X=J separately, the following statements are equivalent:

(A) Every actual stage-injective score stock satisfies X(P)≥|P|.
(B) For every such P and all w∈R_+^P, X_0(P,w)≥Σ_p w_p.
(C) Every such P admits a fractional ordinary role-0 chain cover across the appropriate opposite-bank buckets: for each bucket choose a probability distribution over eligible chains (including the empty chain); the sum of individual root inclusion probabilities over buckets is at least one for every root.

(A) implies (B) first for positive integer weights by (3). Positive rational weights follow by a common denominator and homogeneity, and arbitrary nonnegative weights follow by density and the continuity noted above. All-one weights give (B)⇒(A). The same implication from universal strict geometric general-position (A) follows since any stage-injective violating expansion could be perturbed as above into a strict GP violating stock. The assertion may use any one fixed rotation; no simultaneous weighting of the three roles is needed.

For (B)⇔(C), fix P, and for each bucket B form the compact polytope K_B equal to the convex hull of incidence vectors of all chains eligible in B, including the zero vector. Set K=Σ_B K_B (Minkowski sum; an empty family sums to {0}). It is nonempty, compact, convex. A fractional cover is precisely a point k∈K with k≥1 coordinatewise. Its existence immediately gives the weighted inequality for every w≥0 because

    sup_{k∈K} w·k = Σ_B max_{eligible chain C} Σ_{p∈C} w_p = X_0(P,w).

Conversely, if no fractional cover exists, 1 is outside K−R_+^P. This downward set is convex and closed: a convergent sequence k_i−z_i admits a subsequence with k_i convergent by compactness, forcing z_i convergent to a nonnegative vector. Strict separation of a closed convex set from the point 1 supplies a nonzero vector w with

    sup_{x∈K−R_+^P} w·x < w·1.

It has no negative coordinate (otherwise the supremum would be infinite down that coordinate). Hence its supremum is precisely sup_{k∈K} w·k, contradicting (B). This proves (C). No integrality assertion, perfectness hypothesis, or arbitrary coloring extension is required. If K is downwards closed inside the positive orthant (subchains remain allowed), a successful cover can also be thinned to give each root inclusion expectation exactly one.

Thus the universal unweighted physical counting conjecture is exactly the fractional chain-cover conjecture on the true canonical buckets, and the stronger double-witness counting conjecture is exactly the corresponding refined-bucket fractional chain-cover conjecture. A proof of an integral chain assignment would suffice, but its failure would not refute the fractional or counting statement. The equivalence does not solve either count.

## 3. Independent finite controls

The accompanying deterministic native JavaScript entry builds actual integer score stocks and positive integer weights, implements the explicit expansion, independently generates critical arcs by exact mixed differences of the rectangular longest-chain table (all unit mixed differences must be 0 or 1), checks endpoint correspondence and each compatible rectangle's full-cluster inclusion or witness candidate equivalence, computes every max-weight original/expanded unit bucket rank, and independently compares the expanded V,J from all actual critical arc triples. The entry has no external dependencies and uses exact integer arithmetic within JS safe integer range. Run with Node as 'node native.js' or evaluate in hosted JS. The frozen result is native.json. These are controls of the exact algebraic realization, never evidence of the universal inequality itself.

Canonical V dependency: canonical_pair_triple_full_deletion_flux_final, manifest SHA-256 43c2624767c29efa91fbb4963ee90cc145c60f156aa66adc767b2c637d597dbc. The refined J formula is independently derived in the opening paragraph; it also agrees with C67's two-sided witness model.
