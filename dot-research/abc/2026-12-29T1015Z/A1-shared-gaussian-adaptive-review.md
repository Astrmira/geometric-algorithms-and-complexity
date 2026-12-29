# A1 | Shared Gaussian query uncertainty: active-covariance rotation, adaptive exact comparison reuse and rigorous full-path risk

This addresses the v5 A1 frontier on covariance-driven rotations, bit precision and exact-review thresholds. The main-branch note 249 already gives a general margin/union certificate on fixed paths and warns that it does not control post-divergence reunion. Here the noise is a single actual shared Gaussian query perturbation, and numerical comparison measurements are reused across search states by exact Gaussian conditioning. The result bounds the probability of any incorrect committed action over the whole adaptive run, not independent per-state or per-visit noise. It is a theoretical certificate; no claim about empirical recall on a real embedding collection is made.

Use the ordinary fixed directed greedy navigation policy with exact stored sites p_i, closed candidate neighborhoods H_v, and static distinct tie priorities. As before either lexicographic action or strictly scalar-improving move/stop policy is allowed. A candidate's relevant score is

    s_i(q)=||p_i||²−2 p_i·q,

since the omitted ||q||² is common. A physical query q has a Gaussian conditional law N(μ,Σ), possibly singular, given its initially observed (e.g. retained low-rank linear) features. The noise is fixed for the entire search. The initial covariance is a given calibrated distributional hypothesis, not automatically inferred from a quantizer. Exact **numerical** score differences can be requested; sign-only answers or rounded observations do not have the same posterior rank property.

## 1. Bias-uniform sign disagreement under linear rank compression

Whiten the uncertain query part q=μ+L g with standard Gaussian g in its nonzero latent covariance rank. Each local comparison is c+a·g with its actual intercept c and normal a=Lᵀell. Observe exactly the projection Pg of g onto an arbitrary fixed rank-r orthogonal subspace P. The projected comparison is c+a·Pg; the omitted comparison term is a·(I−P)g. Retained and omitted terms are independent centered Gaussians, with variances

    σ_L²=||Pa||²,   σ_T²=||(I−P)a||².

At a retained value, if projected comparison equals c+X, the probability of opposite full sign (with static tie convention if a permanent projected tie) is

    Φ(−|c+X|/σ_T),

for σ_T>0, X∼N(0,σ_L²). Thus for every possible intercept c its unconditional disagreement probability is at most the zero-intercept one. Indeed z↦Φ(−|z|/σ_T) is a nonnegative symmetric decreasing function; by layer cake its Gaussian convolution is a nonnegative combination of probabilities that c+X lies in a centered interval, each maximized at c=0. For σ_L=0 the same statement follows directly; a constant zero projected comparison with positive omitted variance has disagreement probability exactly one half relative to either fixed tie sign. For σ_T=0 there is no disagreement.

At c=0 (σ_L+σ_T>0), write the two independent normalized terms as isotropic R² Gaussian coordinates. Their direction is uniform, and the two halfplane-sign disagreements subtend total angle twice θ=arctan(σ_T/σ_L). Therefore the exact homogenous mismatch probability, and a **uniform upper bound over arbitrary biases**, is

    Pr[mismatch] ≤ θ/π
                 = arcsin(σ_T/sqrt(σ_L²+σ_T²))/π
                 ≤ (1/2) ||(I−P)a||/||a||.

The last inequality holds because arcsin is convex on [0,1], below its endpoint chord. Permanent actual comparison normals a=0 are excluded from normalization and have no error. This proof uses exact Gaussian geometry and not a union bound; it is tight at zero bias before the last chord inequality.

**Comparison-weighted rotation.** For a finite set C of local comparison occurrences with nonnegative weights w_c and nonzero latent normals a_c, define

    H = sum_{c∈C} w_c (a_c a_cᵀ)/||a_c||²,
    W = sum_{c∈C} w_c.

Then the expected weighted sign mismatch count satisfies the certified bound

    sum_c w_c Pr[mismatch_c]
      ≤ (1/2) sum_c w_c sqrt(ρ_c)
      ≤ (1/2) sqrt(W · tr((I−P)H)),
      ρ_c = ||(I−P)a_c||²/||a_c||².

