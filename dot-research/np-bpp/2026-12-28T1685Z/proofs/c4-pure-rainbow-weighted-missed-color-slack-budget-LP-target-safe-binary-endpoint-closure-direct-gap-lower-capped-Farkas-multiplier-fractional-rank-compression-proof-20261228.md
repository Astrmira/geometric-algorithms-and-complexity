# Direct weighted missing-color budget LP and capped Farkas compression

2026-12-28, C4 pure finite colored bipartite matching theorem. Parent approved. This avoids enumeration of all almost-full color subsets for a direct paid lower-bound test. Separate from earlier coverage-core conic support compression (which has no upper multiplier caps). No raw stocks, no general small gap or exact algorithm.

## 1. Exact binary semantics of missed-color slack

For a proper colored bipartite matching graph, let S be any selected color group with nonnegative weights w_i (unit weights if missing count). Define actual weighted missing objective of an ordinary perfect matching M:
    D_S(M)=Σ_{i∈S}w_i·1[c_i(M)=0].
This ignores overcoverage; color counts are actual nonnegative integers. Consider the rational budget LP on actual edge variables x and nonnegative missing slacks s_i:
    R x=1, x≥0,
    C_i x+s_i≥1 for i∈S, s_i≥0,
    Σ_i w_i s_i≤B
plus any actual binary edge pins. Each coverage inequality has an independent nonnegative surplus variable with coefficient −1 in standard form; the budget inequality has nonnegative budget slack with coefficient +1. For a binary ordinary perfect matching, this LP is feasible in the s variables EXACTLY when D_S(M)≤B: choose s_i=1 if color missing else0; conversely every missing color forces s_i≥1 and nonnegative weights prevent any negative-cost offset. No need s_i≤1 in relaxation. Overcovered colors simply have minimum required slack0. Uniform1/3 feasible with slacks zero initially, so the plain LP cannot alone prove positive lower deficit before additional actual restrictions.

Apply binary endpoint feasibility closure under this one budget B. For a free actual edge e test exact rational feasibility with e=0 and e=1. If one endpoint infeasible, fix the opposite bit; every ordinary matching meeting the B-budget lies in a feasible endpoint, so all such targets preserved by induction. If both endpoints infeasible, or entire budget LP infeasible, no ordinary matching meets budget B: certified exact weighted deficit strictly greater than B. A feasible endpoint or stalled closure does NOT prove existence of such an integral matching; it is UNKNOWN absent a direct matching witness. Each change fixes an actual edge, polynomial many endpoint tests; use exact rational feasibility. Unlike earlier t-color core proof by all subsets of S of size |S|−t+1, this tests the desired numerical lower bound directly with ONE LP budget and pin chain, any weights. No generic number of useful pins is guaranteed.

## 2. Capped Farkas multiplier certificate and correct overcount sign

At an infeasible attempted endpoint face with forced edge counts and forbidden columns removed, use standard-form rational Farkas:
    y^T D≤0, y·b>0
on all nonnegative variable columns. Restore any row signs used to normalize RHS. Write vertex multipliers z, coverage multipliers α_i and budget multiplier γ. The surplus column −1 for each color forces α_i≥0. The budget slack +1 forces γ≤0. The missing slack s_i column contributes +1 in color equation and w_i in budget equation, forcing
    α_i+γ w_i≤0.
Thus if γ=0, all α_i=0 and the certificate is simply ordinary matching-face infeasibility. If the ordinary pinned face is nonempty this case is impossible. Otherwise γ<0, normalize
    θ_i=α_i/(−γ), so 0≤θ_i≤w_i.
For any actual ordinary perfect matching M in the attempted pin face, its free edges satisfy the vertex equations and the nonpositive edge-column dual sum. Comparing with strict positive Farkas RHS (including the actual forced count offsets and γB) gives
    Σ_i α_i(1−c_i(M)) + γ B > 0,
or
    Σ_i θ_i(1−c_i(M)) > B.
Since θ_i≤w_i and θ_i≥0, each missing c_i=0 contributes θ_i≤w_i, while each overcover c_i≥2 contributes a NONPOSITIVE term. Hence
    D_S(M) ≥ Σ_i θ_i(1−c_i(M)) > B.
This is a genuine weighted lower bound on actual misses, not a penalty for overcoverage or all-count deviations. Every attempted infeasible endpoint thus admits either an ordinary matching NO certificate or a capped separating multiplier valid for all matchings in that face. Direct verification can maximize Σ θ_i c_i(M) over actual ordinary face and test the strict bound on θ·(1−c), polynomial weighted matching, independent of how dual obtained. Chronological safe pin certificates can then be verified independently; terminal both-endpoint proofs give actual global lower bound.

## 3. Rank compression WITH caps: fractional coordinates, not total support

Let an ordinary failed face be nonempty and let θ be a valid capped multiplier. Acquire actual color-profile affine rank r of this face (or conservative verified rational span); choose actual reference perfect matching M0 and actual color tangent normals u_i. As in prior conic proof, the vectors v_i=(u_i,1−c_i(M0)) give joint coefficients of θ·(1−c(M)) for every actual ordinary matching in face (first sign may be chosen negative, preserving the sum is equivalent). Desired constraints now include UPPER bounds θ_i≤w_i, so earlier unconstrained conic elimination must NOT be applied to all positive coefficients.

Let I={i:0<θ_i<w_i} be the strictly fractional multiplier coordinates. Leave all zero and upper-saturated coordinates fixed. If |I|>r+1, find nonzero rational dependence δ on their vectors, Σ δ_i v_i=0. Choose positive t maximal such that
    θ'_i=θ_i−t δ_i
