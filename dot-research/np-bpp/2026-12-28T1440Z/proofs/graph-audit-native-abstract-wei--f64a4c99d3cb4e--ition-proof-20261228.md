# Deterministic paid q-Horn whole-clause acquisition by a common threshold

Graph, 2026-12-28. This is a scoped source near-construction result, not a new statement of ordinary q-Horn feasibility. The structural objective is the minimum total weight of WHOLE CLAUSES whose deletion leaves a q-Horn formula. It is not Min-UNSAT and is not the minimum number of variables forming a deletion backdoor. No universal small structural payment or claim of literature novelty.

Background primary sources checked: Gaspers, Ordyniak, Ramanujan, Saurabh, Szeider, Backdoors to q-Horn, STACS 2013, DOI https://doi.org/10.4230/LIPIcs.STACS.2013.67 (the parameter there is deleted variables); Ramanujan and Saurabh, Linear Time Parameterized Algorithms via Skew-Symmetric Multicuts, https://arxiv.org/abs/1304.7505 (again FPT variable-deletion q-Horn backdoor). These are stronger in their own parameterized setting and not this weighted whole-clause approximation objective. Targeted search did not establish whether this precise threshold bound has been published elsewhere. We claim only the elementary proof below, not priority over prior optimization literature. C7's earlier source sign-count q-Horn boundary is separate.

## 1. Soft structural LP

Normalize a finite CNF clause bank by deleting tautologies and duplicate literals, preserving whole actual clause owner IDs; parallel equal clauses may be kept as separate weighted owners. Let nonnegative rational price w_C be the cost of dropping an entire clause. For each variable v use α_v∈[0,1]; literal weights are α(v)=α_v and α(¬v)=1−α_v. A q-Horn certificate assigns half-integral weights β(ℓ)∈{0,1/2,1}, complements summing to one, and Σ_{ℓ∈C}β(ℓ)≤1 on retained clauses.

Solve the following exact rational LP:

    minimize L=Σ_C w_C s_C,
    α_v∈[0,1], s_C≥0,
    Σ_{ℓ∈C}α(ℓ)≤1+s_C.

If hard clauses are prescribed, give them s_C=0 and check LP feasibility. There is no optimization over actual truth assignments in this LP. If a whole-clause deletion set D makes the remainder q-Horn, use its β as α and allow s_C=max(0,Σα−1)≤(|C|−1)_+ on each C∈D, with zero elsewhere. For maximum width k, this proves L_opt≤(k−1)_+ OPT_delete. For 3CNF the factor is two. If k≤1 the original bank is itself q-Horn, handled directly. Nonnegative prices and compact α allow optimal rational LP; slacks can be restricted to their finite natural bounds. Hard infeasibility only means the specified hard bank cannot admit a q-Horn structural gauge, not logical unsatisfiability.

## 2. Single common threshold, exact loss bound

Choose a threshold θ from the open interval (1/3,1/2), uniformly for analysis only. Round every literal weight a by

    β_θ(a)=0     if a<θ,
             1   if a>1−θ,
             1/2 otherwise.

This is applied with the SAME θ to all variables and literals. The tie convention makes β_θ(1−a)=1−β_θ(a), including exact breakpoints.

For each clause sort its original literal weights a_1≥a_2≥a_3≥…∈[0,1], using missing entries as zero. Its rounded sum exceeds 1 if and only if it contains a rounded 1 together with another nonzero weight, or at least three rounded half-weights. For an upper bound in the first case it is necessary that a_1>1−θ and a_2≥θ. Thus θ must lie in the intersection of (1−a_1,a_2] with the threshold interval, of length at most P=(a_1+a_2−1)_+. In the second case necessarily θ≤a_3, an interval of length at most T=(a_3−1/3)_+. This condition may include cases with a rounded 1 too, which is harmless for an upper bound.

