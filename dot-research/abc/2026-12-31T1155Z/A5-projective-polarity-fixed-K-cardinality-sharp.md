# Cloned projective polarities: sharp fixed-integer-price shared-site stocks

## Scope and theorem

For any fixed integer s≥3, there are finite **shared** Euclidean station stocks of N distinct equal-radius nonzero sites, with source 0, whose strict progress cover has integer optimum K=s and fractional optimum W, satisfying

    K/W = s − (s+o(1)) N^(−1/(s−1)).

This is the sharp leading deficit in cardinality among **all** finite incidence systems with N demand rows and integer optimum exactly s, even without geometric restrictions. The construction uses projective polarities over odd prime q, clones only the absolute points, and adds a matching between their clones. Its literal formulas are

    v = (q^s−1)/(q−1), r = (q^(s−1)−1)/(q−1),
    N = v + a,  a = number of absolute projective points,
    W = v/q^(s−1),  K/W = s q^(s−1)/v.

Here a=(1+o(1))q^(s−2), so N=(1+o(1))q^(s−1). In uncompressed dimension N the Gram matrix is rational and positive definite, all distinct dot products are 1/2 ± ε with ε=Ω_s(q^(-(s−2)/2)). An independent Gaussian dimension reduction followed by rational sphere approximation gives the **same** strict inventory in dimension O_s(q^(s−2) log q) with O_s(log q) bits per rational coordinate.

The proof is existence along arbitrarily large prime orders (not an exact formula for every finite N, and not a result in fixed ambient dimension 3). It concerns the original ordinary geometric single-source cover, not a general computational reduction or any other research line. It extends the earlier finite Fano shared-site construction and the N28 combinatorial stock bound in a different asymptotic regime; it does not improve the previous R3 gap.

## 1. Universal incidence counting bound

Let x be any optimum fractional nonnegative cover with W=sum x>0, put μ=x/W and δ=1−1/W. For each row u let M_u be its set of noncovering columns. Feasibility gives μ(M_u)≤δ. Sample s−1 columns independently with distribution μ, allowing repetition. Since K=s, every such tuple has at least one row missed by all its entries (even if entries repeat). Its expected number of commonly missed rows is

    1 ≤ sum over u of μ(M_u)^(s−1) ≤ N δ^(s−1).

Hence δ≥N^(−1/(s−1)) and s/W≤s(1−N^(−1/(s−1))). No symmetry, equal weighting, geometric property, or restrictions on the number of columns are needed for this bound.

## 2. Base symmetric incidence and an absolute-point matching

Use the nondegenerate dot bilinear form B on F_q^s with q an odd prime. The projective labels are one-dimensional subspaces p=[u] of the ambient space. Let P be the symmetric 0/1 matrix P_pt=1 iff B(u,w)=0 for representatives u,w. This is well defined under nonzero scaling. Its diagonal is one exactly at the absolute points (B(u,u)=0). Each row has r projective points in a hyperplane. Distinct rows' kernels intersect in dimension s−2 because nonproportional vectors give independent linear functionals. Thus

    λ = (q^(s−2)−1)/(q−1),
    P 1 = r 1,
    P² = (r−λ) I + λ J = q^(s−2) I + λ J.

Let A be the set of absolute points, a=|A|. We need a permutation π of A for which B(p,π(p))≠0 for all p. It exists for all q≥11 as follows.

For any nonzero additive character index t, the one-dimensional quadratic Gauss sum S_t=sum_x exp(2πit x²/q) has |S_t|=√q: square the modulus, change variables (x,y) to (x−y,x+y), which is invertible since q is odd, and sum the character in one variable. By additive-character orthogonality the number of affine solutions to Q(u)=sum_i u_i²=0 differs from q^(s−1) by at most (q−1)q^(s/2−1). Thus

    |a−r| ≤ q^(s/2−1),  in particular a≥(1−1/√q)q^(s−2).

For any absolute p, its perpendicular hyperplane p^⊥ has radical precisely p (because the form is nondegenerate), and the induced quadratic form on p^⊥/p is nondegenerate of dimension s−2. Over odd characteristic, it is a nonzero degree-two polynomial. By the elementary degree-two root count, it has at most 2 q^(s−3) affine zeros (the usual induction on variables proves the bound d q^(m−1) for any nonzero polynomial of total degree d). Multiplying by q for the radical and counting nonzero projective classes shows that at most (2q^(s−2)−1)/(q−1) < 2q^(s−2)/(q−1) absolute points are perpendicular to p. For q≥11 this last upper bound is less than a/2, since 2/(q−1) ≤ 1/5 < (1−1/√q)/2. In the bipartite graph containing two copies of A, join a left label to a right label iff they are **not** perpendicular. Both side degrees exceed a/2. Hall's condition follows: a nonempty subset of at most a/2 left labels has more than a/2 neighbors; a subset of more than a/2 left labels meets the neighborhood of every right label. We therefore have a perfect matching, represented by π. It matches only distinct base points because each absolute point is perpendicular to itself.

