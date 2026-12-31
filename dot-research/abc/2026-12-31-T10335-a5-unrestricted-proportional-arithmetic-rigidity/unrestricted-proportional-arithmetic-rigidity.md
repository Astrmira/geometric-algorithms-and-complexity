# Unrestricted proportional saving: a genuine arithmetic obstruction at the universal leading factor

Retain the physical sharp unit-sphere multipartite model of proof.md: c≥2 dominant parts size M=K+h (fixed integer h≥1), smaller part size K, a=(M−1)δ, b=Mδ, δ=1/(2M−1), within dot≤a and across dot≥b; old span dimension d₀=1+c(M−1). Permit completely arbitrary actual smaller-part configurations with total dimension at most d₀+K−1−r, NO common-free group or zero-height remainder assumption. Let r/K→β∈(0,1).

The earlier finite universal lower α=c h²/K>4r−h/2 gives

    liminf c h²/(4Kr) ≥ 1.

**Theorem (unrestricted saturation rigidity).** If a sequence of actual r-saving representations attains c h²/(4Kr)→1, then 1/β is an integer. In particular, for every fixed nonreciprocal β in (0,1), the unrestricted proportional threshold has strict leading-factor gap:

    liminf c_min(K,h,r) h²/(4Kr) > 1

along r/K→β (with an unattainable case interpreted as +∞). This is a qualitative strict gap, not an assertion of the stronger explicit grouped μ/f(μ) bound for arbitrary representations. Together with the grouped constructions, the sufficient side at reciprocal β is established at least on the actual exactly divisible subsequences from the earlier packets. The present result proves a genuinely unrestricted obstruction for all other β.

## 1. Finite kernel and support mean: saturation forces height concentration

Use the actual rigid decomposition

    y_i=(sqrt b+s_i)e+W_i+z_i,

where s_i≥0, W_i is in the old contrast span, z_i free, and let S=Σs_i, C=cM−1. The exact inequalities already proved in proof.md are

    z_i·z_j ≤ −δ−sqrt b(s_i+s_j)+C s_i s_j      (i≠j),
    ||z_i||² ≤ a−2sqrt b s_i−s_i²,
    ||W̄||²+||z̄||² ≤ hδ/K−2sqrt b S/K.

The last follows directly from the actual full smaller mean upper bound a+b/K after subtracting its true e-coordinate square (and discarding the additional negative term (S/K)^2). Define θ=2sqrt b S/(hδ)≤1, α=c h²/K and A=αθ²/4.

The top-(r−1)-height-excluded affine dependence of proof.md exists in the unrestricted free-kernel dimension ≥r. With weighted heights u≤v, p=u/S,q=v/S and z=||z*||²/(Kδ), it gives

    p>0, p≤q, p+r q≤1,
    z≤A p q,
    1≤ A q(1−q+p)+sqrt(h z(1−θ)).

Now suppose α/(4r)→1. Because q≤1/r, p≤q and A=(1+o(1))r θ², the square-root term is at most O_h(r^-1/2) and the first term at most A q. Hence

    θ→1,       r q→1.

Order the actual heights decreasingly. Every index used by the dependence has height ≤s_r (the r-th largest), so s_r≥v=qS=(1−o(1))S/r. Thus for the set H_top of the r largest heights,

    Σ_{i∈H_top}|s_i/S−1/r|→0,
    Σ_{i∉H_top} s_i/S→0.

Indeed every top height normalized is ≥(1−o(1))/r and their aggregate is ≤1. This rigorously concentrates essentially the entire height mass uniformly among the r largest-height labels. It imposes no artificial partition on the free vectors. Also the full mean bound gives

    ||Σ_i z_i||=o(1),     K² ||W̄||²=o(1),

because hKδ is bounded and θ→1.

Choose any positive sequence ε_K→0 slowly enough that the number of indices outside H_top with s_i>ε_K S/r is o(K); this is possible by the vanishing normalized height mass there (e.g. its square root plus K^-1/2). Let L be the set of all remaining outside-top labels with s_i≤ε_K S/r, so |L|=K−r−o(K). Let H be its complement, and choose H_core⊂H_top of size r−o(K) whose heights satisfy both s_i≤(1+o(1))S/r and s_i≥(1−o(1))S/r uniformly, possible by the above L1 convergence. Throughout,

    C S²/r = O(1),    C(S/r)² = O(δ),

