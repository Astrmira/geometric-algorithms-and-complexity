# Actual W-only affine parity chart: sparse Walsh defect, measured sumset growth, and threshold acquisition
2026-12-27 | B4 + graph W-only chart | Pure mathematics | Conditional finite-field additive certificate

This note carries the current signed moment/spectral acquisition to actual dense GF2 affine source charts, where ordinary coordinate degree may be huge but actual Walsh frequency support has measured additive structure. It connects C7's true-law Walsh/Cayley/Ritz work to the verified W-only source chart of the graph agent. It does not assume a globally feasible W choice, or generic small sumset growth.

## 1. Verified source parity chart and actual defect Fourier support

The graph agent's verified actual W-local quartet construction yields for each clause an affine truth image in GF2^3, with balanced coordinates and no 000. A rank-two image has a unique nonunit normal h in {110,101,011,111}, with h dot truth=1. A rank-one complement pair is locally contained in two possible pair-normal constraints; relaxing to their disjunction is exactly the NAE relation (six truth patterns), not the exact two-point local image. Use the graph agent's explicitly verified source-only chart: impose the selected hard unique parity rows, and keep such flexible NAE rows as nonlinear constraints with actual shared truth variables. This is not an assertion of full physical W-state compatibility, and not every Boolean SAT solution satisfies the chosen W-local planes. If the chosen hard system is inconsistent, this method is blocked/UNKNOWN for original SAT.

Assume the actual hard parity equations are consistent and acquire their affine chart over GF2 by Gaussian elimination:
\[
 x=x_0+L t,\qquad t\in\mathbb F_2^a.
\]
Here all x_v are actual shared source truth bits, and hard physical clauses are true because h dot truth=1 excludes 000. We can use either of two honest integer defects on this chart:
* D_NAE, count of false actual flexible NAE rows.
* D_OR, count of false actual original ternary clauses not already guaranteed by the hard chart.

The latter is the actual source defect; the former is a verified upper bound on it because a false original OR row has pattern 000, which is also NAE-false, while NAE additionally excludes 111. Either accepted threshold therefore yields a suitable actual source word. Counting NAE rows alone does not assert they are necessary for all original SAT solutions.

For each actual flexible clause let its literal truth bits be affine functions \(\ell_1(t),\ell_2(t),\ell_3(t)\). Its NAE-false indicator is the product of two affine-parity zero indicators:
\[
 I_{\rm NAE}(t)
 ={\bf1}[\ell_1+\ell_2=0,\ \ell_1+\ell_3=0]
 =\frac14(1+(-1)^{\ell_1+\ell_2})
         (1+(-1)^{\ell_1+\ell_3}).
\]
If the two difference linear normals are u,v in F2^a (constants included as signs), its actual Walsh support is contained in {0,u,v,u+v}. Degenerate normals, repeated characters and cancellations are combined exactly. For the actual OR-false indicator instead
\[
 I_{\rm OR}(t)=\frac18\prod_{k=1}^3(1+(-1)^{\ell_k(t)}),
\]
so the support is contained in the eight sums of the three actual linear normals. Neither formula requires those normals to have small support in t coordinates. Summing the physical indicators, with their actual multiplicity, gives the exact Walsh expansion
\[
 D(t)=\sum_{u\in A}\widehat D_u(-1)^{u\cdot t}.
\]
Here A is the actual computed nonzero-coefficient support together with 0 (include 0 if absent for notation). Coefficients are rational dyadic, acquired mechanically by at most eight terms per physical row and combining identical normal bitstrings. There is no unknown target support, no assumption that all hard parity choices can be made consistent, and no fictitious local W-state distribution being treated as actual global truth.

This theorem only needs the verified affine chart and actual row truth expressions. Thus it also applies to any other actual GF2 affine source/physical chart with constant-arity defect rows, independently of the W construction.

## 2. Measured power support and exact signed threshold moments

