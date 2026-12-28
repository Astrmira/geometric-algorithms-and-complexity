# Robust cross-field Boolean agreement: mixed quadratic exponential sums and rare-coordinate junta rounding

C3/B4, 2026-12-28. Pure proof, provisionally approved subject to independent peer review. Extends exact cross-prime low-degree rigidity to APPROXIMATE agreement of two supplied Boolean response functions on the SAME full binary template cube. The argument combines a quadratic-versus-odd-linear mixed exponential-sum bound, finite abelian residue mixing, and independent-component approximation. A measured actual physical near-witness corollary uses local junta conditional expectation. Prior odd-field degree-two five-linear-readout catalogue, binary quadratic Gauss/profile counting, and actual parity trim credited. No generic existence of approximately agreeing response banks or favorable mean defect, no raw data.

## 1. A uniform mixed binary-quadratic/odd-linear exponential-sum bound

Let η be uniform on GF(2)^d, identified with binary bits 0,1. Let q(η) be any Boolean quadratic over GF(2), with alternating polar form B_q of rank R over GF(2). We use the usual bilinear derivative identity

    q(x+h)+q(x)=B_q(x,h)+q(h)+q(0)      over GF(2).

Fix an odd PRIME p and complex root ζ=exp(2πi/p). For arbitrary coefficients c_i∈GF(p), consider a mixed phase sum

    S= E_x [ (-1)^{q(x)} ζ^{sum_i c_i x_i} ].

The linear residue uses the SAME binary bits x_i, interpreted as 0,1 in GF(p), not an independent uniform GF(p) vector. Constant linear-residue offsets have unit modulus and do not matter. Define C={i:c_i≠0}. Put

    ρ_p=max_(a≠0 mod p) max(|cos(2πa/p)|,|sin(2πa/p)|)<1,
    a_p=(1+ρ_p)/2,   θ_p=a_p^(1/4)<1.

The strict inequality holds for an odd prime: neither cosine nor sine of these nonzero p-th root angles has magnitude exactly one. We prove the uniform rank bound

    |S| <= θ_p^R.                                     (1)

Square the modulus using two independent uniform binary vectors x,y and substitute y=x+h over GF(2); x,h are then independent uniform:

    |S|² = E_(x,h) (-1)^{q(x)+q(x+h)}
                     ζ^{sum_i c_i [x_i−(x_i+h_i mod2)]}.

For fixed h write b=B_q(h,−) as the vector of linear coefficients in x. The quadratic derivative contributes a unit sign depending only on h times (-1)^(sum_i b_i x_i). The odd residue difference is zero at any coordinate with h_i=0; for h_i=1 it is c_i(2x_i−1), because the other bit is 1−x_i. Thus the inner expectation over x factors into independent single-bit averages.

* If h_i=0, or c_i=0, the residue factor is constant/trivial in x_i and the average vanishes whenever b_i=1.
* If h_i=1 and c_i≠0, the factor average is exactly

      [ζ^(−c_i) + (−1)^(b_i) ζ^(c_i)]/2,

  whose magnitude is respectively |cos(2πc_i/p)| or |sin(2πc_i/p)|, and at most ρ_p.

Therefore a nonzero inner product requires

    supp b ⊂ supp(h) ∩ C,

and its magnitude is always at most ρ_p^{|supp(h)∩C|} (other factors have magnitude at most one). The triangle inequality now gives a useful split.

If |C|≤R/2, the support condition implies b belongs to the binary coordinate subspace supported on C. For uniform h, b=B_q h is uniform on the polar image of dimension R. Its probability of lying in that coordinate subspace is at most 2^{|C|}/2^R≤2^(−R/2). Thus |S|²≤2^(−R/2). This argument uses the support condition only in the necessary direction; no sufficiency assumption about b,h is made.

If |C|>R/2, ignore the support indicator and use independent uniform h_i to bound

    |S|² <= E_h ρ_p^{|supp(h)∩C|}
           = [(1+ρ_p)/2]^{|C|}
           <= a_p^(R/2).

