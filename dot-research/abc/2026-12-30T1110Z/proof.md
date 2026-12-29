# Odd/even higher-dimensional extensions of cumulative Euclidean-ball counts
_Extension of the C5 three-dimensional cumulative theorem, not a new solution of H(16,3). Exact statements for explicitly neighborly augmented lifts, with 26 real integer controls in dimensions 2--7._

## Setup

Let P be n points of R^d (d>=2), affine GP and no d+2 cospherical; assume n>=d+2. For d+1 or fewer affinely independent points all subsets are realized by a small perturbation of their common sphere and the trivial counts apply. Let U=(1,p), V=(1,p,||p||²), W=V+w, w=(0,...,0,1), of ranks d+1,d+2,d+2 respectively. All configurations are uniform under the stated GP assumptions. A strict negative set on U is a true affine halfspace trace, and a strict negative set on V or W is a signed sphere-lift trace. As before let b_k count actual size-k Euclidean ball traces, a different count from signed caps. Let s_k(V), s_k(W), a_k(U) count these respective signed strict sets. Independently of dimension,
\[
 s_j(V)=b_j+b_{n-j}-a_j(U),\quad
 s_j(W)=b_j+b_{n-j+1},\quad
 b_k=\sum_{j=0}^k s_j(W)-\sum_{j=0}^{k-1}s_j(V)-\sum_{j=0}^{k-1}a_j(U).
 \tag{1}
\]
The earlier monic-ball proof via the sign of the squared-norm coefficient at w proves (1) unchanged. Empty and full traces are included in the signed summations, and b_0=1.

A subset of labels is extremal if a functional vanishes precisely on it and is strictly positive on all other labels. Notice that {w} union T is extremal in W exactly when T is extremal in U, since vanishing at w makes the functional affine in the physical coordinates. In particular a neighborliness assumption for W gives one less degree of neighborliness for U and the same degree for V (restrict certificates).

For any uniform rank r configuration X, m_X=floor((r-1)/2), if all subsets of at most m_X-1 are extremal, our prior first-row theorem gives the only possible small g* row m_X as the sum of classical g of simple dependency-section polytopes of missing m_X-label subsets. Use the full row, with h outside the standard dimension range set to zero and g_i=h_i−h_{i-1}. The cumulative signed chamber (codimension-zero face) gap from the cyclic rank-r stock is the coefficient of y^j in
\[
 y^{m_X}\big(1 \text{ if }r=2m_X+1,\ \ 1+y\text{ if }r=2m_X+2\big)
           \cdot\sum_i G_{m_X,i}y^i.
 \tag{2}
\]
This is the x^0 coefficient of the exact signed difference polynomial divided by 1-y; there is no restriction on the range of j in (2). If X is fully neighborly, its entire signed matrix equals that of the cyclic stock. When n=d+2 the original V is a basis, all its sign patterns are possible, so its missing row and g contributions are simply zero; W is still covered by the same formula.

## 1. A real moment-curve baseline in every dimension

Let p(t)=(t,t²,...,t^d) with distinct positive parameters. The function f(t)=||p(t)||²=sum_{j=1}^d t^{2j} has positive derivatives of orders d and d+1 at t>0, because the highest term alone has positive derivative there. A lifted determinant is an ordinary Vandermonde determinant times an order-(d+1) divided difference of f, strictly positive on increasing parameters. A determinant including the pole is the ordinary Vandermonde of degrees 0 through d. Thus both lifts have GP.

For d=2m−1 odd, every set of m old parameters is extremal in W: take the polynomial f minus its degree<=2m−1 Hermite interpolant matching values and derivatives at those m positive parameters. The Hermite remainder is a positive multiple of product (t−a_i)² for other t. The functional is positive at w because the squared-norm coefficient is one. For w plus m−1 old labels take just product(t−a_i)² of degree<=2m−2. Subsets of smaller size similarly have supporting functionals (or take any containing m-set and perturb to make the unwanted zero coordinates strictly positive). Thus U (rank 2m) is (m−1)-neighborly and V,W (rank 2m+1) fully m-neighborly. In even d=2m, the original U is m-neighborly by the same squared-product functional of degree<=d; f minus the Hermite interpolant of degree<=2m−1 also gives the old-pair-generalized support at w. V,W (rank 2m+2) are fully m-neighborly.

