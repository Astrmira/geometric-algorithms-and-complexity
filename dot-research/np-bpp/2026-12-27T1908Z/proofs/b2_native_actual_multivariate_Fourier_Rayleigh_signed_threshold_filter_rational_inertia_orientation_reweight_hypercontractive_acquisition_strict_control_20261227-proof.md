# Actual multivariate Fourier/Rayleigh signed threshold filters
2026-12-27 | B4 | Pure mathematics | Conditional actual acquisition, with strict control

This is an extension of the actual signed defect moment threshold theorem and hypercontractive true-tail bridge. C7's prior true-law Christoffel/Krylov/Walsh spectral Ritz and conditional-backfill theorem is the spectral variational mother (B2-source-actual-true-law-Christoffel-Krylov-spectral-Ritz-Walsh-Cayley-Folner-entropy-uncertainty-conditional-backfill-Chebyshev-20261227-proof.md). The new points here are the actual signed integer threshold, exact rational inertia acquisition on the Fourier subspace of all low-degree activation polynomials (not only univariate count functions), its hypercontractive fair sampling consequence independent of expectation margin, and a strict balanced-source control where degree-one multivariate filter succeeds while all degree-at-most-two univariate defect moment certificates fail. An orientation-estimator filter extension uses actual ancestry decision tree conjunctions. No generic favorable low-energy subspace is proved.

## 1. Actual Fourier matrix of the defect

Fix any verified partition of source truth variables into actual components, and the fair independent component activation law as in the component-union theorem. Write a Rademacher bit x_i for each component, x_i=+1 meaning do not flip it, -1 meaning flip it. Let D(x) be the ACTUAL unit-weight count of false physical rows in the resulting proper arity-at-most-three source. Fixed private rows are held at their verified backfill constants.

As already proved, each physical row's false indicator is either zero (incompatible requests of one component) or a product
\[
 I_r(x)=2^{-|S_r|}\prod_{i\in S_r}(1+\epsilon_{r,i}x_i)
\]
on its distinct required components, where epsilon is the required Rademacher sign for that component. Thus |S_r|<=3, and
\[
 D(x)=\sum_{U:|U|\le3}\widehat D_U\chi_U(x),
 \qquad \chi_U(x)=\prod_{i\in U}x_i .
\]
All coefficients are computed exactly by expanding the actual row conjunctions and summing their physical contributions. Their denominator divides eight in the unweighted arity-three case. This is the true Fourier representation under the uniform activation cube, not a relaxation or a moment of an unknown target.

Fix a degree bound d and an integer threshold r (0<=r<m). Let \(\mathcal S_d=\{S:|S|\le d\}\), and define the rational symmetric matrix
\[
 M_{S,T}=\mathbb E[(r+1-D(x))\chi_S(x)\chi_T(x)]
       =(r+1){\bf1}_{S=T}-\widehat D_{S\triangle T},
 \qquad S,T\in\mathcal S_d.
\]
(The Fourier coefficient is zero when its set size exceeds three.) For a real low-degree polynomial \(q(x)=\sum_{S\in\mathcal S_d}a_S\chi_S(x)\),
\[
 a^\top M a=\mathbb E[(r+1-D)q^2],\qquad
 \mathbb E q^2=\sum_S a_S^2.
\]
Thus M has a positive direction iff there exists a degree-at-most-d nonzero q with actual true-law Rayleigh quotient \(\mathbb E[Dq^2]/\mathbb E[q^2]<r+1\). This is a spectral compression of the real multiplication operator, a genuine low-degree density/filter certificate.

The use of r+1 (not necessarily r+1/2) is exact and slightly stronger: on every forbidden INTEGER D>=r+1 the polynomial \((r+1-D)q^2\) is <=0, with zero permitted at the boundary. Strict positivity of its expectation is the required certificate. It cannot produce a false threshold acceptance.

## 2. Exact rational inertia acquisition and threshold backfill

