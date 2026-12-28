# Correction and strengthening: exact low-energy mean premise is global on any true-target instance; approximate premise is genuinely conditional

NAV, 2026-12-28. Explicit correction/addendum to `B2-native-actual-low-energy-target-conditional-approximate-payoff-map-law-weak-ellipsoid-middle-energy-PSD-SOS-multiplier-closed-cone-exact-YES-support-gap-preservation-proof-NAV-C3-20261228.md`. Its recorded-support volume, conditional cone closure, rational weak certificate and resulting actual target support proof remain valid. However the suggestion that its **exact** mean-law premise could be weaker than unconditional mean safety on a true-target instance needs correction. This note states the stronger correct conditional premise and a strict actual example where it genuinely differs. No raw or general complexity conclusion.

## 1. Exact premise convex-mixture limitation

Use actual F, normalized compact convex PSD pseudoexpectation set L_t, true finite map family P, genuine law mu, low-energy U>=0 and slack tau>0, g_mu(L)=L(F−T_mu F). Suppose there exists any ACTUAL true word of energy <=U. Then a global true minimizer x* has F(x*)<=U. If the original exact premise (A) holds, g_mu(L)>=0 for all L∈L_t with L(F)<=U+tau, in particular for the actual point evaluation at x*. Since each actual map sends a true word to another true word, minimality implies F(p(x*))>=F(x*) for every p. Therefore g_mu(x*)<=0, hence exactly0.

For any arbitrary normalized PSD L∈L_t, mix it into the actual point evaluation at x* with sufficiently small positive coefficient alpha: L_alpha=(1−alpha)L_x*+alpha L. The energy of this mixture is <=U+tau (finite L(F), positive slack), and it remains a normalized PSD pseudoexpectation by convexity. Thus
    0<=g_mu(L_alpha)=(1−alpha)g_mu(x*)+alpha g_mu(L)=alpha g_mu(L).
It follows g_mu(L)>=0 for ALL L∈L_t. By the closed-SOS normalized-dual characterization of the preceding oracle-law mother, this is precisely the unconditional exact degree-t SOS law F−T_mu F∈Sigma_t. In particular when U=0 and true YES exists, exact mean preservation merely on a convex neighborhood of the minimum is **not** a weaker existence premise. This limitation is not about the final acquired *weak* conditional certificate: that certificate and approximate-oracle query region still differ from the unconditional acquisition proof. If no actual target exists the mixture argument need not apply, but we make no advantage claim from an empty true target set.

## 2. Truly weaker approximate low-energy mean-law premise

Retain the mother loose/middle/target PSD sets K_loose={L(F)<=U+tau}, K_mid={L(F)<=U+tau/2}, K_target={L(F)<=U}. Assume K_target nonempty for the polynomial rational-acquisition guarantee (automatic for any true target; empty-case handling is as before). Replace exact (A) by the following sufficient premise with measured scalar kappa>=0:
    There exists a genuine probability law mu over actual P such that
    g_mu(L)>=−kappa for all L∈K_loose.                                      (A_kappa)

This premise no longer forces equality at the true minimizer and can hold without any all-word safe law. The low-energy algorithm and its proof need only a small change in the approximate payoff separator. For a (1+rho)-approx actual nonnegative payoff oracle at rational PSD L∈K_loose, the premise implies min_p Pay(p)<=L(F)+kappa, because at least one actual p has payoff at most the genuine law mean. Hence its returned actual p obeys
    g(p,L)=L(F)−Pay(p)
       >= L(F)−(1+rho)(L(F)+kappa)
       = −rho L(F)−(1+rho)kappa
       >= −rho(U+tau)−(1+rho)kappa.
Require the corrected positive-margin condition
    rho(U+tau)+(1+rho)kappa < delta/2.                                     (B_kappa)
