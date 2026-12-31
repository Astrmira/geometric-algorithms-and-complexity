# Uniform coset-array convolution: label-collision Rényi and Shannon penalties

## Setting and result

Fix compact Lie G, closed H of positive codimension k=dim G−dim H, and tube radius e→0. Allow arbitrary finite numbers (possibly growing without bound as e→0) of distinct left cosets a_i H and distinct right cosets H b_j. Let f,g be nonnegative input profiles supported respectively in their radius-e tube unions. Assign measurable disjoint partitions of the two input supports to their coset labels, writing f=Σ_i f_i, g=Σ_j g_j with each piece supported in its corresponding tube. Tube overlaps cause no problem: any deterministic assignment to one eligible input label suffices.

Group the products into distinct labelled submanifolds S_l=a_i H b_j. Let l(i,j) be the label, u_l=Σ_(i,j:l(i,j)=l) f_i*g_j and u=Σ_l u_l=f*g. By bi-invariance, u_l is supported in the radius-2e tube T_l of S_l. For u(z)>0 put w_l(z)=u_l(z)/u(z) and m(z)=#{l:z∈T_l}.

**Forward Young with actual label collisions.** For fixed 1<p,q,r<∞, 1/p+1/q=1+1/r, let Y be the one-dimensional Euclidean sharp constant, and C_e the uniform one-H tube forward operator norm, which tends to Y^k. Then

    ||f*g||_r/(||f||_p||g||_q)
       ≤ C_e · [ E_(u^r/∫u^r) Σ_l w_l(Z)^r ]^(−1/r).            (1)

This is uniform in the array size and inputs, and does not assume any separation of product tubes. In particular, if m(z)≤M_e a.e., the factor is at most M_e^(1−1/r). If under the actual r-escort output law the label collision factor EΣ w_l^r→1, it gives exactly the sharp Y^k upper even with many geometrically overlapping tubes. Another upper bound on the factor in (1) is exp[(1−1/r)E_(u^r/∫u^r)H(w(Z))], where H is discrete Shannon entropy.

**Shannon entropy with exact conditional information penalty.** Suppose f,g are independent probability input laws of finite Haar entropy with the indicated label partitions. Let I,J be their deterministic labels, L=l(I,J), Z=XY. For every fixed λ∈(0,1),

    liminf [ h(Z)−λ h(f)−(1−λ)h(g)
            +H(L|Z) − D_λ ] ≥ (k/2)H_binary(λ),             (2)

for sequences e→0, where the nonnegative discrete gain is

    D_λ=H(L)−λ H(I)−(1−λ)H(J) ≥0.

The actual conditional Shannon penalty H(L|Z)=E_u H(w(Z)) is at most E_u log m(Z), often much smaller. Thus for example if limsup H(L|Z)≤K with finite K, then

    liminf exp(2h(Z)/k)/[exp(2h(f)/k)+exp(2h(g)/k)]
           ≥ exp(−2K/k).                                    (3)

It is sharp at K=0 in the sense of the best universal upper example for a single compatible tube. Distinct product tubes need not be disjoint if the actual output label uncertainty tends to zero.

**Reverse bound under bounded geometric multiplicity.** For interior 0<p,q,r<1, use a=1/p−1, b=1/q−1, c=a+b=1/r−1, λ=a/c. If limsup M_e≤M<∞, the Hölder interpolation of the preceding tube theorem gives

    liminf ||f*g||_r/(||f||_p||g||_q)
        ≥ exp[(k c/2)H_binary(λ)] M^(−c),                   (4)

and of course the ordinary reverse bound 1 if this is smaller. Neither previous tube bound nor (4) asserts the exact sharp reverse Gaussian constant.

All quantities concern actual physical coset products and labelled convolution pieces. In particular geometric multiplicity and actual conditional information are different. This theorem does not claim a global singular result when significant product label uncertainty is uncontrolled.

## 1. Latin-rectangle product labels

For fixed i, equality a_i H b_j=a_i H b_(j') implies H b_j=H b_(j'), hence j=j'. For fixed j use right cancellation and distinct left cosets similarly. Thus the label map is injective along every row and every column; no commutativity or normality of H is required. Distinct product sets might intersect without coinciding, which is precisely why they receive different labels.

