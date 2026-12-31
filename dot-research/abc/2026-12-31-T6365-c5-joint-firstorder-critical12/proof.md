# Genuine twelve-site critical stock by simultaneous first-order completion

This is one actual rational physical stock with 12 labels and no safe five, not a result for unrestricted H(16,3). It gives a new geometrically different critical prefix for further extension, starting from the actual virtual-corner eleven-cycle witness rather than modifying the main7 sixteen-site stock. The method uses weak scores only as a construction guide; the delivered stock and all claimed traces are true finite ordinary Euclidean balls with strictly checked distances.

## Exact first-order sufficient principle

On a fixed stock P={p_i}, write an ordinary ball score in homogeneous parameters w=(a,b,c) as a·p+b+c||p||^2, with c<0. If some score is positive, normalizing the negative quadratic coefficient gives a genuine positive-radius ordinary ball. A weak score w^t for a requested selected set t is nonzero, has c<=0, and takes weakly positive values on t and weakly negative values on the complement. Such a weak score alone does not prove a true trace; in particular c=0 is a possible infinite-radius limiting halfspace.

For a finite family of target sets t, choose one weak score w^t each. Seek one common physical point displacement vector delta_i in R^3 for each i and an independent first-order score increment eta^t=(eta_a^t,eta_b^t,eta_c^t) for each target. For every zero evaluation of w^t, require its first-order derivative under the combined change to have the desired **strict** sign:

    sigma_{t,i} [ (a^t+2 c^t p_i)·delta_i
                   + eta_a^t·p_i + eta_b^t + eta_c^t||p_i||^2 ] > 0,

where sigma_{t,i}=+1 on selected labels, -1 otherwise. If c^t=0 also require eta_c^t<0. These are simultaneous strict linear inequalities in the displacements and score increments. If a solution exists, then for all sufficiently small epsilon>0, every target is a true ordinary strict trace of the single common perturbed stock p_i'=p_i+epsilon delta_i, witnessed by w'^t=w^t+epsilon eta^t. Indeed score values with nonzero base evaluation keep their strict sign by continuity; for a zero base evaluation, the Taylor expansion (here an exact degree-at-most-three polynomial in epsilon) has the prescribed nonzero first derivative so eventually has that sign. The negative quadratic coefficient is preserved if already negative, or becomes negative by its required first-order change if initially zero. Distinctness of base physical labels persists under small displacement. Each previously true strict trace has a finite actual witnessing ball and remains true for all sufficiently small epsilon by continuity and finiteness. Thus all requested target traces and all old true traces hold simultaneously on a real ordinary-ball stock. If the targets cover every previously safe five-subset, the resulting stock has no safe five. The result is sufficient, not necessary; an infeasible chosen first-order system is not an unrestricted impossibility theorem.

## Literal construction

The base twelve-site stock is the earlier actual eleven-site virtual-corner quadrilateral-boundary witness plus one point near (9.46511285,-0.34292231,-3.65462820), rounded to rational coordinates. Its complete ordinary strict triple catalogue has 89 true triples and exactly five safe five-subsets (zero-based labels):

    (1,3,7,9,11), (1,3,7,10,11), (1,3,8,10,11),
    (1,4,7,9,11), (2,4,7,9,11).

The exact weak-score ray catalogue guided the selection of two potential new triples, {1,3,11} and {7,9,11}. Together they cover all these five omissions. For each target we choose the relative-interior weak score obtained by summing normalized compatible weak extreme rays, so nonzero old target evaluations are strictly signed wherever a compatible ray can make them strict. Both target weak scores and all displacement/score-increment values are explicitly rational in `certificate.json`. A small strict linear system found a common first-order displacement: ten required strict derivative constraints (including required coefficient changes). This discovery is not part of the proof; the provided rational solution is independently checked.

At the exact step epsilon=1/1000000, `verify_joint.py` computes every actual p_i'=p_i+epsilon delta_i from the literal certificate and verifies their equality with the supplied final coordinates. It checks every original weak target score, all ten strict derivative inequalities, all 24 final target score comparisons, and converts each final target score to a true ordinary Euclidean ball with exact positive squared radius and correct squared-distance signs. It separately recomputes the *entire* base and final ordinary triple catalogues using exact compatible extreme-ray coverage and explicit physical witnessing balls. The final true catalogue contains every one of the 89 old triples and both designated new triples, plus three further triples; it has exactly 94 true ordinary three-traces. The independent Gordan signed-minimal-dependence alternative verifies the complete final true trace table (1567 minimal signed circuits). Every one of the 792 five-subsets contains a true three-trace; the output supplies an actual ball witness for each of the 94 true traces and a covering triple for every five-subset.

No optimization software or approximate predicate is needed for the final checker. The exact physical seed, weak scores, displacements, score increments, epsilon and final points are all in `certificate.json`; the replay contains all physical witness centers/radii and cover labels. The first-order construction is also not claimed to solve arbitrary weak realizability: choices of weak target scores and shared displacement may fail, and full real validation is always required. This establishes another actual critical twelve-point stock, not an unrestricted sixteen-point witness.

Replay in packet directory with the unchanged standard-library `core.py` and `circuits.py` helpers:

    python verify_joint.py > joint.replay.json

Expected exact summary: base 89 true triples / 5 safe fives; 10 strict derivative checks and 24 actual target label comparisons; final 94 true triples / 0 safe fives; 9295 raw exact score evaluations, 1567 independent signed circuits, all strict physical distances checked for 94 accepted literal ball witnesses.
