# All positive degree-threshold cut loci are compact max-plus tropical convex sets

## 1. Exact geometric statement for arbitrary nonnegative role weights

Let S be an actual finite planar stock with three stage scores s_0,s_1,s_2 summing to zero at each root. The role-r ordinary chain order is increasing in the two cyclic stages r,r+1. For a real cut t in the score plane Π, L_r(t)=L_r(t_r,t_(r+1)) is the maximum weight of an actual role-r chain whose roots have s_r>=t_r and s_(r+1)<=t_(r+1). Empty chains of weight zero are allowed; weights are arbitrary nonnegative real numbers, fixed independently in the three roles.

For every threshold u=(u_0,u_1,u_2) with all u_r>0, define the actual positive degree-threshold locus

    Ω_u = {t∈Π: L_r(t)>=u_r for all r=0,1,2}.

Under the invertible cyclic tropical projective coordinate chart

    t_r = X_(r+1)−X_r (cyclic),     X=(0,t_0,t_0+t_1),

the set Ω_u is max-plus tropically convex. If nonempty it is compact and contractible. This statement concerns ALL actual threshold loci, not just the union of cuts supporting a positive degree.

## 2. Center-coordinate winner law proves tropical convexity

For one actual nonempty chain, let a be its smallest input stage score and b its largest output stage score. Every root of the chain is eligible exactly when the cut satisfies t_r<=a and t_(r+1)>=b. In projective coordinates, these are the two actual inequalities

    X_(r+1) <= X_r + a,
    X_(r+1) <= X_(r+2) − b.

Thus the cut set for this chain is a closed wedge, with the same center coordinate r+1 for every chain in this role. The entire superlevel {L_r>=u_r} is the finite union of these closed wedges over all chains of sufficient weight.

Take any two normalized projective vectors X,Y, and any real scalars λ,μ. Form Z coordinatewise as max(X+λ,Y+μ), then subtract Z_0 from every coordinate to normalize. If the center coordinate Z_(r+1) comes from X+λ, all other coordinates before normalization are at least their corresponding X+λ coordinates. Therefore EVERY eligible chain of role r at X remains eligible at Z, using the displayed inequalities and their invariance under common shifts. The analogous statement holds if Y+μ wins the center coordinate; when the two tie, both statements hold. In particular

    L_r(Z)>=L_r(X) if X+λ wins center r+1,
    L_r(Z)>=L_r(Y) if Y+μ wins center r+1.

This is stronger than mere preservation of the minimum of the two capacities. It proves each role superlevel set is closed under tropical max-plus combinations, even though it is a union rather than a single wedge. Their intersection Ω_u is tropically convex.

At a positive threshold each role needs at least one eligible root of positive weight. Thus t_r<=max_S s_r by role r, and t_r>=min_S s_r by role r−1. Every Ω_u is bounded in the ordinary score plane. It is closed as a finite intersection of finite unions of closed polyhedral wedges, and hence compact.

For a completely explicit contraction of nonempty Ω_u, fix B∈Ω_u in normalized projective coordinates. Compactness gives M>max_(X∈Ω_u,i)|X_i−B_i|. At homotopy parameter h∈[0,1], take the coordinatewise maximum of X+(1−2h)M and B, then normalize its coordinate zero to zero. This stays in Ω_u by tropical convexity and is continuous. At h=0 it equals X after normalization; at h=1 it equals B; if X=B it stays equal to B for all h. Hence a strong deformation retraction to a point.

This also identifies the all-positive-support locus (when all roots have strictly positive weights in every role) with the usual max-plus tropical convex hull of the actual projective root points. Indeed eligibility of root x for role r at cut T is exactly that coordinate r+1 maximizes X(x)_j−T_j. If there is such a witness for each coordinate, shift each selected root to lie coordinatewise below T with equality at that coordinate; their tropical maximum is T. Conversely any tropical max representation has a winning root in every coordinate, giving the witnesses. This hull identification is an elementary special case; the theorem for all weighted chain degree thresholds is stronger.

## 3. Euler integration gives an exact topological volume identity

Each nonempty Ω_u is a compact finite polyhedral set up to the affine chart, and by Section 2 its Euler characteristic χ is one. Empty loci have χ=0.

In the unit case the positive integer degree body consists exactly of those integer tuples k>0 with Ω_k nonempty. Therefore

    Vol(D_Π) = Σ_(positive integer k) χ(Ω_k)
             = ∫_Π L_0(t)L_1(t)L_2(t) dχ_c(t).

Here χ_c is compactly supported Euler characteristic on the finite polyhedral cell decomposition of the stage lines; it assigns (−1)^dimension to each open cell and is additive on finite unions. The product of capacities is zero outside a compact stage-bounded domain, so all sums can be made in a bounded finite decomposition. Equality follows by expanding each integer L_r into its sum of unit-threshold indicators and using finite additivity.

Alternatively expand each L_r using its exact nonnegative critical arc mixed-difference table. Each positive arc contributes its mass times the indicator of its CLOSED actual cut wedge (with both inequalities inclusive). A product of three such indicators is the indicator of the plane intersection of their closed compatibility box. If nonempty, it is compact convex (a point or segment is allowed), hence χ_c=χ=1, regardless of boundary equalities. If empty, Euler characteristic zero. Thus the Euler integral equals the sum of products of arc masses over all actual compatible triples.