Since a_p≥1/2, both cases yield |S|²≤a_p^(R/2), which is exactly (1). We did not assume a special symplectic basis aligns with the odd residue coordinates; the rank and uniform polar-image argument work in the original shared binary template coordinates. The proof includes arbitrary linear/constant terms of q by the derivative formula.

For p=3, ρ_3=√3/2, so it admits the convenient exact rational upper bound 7/8, and a_3≤15/16. In particular

    |S|^4 <= (15/16)^R

is a conservative fully rational inequality useful for finite rank thresholds.

## 2. Approximate agreement with a low odd-linear-readout function forces bounded polar rank

Let g(η) be a Boolean-valued function which is a VERIFIED function of k odd-field affine linear readouts (coefficients over GF(p)):

    g(η)=G(L_1(η),...,L_k(η)).

The readouts are evaluated on the binary cube. The function G need not be Boolean outside its reachable residue profiles; extend its sign there arbitrarily by ±1. On the whole finite group F_p^k choose this ±1 function Ψ(y), so Ψ(L(η))=(-1)^g(η) at every actual binary mode. Its normalized additive Fourier expansion is

    Ψ(y)=sum_(λ∈GF(p)^k) hat Ψ(λ) ζ^(λ·y).

By Parseval on this finite group, sum |hat Ψ|²=1, hence sum |hat Ψ|≤p^(k/2). The affine constants of L merely multiply each character by a unit phase. Every term of

    E_η [ (-1)^q(η) Ψ(L(η)) ]

is therefore a mixed sum of §1, giving

    |E_η (-1)^(q(η)+g(η))| <= p^(k/2) θ_p^R.        (2)

Suppose these two ACTUAL Boolean functions disagree on at most ε fraction of shared binary modes, where 0≤ε<1/2. Their correlation is exactly 1−2 Pr[q≠g]≥1−2ε. Thus

    R <= [ (k/2) log p − log(1−2ε) ] / (−log θ_p).

For fixed odd p,k and ε bounded away from one-half, this is a dimension-independent upper bound on the polar rank of q. In particular when g is a Boolean degree-two polynomial over F3, the preceding odd-field pivot theorem supplies an actual representation by at most FIVE affine linear residue readouts, so k≤5. This is an approximate cross-field rigidity result: the functions need not have exactly the SAME values, although they must be compared on the same whole template cube and agree substantially more often than chance. It does not assert that every pair of low-degree representations in different fields agrees.

For mechanical verification over F3 one need not evaluate logarithms: choose an integer R_0 with

    3^(2*5) (15/16)^(R_0) < (1−2ε)^4.

Then (2) and the conservative fourth-power bound exclude agreement at error≤ε for any measured R≥R_0 and k≤5. This is an exact rational comparison for rational ε and a finite constant rank cap. For other measured k use its actual exponent. We do not use a high-rank counterexample to claim exact infeasibility of unrelated target modes.

## 3. Joint residue types and a common approximate junta

There is a stronger structural consequence once q's binary polar rank is bounded. The standard symplectic normal form over GF(2) expresses q through at most R paired linear coordinates plus at most one additional radical linear form (and an affine constant). Thus choose k_2≤R+1 verified binary linear readouts representing q as their Boolean function. Keep the k odd-field readouts representing g. Affine constants can be recorded as initial offsets. Each actual binary template variable η_i contributes a joint coefficient vector

    v_i ∈ G = GF(2)^(k_2) × GF(p)^k

to these two sets of readouts. Denote K=|G|=2^(k_2) p^k. The joint control vector is the sum of the independent Bernoulli contributions η_i v_i plus its fixed offsets. Crucially these use the same variables, not an artificial independent input to the two fields.

Fix a desired accuracy τ>0 and choose a positive integer threshold L. Call a nonzero vector type v frequent if at least L actual template variables have that identical joint coefficient vector. Let T be the actual set of variable IDs belonging to the remaining nonzero (rare) types. Ignore variables of zero joint vector, since both functions do not depend on them at all. Then

    |T| <= (K−1)(L−1).