No independence between different comparisons is assumed. The second inequality is Cauchy–Schwarz. Rank-r orthogonal projection onto the top eigenvectors of **comparison-normal Gram H**, rather than the raw query covariance, minimizes this last certified expression: maximizing tr(PH) is the standard Ky Fan eigenvalue variational principle, obtained by diagonalizing H and noting that the diagonal entries of P in that basis lie in [0,1] and sum to r. Exact linear measurements of the whitened Gaussian have orthogonal projection onto their row span as posterior mean, so this is optimal among such fixed-rank exact linear observation schemes for that normalized quadratic-tail certificate. If one chose comparison weights as generic importance scores, this is *not* a theorem of optimal actual sign error, optimal terminal recall or an optimal subset of physical comparison probes. With all local occurrences weighted one, a union bound gives an upper bound on probability of any comparison mismatch anywhere, but often overcounts unreachable states.

More generally for unnormalized weighted residual score variance J=sum w_i ell_iᵀΣell_i, a new exact scalar observation ellᵀq reduces it by

    Δ(ell) = (ellᵀΣ H0 Σell)/(ellᵀΣell),
    H0=sum_i w_i ell_i ell_iᵀ,

provided the denominator is positive. This follows immediately from the covariance rank-one update below. It is a cheap algebraic acquisition score among actual allowable comparison probes; a greedy sequence maximizing it is not asserted globally optimal among discrete choices. With arbitrary linear measurements in the whitened space and a fixed count, the top-eigenspace construction attains the minimum possible static quadratic-tail certificate; an adaptive choice of directions cannot beat that fixed-rank static trace bound pathwise, since each realized posterior covariance is the orthogonal residual of a subspace of the same rank. Adaptive measurement can still greatly benefit a **realized path**, because relevance and margins differ while the fixed weighted trace objective does not.

**Strict two-site covariance counterexample.** Let stations (0,−1),(0,1) be linked bidirectionally, start at the first, and tie favor it. This is a strictly navigable graph. Query (M g₁,g₂) with independent standard normals, M>1. Raw rank-one covariance PCA retains x variation, but every comparison normal points along y, so the projected query is tied and terminates at the first station. True query terminates at the second exactly when g₂>0, yielding probability 1/2 of terminal error. Retaining y instead gives the exact action and terminal always, despite y having variance 1 versus x variance M². Thus high raw explained variance is not a certificate of search stability; the local comparison span matters.

## 2. Conditional certificate on a concrete projected path

Before adaptive exact review, for a fixed retained observation Pg the entire projected path is deterministic. At any of its states let j denote the projected lex minimum. To certify a projected move, compare j to each other candidate, including current, with the assigned tie/strict-decrease rule. To certify a projected stop under strict scalar policy, compare current to all possible improving candidates (not an arbitrary priority winner tied to current). If the projected margin of each required comparison is m≥0 and its conditional omitted standard deviation is σ, its probability of violation is at most Φ(−m/σ) (a zero σ is handled deterministically). Up to the first divergence, the actual run visits exactly this projected path, so a union bound on just these required comparisons, **conditional on the retained observation**, gives a valid path divergence upper bound. The omitted Gaussian is independent of the retained observation for an exact orthogonal Gaussian projection. This costs a scan of the projected visited neighborhoods rather than every comparison in the graph; it need not bound the actual path's length or terminal error conditional on divergence without additional information. The following adaptive theorem instead controls correctness of the entire run.

## 3. Exact numerical review with adaptive shared posterior and rank cap

Let A be the matrix of all local numerical comparison normals ellᵀ (one for each local unordered candidate pair, offsets omitted). The initial uncertain **active comparison rank** is

    r_unc = rank(A Σ₀ Aᵀ).

It can be zero even when the ambient query has large uncertainty. We give an adaptive algorithm which, for any prescribed global risk tolerance δ in (0,1/2), returns the correct actual deterministic search path with probability at least 1−δ, while making at most r_unc informative exact numerical comparison requests on every run. In particular setting a sufficiently stringent threshold cannot lead to an unbounded number of independent score reviews per visited state. The path guarantee implies the terminal label and every derived divergence/reunion statistic on the correct run.

### Gaussian conditioning and information rank

When observe an **exact scalar** ellᵀq from any active comparison with positive conditional variance v=ellᵀΣell, subtract its currently predicted mean and update

    μ' = μ + Σell (observed−ellᵀμ)/v,
    Σ' = Σ − Σell ellᵀΣ/v.