(The factor 1+rho on kappa is necessary for multiplicative approximation.) Then every actual returned map still violates the desired separating inequality g(p,L)<=−delta/2. If a deterministically guaranteed approximate oracle returns g<=−delta/2, the same lower bound on optimal payoff from its approximation ratio gives max_p g(p,L)<= [rho L(F)−delta/2]/(1+rho)<−kappa, contradicting A_kappa. For probabilistic or unverified guarantee that response only gives UNKNOWN as in mother. An additive error eta instead requires kappa+eta<delta/2.

All other proof steps are EXACTLY unchanged: record actual violated map inequalities; finite ellipsoid cap using loose-energy slack excludes any hypothetical common recorded-map gap <=−delta on K_mid by uniform PSD mixing with strict tau/4 energy margin. Compact minimax yields a genuine finite law with g>=−delta on K_mid. Strictly positive dual witness from nonempty K_target proves the conditional cone Sigma_t+R_+(U+tau/2−F) closed and supplies Gram/multiplier bounds. Rational weak SDP with the extra positive slack returns an exact certificate
    F−T_mu F+2delta = SOS_t + lambda(U+tau/2−F),  lambda>=0.
Actual words with F<=U therefore have a genuine support-map output of cost <=F+2delta. If 2delta<1/D, true rational value discreteness gives exact nonincrease, and U=0 preserves actual exact-zero target support in the desired smaller product. No need for an exact all-word safe law. All other scope/empty-set/physical-image limitations unchanged; the candidate payoff backend and approximate premise remain genuine conditional assumptions.

A simple sufficient certificate for A_kappa is a multiplicative distortion law cF−T_mu F∈Sigma_t for c>=1. Then for any PSD L in K_loose, g_mu(L)>=−(c−1)L(F)>=−(c−1)(U+tau). This is often easier than exact all-word mean preservation and motivates choosing small tau at U=0.

## 3. Strict actual noncommuting family, no mean-safe law whatsoever

Use n>=3 actual variables with the q4 code labels 00,01,10,11 and unary Hamming distance to singleton00, values0,1,1,2. Join the variables by full zero-cost binary owners around a cycle so every degree3, proper scopes, source connected. At every coordinate allow only P,Q, both fixing00 and11, with
    P(01)=11, P(10)=00,
    Q(01)=11, Q(10)=11.
These are distinct idempotent transformations with P∘Q=Q, Q∘P=P; actual complete candidate family is their implicit product of size2^n, each map's image endpoints {00,11}. The actual true zero word is all00.

There is **no genuinely all-word mean-safe law on this family**, even unrestricted by any moment degree: put 01 at one coordinate and00 everywhere else. Every complete candidate increases actual cost from1 to2, so no mixture improves it. Nor does the original exact low-energy mean premise hold for tau>0, by §1.

But every actual map has, ownerwise, f_e(p_e(x_e))−f_e(x_e)<=f_e(x_e): for the unary midpoint labels the increase is at most1 equal to their own cost, and endpoints unchanged; full binary owners zero. Thus T_mu F−F<=F under EVERY normalized PSD L with the true unary owner marginals, for EVERY genuine law on candidates. On K_loose for U=0, this implies A_kappa with kappa=tau. The true map payoff oracle is exact and polynomial here (only unary costs depend on maps), hence also a valid (1+rho) approximation for any fixed rho>=0. Take delta<1/(2D) (D=1 here) and tau=delta/[4(1+2rho)]. Then the left side of (B_kappa) is (1+2rho)tau=delta/4<delta/2. The conditional weak-SOS procedure therefore mechanically acquires a genuine rational law mapping into endpoint states and preserving the actual exact-zero target, even though no globally safe mean law exists at all and the original exact premise provably failed. This is a strict actual method-boundary/control, not a difficult optimization family or proof of arbitrary exact target preservation. No new physical/raw inventory.

The original low-energy proof must be read with §1 correcting its phrase about the exact premise being potentially weaker on true-target instances, and §2 as the valid genuine weakening. Its recorded-support and rational certificate calculations remain sound.
