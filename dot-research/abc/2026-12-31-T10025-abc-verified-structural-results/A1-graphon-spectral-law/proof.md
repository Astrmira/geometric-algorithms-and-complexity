# Complete mandatory ANN graphs at fixed affine nullity: graphon spectral variational law

## Theorem

For fixed positive integer r and integer N>r+1, let Λ_{N,r} be the supremum of λ>1 for which there exists an N-site stock of distinct real Euclidean points in R^{N−r−1} with every directed arc individually mandatory for the true external λ-sink condition. In other words, for every ordered source s and target i≠s there exists an actual query farther from s than λ times its distance to i, such that i is the only other physical site strictly improving upon s.

For a bounded symmetric measurable real kernel K on [0,1]², define T_K on real L² by integration, P the orthogonal projection onto mean-zero functions, and its essential maximum row oscillation

    osc(K) = ess sup_x [ess sup_y K(x,y) − ess inf_y K(x,y)].

Let L_r be the infimum of osc(K) over kernels such that P T_K P ≤ I as self-adjoint operators and 1 is an eigenvalue of P T_K P of multiplicity at least r. Equivalently, let Γ_r be the largest γ>0 for which some symmetric graphon W:[0,1]²→[0,1] has P T_W P ≤ γ I with γ an eigenvalue of multiplicity at least r. Then L_r=1/Γ_r. These extrema are attained, and

    lim_{N→∞} Λ_{N,r}/N = √2 / L_r = √2 Γ_r.

This is an exact geometric-to-spectral variational equivalence for every **fixed** affine nullity r. It does not claim a convergence rate uniform in growing r. It is strictly about complete individual mandatory obstructions, not the general minimum collective ANN graph edge count. No query distribution, auxiliary vertices, or computational-search assumptions are used.

## A finite spectral upper, valid even for growing affine nullity

Normalize any completely mandatory stock of N sites so that its maximum pair distance is 1. Write k=1/λ, and τ=1−(1−k)^4≤4k. The necessary triangle condition c>|a−kb| from the preceding Radon cutoff theorem implies every distinct squared distance lies in [1−τ,1]. Translate the ordinary centroid to 0; let G be the Gram matrix. Let J=I−11ᵀ/N and let E have E_{ii}=0, E_{ij}=||x_i−x_j||²−1∈[−τ,0] for i≠j. The centered Gram identity gives

    G = (J−JEJ)/2,
    ||G||op ≤ (1+Nτ)/2,
    ||x_i||² ≤ (1+τ)/2.

The operator bound uses ||E||op≤Nτ. The norm bound follows directly from the ordinary centroid formula: the average squared distance from x_i is ≤1−1/N and half the all-pairs average is ≥(1−1/N)(1−τ)/2.

For each fixed target i choose s≠i with largest squared distance d_is² among other sites. Complete mandatory status supplies an actual private bad query q=x_i+h_i for s→i. Since ||q−x_s||>||h_i||/k, the triangle inequality gives

    ||h_i|| < k/(1−k).

For every j≠i,s the closed non-improvement inequality at j is

    g_ij := d_is²−d_ij² ≤ 2 h_i·(x_s−x_j).

The nonnegative row gaps therefore obey g_ij≤L+2|h_i·x_j|, where

    L = [2k/(1−k)] sqrt((1+τ)/2)
      = √2 k sqrt(1+τ)/(1−k).

The same upper is true for j=s because g_is=0. Clip each off-diagonal gap to min(g_ij,L) and define the modified matrix

    ~E_ij = d_is²−1−min(g_ij,L)    (j≠i),
    ~E_ii = d_is²−1.

This is not necessarily symmetric; it is only a comparison matrix. Every complete row of ~E lies in an interval of width ≤L, and all entries remain in [−τ,0]. The off-diagonal excess obeys (g_ij−L)_+≤2|h_i·x_j|. Therefore

    ||E−~E||F ≤ [2k/(1−k)] sqrt(N ||G||op) + √N τ.

Here Σ_j (h_i·x_j)²≤||G||op ||h_i||² and the final term covers changed diagonal entries. This bound holds for actual arbitrary tilted private queries. The row centering variance inequality for values in an interval gives ||~E J||F≤N L/2. (For each row with mean μ in [a,b], average squared deviation is ≤(b−μ)(μ−a)≤(b−a)²/4, by averaging (z−a)(b−z)≥0.) Together

    ||JEJ||F
      ≤ N L/2 + [2k/(1−k)] sqrt(N(1+Nτ)/2) + √N τ.

