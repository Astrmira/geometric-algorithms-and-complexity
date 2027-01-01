# A geometric Pascal-partition conjecture for the d=1 two-direction sector

**Conjecture, not a closure.** This is a new possible induction mechanism, motivated by large exact geometric controls, not a proof of the sector bound or the original Erdős–Szekeres conjecture. The extra-cap version targets precisely the D2 leading-width-two sector equivalent.

Consider finite GP point stocks with distinct X,Y coordinates. In each projection, a cup/cap is a strict chain counted in edges. The X view orders by X and uses Y as height; the second view orders by Y and uses X as height (equivalently reflect/reverse appropriately). A B edge is positive slope in the X view; C is negative slope. The d=1 condition forbids a two-edge negative-only X-cup. Let ordinary X-cup maximum be ≤a, Y-cup maximum ≤b, and largest convex subset have ≤a+b vertices. Equivalently the second-view cup maximum is the largest sum of outgoing B-cap and C-cup lengths at a common pivot. In the extra-cap subclass additionally the whole ordinary X-cap maximum is ≤b+1.

For a<2 or b<2 the desired cardinality bound F(a,b)=binom(a+b,a) is immediate: if a=0 or b=0 then at most one label, while if a=1 or b=1 the entire stock is respectively an X-cap or Y-cap, hence convex, so size≤a+b=F(a,b).

## 1. Proposed induction and strong straight-line formulation

For a,b≥2:

**Pascal-partition conjecture P.** Every such d=1 stock admits a disjoint partition P=A∪B where A itself satisfies the sector hypotheses with parameters (a,b−1) and B with (a−1,b). Thus both new convex limits are a+b−1. In the extra-cap model require moreover A whole X-cap≤b and B whole X-cap≤b+1.

**Geometric strengthening PL.** The partition can be chosen with A and B strictly separated by a straight line, A on its negative side and B on its positive side.

The terminology A here is a subset name, not the incoming rank potential of the weighted dual. If P were true in the extra-cap model for all parameters, applying the same model recursively and the base cases above would give
    n ≤ binom(a+b−1,a)+binom(a+b−1,a−1) = F(a,b),
thus closing the D2 leading-boundary equivalent. The general d=1 version would close general sector zero surplus. PL is stronger and yields a simple finite exact separator search on any fixed stock. Neither conjecture is the already-proved cardinality target restated: it requires a concrete partition into two strictly smaller parameter classes, and PL requires a genuine geometric separation. A cardinality result alone gives no such partition.

A successful proof must exploit geometry of multiple interacting maximum chains; global rank maxima alone do not give this split. No claim is made for d>1, where even P without the extra-cap requirement is false (Section 4).

## 2. Exact angular barrier formulation of PL

This reformulation is a theorem.

Put K=a+b. Define a finite family F of forbidden configurations for subset A:
* every Y-cup with exactly b edges;
* every convex K-subset;
* in the extra-cap model, every whole X-cap with exactly b+1 edges.

Define family G of forbidden configurations for B:
* every X-cup with exactly a edges;
* every convex K-subset.

All other restrictions on subproblems are inherited. An oriented separating line can be written nu·p=t with A on the strict smaller side. It is valid if and only if no F is entirely in A and no G entirely in B. Since it avoids all stock points, this is equivalent to
    max_(G in family G) min_(q in G) nu·q < t
        < min_(F in family F) max_(p in F) nu·p,
interpreting a maximum over an empty family as minus infinity and a minimum over an empty family as plus infinity. Thus PL is exactly the assertion that some unit normal nu satisfies the strict inequality between these two envelopes.

For each F,G, define the closed angular bad set
    B(F,G) = {nu∈S¹ : nu·(q−p)≥0 for all p∈F,q∈G}.
It is empty, a single direction, or a closed arc of length strictly less than pi. Indeed it is an intersection of hemispheres; since F and G each contain at least three noncollinear vertices, their differences span R², and a nonempty such cone cannot contain both v and −v. Every arc endpoint is a direction perpendicular to some difference between actual stock points. A direction fails exactly when it lies in at least one bad set. Consequently PL fails precisely when this finite family of short bad arcs covers the entire circle. In particular a no-line proof requires a cyclic angular cover by at least three distinct F,G witnesses; a single pairwise separation of a max cup and max cap cannot disprove it. If the convex hulls of each F,G intersect in their interiors then all bad arcs are empty (a sufficient, but not assumed universal, condition). This gives a concrete geometric obstruction to seek and a possible topological/uncrossing route rather than arbitrary vertex-coloring search.

