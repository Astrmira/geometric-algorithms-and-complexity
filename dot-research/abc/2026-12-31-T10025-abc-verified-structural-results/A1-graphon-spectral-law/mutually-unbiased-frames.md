# Mutually unbiased frame mixtures: stronger rank-five and large-nullity spectral constructions

This supplement provides genuine non-block geometric mechanisms for the graphon spectral constant Γ_r, strengthening the separate D4/ETF examples. It does not prove the general projection-constant saturation conjecture.

## General mutually unbiased frame spectral mixture

Let F_j (j=1,...,t) be real unit tight frames in the same R^r, with m_j representatives, each equiangular with off-diagonal absolute dot a_j>0 or an orthonormal basis (then m_j=r,a_j=0). Suppose each distinct pair of frames is mutually unbiased: cross absolute dots are 1/sqrt r. Give frame j total probability mass p_j>0, Σ p_j=1, uniform among its representatives and their antipodes. Take W=(1+sgn(x·y))/2, with sgn(0)=0. Even mean-zero functions vanish under T_W. In the odd subspace write each frame's m_j values in weighted orthonormal coordinate form; the (i,j) block of the kernel operator is

    sqrt(p_i p_j)/(2 sqrt(m_i m_j)) S_ij,

where S_ij is the sign matrix of frame cross dots. Within frame j, S_jj=a_j^(-1) C_j +(1−a_j^(-1))I for nonzero a_j; for an orthonormal basis, S_jj=I. In all cases its positive feature eigenvalue is m_j e_j/r, where

    e_j = (r/m_j)[1+(m_j−1)a_j]

is its projection-energy value (for a basis e_j=1). On a non-basis frame's feature-orthogonal complement the eigenvalue is negative (or zero if no complement); all cross maps vanish there.

Indeed, between distinct frames, S_ij=sqrt r F_iᵀ F_j. Using F_i F_iᵀ=(m_i/r)I, the isometries V_i=sqrt(r/m_i) F_iᵀ from R^r to the frame feature subspaces yield

    V_iᵀ S_ij V_j = sqrt(m_i m_j/r) I_r.

Thus on the direct sum of the feature subspaces, the centered operator is exactly the tensor of I_r with the real t×t matrix

    (1/(2r)) A(p),
    A_jj=p_j e_j,
    A_ij=sqrt(p_i p_j) sqrt r   (i≠j).

Since A has positive entries for positive p, its largest eigenvalue is simple (e.g. Perron principle, or take the absolute vector in Rayleigh and note strict positivity). No feature-orthogonal or even mode has a larger eigenvalue. Consequently W has positive centered top eigenvalue λ_max(A)/(2r) of multiplicity r, and gives an admissible Γ_r lower.

Optimizing p gives exactly a finite quadratic:

    max_p λ_max(A(p))
      = max_{p_j≥0, Σp_j=1} [Σ e_j p_j² + 2 sqrt r Σ_{i<j} p_i p_j].

Proof: the Rayleigh maximizing vector z can be nonnegative with ||z||₂=1. Put y_j=sqrt(p_j)z_j, then Σ y_j≤1 by Cauchy–Schwarz. The quadratic with positive coefficients is at most its maximum on the simplex; equality for any simplex weights y by choosing p_j=y_j and z_j=sqrt(y_j). If maximum weights are positive, the above simple-top argument applies directly; zero weights merely omit the corresponding frames.

This is a flat spectral optimizer from a real frame mixture, not merely an estimate on its top eigenvalue sum. Through the graphon theorem it simultaneously creates actual Euclidean complete-mandatory stocks.

## Explicit binary symplectic mutually unbiased ETF family

The construction is from the primary paper B. Deręgowska, M. Fickus, S. Foucart, B. Lewandowska, *On the value of the fifth maximal projection constant*, JFA (2022), https://arxiv.org/abs/2206.01596, Theorem 3.1 and the resulting projection-constant lower in Theorem 4.1. The following is a self-contained reconstruction of its binary matrix mechanism and the new centered spectral transfer.

For integer s≥2 write H=2^s and take F₂^{2s} with Q(x)=Σ_{j=1}^s x_{2j−1}x_{2j} and polarization B. There are k=H(H−1)/2 vectors with Q=1 and l=H(H+1)/2 with Q=0: the signed sum of (−1)^Q is H by multiplication over the s pairs. Define X of size k×l by characters X_xy=(−1)^{B(x,y)} restricted to these row/column sets. The full symmetric character matrix squares to H² I.