The actual baseline ball count b_k^star is
\[
 b_k^\star(d=2m-1)=
 \sum_{a=1}^m \binom{k-1}{a-1}\binom{n-k+1}{a},
 \tag{3a}
\]
\[
 b_k^\star(d=2m)=
 \sum_{a=1}^m \binom{k-1}{a-1}\binom{n-k+1}{a}
       +\binom{k-1}m\binom{n-k}m.
 \tag{3b}
\]
For k=0 set b_0^star=1.

Here is a direct proof of exact real ball sign words. A monic sphere equation on this curve is g(t)=f(t)-q(t) for an arbitrary polynomial q of degree<=d. In odd dimension, its strict negative word cannot have m+1 separate negative runs: otherwise there is an alternating subsequence of length 2m+1 beginning and ending negative. Every term of the order-2m divided difference of g on those points is negative, contradicting positivity of the same divided difference of f. Conversely a word with a<=m negative runs can be realized by choosing two positive parameters bracketing each negative run, in the preceding/following gaps (allowing an extra parameter below the first t but positive, or above the last t). Add m−a extra pairs of distinct roots beyond the last tested parameter. Interpolate f at these 2m roots by q of degree<=2m−1. The interpolation error is the product of (t−root) times a strictly positive order-2m divided difference. It has exactly the target signs, and because at least one target point is inside if k>0, the monic quadratic in p represents a genuine positive-radius ball.

For even d=2m, an order-(2m+1) divided difference of g is likewise positive. More than m+1 negative runs would force at least 2m+2 sign changes, impossible by Rolle. With exactly m+1 negative runs the word must start negative: if it starts positive, take the alternating subsequence of length 2m+2 beginning positive, ending negative. Again every divided-difference summand would be negative. Conversely a word with <=m negative runs is realized by the paired roots just used, plus a single extra root below all tested parameters (positive), making 2m+1 roots in total. Put it below any prior first-run root to preserve signs at tested parameters. For m+1 runs starting negative, omit a root before the initial negative run, use one after it, then bracket each remaining run, again 2m+1 roots. The product signs are the target. Thus the extra allowed class is exactly m+1 runs starting at the first label.

For a negative runs among k negatives, the positive run lengths of negatives give C(k−1,a−1) compositions; the n−k positives fill internal gaps at least one and two exterior gaps nonnegative, giving C(n−k+1,a) possibilities. When the first label must be negative (a=m+1), the leading gap is zero and the count of positive gaps is C(n−k,m). This proves (3a),(3b) by actual Euclidean balls rather than an abstract sign family. Write B_K^star=sum_{k=1}^K b_k^star.

As a result the cyclic signed matrices of U,V,W in (1) correspond to this one physical baseline, simultaneously for all k. In three dimensions (3a) is the earlier b_k^star=(k−1)C(n−k+1,2)+n−k+1. In two dimensions (3b) gives the familiar k(n−k)+1 for convex position.

## 2. Odd physical dimension: sharp cumulative upper with a near-neighborly augmented lift

Set d=2m−1, m>=2. Suppose W is (m−1)-neighborly (all subsets of up to m−1 labels are extremal). Then V,W satisfy the first-row theorem with m_X=m (rank 2m+1); U satisfies it with m_X=m−1 (rank 2m). Let X_i be the full g-vector sum of missing m-subsets of V, A_i the sum for missing m-subsets of W consisting entirely of old labels, Z_i the sum for missing m-subsets of W containing w. Corresponding full h-sums are H^X,H^A,H^Z.

