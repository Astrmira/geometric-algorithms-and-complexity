# Optimized gauge-submodular surrogate lower bound and tight-face parity recovery

2026-12-28 C7. Strengthens prior actual signed high-degree fixed-gauge fractional dominance pay LP: optimize the lower bound itself, not just discarded mass; an exact tight bound exposes the true target as intersection of an acquired submodular minimizer lattice and actual linear parity requirements. Standard rational optimization/separation (GLS), submodular minimization, finite sublattice implication representation and prior B4/C4 2SAT+syndrome branching credited. No universal tight bound, favorable gauge or small syndrome rank.

## 1. Actual physical objective and candidate submodular lower surrogates

Verified actual proper square cubic native stock with N divisible by3 and actual affine odd chart on independent binary parameters b∈GF(2)^d. Every chart word odd on all actual original rows, and target coverage is verified (contains all exact targets, or is an existence-safe chart/branch in a target-covering family). W is actual selected material count, D actual even-parity row count, legal W≤N/3. Thus for every chart word W=N/3+2Q3/3≥N/3; exact iff W=N/3.

After grouping all identical actual normal labels and exactly counting opposite-offset cancellations, write actual weight

    W(b)=C0 + sum_{S≠empty} w_S r_S(b),
    r_S(b)=(1+sigma_S prod_{j∈S}(1−2b_j))/2 ∈{0,1},

w_S>0 actual integer net residual counts, sigma_S=±1, C0 fixed nonnegative contribution of zero and opposite-offset labels. Every original material retained in actual chart and final checking. Use one fixed coordinate sign gauge epsilon_i, equivalently b_i=b'_i+g_i over GF2 with epsilon_i=(−1)^g_i.

For pair S={i,j}, if sigma_S epsilon_i epsilon_j>0, remove full residual term (incompatible mean sign). Compatible pairs retained in full; unary residuals and C0 retained. Let caps cap_ij=w_{ij} for compatible pair, 0 otherwise (absent included). Higher terms have fractions θ_S∈[0,1]; require explicit rational dominance polytope

    K = { θ∈[0,1]^h:
             sum_{S⊃{i,j}, |S|≥3} w_S θ_S ≤ cap_ij  for every pair ij }.

Nonempty (θ=0). This is precisely earlier conservative fixed-gauge absolute dominance sufficient condition. Define

    W_θ(b)=C0 + sum_unary w_S r_S(b)
               + sum_compatible_pairs w_S r_S(b)
               + sum_high θ_S w_S r_S(b).

Every W_θ is submodular on gauge bits b' by pair mixed derivative proof (higher coefficient absolute sums bounded by compatible quadratic); no need test arbitrary sign tables separately. Define omitted nonnegative masses

    h_S(θ)=w_S for incompatible pairs,
           (1−θ_S) w_S for high terms,
           0 for other terms;
    H(θ)=sum_S h_S(θ).

For EVERY actual parameter

    W(b)−W_θ(b)=sum_S h_S(θ) r_S(b) ∈[0,H(θ)].                   (1)

Scaling applies to nonnegative residual terms including their constants, not merely signed Walsh coefficients. The surrogate is rational; actual coordinates remain physical Boolean. Previous LP minimized H over K. This need not maximize its minimum W_θ, so below optimize a different, gap-facing exact quantity.

## 2. Strongest lower bound in the fixed dominance polytope by SFM separation

Consider

    maximize m
    θ∈K,   0≤m≤N,
    m≤W_θ(b) for EVERY binary chart parameter b.                  (2)

For any fixed b the last inequality is linear in θ and m. All coefficients integer actual residual sums bounded by N; θ and m bounded, finite rational polytope (possibly lower dimensional). Although there are exponentially many b, exact separation is polynomial in explicit objective data and query bit length:

* First test explicit θ box/capacity and m bounds. Return violated explicit inequality if any.
* Otherwise θ∈K, so compute EXACT minimum W_θ on gauge bits by standard rational submodular minimization (SFM; or the sorted Lovász extension + rational separation given in mother). Obtain actual binary parameter b* minimizing this explicit rational monomial value oracle.
* If m>W_θ(b*), return actual violated linear inequality indexed by b*; else every such inequality holds.

