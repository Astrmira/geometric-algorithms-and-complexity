# A1: deterministic score-interval routing and aspect-free approximate-greedy certificate

## 1. Scope and attribution

This is a theoretical interval wrapper for the weight-balanced full-band actual ANN graph, including its direct-row-after-first optimization. It adapts the earlier independent deterministic interval suggestion for the aspect-dependent quantitative portal graph (that original suggestion used one-step excess margin; here we additionally preserve the aspect-free true-nearest-ancestor charge). We do not change any application, assume any particular quantized implementation has usable deterministic intervals, or claim any observed vector-fetch savings. Approximate stochastic score estimates are NOT safe substitutes for the conservative intervals defined here.

Use α=1−λ^{-2}, A=ceil(64/α), κ=sqrt(1+α/10), and exactly the graph, weighted net tree and true squared-score semantics of the frozen weight-balanced full-band theorem. For a real q let f(z)=||q−z||². At each evaluated label we may know only a deterministic outward interval
    0≤L_z≤f(z)≤U_z.
The desired answer is still relative to the TRUE q and the TRUE stock. A move must be genuinely strictly improving and satisfy the graph theorem's actual multiplicative approximate-row-min condition; neither a point estimate nor a probabilistic confidence band alone is accepted.

## 2. Widen the scale scan conservatively

For current label x, if U_x=0, return x (it has exact true distance zero). Otherwise to retain the bounded number of inspected scale keys, require current ratio U_x/L_x≤2 with L_x>0, refining its interval or falling back to **exact actual f(x)** if this fails. A route with arbitrarily wide ratio can also be correct, but need not have a constant number of keys, so the complexity claim below uses this gate. If exact fallback gives zero, again return x.

Instead of the true length band
    [(1−1/λ)sqrt(f(x)), (1+1/λ)sqrt(f(x))],
use the conservative widened band
    [(1−1/λ)sqrt(L_x), (1+1/λ)sqrt(U_x)].            (1)
Choose every nonempty global scale key whose true envelope [A2^j,2A2^j] intersects (1), and evaluate the corresponding shared target sets. This includes ALL keys of the original exact-distance scan, with no inferred nearest distance r. When the gate holds, the number of inspected keys is at most 2+ceil(log_2(((λ+1)/(λ−1)) sqrt(U_x/L_x))), a fixed d,λ constant. As before lookup can use the monotone envelope endpoints and sorted nonempty scale keys; square-root comparisons can be done exactly/outward.

For the direct-row refinement, after an actual move remember one of the candidate's real generating scales k and cap subsequent scans to j≤k, using current label's own T(x,j). At the first row use the compressed ancestor. Widened intervals can introduce extra keys higher than k; capping removes them. This does not remove a needed original key at a bad later source, because the direct-row lemma for a qualified previous move proved that all original true-distance relevant keys are ≤k if the current source is bad. And since x itself is in N_k, x survives every smaller scale. If x is already good, examining fewer candidates is harmless. The proofs of qualifying moves below are by induction on actual route steps, so this prior-step lemma may be safely invoked before knowing whether x is bad.

Let W be the union of actual candidates in the widened row (applying cap if used). If current x is truly λ-bad, every candidate of its original needed exact scan is included in W. In particular, if p is the fixed true nearest label, j(x,p) is the scale of its displacement from x, and b=c_{j(x,p)}(p), then b∈W. This is the correctness-critical inclusion; W may contain extra labels that were absent in the original narrower row.

## 3. Certified move, certified stop, exact fallback

The empty W case is a certified stop: if x were bad, the above inclusion would contain b.

For nonempty W, take a candidate v with smallest upper score U_v. Let m_L=min_{y∈W}L_y and β=α/2. The following are sufficient certificates:
    STOP if U_x−m_L ≤ β L_x.                          (2)
    MOVE to v if U_v<L_x AND U_v≤(1+α/10)m_L.         (3)
We can test STOP first; if both hold, the stop proof makes it safe to return. Use exact/outward arithmetic for each inequality, and if the candidate v has more than one generating scale remember any actual one.

**Certified stop.** If x were bad, the full-band theorem gives a genuine candidate in the exact needed row (hence W) whose score reduction exceeds (3/4)(f(x)−r²)>(3α/4)f(x). Let M=min true f on W. By conservative intervals,
    f(x)−M ≤ U_x−m_L.