If the stock lives in R^{N−r−1}, the restriction of G to 1⊥ has at least r orthonormal null vectors. JEJ acts as the identity on these, while JEJ≤J from G positive semidefinite. Thus its Frobenius norm is ≥sqrt r. We have proved the finite explicit inequality

    sqrt r ≤ N k sqrt(1+τ)/(sqrt 2(1−k))
             + [2k/(1−k)] sqrt(N(1+Nτ)/2) + √N τ.      (1)

In particular uniformly for 1≤r≤N−2 as N→∞,

    k ≥ [sqrt(2r)/N] (1−O(N^(−1/4))).

To see this split at k≥2sqrt r/N (already stronger). Otherwise k≤2/√N and τ≤8sqrt r/N; the first coefficient is 1+O(N^−1/2), and the last two terms relative to sqrt r are O(r^(1/4)/sqrt N + 1/sqrt N)=O(N^−1/4). For fixed r this sharpens to λ≤N/sqrt(2r)+O_r(sqrt N). This argument turns rowwise physical private queries into a spectral affine-nullity obstruction.

## Kernel preliminaries and existence of the variational optimum

For any bounded symmetric K of row oscillation at most L, define a(x)=ess inf_y K(x,y). This is measurable (test whether a rational level set has positive section measure), bounded, and by Fubini a.e. K(x,y) lies both in [a(x),a(x)+L] and [a(y),a(y)+L]. Hence

    0 ≤ K(x,y)−(a(x)+a(y))/2 ≤ L.

Subtracting this symmetrized row baseline leaves P T_K P unchanged, since either an x-only or y-only kernel is killed by double centering. For L>0, division by L yields an ordinary [0,1] graphon with centered eigenvalue 1/L of the same multiplicity and upper spectral bound. Conversely W with top centered eigenvalue γ>0 of the prescribed multiplicity becomes K=W/γ with osc≤1/γ. If L=0 the centered operator vanishes, so it is never admissible for r≥1. The two variational definitions are equivalent.

The class is nonempty: divide [0,1] into r+1 equal parts and take W=1 for pairs in the same part and 0 otherwise. Its centered top eigenvalue is 1/(r+1) with multiplicity r. The Γ_r supremum is finite, at most 1 by the operator norm of a [0,1] kernel.

We use one classical compactness theorem with precise source: Lovász and Szegedy, *Szemerédi's Lemma for the Analyst*, GAFA **17** (2007), Theorem 5.1, author's primary PDF https://lovasz.web.elte.hu/kurzusok/analyst-final.pdf. It gives compactness of ordinary graphons under cut distance, which is defined as the infimum of cut norm after measure-preserving bijections. By a common affine rescaling it also applies to uniformly bounded symmetric real kernels. Thus any such sequence has a subsequence and measure-preserving relabelings that converge in cut norm to a bounded symmetric kernel.

For clarity the spectral continuity needed here follows directly, without a separate graph spectral theorem. If bounded U tends to zero in cut norm ε and |U|≤B, test its operator on norm-one L² functions f,g. Truncate both to |f|,|g|≤M. The truncated bilinear form is ≤4M² ε by layer cake for bounded signed functions, and the two tail terms together ≤2B/M because ||f||1,||g||1≤1 and each truncated tail has L¹ norm ≤1/M. Choosing M growing as ε^(−1/3) proves operator norm→0. Centering by P preserves this. Relabelings act unitarily and preserve P. Compact self-adjoint kernels' top positive eigenvalues are continuous under this norm by the min-max principle: in particular a limiting positive eigenvalue of multiplicity ≥r in the top cluster persists when all eigenvalues are bounded above by that limit. A maximizing graphon sequence for Γ_r has limiting γ>0, so these facts prove attainment. The equivalent L_r infimum is attained by its maximizer scaled by 1/Γ_r.

As a separate Hilbert-Schmidt bound, center each K row by subtracting its mean. Row variance ≤L²/4 gives Frobenius (Hilbert-Schmidt) norm ≤L/2, and subtracting the column mean is an orthogonal projection, so ||P T_K P||HS≤L/2. Since r eigenvalues are 1, L≥2sqrt r. Hence

    2 sqrt r ≤ L_r ≤ r+1.