We show that the frequent-type contributions jointly approach a uniformly distributed subgroup. For one nonzero type v of multiplicity m_v≥L, its total contribution is the sum of m_v independent bits times v, a random walk on the cyclic subgroup <v>. Its order q_v divides 2p. On that cyclic group the eigenvalue of one Bernoulli step at a character ζ_q^a is (1+ζ_q^a)/2. For every nontrivial character the magnitude is at most

    ρ_mix=cos(π/(2p))<1,

because the order is at most 2p. Thus after m_v steps nontrivial Fourier coefficients are bounded by ρ_mix^{m_v}. Fourier inversion and summing absolute deviations give the standard exact upper on total variation to the uniform distribution on <v>:

    TV_v <= (q_v−1)/2 * ρ_mix^{m_v}
         <= (2p−1)/2 * ρ_mix^L.

The frequent types are independent; convolution does not increase total variation, and triangle replacement of the individual distributions gives total variation at most

    τ_L = K(2p−1)/2 * ρ_mix^L

between their actual sum distribution and the convolution of the uniform cyclic-subgroup distributions. Convolution of uniform distributions on subgroups of a finite abelian group is uniform on their sum: each element of H_1+H_2 has the same |H_1∩H_2| decompositions as an element from each subgroup, then induct. Thus the comparator is uniform on the subgroup H_G≤G generated by the frequent types. Choose L large enough that τ_L≤τ (with L≥1; for fixed p,k_2,k,τ this is a constant independent of the number of template bits). For p3 one may use the exact rational upper ρ_mix≤7/8, choosing L via K(5/2)(7/8)^L≤τ.

Because the two factors of G have coprime exponents, every subgroup H_G splits as the product of its binary and odd-field projections:

    H_G = H_2 × H_p.

Indeed for (a,b)∈H_G, multiplying by p gives (a,0); multiplying by p+1 gives (0,b) (p odd, p+1≡1 mod p). These separated components are still in H_G, hence all tuples from the projected subgroups belong, and the reverse inclusion is trivial. This exact splitting is the decisive independence principle.

Now **condition on any assignment y to the rare actual template variables T**. The true distribution of the remaining joint control contribution is the same frequent-type random walk, independent of y; rare contributions only shift the controls by a fixed vector. Therefore after replacing the frequent contribution by the uniform distribution on H_G, its TV error is at most τ for EVERY y. Under this comparator law Q, conditional on y, the binary controls and the odd-field controls are independent uniforms on their respective shifted subgroups H_2,H_p. The actual law P of (rare assignment, control vector) is within TV≤τ of Q (same uniform rare marginal and this conditional bound). Hence event probabilities concerning the two functions and any function of the rare variables differ by at most τ between the two laws.

Let p_y=Pr_Q[q=1|y], q_y=Pr_Q[g=1|y]. Conditional independence under Q makes their disagreement probability

    e_y=p_y(1−q_y)+(1−p_y)q_y.

Define a Boolean junta J(y) to be a majority value of q under this conditional uniform binary subgroup (tie arbitrarily). It depends only on actual template coordinates T. If J=0 then p_y≤1/2, and if J=1 then p_y≥1/2. For all p_y,q_y, e_y≥min(p_y,1−p_y), since minimizing over the other probability sets it to one of the endpoints. More precisely, if J=0 then e_y≥(1−p_y)q_y≥q_y/2, so g's conditional error relative to J is at most 2e_y. If J=1 then e_y≥p_y(1−q_y)≥(1−q_y)/2, giving the same bound. Thus under Q:

    Pr[q≠J|y] <= e_y,
    Pr[g≠J|y] <= 2 e_y.

If the actual disagreement is at most ε, TV comparison gives E_y e_y≤ε+τ. Transfer the two junta errors back to the actual law to conclude

    Pr_P[q≠J] <= ε+2τ,
    Pr_P[g≠J] <= 2ε+3τ.                             (3)

Everything here is a real event probability on the uniform binary cube. This is a dimension-independent robust common junta approximation for fixed ε<1/2, τ>0 and bounded k,p, since §2 bounds R and thus k_2,K,L. One may instead choose at each y the majority minimizing the SUM of the two conditional errors; their minimum sum is min(p_y+q_y,2−p_y−q_y)≤2e_y, giving the alternative total actual error≤2ε+4τ. The single-majority version (3) is useful when preserving the binary response is the main objective.