The conditional distribution remains Gaussian. This holds even when which comparison is requested is chosen adaptively as a deterministic function of previously observed numerical values and given initial retained features: at a realized history the selected index carries no additional unobserved information beyond that history. The posterior has conditioned on exactly those realized linear measurements; repeat the standard Gaussian conditional identity inductively. Singular covariance is allowed (zero-variance comparisons are already exactly known and need no request). The argument does not treat a sign, quantized bin or noisy approximate measurement as an exact Gaussian linear value.

Writing active covariance C=AΣAᵀ, observing comparison coordinate j with C_jj>0 changes

    C' = C − C e_j e_jᵀ C / C_jj.

If C=BBᵀ with full-column-rank B, this removes the one-dimensional projection onto the nonzero j-th row of B. Hence rank C' = rank C−1 **exactly**. Previously observed comparisons retain zero conditional variance and their correct numerical value. It follows that at most r_unc informative numerical probes may ever be made, across *all* visited nodes, repeated states and even an exact fallback. When active rank reaches zero all pair differences are known exactly; one does not need to determine the query component orthogonal to the comparison span. A queried numerical difference can be obtained from two exact scores or distances, preserving a 2r_unc call upper bound if only separate exact scores are available (reuse cached values where possible).

### The state certification loop

At the present state compute posterior mean scores of every candidate in its closed neighborhood and choose their lex minimum j. For each i≠j the predicted nonnegative margin is
    
    m_i= E[s_i(q)−s_j(q) | history] ≥ 0,

and conditional variance is σ_i²=(ell_ij)ᵀΣ ell_ij for that comparison vector. A positive variance comparison has exact conditional probability Φ(−m_i/σ_i) that i strictly beats j (ties then have probability zero). A zero variance comparison is deterministically ordered, including permanent ties and static priority. Since j is the mean lex minimum, it contributes zero risk.

Fix a step's nonnegative risk budget δ_step, with total across committed actions pathwise at most δ, for example δ/n for the first n commits. Sum the positive-variance comparison tails. If the sum ≤δ_step, commit the posterior mean lex winner (with the actual stopping rule). For scalar-strict policy, if j is not current but the mean difference to the current station is tied, then either variance is zero and one stops exactly, or variance is positive and its contribution 1/2 prevents certification under δ_step<1/2. Thus no uncertain scalar tie is declared a deterministic stop. If j is current, actual lex correctness implies correct scalar stop (the union certificate can be conservative if some other candidate ties with better priority). If mean j strictly improves current, actual lex correctness implies actual strict improvement almost surely except deterministic ties handled above. Consequently the committed action differs from actual optimal action with conditional probability at most the certified sum ≤δ_step under either policy.

If the sum exceeds δ_step, request an informative exact comparison (e.g. the largest-risk comparison with j), update shared posterior as above, recompute mean scores/margins and repeat. The choice of comparison does not affect correctness of the certificate, provided it truly has positive conditional variance; variance-zero comparisons never need a request. A positive uncertified risk ensures at least one such comparison exists. The loop always finishes: each request reduces active rank, and at zero rank the state is known exactly. No independence assumption on candidate comparison outcomes is made; the risk sum is just a valid union bound.

### Global path guarantee and fallback

Conditional on the entire history up to a committed action, the posterior is exact and its action error probability ≤δ_step. Let E_j be the failure event of the j-th committed action, with the history-dependent budget and the event that this action is actually reached. The tower property and union bound give

    Pr(some E_j before completion)
       ≤ E[sum_{committed j} δ_j] ≤ δ.

This argument remains valid when visited states, verification choices and budgets depend on previously revealed query values. It is not a union bound over a path assumed independent of the unobserved residual; the conditional history accounts for those choices.

If all actions are correct, strict lex/scalar descent makes the path simple and finite, with at most n vertices. To guarantee termination even on a wrong tentative branch, detect a repeated state or an attempt to exceed n committed moves. In that case query any remaining informative active comparisons until their rank is zero, restart exact search at the original source using the now-exact comparison differences, and return that actual path. This fallback cannot exceed the global rank bound because all earlier shared information is retained. A path verified without the fallback is correct except on the event just bounded; a fallback result itself is exact. Thus the algorithm's total number of informative exact probes is deterministically ≤r_unc even if its probabilistic risk certificate on a particular realized query fails, and the full returned path is correct with probability ≥1−δ.

