# A1 / ANN: budgeted auxiliary anchor reads keep the original 2× independent-certificate guarantee

## Purpose and model

The joint residual-difference closure packet established a real limitation: if two candidates have wide independent score intervals, reading a cheap third metadata anchor may prove their ordering without reading either compared endpoint. An ordinary two-endpoint interval-witness scheduler therefore need not be competitive against the stronger joint-information optimum.

We cannot change that denominator without a new theorem. Here we instead give a safe way to exploit such cheap third-site/other-anchor reads, or other informative revealed precision actions, **without increasing the established worst-case factor two relative to the independent semantic prefix certificate** of the progressive precision packet. The auxiliary choices may be arbitrary heuristics using the available metadata, so an implementation can try residual-cluster representatives or other third anchors when their costs are small. The proof is additive cost accounting; it is not a bound on real-world batch latency.

All previous interval/semantic request conventions remain. Incremental precision actions have positive known costs, purchased actions form prefixes, exact cache is permanent for the query. Joint interval closure and extra valid geometric comparisons can be used for free certification. The benchmark OPT_ind is the minimum causal semantic prefix certificate under the *independent* per-site level intervals (plus mandated levels), without cross-site constraints. Every interval witness charge below is valid against that benchmark. The actual algorithm may use the stronger information to avoid purchasing a witness, which is precisely the point.

## 1. Credit invariant

For every not-yet-purchased precision action A maintain a nondecreasing credit b_A≤c_A, initially zero. Let

    Z = cumulative sum of all valid pair/singleton witness dual charges,
    C = total actual cost of all purchased actions,
    L = sum of current credits on all UNPURCHASED actions.

Maintain the invariant

    C + L ≤ 2 Z.                                            (1)

The available side-read budget (slack) is S=2Z−C−L≥0. All quantities include both ordinary and auxiliary paid actions and all accumulated charges. Previously paid actions no longer contribute to L.

At an unresolved request, select an ordinary valid witness using the independent-interval semantic scheduler (or using sound joint-tightened marginals, as justified in the closure packet). A two-action witness adds Δ=min(c_A−b_A,c_B−b_B) to each action and Δ to Z. This increments L by 2Δ and leaves slack unchanged. A compulsory singleton witness adds Δ=c_A−b_A to that action and Δ to Z, increasing slack by Δ. These may be zero when an action already saturated but was deferred; omit a zero record. Every positive charge is valid for every independent offline certificate's purchased prefix set, exactly as before.

At this point an action may have become saturated without yet being purchased. We permit delaying its read while trying auxiliary actions. This is the only change to the original immediate-saturation routine. A normal saturated purchase transfers c_A=b_A from L to C, preserving (1).

**Auxiliary purchase rule.** At any time select any *revealed, next-in-prefix* action A (including a noncandidate metadata anchor) and purchase it, even if not saturated, provided

    c_A−b_A ≤ S.

This increases C by c_A and reduces L by b_A, so (1) still holds. It requires no new witness claim about A. Update all known interval/correlation facts; if the current semantic request is now certified, return its exact answer and leave any pending saturated witness action unpaid for possible future use. If it is still ambiguous, recompute the relevant witness. If auxiliary reads are unavailable/inconclusive, purchase a saturated current witness action ordinarily. That read is always legal with zero additional slack. Choose a policy that makes at least one new purchased-action step whenever an unresolved request is looped (free certification can instead terminate it), so every request terminates as all levels are finite.

A mandatory precision action either was purchased already or can be handled by its original valid singleton charge then an ordinary saturated purchase. Auxiliary access does not remove any mandatory certificate requirement. For any optional auxiliary use, its cost is budgeted; arbitrary side reads without this test are not allowed by the theorem.

## 2. Exact trace and competitive cost

Every returned semantic answer is certified by valid score information or eventually by exact keys. The deterministic reference semantic trace is unchanged, including graph expansions, frontier/accepted decisions, termination and final output. Nothing here requires a third-site conjecture to be correct: a read only helps if the ensuing valid constraints actually certify an answer.

Each positive witness charge remains a valid constraint against every independent semantic certificate. Credits on an action never exceed its assigned cost and stop when it is bought. For any offline independent prefix certificate, at least one next-in-prefix action of each charged pair, and each charged singleton, belongs to the certificate. Summing its incident credit bounds gives

    Z ≤ OPT_ind.

This does not assume that auxiliary actions themselves appear in an optimum. By invariant (1) at the end, since L≥0,

    C ≤ C+L ≤ 2 Z ≤ 2 OPT_ind.