In fact L_r>2sqrt r for r>1. At equality in an attained minimizer, the doubly centered kernel must coincide with its row-centered version, have exactly r eigenvalues 1 and all others 0, and almost every row has exactly two values ±sqrt r with equal proportions by variance equality. Its rank-r projection representation is H(x,y)=v(x)·v(y), with E vvᵀ=I_r. Thus |v(x)·v(y)|=sqrt r almost surely. This equality extends by continuity to every pair in the support of the law of v, including equal pairs: otherwise neighborhoods of two support points give a positive-probability violation. Hence ||v||²=sqrt r on that support, contradicting E||v||²=r for r>1. For r=1 the balanced two-part kernel gives L_1=2.

## Upper limit: from actual complete geometry to a graphon

Fix r and let N→∞ along a sequence of completely mandatory stocks with λ/N→c>0. Equation (1) bounds c above by a finite constant (for example 1/sqrt(2r)+o(1)). For each stock use the normalized real symmetric step kernel K_N on N equal cells, whose entries are N E_ij. Under the isometry between functions constant on these cells and Euclidean vectors with scaled coordinates, T_{K_N} acts as E; on its orthogonal complement it vanishes. The centered operator has upper bound 1 and eigenvalue 1 of multiplicity at least r, exactly by the Gram identity.

Here Nk stays bounded and τ≤4k, so K_N and the comparison ~K_N (entries N ~E_ij) are uniformly bounded. The latter has every row in an interval of width N L, and

    ||K_N−~K_N||_{L²([0,1]²)}
       = ||E−~E||F = O_r(N^(−1/2))

because λ/N→c>0 and ||G|| bounded. Notice that changing the diagonal squares is included in this bound; it is not assumed that real query self-distances behave like off-diagonal comparisons. Also N L→sqrt 2/c.

Apply graphon compactness to the symmetric K_N, and pass to a relabeled cut-convergent subsequence K. Relabel ~K_N the same way; its L² distance still vanishes, hence it has the same cut limit. Its row lower functions a_N(x) (e.g. row maximum minus N L) are uniformly bounded. Extract a weak-star convergent subsequence in L∞, permissible since the predual L¹ is separable; let the limit be a. On every rectangle S×T the inequalities

    a_N(x) ≤ ~K_N(x,y) ≤ a_N(x)+N L

pass to the limit by cut convergence and weak-star convergence of a_N. These integral inequalities for rectangles imply their pointwise-a.e. counterparts: all cellwise averages on every dyadic product partition satisfy them, and these conditional averages converge in L¹ (or a.e.) to the functions. Thus K has row oscillation ≤sqrt 2/c, even though the clipped comparison kernels need not be symmetric.

By the proved operator norm continuity under cut convergence, P T_K P≤I and it retains eigenvalue 1 with multiplicity at least r. Therefore L_r≤sqrt 2/c, so c≤sqrt 2/L_r.

This bounds the limsup of Λ_{N,r}/N. Indeed eventual existence with positive linear λ follows either from the next lower construction or the simple block partition. Choose real stocks with λ within 1 of the supremum along a limsup subsequence. The finite spectral upper (1) bounds their ratios, and if the limsup were zero the upper claim would be trivial. No attainment of the finite geometric λ supremum is required.

## Lower limit: from every admissible graphon to real mandatory stocks

Take an admissible bounded symmetric K with osc≤L and P T_K P≤I, eigenvalue 1 multiplicity at least r. Fix ε>0. Approximate K by its conditional block averages on an equal-cell finite partition, sufficiently fine in L². Because of its row interval bound, for each pair of blocks the average lies between the average of the original row lower function on the first block and that plus L. Thus the block kernel still has row ranges ≤L, is symmetric and bounded; its centered operator differs by at most ε in norm from the original.

For each sufficiently large integer N, allocate the N sites among these finitely many block types with frequencies approaching their block measures, and form the raw symmetric matrix K_N^0 using the block values. Represent its entries as a kernel on N equal cells grouped by type. After aligning these contiguous blocks, it converges in L² to the chosen block kernel. Its off-diagonal row ranges are ≤L. Set the raw diagonal to 0, regardless of whether this value is inside its row interval: this only changes the associated operator by O(1/N) and does not change any off-diagonal range.

Define H_N^0=J K_N^0 J/N. By the block approximation and frequency convergence, for sufficiently large N its largest eigenvalue is ≤1+2ε and its rth largest eigenvalue ≥1−2ε. The corresponding eigenvectors of the nonzero top eigenvalues lie in 1⊥, as H_N^0 1=0. Scale H_N^0 by s=min{1,1/λ_max(H_N^0)} to put all its eigenvalues ≤1 (λ_max positive for ε small). Its top r eigenvalues now lie in [1−O(ε),1]. Raise precisely these r eigenvalues to 1 by adding

    Δ_N = Σ_{j=1}^r (1−λ_j) u_j u_jᵀ