from cM S² = (αθ²/4)Kδ and r/K→β>0. In particular max_{l∈L} C s_l S=o(1).

## 2. Low-height free Gram block is uniformly positive definite

Let Z_ij=z_i·z_j be the full free Gram matrix. For distinct l,l'∈L, the exact off-diagonal upper bound gives Z_ll'≤−δ+C s_l s_l'<0 for large K, since s_l,s_l'≤ε_K S/r and C(S/r)²=O(δ).

Its L×L principal block has row sums bounded below as follows:

    Σ_{j∈L} Z_lj = z_l·Σ_all z − Σ_{j∈H} Z_lj
                   ≥ −o(1)+|H|δ−C s_l Σ_H s_j
                   ≥ β/2−o(1)

uniformly. The full vector sum is o(1) in norm and each ||z_l||≤sqrt a, so the discarded dot is uniformly o(1). The cardinality |H|=r+o(K); the positive product term is ≤C s_l S=o(1). Because all off-diagonal entries in this symmetric block are nonpositive, strict row-sum diagonal dominance gives smallest eigenvalue at least β/3 for all sufficiently large K. (For any vector x, use 2|x_i x_j|≤x_i²+x_j² and the nonpositive off-diagonal coefficients, or Gershgorin.) Thus the low free vectors are linearly independent. If their number exceeded the allowed free dimension, there would already be no realization; otherwise the orthogonal complement to their span within the free space has dimension

    ≤ K−1−r−|L| = o(K).

The inverse of Z_LL is entrywise nonnegative. An elementary direct proof uses its strictly positive row sums and nonpositive offdiagonals: if Z_LL x=y≥0 and some minimum coordinate x_l<0, then (Z_LL x)_l≤x_l Σ_j Z_lj<0, contradiction. Thus all solutions for nonnegative y are nonnegative.

## 3. Almost all high free vectors have negligible total square norm

For every l∈L,j∈H define nonnegative excess

    e_lj = −Z_lj−δ+C s_l s_j ≥0.

This uses the true free off-diagonal inequality (dropping only its negative height terms). The total excess in each row is

    Σ_{j∈H} e_lj
      = Σ_{j∈L} Z_lj − z_l·Σ_all z − |H|δ + C s_l Σ_H s_j
      ≤ a−(|L|−1)δ−|H|δ+C s_l S+o(1)
      = hδ+C s_l S+o(1)
      = o(1)

uniformly. We used Z_ll≤a and each low-low cross upper, without assuming actual free scores tie-free. Also Σ_{j∈H} C s_l s_j≤C s_l S=o(1) uniformly. Because Z_lj+δ=C s_l s_j−e_lj, summing squares using nonnegativity and each row's total yields

    ||Z_LH+δ 1_L 1_H^T||_F²=o(K).

The baseline matrix has squared Frobenius norm δ²|L||H|=O(1), so ||Z_LH||_F²=o(K). Project each H free vector orthogonally onto span(L). Their actual projection Gram is Z_HL Z_LL^{-1} Z_LH (from the independent low-vector basis). Its trace is ≤3||Z_LH||_F²/β=o(K).

For each core high label i∈H_core and low l∈L, Z_li<0 by the product upper bound C s_l s_i≤ε_K(1+o(1)) C(S/r)²=o(δ). As Z_LL^{-1} is entrywise nonnegative, the projected Gram entries between any two core high labels are nonnegative. Consider the Gram R of the *orthogonal residual* free vectors of the core high labels. It is positive semidefinite, rank o(K) by the low-span dimension result, diagonal ≤a, and for distinct core labels

    R_ij ≤ Z_ij ≤ −δ+C s_i s_j ≤ O(δ)=O(1/K).

The first inequality uses precisely the nonnegative projected Gram, not an assumption that the full free Gram is entrywise positive.

The sum of positive off-diagonal R entries is O(K), since there are O(K²) entries each ≤O(1/K). Its diagonal trace is O(K). Positive semidefiniteness implies 1^T R 1≥0, so the total absolute negative off-diagonal mass is also O(K). All entries are uniformly bounded by a in absolute value (PSD Cauchy from diagonal). Thus ||R||_F²=O(K); more explicitly negative squares are bounded by a times absolute negative mass and positive squares by O(1/K) times positive mass. The spectral trace bound

    tr R ≤ sqrt(rank(R) * ||R||_F²) = o(K)