The right side of (2) is ≤(α/2)f(x), contradicting the true bad-source reduction. Thus (2) certifies λ-goodness, even with extra widened candidates.

**Certified move.** From (3),
    f(v)≤U_v<L_x≤f(x)
and
    f(v) ≤ U_v ≤ (1+α/10)m_L
         ≤ (1+α/10) min_{y∈W} f(y).                  (4)
This is a TRUE strict move and TRUE multiplicative approximate minimum of the (possibly wider/capped) row; the factor bound holds for any chosen minimal upper bound satisfying it. In particular at a bad source, b∈W implies
    ||q−v|| ≤ κ ||q−b|| < κ(r+4d_x/A).
This is exactly the inequality used in the weight-balanced proof's bad-to-bad nearest-ancestor argument. It yields strict actual excess reduction >3/4, and if v too remains bad, the same scale j' strictly decreases and p's actual ancestor changes: if it were the same b, its new smaller-scale covering radius would give κ||q−b||<||q−v||, contradiction. Thus every permitted certified W-move preserves the aspect-free charge, although the chosen label could come ONLY from the extra widened part of the row. The original proof did not require that the returned candidate come from the original exact-distance scale band; it needed true strict improvement, membership as an actual shared-band record, and (4) relative to a row containing b. The direct-row subsequent-source cap is also valid: if v remains bad, the preceding bound forces d_v<d_x/4 while the actual source-target length and its generating scale imply all its original next keys are at most that generating scale. This proves the invariant for the next certified step without knowing badness in the implementation.

If neither certificate passes, refine the intervals, or perform an **exact fallback**: compute the current true score, reroute to the exact original band (with direct cap where applicable), compute exact actual candidate scores in that row, and return if there is no strict improvement; otherwise move to its exact best. Exact fallback always resolves the step under the frozen theorem; when bad its row contains b, and when good no strict move spoils goodness. A certified interval can fail for imprecise scoring even when there is a perfectly valid true move; failure is a refinement reason, not evidence of a bad graph/sink.

All actual moves strictly improve and preserve the proof's bad-to-bad ancestor-change count. Therefore the same fixed horizon 1+floor(log_2 n) moves suffices under **any mixture of certified and exact fallback steps**, from any start and for every actual real query. It never needs the true nearest distance r. There is no claim that every step can be certified without exact fallback.

## 4. Sufficient precision for one certificate to resolve the step

There is a uniform observable sufficient interval-width rule. Suppose for x and all candidate labels z in the inspected W we have
    (1−ρ) f(z) ≤ L_z ≤ f(z) ≤ U_z ≤ (1+ρ) f(z),
    ρ=α/64,                                         (5)
and a true zero score has the exact interval [0,0]. The bounds need not actually be this tight for the tests (2)–(3) to succeed. For every nonzero interval the sufficient observable width gate U_z/L_z≤1+ρ implies (5): U_z≤(1+ρ)f(z), L_z≥f(z)/(1+ρ)≥(1−ρ)f(z). Zeros may require exact refinement.

For nonempty W with true minimum M, min U≤(1+ρ)M and min L≥(1−ρ)M. Therefore the multiplicative move check is automatic:
    min U ≤ [(1+ρ)/(1−ρ)] min L ≤ (1+α/10) min L.
Indeed 2ρ/(1−ρ)≤2α/63<α/10. If M=0 the zero interval likewise makes both minima zero. Thus only strict-move certification can fail. If min U≥L_x, every candidate y has
    L_y ≥ [(1−ρ)/(1+ρ)] U_y
        ≥ [(1−ρ)/(1+ρ)] L_x.
It follows that
    U_x−min L ≤ [4ρ/(1+ρ)] f(x)
               ≤ (α/16) f(x)
               ≤ (α/2)(1−ρ)f(x)
               ≤ β L_x.
So the stop certificate necessarily passes. This proves a deterministic move-or-stop dichotomy under the stated sufficient precision, including widened windows, any exact score ties, and the true-zero boundary. We do not infer that such relative precision is available for a given quantizer without fallback.

## 5. Outward score intervals and complexity caveat

