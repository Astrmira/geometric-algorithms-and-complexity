# Actual lopsided biased product laws by relative-entropy geometric programming, exact resampling certificate, and uniform-reference obstruction
Date: 2026-12-27. C3. Global convex acquisition of genuinely biased independent block laws jointly with actual cluster-expansion parameters for a FIXED reference law. Distinct from testing a given uniform/independent response menu. Includes rigorous exact verification/resampling scope and a strict actual linear balanced exact-five YES family obstructing the uniform-reference convex program. No generic favorable reference, LLL regime, fixed-gap solver, or NP inclusion.

## 1. Actual independent block response law and safe resampling graph

Assume a true finite block-state representation of an ordinary source. Each block i has its actual finite state menu S_i, every selected collection of one state per block gives a genuine physical root assignment and verified internal/private-row completion. For example disjoint real root regions with all their internal clauses true suffice. More general independent response charts may be used only after their real global backfill/ownership has been verified. This does not apply to arbitrary overlapping copies whose independently selected states may be mutually inconsistent.

Let the retained actual exterior source rows be the bad-event IDs. For each such row r and each involved block i, define D_ir⊆S_i as those actual states making EVERY literal contributed by that block to r false. Thus the event of physical row r being false is EXACTLY the conjunction that each involved block state lies in its D_ir. This remains true when more than one actual literal belongs to the same block. A D equal to empty makes the row always true, so discard its never-occurring bad event. A D equal to the whole menu is no restriction and may be omitted from the event scope. Constant events requiring nothing (always false rows) rule out a full exact solution within the supplied product-state chart; no claim of general original NO unless that chart is complete for true targets. Every other event has at most three involved blocks for proper OR3.

For strictly positive normalized block probabilities q_i(s), sample independently across blocks. The exact event probability is
  p_r(q)= product over i involved in r of Σ_{s∈D_ir} q_i(s).
Define a symmetric safe lopsided resampling graph G on these actual event IDs: two events are adjacent if they share any involved block for which their bad-state restriction sets are DIFFERENT. If two events share a block with identical D sets, that alone gives no edge. In the single-root Bernoulli special case, distinct false literal signs give opposite singleton D sets and hence an edge, while same-sign occurrences give equal D sets. For arbitrary menus do not assume that merely overlapping D sets imply safe nonadjacency. One may add extra edges or use any independently verified safe graph.

This graph has the necessary resampling-oracle properties for the product model. Resample an occurring event r by drawing every involved block independently from its original q_i, leaving all other blocks unchanged. Under the product measure conditioned on E_r, the involved block states are independently conditioned on their D_ir and the untouched blocks retain their independent original distribution; resampling removes all conditioning, giving exactly the original product law (R1). If another event s is a nonneighbor of r and was false as an event (meaning physical row s was satisfied), all shared blocks have identical D restrictions. Since r occurred, those common restrictions were already met. Therefore s must have failed its bad-event test on at least one UNTOUCHED block, which stays unchanged; resampling r cannot cause s newly to occur (R2). Both statements use actual state sets, not pairwise correlation surrogates. Sampling the product and checking which actual rows are false are explicit finite operations. The safe graph may be produced from actual D menus mechanically.

For each actual event r define the cluster-expansion polynomial
  Psi_r(mu)= Σ_{J independent in induced G[Gamma^+(r)]} product_{j∈J} mu_j,
where Gamma^+(r) is closed event neighborhood and the empty independent set contributes one. These polynomials are genuinely positive-coefficient finite sums on the chosen safe resampling graph. For bounded actual event degree one may enumerate all subsets and check independence (single-root exact-five proper graph degree at most nine); more general block charts require a manageable verified polynomial representation or oracle. Do not claim enumeration polynomial in arbitrary unbounded block neighborhood size.

Primary classical resampling result: Harvey and Vondrak, An Algorithmic Proof of the Lovasz Local Lemma via Resampling Oracles, arXiv:1504.02044v3, https://arxiv.org/pdf/1504.02044, Section 1.1.1 (R1,R2) and Theorems 1.3, 5.44. If the actual probabilities satisfy p_r Ψ_r(mu)≤mu_r for positive mu, MaximalSetResample finds a state avoiding all events with the stated theorem's complexity. In particular with common slack epsilon∈(0,1), (1+epsilon)p_r Ψ_r≤mu_r, Theorem 5.44 gives except probability e^(−t) at most
  (2/epsilon) [ Σ_r ln(1+mu_r) + t ]
resampling calls. Hence inverse-polynomial slack and polynomial encoded log-size imply polynomially bounded randomized search. Use that actual sequential/maximal independent event resampling procedure, not an arbitrary unproved asynchronous dynamics. After resampling cap or output, physically verify every retained and original row; cap failure is UNKNOWN. These are standard primary results, not our innovation.

