# Target-free coordinate-width backdoors: paired LP witness hitting, binary fibers and iterative forced-bit closure

2026-12-28, Graph/C3/NAV. Pure rational affine/Boolean geometry. New measured acquisition complement to supplied measurement-cell LP endpoint exclusion. Mechanically seek small actual coordinate observation sets with exact LP forcing properties; no supplied hidden backdoor or target. Three precise properties, increasingly weaker, with distinct witness conditions. No generic small backdoor, sparse witness, or solver claim.

## 1. Strong equal-real-fiber width condition

Let actual rational affine system Ax=b and Q={x:Ax=b,0<=x<=1} on n physical-coordinate IDs. Assume Q nonempty (otherwise no Boolean target in full scope). Any extra constraints retained only when verified target-safe or common existence-equivalent recourse. For an actual coordinate observation set C, define its strong width property:

  there do not exist x,y in Q with x_C=y_C and any coordinate v satisfying x_v-y_v=1.

Equivalently every REAL fiber of the measurement x_C has every coordinate range of width STRICTLY less than1; more precisely the maximum over pairs for a fixed coordinate is less than1. Compactness of Q makes these equivalent (if widths approach1, a maximizing pair exists). This property can be verified by n ordinary rational LPs on two independent copies x,y of the real box with equations x_C=y_C: maximize x_v-y_v. Swapping x,y covers absolute difference, and bounds ensure maximum<=1. If all maxima<1, property holds. A given true target need not be known.

If C has the property, enumerate its 2^{|C|} actual Boolean pin assignments. For each nonempty pinned real fiber, exact coordinate LP intervals have width<1, so each misses at least one of bits 0,1. If both endpoints excluded for any coordinate, reject that fiber as no binary point. Otherwise force the unique possible bit per coordinate, then verify all original actual equations. This is a complete exact Boolean solver for the original verified chart: any true target induces one pin profile and all forced bits in that fiber must equal its actual bits. No unknown error support or supplied reference. Native use also verifies all original physical rows count1, Boolean values and legal W=n/3, with any agreed recourse reversed.

## 2. Complete witness-hitting acquisition for strong property

Suppose some UNKNOWN set of at most k actual coordinates has the strong property. Start C empty and test it as above. If it fails, select a paired LP attaining width1, giving genuine rational x,y in Q with x_C=y_C and x_v-y_v=1. Let

  J = {i : x_i≠y_i}.

J nonempty and disjoint from C. Every extension C' of C satisfying the strong property MUST contain at least one ID in J. Otherwise the same x,y agree on C', so still violate that property's width at v. This is an exact witness on the actual affine box, not a numerical tangent heuristic.

Branch over all actual i in J, adding i to C, depth cap k. At each node exactly test the property, terminate upon a passing set; if cap reached without property reject that branch. Induction along any hidden comparator containing current C: witness must be hit by a member of comparator, and that branch retains containment. Thus if an unknown backdoor of size<=k exists, complete search finds one. Exhaustive failure means no such coordinate set in the declared class/budget, NOT necessarily no Boolean target. A found set then gives exact solver by section1.

Time n^{O(k)} poly(input) for acquisition, times (or plus) 2^k polynomial bit-pin solves. More sharply if every returned witness along the search has support size<=b, branch factor b gives b^k poly acquisition. This is an actual measured witness-size condition, not guarantee of sparse witnesses. On highgirth, nonzero real kernel differences may necessarily have large physical support; no generic small b. For strong real fibers, can deduplicate nonzero actual normal projective lines: two coordinate normals proportional give equality x_i=y_i iff x_j=y_j for ANY affine pair, so measuring either imposes exactly the same real fiber equality and preserves the property. Replace comparator members within such line classes without changing size or property; branch one representative of each distinct line in J. The resulting measured b can count these classes instead of physical multiplicity. Constant coordinates have zero difference, never add a branch. This equivalence exploits real SAME-value constraints, not independent bit labels.

## 3. Weaker binary-fiber width and its correct unsafe witness set

Define the BINARY-fiber width property: for EVERY binary pin assignment on C whose pinned box is nonempty, every actual coordinate interval in that fiber has width<1. Empty fibers satisfy condition vacuously. Only these fibers are relevant to true Boolean targets, so this is weaker than section1. It is exactly verifiable by 2^{|C|} pin profiles and actual per-coordinate LP bounds. Passing gives the same complete Boolean solver by endpoint exclusion.

On failure find a feasible binary-pinned fiber and actual endpoints x,y therein with some coordinate width1 (one 0, other1). For possible comparator extensions C', the correct hitting set is

  J = {i outside C : it is NOT the case that x_i=y_i and this common value is binary}.

This includes DIFFERING values and EQUAL but FRACTIONAL values. If C' avoids J, assign all its additionally measured IDs the common binary values of x,y there. That is a genuine binary pin profile extending the old profile. Both actual witnesses remain feasible and exhibit width1, so C' fails the binary property. Thus any successful extension hits J; branch exactly as before, with 2^k factor for testing all current binary profiles. Acquisition time 2^k n^{O(k)} poly, or 2^k b^k poly for measured max |J|<=b. No generic small J. Do not deduplicate proportional readouts in this binary criterion unless their full affine maps preserve Boolean status (e.g. actual equality or complement aliases), since equal fractional vs integral values can differ under arbitrary scalings/offsets.