Thus bounded exact rational polytope optimization with strong separation (standard Grötschel–Lovász–Schrijver framework, polynomial encoding bound given explicitly) returns an optimal rational θ*, m* in polynomial bit time. One may independently recompute min_b W_θ*(b)=m*; equality follows from maximizing m and N upper bound since W_θ≤W≤N. Coefficients of separating inequalities use original integer w_S r_S(b*) (no huge irrational value oracle). Query rational SFM objective bit length polynomial in supplied θ bits and original data; standard exact rational separator applies. No approximate SDP or hidden numerical assumption.

For this optimum and every chart word,

    W(b)≥W_θ*(b)≥m*.

Hence if m*>N/3, no exact target exists on this chart. For a verified target-covering collection apply to all unresolved branches before global NO. If m*≤N/3, lower certificate alone may not decide. If m* is small, this optimization can be weak; it is strongest bound ONLY within the fixed gauge, fixed compatible pair retention and absolute-dominance fraction polytope K, not all submodular lower bounds or all gauges.

For a minimizing b_hat of W_θ*, (1) gives W(b_hat)≤min_chart W+H(θ*), hence on YES legal D≤3H(θ*) after arbitrary odd trim (or directly W(b_hat)≤m*+H(θ*)). One can secondary optimize H among optimal m faces if desired by another exact rational LP using same oracle. No general simultaneously minimal H and maximal m. True output row/weight verified.

## 3. Tight bound produces exact parity constraints and an actual minimizer lattice

Suppose m*=N/3 exactly (rational comparison). Let f(b')=W_θ*(b'+g), submodular on gauge coordinates. Let M be its nonempty family of binary minimizers with value m*. Then by (1) for every actual chart point,

    W=N/3   iff   b'∈M AND r_S(b'+g)=0 for every h_S(θ*)>0.      (3)

Proof: left forces W_θ*≥m*=N/3 and omitted mass nonnegative, hence both surrogate optimum and every strictly positive paid summand zero. Right gives exact equality of full original W, hence all actual rows exact since odd. Terms with h=0 need no extra constraints; strictly positive omitted fractions count even if tiny.

Each condition r_S=0 is an actual GF2 parity equation. In original bits b it is sum_{j∈S} b_j=(1+sigma_S)/2 mod2; replace b=b'+g to adjust RHS. Thus collect exact linear equation bank on gauge bits. No arbitrary target labels. Gaussian inconsistency immediately rules out target under tightness.

It remains to represent M without enumerating all minimizers. On sets of gauge bits selected, submodularity says f(X)+f(Y)≥f(X∪Y)+f(X∩Y). For minimizers both sides left=2m*, the terms right each≥m*, so both union and intersection minimizers. This finite family closed under both operations is exactly reconstructible by forced bits and positive implications:

* For each gauge bit j, constrain it to 0 or1, find exact minimum by SFM (pinning preserves submodularity). If value under pin>m*, that phase impossible; record the opposite forced.
* For each ordered pair i≠j, constrain b'_i=1,b'_j=0. If min>m*, record implication i→j (clause ¬b'_i∨b'_j). These are exact unary/pair queries, O(d²) SFM solves, no exhaustive minimizer listing.

Every minimizer satisfies the recorded rules. Conversely let T be any set satisfying all forced bits and implications. Let F=intersection of all minimizers, itself a minimizer (exactly forced-one set). For each i∈T, i not forced zero, define A_i=intersection of minimizers containing i, a minimizer containing i. For each j∈A_i other than i, every minimizer containing i contains j, so recorded i→j implies j∈T. Thus A_i⊆T, also F⊆T. The finite union

    F ∪ union_{i∈T} A_i = T

is a minimizer by closure; equality uses i∈A_i, and empty union case T=F=empty if no selected gauge bits. Forced-zero variables ensure every needed A_i exists. This proves exact 2CNF/horn positive implication lattice representation of actual minimizer set, not a pairwise relaxation of an arbitrary relation.

In particular tightness does NOT assert all M is physically exact. Need the actual paid-residual parity bank (3) simultaneously. This is where linear/circuit backend is used.

