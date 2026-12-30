# A spectral multiplication-leakage criterion for precision-free linear strong nets, with a real quartic obstruction

This is an independent operator-theoretic consequence of the literal approximate-character reduction of moving ten equations. It closes well-conditioned normalized stocks, including a precise covariance-truncation subcase, without any relation between the threshold and margin and without query-direction restrictions. It also identifies a fundamental limit of reducing the whole ten-equation problem to finite spectral clusters: true quartic sphere arcs have very small residual but cannot admit a bounded-dimensional approximately invariant coordinate subspace at the required leakage scale.

## 1. Approximate simultaneous diagonalization in fixed dimension

Let \(S_1,\ldots,S_d\) be real symmetric operators on an inner product space of dimension at most k, with k,d fixed. Suppose all commutators have operator norm at most ε. Then there are exactly commuting real symmetric operators \(\widetilde S_i\) with
\[
\max_i\|S_i-\widetilde S_i\|_{\rm op}\le C_{k,d}\sqrt\epsilon .\tag{1}
\]
No spectral gap hypothesis is needed. When ε=0 this is simultaneous orthogonal diagonalization. Otherwise diagonalize \(S_1\) orthogonally, and partition its eigenvalues in sorted order into consecutive clusters, breaking at every gap strictly greater than \(\sqrt\epsilon\). Each cluster has width at most \((k-1)\sqrt\epsilon\). For each other matrix and entries in distinct clusters, the commutator equation bounds their absolute value by \(\epsilon/|\lambda_a-\lambda_b|\le\sqrt\epsilon\). Hence removing cross-cluster blocks changes each matrix by at most \(C_k\sqrt\epsilon\). Replace \(S_1\) within each block by a scalar nearest that cluster.

For the remaining compressed matrices within a cluster P, their commutator differs from the compression of the original commutator by
\[
-P S_i(I-P)S_jP+P S_j(I-P)S_iP,
\]
each norm O(ε) because both cross-block factors are O(√ε). Thus the remaining within-block commutators still have norm O(ε), not just O(√ε). Induct on d within each block, with the original dimension bound k and enlarged fixed constants. Their exact commuting approximations commute with the new block-scalar first operator; assemble globally. This proves (1) with the same square-root exponent, avoiding a degrading nested exponent.

## 2. General leakage-to-clustering lemma on original labels

Let a finite weighted stock of sites x in \(\mathbb R^d\) have positive weights summing to one, and use its empirical real \(L^2\). Let \(D_i\) denote multiplication by the i-th physical coordinate (a diagonal self-adjoint operator). Take any subspace U of dimension at most the fixed k containing the constant function 1, and let P be its orthogonal projection. Define
\[
\mathcal L(U)=\sum_i\|(I-P)D_iP\|_{\rm HS}^2 .\tag{2}
\]
This uses the Hilbert–Schmidt norm with the actual empirical inner product. It is a measure of the loss of invariance of a common subspace under the commuting coordinate multiplication operators, not a norm on an arbitrary fitted basis.

On U define the symmetric compressions \(T_i=P D_i|_U\) and leakage maps \(L_i=(I-P)D_i|_U\). Since the full D_i commute, their compressed commutators satisfy the exact identity
\[
[T_i,T_j]=L_j^*L_i-L_i^*L_j .
\tag{3}
\]
All operator norms of (3) are at most \(2\mathcal L(U)\). Apply (1) to these k-dimensional symmetric matrices. The commuting approximations \(\widetilde T_i\) admit one orthonormal joint eigenbasis \(f_1,\ldots,f_{\dim U}\), with joint eigenvalues \(c_a=(c_{1a},\ldots,c_{da})\in\mathbb R^d\). Because the within-U and outside-U components are orthogonal,
\[
\sum_{i,a}\|(D_i-c_{ia})f_a\|_2^2
=\mathcal L(U)+\sum_i\|T_i-\widetilde T_i\|_{\rm HS}^2
\le C_{k,d}\mathcal L(U).
\tag{4}
\]
At every positive-weight label x, 1 is a linear combination of the f_a with coefficient squared sum one. Cauchy--Schwarz implies \(\sum_a |f_a(x)|^2\ge1\). Consequently
\[
\min_a\|x-c_a\|^2\le\sum_a |f_a(x)|^2\|x-c_a\|^2 .
\]
Integrating and using (4) proves the genuinely quantitative clustering theorem
\[
\boxed{\quad\exists\,\text{at most }k\text{ centers }c_a:\quad \mathbb E\min_a\|x-c_a\|^2\le C_{k,d}\mathcal L(U).\quad}\tag{5}
\]
The assertion is independent of how U is specified. In particular no nondegenerate covariance or choice of linear features is needed for (5) itself.

