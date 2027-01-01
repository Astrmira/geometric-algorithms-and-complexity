# 325. Weighted normalized spectral inverse and robust incidence-error obstruction for true ball traces

This gives a general degree-irregular weighted spectral constraint on low-sign-rank finite incidence matrices, plus a quantitative obstruction to even APPROXIMATING a pseudorandom rich witness bank by actual ordinary 3D ball traces. The standard square-regular spectral sign-rank theorem is prior; the additions here are the degree-normalized weighted certificate with explicit high-degree exceptions, exact relative-error pruning, and its role as a C1/C2 construction inverse complementing 323. It is not a proof that any geometric hard family exists, nor an unrestricted strong-net upper.

## 1. Weighted Forster margin form (standard principle, reduction included)

For a finite sign matrix S, its sign rank is the smallest rank of a real matrix whose entries have these STRICT signs. The Forster et al. margin form says that for a square N×N matrix A with S_ij A_ij≥1, signrank(S)≥N/||A||_2. See Alon–Moran–Yehudayoff, *Sign rank versus VC dimension*, COLT 2016, https://proceedings.mlr.press/v49/alon16.pdf, Appendix A, Theorem 13 (the original Forster et al. result), and Theorem 14 / Theorem 4 for the standard regular spectral consequence. We use that known theorem, not claim a new Forster lower bound.

Let a_i,b_j be arbitrary positive probability vectors on the row and column labels. Then for any signed-margin certificate A as above, rectangular sizes allowed,

    signrank(S) ≥ 1 / ||D_a^(1/2) A D_b^(1/2)||_2.        (1)

For rational probabilities choose a common denominator L for both vectors. Duplicate row i exactly L a_i times and column j exactly L b_j times. The duplicated matrix is square L×L, has the same sign rank (duplicating a sign representation cannot increase rank, and restriction to one copy of each row/column gives the converse), and its norm is

    L ||D_a^(1/2) A D_b^(1/2)||_2.

Indeed the row-copy and column-copy matrices are partial isometries after dividing each copied label column by the square root of its multiplicity; multiplying out yields this norm identity exactly. Apply the square margin theorem. General real probabilities follow by approximation by strictly positive rational probability vectors and continuity of the operator norm. Zero-weight labels can first be omitted, giving a bound on the restricted sign matrix. For margin m>0 instead of 1, scale A by 1/m.

## 2. Degree-irregular normalized incidence graph

Let M∈{0,1}^{n×m} be a binary incidence matrix, with finite row and column probability vectors a_i,b_j>0. Remove zero-incidence rows/columns if necessary (or apply results to a chosen restriction with all positive measures below). Define

    r_i=Σ_j b_j M_ij >0,      c_j=Σ_i a_i M_ij >0,
    ρ=Σ_i a_i r_i = Σ_j b_j c_j >0,
    α_i=a_i r_i/ρ,           β_j=b_j c_j/ρ.

These are the incidence-biased row/column probability measures. Define normalized incidence N, leading vectors u,v, and the relative nontrivial norm

    N_ij = sqrt(a_i/r_i) M_ij sqrt(b_j/c_j),
    u_i=sqrt(α_i),  v_j=sqrt(β_j),
    σ=||N−u v^T||_2.

Indeed Nv=u, Nᵀu=v, ||u||=||v||=1. Weighted Cauchy–Schwarz gives ||N||≤1: for any x,y write f_i=x_i/sqrt(a_i r_i), g_j=y_j/sqrt(b_j c_j), then

    |Σ a_i b_j M_ij f_i g_j|
      ≤ (Σ_i a_i r_i f_i²)^(1/2)(Σ_j b_j c_j g_j²)^(1/2)
      = ||x|| ||y||.

Thus σ is the norm after subtracting the known leading singular component (possibly 1 if additional top singular values, with no connectivity assumptions). This is precisely the usual normalized second singular value when both sides have size≥2; if one side has size one the residual convention still makes sense.

