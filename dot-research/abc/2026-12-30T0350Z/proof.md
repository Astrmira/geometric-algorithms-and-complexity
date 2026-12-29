# A5 shared-site sign tables: exact minimum dimension for matching exceptions to the middle comparison

## Model and result

There is one source at 0. The same N distinct non-source physical sites p_i=r_i u_i, ||u_i||=1, serve as the candidates and targets; every radius r_i>0 is prescribed. For an unordered pair with r_i<r_j, write L_ij=r_i/(2r_j), H_ij=r_j/(2r_i). The three strict compatible states are

    neither improves:      g_ij=u_i dot u_j < L_ij;
    only the smaller:      L_ij < g_ij < H_ij   ("middle");
    both improve:          g_ij > H_ij.

The middle state requires distinct radii. This is precisely the shared-site geometry of A5-shared-site-exact-spread-all-orders, not the designated disjoint candidate/target table or all-source navigation.

**Exact matching theorem.** Suppose N>=2, all prescribed radii are pairwise distinct and

    R - 1 < 1/[6(N²-1)],  R=max r_i/min r_i.

Assume every unordered pair is middle except for a designated matching, with k_+ of its edges both-positive and k_- neither-positive. Let s=N-2(k_++k_-) be the number of unmatched singleton labels and q=k_++s. Then the exact minimum physical Euclidean dimension is

    d = q + k_- + [k_->=2]
      = N-k_+-max(0,k_--1,[k_->0]).                    (1)

In particular all-middle requires dimension N; if there is just one nonmiddle pair it requires N-1, and a perfect matching of neither-positive pairs at even N=2m, m>=2, has minimum dimension m+1. The upper constructions below actually work for every distinct-radius input for which each prescribed both-positive pair has ratio <2, even outside the small-spread window. The lower bound is claimed in the explicit window above. This is an exact minimum-dimension result for actual same-site geometry, not a claim about arbitrary nonmatching tables.

## 1. Constant cross-entry construction

Take the Gram matrix with diagonal one and all offmatching entries exactly 1/2. If a matching pair is both-positive set its common dot g_i=1. If k_->=2, set every neither-positive pair dot g_i=0. If k_-=1, instead take its dot

    g_i = -1/(1+q).

All prescribed strict signs hold: middle intervals contain 1/2 strictly because radii differ; neither bounds L_ij are positive; and each both-positive threshold is strictly below one by local compatibility. Identical unit directions on a both-positive pair still give distinct physical sites because their prescribed radii are distinct. All other pair dots are below one.

The Gram rank and positive semidefiniteness can be read in the orthonormal basis of contrast and mean vectors for the matched pairs, together with untouched singleton coordinates. Each pair's contrast eigenvalue is 1-g_i. Its mean means the (e_i+e_j)/sqrt(2) direction. The mean/singleton block is precisely

    M = D + vv^T/2,                                    (2)

with D diagonal, entries g_i for each pair mean and 1/2 for a singleton, and v_i=sqrt(2) for a pair mean or 1 for a singleton. All cross terms between contrasts and this block are zero because the offmatching dots are identically 1/2.

- For k_-=0, (2) is positive definite of dimension q; all k_+ contrasts have eigenvalue zero. Thus rank q.
- For k_->=2, D has k_- zero entries and q positive ones. The PSD rank-one correction has rank exactly one on those zero coordinates, so the block rank is q+1. The k_- contrast eigenvalues are one, and the k_+ contrasts are zero; the resulting rank is q+k_-+1.
- For k_-=1, let Q denote the other q positive diagonal indices in (2). For A=D_Q+v_Q v_Q^T/2, the Schur complement on the unique remaining coordinate is
  g_i + 1/(1+P), with P=v_Q^T D_Q^{-1}v_Q/2.
  Each both pair mean contributes one to P and each singleton contributes one, hence P=q. Our choice of g_i makes the Schur complement exactly zero. The mean block is PSD with rank q, and the unique neither contrast has positive eigenvalue 1-g_i. The resulting rank is q+1. In the N=2, q=0 case this means an antipodal neither pair, rank one, with no other coordinates required.

These constructions prove the claimed upper dimension without an abstract rank-existence assumption.

## 2. Exact quantitative lower in the explicit near-equal window

Let G be any feasible Gram matrix. Replace its offmatching entries by exactly 1/2 and leave its matching entries and diagonal untouched, obtaining G_hat. Each changed entry differs by at most (R-1)/2, since it was in (L_ij,H_ij). Thus

    ||G-G_hat||_2 <= (N-1)(R-1)/2 = epsilon
      < 1/[12(N+1)].                                   (3)

The actual G is PSD, so G_hat has smallest eigenvalue at least -epsilon. The pair-contrast/mean decomposition of G_hat is the same as (2). Each neither contrast eigenvalue is strictly >1/2; both contrast eigenvalues are nonnegative as actual unit dots are <=1.