The implementation can choose δ_j=δ/n or any history-adapted sequence with a pathwise budget; it is not necessary to assume an upper bound on expected path length. It should retain linear algebra in an active basis or PSD factor for the uncertain comparison span rather than materializing an ambient dense covariance if d is large. The theorem bounds expensive numerical comparison calls, not all matrix arithmetic. At δ=0 one may simply request all remaining independent comparisons and recover the exact path.

## 4. Precision thresholds and limitations

With exact posterior parameters a sufficient per-state rule is to require, for every still-random comparison with the tentative winner,

    m_i / σ_i ≥ sqrt(2 ln(k/δ_step)),

where k bounds the number of those comparisons. Then the elementary Gaussian upper tail Φ(−a)≤(1/2)e^{−a²/2} (a≥0) makes their sum ≤δ_step. A more economical implementation tests the actual sum of individual tails instead. Deterministic zero-variance comparisons receive exact comparison/tie treatment. If posterior parameters are **numerically** approximated with certified intervals, use a nonnegative lower bound m_i^- on the posterior mean gap and an upper bound σ_i^+ on standard deviation, comparing the tentative winner consistently with those gap certificates. The same tail bound is conservative whenever m_i^-≥0; if sign cannot even be certified use unit risk or request exact review. A comparison with numerically unresolved zero variance is not declared exact without checking it. This is a concrete bit-width/review-margin threshold that respects the shared covariance law.

A fully rational conservative implementation can replace Gaussian tails by Cantelli's inequality
    
    Pr[i beats j] ≤ σ_i²/(σ_i²+m_i²)   (m_i≥0),

for positive variance, with zero-risk exact known comparisons. The same risk proof then holds under the stated Gaussian posterior. Cantelli merely avoids numerical normal-CDF integration; it is weaker and changes review counts. If the observations are rounded bins or signs rather than exact scalar values, the Gaussian-posterior/rank-drop theorem does not follow: conditioning on such inequalities generally produces a truncated or non-Gaussian residual, and new machinery is required. Numerical-rounding safeguards for computed exact-model parameters do not justify modeling a genuinely quantized observation as exact. Likewise we make no claim that a user's physical query noise truly has this covariance distribution, or that the search graph's neighbors are an exact nearest-neighbor index.

## 5. Independent exact algebraic controls

The standalone replay uses rational BigInt arithmetic throughout, inclusive of a conservative exact Cantelli certificate (rather than floating Gaussian CDF). On deterministic latent-vector fixtures it simulates the full actual greedy trace and the adaptive verifier's exact numerical probes. At each probe it independently recomputes the active comparison covariance rank (via rank of AΣ), verifies it drops by one, and checks every previously observed numerical value and its zero-variance identity against the new posterior. Each final path is compared with direct full-query scoring. Fixtures include low and dense shared covariance directions, nonzero initial means, both stopping policies, and arbitrary directed graphs. The finite deterministic latent vectors are **not** samples asserted to estimate a Gaussian failure probability.

150 banks × two policies gave 300 paths agreeing with direct scoring, of which 100 required zero probes. Informative measurements totaled 428 versus initial active ranks summing to 780, with largest per-path count six (largest active rank six). All 428 rank-drop checks and 772 prior-observation identities pass. There were 542 committed actions, 296 needing no new comparison at that state, 246 with posterior updates; 1,098 exact zero-variance comparison checks and 110 runs exhausting active rank. Fallback did not arise on these small ordinary fixtures; the stopping/restart guarantee is proved independently.

An explicit two-station fixture also forces a **pointwise wrong answer despite a valid low-probability certificate**: start negative, predicted q_y=−1, posterior σ_y=1/1000, true latent residual +2. The verifier certifies without measurement (its risk bound is tiny), but actual q_y=1 gives the other terminal. This deterministic extreme latent value is within Gaussian support and demonstrates the necessary distinction between probabilistic path correctness and worst-case pointwise correctness. The proof promises an overall error probability, not immunity to tails. The two-site raw-vs-comparison PCA example above separately gives exact half versus zero terminal error under the specified law, analytically, not by fitting samples.