for their orthonormal eigenvectors u_j. It is essential that this spectral repair is entrywise small, not merely operator-small. All entries of s H_N^0 are O(1/N), with constant depending only on the bounded K; each λ_j is bounded below by 1/2 for ε small. The eigenvector equation and Cauchy–Schwarz give

    |(u_j)_i| ≤ O(1/N) ||u_j||1 / λ_j = O(N^(−1/2)).

Since r is fixed, every entry of Δ_N is O_r(ε/N). This estimate is uniform in all i,j. Write the repaired H_N as J K_N^1 J/N, where

    K_N^1 = s K_N^0 + N Δ_N

(the correction is already centered). Raw K_N^1 entries are uniformly bounded, every off-diagonal row range at most L+O_r(ε), and raw diagonal entries are O_r(ε) because K_N^0 diagonal was set to 0. The constants can depend on the chosen finite kernel bound, but not on N.

Now form the positive semidefinite centered Gram matrix G_N=(J−H_N)/2. Since H_N≤J and has at least r eigenvalues 1 in 1⊥, its rank is ≤N−1−r. Realize it as actual Euclidean site Gram vectors x_1,...,x_N in R^{N−1−r}. For distinct i,j,

    ||x_i−x_j||²
      =1+ (K_N^1)ij/N − [(K_N^1)ii+(K_N^1)jj]/(2N).

All squared distances are 1+O(1/N), so the sites are distinct for large N. The off-diagonal squared-distance row oscillation is ≤(L+O_r(ε))/N. Also each centered squared site norm is G_ii=1/2+O(1/N).

For every target i and other source s choose actual query q=x_i+t x_s. Since

    ||q−x_s||²−||q−x_j||²
      = d_is²−d_ij²−2t x_s·(x_s−x_j),
    2 x_s·(x_s−x_j)=d_sj²+||x_s||²−||x_j||²≥1−O(1/N)

for j≠s,i, choose one nonnegative t=(L+O_r(ε))/[N(1−O(1/N))] large enough so that every other non-target fails to improve upon the source. The constants in this choice can be taken uniformly from the explicit row-range and denominator bounds. In particular

    ||q−x_i|| = t||x_s|| ≤ (L+O_r(ε))/(sqrt 2 N) (1+O(1/N)),
    ||q−x_s|| ≥ d_is−t||x_s|| = 1−O_r(1/N).

Thus for any c<sqrt 2/L, by choosing ε sufficiently small and then every sufficiently large integer N, λ=c N gives the strict actual bad query condition. The target then strictly improves automatically as λ>1. This verifies every directed mandatory arc in the same real N-site stock.

Consequently liminf Λ_{N,r}/N≥sqrt 2/L for each admissible kernel, and by taking the infimum L≥L_r and combining upper/lower, the claimed exact limit follows.

## Explicit spectral examples and the remaining natural extremal invariant

The graphon variational constant allows constructions from spectral graph theory. For any fixed q-vertex regular graph A with positive largest nontrivial adjacency eigenvalue θ of multiplicity ≥r, its equal-block adjacency graphon has centered top eigenvalue θ/q and hence L_r≤q/θ.

For example, take the Paley graph on a prime q≡1 mod 4. Its adjacency Fourier eigenvalues at nonzero frequencies are (−1±sqrt q)/2 with equal multiplicity r=(q−1)/2. Indeed the Fourier sum over nonzero squares is (−1+χ(ξ)G)/2 with the quadratic character χ. The Gauss sum G is real since χ(−1)=1, and its squared absolute value is q by substituting a=u b in the double sum over a,b≠0 (the inner b sum is q−1 at u=1 and −1 otherwise). Thus the nontrivial top is θ=(sqrt q−1)/2, of multiplicity r. This gives L_r≤2q/(sqrt q−1), beating the simple r+1 partition for many q (e.g. q=29). A separate supplement gives exact special r via absolute projection constants and equiangular tight frames.

The remaining minimization of L_r is a natural matrix/kernel spectral extremal problem, not a statement that general ANN graph size or all high-dimensional geometric problems are solved. Unlike merely bounding pairwise packing, the exact limit identifies a functional-analytic normal form controlling all actual dense mandatory private rays when the affine nullity is fixed.
