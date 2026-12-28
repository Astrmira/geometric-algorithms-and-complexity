# Low-energy target-safe acquisition using an approximate actual payoff oracle and conditional SOS law

NAV, 2026-12-28. Addendum to `B2-native-actual-implicit-map-family-exact-payoff-VCSP-oracle-minimax-PSD-ellipsoid-recorded-support-weak-rational-SOS-law-acquisition-discrete-safe-noncommuting-exponential-candidate-proof-NAV-20261228.md` (23,901B, independent C3 PASS). Uses its actual map-payoff oracle framework, recorded-cut minimax and rational weak SDP. New: conditional protection of only the low-energy true target set, so a multiplicative approximate payoff oracle can suffice for exact YES-preserving output restriction when the queried pseudo-energy threshold is suitably small. The convex cone closure and rational SDP certificate are proved with an actual low-energy pseudo-point as relative-interior witness (not supplied to the algorithm), using separate loose/middle/target energy thresholds. Standard minimax/ellipsoid/SDP machinery credited; no generic approximate payoff oracle, no general NP solver, no new raw.

## 1. Actual low-energy target and precise approximation premise

Use actual nonnegative rational owner tables f_e on explicit finite domains D_v, F=sum_e f_e>=0, maximum scope a, integer common denominator D, B=1+sum_e range(f_e), and C_F=1+sum_e max f_e. Actual F-values are multiples of 1/D. Nonnegativity is required for the multiplicative payoff oracle; signed costs can only use a separately quantified additive approximation. Let implicit finite candidate map family P be as in the preceding proof, with actual structural map relations, optional image restrictions, no globally safe map bank supplied. For real low energy U>=0 rational, the intended true target set is {x:F(x)<=U}. U=0 is the exact true source YES case.

Fix t>=max(1,a), normalized level-t PSD x-pseudoexpectation set L_t, actual finite one-hot quotient and SOS cone Sigma_t, all as in mother. Let
    K_target={L∈L_t:L(F)<=U},
    K_mid={L∈L_t:L(F)<=U+tau/2},
    K_loose={L∈L_t:L(F)<=U+tau},
for rational tau>0. These are compact convex sets, possibly empty. The algorithmic success theorem below assumes K_target nonempty; whenever an actual true target exists, its point evaluation is a member. No low-energy point is supplied to the algorithm. If K_target is empty, there is no true target, but we do not solve arbitrary exact PSD emptiness: unless independently certified, failure of this acquisition is UNKNOWN. The exact rational final conditional certificate, if found anyway, remains true even when the target set is empty.

For actual map tuples p define g(p,L)=L(F−F∘p) as before. The sufficient **mean-law premise** is:
There exists a genuine probability distribution mu on actual P with
    E_mu g(p,L)>=0 for every L∈K_loose.                                      (A)
This is a low-energy pseudoexpectation premise, not merely existence of a true favorable word or a law on one known target. The law need not be given. For nonempty K_loose it is equivalent by compact minimax to max_p g(p,L)>=0 for every L in K_loose. In particular the earlier unconditional exact-SOS-law premise implies (A), but (A) can be weaker. This theorem does NOT assert (A) holds on arbitrary YES inputs.

Instead of exact map payoff optimization, assume an actual (1+rho)-approximation oracle (rho>=0 rational) for nonnegative owner marginals: on the exact actual normalized nonnegative marginal tables mu_e, it returns some genuine p∈P with
    Pay(p)<= (1+rho) min_(q∈P) Pay(q),
    Pay(q)=sum_e sum_alpha mu_e(alpha) f_e(q_e(alpha)).
Structural candidate restrictions are honored, and a structural empty family is separately reported. All payoffs of returned tuples can be evaluated exactly. Such an oracle is a genuine map-valued CSP optimization backend; for example an independently verified approximation theorem for the actual fixed-input transformed map tables may be imported. No generic approximation theorem for arbitrary VCSP is assumed; C3's actual alpha-expansion theorem is only an example when its measured language conditions hold on these map costs. If a backend is approximate only in another metric or ignores some structural constraints, this premise does not follow.

For rational delta>0 choose parameters so that
    rho (U+tau) < delta/2.                                                   (B)
Under (A), every L∈K_loose has optimal map payoff <=L(F). Since cost nonnegative, the oracle response on its actual owner marginals satisfies
    g(p,L)=L(F)−Pay(p) >= −rho L(F) >= −rho(U+tau) > −delta/2.                (C)