One sufficient source of a genuinely deterministic interval is a decoded approximate vector zhat with an outward reconstruction error e_z≥||z−zhat||. If q itself is approximate with decoded qhat and e_q≥||q−qhat||, use the triangle inequality
    max(0,||qhat−zhat||−e_q−e_z) ≤ ||q−z||
      ≤ ||qhat−zhat||+e_q+e_z
and square with outward numerical rounding. Bounds need to cover every numeric operation required to express the true score interval. For an exact query use qhat=q,e_q=0. A point-estimate inner product or probabilistic interval alone does not provide this deterministic guarantee. At very short distances the relative width can be poor; precise fallback is then the correct choice.

The current-score ratio gate and fixed λ keep the widened scale count constant in the same fixed-dimension/factor sense as the underlying theorem; each shared set size is bounded as before. Each step may attempt inexpensive conservative certificates first and, at worst, evaluate all exact needed original candidates for fallback, so with a single bounded-cost interval attempt and one exact fallback per row the same O(log n) physical candidate-score bound (fixed d,λ) and metadata bound from the underlying graph remain available. Additional refinement levels have their own cost; this wrapper does not guarantee any particular NUMBER of original full-vector fetches saved, any actual data-compression interval width, or lower measured latency. No production code or ANN workload has been benchmarked.

## 6. Independent controls including an actual widened-only selected label

The common standalone replay checks 10,000 arbitrary exact score-interval rows across five α values (including near-one λ), with all interval endpoints in the sufficient relative precision range. It independently verifies the move-or-stop dichotomy, actual strict decrease and factor when move is used, and the true gap condition when stop is used.

It also builds six actual Euclidean stocks using the prior weight-balanced full-band construction (including near-one λ, a coordinate scale 2^640, and real binary clusters). For each true rational query and EVERY initial source, three styles of deterministic outward intervals (tight relative, mixed-width, and wide) are tested. It verifies interval truth containment, exact-key inclusion in expanded/capped rows, true nearest ancestor inclusion at bad sources, all certified movements' strictness and true min factor, all certified stops' actual λ-goodness, exact fallback result, quantitative margin, and the true nearest-ancestor charge after every bad-to-bad transition. Direct rows after the first are allowed only at their retained generating-scale cap. Every route terminates λ-good within the fixed horizon. The interval styles are finite synthetic correctness controls, not distributions of any product's actual compression errors; fallback counts do not predict a deployed system's behavior.

A targeted exact physical boundary-key control uses λ=2, A=86, x=0, p=86, q=(2A+1)/3 on a line. The true band contains scale j=0 but the point-estimated smaller radius (2A−1)/3 alone would exclude it; widening with the interval covering both restores it.

A separate stronger actual three-site control uses λ=2, A=86, P={0,173,171} on the line, q=345, x=0. At scale j=0 the label 171 survives and is a candidate; it drops into earlier label 173 at j=1. The exact query band excludes scale 0, so the true exact scanned row contains label 173, not 171. Widen the current squared interval to [343²,345²], retaining ratio≤2. The widened row now includes 171. Give label 171 its exact upper score (174²), and the better exact-row label 173 the conservative interval [172²,174²+1]. Lowest U is now the **widened-only** label 171; it passes strict inequality and the actual factor U_v≤(1+α/10)min L. The current x is genuinely λ-bad (345>2·172); the chosen widened-only label is λ-good, with true distance 174. This explicitly shows the widened graph can choose a physical label absent from the exact row without compromising the proof. The general ancestor argument handles the harder situation if both endpoints remain bad.

Relevant native exact counts:
{
  "banks": 6,
  "sites": 87,
  "intervalRoutes": 14625,
  "intervalRows": 30561,
  "currentRefines": 6786,
  "currentZeroStops": 5418,
  "expandedScaleChecks": 25143,
  "extraScaleKeys": 332,
  "exactKeyInclusions": 48957,
  "intervalConservativeChecks": 100127,
  "intervalCertifiedMoves": 7879,
  "intervalCertifiedStops": 6866,
  "fallbackRows": 10398,
  "preciseDichotomies": 8129,
  "weightedBadSteps": 15105,
  "weightedBadToBad": 3444,
  "weightedAncestorCharges": 3444,
  "intervalGoodHorizon": 14625,
  "abstractRows": 10000,
  "abstractCertifiedMoves": 6538,
  "abstractCertifiedStops": 3462,
  "boundaryKeyControls": 1,
  "targetedWidenedOnly": 1
}
