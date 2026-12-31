# The complete ordinary-ball trace catalogue needs only physical affine Radon circuits

## 1. Exact criterion in every dimension, including all degeneracies

Let P be a finite distinct stock in R^d. The affine span may have smaller dimension e<=d. A physical affine circuit is an inclusion-minimal affinely dependent subset J of P. Its dependence is unique up to a nonzero scalar, has all coefficients nonzero, and can be written

sum_{i in A} lambda_i p_i = sum_{j in B} mu_j p_j,
sum_A lambda_i = sum_B mu_j = 1,

with disjoint nonempty A,B and strictly positive coefficients in each part. Its squared-height imbalance is

Delta(A,B) = sum_A lambda_i ||p_i||² - sum_B mu_j ||p_j||².

Take the directed blocker (A,B) whenever Delta(A,B)>=0, and its reversed direction whenever Delta(A,B)<=0. If Delta=0 both directions are included, not neither. These are actual physical affine circuits; no independent abstract signed rank-five configuration or choice of wall orientation is assumed.

**Theorem.** For ANY target T⊆P, the strict ordinary ball trace T is feasible if and only if no directed blocker (A,B) has A⊆T and B∩T=empty. In particular a restriction after ANY outside-only deletion D⊆P\T admits T if and only if D meets every B of an original directed blocker with A⊆T and B∩T=empty. Both empty and complete targets are always ordinary traces and have no such blocker. The complete catalogue remains valid in the original ambient space when e<d (restricting any ambient ball to the affine span gives a ball there if nonempty, and any ball in that affine span extends to an ambient ordinary ball).

When all e+1 physical rows are independent and all e+2 homogeneous paraboloid rows are independent, the catalogue uses exactly binom(|P|,e+2) support circuits, each with exactly one orientation. There is no need to enumerate pole-free circuits of the lifted paraboloid-plus-pole row arrangement, nor to separately test signed assignments on each such pole-free circuit. Degenerate stocks use all minimal affine circuits of support at most e+2; a zero height gap is a valid strict obstruction.

### Necessity of the directed blocker exclusion

A normalized ordinary score is f(p)=L(p)-||p||² for an affine function L, with selected labels positive and excluded negative. Evaluating a directed blocker on this score gives

sum_A lambda_i f(p_i) - sum_B mu_j f(p_j) = -Delta(A,B)<=0.

When A⊆T and B∩T=empty this left side is strictly positive. Contradiction. Boundaries do not dissolve this obstruction: even Delta=0 is incompatible with all strict score signs. Finite ordinary open traces may always be strictified by a small radius shrink (retain all selected finite strict gaps); all arguments describe strict traces.

### Sufficiency via the fixed-quadratic-coefficient affine alternative

Fix a target T and set s_i=+1 on T and -1 outside. Existence of a normalized score with the prescribed strict signs is exactly the affine linear system in d+1 unknown coefficients a,b:

s_i (a dot p_i+b) > s_i ||p_i||²   for every label i.

If this is infeasible, the strict affine alternative supplies nonnegative eta_i, not all zero, such that

sum_i eta_i s_i (p_i,1)=0,
sum_i eta_i s_i ||p_i||²>=0.

This alternative follows by separating the affine space of signed score values from the open positive orthant. The separating vector can be chosen nonnegative, its pairing with every free affine variation is zero, and its constant pairing must be nonpositive. Conversely such coefficients obstruct strict feasibility directly by summing inequalities. No variable quadratic coefficient or unverified normalization of a pole-free witness is used.

Normalize sum_i eta_i=1. In the compact polytope of nonnegative coefficients with the given unit sum and zero signed affine-row sum, maximize the signed squared-height expression; it has a vertex maximizer of nonnegative value. On that vertex's positive support J, the signed affine rows have exactly one linear dependence: they have the positive dependence eta_J, and if their dependence space had dimension at least two, there would be a nonzero vector in that space with coordinate sum zero. A small positive or negative multiple could be added to eta_J, keeping all support coefficients positive and satisfying all equalities, contradicting vertex extremality. Thus the dependence is unique, has all support coefficients nonzero, and has minimal support as an affine dependence (any proper supported relation would contradict uniqueness). Its support size is <=e+2 by rank of affine rows. The constant component of its equation yields equal positive sums on its selected and excluded sides, so each side is nonempty and can be normalized to one. The height inequality gives precisely a directed physical affine blocker conformal to T.

If the strict system is feasible and T nonempty, positive score of one selected physical point guarantees the normalized radius squared ||a/2||²+b>0, and its actual ball has exactly these strict signs. If T empty it is instead immediate to choose a positive-radius ball away from all labels. Whole P also trivially fits one sufficiently large ball.

In affine general position every minimal affine circuit has size e+2 (unless the stock is too small to have any), and for a given support its unique affine coefficients determine the signed partition. Full paraboloid general position excludes Delta=0 for that support, giving a unique directed orientation. Nothing in the proof needs either genericity assumption for the complete criterion itself.

## 2. All outside deletion guards, for arbitrary target cardinality

For a fixed T form the family

B_T = { B : (A,B) is a directed physical affine blocker, A⊆T, B∩T=empty }.