An exact finite line-partition test follows: sort all critical oriented normal rays, perpendicular to a pair of stock points, around the circle. In each open interval between consecutive distinct rays, choose any interior normal and inspect all initial segments of the projection order as A. A strict line split at a critical direction can be perturbed to an open interval without losing its gap. A GP stock of at least three points has every adjacent critical-ray gap <pi, so the sum of the two endpoint integer normal vectors (for integer coordinates) is a valid exact interior representative. Midpoint thresholds between consecutive projections give explicit strict separators. Runtime is finite polynomial in stock size given rank/convex-chain checks; this is a separator feasibility test, not a general proof of its existence.

## 3. Natural pivot-transversal candidates

For any real slope threshold theta, define L_p(theta) as the maximum incoming X-cup length all of whose slopes are below theta, and R_p(theta) maximum outgoing X-cup length all of whose slopes are above theta. Choose theta not equal to any actual edge slope. Concatenating witnesses gives L_p+R_p≤a. On every full a-edge X-cup, its unique pivot straddling theta has L_p+R_p=a. Thus the set
    A(theta)={p:L_p(theta)+R_p(theta)=a}
hits all maximal X-cups. This is a rigorous pointwise transversal property, but it does **not** guarantee the remaining convex bound for B or the Y-cup/cap restrictions for A.

Empirically the pivot candidates often work, and on an exploratory 14,763-stock random bank at least one threshold achieved all of A's reduced constraints. Requiring B's reduced convex limit without allowing additional moves failed for 162 stocks. Thus the plain pivot rule is not a theorem of PL or P. The certified frozen line tests below use neither this pivot assumption nor guessed assignments.

## 4. Exact boundaries and counterexamples to easier alternatives

(a) Dropping d=1 breaks the unrestricted partition conjecture, not merely straight-line separation. The six actual points X=0,...,5 with Y=(35292,26590,17570,86989,64319,43288) have X-cup maximum 2, Y-cup maximum 2, full X-cap maximum 2, largest convex size 4, but contain a two-edge negative X-cup. No one of the 64 possible A subsets gives both reduced sector parameters even without the extra-cap restriction. This is an explicit separation of the d=1 direction from an invalid general assertion.

(b) A direct arbitrary-reordering repair is false. Actual d=1 extra-cap stock X=0,...,5, Y=(7810,16461,24892,67952,20382,58350) has ranks (Xcup,Ycup,Xcap,chi)=(2,2,3,4). For all 720 orderings, color each ordered triple by its actual oriented area sign and use the standard monochromatic consecutive-triple chain DP. No order has both positive and negative chain maximum ≤2 edges. This is stronger than failure of rotations or linear extensions of B-order; it excludes even completely nongeometric total orders with the actual oriented triple signs preserved. It does not refute PL, which may hold even when no single order permits the ordinary one-view rank budget.

(c) The simpler BPG two-B-only-group reduction is false even with freely chosen flips of every connected inversion component. Actual d=1 extra-cap stock X=0,...,5, Y=(25606,35178,36608,36022,94409,83572) has two inversion edges (2,3),(4,5) and isolates 0,1, and ranks (2,2,3,4). Across all 16 proper two-colorings of this C graph, there is no split such that A has X-cap≤1 and B X-cup≤1. The full Pascal split permits C edges within either color and should not be confused with this failed proof strategy or the independently proved no-double-tight skew sufficient condition of the B worker.

## 5. Exact controls, and what remains

The native verifier uses integer orientation tests, actual X-endpoint cup/cap dynamic programming, exact Y-order sign reversal, and actual common-endpoint convex maximum. Coordinates lie in [0,100000) so all intermediate integer products and sums in the verifier's Number representation are below 2^53. It uses literal exact angular order for critical normals (half-plane indicator and cross product), integer interior normal sums and doubled threshold values. It then independently verifies each produced line and reduced subproblem. The frozen seeded random bank includes only actual GP distinct X,Y d=1 stocks; parameters are fitted from the true ranks, and for extra cap include that actual maximum. It separately verifies general d=1 stocks not already within that extra-cap budget. Banks include nontrivial size above K and equality-sized stocks. Exact all-order and proper-coloring controls establish the stated restricted-method negative results. Prior broader float exploratory recursive rotations are not part of the native certificate and are not used as proof.

The primary new claim is a natural, falsifiable geometric recursion, not a verified general theorem. To prove it, one must exclude cyclic angular bad covers under the joint actual d=1 ranks and convex constraints, or show another globally valid separator. To falsify PL, it would suffice to exhibit one physical qualifying stock and exact complete circular normal-interval cover; P could still remain true. To falsify P requires a physical stock with no partition whatsoever, not simply no line or no prescribed rank-based partition. Evidence on finite stocks, even exact equality-sized stocks, is not decisive for either.

Related established results: ordinary cups-caps Pascal counting and extremal constructions; the previously proved d1 sector rank-ideal and D2 leading-boundary equivalence packets; B worker's skew set-pair BPG sufficient theorem. The present two-projection hereditary partition and strict geometric separation requirements are distinct proposed mechanisms. No external general theorem is claimed without literature verification.
