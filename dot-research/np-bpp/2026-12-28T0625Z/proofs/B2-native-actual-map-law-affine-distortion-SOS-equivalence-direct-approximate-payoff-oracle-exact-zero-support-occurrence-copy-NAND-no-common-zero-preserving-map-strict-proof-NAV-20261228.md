# Actual affine-distortion map laws and strict state-dependent exact-zero preservation with no common zero-preserving candidate

NAV, 2026-12-28. Addendum to the implicit payoff oracle/recorded support and approximate low-energy mean-premise correction. New exact formulation: on a true YES instance, approximate low-energy mean preservation implies a global bounded affine-distortion SOS law; when the approximate payoff oracle is available over the whole PSD set, acquire such a law directly, without the conditional-cone energy wrapper. We also prove a strict proper degree-three **actual source** control in which EVERY individual candidate fails some actual zero target and no genuine law can preserve all zeros in exact mean, yet an approximate genuine law with an explicit SOS distortion certificate permits exact state-dependent zero selection from a mechanically acquired list. No target oracle, no new raw physical inventory, no universal law/oracle existence or NP inclusion.

## 1. Exact YES and affine-distortion SOS equivalence

Use the previous actual nonnegative finite rational energy F, normalized PSD level-t set L_t, actual genuine map law mu, g_mu(L)=L(F−T_mu F). Assume a true exact-zero x* exists, and the approximate low premise at threshold tau>0:
    g_mu(L)>=−kappa whenever L∈L_t and L(F)<=tau,
with kappa>=0. This is A_kappa at U=0. For any L∈L_t write E=L(F)>=0 (nonnegative local tables and true owner marginals). If E<=tau the premise directly gives g_mu(L)>=−kappa. If E>tau, form L'=(1−alpha)L_x*+alpha L with alpha=tau/E. This is normalized PSD of energy tau. Also g_mu(L_x*)=−T_muF(x*)<=0 by true nonnegative energy. Thus
    −kappa <= (1−alpha) g_mu(L_x*) + alpha g_mu(L)
             <= alpha g_mu(L),
and g_mu(L)>=−kappa E/tau. In both cases
    g_mu(L)+(kappa/tau) L(F)+kappa>=0.
By the preceding closed SOS cone and normalized dual characterization, this proves the actual coefficient-space certificate
    (1+kappa/tau) F−T_mu F+kappa ∈ Sigma_t.                               (1)
No rationality of the law asserted by this implication. The true zero point is needed for the argument; it is proof-only and not supplied to the algorithm. For kappa=0 this recovers the previously corrected fact that exact loose mean preservation implies unconditional exact SOS-improving law on a true YES instance.

Conversely any genuine map law with the global certificate
    cF−T_mu F+kappa0 ∈ Sigma_t,    c>=1, kappa0>=0                         (2)
gives g_mu(L)>=−(c−1)L(F)−kappa0 for every L. Hence for arbitrary U>=0 it implies the approximate loose-energy premise with kappa=(c−1)(U+tau)+kappa0. This is an affine distortion form, not an assertion of all-word nonincrease. It can permit actual increases on nonzero words and even small mean increases at true zero words. Exact target support will follow from the true rational gap, not global energy safety.

## 2. Direct global approximate-payoff oracle acquisition under a verified distortion premise

Suppose the earlier actual implicit structural map family P has a genuine law satisfying (2), for **known rational** c>=1,kappa0>=0 (or supplied upper bounds; increasing either retains the certificate using F nonnegative and constants SOS). Assume the multiplicative actual payoff oracle with factor 1+rho as in the low-energy note is available for every rational normalized PSD x-moment query, not just an energy-restricted region. It receives only exact nonnegative true owner marginal tables and returns an actual structural map attaining payoff <=(1+rho) minimum. No generic availability asserted.

Define
    cbar=(1+rho)c,    kappabar=(1+rho)kappa0,
    gbar(p,L)=cbar L(F)+kappabar−Pay_L(p).