## 4. Exact measured parity backend on the acquired implication lattice

Combine exact forced/unary/positive implication formula for M with the actual linear GF2 equations from §3. Standard previous B4/C4 2SAT+syndrome source-SCC algorithm suffices; specialized short proof here. First propagate forced bits through implications (all required successors of a forced-one forced1; predecessors of a forced-zero forced0). Contradiction would violate nonempty M, but check exact. Remove fixed bits, adjust parity RHS accordingly. Quotient strongly connected implication classes: within each free SCC all bits equal. Remaining graph DAG; any forward-closed set of free SCCs is feasible for implication part, no hidden cross constraint from fixed vertices after propagation. In particular allzero free assignment feasible. Condense actual parity columns by SCC (xor sum of columns), constants from fixed bits, then Gaussian reduce to column-span rank k and target syndrome t. If t not in span, no solution. Otherwise represent each free SCC C by actual syndrome vector v_C∈GF(2)^k.

If a target-feasible forward-closed free set exists, choose one inclusion-minimal among sets with required syndrome. Its selected source SCCs are those with no selected proper predecessor in DAG reachability. Removing any subset of these sources ALONE preserves forward closure: no retained selected SCC has a path/edge to a removed source; edges from removed sources to retained descendants irrelevant. If >k selected sources, their v_C linearly dependent, so remove a nonempty zero-xor subset of sources, preserving syndrome and feasibility, contradiction minimality. Thus ≤k sources. Every selected SCC reachable from a selected source (finite DAG), and forward-closure of the sources gives the whole selected set.

Enumerate every subset of ≤k free SCCs, take its actual forward closure, check exact syndrome. If one satisfies, backfill SCC equal bits and forced bits, undo gauge, compute original physical chart word; (3) proves exact W=N/3, physically verify every row. If none, no exact target on this chart (under m*=N/3 and coverage). Runtime at most sum_{j=0}^k binom(d,j) poly(input), measured N^{O(k)}; polynomial fixed k, QP if k=O(log N). No generic small rank. Could use any other independently verified 2SAT+linear parity or actual lattice backend instead. Merely checking affine consistency without implication constraints does not suffice.

This is exact target recovery despite possible exponentially many submodular minimizers, unlike attempting to enumerate all minimizer atoms.

## 5. Untight bound still yields actual safe parity pins if masses exceed slack

For m*≤N/3 define rational nonnegative slack Δ=N/3−m*. Every exact chart target has W=N/3, hence by (1)

    sum_S h_S(θ*) r_S(b) = W(b)−W_θ*(b) ≤ Δ.                    (4)

Therefore any individual paid residual mass h_S(θ*)>Δ forces r_S(b)=0 for EVERY exact target in this chart, even if m*<N/3. This is a sound actual GF2 pin with the same parity interpretation as above. Equality mass=Δ does not force zero; strict threshold essential. One may combine with prior weighted actual parity budget pin methods if their hypotheses checked; no need for them here.

Acquire all such unary linear parity requirements, check consistency and impose them on actual chart via Gaussian solve/reparameterization. If inconsistent, exact target impossible on this chart. Otherwise all original target coverage preserved, every new chart word still odd on original rows. Recompute actual readout signs/net cancellations, choose/check another gauge and dominance LP if useful. Whenever at least one independent parity equation reduces chart dimension, at most d rounds, each measured polynomial (gauge choice must be supplied or mechanically verified, not assumed optimal). If no independent new constraint, stop this pin mechanism; no generic further progress. This is an actual target-safe inhomogeneous branch/restriction acquisition even without an exact tight face. Necessary pins may eliminate all-one origin, so genuinely mixed net signs can emerge; not guaranteed.

If m*<N/3, cannot assert targets are submodular minimizers or that all paid residuals zero; only (4) and any strict-budget derived pins are safe. If bound >target, NO as §2. If bound equal target, §3–4 exact solver as measured. Full all-one positive-sign high-degree gauge/backdoor limitations remain from previous notes, and this lower-bound LP does not override those.

No new raw stock, generic tightness, favorable gauge, small parity rank or arbitrary B2 solver claim.
