# Linear-k refinement of the symmetric cubic common-kernel phase reduction

**Date:** 2026-12-29. This sharpens the companion divided-power unit-character coset expansion for supplied symmetric trilinear completion T with W^3 zero, codimension k. Same canonical legal groups, both fields separately, actual coefficient verification and conditional basin scope. The prior exp(O(k²)) profile/character route remains valid and more general in its use of arbitrary unit coefficient functionals. For cubic specifically, a simpler additive profile achieves exp(O(k)).

## 1. Per-label finite additive profiles

Retain the companion decomposition v_i=w_i+sum_s a_{s,i}u_s. Write E_s=sum_i a_{s,i}, E_{st} the distinct-group degree-two orbit coefficient, and E_{stu} the corresponding degree-three orbit coefficient, with labels sorted and each multiset assignment counted exactly once. Every a_{s,i} is a local function on one legal group.

For GF2, identify the local scalar a as the integer bit 0 or 1, and fix the sum S_s=sum_i a_{s,i} modulo four, separately for each s. This determines E_s and the repeated-label coefficient E_{ss}=binom(S_s,2) mod2. The latter is periodic modulo four as an integer binomial expression.

For GF3, identify local scalar a as 0,1,2 and fix separately the counts n_{s,1},n_{s,2} of local values 1,2, each modulo nine. This determines E_s=n_{s,1}+2n_{s,2} mod3. The repeated-label top coefficient E_{sss} is the coefficient t^3 in (1+t)^{n_{s,1}}(1−t)^{n_{s,2}} over GF3[t]/(t^4). Both base factors have order dividing nine by Frobenius. Thus the chosen two counts determine this coefficient exactly without any division by three.

These are finite additive profiles on the actual legal mode product, not constraints assumed independent. The GF2 profile group is (Z/4)^k and the GF3 profile group is (Z/9)^{2k}. Each group mode contributes a vector of actual local values to the sums/counts. The indicator of any fixed profile has normalized finite abelian Fourier expansion with coefficient absolute sum exactly one. Every character factors as a product of per-group bounded complex weights. Enumerating every profile and then every character is exp(O(k)) arithmetic; local evaluation of a character is direct via these sums/counts modulo four/nine.

## 2. Reduction of every remaining cubic contribution

On one fixed additive profile all E_s are constants. For unequal labels s,t,

  E_{st}=E_s E_t − sum_i a_{s,i}a_{t,i}.

This is an affine sum of local functions after replacing the constants E_s,E_t by the profile values. For repeated labels in GF3,

  E_{ss}=(E_s²−sum_i a_{s,i}²)/2.

Again this is affine in the canonical legal coordinates on the profile. GF2 repeated E_{ss} is constant by its chosen weight mod4. Every local function on a legal binary or ternary pair group is a constant plus linear combination of its indicator coordinates. Thus all degree-two orbit coefficients can be replaced by canonical affine functions agreeing on the profile, including the repeated-label cases.

The exactly-one-complement term from the companion proof is E_s times an actual quadratic B_s minus its two-group collisions. It is now quadratic. The exactly-two-complement term is E_{st} times an actual affine L_{st} minus its two-group collisions. It too is now quadratic, using the above affine replacement for E_{st}.

For exactly three complement arguments, consider any multiset of labels of size three. If a singleton label t exists, let a,b be the other pair (with multiplicities). Then

  E_{abt}=E_{ab} E_t − sum_{i<j} a_{ab,ij}(a_{t,i}+a_{t,j}),

where a_{ab,ij}=a_{a,i}a_{b,j}+1[a!=b]a_{b,i}a_{a,j}. The identity counts the distinct third group as its unique singleton-label role, subtracting exactly overlap at either earlier group. The subtracted contribution is canonical degree<=2 since it involves only those two groups. This covers all-distinct and two-equal-one-singleton label patterns without extra factorial, in either field. Therefore E_{abt} is replaced by a canonical quadratic.

For all three labels equal, E_{ss}E_s counts each distinct-group triple three times and includes the identical two-group overlaps. In GF2 the coefficient three equals one, so the same product-minus-overlap expression replaces E_{sss} by a canonical quadratic. In GF3 do not divide by three: use the directly fixed coefficient from the modulo-nine count profile above. This is exactly the low-characteristic obstruction resolved by the additive lift.

Consequently for every possible additive profile, the entire observed cubic phase agrees on that profile with a canonical quadratic phase, explicitly constructed from the displayed formulas and arbitrary original lower terms. This includes actual legal profile values that have zero mass: assigning any quadratic there is harmless. A supplied completion and its common kernel still need exact validation; no automatic low-k completion is claimed.

## 3. Consequences

Sum over the at most 4^{k_2}9^{2k_3} additive profiles for the two fields, multiplying each canonical quadratic replacement by its profile indicator. The product expansion has total coefficient absolute sum at most 4^{k_2}9^{2k_3}; each term is a mixed canonical quadratic phase times per-group bounded Fourier-shape weights. The same earlier deterministic additive oracle therefore evaluates the original phase to tau in exp(O(k_2+k_3)) poly(N,1/tau), with term accuracy reduced by that coefficient absolute sum. Enumerating all profile-character pairs is still exp(O(k_2+k_3)). The local root orders divide four/nine, fixed finite cyclotomic arithmetic suffices.

The universal weighted canonical quadratic PRG also fools all these terms with one common distribution at precision epsilon=tau exp(−O(k_2+k_3)); it need not enumerate the terms for the fooling proof. Its seed is O(log(N/epsilon)(log log(N/epsilon))²), hence the shortened quasipolynomial seed for k=O(log N) and inverse-polynomial tau. A bounded-L1 risk tilt still requires a genuine favorable basin. This is not a global fixed-degree unpartitioned phase PRG: the verified symmetric common-kernel completion remains the structural assumption.

This is complementary to C7's separate nonclassical polynomial integration/Z4 route and applies directly without that additional machinery once the symmetric completion exists. It also makes the loss from any proved nonsymmetric-to-symmetric codimension overhead explicit: e.g. a quadratic overhead O(r²) still gives exp(O(r²)) dependence, not linear in the original nonsymmetric parameter.

## 4. Exact finite controls

Independent generated local scalars in GF2/GF3, k=1..5, group counts 3..14, for 800 fixed banks. Compared every degree-two orbit coefficient (5,600 entries) to the affine/constant formula on the chosen lifted profile, and every degree-three orbit coefficient (11,200 entries) to the singleton-role overlap identity or the all-equal formula. All passed, including 2,400 all-equal cases, 1,200 direct modulo-nine count evaluations and 387,429 literal overlap contributions. The preceding companion's 108 symmetric cubic banks and 3,240 policies separately checked full one/two/three-complement decomposition; these new tests isolate the sharper linear-profile identities. No raw data or generic completion/solver claim.
