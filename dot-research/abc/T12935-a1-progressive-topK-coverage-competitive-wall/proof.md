# Progressive score refinement: exact offline certificate and sharp deterministic online ratio

A quantized ANN system may refine score intervals in stages rather than paying once for an exact score. This changes the competition between an online policy and an omniscient information certificate. This packet studies the independently completable, fixed-path progressive model; it does not assume actual storage-layer costs of a specific product.

## 1. Model

For each label i, initial interval I_i(0)=[l_i(0),u_i(0)] is known. The actual instance determines a sequence of nested intervals I_i(j), j=0,...,m_i, all containing the true score g_i, and terminal interval I_i(m_i)={g_i}. Only the next interval can be obtained by paying its positive increment cost c_i(j) (j=1,...,m_i). We assume the finite terminal stage m_i and its full cumulative acquisition cost are known in advance, and nonterminal stages are not considered exact outputs (in particular one may assume nondegenerate nonterminal intervals). The actual intermediate interval values are initially unknown; a revealed path prefix is valid information. Any true-score vector within the current independent intervals is considered a possible completion for certification, with no extra hidden correlation information inferred from the path beyond revealed intervals. All actions for a label are prefixes of its fixed actual refinement path. Different algorithms on the same instance receive the same response for the same label/stage.

Let C_i(j)=Σ_{a≤j} c_i(a), C_i(0)=0. The exact output acquisition cost is e_i=C_i(m_i). Scores use fixed-ID ties, with L_i(j)=(l_i(j),ID_i), g_i^*=(g_i,ID_i). Require at least L exact-acquired labels in true top K, 1≤L≤K≤n.

At a state with stage j_i per label and exact-acquired set E={i:j_i=m_i}, let t be the L-th lowest exact key in E when defined. The state certifies iff

    L + #{i∉E:L_i(j_i)<t} ≤ K.                 (1)

As before, put all not-exact labels at their current lower endpoints to realize the worst rank of the L-th exact label. Thus revealing more stages cannot destroy a certificate; when all stages are done, certification holds. The offline benchmark knows full realized paths and costs in advance, but must pay for chosen prefixes whose revealed information certifies under (1).

## 2. Exact minimum-cost offline certificate

Enumerate each possible t=g_h^* as the L-th exactly acquired key. Define

    A_h={i:g_i^*<t},
    B_h={i:L_i(0)≤t},
    C_h={i:L_i(0)≤t<g_i^*}.

Every A_h label and h lie in B_h, because original lower endpoints are valid. B_h is the disjoint union A_h ∪ {h} ∪ C_h. For i∈C_h define the exclusion cost

    x_i(t)=C_i(min{j:L_i(j)>t}).

The minimum exists since terminal exact key g_i^*>t; it is positive as L_i(0)≤t. To prove label i cannot precede threshold t, this is the cheapest prefix acquisition sufficient (exact terminal may or may not be needed).

For fixed threshold h, an optimal certificate can be chosen in exactly this form:

- fully acquire h;
- fully acquire L−1 labels from A_h (the ones whose exact scores precede h);
- among C_h, acquire enough prefixes to increase their lower keys above t, at their exclusion costs x_i(t);
- no acquisitions of any other labels.

Indeed any label with true key<t that is not among the L exact outputs cannot be proven greater than t by any intermediate acquisition, so paid but not-exact stages on it do not help condition (1). A true-larger label can contribute only by being known higher than t; it never aids the first L exact outputs, and if acquired beyond its first stage with lower key>t that extra cost is needless. Labels initially lower>t are already known higher. Consequently all acquisitions not of the displayed form can be removed without losing threshold or certification.

The L chosen exact outputs account for L labels of B_h. Unresolved labels in B_h not acquired as such outputs or exclusions appear as possible earlier nonexact labels in (1). We must exclude at least

    d_h=max(0,|B_h|−K)

labels from C_h. All keys are distinct by ID, so equality between h's threshold and another label's lower key is impossible; the ≤ notation in B_h only includes h where needed. The weighted minimum for threshold h is therefore

    e_h + sum_{L−1 cheapest i∈A_h} e_i
        + sum_{d_h cheapest i∈C_h} x_i(t),

infeasible if either quota lacks enough labels. Taking minimum over h gives the global exact offline optimum for actual progressive intervals. This generalizes the one-read formula by replacing non-output candidate exact acquisition with its true threshold-specific first sufficient refinement cost. A straightforward algorithm, knowing realized paths, evaluates crossing levels and sorts candidates for each h. We make no claim of O(n log n) maintenance here, because exclusion costs vary with threshold and stage events. The paths are offline oracle data, not known by the online policy.

## 3. Sharp online upper: k=K−L+1 credit witness

Set k=K−L+1. At any noncertified state, order labels that are not yet exactly acquired by their CURRENT lower keys L_i(j_i); let W be the first k or all if fewer. Apply the same equal-credit method as the deterministic one-read theorem, now to each label's currently available next stage action:

- each next stage carries a credit initialized at zero when available;
- increase credits uniformly for W's next actions by δ until at least one reaches its positive cost;
- perform funded actions (testing (1) after each), retaining credits on other available unexecuted actions; a newly available stage begins with credit zero;
- stop immediately when certified.