This is why approximation is enough for the following separator. For U=0 and any fixed finite rho, take tau smaller than delta/(2 max(1,rho)); delta may be below the actual rational gap. This does not make the required approximation backend universally available: in particular a multiplicative guarantee at zero optimum is itself exact on that query, and must be independently justified. One may alternatively use an oracle with additive error eta<delta/2 in place of (B)–(C); then no multiplicative nonnegativity argument is needed given the appropriate uniform bound.

## 2. Recorded actual cuts and middle-energy minimax

Run rational ellipsoid feasibility on the implicit loose system
    L∈K_loose,   g(p,L)<=−delta/2 for every p∈P.                              (1)
As in mother, eliminate normalization, use explicit outer radius since PSD moments bounded by1. At rational candidates first check exact PSD and outer bounds. Separate violations by exact rational negative quadratic directions/linear inequalities; also separate L(F)>U+tau by its exact linear coefficient row. Only when a rational query is verified in K_loose compute its true owner marginal probabilities (actual idempotent indicators of degree<=a<=t) and invoke the approximation oracle on those genuine nonnegative tables. Every returned map is actual and its rational g value checked. If g>−delta/2, record p and use its exact violated linear inequality from (1). This is a valid cut even when the oracle is not optimal. In presence of premise (A) and guaranteed approximation, (C) proves the response always yields a cut.

If a deterministic guaranteed multiplicative oracle returns g<=−delta/2 at a PSD loose query, then (A) fails: indeed Pay>=L(F)+delta/2, so min Pay>=Pay/(1+rho), whence
    max_q g(q,L) <= [rho L(F)−delta/2]/(1+rho) <0.
Thus a particular verified PSD low-energy functional contradicts the exact mean-law premise for this candidate family; this is not a proof of no true target or no other safe law with slack. If the approximation guarantee is probabilistic or unverified for the response, simply stop this route UNKNOWN on such a response, do not assert exact failure of (A). Likewise empty structural family does not refute original feasibility.

Use a fixed polynomial iteration cap with the following explicit relative-volume argument. If no nonviolating response or structural failure occurs and the cap is reached, let P0 be the distinct recorded actual maps (polynomial count). We claim:
    no L0∈K_mid has g(p,L0)<=−delta for all p∈P0.                           (2)
Otherwise mix it with the genuine independent uniform x-law U_x by rational
    alpha=min(1/2, tau/(4 C_F), delta/[8(B+delta+1)]).
Then L'=(1−alpha)L0+alpha U_x has energy <=U+tau/2+alpha C_F<=U+3tau/4, strictly inside the loose bound by at least tau/4. Each recorded inequality satisfies g(p,L')<=−delta+alpha(delta+B)<=−7delta/8, by the same true owner-range bound |g|<=B. The moment matrix is >=alpha M_uniform, positive definite in the independent degree-t basis. As in the mother proof, its uniform eigenvalue lower bound and all row/coordinate norm bounds have polynomial logarithms from actual domain and table bits. Taking the smaller of the PSD margin, scalar gap margin, energy-row margin and outer-box margin divided by the corresponding norm bounds gives a relative inner ball of explicit radius >=2^{-poly(explicit moment dimensions,input bits, log(1/tau),log(1/delta))}, independent of P0, inside the RESTRICTED loose system using only the recorded p. Uniform energy margin tau/4 is the reason for using distinct thresholds. This does not require the actual target pseudo-set itself to have any interior.

All actual cuts in the ellipsoid trajectory are valid for that restricted loose system (moment constraints, energy bound and recorded exact map inequalities). Thus after the usual rational volume cap for outer radius and this prescribed inner radius, such a ball cannot exist. This proves (2), exactly the recorded support argument of the mother with the additional energy slack. Ordinary rational ellipsoid weak feasibility with exact separation suffices; no exact optimization at a possibly degenerate energy boundary. If K_target nonempty, then K_mid nonempty and compact, so P0 cannot be empty under this cap (otherwise a hypothetical L0 exists vacuously and the same contradiction applies). If K_mid empty, this minimax route is not invoked without its nonemptiness premise; a found valid final conditional certificate is still sufficient, while inability to acquire one is UNKNOWN.