## 3. Literal cloned stock; exact K

Use one label per nonabsolute point and two labels p0,p1 for each absolute point. Let b(i) denote the base point of label i. Put an undirected miss edge between distinct i,j whenever P_{b(i),b(j)}=1. For every absolute point p add the miss edge p0–π(p)1. No edge is repeated, since the added pairs were nonperpendicular, and every absolute clone gets exactly one added edge. The resulting miss graph is simple and symmetric (in particular a label never misses itself). Cover edges are its complement including the diagonal.

To see that fewer than s selected labels cannot cover the stock, let U be the linear span of their base points, and let V=U^⊥, t=dim V≥1. If some projective point of V has an unselected label, that label is a common missed row: all selected bases are perpendicular to its base, and its label differs from every selected one. Suppose contrariwise every projective point of V has **all** its labels selected. Since those points are selected bases, V⊂U; thus the form vanishes on V×V, every one of its projective points is absolute, and t≤s/2. Put L=(q^t−1)/(q−1)≥t. Exhausting all their clone labels uses 2L selected labels. The other selected bases must span U/V of dimension (s−t)−t=s−2t, requiring at least s−2t additional labels. Total selected labels are at least 2L+s−2t≥s, contradiction. This rank argument also covers repeated base points and works in every q for which the matching exists; no growth assumption q≥s is needed.

Conversely, the s standard coordinate-axis projective points are nonabsolute and linearly independent. Every nonzero base point has nonzero dot product with at least one of them. None of the selected axis labels is incident with an added matching edge. Hence no row is missed by all s axes, and K=s exactly.

## 4. Exact fractional optimum

Give each base point mass 1/v. For an absolute point split its mass equally over its two clones; all other labels carry 1/v. The total μ is one. Before suppressing the diagonal and adding the matching, each cloned row has missed mass r/v, because all labels of each perpendicular base are included. A nonabsolute row does not contain itself. An absolute clone loses its own mass 1/(2v) when the diagonal is removed but gains exactly the same mass from its matched nonperpendicular clone. So after the modification **every row** has missed mass δ=r/v. The graph is symmetric, so every column has the same weighted missed mass as well.

The fractional primal x=μ/(1−δ) covers every row with equality. The same weights assigned to rows give a feasible dual covering each column with equality in the dual constraint. Their common objective is

    W = 1/(1−r/v) = v/q^(s−1).

Combining with §1 and N=v+a proves the claimed leading-sharp cardinality law. The normalized error δ N^(1/(s−1)) tends to one: r/v∼1/q, N∼q^(s−1), and a/v=O_s(1/q).

## 5. Exact shared-site Gram geometry

Let D be the N×v label-to-base indicator matrix, one entry one in each row. Its operator norm is at most √2 because DᵀD is diagonal with multiplicities one or two. Put H=P−(r/v)J_v. Since P is symmetric, annihilates no constant correction error (P1=r1), and P² has the formula in §2, H has eigenvalue zero on the constant vector and eigenvalues ±q^((s−2)/2) on its orthogonal complement. Hence ||DHDᵀ||≤2 q^((s−2)/2). Let M be the adjacency matrix of the added clone matching, zero on nonabsolute labels. It consists of disjoint two-by-two exchanges and zeros, so ||M||≤1.

Choose m=ceil(q^((s−2)/2)), t0=1/[4(2m+1)], ε=t0/2. Define the rational symmetric matrix

    G = c J_N + diag(1/2−ε+t0 P_{b(i),b(i)})
        − t0 (DHDᵀ + M),
    c = 1/2+ε−t0 r/v > 0.

Its diagonal is exactly 1. Each offdiagonal entry is 1/2+ε−t0(P_{b(i),b(j)}+M_ij), i.e. 1/2−ε on a miss edge and 1/2+ε otherwise. The perturbation has operator norm at most t0(2m+1)=1/4, while the diagonal term has minimum at least 1/2−ε>1/4. Therefore G is positive definite. It is the Gram matrix of N distinct unit vectors in real dimension N, & every pair is strict. With source 0, strict progress from candidate i to target j means ||u_i−u_j||<||u_j||=1, equivalently u_i·u_j>1/2, so the actual geometric cover is exactly the intended matrix. Self coverage is automatic. This is a single physical stock, not independent candidate and target coordinates.

## 6. Dimension and bit bounds (existential, explicit proof)

