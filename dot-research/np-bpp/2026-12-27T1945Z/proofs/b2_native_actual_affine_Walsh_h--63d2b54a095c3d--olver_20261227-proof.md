# Actual high-additive-energy Walsh spectrum: popular-direction span compression and conditional exact quasipolynomial solver
2026-12-27 | B4 | Pure mathematics | Measured nonlocal additive structural solver

Unlike the small-doubling span theorem, this algorithm does not require the whole frequency set to have small doubling or to lie in a small-rank flat. Unlike the weighted pair-folding threshold tree, it does not require a small target error budget or balanced signs of Fourier pair collisions. It uses actual ADDITIVE ENERGY to acquire a logarithmic-rank direction span whose conditioning collapses a constant fraction of distinct frequencies, in every branch independently of coefficient signs. If this measured contraction condition recurs, it is a strict quasipolynomial exact chart solver.

Mother results: the actual W-only affine parity/Walsh spectrum theorem, and the weighted cube-isoperimetric high-overlap direction rank theorem of B4, 2026-12-27. The new recursive support-shrink theorem is proved below.

## 1. Actual spectrum and additive energy acquisition

On a verified feasible GF2 affine source chart with free bits t, let the actual counted physical defect be
\[
 D(t)=\sum_{u\in A}a_u(-1)^{u\cdot t}.
\]
Here A contains exactly the distinct actual nonzero-coefficient frequencies, plus zero adjoined even if absent, and M=|A|. In the W-only application hard parity rows must be satisfied by the chart; flexible NAE defect may be counted as a verified upper bound on actual OR defect, or the actual OR false-row count can be used directly. All coefficients are computed from actual physical rows by constant-arity Fourier expansion, with real signs and multiplicities combined, as in the mother proof. M is polynomial in actual input size. When a chart is pinned and reparameterized, the actual new spectrum is recomputed or folded exactly; no assumption that its previous frequency list was independent.

Compute the actual ordered overlap function and additive energy
\[
 r_A(z)=|\{(u,v)\in A^2:u+v=z\}|=|A\cap(A+z)|,\qquad
 \mathcal E(A)=\sum_z r_A(z)^2.
\]
Thus \(\sum_zr_A(z)=M^2\) and \(r_A(z)\le M\). Both are exactly acquired by enumerating actual ordered pairs and hashing their vector xor; there are at most M² such operations, polynomial in the actual frequency bit lengths. For a nonzero z, r_A(z)/2 is the number of unordered (disjoint) pairs in that direction. The z=0 term r_A(0)=M is included in the energy, as usual.

Fix an energy-ratio cap K>=1 (of primary interest an absolute constant). A high-energy node is one with
\[
 \mathcal E(A)\ge M^3/K .
\]
This is a measured condition on the true distinct coefficient-support set, not on occurrence multiplicity or source size alone.

## 2. Popular difference span has small actual rank and a large collapsing coset

At a high-energy node select the measured popular set
\[
 Z=\{z:r_A(z)\ge M/(2K)\}.
\]
Let W=span Z over GF2. Gaussian elimination acquires an actual independent basis of nonzero directions in Z. The prior cube edge-isoperimetric theorem states that for ANY k independent directions the sum of unordered internal A-pair counts along them is at most \((M/2)\log_2 M\) (apply the unweighted case to A, including zero here). Indeed for any independent directions, partition A into cosets of their span; inside each coset these are cube-coordinate edges and the standard internal-edge bound is |S| log2|S|/2, then sum. Each nonzero popular direction has at least M/(4K) unordered pairs. Consequently
\[
 \dim W\le 2 K\log_2 M.
\]
The zero direction in Z incurs no rank. This is a genuine measured simultaneous direction span, not a rank bound on all A.