now proves negligible total core-high residual squared norm. Adding the already negligible projected total yields

    Σ_{i∈H_core} ||z_i||²=o(K).

There are only o(K) omitted high labels and each norm²≤a, so no hidden mass of large free norms is needed for the next conclusion.

## 4. Saturation of actual old score energy and its arithmetic consequence

For each dominant simplex part ℓ and its old vertex j, define the true nonnegative shifted contrast table of ALL K smaller labels, divided by sqrt b:

    Q_{ℓji}=(W_i^(ℓ)·f_j+sqrt b s_i)/sqrt b ≥0.

Each column sum within one dominant part is M s_i. Row total R_{ℓj}=Σ_i Q_{ℓji} satisfies, by the tight frame,

    Σ_{ℓ,j}(R_{ℓj}−S)²=K²||W̄||²=o(1),
    Σ_{ℓ,j} Q_{ℓji}²=||W_i||²+cM s_i².

From the actual full unit norms, each core high old norm obeys

    ||W_i||²=a−2sqrt b s_i−s_i²−||z_i||².

Summing over the r−o(K) core labels and using the previous total free norm bound gives Σ_core||W_i||²=r b−o(K). In particular, because every old norm²≤a≈b, almost all core columns have ||W_i||²=b−o(1) (choose a slowly vanishing Markov threshold).

Normalize U_{ℓji}=Q_{ℓji}/S. Since θ→1, S is Θ_h(1/K); the actual normalized row totals R'_{ℓj}=R_{ℓj}/S therefore obey

    Σ (R'−1)²=o(K²)

over cM=Θ(K³) rows. Clip each U entry down to 1, and let E_i be the sum of its square-loss terms in column i. For a row with Δ=(R'−1)_+, the sum of the positive excess entry masses (U−1)_+ is at most Δ, and U+1≤R'+1=2+Δ. Thus row square loss ≤2Δ+Δ², and Cauchy shows

    Σ_i E_i ≤2 sqrt[c M Σ(R'−1)²]+Σ(R'−1)²
            =o(K³)=o(c r).

Let p_i=s_i/S as an actual unmodified height fraction. A clipped normalized column within one old part has all entries in [0,1] and sum≤M p_i. Elementary convexity of squares then bounds its squared sum by f(Mp_i), where

    f(x)=floor(x)+(x−floor(x))².

(The maximum with entries in [0,1] is obtained by filling ones and at most one fractional entry; transferring mass between two fractional entries until one saturates cannot decrease the squared sum.) Therefore each actual column satisfies

    f(Mp_i)+E_i/c
        ≥ [||W_i||²+cM s_i²]/(c S²)
        ≥ ||W_i||²/(c S²).

On almost all top core labels, ||W_i||²=b−o(1), M p_i=M/r(1+o(1))→μ=1/β, and E_i/c=o(1) by Markov and the aggregate clipping loss. Their intersection still contains r−o(K) labels. The assumed leading saturation gives

    c S² = c h² δ² θ²/(4b)
          = (α/4) Kδ θ²/M → β/2,

while b→1/2. Hence the displayed capped-column inequality on these labels implies in the limit

    f(μ) ≥ μ.

But f(x)≤x with equality only if x is an integer. Thus μ=1/β must be integer. Every step used the unrestricted physical association geometry or its actual affine-kernel dependence, not the grouped model.

Finally, if the unrestricted proportional infimum had liminf leading normalized constant 1 for a fixed nonreciprocal β, take a subsequence of realizations converging to that factor. The argument just proved excludes this, whereas the universal finite lower excludes any smaller limit. Therefore the strict gap stated in the theorem holds. This proof is qualitative, does not identify the magnitude of the gap, and does not imply the stronger grouped explicit constant μ/f(μ) for arbitrary free configurations away from the saturation regime.

The key new geometric structure is that the affine kernel, once the universal finite lower is nearly tight, forces **almost all old height mass onto precisely r near-uniform labels and drives almost all of those high labels' free squared norms to zero**. This emerges from the low-label strictly negative Gram block, its nonnegative inverse, and PSD residual trace/rank estimates. It explains the arithmetic transport obstruction without imposing the grouped common-free construction as an assumption.