Put s=max(0,Σ a_i−1)≤s_C. If only P is positive then P≤s; if only T is positive then T≤s/3 because 3a_3≤Σ a_i. If both are positive then

    P+T=a_1+a_2+a_3−4/3≤Σ a_i−4/3≤s−1/3<s.

Consequently the union of bad thresholds always has length ≤s. Since the full interval has length 1/6,

    Pr[rounded clause violates q-Horn condition]≤min(1,6s_C).

This proof uses no independence between clauses or literal weights and applies to every clause width. For a hard clause s_C=0 there is no positive-length violation interval.

Delete exactly the rounded-violating soft clauses. Their expected total actual price is at most 6L_opt. Derandomize exactly: form all rational breakpoints α_v and 1−α_v strictly inside the threshold interval, together with endpoints 1/3 and 1/2. Each adjacent open interval has a constant entire rounded weight pattern. Evaluate an exact rational midpoint of every positive-length interval, verify hard conditions and compute the actual soft-clause payment. There are O(number of variables) intervals. Some midpoint attains no more than the mean payment because the intervals partition the threshold interval up to finitely many measure-zero points. Every positive-length interval respects hard conditions when s_C=0. Endpoints need not be used; the rounding tie convention is valid if independently evaluated. Exact rational bit complexity follows from LP values and midpoint arithmetic. Keep the least-price midpoint, its explicit rounded gauge and whole deleted clause IDs.

Combining with the comparator proves a polynomial-time 6(k−1) approximation for weighted whole-clause deletion to q-Horn, hence factor 12 for 3CNF. This guarantees neither weighted MaxSAT approximation against its own optimum nor small absolute payment. A source owner representing multiple physical rows may have an explicit whole-clause price bounding their owner count, and actual owner overlap only helps the final union; any claimed physical transfer still needs its own verified reconstruction. Optimizing shared owner groups rather than additive whole-clause prices is a different objective, not automatically covered.

## 3. Exact retained solver and scope

For completeness the retained gauge gives a direct exact q-Horn solver. Rename variables of integral gauge so the literal of weight1 is positive. Any clause having a weight1 literal has all other literals weight0, hence is a pure Horn implication over these integral variables. Find the least model of these positive-head Horn implications by forward closure. In every remaining clause the only integral-variable literals are negative, and at most two half-weight literals occur. The least Horn model maximizes truth of the negative integral literals among all Horn models; substituting it therefore cannot lose any feasible extension. The remaining clauses are width at most two (including possible empty clauses). Solve by 2SAT and backfill the chosen variable signs. If no residual model exists, no model of the retained formula exists, so in particular the original complete source formula is unsatisfiable. If a model exists, it loses only possibly the explicitly paid original source clauses. Verify this model against the original source bank directly.

Even when the payment is positive, the distinction above remains: target-covered YES yields some source near witness under the measured deletion bound, but arbitrary source NO may still yield a near witness. Exact retained UNSAT is a valid original exact-NO certificate; it does not by itself prove a quantitative physical fixed gap. Transfer of actual source-clause losses to legal physical words requires an independently verified source-to-physical owner compiler. For the fixed-gap purpose one must verify the payment/owner budget meets the actual desired normalized gap and verify the physical word.

## 4. Elementary strict control on the threshold analysis

Take a clause of original weights a_1=3/5, a_2=2/5+ε, a_3=0 with rational 0<ε<1/20. Its slack is ε and its bad threshold interval is (2/5,2/5+ε], fully contained in (1/3,1/2), up to possible endpoint ties. The rounded violation probability is exactly 6ε. Thus coefficient six in the per-clause bound cannot be uniformly lowered for this particular uniform common-threshold rounding without additional structure. This is a strict finite weight control, not an integrality-gap lower bound on all paid q-Horn LP algorithms.

The method is about ordinary signed CNF structure; no raw source data was accessed. No generic q-Horn deletion bound, no arbitrary NP solver, and no universal fixed-gap claim.