Thus arbitrary useful budgeted auxiliary purchases preserve the original factor two. Deferred saturated actions need not be read: their unused credits count in L, and the guarantee already reserves those credits in case they are subsequently needed. The proof covers already saturated zero-charge witnesses, because their purchase merely transfers accounted credit.

A looser version can allow C+L≤(2+λ)Z to finance more aggressive side reads and obtain a (2+λ)-factor read bound, since each pair/singleton charge still preserves that invariant for λ≥0. The strict factor-two version above is sufficient for the concrete improvement below.

## 3. Actual low-bit Euclidean control: skip a huge witness read using a cheap third anchor

Use the real third-site example from the difference-closure packet. Query q=(1008,0), candidate sites a=(1028,0), b=(1040,0), auxiliary revealed site c=(1060,0). Coarse quantization step 16 and exact norm metadata give squared scores

    f=(400,1024,2704),   shat=(8464,1024,10768).

Residuals for a,c are the same (4,0); store just a–c edge d=0. Site b is on grid and its cheap score is exact. Initially the scores consistent with the joint constraints do not certify a before b: the exact joint upper of f_a−f_b is 15504. Let exact read costs be M for a, arbitrary positive for the already-exact b, and 1 for c, with M≥1.

A minimum request on {a,b} has a compulsory independent witness to read a (because b is exact and a's interval overlaps). The routine records singleton credit M on a: Z=M,L=M,C=0, so slack S=M. But rather than paying the saturated expensive a, the auxiliary rule permits purchase of c at cost 1. Since residuals of a,c are exactly equal, its read reveals the residual of a, and the exact joint upper of f_a−f_b becomes −624. Return a with no paid read of a or b.

The actual cost is 1, with C+L=1+M≤2M, so the factor-two bound holds. It saves the entire M-cost candidate fetch on this real geometry. The independent offline optimum is M, while the joint optimum is 1. This example does not establish competitiveness relative to arbitrary joint optima; it shows that the safe side-read budget can exploit one.

A practical heuristic might prioritize a cheap revealed anchor whose residual metadata paths to ambiguous candidates are small and whose exact value would tighten the propagated marginals. An action is attempted only within the slack; if it fails to resolve the request, the reserved ordinary witness can still be bought. Therefore unsuccessful exploratory side reads need not destroy the independent-certificate guarantee. Query-time closure cost and actual data-fetch patterns need separate measurement.

## 4. Independent replay

The companion replay uses the actual quantized integer coordinates above, checks their real norms and residuals, verifies all joint comparison bounds by the exact difference-constraint formula, and checks the budget invariant for several candidate cost ratios. It also exhaustively tests abstract valid sequences of pair/singleton credits and arbitrary side purchases, independently summing certificate costs by every valid prefix mask. A failing auxiliary-anchor example explicitly verifies that the pending saturated purchase remains affordable after an unhelpful side read. The theorem follows from invariant (1), not from the finite tests.

### Pending saturation and independent replay results

A deferred saturation is not a blocker: on a new unresolved request encountering it, the witness has Δ=0, but the saturated action remains a legal ordinary purchase of zero *additional slack*, so the scheduler must buy it unless it actually buys an auxiliary action or already certifies the request. Treating Δ=0 as a reason to wait without a purchase/certification is forbidden. Thus finite action-count termination holds even when side reads fail. This uses the pending credit only for accounting; it never pretends the unpaid action's value is known.

Run `node A1-budgeted-auxiliary-anchor-recheck-replay.js`; compare compact JSON. 16,270 exact assertions. Four real low-bit third-anchor successes with candidate cost M=1,4,100,1000 have joint upper bound 15504→−624 and total paid cost 1, leaving the expensive witness pending. Four corresponding deliberate no-metadata failures still buy the original saturated witness after the unhelpful side read, cost M+1≤2M. The replay also constructs a two-request physical revisit: q=(1008,0), a=(1028,0), first competitor b=(1088,0), cheap c=(1059,0), second competitor d=(1040,0). The a–c residual difference bound is nonzero. Reading c changes the first comparison's upper from 10128→−1968 (certified); the next a–d comparison still has upper 3408, so the same pending saturated a is encountered again, Δ=0, and is directly purchased, producing total cost 101 vs independent optimum 100. This directly guards against a zero-charge infinite loop. Across 160 additional abstract valid-accounting banks, 58,246 prefix vectors are exhaustively enumerated against all witness-charge constraints, 414 arbitrary budgeted auxiliary purchases and 15 zero-credit revisits are checked. These abstract accounting banks test the invariant, not physical query geometry; the exact low-bit coordinate controls are separate.
