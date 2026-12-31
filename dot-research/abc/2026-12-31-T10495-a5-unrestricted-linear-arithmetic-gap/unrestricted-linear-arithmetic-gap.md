# Quantitative unrestricted proportional arithmetic gap

This strengthens the qualitative gap in unrestricted-proportional-arithmetic-rigidity.md, for the actual geometric A5 model, not a transport surrogate. Retain fixed h≥1, M=K+h, δ=1/(2M−1), a=(M−1)δ,b=Mδ. Let r/K→β∈(0,1), μ=1/β, f(x)=floor x+frac(x)^2 and g=1−β f(μ)≥0. For an arbitrary actual r-saving sequence (no common-free or zero-height restrictions) put C_K=c h²/(4Kr). Then

    liminf C_K ≥ 1+ min { β²/(512h), β g/2304 }
               ≥ 1+ β² g/(2304h).

The constants are deliberately conservative; no sharp general proportional formula is claimed. The dependence is now linear in the arithmetic defect g (for fixed h,β), not merely qualitative.

## 1. A PSD negative-graph norm principle

If R≽0 is real symmetric, diag R≤a and positive off-diagonal part P has row sums ≤B, then

    ||R||op ≤ 2(a+B).

Write R=D+P−N with D diagonal, P,N entrywise nonnegative symmetric off-diagonal matrices (all offdiagonal signs assigned to their respective parts). From |x|ᵀR|x|≥0, we have |x|ᵀN|x|≤|x|ᵀ(D+P)|x|; then xᵀRx≤|x|ᵀ(D+P+N)|x|≤2|x|ᵀ(D+P)|x|≤2(a+B)||x||². No assumption about row sums of the NEGATIVE part is used. In particular a PSD Z-matrix with diagonal ≤a has norm ≤2a. This is the key to linear-in-defect rigidity; a Frobenius × rank trace estimate would only give a square-root error.

## 2. Near-optimal sequences and quantitative height concentration

Pass to a subsequence where C_K→C₀=liminf C_K is finite (otherwise trivial). Earlier finite lower gives C₀≥1. If C₀−1≥β²/(512h) the first bound is automatic. Otherwise fix any constant ξ with

    C₀−1 < ξ < β²/(512h)

and take all K sufficiently large that C_K≤1+ξ<2. At the end take ξ↓C₀−1, allowing ξ→0 if C₀=1.

Use the actual rigid decomposition from proof.md,

    y_i=(sqrt b+s_i)e + W_i + z_i,   S=Σs_i,   s_i≥0.
    Z_ij=z_i·z_j≤−δ−sqrt b(s_i+s_j)+(cM−1)s_i s_j  (i≠j)
    Z_ii≤a,
    ||Σ W_i||²+||Σ z_i||²≤hKδ(1−θ),   θ=2sqrt b S/(hδ)≤1.

The affine-kernel inequality used in the preceding rigidity packet gives p,q,z with p>0, p≤q, p+r q≤1, z≤C_K r θ² p q, and

    1≤ C_K r θ² q(1−q+p)+sqrt(h z(1−θ)).

Here q is the larger of two normalized weighted heights in a dependence avoiding the r−1 largest heights. Thus q≤1/r, z≤2/r. It follows that C_K r θ² q≥1−o(1). Since both θ≤1 and rq≤1, for fixed ξ>0 and sufficiently large K this gives θ≥1−ξ and rq≥1−2ξ. Let Top be the r largest actual heights. Each normalized height p_i=s_i/S in Top is ≥q≥(1−2ξ)/r by the excluded-high-height dependence. Hence

    Σ_{i∉Top} p_i≤2ξ,
    Σ_{i∈Top}|p_i−1/r|≤4ξ,
    Σ_{i∈Top}(p_i−1/r)_+≤2ξ.

The last two follow by separately summing the at-most-2ξ negative deficits, and using total Top mass≤1. Also

    c M S² = C_K r Kδ θ² ≤2r
    ||Σ z_i||² ≤h ξ,  ||Σ W_i||²≤h ξ,

since Kδ≤1. Actual S=Θ_h(1/K).

## 3. Uniformly conditioned low block and linear cross-trace control

Put τ=β/32. Let L be all indices outside Top with p_l≤τ/r, H its complement. Let Core be Top indices with p_i≤2/r. The mass bounds yield

    |H|≥r;
    K−r−|L|≤2ξ r/τ=64ξ r/β;
    |Top\Core|≤2ξ r.

Eventually r/K≥β/2 and rδ≥3β/8. For distinct low indices l,j, the positive product cM s_l s_j≤2r Kδ τ²/r²≤4τ² δ/β<δ, so Z_L L is a PSD Z-matrix. With t=Σ_i z_i and A_l=cM s_l S, its row sums satisfy

    Σ_{j∈L} Z_lj ≥ −|z_l·t|+|H|δ−A_l
                 ≥ −sqrt(h ξ/2)+3β/8−2τ ≥β/4.

We used a<1/2 and ξ<β²/(512h); in particular sqrt(hξ/2)≤β/16. Nonpositive offdiagonals give λ_min(Z_LL)≥β/4 by diagonal dominance, hence the low vectors are independent. Its inverse is nonnegative entrywise: solve Z_LL x=y≥0; a negative minimum coordinate would give a negative corresponding y by the positive row sums, contradiction. Also Section 1 gives ||Z_LL||op≤1. If L is empty these matrix conclusions are vacuous (projection is zero); for sufficiently small ξ as here L could be small when β is close to one, but no lower cardinality assumption is needed.

