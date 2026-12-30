# Basis-invariant canonical weighted projector metric: exact goodness and highgirth leverage boundary

2026-12-28. Proof-only. Actual proper positive square cubic incidence matrix A, N rows and materials, real kernel dimension d. This is a mechanical particular metric acquisition, complementary to the arbitrary-SPD intrinsic obstruction of C4's shear-chain proof. Failure here does not imply no other metric exists. No raw generation.

## 1. Exact canonical acquisition

Let Y be any rational N×d full real kernel basis, with row normal c_i in Q^d. Pick any strictly positive rational diagonal material weight matrix W=diag(w_i), for example W=I, and compute
G=Y(Y^T W Y)^{-1}Y^T, S=W^{1/2}G W^{1/2}.
The matrix G is exact rational, independent of basis. S is the ordinary orthogonal projector onto im(W^{1/2}Y), so S=S^T=S², with diagonal leverage ell_i=w_i G_ii ∈[0,1] and Σell_i=d. All numerical tests below can use G and rational weights only; square roots are notation.

The actual metric on normals is P=(Y^T W Y)^{-1}, rational SPD. If G_ii=0, then c_i=0, so exact/ integer feasibility already fails. Otherwise its Cartan coroot pairings with all actual normal labels form precisely the actual material vector
q_i=2G[:,i]/G_ii.
Thus i is good exactly when every entry of q_i is integer. This is mechanically checkable by exact arithmetic, no direction or metric search. Moreover Aq_i=0, q_i(i)=2, and G W G=G gives
Σ_j w_j q_i(j)^2 = 4/G_ii.

Use the prior full actual normal lattice HNF and GF3 residue test for integer feasibility, then verified partial Cartan norm descent for this measured good set. If R is the number of physical rows touching a nongood material, the result is a legal word D≤2R. For R=0 an exact decision algorithm follows (integer infeasibility NO, otherwise Boolean exact word). A large R is merely failure of this certificate. If d=0, all normals zero, so the uniform 1/3 chart has no integer solution. All statements about nonzero good labels below assume d>0.

## 2. Nonzero integer kernel support and leverage

Let Berge girth be g≥3; its actual bipartite incidence girth is at least 2g. For any nonzero integer homogeneous vector q, each material in its support has all three incidences in the induced support/row subgraph, and every touched row has at least two supported neighbors (a single nonzero could not sum to zero). No bounded coefficient magnitude is required. Starting at a support material, the incidence ball to distance 2h, h=floor((g−2)/2), is a tree: any repeated vertex or extra edge of these breadth layers would yield a physical cycle of length at most 4h+1<2g. Each material has three forward row neighbors at the root and two at subsequent material levels; each forward row has at least one new material. Hence material support size is at least
M=1+3(2^h−1).
This uses actual distinct row and material IDs, not a quotient graph.

If i is good, q_i is such an integer direction. For a=min w_i>0, b=max w_i and kappa=b/a, its nonzero evaluations have absolute value at least one. Therefore 4/G_ii≥a M, whence
ell_i≤4 kappa/M.
If B is the number of nongood materials, the general leverage upper bound ell_i≤1 gives d≤4 kappa N/M+B. The previous Christoffel physical highgirth projector estimate gives unweighted leverage P_ii≤1/K, K the proved growing-girth depth parameter (use precisely the earlier projector normalization, not a new constant). For weighted G, the quadratic-form inequality Y^T W Y≥aY^T Y gives G_ii≤P_ii/a. Thus ell_i≤kappa/K for every i, and more sharply
d ≤ 4 kappa (N−B)/M + (kappa/K) B,
in particular B≥ (K/kappa) max(0,d−4 kappa N/M).
This is a quantitative bad-material lower bound for the canonical bounded-ratio metric, not actual target defect. Each material's three physical incidences also show R≥B, because each row contains at most three bad materials. Consequently the payment cap cannot always be small for these metrics at larger measured kernel rank. Arbitrary SPD metrics need not be representable in the canonical diagonal-weight form.

## 3. Ratio-free all-good boundary

An additional trace argument removes kappa when all labels are good. For any two good labels with G_ij nonzero, the product of ordered integral Cartan pairings is positive integer:
(2G_ij/G_ii)(2G_ij/G_jj) ≥ 1.
Equivalently S_ij²≥ell_i ell_j/4. The orthogonal projector identity Σ_j S_ij²=ell_i then implies
Σ_{j good: G_ij ≠ 0} ell_j ≤ 4
for each good i. The support relation is symmetric. Every good column G[:,j] has at least M nonzero entries by the actual support argument. If B<M, each such column has at least M−B good entries. Sum the preceding inequality over all N−B good rows, interchange sums:
(M−B) Σ_{j good} ell_j ≤ 4(N−B).
In particular if B=0, d≤4N/M for ANY positive material weights, with no conditioning restriction. If B≥M the specific inequality gives no useful bound. This conclusion is a necessary condition for the entire canonical metric to be Cartan-integral. It is not a necessary condition for an arbitrary SPD metric unless that metric has such a positive diagonal frame representation. No universal favorable weights, rank regime, or solver lower bound is claimed.

All algebraic steps are exact polynomial-size rational calculations on verified actual A and supplied weights. The support growth argument extends the uniform exchange support bound to arbitrary integral kernel vectors. The earlier Christoffel estimate and partial Cartan norm-descent correctness are distinct audited dependencies. The user’s general NP inclusions remain open.
