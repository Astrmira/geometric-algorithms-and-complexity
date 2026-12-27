# Actual affine defect spectrum with small doubling: exact chart optimization, not merely signed moment certificates
2026-12-27 | B4 | Pure mathematics | Additive combinatorics supplement

This strengthens the preceding actual W-only affine parity / sparse Walsh sumset threshold theorem. If the actual defect frequency set has measured small doubling, its ENTIRE span has bounded dimension relative to input size. Then direct optimization on that frequency span is exact, without a separate moment polynomial sign or favorable probability hypothesis. The affine chart must itself be verified feasible; no generic small doubling or compatibility with a true target is asserted.

## 1. From actual Walsh support to an exact lower-dimensional chart

Let t range over the free parameters of an actual verified affine GF2 chart, e.g. the hard parity subsystem of the source-only W restriction. Its actual physical defect (or actual flexible NAE upper-bound count) has exactly computed Walsh form
\[
 D(t)=\sum_{u\in A}\widehat D_u (-1)^{u\cdot t},
\]
where A is the finite actual frequency support with 0 adjoined, after combining all row multiplicities and cancelling zero coefficients. As in the preceding proof, each arity-three source OR indicator contributes at most eight frequencies and each flexible NAE indicator at most four, computed from actual affine literal expressions. Thus |A| is polynomial in the physical source size. All coefficients are known exact rational values.

Let W=span_{F2} A, dimension r. Choose an actual basis u_1,...,u_r by Gaussian elimination. The objective depends ONLY on the r evaluation bits \(y_i=u_i\cdot t\). The linear map t->y is surjective because the basis normals are linearly independent, and every y has an actual preimage obtained by Gaussian elimination. Express every u in A in the basis and enumerate all \(2^r=|W|\) y. Evaluate D exactly, choose its minimum, and backfill one actual t. This gives the exact minimum defect on the verified affine chart, not just a positive expectation certificate. If D is flexible NAE defect, its minimum gives an actual source OR-defect upper bound, not necessarily exact optimization of the unrestricted source. If D is actual OR defect on the chart, the chart optimum is exact. No proof that a true source target lies in an arbitrary W restriction.

We can therefore use a structural bound on the span size of the actual measured A. In F2, since 0 is adjoined, affine span and linear span coincide.

## 2. Primary stronger quantitative theorem and algorithmic implication