The low multiplicity directions contribute at most
\[
 \sum_{z\notin Z}r_A(z)^2
 \le (M/(2K))\sum_z r_A(z)
 =M^3/(2K).
\]
Thus high energy implies
\[
 \sum_{z\in Z}r_A(z)^2\ge M^3/(2K).
\]
Since every r_A(z)<=M, it follows that
\[
 \sum_{z\in Z}r_A(z)\ge M^2/(2K).
\]
Partition A into its actual W-cosets with sizes s_1,...,s_b, sum s_i=M. Two elements are in one coset iff their sum/difference lies in W (characteristic two). Counting all ordered same-coset pairs, including diagonal pairs, gives
\[
 \sum_i s_i^2 = \sum_{z\in W}r_A(z)
 \ge\sum_{z\in Z}r_A(z)\ge M^2/(2K).
\]
Hence at least one coset contains \(s_{\max}\ge M/(2K)\) actual original frequencies, since \(\sum_i s_i^2\le s_{\max}M\). This is the key local-to-global additive compression: a low-rank actual direction span has a large colliding frequency fiber even if the entire spectrum has huge rank/doubling. No assumption on signs or target parities enters.

## 3. Every affine branch collapses support by the same guaranteed fraction

Let z_1,...,z_k be the acquired independent basis of W. Branch on ALL its evaluation bits \(z_i\cdot t\in\mathbb F_2\), which gives exactly \(2^k\) nonempty affine slices because these normal forms are independent over the current free parameters (surjective linear evaluation map). Reparameterize each slice by ordinary Gaussian elimination. In every slice the restricted characters whose original frequencies differ by an element of W become the SAME new linear character up to a fixed sign. Distinct original cosets of W give distinct restricted linear normals, with the zero coset mapping to the constant. Thus merge all coefficient contributions in each coset and cancel zero results. The new spectrum support (including zero by convention) has cardinality at most b, the number of old nonempty cosets: the zero coset is nonempty because 0 in A, and any zero-frequency cancellation still leaves the adjoined zero element counted once. Other coset cancellations can only help.

In particular one old coset of size >=M/(2K) collapses to at most one frequency. Therefore in EVERY child, independent of the chosen evaluated values or coefficient signs,
\[
 M_{\rm child}\le M-M/(2K)+1
 \le (1-1/(4K))M\qquad(M\ge4K).
\]
The last inequality just uses M/(4K)>=1. In this regime W necessarily has positive rank: if W={0}, all s_i=1 and sum s_i²=M, contradicting the lower bound M²/(2K)>=2M. Thus the free parameter dimension truly drops as well.

This is support-size contraction, not a claim of proportional L1 weight contraction. Coefficients of the same coset may reinforce instead of cancel; they still become one frequency. The objective optimization remains exact because every affine evaluation branch is considered when needed.

The branch count is \(2^k\le M^{2K}\). All arithmetic is exact Gaussian/Fourier folding on actual coefficients. At a child one should recompute the true nonzero coefficient support after combination, NOT use an overestimated multiset of unreduced original frequencies; the energy condition and progress test apply to this actual new support set.

## 4. Recursive exact solver, terminal checks and strict QP complexity

Fix K (constant for the stated QP guarantee) and a target defect threshold or exact minimization goal on a verified affine chart. At each current node:
* If the objective is constant, evaluate exactly.
* If \(M<4K\), its nonzero span rank is <=M-1, so enumerate all evaluations of a basis and exactly optimize (at most \(2^{4K}\) tests).
* Independently, one may use an actually measured small span rank cap (e.g. rank O(log²N)) to enumerate directly; no additive energy condition is needed in that case.
* A further exact terminal option is small frequency-code excess/codimension, detailed just below.
* Otherwise compute the actual additive energy. If it satisfies the high-energy condition \(\mathcal E(A)\ge M^3/K\), acquire W and all its affine branches as in Sections 2--3, recursively solving them and taking the best actual child.
* If none of these exact terminal/shrink conditions holds, mark UNKNOWN for this subproblem or pass it to another verified backend. Low measured energy is not a threshold NO certificate.