For a nonnegative integer d define the actual d-fold frequency sumset
\[
 S_d=dA=\{a_1+\cdots+a_d:a_i\in A\},\qquad S_0=\{0\}
\]
in GF2^a. Because 0 is included, these sets are nested. The actual support of every power D^j for j<=d lies in S_d: multiplication of characters adds their frequencies. Thus any univariate degree-d defect polynomial P(D/m) also has support contained in S_d, where m is any positive physical upper bound on the counted defect range (e.g. total original source clauses, with zero hard-row contribution). Its exact coefficients are acquired by repeated finite convolution and combination, even if the true support cancels to something smaller.

A mechanical measured certificate of small S_d is obtained by starting S_0 and repeatedly forming S_{j+1}=S_j+A as a set of actual bitstrings. Maintain a chosen size cap and abort with UNKNOWN for this acquisition if exceeded. This does not enumerate the 2^a affine chart assignments. If |S_d| is polynomial in input size and d is polynomially bounded (in particular O(log N)), support and moment computation are polynomial; if the cap is quasipolynomial, the corresponding acquisition is quasipolynomial.

The exact normalized moments under uniform affine t are particularly simple:
\[
 \mu_j=\mathbb E_t[(D/m)^j]
       =m^{-j}\,[D^j]_{0}
\]
where [ ]_0 is the zero-frequency coefficient. Every nonzero GF2 character averages zero under uniform independent t. Repeated convolution preserves all physical coefficient signs and multiplicities; arithmetic is exact with bit length polynomial in d, the row count and the acquired list sizes.

Use the signed degree-d integer threshold LP of the mother moment theorem (with µ0=1):
\[
 \sum_{j=0}^d a_j(k/m)^j\le0 \quad(k=r+1,\ldots,m),
 \qquad \sum_j|a_j|\le1,\qquad
 \sum_j a_j\mu_j>0.
\]
The LP is a finite exact rational problem. A positive certificate has \(f(t)=P(D(t)/m)\), supported inside S_d, with positive expectation and positive only at actual D<=r. Its exact conditional expectations under a prefix of t bits are computed directly from the Walsh coefficients: any character with at least one unassigned coordinate in its support has zero conditional mean; otherwise it evaluates to the known sign. Choose each next affine bit value to maximize the signed conditional expectation. At the end f(t)>0, hence the actual defect threshold holds, verified on all source rows. Thus **measured polynomial sumset size plus a positive signed moment certificate gives a deterministic polynomial threshold construction**, even when all interesting characters have huge coordinate degree and the affine rank a is large.

A failed sumset cap, inconsistent chart or nonpositive moment LP is UNKNOWN for the original source. No favorable sumset or moment sign is assumed generically.

## 3. Small doubling as a sufficient measured additive condition (self-contained)

The frequency set A may have large rank but modest additive doubling. If the actual computed |A+A|<=K|A| with constant K, then
\[
 |dA|\le K^d |A|.
\]
This is the elementary Plunnecke-type minimal-growth argument; for completeness:

Choose a nonempty X subset of A minimizing the ratio K'=|X+A|/|X| over all nonempty subsets of A. Then K'<=K and for every nonempty Y subset of X, |Y+A|>=K'|Y| (also true for empty Y). For ANY finite auxiliary set C={c_1,...,c_t}, partition X+C into the disjoint new contributions \(X_i+c_i\), where
\[
 X_i=\{x\in X:x+c_i\notin X+\{c_1,\ldots,c_{i-1}\}\}.
\]
The new contribution of X+A+c_i to X+A+C beyond previous translates is contained in
\[
 \bigl((X+A)\setminus ((X\setminus X_i)+A)\bigr)+c_i.
\]
Indeed every x not in X_i already has x+c_i in an earlier translate X+c_j, hence x+a+c_i already lies in an earlier X+A+c_j for every a in A. Therefore the size of this new contribution is at most
\[
 |X+A|-|(X\setminus X_i)+A|
 \le K'|X|-K'|X\setminus X_i|=K'|X_i|.
\]
Sum over i to obtain \(|X+A+C|\le K'|X+C|\). Induct with C=(d-1)A, starting at C={0}, giving \(|X+dA|\le (K')^d|X|\). A single translate x+dA is inside X+dA, so \(|dA|\le(K')^d|X|\le K^d|A|\). This proof is only a SIZE bound; finding the minimizing set X is not required by the acquisition. We still compute actual sums or sparse convolutions with the verified cap.

Consequently the measured condition K=O(1), degree d=O(log N), and actual |A|=O(N) guarantee polynomial sumset support, and hence the polynomial-time moment and threshold construction IF its measured LP is positive. More generally variable K yields the explicit K^d bound, which may be quasipolynomial or useless. Even in F2 there is no claim that arbitrary W-derived frequency sets have bounded doubling. This is a genuinely additive invariant, not a bound on the full affine kernel rank.

## 4. Sparse Walsh positive-tail bound independent of coordinate degree

The hypercontractive bridge controls a polynomial's positive mass by ordinary multilinear degree. A different elementary bound controls it by actual Walsh SUPPORT size, and is often better on a dense parity chart.

Let f be a nonzero real function on the uniform affine t cube with true positive mean, and let s be its number of nonzero Walsh coefficients. Parseval and Cauchy give
\[
 \|f\|_\infty\le\sum_u|\widehat f_u|
 \le\sqrt{s}\|f\|_2.
\]
Then \(\|f\|_2^2\le\|f\|_\infty\|f\|_1\) implies \(\|f\|_1\ge\|f\|_2/\sqrt{s}\). Since positive mean gives \(\mathbb E f_+\ge\|f\|_1/2\), another Cauchy bound yields
\[
 \boxed{\Pr(f>0)\ge1/(4s).}
\]
This is dimension-free and independent of the ordinary degree or support sizes of individual parity characters. It is the elementary Fourier support/uncertainty-style companion to C7's previously developed actual Walsh/Ritz/Cayley machinery.

Apply it to the verified signed threshold polynomial f=P(D/m) of degree d from Section 2. It yields true mass
\[
 \Pr(D\le r)\ge \frac{1}{4|\operatorname{supp}\widehat f|}
 \ge\frac1{4|dA|}.
\]
Thus if existence of a degree-d positive certificate of polynomial actual Fourier support is structurally guaranteed for a specified mechanically acquired feasible affine chart, sampling its uniform affine t alone finds a true threshold word in polynomial time with constant success probability after independent repetitions. It need not compute the LP when that existence/support bound is known. The deterministic sparse moment/CE method of Section 2 is also available when the support is actually acquired. Neither guarantees a favorable law on histories with inconsistent hard parity or a wrong W-local chart.

Conversely if the actual uniform affine-source threshold event is very rare, every positive signed polynomial certificate must have actual Walsh support at least the reciprocal lower-bound scale: s>=1/(4q) for threshold probability q. This is a certificate-family limitation, not a lower bound on other samplers/algorithms or on original source optimum.

## 5. Walsh Ritz packets with actual sumset support, and scope

The same actual Fourier coefficients give the true-law spectral filter matrix for any measured frequency list Q subset of F2^a:
\[
 M_{u,v}=(r+1){\bf1}_{u=v}-\widehat D_{u+v}.
\]
A positive rational direction gives an actual Walsh polynomial q supported on Q with \(\mathbb E[(r+1-D)q^2]>0\). The signed threshold certificate is supported within \(A+Q+Q\), a directly measurable sumset; its positive mass is at least \(1/(4|A+Q+Q|)\), and exact conditional expectation on those acquired coefficients produces an actual threshold word. This invokes the previously verified actual Fourier/Rayleigh rational-inertia mother and C7's Walsh packet spectral machinery, not a new assumption about optimal packets. The present additive certificate applies both to univariate moment powers and such actual multivariate packets without requiring low ordinary coordinate degree.

For a W-only chart with a true feasible hard subsystem, a nontrivial flexible NAE defect spectrum may exhibit repeated normals or additive substructure after Gaussian elimination/alias quotient. The exact measured Fourier support and sumsets described above test this directly. There is no general proof that they are small (even when the native inventory has high girth), that hard parity is feasible, or that the resulting chart contains a true low-defect word. The graph agent's local W-plane coherence and flexible NAE disjunction are distinct source restrictions; this note makes no assertion that every SAT target satisfies them or automatically passes a physical state matching check.

This is a conditional sparse/additive framework for actual recovered affine charts, not a general BPP/QP result. Pure mathematics; no new stock.