Set B_lj=(cM−1)s_l s_j and e_lj=B_lj−δ−Z_lj≥0 for l∈L,j∈H. Then as in the preceding rigidity proof,

    Σ_H B_lj≤A_l,   Σ_H e_lj ≤ hδ + A_l + u_l,
    u_l=|z_l·t|.

The second uses the low-low upper of Z_lj and Z_ll≤a; its constant is a−(K−1)δ=hδ. Therefore

    Σ_H (Z_lj+δ)^2 ≤ (2A_l+hδ+u_l)^2
                    ≤3(4 A_l² + h²δ² + u_l²).

Crucially, summing the low-height product squares is sharper than using the pointwise threshold alone:

    max_l A_l≤2τ=β/16;
    Σ_L A_l ≤ cM S² · 2ξ ≤4ξ r;
    Σ_L A_l² ≤ β ξ r/4.

And the entire mean term satisfies Σ_L u_l² ≤||Z_LL||op·||t||²≤hξ, using the low PSD Z-matrix norm bound. Hence

    ||Z_LH+δ 1_L 1_Hᵀ||F² ≤3β ξ r+o(r),
    ||Z_LH||F² ≤6β ξ r+o(r),

where h fixed, |L| h² δ²=o(r), the mean term O(1), and the baseline squared norm δ² |L||H|=O(1). Projection onto span of the independent low free vectors therefore costs total squared norm at most

    tr (Z_HL Z_LL^−1 Z_LH) ≤ (4/β) ||Z_LH||F² ≤24 ξ r+o(r).

This is linear in ξ.

## 4. Linear rank-times-operator-norm estimate of the residual high space

For l∈L,i∈Core the positive product bound is cM s_l s_i≤4Kδ τ/r≤8τδ/β=δ/4, so all Z_li<0. Thus the Core projection Gram is entrywise nonnegative, by the entrywise nonnegative inverse. The residual Gram R of these Core vectors orthogonal to the low span is PSD, diag≤a, and has

    rank R ≤ K−1−r−|L| ≤64 ξ r/β;
    R_ij ≤ Z_ij ≤ cM s_i s_j ≤8/r   (i≠j).

The rank assertion uses actual allowed total free dimension K−1−r; if low-space dimension exceeded this bound the sequence could not exist. The last inequality uses cM S²≤2r and p_i,p_j≤2/r. As |Core|≤r, the positive off-diagonal part has row sums ≤8. Section 1 gives ||R||op≤17, so

    tr R ≤ 1088 ξ r/β.

No assumption about the negative support of R or residual rank eigenvalue shapes is needed. The omitted Top labels cost ≤(1/2)·2ξ r=ξ r. Combining the projection trace, residual trace, and omitted labels yields

    Σ_Top ||z_i||² ≤ (25+1088/β) ξ r + o(r).

Their actual unit norm then yields the aggregate old norm bound

    liminf (1/r)Σ_Top ||W_i||² ≥ 1/2 − (25+1088/β) ξ,

since total height corrections over Top are ≤2sqrt b S+S²=O(1/K), while a→1/2. Unlike the qualitative theorem, there is no need to select a vanishing-fraction core of nearly norm-saturated labels.

## 5. Full-column clipping and the explicit arithmetic gap

Use the true nonnegative shifted score table Q of all K labels, divided by sqrt b, as in unrestricted-proportional-arithmetic-rigidity.md. Its column sums within each old part are M s_i, row deviations from S have squared total ||Σ W_i||²≤hξ, and

    Σ_{ℓ,j} Q_{ℓji}²=||W_i||²+cM s_i².

Normalize Q/S to U; its total squared row deviation is O_h(K²), over cM=Θ(K³) rows. Clip entries above 1. If E_i denotes lost square energy per column, every row with positive excess Δ loses at most 2Δ+Δ², so Σ_i E_i=O(K^(5/2))+O(K²)=o(c r). Each clipped column in one old part has total ≤M p_i and entries ≤1, hence squared sum≤f(M p_i). Therefore

    Σ_Top ||W_i||² ≤ c S² [Σ_Top f(M p_i)+(Σ_i E_i)/c].

The continuous f is 2-Lipschitz (each interval between consecutive integers has derivative in [0,2]), so Σ_Top f(M p_i)≤r f(M/r)+8 ξ M. Finally c S² = C_K r Kδ θ²/M tends at most (1+ξ)β/2. The old-norm lower and cap now give

    1−(50+2176/β)ξ ≤ (1+ξ) [β f(μ)+8ξ].

Because βf(μ)≤1 and ξ<1, the right side is ≤β f(μ)+17ξ. Rearranging,

    g=1−β f(μ) ≤ (67+2176/β) ξ ≤ 2304 ξ/β.

Taking ξ↓C₀−1 proves C₀−1≥β g/2304 in the small-gap regime; the complementary regime gives the displayed minimum. Since h≥1, 0<β<1 and g≤1, both members of that minimum are ≥β² g/(2304h), proving the simpler second lower.

This quantitative statement pertains to actual unrestricted rank savings. It makes no claim that either term in its conservative lower is attained, and does not close the sharp unrestricted proportional arithmetic conjecture. The new cross-step is the PSD positive-part norm principle, with low-space concentration converting the old approximate rigidity into a linear arithmetic-defect bound.