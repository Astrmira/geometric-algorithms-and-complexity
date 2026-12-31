# Absolute projection constants and equiangular frames determine exact special affine-nullity limits

## Primary theorem and upper transfer

Write λ_R(r) for the maximal absolute projection constant of r-dimensional real normed spaces. We use the proved rank-r projection-energy bound in B. Deręgowska and B. Lewandowska, *A simple proof of the Grünbaum conjecture*, J. Funct. Anal. 285 (2023), DOI https://doi.org/10.1016/j.jfa.2023.109950; latest v4 HTML https://arxiv.org/html/2206.09454v4, Theorems 1.1, 2.3 (quasimaximal energy bound), 2.4 (quasimaximal=absolute), 2.5 (general upper and maximal ETF equality), and 2.6 (exact real ranks 2,3,7,23). The PDF text extraction may display shifted 2.x numbering; the explicit v4 HTML numbering is used here. The paper rectifies an earlier erroneous projection-constant argument, so the corrected theorem, not the earlier claim, is used. In particular for any N×r real matrix U with UᵀU=I_r,

    (1/N) Σ_{i,j}|(UUᵀ)ij| ≤ λ_R(r)
       ≤ [2+(r−1)sqrt(r+2)]/(r+1)       (r≥2).

The quasimaximal expression equals λ_R(r) after the supremum over N. For r=1 the constant is 1.

This transfers to any r orthonormal real functions φ_1,...,φ_r on [0,1]:

    Z(x,y)=Σ_l φ_l(x)φ_l(y),
    ∫∫|Z| ≤ λ_R(r).

For rigor take conditional averages of the functions on equal finite partitions refining to the Lebesgue sigma-algebra. They converge in L², so their r×r Gram matrices converge to I. Whiten by the inverse square root to obtain exact orthonormal step functions still converging in L². With N equal steps their values divided by sqrt N form the rows of an N×r matrix U with UᵀU=I. The normalized matrix entry sum exactly equals the step-function double integral, and its limit is the desired integral: ∫∫ of the absolute kernel difference tends to zero by Cauchy–Schwarz and finite r. If the original functions are mean-zero, the approximants and whitening preserve that as well.

Take an admissible ordinary graphon W with centered top eigenvalue γ>0 of multiplicity ≥r, and choose r orthonormal mean-zero eigenfunctions φ_j at γ. Then

    rγ = Σ_j <φ_j,T_W φ_j>
       = ∫∫ W(x,y) Z(x,y)
       ≤ ∫∫ Z_+(x,y)
       = (1/2) ∫∫ |Z(x,y)|
       ≤ λ_R(r)/2.

The equality uses ∫∫ Z=Σ_j (∫φ_j)^2=0 and 0≤W≤1. This yields

    Γ_r ≤ λ_R(r)/(2r),      L_r ≥ 2r/λ_R(r),
    lim Λ_{N,r}/N ≤ λ_R(r)/(sqrt 2 r).

As a direct independent special-case cross-check at rank 2, Q. Tang's 2026 primary preprint *A sharp upper bound on the third adjacency eigenvalue of a graph*, https://arxiv.org/abs/2603.21181, Theorem 1.3, gives the same γ≤1/3: the complement's centered compression has two eigenvalues at −γ, so the two smallest full eigenvalues sum to ≤−2γ by min-max. Tang's matrix bound for [0,1] symmetric matrices, after equal-cell approximation, gives their sum ≥−2/3. His underlying rank-two projection energy argument also gives precisely the above 4/3 bound. Moreover Tang's closely related primary preprint *Graph Eigenvalues and Projection Constants*, https://arxiv.org/abs/2603.29280 (March 2026), already transfers the same rank-r projection energy to uncentered adjacency eigenvalue bounds λ_k(G)≤λ_R(k−1)n/[2(k−1)]−1 and records the sharp icosahedral fourth-eigenvalue case. These are existing graph-spectral results. The contribution in this packet is the separate exact actual Euclidean ANN complete-mandatory threshold ↔ centered graphon-multiplicity variational law, and its application to these known spectral/projection tools; no novelty is claimed for the graph eigenvalue inequality or the maximal projection constants.

## Actual ETF sign kernels

Let m lines in R^r admit unit representatives v_1,...,v_m forming an equiangular tight frame (ETF): |v_i·v_j|=a>0 for i≠j, and Σ_i v_i v_iᵀ=(m/r)I. Use a space of 2m equally weighted types with labels ±v_i, and define W=(1+sign(x·y))/2 on these finite types. There are no zero inner products for an ETF. Consider even and odd functions under the antipodal involution. On every even mean-zero function T_W is zero, since the two values for y and −y have sum 1. On odd functions represented by their m values at v_i, its matrix is S/(2m), where S_ij=sign(v_i·v_j). If C is the Gram matrix of the unit representatives, then

    S=(1/a) C +(1−1/a) I,
    eig(C)=m/r (multiplicity r), 0 (multiplicity m−r).

Thus the positive centered top eigenvalue is

    γ = [1+(m/r−1)/a]/(2m)
      = [1+(m−1)a]/(2m)

with multiplicity exactly r; all other odd eigenvalues are negative, and even mean-zero modes vanish. The equality uses the tight-frame Welch identity a²=(m−r)/(r(m−1)). Every finite sign graphon is an actual admissible object of the preceding variational theorem, and the geometric lower proof turns its blowups into real distinct Euclidean stocks.

For a maximal real ETF m=r(r+1)/2, a=1/sqrt(r+2), and

    2rγ = [2+(r−1)sqrt(r+2)]/(r+1) = λ_R(r)