For unweighted actual sphere labels, this yields an all-direction sufficient condition for linear separated strong nets: if some fixed-dimensional U containing constants has \(\mathcal L(U)=O(\gamma)\) for **physical** coordinate operators, use (5) to partition labels to their nearest centers. If a center is not on the actual sphere, choose a closest actual label in its assigned part; within-part mean squared distance increases by at most a factor four. Use the monograph's mean squared-chord paired-projection bound on each of the at most k parts, sharing the absolute threshold evenly. For part mass p its conditional squared mean is \(O(\gamma/p)\); its cost is \(O(pR\ln(2+C/p))\). The bounded number of parts pays O(R). This invokes only the actual original labels and margins.

The HS quantity is stronger than weighted clustering variance in some cases. For U equal to the span of indicators of a k-part partition, an orthonormal basis uses one conditional-normalized indicator per nonempty part. Its leakage-squared sum equals the sum of the *conditional* within-part variances, not the global weighted mean. This distinction matters for very small parts; we claim sufficiency (5), not a converse with the same weights.

## 3. Application to normalized moving-system approximate characters

For the true full-first-jet W graph projection, take normalized actual tangent keys \(y=y_*+s v\), local bounded v and bounded normalized raw multiplication coefficients (as in the previous exact approximate-character reduction). The quadratic residuals are
\[
v_i v_j=a_{ij}+\sum_\ell b_{ij,\ell}v_\ell+e_{ij}(v),
\quad |e_{ij}(v)|\le C\epsilon_v,
\quad\epsilon_v=\delta_v/s^2 .\tag{6}
\]
On the bounded low-residual domain suppose \(\epsilon_v\le C\), so \(\mathbb E\epsilon_v^2\le C\mathbb E\epsilon_v\). Higher-residual groups relative s² have already been treated by physical squared-distance clustering in the fulljet normalization. Let \(\bar\epsilon=\mathbb E\epsilon_v\).

For U the affine feature subspace spanned by \((1,v_1,v_2,v_3)\), if its empirical Gram matrix has least eigenvalue at least a fixed c>0, the coordinate multiplication errors (6) show that the leakage of each product on the literal affine basis is bounded by \(C\mathbb E\epsilon_v^2\) in squared norm. Orthogonalizing the basis costs at most O_c(1) in coefficient norm. Thus
\[
\mathcal L(U)\le C_c\bar\epsilon.
\]
Now (5) in normalized physical tangent keys gives a partition into at most four parts with mean squared normalized tangent distance to anchors \(O(\bar\epsilon)\). Returning to actual sphere coordinates, choose representative actual labels as above. The physical sphere chart on the small primary patch is uniformly Lipschitz in actual tangent coordinates, and these are s times normalized keys. Therefore mean physical squared chord distance to the representatives is \(O(s^2\bar\epsilon)=O(\mathbb E\delta)\). For bare mean residual \(\mathbb E\delta\le C_0\gamma\), the previous part's all-direction strong-net argument is linear, without any relation between R and γ.

This also works for the following covariance-truncation condition, which allows an almost singular full Gram. Translate the bounded normalized v to empirical mean zero and rotate its tangent coordinates to covariance eigenvectors. The table coefficients of (6) remain bounded, and quadratic residual bounds remain O(ε_v). Retain all directions of variance at least a fixed c>0, and suppose the sum of variances of the discarded directions is at most \(C\bar\epsilon\). Let \(U_H\) span 1 and just the retained affine directions. Its natural orthonormal basis has bounded coefficient norm. In (6), leakage of the multiplication of one retained basis function by **any** v_i comes only from its literal e_{ij} error and the omitted affine terms. The former has squared L² norm O(\bar\epsilon\), and the latter has squared norm at most a constant times the sum of omitted variances, also O(\bar\epsilon\). Orthogonal projection onto \(U_H\) improves the error. The same leakage bound and (5) now give an O(R) net with fewer joint cluster centers. This includes exact singular Gram matrices when the discarded variance is zero. It does not cover arbitrary ill-conditioned spectra with intermediate scales.

