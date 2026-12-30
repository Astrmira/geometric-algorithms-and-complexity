# Actual projected arithmetic clauses: modular physical row-support loads and count-type legal gap transfer

NAV, frozen 2026-12-28, with C7's prior global lattice/mod4 and earlier actual proof-load principles credited. C7 confirms this local projected arithmetic proof-load composition is distinct. This follows the actual interval-gcd projected-scope acquisition theorem. Analytic only, no new raw inventory or general bounded load theorem.

## 1. Verify the all-word coefficient identity before transferring a target clause

Let \(z\) be an arbitrary physical Boolean material word, with actual row counts \(n_r\). For an actual physical bit readout \(z_i\), suppose the exact rational identity
\[
z_i=c+\sum_j a_j z_{v_j}+\sum_r \rho_r(n_r-1) \tag{1}
\]
has been verified by coefficient comparison on the original actual physical material indices and constants. The \(v_j\) are the designated actual projection bits. Identity (1) must hold for ALL words, not merely for exact targets in a selected chart. For instance, an affine expression valid on the full real solution space of \(Az=\mathbf1\) gives such a rowspace proof by exact Gaussian elimination. A formula valid only after extra target-selecting pins does not supply (1) unless the pins are themselves eliminated by actual valid residual identities or separately certified proof loads. There is no assumed global parity repair.

Clear denominators, including those of the row multipliers, obtaining
\[
D z_i=C+\sum_j b_j z_{v_j}+\sum_r \lambda_r(n_r-1),
\quad D>0,\quad C,b_j,\lambda_r\in\mathbb Z. \tag{2}
\]
If the earlier projected arithmetic certificate used a smaller denominator \(D_0\), choose \(D=E D_0\) with positive integer \(E\) clearing \(D_0\rho_r\) as well. Scale that certificate's modulus \(m_0\) to \(E m_0\); all omitted divisible coefficients remain divisible, and a nonzero residue of the old target difference remains nonzero modulo the scaled modulus. The interval endpoints and margins scale by \(E\) too. Thus clearing the proof coefficients does not invalidate an earlier arithmetic exclusion. All operations have polynomial bit cost in the explicit rational identities/certificate.

Let a fixed actual projection pattern on \(T\) have a verified combined interval-gcd forbidden certificate for the exact designated affine readout. Use the actual oriented positive-weight convention of that theorem (or calculate its equivalent minimum, maximum and fixed residue without orienting). Write the completion interval for the *affine part* of (2) as \([l,u]\), and its fixed residue as \(l\) modulo the gcd of all omitted coefficients. For each target \(v\in\{0,D\}\), retain a certificate excluding that target, either by interval distance or by a modulus \(m_v>1\) dividing all omitted coefficients and satisfying \(v-l\not\equiv0\bmod m_v\). We transfer each alternative separately; the actual value \(D z_i\) is one of these very targets even for a parity-defective physical word.

## 2. Continuous and modular count-type proof loads

For an interval-excluded target \(v\), let \(\delta_v=\operatorname{dist}(v,[l,u])>0\). If an arbitrary physical word realizes the fixed pattern and has \(D z_i=v\), the affine part of (2) lies within \([l,u]\). Consequently
\[
1\le \frac{1}{\delta_v}\left|\sum_r\lambda_r(n_r-1)\right|
\le\sum_r \frac{|\lambda_r|}{\delta_v}|n_r-1|.
\]
This is the ordinary continuous physical row-proof load, with that target's actual margin.

For a residue-excluded target \(v\), if a physical word realizes the fixed pattern and has \(D z_i=v\), the affine part is congruent to \(l\bmod m_v\) regardless of the other actual projection bits. Subtract it from (2):
\[
\sum_r\lambda_r(n_r-1)\not\equiv0\pmod {m_v}.
\]
At least one individual summand is nonzero modulo this modulus. Thus
\[
1\le\sum_r\mathbf 1\{m_v\nmid \lambda_r(n_r-1)\}. \tag{3}
\]
This can be much sharper than an absolute coefficient load: only actual row IDs with a nontrivial residue contribution are charged, not the magnitude of the integer multiplier. For a modulus two exclusion, only an odd coefficient and an even row count contribute, precisely the actual parity-defect rows. For general modulus, count 3 may also contribute, and it must not be dropped without the divisibility check.

