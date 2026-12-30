# Magnitude-strengthened rank-one axis-order cone

This is a direct strengthening of the exact projection-order disjunction in `theorem.md`. It applies to the same C4 reciprocal two-metric geometric mean chart. It gives additional universal valid linear rows and small disjunctive branches, not by itself a new global contrast lower bound.

Write α∈[0,1] for the major eigenaxis of the plus metric and θ_i∈[0,1] for a base-frame chord direction, in π units. Let A,B be the principal components of that chord. The reciprocal transformed vectors, up to independent positive scalar multiples, are d_+=(rA,B), d_-=(A,rB), r>1, so their dot product is r(A²+B²)>0 and cross product is (1−r²)AB. The true raw endpoint difference D_i, already expressed linearly in the atlas's aligned angle and shift variables, therefore obeys exactly

    tan(πD_i) = -(r-1/r)/2 · sin(2π(θ_i−α)),
    |D_i| < 1/2.

For any integer k, the perpendicular-axis cut β=α+k/2 is a zero of that sine. With a rational outward upper bound RH≥r>1, set U=RH−1/RH>0. Since |atan z|≤|z| and |sin x|≤|x|, we have the uniform valid inequality

    |D_i| ≤ U |θ_i−β|                       (1)

for **each** cut β, even if it is not the nearest cut. It is globally sharp as a coefficient when r=RH and the direction approaches an axis: the ratio tends to r−1/r by sin/atan's derivatives at zero. At the actual finite contrast chart the earlier r0=RH was already chosen with RH²>G, making (1) strict for nonzero distances (even a weak bound suffices).

In any of the finitely enumerated candidate X,Y projection-order pairs from `theorem.md`, each edge has a prescribed raw sign s_i∈{−1,+1}, so its absolute raw displacement is s_i D_i≥0. The exact lower/upper expressions for α in the two half-period cases such as θ_i−1/2<α are distances to one of these cuts. Whenever α>θ_i+c_i, inequality (1) implies α≥θ_i+c_i+s_iD_i/U; for α<θ_j+c_j, α≤θ_j+c_j−s_jD_j/U. Constant lower/upper interval bounds are unchanged. Eliminating α by comparing every lower expression and upper expression therefore yields the stronger affine constraints

    θ_i−θ_j + (s_i D_i+s_j D_j)/U ≤ c_j−c_i = a/2.       (2)

A dummy constant index C has θ_C=D_C=s_C=0. In particular the distinguished vertical edge has fixed base θ but a generally nonzero D, so **do not discard its magnitude term**. Old angle-only always-true rows can become useful after the magnitude terms are added. Regenerate all raw lower/upper rows for each surviving candidate (not just the earlier reduced angle bank). Keep the 28 prescribed raw signs as well. Only those candidate cases already proven strictly impossible by raw direction order and angular endpoint bounds may be discarded. The independent finite enumerator verifies that all surviving old cases are represented. The same generic perturbation and finite closed union argument as in `theorem.md` covers equal projection ties, all boundaries and limits.

For the seven pinned eight-point charts the resulting numbers (candidate conjunctions, distinct rows, universally common rows) are:

    class 0: 119, 2015, 77
    class 1: 119, 2375, 34
    class 2: 119, 2302, 46
    class 3: 119, 2342, 34
    class 4: 221, 3010, 16
    class 5: 180, 2735, 22
    class 6: 180, 2747, 22

In particular both previously unresolved classes 2 and 3 have nine universal raw sign inequalities, and respectively another 37 and 25 universally common strengthened affine rows (some may also follow from other inequalities). The intersection is an AND of necessary constraints, not merely an OR. It is legitimate to add all of them in one single-child branch. A selected hitting set meeting every candidate conjunction is a valid OR, with the usual weak prefix split. The checker regenerates every row from the chart code, its exact vertical endpoint, and the same pinned RH; no candidate-supplied inequalities or numerical membership decisions are trusted. The chooser uses floating separation only to select a small set; the proof checks literal finite membership.

`amplitude_axis_order.py` is the exact enumeration and branch membership module. `amplitude-replay-v2.py` gives self-contained rational atan/π enclosures (Machin formula and alternating Taylor series, outward rounded to 10^−60 for efficient arithmetic). It checks all 711 rows in one actual strict reciprocal K8 stock's surviving case, plus all 16 common rows of its chart, with literal rational interval signs; its true r=1000, RH=1001. It also checks 11 rational directions approaching a principal axis and the sharp local Lipschitz factor (r=16/5). The artificial sign-compatible angle-bank controls deliberately choose arbitrary raw magnitudes; they assess the separating mechanism only, not actual stock or LP realizability. The raw sign-only tests and actual stock controls are in the companion theorem. The native `*-axisjoint-u-ampaxis.py` checker and search versions preserve all older row indices/branch types. New `amplitude_axis_universal` adds the exact common set as one child, while `amplitude_axis_order_prefix` verifies literal hitting sets and regenerates (2) using RH=r0. Native scope remains local until a full independently checked chart exclusion.