## 2. Convex geometric program jointly acquires biased block weights and cluster witnesses

Fix a reference normalized distribution q0_i with strictly positive support on each retained finite block menu. It is arbitrary but fixed for this program; uniform reference is one mechanical starting choice. Introduce POSITIVE UNNORMALIZED weights w_i(s) and positive event parameters mu_r. Impose
  Σ_{s∈S_i} q0_i(s) log(w_i(s)/q0_i(s)) ≥ 0               (A)
for each block. Weighted arithmetic-geometric mean gives
  Z_i := Σ_s w_i(s) = Σ_s q0_i(s) [w_i(s)/q0_i(s)]
       ≥ exp(Σ_s q0_i(s) log(w_i(s)/q0_i(s))) ≥ 1.
Hence q_i(s)=w_i(s)/Z_i is a genuine normalized law and coordinatewise q_i≤w_i. Normalizing can only decrease each event product relative to the unnormalized upper bound.

Acquire a common slack maximization variable rho>0 and impose for all actual retained events
  rho · product_i Σ_{s∈D_ir} w_i(s) · Psi_r(mu) ≤ mu_r.   (B)
A verified solution with rho>1 proves the actual normalized product law has slack rho−1 (or any smaller positive epsilon<1) for cluster expansion. It can be resampled as in Section 1. There is no hidden target in these constraints.

This is a genuine GEOMETRIC PROGRAM, convex after taking logarithms of positive variables. Let l_is=log w_i(s), u_r=log mu_r, g=log rho. Condition (A) is affine linear in l. Condition (B) is
  g + Σ_i logsumexp_{s∈D_ir}(l_is)
    + logsumexp_{J independent⊆Gamma^+(r)}(Σ_{j∈J} u_j)
    − u_r ≤ 0.
Each logsumexp is convex, sums plus affine terms convex. Maximizing g over these constraints and supplied finite log boxes is convex optimization (equivalently minimize −g). BOTH actual block law weights and actual event witness weights optimized jointly, rather than freezing a uniform law and checking a fixed mu. It is NOT generally convex if one jointly optimizes the reference q0 as another variable; its coefficients are fixed for each solve. No generic feasible slack for arbitrary source is asserted.

### Exact relative entropy meaning
For a normalized positive block law q, any possible unnormalized representation w_i=Z_i q_i meets (A) iff
  log Z_i ≥ D(q0_i || q_i)
          = Σ_s q0_i(s) log(q0_i(s)/q_i(s)).
In particular the minimum allowed scale is Z_i=exp(D(q0_i||q_i))≥1. Thus a pair of true normalized law q and positive mu has a geometric-program realization at slack rho iff
  rho · p_r(q) · exp(Σ_{i involved in r} D(q0_i||q_i)) · Psi_r(mu) ≤ mu_r
for every r (ignoring any optional box bounds or requiring the corresponding minimal-scale logs lie inside them). Necessity holds because any larger scales only worsen the event upper bounds; sufficiency choose those minimum scales. This proves precisely what the convex certificate buys and its price: adaptive bias is penalized by the sum of actual involved-block reverse relative entropies from the reference. It is a genuine trust-region upper envelope, not a claim of convexity of unrestricted product-law LLL feasibility. A strict target-compatible law with enough extra slack to absorb those costs yields a feasible program.

## 3. Finite rational certificate and conditional polynomial acquisition

The GP is a mathematical convex certificate, but an approximate solver output must NOT be treated as proof. Work with rational q0 positive, explicit finite D menus and Psi polynomials. Choose a predeclared log bound B of polynomial size and target slack epsilon>0 of inverse-polynomial size (epsilon≤1/4 suffices). If a feasible log solution exists in that box with slack rho≥1+2epsilon, one can acquire a valid nearby rational certificate in polynomial time in the explicitly represented input, B and the usual numerical precision parameters. Here is the needed finite-margin argument.

Enlarge the search box by one in every log coordinate. Slightly increase every l_is by delta=epsilon/(10 max(1,k_max)), where k_max≤3 is the maximum number of involved blocks per event (or actual verified larger finite value), and reduce g to log(1+epsilon). This makes every normalization inequality (A) strictly feasible by delta while increasing each event log product by at most k_max delta=epsilon/10. The lost logarithmic slack from 1+2epsilon to 1+epsilon is more than epsilon/2, so all event inequalities retain a positive inverse-polynomial margin. The enlarged box also gives interior margin. The logsumexp terms are Lipschitz in the sup norm with constants at most the actual degree/number of blocks: a logsumexp of affine monomials is bounded in variation by the maximum variation of one monomial. Psi's degree is at most its closed neighborhood size. The affine normalizations have coefficient sum one. Thus an inverse-polynomial radius around this perturbed log point remains feasible, using only explicit input degree/size bounds and epsilon.