For any other binary sign target M' on these SAME row/column labels define the real certificate

    A(M')_ij = ρ M'_ij / (r_i c_j) − 1.                 (2)

On all M'=0 entries it is −1. On entries with M'=1 and r_i c_j≤ρ/2 it is ≥1. The weighted matrix under α,β is exactly

    D_α^(1/2) A(M') D_β^(1/2)
      = D_(a/r)^(1/2) M' D_(b/c)^(1/2) − u v^T.        (3)

Let θ be the α⊗β mass of the set of all high-product pairs (i,j) with r_i c_j>ρ/2. Correct (2) by replacing its values by +1 at precisely the positive M' entries requiring it, i.e. those with M'=1 and r_i c_j>ρ/2. The changes are nonnegative and less than 2 because ρ/(r_i c_j)>0, so their weighted Frobenius norm is ≤2 sqrt(θ). Operator norm is at most Frobenius norm. Hence the corrected matrix is a signed-margin-one certificate, with this additive weighted operator cost. If θ=0 no correction is necessary. For an exact M rather than an approximant, one can use the sharper θ_M=Σ_{i,j:M_ij=1,r_i c_j>ρ/2} α_i β_j.

In particular taking M'=M and applying (1) to (3) gives

    signrank(sign(2M−J)) ≥ 1/(σ+2 sqrt(θ_M)).            (4)

If r_i c_j≤ρ/2 on every true incidence, (4) reads signrank≥1/σ with **no regularity requirement at all**. For uniform a,b and ordinary row/column degrees d_i,k_j, this condition is d_i k_j≤I/2, I=Σ_ij M_ij; N_ij=M_ij/sqrt(d_i k_j). The degree-biased probabilities become d_i/I,k_j/I. For biregular degrees d,k with k≤n/2, we recover σ=σ₂(M)/sqrt(dk), hence signrank≥sqrt(dk)/σ₂(M), the rectangular analogue of the prior square-regular result.

## 3. Robust relative error with per-row and per-column controls

Let Δ=M'−M. Suppose

    Σ_j b_j |Δ_ij| ≤ η_r r_i    for every i,
    Σ_i a_i |Δ_ij| ≤ η_c c_j    for every j.

Using the same weighted Schur/Cauchy bound as above, but with |Δ| instead of M, yields

    ||D_(a/r)^(1/2) Δ D_(b/c)^(1/2)||_2 ≤ sqrt(η_r η_c).

Therefore if the sign rank of M' is at most a given integer R_sign≥1, equations (1)–(3) give

    σ + sqrt(η_r η_c) + 2 sqrt(θ) ≥ 1/R_sign.             (5)

These are two-sided symmetric-difference errors, not assumed random or independent; a one-sided leakage is included.

## 4. Stronger averaged incidence-error obstruction

Assume only the scalar error bound

    Σ_{i,j} a_i b_j |M'_ij−M_ij| = η ρ.                  (6)

Here η is error measured as a fraction of the TARGET incidence mass, not a fraction of the dense n×m table. Then

    η ≥ [max(0, 1−R_sign(σ+2 sqrt(θ)))]² / (4R_sign).    (7)

Proof. For t>0 discard rows whose original weighted error exceeds t r_i, and columns whose original weighted error exceeds t c_j. Their lost stationary probability masses are at most η/t on each side, because e.g.

    Σ_{bad i} α_i = (1/ρ)Σ_bad a_i r_i
      ≤ (1/(tρ)) Σ_bad a_i Σ_j b_j |Δ_ij| ≤ η/t.

The same holds for columns. If η≥t the useful inequality below is trivial; otherwise both retained sides have probability mass at least 1−η/t>0. On the retained submatrix, with the ORIGINAL weights and normalization, the weighted error operator norm is ≤t by the Schur bound, since restricting columns/rows only decreases the error sums. Operator restriction cannot increase σ or the original correction Frobenius norm. The corrected certificate on this submatrix still has margin one. Renormalizing the retained α and β weights divides the weighted operator norm by the square root of the product of their retained masses, at least 1−η/t. Sign rank does not increase under restriction. Thus (1) implies

    R_sign ≥ (1−η/t)/(σ + t + 2 sqrt(θ)).

Equivalently η≥t[1−R_sign(σ+2 sqrt(θ))−R_sign t]. This inequality also holds when η≥t because the right side is never larger than t. If C=1−R_sign(σ+2 sqrt(θ))≤0 then (7) states only η≥0. If C>0 choose t=C/(2R_sign)>0, giving exactly (7). There is no hidden dependence on n,m, degree regularity or worst individual contamination.

In the clean balanced target case r_i=c_j=ρ≤1/2, we have θ=0 and σ=||D_a^(1/2)(M/ρ−J) D_b^(1/2)||. In the degree-irregular case all same-product pairs can still satisfy θ=0 (e.g. max_i r_i max_j c_j≤ρ/2); otherwise (7) explicitly accounts for exceptional degree products. The correction may use actual M' positive exceptional mass for a sharper bound, but replacing it by the target-defined θ is a valid uniform bound for all approximants.

## 5. Consequence for exact and approximate actual ordinary ball banks

On finite actual stock p_i∈R³ any ordinary open or closed ball trace can be strictified with a tiny radius change while preserving the exact selected labels: shrink an open ball slightly while keeping its finitely many included points strictly inside, or expand a closed ball slightly while excluding its finitely many outside points. Empty traces can be represented by an actual distant tiny ball; zero-radius closed balls if allowed can be expanded sufficiently little. Thus the true signs have a rank≤5 real representation by the physical lifted rows (1,p_i,|p_i|²) and ball power coefficients (with overall sign oriented toward inside). We do not pretend every rank-five representation is physical; this is only a necessary condition.

Consequently every actual ball incidence bank satisfies the exact normalized inverse (4) with sign rank at most 5:

    σ+2 sqrt(θ_M) ≥1/5.

The same applies to every induced actual point/range subbank after recalculating its weights and degree normalization. In d-dimensional ambient Euclidean balls replace 5 by d+2.

For an approximately realized target bank, any actual R³ ball incidence matrix M' on the same labels satisfies the stronger relative-error lower (7), R_sign=5. In particular a degree-sparse balanced target with σ→0 (a normalized pseudorandom spectral incidence expander) cannot even be approximated with less than (1−o(1))/20 of its target incidence mass changed. This is a lower of 5 percent of the number of incidences, not 5 percent of the much larger binary table. Per-row and per-column relative error η_r,η_c instead of averaging yields the sharper (5). This does NOT conclude that all positive constant leakage is impossible, and it does not refute the purely combinatorial contamination robustness in 318; it makes the physical low-rank condition explicit.

For biregular k-uniform, d-regular linear target banks, the normalized co-incidence pair graph has M Mᵀ=d I+A_G (pair graph G edges where two labels occur together). The spectral inverse requires a nontrivial eigenvalue at least kd/25−d of this pair adjacency matrix for an exact ordinary ball realization (when no high degree-product exceptions). Random-looking strong expanders with much smaller nontrivial spectrum are therefore excluded even if the weighted incidence energy in 323 is favorable. No such constraint implies a free global strong-net bound.

## 6. Exact projective-plane comparison/provenance

For a projective plane order q, its point-line incidence has k=q+1, N=q²+q+1, M Mᵀ=q I+J, so the normalized residual σ=√q/(q+1). The prior regular spectral theorem already gives signrank≥(q+1)/√q. Therefore true ordinary R³ ball traces of the whole projective-plane incidence are impossible for q≥23 even without the empty-contact condition, since (q+1)²>25q there. This is a straightforward consequence of the already known spectral/signrank result, not a new projective-plane theorem claim. Packet 324's distinct projection-rank/planar argument gives the stronger q≥14 impossibility for exact EMPTY-sphere contacts, but only under that more restrictive geometry.

References: N. Alon, S. Moran, A. Yehudayoff, *Sign rank versus VC dimension*, COLT 2016, pp. 47–80, https://proceedings.mlr.press/v49/alon16.pdf. Thm. 4 / Thm. 14 (PDF pp. 5,19) give the prior square-regular spectral consequence and Thm. 13 gives the Forster et al. margin principle. Appendix A explicitly uses the projective-plane spectrum. S. V. Lokam's survey *Complexity Lower Bounds Using Linear Algebra*, https://www.cs.toronto.edu/~toni/Courses/CommComplexity/Papers/lokam-book.pdf, also records generalized min-entry-margin spectral lower bounds. We derive the weighted form by cloning, irregular normalization/exception correction, and robust total-relative-incidence-error pruning directly. No external open-problem priority or closure claim.

Native controls check rational stationary-normalization identities, actual projective-plane spectra, weighted Schur error estimates on independent rational vectors, all prune mass/exception correction inequalities, and numerical small matrix spectral observations. Numerical values are explicitly finite controls, not a substitute for the exact inequalities.