When K_target nonempty and the cap is reached, compact minimax of K_mid and the actual finite simplex on P0 yields a genuine probability law mu* with
    L(F−T_mu* F+delta)>=0 for every L∈K_mid.                                (3)
Here T is true average of the complete actual maps, not a map pseudoexpectation. This guarantee follows from (2) regardless of why the cap was reached; the approximation premise/mean-law premise guarantee the algorithm does reach that cap instead of a nonviolating response on valid inputs. Need convert (3) to a rational certificate.

## 3. Closed conditional SOS cone and exact rational weak-law certificate

Put G=U+tau/2−F as an actual polynomial of degree<=a. Define C=Sigma_t+R_{>=0} G. We prove this finite-dimensional cone is closed when K_target nonempty, rather than assuming closedness of an arbitrary sum of cones.

Choose some L_low∈K_target (used ONLY for proof of bounds). Mix with U_x by coefficient alpha0=min(1/2,tau/(4 C_F)). The resulting L_s is a normalized PSD functional with moment matrix >=alpha0 M_uniform, positive definite, and energy <=U+tau/4, so L_s(G)>=tau/4>0. For any convergent coefficient sequence
    P_j = b^T Q_j b + lambda_j G,   Q_j PSD, lambda_j>=0,
where b is the independent degree-t basis, the numbers L_s(P_j) are bounded. They equal tr(Q_j M_s)+lambda_j L_s(G), sum of two nonnegative numbers. Positive definite M_s and positive L_s(G) give bounds on tr(Q_j) and lambda_j. A convergent subsequence of the Grams and lambda exists and gives the limit representation. Thus C closed. This is a genuine strictly positive dual witness with explicit margin estimates even though the low-energy set need not have a supplied interior point.

Dual of C consists of all linear functionals nonnegative on squares degree<=t and on G. As in the preceding proof, every nonzero such functional has positive value on1 (otherwise all Boolean events degree<=t vanish, and PSD Cauchy-Schwarz kills the entire degree2t space). Normalize by that positive constant. Its normalization belongs to exactly K_mid. Thus (3) is nonnegative against every element of C*, and finite-dimensional separation/bipolar for the proved closed cone yields
    F−T_mu* F+delta = SOS_t + lambda* G,    lambda*>=0.                      (4)
No claim of rationality of mu*, Gram or lambda* yet.

Now find a rational true map law on the actual list P0 by weak SDP with the explicit goal
    F−T_mu F+2delta = b^T Q b + lambda G,    Q PSD, lambda>=0,              (5)
    mu_p>=0,   sum_(p∈P0) mu_p=1.
All equations are exact rational coefficient equalities and the feasible set has an explicitly bounded interior under the nonempty target premise, as follows.

Let mu_U be uniform on that finite actual recorded map list. P_U=F−T_muU F has P_U+B in Sigma_t from the same range-adjusted owner-table expansion as before. Let Q_U be a PSD Gram for this polynomial and Q0 a positive definite constant-1 Gram. Mix (4) with mu_U using theta=min(1/2,delta/(4B)). The corresponding preliminary representation for slack2delta is
    F−T_mu' F+2delta=(1−theta) SOS* +theta(P_U+B)
      +(1−theta)lambda* G + (delta+theta delta−theta B)·1.
The residual scalar is at least3delta/4. To also give the multiplier inequality a positive margin, choose C_G=1+U+tau, beta=min(1,delta/(4 C_G)), set lambda'=(1−theta)lambda*+beta, add beta(C_G−G) to its SOS part and subtract beta C_G from the scalar. Since C_G−G=F+(C_G−U−tau/2) is a sum of nonnegative actual owner tables plus a nonnegative constant, it belongs to Sigma_t (expand each truth-table value into a square of its owner assignment indicator of degree<=a<=t). The residual scalar remains at least delta/2. Thus (5) has a genuine point whose probability coordinates are >=theta/|P0|, multiplier >=beta, and Gram >=(delta/2) Q0. This gives explicit relative interior in the rational affine coefficient space. It is not necessary to know the real initial solution.

There are equally explicit outer bounds, conditional on nonempty K_target but computable without its point. Evaluate any feasible (5) at the L_s above: the left side is <=B+2delta since its owner marginals are true. The right side is tr(Q M_s)+lambda L_s(G). Thus
    lambda <=4(B+2delta)/tau,
    tr(Q)<=(B+2delta)/(alpha0 lambda_min(M_uniform)).
