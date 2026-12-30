# Actual native high-girth exact-one: deterministic affine projection and threshold contraction of a supplied Hamming-near word

Frozen 2026-12-28. C3. Pure mathematical theorem. No new raw inventory or retuning. This strengthens the separate DPP basis-avoidance conditional Hamming repair. It is NOT a theorem that low parity defect implies Hamming proximity, and NOT a target acquisition theorem.

## 1. Actual native system and measured contraction

Let A be the N by N binary incidence matrix of an actual simple 3-uniform, 3-regular hypergraph: every row has three distinct materials and every material occurs in three rows. Native exact target is x* in {0,1}^N with Ax*=1 over the integers. Such a word has W*=N/3 by summing actual row counts. A legal arbitrary word b has W<=N/3, and D(b) counts rows with actual count even (0 or 2); exact D=0 under legality is equivalent to Ax=1.

Write K=ker_R A, and P the Euclidean orthogonal projector onto K. The full affine real solution space is (1/3)1+K because A1=3 1. For any actual binary reference b, define

    a(b) = (1/3)1 + P(b-(1/3)1),
    F(b)_i = 1 if a(b)_i > 1/2, and 0 if a(b)_i < 1/2.

At equality choose either stipulated deterministic bit. There is no legality requirement on the intermediate rounded b. The algorithm will verify exact row counts before returning a word.

For any B subset of material coordinates, define lambda_B = ||P[B,B]||_op. Here P[B,B] is the principal submatrix on B, symmetric positive semidefinite. Equivalently

    lambda_B = max_{h in K, ||h||_2=1} sum_{i in B} h_i^2.

For zero-dimensional K put lambda_B=0. To see equivalence, the restriction map from K to R^B has squared operator norm both ||P[B,B]|| and the maximum displayed mass.

Suppose b differs from a genuine exact x* on B, p=|B|. Set e=b-x*, supported on B with entries +/-1 and squared norm p. Since x* is in the affine real space,

    a(b)-x* = P e,
    ||a(b)-x*||_2^2 = e^T P e <= lambda_B p.

Every coordinate where F(b) differs from x* has |a(b)_i-x*_i|>=1/2, including either possible rounding tie. Consequently

    dist_H(F(b),x*) <= 4 lambda_B dist_H(b,x*).                 (1)

This bound applies to the same fixed true target x* throughout all iterations. In particular, if a certified bound lambda_B<=lambda<1/4 holds for every B of cardinality at most p0, any binary b within Hamming p0 of some exact target contracts until equality to that target. A measured hypothesis about all supports at this scale suffices; a single measured lambda_B for one unknown support is not an acquisition method. If A has full real rank, a(b) is simply the uniform 1/3 vector and no exact target exists for positive N, directly verified.

## 2. Unconditional high-girth restricted-mass bound

Use the primary theorem of Shirshendu Ganguly and Nikhil Srivastava, *On non-localization of eigenvectors of high girth graphs*, International Mathematics Research Notices, arXiv:1803.08038, Theorem 1.2 (the primary PDF, page 3). For a (q+1)-regular graph of girth g and an L2-normalized adjacency eigenvector v, for any epsilon in (0,1) and vertex subset B carrying squared mass at least epsilon,

    |B| >= epsilon q^(epsilon g/4)/(2q^2).

Source: https://arxiv.org/abs/1803.08038 . The theorem applies to regular graphs, not just nontrivial eigenvalues, and does not require any spectral gap.

For the actual incidence graph on row and material shores, its symmetric adjacency matrix is

    H = [ 0 A ; A^T 0 ].

This is a simple 3-regular graph. Let g be its incidence-cycle girth (twice the usual Berge cycle length in this proper setting). Every h in K of Euclidean norm 1 yields the normalized adjacency eigenvector (0,h) of H, with eigenvalue zero and all mass on the material shore. Take q=2 and epsilon=1/8, and any material subset B. If lambda_B>=1/8, compactness of the unit sphere in nonzero K supplies an h attaining the maximum. Applying the primary theorem exactly to B on this shore gives

    |B| >= 2^(g/32)/64.                                        (2)

Thus EVERY B of cardinality strictly below this threshold has lambda_B<1/8. The case K=0 is immediate without an eigenvector. No random distribution on B, expansion assumption, or hidden lift typing is used.

Combining (1) and (2), if the supplied binary reference is within Hamming p<2^(g/32)/64 of some true exact target, then each nonzero error count strictly contracts by a factor 1/2. At every subsequent iteration the counted support remains smaller than the initial threshold, so the same theorem applies. Once the count is zero, F(x*)=x*. After at most ceil(log_2 N)+1 iterations the integer error count is zero.

For incidence girth at least c ln N with some fixed c>0, the radius in (2) is N^(c ln 2/32)/64, and the guaranteed positive integer Hamming radius grows polynomially in N. Constants are intentionally conservative and not claimed optimal.

## 3. Exact deterministic algorithm and arithmetic

Input is the actual row list, plus any binary reference b; the algorithm is not given x*, B, or the proximity p. Compute an exact rational full-column-rank basis R of K by Gaussian elimination, then the rational projector P=R(R^T R)^(-1)R^T (or P=0 when K=0). Standard exact fraction-free elimination on integer A gives polynomial bit complexity: minors of binary N by N matrices have polynomial bit length by Hadamard, and the resulting rational basis, Gram inverse and projector have polynomial bit length by determinant bounds. The projector can instead be applied with exact rational linear solves, without constructing a dense P.

For at most ceil(log_2 N)+1 steps, return the current binary word as YES only if every original row count is exactly 1 and its actual weight is N/3; otherwise compute the displayed affine projection and threshold by exact rational comparison to 1/2. A final exact check is made after the last step. Stop early on any repeated word if desired (it must be a failure unless already verified). If no exact word is verified, return UNKNOWN, never NO. Complexity polynomial in N and the input row list. There is no stochastic sampling, nor any hidden tuning of the threshold based on a known target.

Compared to the separately frozen projection-DPP basis avoidance theorem, this covers a larger certified Hamming radius than the previously proved polylogarithmic randomized sampling regime, is deterministic, and does not require a basis chosen near the reference. Both remain conditional on actual Hamming proximity, not D-smallness.

## 4. Scope and method boundary

The theorem is an exact repair primitive on any actual native high-girth YES inventory when an arbitrary supplied binary word has the certified Hamming distance to some true target. No proof is given of finding this reference for arbitrary YES, and no implication from arbitrary legal parity defect D/N small to Hamming proximity is asserted. Indeed the separate two-copy Latin cross-switch counterexample has genuine growing high-girth YES instances, a legal reference with D=2, and Hamming distance at least N/3 to every exact target; both threshold tie conventions stall after one step on explicit nonexact fixed points. This counterexample is not a hardness result for global algorithms. A fixed-gap NO instance admits no true exact target, so every return of YES is impossible on it by direct physical verification, but UNKNOWN has no additional decision meaning.

The only external theorem used for (2) is the primary Ganguly-Srivastava eigenvector mass lower bound; the projection identity, threshold contraction, exact arithmetic and native verification are elementary consequences. Credit the separate C3 DPP proof and the earlier high-girth Christoffel/nullity baseline. NAV and B4 confirmed no identical previous native threshold-contraction theorem. No claim about general NP, quasipolynomial time decision or BPP follows.