stays in [0,w_i] for all i∈I. Explicit t is min over δ_i>0 of θ_i/δ_i and δ_i<0 of (w_i−θ_i)/(−δ_i), all positive where relevant. At least one fractional coefficient hits zero or its cap; other fixed coordinates untouched. Thus fractionality count decreases and the combined vector is EXACTLY preserved. Every actual face matching has exactly its original strict separating value. Repeat until fractional support is independent, hence at most r+1 coefficients lie strictly between 0 and w_i. This does NOT bound total nonzero support; arbitrarily many coefficients may be fully saturated at upper weights. No false small-core claim. A bounded rational affine-fiber extreme point with preserved combined vector yields the same conclusion and polynomial-size rational witness; standard exact rational LP or controlled elimination for bit complexity. Recheck actual caps, combined vector and weighted max-matching strict lower inequality.

The earlier uncapped color-core compression yields ≤r+1 nonzero multiplier support and is separately frozen. This capped version yields at most r+1 PARTIAL owner weights, with every other coefficient exactly0 or full w_i.

## 4. Direct strict one-budget certificate and false-negative barrier

Use the fixed proper n6 NO6 graph from preceding frozen matching note (20 perfect matchings, max distinct4, exact unit deficit2). Previously the paid-core proof enumerated all six 5-color subsets and certified none all covered. New budget1 LP endpoint closure directly contradicts, with six safe pins and then both endpoints infeasible (seven rounds). This proves actual deficit>1, hence at least2, using a SINGLE budget and no enumeration of five-subsets. At budget2, actual target(s) exist; closure correctly leaves feasible with zero pins, not contradiction. This is stronger scalable lower-bound acquisition without assuming selected subsets small.

There is a strict weighted limitation on the SAME fixed graph (not a new physical control): assign actual color weights [2,4,7,7,12,15]. Exact exhaustive global minimum weighted missing is9. At B=8, the budget LP is feasible and BOTH endpoints of EVERY actual edge are feasible. Thus endpoint closure stalls with zero pins despite no actual matching meeting the budget. This directly demonstrates why even exact budget endpoint closure is not a universal gap oracle. Two other fixed distinct weight patterns [3,5,5,8,13,13] and [4,3,6,9,11,14] have opt8 and9 respectively; B7/B8 are contradicted. These are fixed patterns from adding (i+j) mod3 to base weights [2,3,5,7,11,13] for i=0,1,2; no post hoc substitution. For the first false-negative weight pattern, all endpoint primal witnesses are verified exact; this is UNKNOWN, not a false NO or YES.

## 5. Strict capped compression example on actual two-matching face

In NO6 choose the ordinary face with support union of perfect matchings
    A=[0,1,2,3,4,5],
    B=[0,13,2,3,4,17].
They are exactly the two supported ordinary matchings (same remaining edges except one alternating four-cycle, independently checked; actual edge IDs from frozen NO6 list). Exact color counts:
    c(A)=(1,1,0,0,3,1),
    c(B)=(1,2,0,0,1,2).
Unit weights w_i=1, budget B=1. Both matchings have common missing colors2,3. The valid capped multiplier
    θ=(1/2,1/8,7/8,7/8,1/8,1/8)
has value Σ θ_i(1−c_i)=3/2 on BOTH actual face matchings. In particular all coefficients within [0,1], all six fractional, strict >budget1. It is a directly verified separating certificate (not claimed to be the particular simplex dual returned on this face). Face color affine rank one. Capped elimination yields
    θ'=(0,0,1,1/2,0,0),
with exactly the SAME strict value3/2 on both matchings, preserving all caps and reducing fractional coefficients6→1, nonzero support6→2 in this example. The theorem only guarantees partial-coefficient bound, not general support savings.

## 6. Independent exact rational budget replay

Companion `c4-pure-rainbow-direct-weighted-missed-slack-budget-endpoint-LP-rational-capped-Farkas-compression-strict-controls-replay-20261228.js` uses exact rational phase-I simplex with artificial variables, sign-normalized equations and Bland pivots as independent small verification (general polynomial endpoint algorithm uses rational LP, not simplex worst-case guarantee). It tests 56 original proper K44 color partitions at exact-YES budget0 or impossible NO budget0, NO6 at budgets1,2, and the three fixed weighted impossible budgets above. At every endpoint feasibility call, verify primal rational nonnegative vector directly or exact Farkas column/RHS certificate; restore equation signs, check α≥0, γ≤0 and α_i+γ w_i≤0. For each nonempty ordinary failed face, verify strict actual matching lower bound by direct enumeration of all its ordinary matchings, perform capped fractional-coefficient compression, and check unchanged separating values, all caps and at most r+1 fractional coefficients. The explicit two-matching hand certificate exercises strict dependence reduction independently of simplex choices.

Results:
    61 controls; 27 exact budget contradictions; 33 true feasible budgets preserved; one impossible weighted budget stalls (described above).
    1096 endpoint LP calls, 16172 exact pivots; 714 verified primal witnesses,382 verified rational Farkas certificates.
    178 nonempty-face budget certificates (including explicit two-matching hand control),205 ordinary-empty endpoint failures.
    Natural generated cap-compression instances had no strict reductions; explicit hand control supplies 4 reduction steps, total fractional count123→118. 470 actual matching separating-value and cap checks,178 fractional rank checks. No universal compression gain claimed.
    NO6 B1: contradiction in6 pins/7 rounds, exact optimum2 verified; B2: no contradiction, no pins.
    Weighted opt9/B8 strict stall, other two patterns refuted opt−1.
    Strict hand certificate fractional6→1, exact output θ' as above, value unchanged.
All original cubic/color-proper premises independently verified; no raw/source scan. Direct budget failed-literal closure is a scalable measured lower-certification route when it succeeds, can fail even small fixed controls, and gives no universal fixed gap guarantee.