From (2), the genuine law mean payoff<=c L(F)+kappa0 for every normalized PSD L, so the map oracle response has gbar(p,L)>=0. This includes the zero-payoff boundary; the multiplicative approximation guarantee must genuinely hold there.

Apply the original global recorded-support ellipsoid argument to the implicit system all gbar(p,L)<=−delta/2 on the normalized PSD L_t, with delta>0 rational. Each actual returned map strictly violates its row under the premise. A uniform bound on |gbar| is, for example,
    Bbar=1+(cbar+1) C_F+kappabar,
where C_F=1+sum_e max f_e, and coefficient norm bounds follow from actual table expansions exactly as the mother. Thus if a hypothetical PSD L has all recorded gaps<=−delta, mixing tiny uniform moments gives a strict relative interior ball in the loose recorded system, contradicting the prescribed volume cap. We acquire a polynomial actual candidate subset P0. Compact minimax and the normalized SOS dual give a genuine law on P0 with
    cbar F−T_mu F+kappabar+delta ∈ Sigma_t.
The same rational weak simplex/Gram SDP mixing proof returns exact rational probabilities and Gram for
    cbar F−T_mu F+kappabar+2delta ∈ Sigma_t.                              (3)
Indeed the uniform candidate-list average of cbar F−T_muU F+kappabar plus the finite scalar bound Bbar is SOS (actual owner tables shifted to nonnegative, expanded in squares of their full assignment indicators), so the additional delta slack yields positive simplex and Gram margins with explicitly bounded bit radii. No exact degenerate SDP optimization. A guaranteed approximate oracle nonviolating response at a normalized PSD L contradicts the distortion premise for this candidate family; if its guarantee is probabilistic/unverified, report UNKNOWN rather than exact rejection. Final rational certificate is valid independently of the oracle's behavior once verified.

For every actual true zero word x, (3) implies mean output cost <=kappabar+2delta. If kappabar+2delta<1/D, where D is common denominator of actual F-values, some actual support-map output has cost exactly0. The state-dependent choice by evaluating polynomial support and its union-image restriction preserves true exact-zero feasibility. No deterministic common zero-preserving map or all-word-safe mean law is asserted. More generally low target energy U maps to an output of cost <=cbar U+kappabar+2delta; only the stated exact-zero gap is used for exact YES equivalence. If the map oracle is guaranteed only on the loose small-energy region, use the preceding conditional-cone wrapper and A_kappa instead; the global oracle here is a stronger availability premise.

## 3. Actual occurrence-copy NAND source with no common deterministic zero-preserving map

Choose n>=4 logical Boolean labels, with an original NAND constraint on every unordered pair {i,j}: allowed (0,0),(0,1),(1,0), so at most one selected logical bit. The following degree-three source is explicit and true, with no hidden compiler labels used by the map law algorithm (the construction itself supplies the declared indices for this analytic control).

Let d=n−1. For each logical i and each j!=i create one distinct actual occurrence variable v_ij. Its finite star-code domain is D_v={0,e1,e2}, where e1,e2 are the two distinct unit vectors in two-bit Hamming metric; call labels 0,1,2 respectively. Allowed true Boolean states are0 and1; 2 is an actual additional state. For each unordered logical pair {i,j}, put one actual NAND owner on distinct coordinates v_ij and v_ji with exactly the three allowed tuples stated above (no 2). For each fixed i, link its d occurrence variables by a simple equality cycle (d>=3), one owner per cycle edge with allowed tuples (0,0),(1,1), again no2. Actual scopes all distinct within rows. Each occurrence variable has one NAND payload owner and two cycle equality owners, degree exactly3. All equality cycles connected internally and the complete logical NAND graph connects them, so the true incidence inventory is connected. There are n d actual variables, n d equality owners and n d/2 NAND owners, hence 3nd/2 total owners, satisfying the exact degree3 incidence count. This is an actual categorical source for the previously verified degree-three canonical energy compiler, not a newly generated high-girth/raw physical instance.