The U's missing (m−1)-subsets correspond one-to-one to W's missing m-subsets containing w, with **affinely isomorphic dependency polytopes**. Indeed, when T is an (m−1)-subset of old labels, a dependency of U with outside nonnegative and normalized to sum one has all T coordinates strictly negative (by U's (m−2)-neighborliness). It extends uniquely by lambda_w=−sum lambda_i||p_i||² to a dependency of W. Necessarily lambda_w<0, for otherwise there are only m−1 negative entries, impossible by W's (m−1)-neighborliness. Thus it is a point of the dependency section of T+w, with identical outside normalization. Forgetting lambda_w is inverse. This also shows no missing T maps incorrectly, and emptiness of one section iff the other empty. This step requires the neighborliness hypothesis, not an assumed variance sign for arbitrary two weighted groups.

By (2), the old signed cumulative chamber gap is X_{j-m}, the augmented is A_{j-m}+Z_{j-m}, and the physical affine-halfspace cumulative gap is Z_{j-m+1}+Z_{j-m}. Substitute into (1), comparing to the cyclic baseline evaluated in §1:
\[
 b_k-b_k^\star=X_{k-m-1}-A_{k-m}+Z_{k-m-1},
\]
\[
 \boxed{B_K-B_K^\star=H^X_{K-m-1}-H^A_{K-m}+H^Z_{K-m-1}.}       \tag{4}
\]
This holds for all K, not just the lower half. For any old missing m-set T, the section polytope in V is the lambda_w=0 facet of the section in W. When W has additional old missing m-sets, their h contributions are nonnegative. The all-degree link inequality from the earlier C5 result (surjectivity of the graded Artinian ring of the simplicial polar onto that of its vertex link, plus Dehn-Sommerville symmetry across one dimension) gives
\[
 H^A_{j+1}\ge H^X_j\quad\textrm{for all integer }j.
\]
Thus B_K−B_K^star<=H^Z_{K-m-1}. There are R missing (m−1)-subsets of U, with R<=C(n,m−1). Every Z-contributing polar polytope has dimension D=n−2m−1 and at most n+1−m vertices, so its h vector is the Hilbert function of a standard graded quotient on at most m+2 generators (its degree-one dimension is vertices−D). Hence
\[
 h_j\le\binom{\min(j,D-j)+m+1}{m+1},\quad 0\le j\le D.
\]
For other j take zero. With j=K−m−1 this proves the all-threshold theorem
\[
 \boxed{B_K\le B_K^\star+R\binom{\min(K,n-K+1)}{m+1}},
 \quad 1\le K\le n.                                   \tag{5}
\]
At K=n−m the correction equals R exactly by (4), since the first two terms vanish outside their degree ranges and each Z h-vector's top entry is one. If U is fully (m−1)-neighborly (R=0), this is the exact cumulative maximum B_K^star for every K, attained simultaneously by §1. The additional hypothesis W may be dropped in that case: any subset of <=m−1 old labels has a strict affine supporting functional on U, and one can add a small positive multiple of ||p||² minus an affine function agreeing with it on those labels (independent by GP). It then vanishes on the same labels and is positive at all other old labels and w. The subsets containing w are already extremal by original neighborliness.

For every fixed K>=m and within the stated W-neighborliness subclass, the leading term is sharp:
\[
 \max B_K=\frac{\binom K m}{m!}n^m+O_{d,K}(n^{m-1}).
\]
This follows from (3a) and (5), R=O(n^{m−1}). The moment curve attains the leading term. For K<m the exact trivial binomial maximum applies (moment curve realizes all those subsets). In d=3 the condition W 1-neighborly is automatic for every physical stock, so this is precisely the earlier unconditional cumulative C5 theorem. In higher odd dimensions it is a restricted subclass: affine GP alone is not enough, and no unrestricted higher-dimensional maximal bound is asserted.

## 3. Even physical dimension: reversed cumulative comparison for fully neighborly lifts

Set d=2m, m>=1 and suppose W is fully m-neighborly (rank 2m+2). Then V is also fully neighborly, so their complete signed matrices are exactly cyclic. Original U rank 2m+1 is (m−1)-neighborly; write G_i for its g* row m, sum over missing m-subsets of U, and let H_i=sum their classical h_i. By (2) the physical affine-halfspace cumulative defect at j is G_{j-m}. In (1) both signed terms cancel with the moment-curve signed baseline. Thus
\[
 b_k-b_k^\star=G_{k-m-1},\qquad
 \boxed{B_K-B_K^\star=H_{K-m-1}\ge0}\quad(1\le K\le n).   \tag{6}
\]
Exactly unlike the preceding odd-dimensional near-neighborly upper bound, the cumulative count here is at least the moment curve's under these hypotheses. The individual exact-k difference need not be nonnegative above the lower half, and is not claimed to be. If U is fully m-neighborly then W is fully neighborly by affine support perturbation as above, R=0 and every b_k equals the baseline for all such stocks. In general with R=number of missing m-subsets of U, the dependency polytopes have dimension n−2m−2 and at most n−m facets. Hence the same Hilbert bound and symmetry give
\[
 0\le B_K-B_K^\star\le R\binom{\min(K,n-K)}{m+1}.          \tag{7}
\]
For K<=m or K>n−m−1 the expression is zero. At K=m+1 and K=n−m−1 the difference is exactly R when these degrees exist. In d=2, W singleton extremality is automatic, recovering cumulative minimality of planar convex position; for d>=4 the neighborliness of W is a genuine restriction. No general even-dimensional bound is claimed outside it.

## 4. Controls and limitations

The exact proof depends on the previously proved g* first-row identity and all-degree h-link comparison. The independent controls use 26 concrete integer P in dimensions 2,3,4,5,6,7. Twelve are actual moment curves; fourteen are nonmoment stocks. In particular construct orthogonal simplex joins with group sizes a and b=d+2−a, where a=m−1 for odd d or a=m for even d. Group A is e_1,...,e_(a−1), minus their sum, group B is ten times the corresponding simplex on the orthogonal b−1 coordinates. Both centered sums vanish; there is exactly one full-support Radon dependence of U with negative support A, whose extension adds negative pole coefficient because positive energy is larger. For odd d this is min-negative m after including the pole, for even d m+1. Thus these nonneighborly physical stocks obey the required W hypothesis and realize a strict correction, a=1 case allowing the origin as the singleton group. The additional concrete seeded integer stocks d5 n8/9/10 and d7 n10/11 have old missing sets and nontrivial link terms, and d4 n7/8,d6 n9/10 have nonzero even correction. All coordinates are literal real integer inputs, tested by determinant signs rather than assumed based on labels.

The replay independently solves every (d+1)-contact monic sphere via integer Cramer's coefficients and verifies every power, then deduplicates actual strict balls via local choices. Separately enumerate all signed affine contact patterns of U,V,W and every strict subset, verify true ball vs complement/halfspace distinctions in (1) per subset. Enumerate circuits by complementary minors and exact dependence residuals; check the minimal negative sizes, construct actual missing-support polytope f/h/g vectors by submasks of the active-zero facets, and check (4)/(6) and inequalities in all degrees. For moment curves additionally test every possible binary word against the sign-run rule, not only counts. Completeness of local contact enumerations is the same GP polyhedral pointed-chamber argument already proved.

Results: 26 stocks, 207 exact cumulative formulas, 66 full-degree link-h inequalities, 12,816 literal subset membership comparisons (including physical/signed classification), 5,040 exact moment-run subset controls, 1,319 exact sphere systems, 3,889 strict outside power signs, 8,685 contact residuals, 3,696 determinant nonzero proofs, 26,467 side tests, 9,217 circuit residuals. Five odd stocks have old missing m-subsets, six even stocks have nonzero U missing m-subsets. All passed. Degenerate higher-dimensional inputs are not claimed beyond the previously proved d=3 perturbation result.

The baseline constructions on moment curves and related Voronoi region-count formulas are classical and have been studied (cf. SoCG2021 and the subsequent depth-relations work cited in the previous C5 notes); this note claims no priority for those, the g-matrix theory, or the g-theorem. The exact parity-dependent cumulative comparisons in the specified lifted-neighborliness classes and their h-difference proof are the present extension, not a claim of unrestricted GUBC, unrestricted maximal ball complexity or a new finite transversal number. The general odd-dimensional result's fixed-K leading sharpness is only within the declared class.