Discard repetitions and inclusion-superfluous members. The resulting antichain is EXACTLY the family of all inclusion-minimal outside sub-stocks already making T absent: circuit minimality and signed balance are intrinsic to their supports and do not change when other labels are removed. If retaining some outside set F still makes T absent, applying Section 1 on T union F produces one member of B_T contained in F. Conversely retaining such a member certifies absence. Thus every deleting set D realizes T iff it hits the entire antichain, and the map from actual outside deletions to true ordinary traces is determined without any proper-subset hypothesis.

Every directed blocker for squared Euclidean height has at least two labels on its high side A: if A were a singleton p, then p is the positive convex mean of the distinct points in B, and strict convexity of squared norm gives ||p||² strictly below their mean squared norm (also no distinct singleton can have equal convex means). Since support is at most e+2, each B has at most e<=d labels. This recovers the universal outside-guard and single-deletion repair capacity without induction. A single repair label is exactly a member of the intersection of the guard antichain (when T is absent), since deleting it must hit every core simultaneously. The antichain also fully describes arbitrary joint deletions, not only single repairs.

In physical affine and lifted GP in dimension 3, ANY missing triple T has guards of only two possible kinds, before removing redundant supersets:
- a complementary two-point F whose segment crosses the relative interior of the entire target triangle and whose interpolated squared height is strictly smaller at that intersection;
- a complementary three-point F whose triangle crosses the relative interior of some pair inside T, with the pair having strictly greater interpolated squared height. Every such F lies wholly outside T, not partly outside.

This is exact even when one or more of the three pairs of T are absent; in that case it is not in general enough to inspect only the two-point piercing graph. If every proper subset of T was true, no conformal blocker can have A a proper subset of T, because the same certificate would obstruct that proper subset on P. In general dimension e=d this specializes to the preceding complete-piercing-guard theorem: every guard has A=T and |B|=d-k+2, for k=|T|, k<=d+1. At k=d the exact geometric bipartite matching law applies. A target all of whose proper subsets are true has no larger hidden guard type.

The signed affine-alternative part actually holds for any fixed assigned real height values instead of ||p||². For a shared SPD quadratic metric Q their imbalances are linear in Q; to admit a fixed target all its conformal affine circuits must have *strictly negative* high-side gap in the selected orientation. This is the same fixed-metric score geometry underlying the earlier metric Helly bridge. The universal bound that high side must contain two labels uses strict convexity and is not claimed for arbitrary values.

## 3. Independent exact controls, including non-GP and lower-dimensional cases

Run python verify.py with Python standard library and input banks.json. There are five actual GP physical stocks (three 16-point, near15, and the new independently certified critical15), and six intentionally degenerate literal stocks: six collinear, planar nine-point grid, cospherical cube, two intersecting planes, three parallel lines, and six equal-radius axis points plus three other sites. For the axis-aligned line and plane controls simply delete identically fixed coordinate columns, preserving the exact physical distances. All others use full R3.

The first exact method enumerates all physical affine minimal row dependencies by integer cofactors, requiring full support and testing their entire coordinate identity. It determines each directed height imbalance with integer arithmetic. The second, independent method enumerates all homogeneous paraboloid-plus-pole minimal circuits by cofactors, using that arrangement's ordinary Gordan sign rule with negative pole. The third independently enumerates every compatible weak score ray (active d+1 independent score rows), ORs every nonzero signed constraint into each compatible mask, and compares strict feasibility with the two circuit catalogues for every target size, including empty and whole stock. This raw score-ray construction works for degeneracies as well: the ambient score rows span the full effective space, so the compatible cone of a strict sign assignment is pointed and generated by extreme rays at independent active intersections; a strict feasible score exists iff every constraint is made strict by at least one weak compatible ray (sum these rays).

In addition to checking every complete-stock target mask, this checker verifies both directions of containment between the two certificate lists: for EACH directed homogeneous signed circuit with signed selected support A and outside support B (the fixed pole removed if present), find in the actual physical catalogue a directed blocker (A',B') with A'⊆A and B'⊆B. Conversely for each directed physical blocker find a homogeneous conformal circuit with both sides contained. This proves equivalence on every possible (retained target T, outside deletion D) combination, not just full-stock trace masks: subset containment of each sign side preserves the certificate under any signed assignment and any deletion of unrelated labels. These finite containments are explicitly checked and stored. Minimal guard antichains are independently reconstructed from both lists for all target sizes in smaller stocks and sizes through four on the larger ones. Additional literal outside deletion cases are checked using the monotone closure of the independent true full-score catalogue, since a restriction trace extends to a full trace by avoiding the finitely many deleted equality labels.

The eleven controls have 19,539 physical affine minimal circuits, with 53 zero-height cases (hence 19,592 directed blockers), versus 54,082 all homogeneous minimal circuits and 88,678 directed ordinary homogeneous blockers. The 108,270 checked certificate containments prove equality for all 158,475,123 joint target/deletion pairs (3^n per stock). Independent raw actual score enumeration tests every one of 268,608 full target masks, 196,563 physical score comparisons on 12,253 rays. The physical and homogeneous conformal-assignment counts are respectively 33,034,592 and 92,539,064. Both methods' exact minimal outside antichains agree in 14,595 target cases, and the independent raw-score closure agrees on a further 723,108 literally enumerated joint deletion masks. The generated complete replay and all input/source bytes are SHA-pinned.

These are certificates for an exact ordinary trace criterion, not a new H(16,3) counterexample or upper bound. In particular no abstract Radon orientations are represented as physically realizable. The free H16 remains open.