The junta is mechanically acquired from the supplied function coefficient/readout representations: compute their joint coefficient type vectors, select the actual rare IDs, form H_2 by binary Gaussian span of the frequent vector projections, and evaluate the majority by enumerating its at most 2^(k_2) control vectors for each rare assignment. The function can be evaluated this way or stored as a small truth table if measured sizes permit. For fixed p,k,ε,τ all these support/field-enumeration factors are constants, polynomial work in the original template dimension, though the constants may be enormous. We do not claim favorable growing-parameter complexity. Unlike the exact CRT theorem (which gave a four-bit real quadratic junta for EXACT same-function GF2/GF3 degree two), this theorem tolerates approximate agreement with weaker quantitative constants and does not assert the junta itself is quadratic or exactly represented in both fields.

## 4. Exact disagreement verification for the measured quadratic banks

For a supplied q over GF(2) and Boolean degree-two g over F3, verify the function coefficient forms and g's Boolean identity first. The odd-field pivot theorem gives the k≤5 linear residue representation of g. Compute R by actual binary polar Gaussian elimination. If R violates the exact rank cap of §2, the pair cannot have error≤ε, so it may be rejected from the low-disagreement class without approximating the true agreement.

For every pair with rank within that cap, acquire the at most R+1 binary controls as above, and the joint contribution vectors v_i. Their exact distribution on G is mechanically computable by additive residue DP: start count 1 at zero, at each template variable add either zero or its fixed vector, updating counts by c_new(z)=c(z)+c(z−v_i); add fixed affine offsets at the end. Evaluate both functions at each reachable residue and sum disagreement counts. The resulting rational error ε_i is exact (denominator 2^d), with polynomial integer bit lengths. Work is O(d |G|) group operations plus measured field/coordinate decoding. For fixed ε,p3,k≤5 the rank cap and |G| are constants even if d is large. This removes an assumption of a separately supplied probabilistic agreement estimator. It does NOT remove the premise of two explicitly acquired candidate response-function banks on the same template; verifying their agreement is distinct from finding them.

If a measured pair passes the chosen ε threshold, the rare-coordinate junta construction of §3 then gives a declared approximation to the binary response with error≤ε_i+2τ. Pairs that fail the threshold, or whose polar rank already excludes it, can be treated as unrepresented coordinates with trivial error bound one. Repeated actual material IDs must still be counted with their actual physical multiplicities when using this lemma for a native source.

## 5. Conditional actual legal near synthesis by local junta expectation

This gives a concrete gap-facing corollary in the actual positive cubic native problem, without a global small template rank. Suppose for EVERY actual physical material i we have a verified binary quadratic response function f_i on a common full binary affine template cube H and an odd-field Boolean degree-two candidate g_i on the same binary coordinates (or some unrepresented IDs, to be paid). These functions need not themselves be universally exact targets. Their acquisition or good agreement is NOT presumed for arbitrary inputs.

Measure the expected number P_0 of actual count-one row failures of the binary f-family under uniform template modes, i.e. expectation of the number of rows whose three integer bits are not exactly one. This is exact polynomial work per actual row for the supplied binary quadratics: their three-bit joint profile distribution is determined by Walsh inversion of eight quadratic Gauss sums, as in the prior measured joint-profile theorem; sum the probabilities of all non-onehot tuples. Count every actual owner. There is no assumption this expectation is small unless verified.

For each represented material run the exact agreement classification of §4 with fixed ε<1/2 and τ>0. Construct a rare-coordinate junta J_i approximating f_i for the passing pairs, and choose an arbitrary constant Boolean output (e.g. zero) for failed/unrepresented materials. Denote the latter actual set B_bad and put

    E_H = |B_bad| + sum_(passing i) (ε_i+2τ).

By (3) and the trivial error bound one at the bad IDs, the expected physical Hamming distance between f(η) and J(η) is at most E_H. Both are actual bit vectors for every mode. Changing one physical material changes the count-one status of at most its three incident actual rows. Therefore pointwise, if P_f and P_J denote count-one row defects,

    P_J(η) <= P_f(η)+3 Hamming(f(η),J(η)),