There are at most \(\sum_{j=0}^d\binom Nj=N^{O(d)}\) basis monomials (N here upper bounds the actual component count/input size). The full matrix is acquired in N^{O(d)} arithmetic time from the actual Fourier coefficients; each row's nonzeros are indexed by actual sparse Fourier support. Even a dense rational inertia algorithm is sufficient for the claimed quasipolynomial complexity. There is no reliance on an unverified approximate eigenvalue near zero.

For completeness, an exact positive-direction test for a rational symmetric M uses congruence elimination. If a diagonal pivot a is positive, its basis direction is positive in the current coordinates. If a nonzero pivot a is negative, block-write M as \(\begin{pmatrix}a&b^\top\\b&C\end{pmatrix}\). Completing the square splits off a negative scalar and leaves the rational symmetric Schur complement \(C-bb^\top/a\). Recurse; any positive direction u in that complement lifts by choosing the eliminated coordinate \(-b^\top u/a\). If all remaining diagonals are zero and some off-diagonal entry b!=0 exists, the vector supported on its two positions with relative sign sign(b) has quadratic value 2|b|>0. If the remainder is zero, no positive direction remains. With exact rational arithmetic (or fraction-free LDL), Schur entries are ratios of minors of the original pivot submatrix, so their bit lengths are polynomial in matrix dimension and integer-scaled input bits by standard determinant bounds; backsubstitution likewise has polynomial bit length. The congruence signs are exact. A positive vector thus obtained gives explicit rational coefficients a for q and a verified strict inequality, or else M is negative semidefinite and this PARTICULAR filter family has no certificate.

If q is acquired, let
\[
 F(x)=(r+1-D(x))q(x)^2 .
\]
It has positive expectation and is nonpositive on every forbidden integer defect. Its actual multilinear expansion has degree at most 2d+3. One may compute it by multiplying its rational Fourier coefficients, reducing repeated Rademacher variables using x_i^2=1. This takes N^{O(d)} time (at most three times the source arity in each defect term plus pairs of q terms). Conditional expectation of a Walsh monomial under a prefix of fair-bit choices is zero if any variable of its support is unassigned, otherwise its known sign; hence conditional expectations of F are exact rational sums. Sequentially choose the better conditional branch, yielding an actual activation word with F(x)>0. The polynomial sign property yields D<=r, verified on all physical rows. Thus d=O(log N) gives a deterministic strict quasipolynomial acquisition of a threshold word whenever this actual Ritz matrix is positive in some direction. A negative-semidefinite matrix means only no filter from this specified subspace, not that the source is NO.