Standard polynomial weak convex feasibility/ellipsoid with logsumexp value/gradient evaluation to prescribed precision can now find an approximate log solution when this bounded strict-feasibility condition holds. Stable exponentials/logs on bounded logs can be approximated to the required rational precision with polynomial bit length (output magnitude scales by B). One may simply use any available convex solver and keep ONLY rational certificates that pass the following exact checks; the claimed acquisition complexity supposes the usual polynomial weak optimization implementation and the supplied bounded strict-feasible point. On unpromised boundary cases, an unsuccessful solve or precision cap is UNKNOWN, not source NO.

Exponentiate approximate logs to rational positive w,mu with controlled multiplicative errors. Compute Z_i exactly rational and q_i=w_i/Z_i exactly. Then check the FINITE exact rational inequalities
  (1+epsilon') · p_r(q) · Psi_r(mu) ≤ mu_r
for all actual retained events, with e.g. epsilon'=epsilon/4. The strict margin above permits the rounding and small normalization errors. One may additionally check Z_i≥1 exactly when using the GP upper witness, but the FINAL actual normalized certificate directly suffices even if numerical perturbation made this auxiliary bound tiny bit invalid before normalization. All probability sums/products and Psi monomial sums are rational on the explicit finite menus. Bit sizes polynomial in logs, coefficients and written monomial count. Never use unchecked transcendental solver residuals as a physical result.

Use the primary Harvey–Vondrak slack bound from Section 1 with log(mu) polynomially bounded, epsilon' inverse polynomial, and chosen failure parameter t. Exact sampling of a rational finite state law can use standard integer rejection sampling; bound its additional bit/runtime failure probability if requiring strict bounded time, or use expected polynomial bit cost. Every event-check and resampling oracle is the concrete actual product-block update above. If a set of real rows was set aside as paid, final verified original defects are at most the total paid count/weights (assuming all local internal rows true by the supplied product chart). No generic small paid set or block chart guarantee. There is no assertion that a convex certificate is necessary for true SAT, and failure to find it cannot prove actual NO.

## 4. Uniform-reference obstruction on actual sign-uniform linear balanced exact-five

This is a rigorous convex-method limitation, even on true YES. Consider sign-uniform balanced exact-five: each physical clause consists either entirely of its three variables' majority literals or entirely of their minority literals. Assume the actual source is LINEAR (two distinct clauses share at most one physical root). There are n majority rows (3n majority incidence slots /3) and 2n/3 minority rows. Fix the single-root Bernoulli interpretation, let w_{v,M} denote unnormalized weight of majority-true phase, w_{v,m} of minority-true phase. Use uniform reference q0=(1/2,1/2) for each root. Then (A) requires w_{v,M} w_{v,m}≥1/4.

Give each actual majority row exponent lambda=2, each minority row lambda=3. The unnormalized bad-event product P_r=product of false literal state weights across its three roots. Multiplying over actual physical rows with these exponents, each variable contributes exponent 6 on w_{v,m} (three majority occurrences times2) and exponent 6 on w_{v,M} (two minority occurrences times3). Thus
  product_r P_r^(lambda_r)
    = product_v (w_{v,m} w_{v,M})^6
    ≥ (1/4)^(6n) = (1/8)^(4n),
and Σ_r lambda_r=4n.

The actual safe lopsided conflict graph is bipartite between majority and minority rows. Two opposite types adjacent if they share a physical root (opposite-sign literal falsity demands); same-type shared-root demands use identical false phase. By linearity, each majority row has exactly six DISTINCT minority neighbors (each of three roots with two minority occurrences), and each minority row nine distinct majority neighbors. All neighbors of any event are mutually nonadjacent (they lie on the other bipartite side). Therefore
  Psi_r(mu) ≥ product_(s∈Gamma(r)) (1+mu_s)
(and actually equals that product plus mu_r).
Multiply the cluster RHS bounds with the same actual lambda:
  product_r (mu_r/Psi_r(mu))^(lambda_r)
   ≤ product_s [ mu_s^(lambda_s) / (1+mu_s)^(Σ_{r∈Gamma(s)} lambda_r) ].
For a majority event the ratio k_s=(sum neighbor lambda)/own lambda is 6·3/2=9; for minority it is 9·2/3=6. For k≥2, max over mu>0 of mu/(1+mu)^k is attained at mu=1/(k−1) with value (k−1)^(k−1)/k^k. For k=6 and 9 both values strictly <1/8. Thus the last product is STRICTLY less than (1/8)^(Σ lambda)=(1/8)^(4n). It contradicts the lower product bound required for rho≥1 in (B).

Hence the universal uniform-reference biased-weight convex program cannot even certify cluster expansion at zero slack on ANY such actual linear sign-uniform balanced source, no matter how it chooses individual weights and mu. Adding extra edges to G cannot improve the safe-cluster theorem automatically in general (it may remove independent monomials as well as add dependencies), so this specific obstruction is stated for the actual lopsided graph just defined, not every conceivable resampling graph or oracle. It is a method-specific reference obstruction, not an obstruction to ordinary source SAT or the existence of some actual nonuniform biased LLL certificate.

## 5. Strict genuine growing actual YES control, and biased reference succeeds

Take cyclic index i mod t, t>30. Create 3t actual physical roots X_i,Y_i,Z_i. All majority literals positive, all minority negative. The two minority-row layers are
  (¬X_i ∨ ¬Y_i ∨ ¬Z_i),
  (¬X_i ∨ ¬Y_(i−1) ∨ ¬Z_(i−2)).
For each s=1,2,3 make a majority layer of t positive rows
  (X_i ∨ Y_(i+3s) ∨ Z_(i+7s)).
Each layer uses each root exactly once, so every physical root has exactly three positive and two negative actual occurrences. Total n=3t,m=5t, proper OR3 all rows distinct (roots from distinct named actual classes within each row). Linearity: for the ordered class pairs X-Y, X-Z, Y-Z, the first minority layer has differences all zero; second layer respective −1,−2,−1; the three majority layers have differences 3s,7s,4s. Since t>30, none of these positive differences equals the minority ones modulo t, and each set across s is distinct. Thus any two class-pair endpoints co-occur in at most one physical row; there are no pairs within the same class in a row. This proves actual physical linearity, not random occurrence counting.

The source is connected already via the minority incidence graph: interpret roots as edges between the two minority-row layers, with X_i joining row i to row i, Y_i row i to row i+1, Z_i row i to row i+2 (indices cyclic). The X/Y shifts connect all indices. Every positive row attaches actual roots. The physical exact-five word X_i=0 and Y_i=Z_i=1 satisfies every negative clause via X and every positive clause via Y,Z. This is a genuine YES countercontrol for the uniform-reference convex acquisition obstruction, without any finite seed selection or source highgirth claim (girth itself not asserted).

Now choose a nonuniform reference law with probability 99/100 on each displayed true physical target phase and 1/100 on its opposite. This is explicitly family-provided knowledge of its true word, NOT a mechanical method to recover arbitrary unknown targets. Every actual clause contains at least one target-true literal, hence actual false probability p_r≤1/100 under independent root draws. Take w=q0 itself, satisfying the normalization (A) exactly, and uniform mu=1/9. Actual lopsided closed neighborhood size at most10, so
 mu/Psi_r ≥ (1/9)/(1+1/9)^10 =9^9/10^10 > 1/50.
Thus rho≥2 is a valid rational cluster certificate (or use strictly slack epsilon=1/2 for the primary algorithm). All finite probability and witness inequalities exact. The biased reference GP therefore succeeds on this very same family that the uniform reference GP provably cannot certify. This comparison identifies a real restriction of the trust-region reference, not a claim of solving a hard family or acquiring arbitrary true reference bits.

## 6. Target-free monotone reference update, no universal convergence

There is an exact adaptive policy consequence. Given a fixed reference optimization (even if its best valid rho is less than one), take any verified feasible positive unnormalized weights w and mu at rho and normalize q=w/Z. Use q as the NEXT reference. The next program has a feasible candidate w'=q with the same mu and SAME rho: normalization (A) is equality when w'=q0'=q, and actual event products p_r(q) are no greater than the preceding unnormalized products because every Z_i≥1. Thus the best achievable verified slack value is nondecreasing under this reference update, provided the next chosen log box contains the exhibited candidate (enlarge it appropriately; no arbitrary fixed bound on many iterations). One may optimize further or directly check the actual cluster inequality after normalization, which can improve because the scale factors Z_i were conservative. This remains meaningful even before rho>1; do not run the LLL solver with rho<1 as though success guaranteed.

This is a target-free MM-type update of a relative-entropy upper envelope. It is NOT a proof of convergence to a feasible certificate or finding a true source target in arbitrary YES. Choosing q0 jointly with other weights is not convex by the argument in Section 2. Exact rational normalization and actual final certificate are always checked. A separate stronger symmetry-preserving adaptive obstruction is recorded as a follow-up; it makes clear why reference variation may matter.

All scope is on true independent block states and actual rows; physical compiler backfill only via separately verified reductions. No universal reference acquisition, favorable cluster regime, fixed-gap promise algorithm or NP inclusion.