Use actual owner Hamming distance-to-allowed-table costs. All are nonnegative integers, so D=1 for their sum F. Every equality owner has cost at least |1[x_u=1]−1[x_v=1]|, because its true allowed tuples have identical 1 indicators and changing a bit label costs at least1 when its indicator changes. Every NAND owner has cost at least 1[x_u=1]1[x_v=1], since its only both-one tuple is forbidden. All-zero is an exact target. True exact words must have all occurrence copies of each i equal by its equality cycle, no2 at all, with at most one logical i equal1 by all actual NAND owners. Thus there are exactly n+1 actual zero words (allzero and each one logical group selected).

Choose one actual representative occurrence r_i in each group i. The candidate complete map family P contains exactly n maps p_i, one per representative. Map p_i sends every coordinate/state to0 except at coordinate r_i sends input1 to actual label2 (input0 and2 go to0 there). The desired smaller product can keep {0,2} at representative coordinates and only0 at all others; in fact the image union is exactly that. These are genuine explicit coordinate maps, not claimed monoid elements or common globally safe maps.

For ANY actual input word x, p_i(x) is either allzero (if x_(r_i)!=1), or allzero except one label2 at r_i. In the latter case exactly its three incident owners are nonzero; each has distance exactly1, because every allowed tuple at that coordinate is Boolean0/1 and the allzero tuple at that owner is allowed, distance one from the output label2. Every other owner unchanged allzero. Thus the exact full actual cost is
    F(p_i(x)) = 3· 1[x_(r_i)=1].                                            (4)
For true target with logical i selected, p_i gives cost3 and every p_j,j!=i gives cost0. Hence no deterministic candidate preserves ALL actual zero targets. More strongly, no genuine probability law on this candidate family preserves all actual zero targets in exact mean: on the i-th selected target its mean output cost is exactly3 mu_i, which being zero for every i would imply every probability zero. Yet every true zero target has some actual zero output among the candidate maps (n>=2), so state-dependent exact target preservation is possible. Uniform law has true target mean at most3/n.

## 4. Exact PSD loose bound from actual equality paths and full owner counts

Let R_i=1[x_(r_i)=1] be the actual Boolean representative indicator; S=sum_i R_i. Let L be any actual normalized PSD pseudoexpectation on these categorical source variables at t>=3. Every scope of up to3 coordinates has its genuine probability marginal, so any nonnegative actual function on such a scope is a sum of squares of its full assignment indicators and can be added as a valid SOS inequality. No need that L represent a global true law.

For every i≠j choose a simple path in the physical equality cycle of group i from r_i to its NAND occurrence v_ij, length at most d−1 (shortest not needed); similarly a path in group j from r_j to v_ji. Along one equality edge uv of the first path, with the third actual distinct coordinate r_j, the pointwise three-coordinate inequality is
    1[x_u=1] R_j
       <= 1[x_v=1] R_j + |1[x_u=1]−1[x_v=1]|
       <= 1[x_v=1] R_j + f_eq(u,v).
The third coordinate is in another logical group, hence distinct from both path endpoints. Its difference polynomial is a nonnegative actual function on at most3 coordinates, giving a true Sigma_3 identity of its own. Telescope over the first path, then over the second path with the now-fixed occurrence v_ij as the distinct third coordinate in that first group. At the end the NAND occurrence product 1[x_(v_ij)=1]1[x_(v_ji)=1] <= f_NAND(v_ij,v_ji) is a nonnegative actual two-coordinate table inequality. Consequently
    R_i R_j <= f_NAND(v_ij,v_ji) + sum_(two paths) f_eq
as a degree-3-SOS-certified inequality on actual variables. More explicitly, the RHS minus LHS is a sum of the exhibited nonnegative true scope tables (and their squares representation), not an appeal to an unknown global path marginal.

Sum over unordered logical pairs i<j. Each actual NAND owner counted once. In each group i, there are d=n−1 chosen paths from its same representative to the d incidence copies (some empty); an actual equality-cycle edge lies in at most d such simple paths. Hence every physical equality owner is used at most d times. All owner costs nonnegative. Thus the exact polynomial certificate is
    d F − sum_(i<j) R_i R_j ∈ Sigma_3.                                   (5)