This has a true correlated-density interpretation: the nonnegative density q(x)^2 on the actual uniform cube defines a genuine reweighted law, not a pseudo-moment. Its Rayleigh defect mean is below r+1, so it has positive threshold-valid mass. One may sample this law by exact conditional q^2 masses if desired (C7's Ritz mother), but the signed polynomial CE above gives a deterministic threshold backfill directly.

## 3. Hypercontractive mass: a positive direction guarantees true sampling success

By the previously proved fair product low-degree lemma, any degree-k real polynomial f with strictly positive expectation has true positive probability >=2^{-3k-2}. Apply this to \(F=(r+1-D)q^2\), of degree at most 2d+3. Its positive event is contained in the verified threshold event. Hence
\[
 \Pr_{\rm fair\ activation}(D\le r)\ge 2^{-3(2d+3)-2}=2^{-6d-11}.
\]
Thus if for a family of actual verified mechanically acquired component laws some positive filter of degree d<=C log N is GUARANTEED to exist on promised YES sources, independently fair activation sampling already returns a valid threshold word with inverse-polynomial mass (and constant success after polynomial repetitions). The proof does not require knowing the direction q or its normalized positive expectation margin for this sampling route. Every returned word is checked, so on an incompatibly promised NO threshold, there is no false acceptance. No such uniform filter-existence theorem is established.

This multivariate family is genuinely larger/different than signed univariate polynomials of the defect. A signed univariate polynomial can use cancellation in the COUNT distribution even if no useful squared low-degree multivariate filter exists; conversely a multivariate q can exploit the actual truth-coordinate/Fourier constraints, as shown in the strict example below. Neither family uniformly dominates the other at equal parameter count, and the exact threshold signs must be honored.

## 4. Strict actual balanced source control versus all lower univariate moments

Use the fixed analytic six-variable proper connected balanced exact-five control of the earlier union-activation theorem (not a new sampled or retuned instance):
\[
\begin{array}{lll}
(a\vee b\vee c),&
(\neg a\vee\neg b\vee\neg c),&
(\neg d\vee b\vee c),\\
(d\vee\neg b\vee c),&
(a\vee b\vee\neg c),&
(\neg d\vee\neg e\vee f),\\
(\neg a\vee e\vee f),&
(d\vee\neg e\vee f),&
(d\vee e\vee\neg f),\\
(a\vee e\vee\neg f).&&
\end{array}
\]
Every variable has two negative and three positive occurrences. At the all-zero word h=1,c_1=7,c_2=1,c_3=1. Use singleton components under fair activation and set x_i=+1 for bit zero, -1 for bit one. We target r=0. Its previously independently exhaustive 64-word defect histogram is \(D=0,1,2,3:[12,29,18,5]\). In particular
\[
 \mu_1=\mathbb E D=5/4,\qquad \mu_2=\mathbb E D^2=73/32.
\]
The bad-count probability law supported on \(\{1,4,5\}\) with respective exact weights
\[
 353/384,\quad 7/96,\quad 1/128
\]
has sum one, and has exactly these same first two moments:
\[
 1+3(7/96)+4(1/128)=5/4,\qquad
 1+15(7/96)+24(1/128)=73/32.
\]
(All these bad counts are within the genuine integer objective range 0..10; they need not be realized by the actual law for the universal sign constraints.) Therefore no signed univariate polynomial of degree at most two that is nonpositive on EVERY bad integer count can have positive expectation on this actual fair law. This is the exact moment-curve convex hull obstruction, not just failure of a chosen polynomial.

Now derive an explicit degree-one multivariate Fourier filter WITHOUT searching coefficients. Each false clause indicator has Fourier constant 1/8. Each variable has three positive/two negative occurrences, so its linear defect Fourier coefficient is \(+1/8\) in the indicated x convention. For a physical ternary row with k true literals at all-zero (i.e. k negative signs), the sum of the three pair Fourier coefficients is
\[
 \frac{(3-2k)^2-3}{16},
\]
equal to 3/8 when k=0 or3, and -1/8 when k=1 or2. Summing over actual rows gives
\[
 \widehat D_\varnothing=5/4,\qquad
 \widehat D_{\{i\}}=1/8,\qquad
 \sum_{i<j}\widehat D_{\{i,j\}}=(3(1+1)-(7+1))/8=-1/4.
\]

Take the simple actual linear filter
\[
 q(x)=3-\sum_{i=1}^6 x_i.
\]
Its squared norm is \(9+6=15\). Expanding,
\[
 \mathbb E[Dq^2]
 =15(5/4)-6\sum_i\widehat D_i
          +2\sum_{i<j}\widehat D_{ij}
 =75/4-36/8-1/2
 =55/4 .
\]
Hence its Rayleigh quotient is exactly \( (55/4)/15=11/12<1\), and
\[
 \mathbb E[(1-D)q^2]=15-55/4=5/4>0.
\]
The signed filter polynomial has total activation degree at most five, gives threshold r=0, and is positive only on actual satisfying words. This strictly succeeds on the SAME fixed fair source distribution where all univariate degree-at-most-two defect certificates fail (those may have total activation degree as high as six). This is a genuine richer certificate family, not comparison to a newly picked/tuned source or a weaker ad hoc univariate witness. The chosen q is an explicit symmetric linear Fourier combination determined by the actual balanced linear coefficients, not an optimized experimental eigenvector. It has a positive exact Rayleigh margin, so the certificate is independent of numerical spectral precision. The known exact source assignments and actual moment histogram were already checked in the fixed control; no new sampling is required here.

## 5. Optional actual orientation filter on a verified pessimistic expectation

The same spectral acquisition can strengthen a specific ancestry-based orientation estimator, without assuming the true graph connectivity is a global low-degree polynomial.

Fix a verified signed threshold polynomial P for actual activation defect counts (or the signed actual gain polynomial/mean objective of the direct component-union theorem). The ancestry decision-tree interval construction yields a concrete signed rational function F(t) on the independent fair orientation bits with
\[
 F(t)\le\mathbb E_{\rm activation}[P(D/m)\mid t]
\]
for every orientation, or the corresponding lower bound on actual expected union gain. It is a signed sum of products of bit literals (actual disjoint leaf indicators), and has a known degree bound k_0, the largest number of distinct demanded bits in a used leaf. Its mean may be NEGATIVE; previous mean conditional expectation then need not help.

Choose a degree bound d_o on multivariate orientation filters q_o. Form the exact rational matrix
\[
 A_{S,T}=\mathbb E_t[F(t)\chi_S(t)\chi_T(t)],\qquad |S|,|T|\le d_o.
\]
These coefficients do not require full expansion of every leaf polynomial. For an actual conjunction leaf demanding explicit Rademacher values b_i on a set J, the expectation of its indicator times \(\chi_U\) is zero if U is not a subset of J; otherwise it is \(2^{-|J|}\prod_{i\in U}b_i\). Sum these exact values with the stored leaf coefficients, using U=S triangle T. Thus the matrix is acquired in the product of leaf-list size and \(N^{O(d_o)}\) time.

A positive inertia direction yields \(q_o\) with \(\mathbb E_t[F q_o^2]>0\). This is a genuine lower spectral certificate: q_o^2>=0, so no reversal of the pointwise lower-bound inequality occurs. Using the same exact signed conditional expectation on the polynomial F q_o^2 gives an actual orientation with F>0 (positive product cannot have q_o=0). Its true conditional activation expectation of P is then positive, and the fixed-partition threshold CE produces an actual accepted word; in a mean-gain application it gives a verified improvement. The orientation conditional expectations remain exact: multiply the sparse Fourier expansion of q_o² into each actual leaf indicator and use the just-described conjunction/monomial expectation, conditional on the already fixed orientation bits. No need to expand all possible high-outdegree graph states.

The hypercontractive bridge now bounds the fair orientation success event by \(2^{-3(k_0+2d_o)-2}\), since F q_o² has degree <=k_0+2d_o and positive mean implies actual F positive on that event. Conditional on any such orientation, the verified activation polynomial has its own low-degree true-tail bound. Thus this is a two-stage **correlated density selection** route even if the unweighted orientation-estimator mean is unfavorable. Polynomial/quasipolynomial complexity depends on the actual leaf-list size and degrees, and no generic favorable q_o existence is implied. Choosing both threshold polynomial and orientation filter jointly is not solved by this single fixed-matrix test.

## 6. Scope and relation to true-law Ritz

The C7 Christoffel/Krylov theorem and arbitrary Walsh Ritz packets supply general true-law spectral machinery; here the exact actual clause Fourier support, integer sign threshold, rational positive-inertia witness, hypercontractive true-mass implication and strict multivariate-vs-univariate control give a direct fit to the current fixed-gap physical acquisition. The optional orientation Ritz step applies that machinery to the already verified ancestry lower estimator, not an unwarranted pseudo-moment projection.

The exact source gap remains favorable-law/low-filter existence on arbitrary promised YES inputs. The bounded-difference concentration boundary remains relevant: a strongly concentrated fair product law with large mean gap cannot have a logarithmic-degree positive signed filter of this form, by its low-degree hypercontractive true-tail lower bound. No general low-energy spectral certificate, no generic near approximation, no new empirical stocks, and no NP inclusion are asserted.