The following discrete convolution bound holds for any such Latin rectangle and nonnegative arrays A_i,B_j,C_l:

    Σ_(i,j) A_i B_j C_(l(i,j)) ≤ ||A||_p ||B||_q ||C||_(r').

To see this, put α=1/p,β=1/q,γ=1/r', with α+β+γ=2. Split each summand as

    (A_i^p B_j^q)^(1−γ)
    (A_i^p C_(l)^r')^(1−β)
    (B_j^q C_(l)^r')^(1−α).

The three exponents sum to one and recover exactly the original product. Hölder on the finite pair index set bounds the sum by the product of the three corresponding summed powers. Row injectivity gives Σ_(i,j) A_i^p C_l^r'≤(Σ A_i^p)(Σ C_l^r'), column injectivity gives the analogous B bound, and the first factor separates exactly. Collecting exponents proves the claim. By duality this is equivalently

    ||(Σ_(i,j:l(i,j)=l) A_i B_j)_l||_(ell^r)
           ≤ ||A||_(ell^p)||B||_(ell^q).

No algebraic group of labels is assumed.

## 2. Forward bound by actual Rényi label collision

The uniform tube theorem for compatible left/right cosets gives

    ||u_l||_r ≤ C_e Σ_(i,j:l(i,j)=l) ||f_i||_p ||g_j||_q,

using the norm triangle inequality and translation invariance for each pair. Apply the discrete result of §1 to A_i=||f_i||_p, B_j=||g_j||_q. Input partitions are disjoint so their ell^p and ell^q norms are exactly the original input norms. Therefore

    (Σ_l ||u_l||_r^r)^(1/r) ≤ C_e ||f||_p||g||_q.

On the other hand, by positivity,

    Σ_l ||u_l||_r^r = ||u||_r^r E_(u^r/∫u^r) Σ_l w_l(Z)^r.

This is an exact identity, which proves (1). If at most M labels are possible at any output, the conditional probability vector satisfies Σ w_l^r≥M^(1−r) by convexity (zero entries harmless). Also Jensen using the w_l distribution gives Σ w_l^r=E_w exp[(r−1)log w_l]≥exp[−(r−1)H(w)]. A further Jensen under the output escort yields EΣ w_l^r≥exp[−(r−1)E H(w)]. These prove the two claimed simpler penalties. Zero convolution is trivial; for nonzero inputs its positive integral ensures the escort measure is defined and forward Young ensures finite norm.

## 3. Entropy gluing without losing mixture labels

For fixed λ∈(0,1) and γ∈(0,1), let α=1−λγ,β=1−(1−λ)γ. The finite-exponent argument of nonabelian_uniform_tube_entropy_and_reverse_lower_final/proof.md gives for each normalized pair of input components f_i/Pr(I=i), g_j/Pr(J=j), translated from their compatible coset tubes,

    h(Z|I=i,J=j) ≥ λ h(X|I=i)+(1−λ)h(Y|J=j)
                       − log C_e(α,β,γ)/γ.

The same C_e applies uniformly to all pair labels and **all** component masses. For fixed e the number of pieces is finite, and normalized component entropies are finite (truncating an input density of finite entropy to a positive-mass subset preserves finite entropy after normalization). Every output conditional entropy is finite by entropy monotonicity and compact probability Haar. Sum the inequality over independent I,J:

    h(Z|I,J) ≥ λ[h(f)−H(I)] +(1−λ)[h(g)−H(J)]
                       − log C_e(α,β,γ)/γ.

The two input chain identities are exact because I and J are deterministic functions of their respective inputs; the density supports of the partition pieces are disjoint. Since L=l(I,J) is a function of I,J, the information identity for continuous Z and finite labels gives

    h(Z) = h(Z|I,J)+I(Z;I,J)
         ≥ h(Z|I,J)+I(Z;L)
         = h(Z|I,J)+H(L)−H(L|Z).

Independence and row/column injection imply H(L|I)=H(J) and H(L|J)=H(I), so H(L)≥max(H(I),H(J)), establishing D_λ≥0. At each z the conditional law of L is exactly w(z) by the definition of u_l and the independence of input components. It has at most m(z) positive entries, hence H(L|Z)=E_u H(w(Z))≤E_u log m(Z). All these identities hold for arbitrary finite label counts at each j; no bound on label entropy is needed for their exact cancellation.

Combining yields the desired inequality with constant −log C_e/γ before any limit. For fixed γ first let e_j→0, using C_e→Y^k; then γ↓0 and the elementary endpoint −log Y/γ→H_binary(λ)/2. This proves (2) with no assumption of uniform exponent-boundary errors or comparable component masses.

If H(L|Z) is ultimately bounded by K+o(1), drop the nonnegative D_λ. For (3) a violating subsequence must have bounded entropy differences, by ordinary entropy monotonicity when they diverge; select a convergent difference and maximize over fixed λ exactly as in the single-tube EPI proof. This gives the factor exp(−2K/k). The same derivation shows an even stronger correction when D_λ is large or actual label uncertainty smaller than its geometric bound. For K=0 the one-coset Gaussian normal examples give sharpness.

## 4. Approximate support variants and geometric multiplicity

For forward Young, if the indicated tubes carry 1−o(1) of each input p- and q-power mass, truncate the inputs to those tube unions. Ordinary Young and the triangle inequality control the difference of the convolution in L^r by o(||f||_p||g||_q). Thus any bound from (1) for the truncated convolution transfers to the full ratio, with additive o(1).

For entropy, suppose the two independent input probabilities give masses A_j,B_j tending to one in their corresponding eligible tube unions, not necessarily entropy-integrable uniformly. Let X_0,Y_0 be the normalized inner inputs and X_1,Y_1 the outside parts if nonempty. The finite-γ, fixed-λ inequality of §3 holds for X_0Y_0 with its own actual label penalty K_j=H(L|X_0Y_0) and discrete gain D≥0. For every other pair of inner/outside labels use ordinary entropy monotonicity to bound the pair entropy below by the same weighted linear mixture of its two entropies. Entropy concavity for the four-pair output mixture and the exact input disjoint-mixture entropy formula now give

    h(XY) ≥ λ h(X)+(1−λ)h(Y)
       − λ H_binary(A_j)−(1−λ)H_binary(B_j)
       + A_j B_j [−log C_e/γ − K_j].

Thus if limsup K_j≤K<∞, the binary penalties vanish and the two-stage endpoint proof gives exactly (3) for the **full original input**. In particular the approximate support mass may approach one arbitrarily slowly, and the omitted tails may carry diverging entropy. The argument cancels all component entropies algebraically rather than discarding a small mass multiplied by an uncontrolled large entropy.

For reverse Young, if geometric multiplicity M_e is bounded, the forward trilinear constant from (1) at dual exponent 1/γ is at most C_e(α,β,γ) M_e^γ. Repeat the positive Hölder transfer in the previous tube entropy/reverse proof: θ∈(0,r), γ=c θ/(1−θ), α=1−λγ,β=1−(1−λ)γ, to conclude

    reverse ratio ≥ [C_e(α,β,γ) M_e^γ]^(−(1−θ)/θ).

First take e→0 at fixed θ, then θ↓0; M_e^γ penalty becomes M^(−c), and the Y factor gives (4). If the eligible tube union contains 1−o(1) of each escort p/q-power mass, truncation and monotonicity of the reverse quasi-norm preserve this bound for the full inputs.

## Scope

This is an intermediate geometry-independent reduction between single-tube local control and fully unrestricted singular concentration. It treats arbitrarily many macro cosets even when their product sets intersect, tracking their actual conditional label information. Its central obstacle for extending to arbitrary high-energy input is locating suitable label partitions with low output uncertainty; no general inverse localization has been assumed. The label operation is an actual partial Latin rectangle of group cosets, not an unconstrained synthetic pairing. Dependencies are the uniform tube forward and its entropy/Hölder endpoint transfer; all discrete inequalities are proved above.