and in particular

    E P_J <= P_0 + 3 E_H.                            (4)

Every J_i depends on a bounded number of ACTUAL template coordinate bits (fixed ε,τ and odd readout rank); constants at bad materials depend on none. Thus a row's failure indicator depends on the union of its three junta supports, a bounded explicit set. Its exact conditional expectation under any partial template-bit assignment is computed by enumerating its remaining relevant local bits only. Apply deterministic conditional expectation for the sum of ALL actual row failure indicators: fix each template bit to whichever value has no larger conditional expected defect. One obtains a real mode η with

    P_J(η) <= P_0+3E_H.

This is polynomial in actual size and template dimension for fixed ε,τ and low odd readout rank (with the junta support/lookup factors explicit); it uses no global small template dimension or global low control span. It is a genuine local-function rounding from the measured approximate cross-field response banks, not a theorem that they can always be acquired or agree with a true target. We no longer assert universal response correctness or preservation of prescribed template readouts by this approximation; the output is judged on all original physical rows.

Finally let W be the actual selected weight of J(η), and let n_j be the number of actual rows of count j. Its parity defect is D_0=n_0+n_2 and count-one defect P_J=n_0+n_2+n_3. Actual cubic degree counting gives

    3W−N = −n_0+n_2+2 n_3.

Assume N divisible by three (as in the native fixed-gap promise). If W≤N/3 it is already legal and D_0≤P_J. Otherwise delete any W−N/3 selected materials, affecting at most three row parities each. The legal actual D is then at most

    D_0+3(W−N/3)=2(n_2+n_3) <= 2 P_J.

Together with (4) this gives the fully measured near bound

    D <= 2P_0 + 6 E_H.

The final legal weight and actual physical parity residual are verified. When this bound is below a known fixed-gap NO threshold δN it is a true legal below-gap witness; no general negative inference from a failed certificate. This is not a universal LP/row-moment approximation, and no arbitrary close same-field or cross-field functions are assumed. It is a conditional bridge from TWO supplied polynomial response descriptions with verified average defect and substantial shared agreement to small local junta rounding.

## 6. Fixed exact controls and limitations

Pure abstract JavaScript replay/result records:

    ../replay/c3-b4-native-abstract-mixed-quadratic-binary-ternary-exponential-sum-rank-bound-residue-mixing-robust-cross-field-junta-fixed-control-20261228-replay.js
    ../replay/c3-b4-native-abstract-mixed-quadratic-binary-ternary-exponential-sum-rank-bound-residue-mixing-robust-cross-field-junta-fixed-control-20261228-result.json

checked 169,500 mixed sums (all GF2 degree≤2 polynomials and all F3 linear residue vectors on d=1..4; 40,532 small-C and 128,968 large-C cases). The squared complex magnitudes were computed exactly in Eisenstein integer numerator coordinates, and each case-wise bound was checked as an integer rational inequality using ρ≤7/8. Also all 12 local single-bit factor cases, 96 cyclic residue mixing controls on orders2,3,6 up to32 steps, and 3,310 rational independent conditional majority-error grid pairs passed. One fixed abstract rare-coordinate example used a rare bit a and 24 frequent bits of joint binary/ternary type: q=a times their binary parity; g=a times the indicator of their sum modulo three equaling zero (a Boolean function of two affine F3 readouts; NOT asserted quadratic over F3 in that example). Exact binomial residue counts illustrate the subgroup mixing/rare junta. All controls no tuning or physical data. These finite checks do not prove the general rank/exponential/mixing theorem; the preceding arguments do.

The bound becomes weak if disagreement approaches one-half or the odd linear generator count grows. Exact same-function low-degree over GF2/GF3 has the stronger real-degree≤2 and at most four relevant coordinates by the earlier sharp CRT derivative theorem; the present theorem is a robust approximate alternative, not a claimed quantitative strengthening of that exact result. It relies on full uniform binary mode cubes, shared coordinate interpretation across fields, true verified Boolean outputs, and fixed/explicitly measured polynomial response descriptions. No universal same-function approximation, favorable rank/rare type, NP⊆QP/BPP or general fixed-gap solver follows.