The classical finite-field Freiman--Ruzsa theorem has a particularly strong F2 span bound. Theorem 1.3 in Ben Green and Terence Tao, *Freiman's theorem in finite fields via extremal set theory*, arXiv:math/0703668 (primary PDF https://arxiv.org/pdf/math/0703668), gives
\[
 |A+A|\le K|A|
 \quad\Longrightarrow\quad
 |\operatorname{affspan}(A)|\le
 2^{2K+O(\sqrt K\log K)}|A|.
\]
Their definition F(K) is the least factor bounding the cardinality of an affine subspace containing any set of doubling <=K; the displayed theorem is the corresponding upper bound. The fixed small-K regime can be absorbed in a constant. The sharper exact F(K) was subsequently determined by Chaim Even-Zohar, *On Sums of Generating Sets in (Z_2)^n*, arXiv:1108.4902, Theorem 2 (primary PDF https://arxiv.org/pdf/1108.4902). The asymptotic Green--Tao upper bound already suffices for the following implications and no precise asymptotic error constant is needed.

Consequently the actual measured doubling factor K=|A+A|/|A| implies \(r\le\log_2|A|+O(K)\) (for K>=2, the error is O(K)). In the measured regime K=O(log N), with |A| polynomial in input size N, direct span enumeration of Section 1 is polynomial; in the regime K=O(log^2 N), it is quasipolynomial. In particular measured constant doubling gives an exact polynomial chart solver. One can compute r directly and choose whether its actual enumeration is suitable; the additive theorem is the structural criterion, not a need to implement a sophisticated Freiman decomposition.

This does not claim the actual W spectrum always has logarithmic doubling. It is an exact conditional polynomial/QP solver on a verified affine source chart, even if ordinary Walsh character support in the original free parameter coordinates is very dense. It removes the need for the earlier extra signed moment positivity assumption under this stronger doubling condition.

For completeness the rest of this note provides a much weaker but fully elementary self-contained proof of the constant-K span bound, avoiding reliance on the external sharp theorem for that special case.

## 3. Elementary small sumsets from minimal growth

Let A be a finite nonempty subset of an F2 vector space, with 0 in A and |A+A|<=K|A|. We first recall/prove the elementary minimal-growth consequence
\[
 |jA|\le K^j|A|\quad(j\ge1).
\]
Choose a nonempty X subset of A minimizing \(K'=|X+A|/|X|\), so K'<=K. For every Y subset of X, |Y+A|>=K'|Y| (empty included). For any finite auxiliary set C={c_1,...,c_t}, partition X+C into disjoint new contributions X_i+c_i where X_i consists of x in X whose x+c_i is absent from the previous translates. For each i the new contribution of X+A+c_i to X+A+C is contained in
\[
 \bigl((X+A)\setminus((X\setminus X_i)+A)\bigr)+c_i.
\]
If x not in X_i, its translate x+c_i already belongs to an earlier X+c_j, hence every x+a+c_i was in an earlier X+A+c_j. Thus the new size is <=|X+A|-|(X\setminus X_i)+A|<=K'|X_i|. Summing over i gives |X+A+C|<=K'|X+C|. Induction with C=(j-1)A gives |X+jA|<=K'^j|X|. Since a single translate of jA lies in X+jA, the displayed bound follows. This is the needed Plunnecke-type consequence with a short direct proof; no algorithm to find the minimizing X is required.

## 4. Finite-field modeling injection

Set \(k=\lceil\log_2|12A|\rceil+1\). Choose a uniformly random linear map \(\pi:V\to\mathbb F_2^k\) from the ambient binary vector space (or its span). For each fixed nonzero z in 12A, the probability \(\pi(z)=0\) equals 2^{-k}. A union bound over the nonzero elements gives probability strictly below 1/2 of any such kernel collision. Therefore a map exists whose kernel intersects 12A only at zero. If the target dimension is larger than the ambient dimension the same statement is of course also possible by an injection.

This is an existential modeling step, not a proposed randomized solver: we will compute the actual frequency span directly later. Its purpose is to bound its size. The map is injective on A (difference set 2A is contained in 12A because 0 in A). Set B=pi(A). In F2^k its density beta satisfies
\[
 \beta=\frac{|A|}{2^k}\ge\frac1{4K^{12}},
\]
since 2^k<=4|12A|<=4K^{12}|A|. All inclusions between iterated sumsets use 0 in A. We retained kernel avoidance for 12A, not merely for A or 4A, because the subspace lift later will compare an 8A sum with a representative in 4A.

## 5. Elementary Fourier Bogolyubov subspace and honest lift

On F2^k with uniform measure, let f=1_B. Write Fourier coefficients \(\widehat f(\xi)=\mathbb E_x f(x)(-1)^{\xi\cdot x}\). Parseval gives \(\sum_\xi\widehat f(\xi)^2=\beta\), and \(\widehat f(0)=\beta\).

Let T be the actual set of frequencies with \(|\widehat f(\xi)|\ge\beta^{3/2}/\sqrt2\). Then
\[
 |T|\le 2/\beta^2
\]
by Parseval. Let H' be their common annihilator (orthogonal subspace). Its codimension is at most |T|. For any h in H' all characters in T evaluate to +1. The normalized fourfold convolution is
\[
 (f*f*f*f)(h)=\sum_\xi \widehat f(\xi)^4(-1)^{\xi\cdot h}.
\]
The zero-frequency term is beta^4 and all other large-spectrum terms are nonnegative. The absolute total of the terms outside T is at most
\[
 (\beta^3/2)\sum_\xi\widehat f(\xi)^2=\beta^4/2.
\]
Consequently this convolution is positive at every h in H'. Since it is a convolution of four actual nonnegative indicator functions, positivity means there exist four actual B elements summing to h. Thus H' is genuinely contained in 4B.

Since 4B=pi(4A), choose for each h' in H' its unique preimage h in 4A. Existence follows from that equality; uniqueness because two such preimages differ in 8A contained in 12A and the kernel avoids its nonzero part. These preimages form an actual subspace H: 0 has preimage zero, and for lifts h_1,h_2 their sum lies in 8A, while the chosen lift h_3 of h'_1+h'_2 lies in 4A. Their difference h_1+h_2+h_3 lies in 12A and the kernel, hence is zero. Therefore H is closed under addition. In particular
\[
 H\subseteq4A,\qquad |H|=|H'|\ge2^{k-2/\beta^2}
                   \ge |A|\,2^{-32K^{24}}.
\]
The last inequality uses beta>=1/(4K^12) and 2^k>=|A|. The lift is thus an actual subgroup of the original frequency space, not a subspace only existing in a potentially colliding model image.

The number c of distinct H-cosets meeting A is \(|A+H|/|H|\). Since H subset 4A, this is at most
\[
 c\le \frac{|5A|}{|H|}
    \le K^5\,2^{32K^{24}}.
\]
Choose one representative from each such coset. The linear span of H together with these c representatives contains A, and hence
\[
 |\operatorname{span}A|
 \le |H|\,2^c
 \le K^4 |A|\,2^{K^5 2^{32K^{24}}}.
\]
This deliberately weak explicit constant-K bound already proves \(|\operatorname{span}A|\le C_K|A|\) by elementary finite combinatorics and Fourier convolution. It is not intended to compete with the primary sharp Green--Tao/Even-Zohar bound in Section 2. It suffices for the constant-K actual chart solver without any moment positivity requirement.

## 6. Scope and significance

A sparse actual frequency list can have huge span when its doubling is large; e.g. a set of independent basis vectors has size r+1 and span size 2^r. Thus mere polynomial support does not prove small-doubling or exact chart optimization. The measured actual additive relation is essential. Conversely if constant (or by the primary quantitative theorem, logarithmic) doubling is verified, the relevant objective really factors through a small-rank character quotient, and rank enumeration solves it exactly, not merely approximately.

The W-only source restrictions may have inconsistent chosen hard parities or may exclude true source targets. This theorem does not resolve that issue, nor guarantee small doubling on any general high-girth native promise. It is an elementary and stronger structural backend for a measured favorable affine spectrum. No NP inclusion, new stock or unverified source-gap inference is asserted.