All probabilities are between0 and1. Their logarithmic bounds are polynomial in the actual dimensions/input bits/log tolerances. Enlarge the box by factor2. After eliminating exact rational affine equations by standard rational Gaussian elimination, the explicit margins give a polynomial-log relative inner radius. The same rational ellipsoid separation for PSD, simplex, lambda and boxes yields an exact rational feasible (mu,Q,lambda) in polynomial bit/time in these explicit dimensions and log tolerances. The proof is only a weak slack SDP, not exact optimization on a potentially empty or degenerate original low-energy boundary. If K_target empty these outer/interior guarantees need not hold; one may run the prescribed bounded procedure anyway, accept only a verified rational (5), and otherwise return UNKNOWN. Independent certified target emptiness can separately give true no-low-word conclusion.

## 4. Actual low-energy output guarantee and exact YES preservation

The exact rational identity (5) is the final certificate, checked on actual source owner polynomials. On any true x with F(x)<=U, G(x)>=tau/2>0, so nonnegative SOS and lambda give
    E_mu F(p(x)) <= F(x)+2delta.
Thus some actual support map yields F(p(x))<=F(x)+2delta (otherwise its genuine finite expectation would be larger). Choose such a map by explicitly evaluating the polynomial-sized actual support on that input.

If P was structurally restricted to maps into a desired smaller Cartesian product, every low-energy original word has such a true output in that product. If 2delta<1/D, rational value discreteness makes this a nonincrease for every true input with F<=U. For U=0 and nonnegative energies, every original exact zero target has a true exact zero output. Conversely the smaller product is a subset of the original actual one, so no spurious exact target. This is exact YES support preservation and exact zero feasibility equivalence in the reduced product, **without** all-word global safety. The same exact rational gap keeps repeated state-dependent outputs within F<=U, so the earlier nested union iteration also applies on that low-energy class, even if the input word is not given.

For larger 2delta (near-preservation), a one-step target image has minimum at most U+2delta if an original low-energy word exists, and no lower than the original minimum by inclusion. A true fixed-gap promise can be preserved if the allowed upper error stays strictly below its NO threshold and a separate residual backend is certified. Do not iterate a near-changing law beyond its energy range without a new certificate; F may grow above U after one step. No original source solution found merely from knowing a small reduced domain, and no approximation of arbitrary physical legal minima claimed.

In particular, at U=0 for exact target preservation, choose e.g. delta=1/(8D), tau=delta/(4 max(1,rho)). Then (B) and 2delta<1/D hold even for an ordinary fixed multiplicative factor (1+rho). The decisive conditional premises are (A), actual availability of this approximate map payoff oracle for all loose PSD marginals including potentially zero optimal payoffs, and subsequent meaningful domain reduction/residual solver. This is not a generic shortcut to NP inclusion.

If the approximation backend is randomized, with conditional success probability bounded below for every actual oracle query, independent amplification at each adaptive query makes all approximation guarantees hold across the known polynomial ellipsoid cap with the desired high probability (union bound; select the best actual returned payoff among repeats). Every returned separating map is still an actual map with its cut verified exactly. A nonviolating response without a deterministic certified approximation guarantee gives UNKNOWN rather than exact rejection of (A). Failure of some approximate calls cannot cause a false positive domain restriction because the final rational (5) is verified exactly and on actual cost polynomial. The randomized premise only controls probability of successful acquisition.

## 5. Scope and existing controls

The strict implicit 2^n noncommuting right-zero map family in the mother (q4 midpoint maps; degree-three true unary metric plus full zero owners, or 8-state extension preserving an arbitrary actual a-bit energy) satisfies (A) for every L and has an exact trivial payoff oracle, hence also satisfies this low-energy variant for any fixed factor. It witnesses true support shrink where deterministic improving-map integrality fails and ALL structural candidate enumeration is exponential. No new approximate-hard stock or oracle claimed here.

The previous exact-oracle law method gives genuine all-word-safe output selection at rational gap; this variant deliberately protects only a specified actual low-energy target range. A concrete approximate backend must be verified on the actual transformed map payoffs, including genuine structural constraints and every owner marginal in the loose region. An ordinary approximation ratio on a different source objective does not automatically transfer. Mean-law premise (A) is not supplied by source YES alone. No generic small-degree certificates, available approximate map oracle, useful residual size, NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP established.
