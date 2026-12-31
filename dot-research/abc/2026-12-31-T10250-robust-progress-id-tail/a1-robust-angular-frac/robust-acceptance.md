# Log-free fractional robust angular progress at an actual source

This strengthens the log-free fractional smooth-curve result in proof.md. At a source translated to 0, use the same arbitrary actual finite stock, allowed directions on a supplied C² unit-speed curve of length L and second-derivative bound K, and actual λ-badness parameter δ=1−λ^-2. Put τ=δ/8. For a query q=ℓu(t), ℓ>0, h=1/(2ℓ), call an actual inverted site w=p/||p||² robustly accepting when

    u(t)·w − τ ||w|| > h.                              (R)

An actual robustly accepting physical neighbor remains strictly improving for every direction v satisfying ||v−u(t)||≤τ, at the same actual radial query length ℓ. Indeed v·w≥u(t)·w−τ||w||>h. Equivalently for the original query,

    ||q||²−||q−p||² > 2τ ||q|| ||p||,

by multiplication of (R) by the positive factor 2ℓ/||w||². Thus this is a real geometric progress margin, not a change in exact NN rank or beam-transcript semantics.

**Theorem.** The fractional hitting-set optimum for robustly accepting actual sites over EVERY truly λ-bad query on the supplied curve is O((1+sqrt L+(1+K)L)/sqrtδ), with absolute constants independent of ambient dimension, stock radius aspect, and stock cardinality.

### Proof by a precise shifted-cosine reduction

For each actual bad-query label, let the chosen true bad target w_i have norm W_i, r_i=w_i/W_i, c_i=u_i·r_i>sqrtδ, and actual threshold h_i=1/(2||q_i||). The previous exact bad-ray threshold proves

    h_i/W_i < c_i−δ/(4c_i).

Define shifted cosine ĉ_i=c_i−τ. Since τ=δ/8≤c_i/8, ĉ_i≥7c_i/8>sqrtδ/2 and ĉ_i>0. Furthermore

    δ/(4c_i)−τ ≥ δ/(8c_i)
                   ≥ 7δ/(64 ĉ_i)
                   ≥ δ/(16 ĉ_i).

The first inequality uses c_i≤1; the second uses ĉ_i/c_i≥7/8. Hence

    h_i/W_i < ĉ_i−δ/(16ĉ_i)
             = ĉ_i [1−δ_hat/(4ĉ_i²)],
    δ_hat=δ/4.

In particular the true bad target itself robustly accepts, so robust traces of actual bad queries are nonempty. An original physical site may robustly accept without making the source itself λ-bad, which is permitted.

For two labels mutually failing in the robust acceptance sense, with directions u_i,u_j and actual own thresholds,

    (u_j·r_i−τ) W_i ≤ h_j
                     < ĉ_j W_j [1−δ_hat/(4ĉ_j²)],
    (u_i·r_j−τ) W_j ≤ h_i
                     < ĉ_i W_i [1−δ_hat/(4ĉ_i²)].

Set b_i=u'(t_i)·r_i and m_hat_i=sqrt(ĉ_i²+b_i²). Because 0<ĉ_i≤c_i and u_i,u'_i are orthonormal, sqrtδ_hat<ĉ_i≤m_hat_i≤1. Set normalized A_i=ĉ_i/m_hat_i>0 and B_i=b_i/m_hat_i, hence A_i²+B_i²=1 and an angle β_i∈(−π/2,π/2) as before. For same-band consecutive parameter gap h, the actual normalized cross scores are now

    X=(u_j·r_i−τ)/m_hat_i=A_i+h B_i+e_i,
    Y=(u_i·r_j−τ)/m_hat_j=A_j−h B_j+e_j,
    |e_i|,|e_j|≤K h²/(2μ),

identically the Taylor control from proof.md: subtracting the constant τ does not change derivatives. In the positive-cross case, multiply the displayed strict threshold inequalities to get

    XY < A_iA_j (1−δ_hat/(4ĉ_i²))(1−δ_hat/(4ĉ_j²)).

This is precisely the product-margin hypothesis used in proof.md, with the effective δ_hat and shifted normalized projection coordinates. Its proof requires only this threshold product, A_i²+B_i²=1, m_hat_i≤1, the stated Taylor remainders and ĉ_i>sqrtδ_hat. It never uses the unshifted identity c_i=u_i·r_i after deriving those premises. The zero/nonpositive cross drift estimates likewise use only the expansion and actual strict own support. Thus the entire band/telescoping proof applies with δ_hat in place of δ, and clique count at most the earlier explicit bound divided by sqrtδ_hat= sqrtδ/2. Duplicate directions again cannot mutually fail because their own shifted scalar scores strictly exceed their respective thresholds.

Finally form finite robust acceptance traces on the actual finite stock. The usual fractional LP dual and weighted ordered-coverage argument with this mutual-robust-failure clique graph gives fractional optimum ≤2 times the bound, just as for ordinary improvement. All target identities are actual original sites. This proves the theorem.

### Integer progress and prior-result scope

Robust acceptance ranges are open affine halfspaces on the lifted finite points (w,||w||)∈R^{d+1}: their normals are (u,−τ) and thresholds h. The general strong epsilon-net theorem therefore gives an actual integer robust hitting set of size O((d+2)F log(2F)), where F denotes the robust fractional upper above. In original ambient dimension d≤2 the lifted points lie in dimension at most 3, so the known linear strong halfspace net and weighted strict-trace transfer in linear-3d-net-prior-transfer.md remove the logarithm for robust integer coverage. This does not assert a log-free robust integer theorem in original ambient d=3 (which lifts to 4), nor a log-free integer theorem for arbitrary high ambient.

This strengthened condition is useful when comparing an actual query direction to a certified surrogate: the same selected robustly accepting site strictly improves all directions in its τ-neighborhood at fixed query radius. It does not prove empirical recall, wall-clock gains, or path exactness under quantization.