by the cited theorem. Hence equality holds in the upper transfer in every dimension admitting such an ETF. The known real maximal dimensions include r=2,3,7,23, as stated with exact λ_R values in Theorem 2.4 of the primary paper. Together with r=1, this proves these exact thresholds:

    r    Γ_r                         L_r                      lim Λ_{N,r}/N
    1    1/2                         2                        1/sqrt 2
    2    1/3                         3                        sqrt 2/3
    3    (1+sqrt 5)/12               12/(1+sqrt 5)            (1+sqrt 5)/(6 sqrt 2)
    7    5/28                        28/5                     5/(14 sqrt 2)
    23   7/69                        69/7                     14/(69 sqrt 2)

The r=1 value agrees with the fully finite Radon cutoff theorem. For r=3, the icosahedral ETF really beats a union of four orthogonal regular simplices. The r=7,23 results are substantially stronger than that group architecture and are not spherical-packing conjectures.

## Explicit frames and new small-nullity constructions

The following concrete sign kernels allow reproducibility without a black-box frame search.

- r=2, m=3: the centered regular triangle. Its unit representatives have off-diagonal Gram −1/2 and tight eigenvalues 3/2,0.
- r=3, m=6: use representatives of the six antipodal pairs of icosahedron vertices (0,±1,±φ), (±1,±φ,0), (±φ,0,±1), φ=(1+sqrt5)/2. All nontrivial absolute inner products are 1/sqrt5 after normalization. They are tight by the Welch equality or sign symmetry.
- r=4, m=12: the D4 projective root lines (e_i±e_j)/sqrt2 for i<j. The normalized Gram has off-diagonal entries 0,±1/2 and is tight with positive eigenvalue m/r=3. Define the same W on antipodal types but assign W=1/2 at a zero dot. Then the sign matrix S=2C−I, so the centered top eigenvalue is 5/24 of multiplicity 4, with all other odd eigenvalues −1/24. Thus L_4≤24/5<5 and lim Λ_{N,4}/N≥5 sqrt2/24. This is not asserted sharp; it is a concrete counterexample to the tempting all-r equal-group-simplex extremizer.
- r=5, m=10: index the 2-subsets of {1,...,5}, and take unnormalized vectors e_i+e_j−x 1 with x=(4−sqrt6)/10. All squared norms are 3/2, and pair dot products are +1/2 for intersecting pairs, −1/2 for disjoint. After normalization absolute off-diagonal Gram=1/3; since this meets Welch, tight. The sign argument gives γ=1/5, L_5≤5<6, hence limit≥sqrt2/5.
- r=6, m=16: representatives of the even parity length-six binary sign words (32 before antipodal identification). Distinct lines have normalized absolute dot=1/3, because distinct nonantipodal even parity words have Hamming distance 2 or 4. Tightness is again Welch equality. The sign argument gives γ=3/16, L_6≤16/3<7, hence limit≥3sqrt2/16.
- r=7, m=28: index the 2-subsets of {1,...,8}, take e_i+e_j−1/4 1 in the seven-dimensional sum-zero hyperplane; squared norms 3/2 and pair dot ±1/2, hence normalized Gram magnitude 1/3 and Welch tightness.
- r=23, m=276: take 253 weight-seven words of the binary perfect Golay [23,12,7] code, whose distinct supports intersect in either 1 or 3 elements. The explicit cyclic generator and these properties can be verified by enumeration (attached verifier), so no design existence is presumed from an abstract incidence pattern. For every support B, put v_B=1_B−x 1 with x=(7−sqrt3)/23. For each i∈{1,...,23}, add the vector v_i=2e_i+b 1 with b=(-2−3sqrt3)/23. Identities 23x²−14x+2=0 and 23b²+4b−1=0 give squared norm 5 for every vector; heptad pairs have dot |B∩C|−2=±1; singleton pairs have dot +1; singleton-heptad dot is +1 if i∈B and −1 otherwise, since b(7−23x)=2x−1. Their normalized off-diagonal Gram magnitude is 1/5. With m=276,r=23 this is the exact Welch bound, so they constitute a maximal real ETF. Thus the special r=23 value can be generated through an explicit Golay code sign matrix.

For each asserted Welch equality, tightness follows directly from trace: Gram C is positive semidefinite of rank ≤r, trace m and squared Frobenius norm m+m(m−1)a²=m²/r, forcing rank r and equal nonzero eigenvalues by Cauchy–Schwarz. The vectors' actual coordinate sets give the required positivity independently of the abstract sign incidence.

These examples demonstrate a distinct variational mechanism beyond block partitions and near-orthogonal code lower bounds; however r=4,5,6 exact thresholds are not established by them.

## Conjecture, explicitly separate from the established results

**Projection-constant saturation conjecture.** For every fixed r≥1,

    Γ_r = λ_R(r)/(2r)
    (equivalently L_r=2r/λ_R(r)),
    lim Λ_{N,r}/N = λ_R(r)/(sqrt2 r).

This is a broad uniformity claim connecting geometric nearest-neighbor private queries, graphon eigenvalue multiplicity and a classical extremal Banach-space invariant. It is not a renamed local proof gap: the upper transfer permits arbitrary r-dimensional top eigenspaces and bounds their *sum* of eigenvalues through projection energy, whereas equality would require a single bounded symmetric graphon to realize a completely flat positive top eigenvalue of prescribed multiplicity at the extremal average. These constraints need not agree in a nonsymmetric projection-constant optimizer; the ETF argument solves them only in special dimensions. An eventual proof or refutation would elucidate when an extremal projection-energy measure can be converted to a flat spectral optimizer. We make no such general conversion claim here. It holds in r=1,2,3,7,23 as proved above; the r=4,5,6 examples show that naïve equal-partition extremality is already false and give concrete further structures to investigate.