This uses the actual copied incidence inventory and path load with each owner counted at most d, not an assumed equality of reps in arbitrary pseudo-data.

Because indicators are Boolean, S²−S=2 sum_(i<j) R_i R_j. Let A=L(S)>=0. PSD variance and (5) give
    A² <= L(S²) <= A+2d L(F).
On the loose region L(F)<=tau this implies A<=1+sqrt(2d tau): if A>1 then (A−1)²<=A(A−1)<=2d tau, otherwise trivial. From (4) the exact uniform candidate map mean payoff is (3/n) A. Therefore A_kappa of the corrected low-energy theorem holds at U=0 with any rational
    kappa >= 3/n · (1+sqrt(2d tau)),                                      (6)
because g_mu=L(F)−mean payoff>=−mean payoff. Use a rational upper bound by ceiling the square root, or an explicit rational interval; no numerical PSD issue. This calculation is a true loose-region mean-law premise proved from actual rows, not just a favorable bound on actual zero inputs.

Actual payoff oracle on this implicit/explicit n-candidate family is simply select i minimizing L(R_i); (4) gives exact payoff. Thus it is also a valid factor (1+rho) oracle for any fixed rho. For a concrete safe parameter choose rho=1, delta=1/8, tau=1/512 and n>=4096, d=n−1. Then 2delta=1/4<1; (6) can be bounded rationally by kappa<=3/n+3/(16 sqrt(n))+3/n using sqrt(2tau)=1/16 and integer square-root rounding (or use the tighter exact radical). For n>=4096, sqrt(n)>=64, so even the loose rational upper estimate kappa<=6/4096+3/(16·64)<0.0044. The corrected condition rho tau+(1+rho)kappa<delta/2=1/16 holds strictly. More generally any fixed delta>0, fixed rho and sufficiently small tau then large n make (6) as small as required. This proves applicability without relying on tiny target-only known words.

## 5. Stronger explicit affine-distortion SOS on the same actual control

We can in fact derive an exact global affine-distortion certificate (2) for the uniform law, with small rational additive constant. By (5),
    2d F − (S²−S) ∈ Sigma_3.
Using the actual uniform mean T_mu F=3S/n from (4), compute the exact polynomial identity
    (6d/n) F − T_mu F + 3/n
       = (3/n)[2dF − (S²−S)] + (3/n)(S−1)² ∈ Sigma_3.                    (7)
The quadratic terms cancel and the final scalar is exactly3/n. This is a genuine SOS distortion proof formed from the true physical-source owner path inequalities plus a square, with no unknown pseudoexpectation or target solution. The additive constant is equal to the maximal uniform mean on a true zero target, consistent with impossibility of exact mean-zero law. The oracle of §2 on actual map candidates is exact (min representative indicator marginal), but the theorem needs only its multiplicative guarantee. With c=6d/n>=1,kappa0=3/n, rho=1 and delta=1/8, the final mean bound at any true zero is
    (1+rho)kappa0+2delta=6/n+1/4 <1
for n>=16. Thus the direct global approximate-payoff law acquisition is certified in this strict actual family even without the loose energy wrapper, and needs substantially smaller n in this elementary control. Both the loose-region and direct certificate routes are analytic exact.

The returned rational genuine law preserves exact-zero support **state-dependently**, not in exact mean and not by one map for all targets: at each logical-selected zero target i its actual mean is3 mu_i, and the verified gap bound forces mu_i<1/3. For any such target there is another positive-probability candidate j!=i (indeed positive support must include multiple indices), whose output is actual allzero. Conversely the smaller product is a subset of original domain, so retains no false exact targets. This makes explicit why no common deterministic zero-preserving candidate or exact mean-zero law was required. The ordinary source itself is easy; the result is a strict law-acquisition mechanism and scope boundary, not general solution complexity.

All exact degree-three source counts, owner costs and path charges in this control are actual, with prior canonical physical energy/backfill used only on its audited image. No raw inventory generated. The structural map engine, actual payoff oracle, uniform distortion/approximate law existence and useful residual size are still conditional; none is promised on arbitrary NP/B2 instances.