These two evaluations recover the earlier exact critical-rainbow identity, now through actual topology of all threshold loci. For arbitrary real nonnegative weights, the same evaluation holds: each L_r has only finitely many possible values, so integrating threshold indicators with respect to ordinary u-volume is a finite sum over intervals of successive attainable values. Every nonempty positive Ω_u has χ=1, yielding exactly the volume of the real degree body and the same weighted critical-triple sum. No exchange of infinite Euler sums is needed. This is an independent structural theorem and not itself a proof of the lower bound by root count.

## 4. In a hypothetical smallest unit counterexample ALL feasible positive degrees have generic disjoint-chain witnesses

In the preceding smallest-unit-counterexample strict-box theorem, every compatible original triple must have all stage intervals of positive width and neither sum bound zero. Consider ANY actual cut t with L_r(t)>0 for all r. For each role take the entire nonempty family of original positive critical arcs active at t. All combinations consisting of one arc from each family are compatible, because t witnesses all their constraints.

Form their single common compatibility box by taking, in each stage r, the maximum lower bound over the active output arcs of role r−1 and the minimum upper bound over active input arcs of role r. The box is nonempty at t. If in some stage the two extreme bounds coincide, choose the two respective extreme arcs and any active third role arc: this would be a boundary-compatible original triple, forbidden. Likewise if the sum of maximal lower bounds is zero, choose one active output-extreme arc in each role, producing a compatible triple with sum lower zero. If sum of minimal upper bounds is zero, use all three input-extreme choices. Thus the common box has every coordinate width positive and strictly negative/positive lower/upper sums.

Its plane intersection contains a relative interior point (use the unique strict intermediate convex combination of its lower and upper corners with sum zero). Within that interior, avoid the finitely many actual lines t_r=s_r(x). This gives a cut t' at which ALL originally active critical arcs remain active, and therefore L_r(t')>=L_r(t) for every role. In particular every nonempty positive degree-threshold locus of the hypothetical smallest unit counterexample has nonempty plane interior and contains a cut with every root's stage differences nonzero.

At such a generic cut, for each actual root x its three differences s_r(x)−t'_r are nonzero and have sum zero. Their cyclic sequence has a unique transition from positive to negative (one sign occurs once, the other twice). Hence x is eligible in exactly ONE of the three role wedges. Any three witness chains drawn at that same cut are therefore pairwise vertex-disjoint. For unit weights this gives the necessary condition k_0+k_1+k_2<=n for every positive integer feasible degree tuple k. This is a capacity upper bound, not an immediate lower bound on volume.

The stronger generic-witness conclusion actually holds for ANY stock with all compatible original critical triples strict, independent of assumed counterexample minimality. The frozen 13-root strict negative bank already has volume 26 and satisfies it. Generic perturbation does not transfer automatically to a substock after deletion (its critical support may change), so no such transfer is assumed.

## 5. Additional two-sided stage-gap necessary bounds

For a compatible slot t, write its actual full cut region as B_t=Π∩∏[lo_r,hi_r]. Its true coordinate projection in stage r has endpoints

    A_r(t)=max(lo_r,−hi_(r+1)−hi_(r+2)),
    B_r(t)=min(hi_r,−lo_(r+1)−lo_(r+2)).

These are exact by solving the two other interval constraints and the sum equation. The preceding distinct-gap theorem actually supplies two different perfect transversals on the n−1 slots of a smallest unit counterexample: the role-r IN tree assigns each slot a distinct consecutive actual-score gap wholly inside [A_r,hi_r], because its edge endpoints have input>=A_r and <=in_r. The role-(r−1) OUT tree independently assigns all gaps within [lo_r,B_r]. Thus if h is strictly inside the k-th sorted stage gap (k from 1 to n−1), every slot with A_r>h can only receive one of the n−1−k gaps strictly above h in the former matching; every slot with B_r<h can only receive one of the k−1 gaps strictly below h in the latter. Their sum is <=n−2. Therefore at least one ACTUAL slot projection [A_r,B_r] covers h. Summing endpoints of the two matchings also gives

    Σ_t (B_r(t)−A_r(t)) >= max_S s_r − min_S s_r.

These are necessary marginal bounds pertaining to actual plane-cut projections (rather than just raw box intervals). They do not synchronize the stage gap choices into common cuts, nor even assert a single perfect gap matching wholly inside the tightened [A_r,B_r] intervals. The coverage consequence also follows from the compact tropical hull statement for the all-positive-support locus; the separate matching constraints contain more information than coverage alone.

## 6. Exact independent controls

The checker constructs the arrangement of all three actual stage score line families and computes each feasible relative-open planar cell. If o of the three stage coordinates lie in open intervals (others singleton), the feasible cell has dimension o−1 for o>=1, and dimension zero if all are singleton; open endpoints are excluded exactly in the zero-sum feasibility test. For each positive cell it sums (−1)^dimension for every integer degree tuple supported at that cell. All observed threshold Euler characteristics are exactly one. It independently compares the full Euler product sum and critical weighted triple mass and checks the max-plus center winner law at actual and arbitrary integer cuts. On all-strict stocks it checks every positive degree cell already occurs in a full-dimensional arrangement cell, an independent exact test of generic witnesses.

1,400 stocks (700 unit and 700 positive integer-weighted), 7,052 roots, 182,326 positive arrangement cells, 74,590 threshold Euler computations, 336,000 center-coordinate winner comparisons, all passing. Two all-strict sampled banks contribute 20 exact generic degree checks, and the separate explicit 13-root all-strict bank contributes all 26, with 1,225 positive arrangement cell controls. These controls do not establish the conjectural root count.