For distinct Q=1 rows, their dot product on Q=0 columns equals (H/2)(−1)^{Q(x−x′)}=(H/2)(−1)^{B(x,x′)}. This follows by expressing the Q=0 indicator as [1+(−1)^Q]/2, using cancellation of nontrivial full characters and Q(y+z)=Q(y)+Q(z)+B(y,z). Similarly distinct Q=0 column dots on Q=1 rows have magnitude H/2 with the negative sign of the corresponding character. Let C be the square character subblock on Q=1 labels. Then

    XXᵀ = (H²/2)I+(H/2) C,
    C²+XXᵀ=H²I,

the latter from the full character matrix. Thus C has eigenvalues among H/2 and −H, and XXᵀ has eigenvalues only 3H²/4 and 0. Its trace is kl, giving rank r=(H²−1)/3. The Gram matrices

    G_K = XXᵀ/l,  G_L=XᵀX/k

have diagonal 1, absolute off-diagonal a_K=1/(H+1), a_L=1/(H−1), and positive spectra k/r and l/r, respectively. They are actual tight-frame Grams: a compact singular value decomposition X=sqrt(kl/r) U Vᵀ gives frames sqrt(k/r) Uᵀ and sqrt(l/r) Vᵀ in R^r whose cross Gram is X/sqrt r. Thus these real ETFs are mutually unbiased. No abstract incidence claim substitutes for a geometric realization.

Their projection-energy values simplify to

    e_K=(H+1)/3,
    e_L=(H−1)(H+4)/(3H),

both strictly below c=sqrt r for H≥4 (also follows from the strict finite ETF Welch energy bound). The optimal mass on K is p=(c−e_L)/(2c−e_K−e_L)∈(0,1), with complementary mass on L. The quadratic above gives

    β_r=(c²−e_K e_L)/(2c−e_K−e_L),
    Γ_r ≥ β_r/(2r),    lim Λ_{N,r}/N ≥ β_r/(sqrt2 r).

For H=4, r=5, k=6,l=10,e_K=5/3,e_L=2:

    β_5=5(11+6sqrt5)/59,
    Γ_5 ≥ (11+6sqrt5)/118 ≈ 0.206919,
    L_5 ≤ 118/(11+6sqrt5).

This attains, as an actual flat-centered-top spectral construction, the same value as the above paper's best explicit lower for λ_R(5) divided by 10. It improves the single ETF5 Γ≥1/5. If the projection constant conjecture asserted by that paper is correct, then the ANN graphon saturation conjecture follows also at r=5. We do not assume either equality.

Along the infinite family r=(4^s−1)/3, β_r/sqrt r→(1+1/sqrt3)/2. The new result here is conversion to an eigenvalue with multiplicity r of a bounded symmetric graphon, and then by the preceding graphon theorem to actual complete-mandatory geometry, not novelty of the published ETF family or projection-constant numerical value.

## Large-r almost saturation via explicit real mutually unbiased bases

Let Q=2^s (s≥1) and r=Q². On the r coordinates indexed by (x,y)∈GF(Q)², for each a∈GF(Q) take the orthonormal basis of real vectors indexed by (b,c)∈GF(Q)²,

    f_{a,b,c}(x,y)=Q^(-1) (−1)^{Tr(a x y+b x+c y)}.

Here Tr is the GF(Q)→GF(2) trace, and the associated additive-character pairing is nondegenerate. Within one a, the dot sum factors into two ordinary additive-character sums, giving an orthonormal basis. For distinct a,a′, in the unnormalized dot sum over x,y the inner y sum vanishes except at the unique x solving (a−a′)x+(c−c′)=0. The remaining contribution has magnitude Q; normalized absolute dot equals 1/Q=1/sqrt r. Include also the standard coordinate basis, mutually unbiased with each of the sign bases because every coordinate of a sign vector has magnitude 1/Q. This constructs t=Q+1 pairwise mutually unbiased real orthonormal bases directly by elementary field algebra. No claim of maximal MUB cardinality is made.

For bases each e_j=1. The optimal masses in the above quadratic are uniform, since it equals sqrt r+(1−sqrt r)Σ p_j². Thus the actual flat-centered-top graphon gives

    Γ_r ≥ [1+(t−1)sqrt r]/(2r t)
        = (r+1)/(2r(sqrt r+1)),       r=4^s.

Equivalently L_r≤2r(sqrt r+1)/(r+1). Coupled with the universal lower L_r≥2sqrt r, we obtain the sharp asymptotic

    L_r/(2sqrt r) → 1,   Γ_r sqrt r → 1/2

along every sequence r=4^s→∞. This concerns the invariant r asymptotics: the N→∞ graphon theorem first fixes r, so no interchange with N growing jointly is claimed. It likewise does not contradict the strict finite-r inequality L_r>2sqrt r for r>1.

This explicit construction uses orthogonal finite-field bases rather than only quadratic-residue regular graphs or r+1 simplex blocks. Via the actual finite geometric blowup formula, it permits complete mandatory stocks with substantially greater λ at a fixed large affine nullity than the simple group construction.