For a single forbidden pattern \(e\), define for each target \(v\), actual row \(r\), and physical count \(h\in\{0,1,2,3\}\),
\[
L^{v}_{er,h}=
\begin{cases}
|\lambda_r|\,|h-1|/\delta_v,&\text{interval certificate for }v;\\
\mathbf1\{m_v\nmid\lambda_r(h-1)\},&\text{residue certificate for }v.
\end{cases}
\]
If there are multiple independently valid alternatives for one target, any may be chosen beforehand; their resulting loads are separately verifiable. Take \(L_{er,h}=\max_{v\in\{0,D\}}L^{v}_{er,h}\). Since every physical word has exactly one of the two target readout values, the two preceding proofs imply
\[
\mathbf1_e(z)\le\sum_r L_{er,n_r} \tag{4}
\]
for EVERY actual physical Boolean word. All count-1 coefficients are zero. When both alternatives are modular, \(L_{er,h}\) is simply the union of their support indicators, computed on actual row IDs and count types. This is not a claim that a generic arithmetic exclusion without (2) has a small physical proof load.

## 3. Aggregate true legal residual transfer

For any set of acquired patterns with actual nonnegative weights \(w_e\), compute
\[
\Lambda_{r,h}=\sum_e w_e L_{er,h},\qquad
\ell_h=\max_r\Lambda_{r,h}\quad(h=0,2,3).
\]
All overlapping proof rows are charged in this explicit sum. Equation (4) yields
\[
\sum_e w_e\mathbf1_e(z)\le \ell_0 q_0+\ell_2 q_2+\ell_3 q_3,
\]
where \(q_h\) are the counts of original physical rows of each type. For a proper square cubic instance and legal selected weight \(W\le N/3\),
\[
t=q_0-q_2-2q_3=N-3W\ge0,\qquad D_{\rm phys}=q_0+q_2=t+2q_2+2q_3.
\]
Hence
\[
\sum_e w_e\mathbf1_e(z)\le \Gamma D_{\rm phys},\quad
\Gamma=\max\{\ell_0,(\ell_0+\ell_2)/2,(2\ell_0+\ell_3)/2\}. \tag{5}
\]
The denominator-clearing integer \(D\) in (2) is unrelated to \(D_{\rm phys}\), the true residual.

For pure modular proof loads \(L_{er,0}=L_{er,2}\) and \(L_{er,3}\le L_{er,0}\): ±\(\lambda_r\) have the same divisibility property, and if \(\lambda_r\) is divisible then \(2\lambda_r\) is too. Thus \(\Gamma\le 3\ell_0/2\). If every target's chosen modulus is 2, or more generally all charged row terms vanish modulo their selected moduli at residual 2, then \(\ell_3=0\) and \(\Gamma=\ell_0\). Count-3 rows are not then charged; the weighted forbidden-pattern cost is bounded directly by the true parity residual. For arbitrary interval certificates (5) gives the corresponding continuous coefficient-load bound without confusing these cases.

If a local pattern bank has a certified positive minimum total penalty \(P_*\) over all possible actual projection-bit assignments, (5) provides the actual legal gap lower \(D_{\rm phys}\ge P_*/\Gamma\) when \(\Gamma>0\). If \(\Gamma=0\), any positive such minimum is itself inconsistent with existence of a physical legal word under the verified bounds; this degenerate conclusion should be checked from the exact identities, not divided by zero. Indeed ordinary square inventories have legal all-zero words, so a sound all-word bank on them cannot yield an impossible contradiction. A bounded-loss outer projected menu at \(B=\Gamma D_0\), if completely enumerated and empty, likewise refutes legal residual at most \(D_0\). Use no unsupported hard target pins in this outer cover. The prior explicit all-near output-size boundary remains in force; we do not propose to list a large all-near family as a general algorithm.