For thresholds, an actual returned word below threshold suffices for YES. A negative threshold claim within the starting chart requires resolving ALL active branches as impossible; any UNKNOWN descendant precludes that claim. For exact optimization, all branches must be exactly optimized (or have valid exclusion bounds); otherwise retain only the best actual word as an upper bound, not an asserted optimum.

In a tree whose every unresolved nonterminal branching node has the measured high-energy property, every such edge reduces support M by a factor <=1-1/(4K) until the small-M terminal. Starting M_0 polynomial in input size N, the number of such branching levels is O(K log(M_0+1)). Every branching factor is <=M_0^{2K}. Thus the total number of nodes is bounded by
\[
 \exp(O(K^2\log^2(M_0+1)))
\]
up to the terminal factors \(2^{O(K)}\) or other verified low-rank/codim enumeration caps. With K an absolute constant this is \(N^{O(\log N)}\), strict deterministic quasipolynomial. Computing spectra, overlaps, energy, span basis and child affine shifts takes polynomial actual work per node/child. Coefficients retain the bounded dyadic denominators of constant-arity physical clause indicators even after affine restrictions; no uncontrolled numerical precision or target-conditioned expectation is required. If K grows, the dependence above is explicit and need not remain strict QP.

**Exact low frequency-code excess terminal.** Write q=M-1 at most for the number of nonconstant frequencies and r for their linear rank. Their evaluation vectors range over an actual r-dimensional binary linear code in q coordinates (or with a known affine offset incorporated into the coefficient signs). Compute a parity-check matrix of codimension c=q-r. D differs from \(\mu-\sum |a_u|\) by twice the weighted count of parity labels not equal to the desired signs. Let b be their desired bit vector; seek an error bit vector e with syndrome H e=H b of minimum weight sum |a_u|e_u. Standard finite syndrome dynamic programming processes each actual coordinate with the choice to include or exclude it, updating a table on the 2^c syndromes. The final minimum gives exact optimum and a backfilled error/evaluation vector, and Gaussian elimination gives an actual chart preimage. Complexity poly(N) 2^c. Thus an actually measured c=O(log²N) is also a strict QP terminal, even when r is huge (independent spectrum c=0 is trivial). This standard terminal complements the new additive energy branching; no claim of generic small c is made.

High energy need not persist after compression. For example a dense additive portion may be collapsed completely, leaving scattered low-energy frequencies. Some such residuals are resolved by small rank or low excess terminals, but there is no structural theorem here that every residual is favorable. The condition is explicitly on all unresolved branching nodes of the actually obtained tree, not merely the root's energy.

## 5. Near-threshold use and actual scope

The exact solver is entirely on the given verified affine source chart. If actual truth target is not in that chart (e.g. an inconsistent or overly restrictive W-only hard parity selection), its exact result says nothing more than the scoped chart optimum. Flexible NAE objective upper-bounds actual OR defect as described in the mother theorem; any true near word from its optimization is safe, but a failing NAE chart need not rule out an OR/source solution.

An optional near accounting uses actual residual Walsh L1 mass. At a node containing a real word with D<=r, its constant/mean mu is at most r+L, where L is total nonconstant absolute Fourier coefficient weight, since the missing signed contribution is bounded by L. Exact Walsh conditional expectation attains at most its actual uniform mean. Thus if a target-covering search produces a slice with measured small L, one can certify a correspondingly relaxed threshold by true evaluation (or simply inspect all actual remaining mean candidates). This is independent of the support shrink; the new theorem's primary guarantee is exact optimization under the measured high-energy branching/terminal conditions.

This is a genuinely different additive local-to-global certificate from constant doubling: high energy can occur without the whole A having small doubling, and conditional compression of a large coset works in every sign branch rather than by hoping to align a Fourier target. It does not assume all actual source frequency lists have high energy, all residuals remain high energy, or all source targets are represented by the selected affine chart. No universal NP inclusion follows.

Pure mathematics. Standard cube edge-isoperimetric truth and the earlier B4 high-overlap span proof credited. No new stock or tuned experiment.