On the q both-mean/singleton indices Q, the diagonal D_Q is at least 1/2 (since each both dot exceeds H_ij>=1/2). Their principal block A is therefore >=I/2. It supplies q mean eigenvalues at least 1/2 by interlacing. Together with the k_- contrast eigenvalues this already proves the required lower in the cases k_-=0 or 1, by (3) and Weyl's eigenvalue inequality.

If k_->=2, for any two neither-mean indices i,j, the normalized contrast (e_i-e_j)/sqrt(2) in the mean block is orthogonal to v in (2) and has quadratic form (g_i+g_j)/2. The smallest eigenvalue bound therefore forbids two g_i values both <-epsilon. Choose a neither index i with g_i>=-epsilon. Consider the principal mean block on Q together with i. Its offdiagonal column b is v_Q v_i/2, with v_i=sqrt(2). Write

    P = (v_Q^T D_Q^{-1} v_Q)/2 <= 2 k_+ + s <= N.

The Schur complement of A is g_i+1/(1+P) >= -epsilon+1/(N+1) >=1/[2(N+1)]. Also

    A^{-1} b = v_i D_Q^{-1}v_Q/[2(1+P)],
    ||A^{-1}b||² <= 2P/(1+P)² <=1/2,

using D_Q>=I/2. For any vector (x,y) on this principal block, put z=x+A^{-1}b y. Completing the square yields quadratic value at least

    [||z||²+y²]/[2(N+1)]
      >= [||x||²+y²]/[6(N+1)],

since ||x||<=||z||+|y|. If Q is empty this is immediate from g_i+1>=1-epsilon. Thus the mean block supplies q+1 eigenvalues at least 1/[6(N+1)] by interlacing. Along with the k_- positive contrast eigenvalues, G_hat has at least q+k_-+1 eigenvalues greater than epsilon. Weyl and (3) prove those same many eigenvalues of the actual G are positive. This completes the lower bound of (1) uniformly in the independently prescribed radii.

## 3. A further sharp general distinction below the universal spread threshold

For context, the earlier exact universal feasibility theorem establishes that, for N>=3 and

    R < R_N^* = sqrt((1+1/floor(N/2))(1+1/ceil(N/2))),

every locally compatible strict shared-site table has a positive definite Gram realization, and every diagonal-one Gram with entries in [L_ij,H_ij] is positive definite.

Consequently an all-middle table (necessarily distinct radii) requires dimension N exactly. Conversely **any** locally compatible table in this spread window with at least one nonmiddle pair has a realization in dimension <=N-1 (not necessarily equal to N-1). Indeed start with a strict PD realization whose off-diagonal entries are all positive, given by the earlier construction near the positive boundary entries. If a pair is neither-positive, continuously decrease its common dot to -1, leaving all other dots fixed. Its prescribed inequalities persist. At dot -1 PSD would require opposite unit directions for the pair, hence opposite dots to any third site; the two retained positive entries forbid this. Thus the path hits its first PSD singular boundary strictly before -1, preserving all strict signs and distinct sites. If the chosen pair is both-positive, move its dot upward to 1 instead. Choose the starting PD Gram with its two dots to some third label unequal; feasibility and PD are open, so a tiny independent perturbation produces this if needed. At dot 1 PSD would require those directions equal, hence their two dots equal, again impossible. The first singular boundary is reached strictly before 1 with all signs and distinctness retained. This proves the bound. The N>=3 restriction matters to the third-label argument (at N=2 equal radii and a both-positive comparison cannot use identical physical points in dimension one).

The matching theorem substantially sharpens this general upper when there are several disjoint exceptional pairs and the spread is sufficiently small.

## 4. Exact independent controls

The companion JS replay constructs the Gram above using exact rational entries and checks its PSD rank by exact Schur reduction with positive diagonal pivots; a final zero Schur block is checked literally zero. Numerical Gram factors only propose directions in the claimed minimum dimension, followed by independent rational sphere retraction. All actual physical dot signs and prescribed squared lengths are then verified exactly using BigInt rational arithmetic.

- All count patterns (N,k_+,k_-) for N=2,...,12 and selected larger counts at N=16,20,24,32,48, 173 cases total.
- In each case distinct rational radii have r_i=1+i/[12N(N²-1)], i=0,...,N-1, and the explicit spread bound is checked exactly.
- 41,692 strict ordered comparisons in actual same-site physical coordinates and 2,211 exact unit norms/prescribed squared radii all pass, with the asserted minimum Gram ranks exact.
- Examples at N=48: all-middle rank 48, one both or one neither rank 47, one of each rank 46, perfect all-neither matching rank 25, perfect all-both rank 24, equal mix of twelve each rank 25.

With distinct rational radii and dimension at least two, generic independently close rational unit directions on the prescribed spheres can also avoid every finitely specified distance equality and affine/cospherical degeneracy while retaining strict signs. The explicit rank result is about the prescribed sign/radius table, not requiring the constructed symmetric Gram itself to be generic.

No literature-wide priority claim is made. The previous same-site feasibility threshold, near-critical two-group dimension result and disjoint-table interval dimension packages do not give this matching formula; the new ingredients are the exact pair-contrast/mean reduction and its robust explicit small-spread lower bound.