There is always a next action if not certified; each increment pays for at least one new stage, so this terminates.

Fix an actual optimal offline progressive certificate in the form just proved, with threshold t and chosen terminal/prefix levels j_i^*. If the current level j_i≥j_i^* for every label, monotonicity of revealed interval information and exact acquisition implies certification already. At a noncertified state, some label is BEHIND this optimum level. All behind labels are nonexact and have current lower≤t:

- if the offline acquisition is an exact output, its true key≤t and all current lower keys≤true;
- if it is a non-output exclusion, the offline level is the first with lower>t, and any earlier level has lower≤t.

Take the earliest current lower-key label i among all behind labels. Any nonexact label j preceding it has lower≤t and is not behind. If j were an offline exact output it would now be exact (contradiction). If j were an offline exclusion, its current lower would already be >t by nesting (contradiction). Therefore j is one of the unresolved originally low-lower labels left by the optimum. By its certification at most K−L=k−1 such labels exist. It follows that the first k current nonexact labels W always contains a behind label, whose available next action is among the paid stage prefixes of this optimum.

During every uniform credit increment δ, credits on actual offline-required actions grow by at least δ. Over the execution their sum cannot exceed OPT, since each action's credit is capped at its actual cost, and an action cannot be charged again after execution. Therefore Σδ≤OPT; total assigned credits at most kΣδ; actual paid action cost at most assigned credits. The policy has deterministic competitive ratio k under arbitrary positive stage costs known before execution. It does not know which label is behind optimum or the optimum threshold.

This proof is valid for nested correlated stage responses on each fixed actual path, so long as the score completion certificate is the independent interval condition (1). It does not assume stage improvements are linear, or that lower endpoints strictly increase at every paid step.

## 4. Matching progressive lower for every K<n

Suppose d=n−K≥1, k=K−L+1. We exhibit a two-level positive-cost family whose best ratio supremum is k, even when one-stage exact-read competitiveness could be much smaller.

Create three types of labels, with total count L+(d−1)+k=n:

1. L cheap-output labels with true score0, initial interval [−1/4,1/4], a single terminal exact acquisition of cost ε>0.
2. d−1 already-safe labels with initial interval [2,3], true score2, terminal exact acquisition cost M.
3. k target labels with initial interval [−1,1]. Their first nonterminal refinement costs one, and their terminal exact refinement costs M. Exactly ONE rare target has true score1 and first refined interval [1/2,1]. Every other target has true score−1 and first refined interval [−1,−1/2].

Choose M>k (can be as large as desired). All initial and nonterminal intervals are nondegenerate, nested, and contain their actual scores. Stage costs and terminal lengths are known to the policy; only the rare target identity is unknown. Use an adversary for a deterministic policy that answers the first k−1 target refinements as the low-score type, and the last distinct target's refinement as the rare high-score type. If the policy stops before refining every target, choose rare among the unrefined ones consistently. All cheap-output and already-safe label responses are fixed.

If the policy ever pays one expensive terminal M stage before certifying, its cost is already >k; this cannot beat the target lower. Otherwise its only exactly acquired labels are cheap outputs. To certify L labels, it must read all L cheap outputs, and threshold t is the last of their true score0 keys. The d−1 already-safe labels are known after t. Unless a rare high target refinement has been seen, every target has current lower<0, whether unrefined or revealed low type. There remain k possible earlier nonexact labels, making L+k=K+1>K, so (1) fails. Thus every correct such policy must find the rare target, requiring all k first refinements under this adversarial response order.

The actual offline certificate reads all L cheap outputs plus only the rare target's first refinement, at cost Lε+1; this leaves exactly K−L=k−1 unresolved possible earlier labels and certifies. The online deterministic cost is at least k (or M>k). As ε↓0 the ratio is at least k in supremum. Combined with the upper, the optimal deterministic worst-case competitive ratio for this progressive model is exactly K−L+1 for every K<n.

For K=n no order filtering is needed: just exactly acquire the globally cheapest L full terminal paths (full costs known). This is optimal for every instance, ratio1. The separate weighted one-read theorem has ratio min(K−L+1,n−K+1); the difference is real, because the progressive offline certificate may cheaply refine a hidden non-output exclusion while fully acquiring arbitrary other labels is extremely expensive. In particular for K=n−1 and L=1 the one-read ratio is at most2, but two-stage refinements create a ratio as high as n−1. More information per label can reduce the offline absolute cost while increasing the worst-case online/offline gap.

## 5. Scope

All bounds use the exact score-key interval information, additive positive acquisition-stage costs and robust independent score completion. The offline algorithm is an information-certificate benchmark, not an implementable omniscient ANN route. The deterministic lower does not establish a matching weighted randomized ratio; for a uniformly rare target it immediately gives the usual (k+1)/2 expected-search lower in this constructed subclass as ε→0 and expensive M→∞, but no universal randomized optimality claim. The result is about cost of guaranteed partial recall certificates, not the earlier fixed-transcript preservation problem, wall-clock latency, page coalescing or score correlation in a deployed index.