The distinction is essential: for pure affine control x+y=2a in unit box, witnesses (a=1/2,x=0,y=1) and (a=1/2,x=1,y=0) agree on a but fractional. Measuring only a is a good BINARY-fiber backdoor: a0 pins x=y0, a1 pins x=y1. It avoids the ordinary difference support {x,y}, so that support would be UNSOUND as a hitting witness for binary fibers. Correct J includes a. The same set {a} is NOT a strong real-fiber backdoor, since the fractional a=.5 fiber has width1. More generally x_i+y_i=2a for many pairs has all global coordinate ranges[0,1] and growing real dimension, binary backdoor one actual bit. This is abstract affine Boolean data, not a native ternary/highgirth claim.

The binary width property is deliberately stated for every nonempty binary fiber, even one with other coordinates admitting no bits; a width1 witness disproves that property regardless. If wanting a weaker property allowing endpoint-rejection and iterative forcing, use exact closure witness below; a single pair need not suffice because later safe pins could remove both fractional witnesses.

## 4. Iterative LP-force backdoor and closed family of endpoint witnesses

An even weaker measured property is that for EVERY binary pin profile on C, iterative exact LP endpoint exclusion (force0 if range misses1, force1 if misses0, reject if both missed or real infeasible, recompute after pins) either safely rejects it or forces every actual coordinate bit. This is the algorithm in the cell theorem with C as actual measurements. It can be tested by all 2^{|C|} profiles, polynomially many LPs per profile. Passing yields exact Boolean decision with actual final verification. Inconsistent or completely forced profiles cause no acquisition failure; only a nonempty stalled closure with unresolved coordinates does.

At a failed profile, let F be all pinned actual coordinate bits after its completed LP closure, including C. Its box Q_F nonempty. Every unresolved coordinate outside F has exact interval[0,1], else the closure would have forced or rejected it. For each such coordinate actual LP endpoint optimizers with bit0 and bit1 exist in Q_F. A single pair attaining endpoints on one unresolved variable v is not necessarily enough to demonstrate that an extension's iterative closure stays stalled: even if both points survive extra pins, some other coordinate might then be forced, cutting away the two witnesses.

Construct instead a finite CLOSED family of actual witnesses:
- Start with two feasible points in Q_F attaining endpoints 0 and1 on any chosen unresolved v.
- If some coordinate does NOT have a common binary value across ALL current family points, but the family does NOT yet contain both values 0 and1 at that coordinate, add two endpoint optimizer witnesses for this coordinate from Q_F.
- Continue until every coordinate either has the same binary value throughout family OR attains both0 and1 somewhere in it.

All added witnesses lie in Q_F; coordinates in F always common fixed bits, so every requested endpoint belongs to some unresolved coordinate and the optimizers exist. Once a coordinate has both endpoints, it keeps them forever. At most n pair additions after the initial pair, polynomial rational LPs (often reuse optimal witnesses computed by closure). A coordinate with a common binary value initially can become unsafe after later additions; repeat the test until fully closed. Let J be the set attaining both bits in the final family. J nonempty (includes v), disjoint from F; all coordinates outside J now share one actual binary bit across every witness.

Any extension C' of original C that has the iterative-force property MUST hit J. If not, assign its additional pin IDs the common binary values of all family points. All witnesses remain feasible in the corresponding binary fiber on C', including original pinned C. During that fiber's iterative LP closure, no coordinate in J can be forced or excluded because at least one surviving witness attains each binary endpoint. Any safe pin on a coordinate outside J must agree with the family's common binary bit, hence removes none of its witnesses. Thus by induction through every force stage the fiber remains nonempty, never rejects, and all J coordinates stay unresolved; closure stalls. This contradicts the declared property of C'. The proof does not assume old F pins reproduced by the new fiber: the witnesses happen to satisfy them, and even if they are not all forced anew, the surviving family still certifies failure on J.

Therefore branch over the actual IDs in this closed J, depth cap k, using the same containment induction along any hidden iterative-force backdoor. Complete measured acquisition time 2^k b^k poly(input) if maximum returned |J|<=b (or n^{O(k)} with default b=n). A simpler valid witness uses all endpoint pairs of all unresolved coordinates, but the above closure may produce smaller J. No generic favorable witness support/locality or small backdoor. If J large, measured branching correspondingly large. Failure excludes only the stated backdoor property, not arbitrary target or other residual backend (e.g. arity2 can solve without full LP forcing).

## 5. Scope and comparisons

These are exact target-free coordinate selection/backdoor tests using real LP witnesses of conditional range ambiguity. Three distinct premises:
strong all-real fibers; weaker binary fibers; weaker still full iterative force closure on binary fibers. The first's nonzero difference support, second's unsafe equal-fractional-aware set, and third's closed endpoint family must not be interchanged. Each branch acquisition is complete for ITS declared property and budget. If any passes, exact Boolean solving follows by enumerating its actual observed bit profiles and verified forced values. Native physical interpretation uses actual original row sums, complete target-safe chart, and final Boolean/count-one verification. Nothing proves such a small observation set exists on arbitrary native inputs, or that a small Hamming/independent-noise seed can otherwise be acquired.

Credit standard LP probing/backdoor logic and C3 global tail / Graph grid-cell exact partial predictors. No new raw, no universal width or complexity conclusion.