Quantitatively, using the full affine space for a positive but small least Gram eigenvalue η gives \(\mathcal L(U)\le C\bar\epsilon/\eta\). Thus the same argument with the paired logarithmic mean estimate gives \(O(R\ln(2+1/\eta))\) under a fixed bare mean budget on that normalized group. It is not uniform for η tending to zero. In particular, whitening an ill-conditioned affine basis amplifies precisely the leakage quantity that matters in (2).

## 4. Why finite spectral clustering alone cannot solve the true quartic singularity

Use the genuine actual quartic moving spaces
\[
W_s=\mathrm{span}(V_0,D_1,D_2+sJ_1,D_3+sJ_{12})
\]
and actual sphere points \(x_s(t,t^2,t^3)\), with \(t\) uniformly spaced in \([0,T]\), \(s\le T\to0\), and bounded normalized chart. As in the previously verified fulljet quartic construction, their actual residuals are at most \(C(s^2 T^4+s^3T^3)\le C' s^2T^4\) by the matched evaluation expansion. Their first physical tangent coordinate is \(s h(t)t\). For small fixed T it has derivative at least s/2, so N equally spaced positive t values project to actual coordinates separated by at least \(sT/(2N)\).

For any k centers in the physical ambient space, take projected coordinate intervals about those center projections of radius \(r=sT/(16k)\). Each such interval hits at most \(2r/(sT/(2N))+1\le N/(4k)+1\) labels. If \(N\ge4k\), their union contains at most N/2 labels. Every remaining label has physical distance at least r from every center, proving
\[
\inf_{|C|\le k}\mathbb E\operatorname{dist}(x,C)^2\ge c\,s^2T^2/k^2.\tag{7}
\]
This lower is much larger than the mean actual residual at the quartic scale \(s^2T^4\) for fixed k and T→0. By (5), **every** subspace U containing constants of dimension at most k has physical leakage \(\mathcal L(U)\ge c_k s^2T^2\). The lower is not specific to the affine basis, hence cannot be circumvented merely by changing coordinates or preconditioning the same bounded number of spectral features. It is a methodology obstruction for finite squared-distance clustering; the quartic stock may have a small strong net via curve order, and no superlinear net lower follows.

## 5. Independent exact controls

Run `node replay.js`. Seven true moving rank-four sphere banks include a regular four-anchor stock and a genuine quartic long-range stock at four precision scales. Each of 84 actual sites has its exact full Gram residual tested. For the quartic family all 44 adjacent projected spacings have the asserted exact lower bound, and leakage of the actual four-dimensional affine feature space is evaluated by an exact fraction-free Gram/adjugate calculation, keeping all actual sphere coordinates. The leakage divided by s²T² remains near 0.0564 for these controls as the mean residual shrinks like s²T⁴. Regular stocks instead give leakage bounded by the fixed residual-scale estimate, and their physical squared distances to true representatives are likewise bounded.

The exact empirical leakage computation uses a common coordinate denominator K, integer feature rows U and diagonal-coordinate product rows F_i. If A=U^TU, dA=det A, and B_i=U^TF_i, let C_i=adj(A)B_i and J_i=dA F_i-U C_i. Then the HS leakage is
\[
\sum_i\frac{\mathrm{tr}(\operatorname{adj}(A)J_i^\top J_i)}{K^2 dA^3}.
\]
The replay verifies U^TJ_i=0, G-self-adjointness of the compressed matrices, and the exact commutator identity (3) by multiplying integer numerators to their common denominator. There are 68 leakage identities and 45 commutator identities, plus three independent partition controls comparing global weighted variance with the sum of conditional variances. The abstract spectral block proof (1) and the all-U lower bound (7) are analytic, and do not rely on finite enumeration of spectral bases.

## Scope

This is a new spectral sufficient condition and honest obstruction, not a full C2 closure. The general moving normalized rank-two cubic/quartic and rank-one horn may force genuine intermediate small covariance scales, where fixed-dimensional spectral clustering is inherently too coarse. Further progress must exploit nonconstant curve or algebraic-fibre structure, rather than only finite joint eigenvalue centers.