The uncompressed margin ε=1/[8(2m+1)]=Ω_s(q^(-(s−2)/2)). Let η=ε/8 and ℒ=N(N+1)/2, the list of all N unit vectors and all pair differences. Use a k×N matrix with independent centered Gaussian entries of variance 1/k. For a fixed nonzero vector z, ||Tz||²/||z||² is the mean of k independent squared standard Gaussians. The mgf (1−2t)^(-1/2) and Chernoff's bound give for 0<η<1 the tail bound

    Pr(| ||Tz||²/||z||²−1 |>η) ≤ 2 exp(−kη²/8).

For completeness, the upper exponent is k(η−ln(1+η))/2≥kη²/8 by integrating x/(1+x)≥x/2 for 0≤x≤1; the lower exponent is k(−η−ln(1−η))/2≥kη²/4. With k=ceil(8η⁻² ln(4ℒ)), the union bound leaves positive probability of preserving squared lengths for every listed vector. For i≠j, ||u_i−u_j||²=1∓2ε<2. Polarization bounds the error of the unnormalized projected dot by 2η. The product of the two projected norms lies in [1−η,1+η]. After unit normalization the dot error is at most 3η/(1−η)<ε/2, preserving all signs, and positive separation of unit vectors persists. Thus a stock exists in dimension min(N,k)=O_s(q^(s−2) log q). It still has threshold margin at least ε/2. This is an existence proof, not a claim that the finite replay below has performed dimension compression.

Rational unit vectors are dense with quantitative bit bounds. For any unit u in dimension d≥2 choose the northern or southern stereographic chart so that z=u_{1:d−1}/(1+|u_d|) has norm ≤1. Round each z-coordinate to the nearest multiple of 1/B, B=ceil(32√d/ε). Under the inverse stereographic map F(z)=(2z/(1+||z||²), (1−||z||²)/(1+||z||²)), with the appropriate final-coordinate sign, the displacement is at most 2||z−z'||≤√d/B≤ε/32 (the exact chord distance equals 2||z−z'||/sqrt((1+||z||²)(1+||z'||²))). Therefore dot products of two unit vectors change by at most ε/16, preserving all signs. All rational coordinate numerators and denominators after the common per-vector denominator B²+sum rounded-integer-coordinate² have O_s(log q) bits, since B is polynomial in q for this dimension bound and rounded coordinates satisfy |z'_j|≤2. We obtain exact rational unit stocks with no threshold ties.

In terms of dimension d along the resulting sequence (or by embedding into a larger d), this gives gaps at least s−O_s((log d/d)^(1/(s−2))) for arbitrarily large d; no matching dimension-dependent upper bound is claimed. The uncompressed cardinality asymptotic is unchanged by compression.

## 7. Independent finite controls

The attached exact integer/BigInt replay builds the actual base projective labels with canonical first-nonzero representative, computes the complete orthogonality relation, constructs the nonorthogonal bipartite matching by augmenting paths, expands the clone graph, checks complementary coverage, weighted row sums, the exact Gram identity and its spectral positivity inequality, tests literal independent coordinate-axis coverage, and tests lower-price failures.

Eleven (q,s) banks use s=3 through 7 and q=3,5,7,11, including 1,608 labels at (q,s)=(11,4). There are 2,152,197 complete base P² checks, 5,550 weighted row checks, 3,061,254 complete Gram/adjacency checks, 38,962 exhaustive (s−1)-subset failures on four smaller banks, 132,000 independent deterministic sampled subsets and 24,000 specifically duplicated-base sampled subsets, plus 110 exact Bareiss leading principal minors on small banks. The general lower-bound proof, not sampled coverage, covers larger banks. Values include K=4, W=156/125, gap=500/156 at q=5; K=5, W=781/625, gap=3125/781 at q=5. These are high-dimensional examples.

A separate plane-specific replay uses explicitly parametrized isotropic conics for odd q (bilinear form xz'+zx'−2yy') and standard dot for q=2. Every two distinct absolute points are nonorthogonal here, permitting a fixed cyclic clone matching. It checks q=2,3,5,7,11,13,17, 75,293 base P² entries, 796 weighted rows, 86,119 pair/common-miss and Gram identity checks each, and 129 independent principal minors. In this plane case the absolute count is exactly q+1, yielding N=q²+2q+2, W=(q²+q+1)/q². In particular q=5 requires 37 sites for K=3, gap 75/31>33/14, in dimension at most 37 (not R3). This supplies an independent literal choice of polarity and matching, not just a replay of the same finite adjacency.

## 8. Limits and next questions

The cardinality lower bound is sharp only to first order; finer finite-N corrections and optimal dimensional realizations of these exact polarity inventories remain unknown. For s=3 the previously proved N28 threshold bound at gap 33/14 is stronger than the simple universal counting inequality at that finite size. This new asymptotic construction does not supersede it. Neither the R3 K=3 general extremum, the R3 larger-K gap, nor any unrelated computational research question follows.