The maximum-load normalization and actual penalty lower can also be used with the earlier actual local conflict-packing framework. No universal \(\Gamma\) bound, no generic nonzero minimum, and no solver for arbitrary weighted projected clauses is asserted.

## 4. Strict per-readout logical control: residue proof uses only four actual rows

Use actual positive logical exact-one rows, with a common forcezero \(f\) (or retain it explicitly), fresh \(p,q,\bar p,\bar s\), and actual independent input bits \(x_1,x_2\). Write the four distinct proper rows
\[
r_1:(p,\bar p,f),\quad r_2:(q,\bar p,f),\quad
r_3:(x_1,x_2,\bar s),\quad r_4:(p,q,\bar s).
\]
For arbitrary Boolean label values let \(e_j=n_{r_j}-1\). Subtract the first pair, then the second:
\[
p-q=e_1-e_2,\qquad p+q-x_1-x_2=e_4-e_3.
\]
Therefore the following exact integer identity holds for *all* these label assignments, without imposing \(f=0\):
\[
2p=x_1+x_2+e_1-e_2+e_4-e_3. \tag{6}
\]
At true row exactness this gives \(p=(x_1+x_2)/2\). Next build an actual readout \(y\) by successively adding the other independent bits \(x_3,\ldots,x_k\), \(k\ge3\), using fresh positive logical sum/complement rows \((a,b,\bar t),(t,\bar t,f)\). For arbitrary Boolean label values each such addition has identity \(t=a+b+f+e'-e''\), where \(e'\) is the complement-row residual and \(e''\) the sum-row residual. Thus after multiplying the full chain by 2,
\[
2y=x_1+x_2+2\sum_{j=3}^k x_j+2(k-2)f
+e_1-e_2+e_4-e_3+2\sum_{\rm chain}(e'-e'').
\]
This identity is verified by the actual row differences and telescoping substitution. On the forcezero chart it gives the affine expression \(y=(x_1+x_2)/2+\sum_{j\ge3}x_j\). The forcezero itself need not be assumed for the modular proof since its all-word coefficient is even.

For the partial pattern \(x_1\ne x_2\), the normalized affine completion interval \([1/2,k-3/2]\) contains bit 1 (including \(k=3\)); it has no positive interval margin excluding BOTH targets. Yet in scaled integers the fixed contribution is odd, all omitted coefficients are even, and both scaled targets 0 and 2 are excluded modulo 2. The sum-chain residuals vanish modulo 2, irrespective of their actual row counts. Equation (6) proves the actual all-word clause load
\[
\mathbf1\{x_1\ne x_2\}\le
\sum_{j=1}^4\mathbf1\{n_{r_j}\in\{0,2\}\}.
\]
In fact this also follows immediately by reducing (6) modulo 2. The residue certificate supplies a genuine projected clause with a constant four-row parity-support proof, independent of the length \(k-2\) of the affine sum tail, although this particular readout has no interval-only witness for those two patterns. One could equivalently keep the two forbidden patterns 01 and 10 separately. Both use the same verified row IDs; any aggregate charge must account for the overlap.

This is an actual proper positive logical-row control and an exact arithmetic identity, not a new raw physical cubic carrier. Other logical readouts or direct GF(2) elimination may reveal the same parity clause, and we claim no global separation from those methods. Its purpose is the strict per-readout absence of a continuous interval certificate and presence of a small modular defect-support load, with no pin or parity assumption on arbitrary label assignments. The true cubic legal conversion is the separately proved theorem of Section 3 applied to verified actual physical identities.

No raw experiment, universal small proof-support claim, or NP inclusion is asserted.
