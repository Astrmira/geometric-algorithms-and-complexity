# Exact Pfaffian overlap of open-port coefficient tensors and polynomial local Gram acquisition after readout-phase correction

C3/C4. 2026-12-29. This note is an exact algebraic subroutine for the component norm/Gram construction. It applies to the open-readout Pfaffian correction described by C4, with its measured residual sign rank. It does not assert that arbitrary source components have small rank or that arbitrary signed contractions are matchgate signatures.

## 1. Open-port convention and overlap identity

Work over a field of characteristic zero including \(i=\sqrt{-1}\), with exact arithmetic. For the finite controls use Gaussian integers. A single open-port Pfaffian tensor with \(m\) ordered binary readouts \(x\in\{0,1\}^m\) has the form
\[
 f(x)=\operatorname{Pf} A[H_A\cup x_A],
\]
where \(A\) is alternating, \(H_A\) is a fixed set of \(h_A\) hidden ports included for every coefficient, \(x_A\) is the selected open-port subset corresponding to the ones of \(x\), and the port order is fixed hidden ports followed by the common increasing order of open ports. An empty Pfaffian is one and a Pfaffian of odd order is zero. Analogously
\(g(x)=\operatorname{Pf} B[H_B\cup x_B]\).
Any scalar factors or products of unary open-port signs/weights can be absorbed in the fixed multiplier or by multiplying the corresponding internal row and column of the alternating matrix. No invertibility of the hidden block or nonzero empty coefficient is required.

We want the bilinear overlap, possibly with a supplied affine unary sign twist on \(x\). The Hermitian version follows by conjugating the first tensor and its multiplier.

If \(h_A\not\equiv h_B\pmod2\), every product \(f(x)g(x)\) vanishes by parity, so the overlap is zero. Otherwise let \(p=h_A\bmod2=h_B\bmod2\).

Form one alternating matrix \(M\) on all the ports of both tensors, in the order
\[
 H_A,\quad \text{open A increasing},\quad
 \text{open B decreasing},\quad H_B.
\]
In the B block reorder the original hidden-then-increasing-open entries accordingly (including their alternating signs). Scale every B open port's **internal** row and column by \(i^{-1}\), and also by its desired unary sign twist if present; the scales do not affect cross connectors. Add a cross connector of weight one from open A index \(j\) to open B index \(j\), for each \(j\). All other cross entries are zero.

A perfect matching term in the Pfaffian expansion of \(M\) uses a subset of the cross connectors. The open ports not using a connector must be internally matched in their own blocks, and have the same index subset \(x\) on the two sides. Conversely any matching term of the two internal principal Pfaffians for the same \(x\) extends uniquely using the remaining connectors. Thus the term correspondence preserves multiplicities.

The Pfaffian sign is the parity of crossing pairs in the given linear order, with entries oriented forward. The cross connectors are nested, so do not cross one another. For a chosen connector at index \(j\), its open interval contains both selected internal ports, one in each block, of every selected index \(k>j\), and no hidden ports. The number of internal matching edges crossing this connector is even: modulo two it equals the number of internal matched vertices in that interval, because edges with both endpoints inside contribute two, and edges with exactly one contribute one. That number is even by the paired selected open ports. Hence there is no net crossing sign between cross connectors and the internal matchings. The two internal blocks have no mutual crossing.

There remains only the B index reorder sign. For a selected subset of cardinality \(s=|x|\), moving its selected opens past all \(h_B\) fixed hidden ports contributes \(h_Bs\) transpositions, and reversing the selected order contributes \(s(s-1)/2\). The combined sign is
\[
 \epsilon(s)=(-1)^{h_Bs+s(s-1)/2}.
\]
On any nonzero product, \(s\equiv p\pmod2\). Writing \(s=2k+p\) gives
\[
 \epsilon(s)=(-1)^{p+k}=(-1)^p i^{-p}i^s.
\]
The internal B open-port scaling contributes exactly \(i^{-s}\). This cancels the variable part, leaving the fixed factor \((-1)^p i^{-p}\). Consequently
\[
 \boxed{\sum_{x\in\{0,1\}^m} f(x)g(x)
          =(-1)^p i^p\,\operatorname{Pf}M.}
 \tag{1}
\]
With the specified unary scales the right side similarly includes the desired unary sign/weight factors in the overlap. This proof is valid on the Pfaffian terms themselves; zero coefficients and cancellations do not affect it. Pfaffian evaluation over exact field entries is polynomial by ordinary alternating elimination (with row/column pivoting and zero detection). A complex extension is used only for a fixed sign convention; a real overlap remains real.

## 2. Fixed boundary pins preserve the representation

Suppose some open ports are cut labels \(y\) and the others are common ordered original readouts \(x\). Fix a cut profile \(y\). Delete all cut ports with pinned bit zero and include all with pinned bit one among the fixed hidden ports. This is simply taking the appropriate principal matrix restrictions. To place the included fixed ports before the remaining ordered \(x\) ports, move them by a permutation preserving the relative order of \(x\) and preserving the chosen fixed-port order. The induced sign on a selected subset \(x\) is a constant times a product of unary signs: each selected open port crosses a fixed number of included fixed ports. Absorb these signs into the internal open-port rows and columns and constant multiplier. The common relative order of \(x\) on both operands is part of the overlap convention; an unaccounted general permutation of just one operand's readout indices would introduce a quadratic, not necessarily unary, sign and is not assumed.

Thus every pinned slice remains an open-port Pfaffian tensor of the above kind. Its fixed-hidden parity may change when pins are added; (1) already handles that. There is no requirement that the empty slice be nonzero, that a common nonzero coefficient anchor be found, or that the hidden block be invertible.

## 3. Acquiring a full component Gram table from the measured C4 correction

Use C4's exact open-readout correction in its stated scope: for a component with original readouts \(x\) and cut readouts \(y\), the locally supported configurations lie in the measured binary parity/cycle chart; a known quadratic function \(q_0(x,y)\) on the joint readouts removes the readout-only portion of the crossing phase, extending it as a quadratic to the full readout coordinates. The remaining polar rank \(k\) gives the exact coefficient-function expansion
\[
 (-1)^{q_0(x,y)}T(x,y)=\sum_{\alpha=1}^{K} c_\alpha F_\alpha(x,y),
 \qquad K\le2^k,
 \tag{2}
\]
where each \(F_\alpha\) is an actual unary-weighted open-port Pfaffian coefficient tensor. This last representation is essential: C4's open-leg construction retains precisely the selected external ports together with the fixed internal ports in its Pfaffian expansion, and unary phase corrections preserve this principal-submatrix form. The supported configurations of every term obey the parity chart; no uncontrolled off-chart coefficient is added. We do not use an assertion that an arbitrary polynomial with a Pfaffian evaluation oracle is an open-port matchgate tensor.

Let
\[
 G(y,y')=\sum_x \overline{T(x,y)}T(x,y')
\]
be the local Gram table. Substitute (2). The combined phase is
\[
 q_0(x,y)+q_0(x,y').
\]
After fixing \(y,y'\), all terms purely quadratic in \(x\) cancel over GF(2). The cross terms involving \(y\) or \(y'\) become linear in \(x\); the remaining terms are constant. Thus this combined phase is an affine unary twist on the common original readouts, irrespective of the rank of the readout-only \(q_0\) itself. The arbitrary quadratic extension away from the measured projection is harmless on coefficients whose support is inside that projection.

For each \((\alpha,\alpha')\), fix the two cut profiles in \(F_\alpha,F_{\alpha'}\), conjugate the first operand, absorb the affine twist, and apply (1). Multiplying by the corresponding \(\overline c_\alpha c_{\alpha'}\) and summing gives the exact Gram entry. With \(b\) cut bits, all entries are therefore obtainable using at most
\[
 \boxed{2^{2b+2k}\operatorname{poly}(\text{component size, exact input bit length})}
 \tag{3}
\]
field operations and standard exact matrix arithmetic. This bound is independent of an exponential enumeration of the original readout bits \(x\). Include the time to acquire the measured C4 correction and its \(K\) open matrices; no generic bound on their rank is asserted. For ordinary rational soft NAE weights with normalized Hadamards, the coefficients lie in the fixed number field generated by \(i,\sqrt2\) over the rationals, and exact bit arithmetic has the usual polynomial bounds per matrix operation (with standard fraction-free or equivalent rational implementations). For more general algebraic fields one must include the field representation/arithmetic cost explicitly.

This gives exact local Gram acquisition for potentially large components with measured small cut size and residual sign rank, not just direct enumeration of all component readouts. It composes with the separate orthogonal cut-norm and PSD vertex-cover flattening theorem. Neither the local rank correction nor the Gram overlap requires the full raw cubic incidence cycle-sign rank to be small globally. Conversely this does not guarantee a favorable component decomposition of an arbitrary reduction.

## 4. Fixed exact controls

The companion replay works over Gaussian integers. It independently creates small arbitrary alternating matrices with fixed hidden, cut and readout ports interleaved, explicitly pins cut states, normalizes selected-port order with unary signs, and compares (1) against direct enumeration of all common readout subsets. The same readout order is preserved even when hidden and cut ports are interleaved; the two input matrices and their pin profiles are independently generated by a fixed deterministic seed.

There are 261 overlap checks and 3,180 direct readout-subset checks. In 131 cases the fixed-hidden parity is incompatible and the result is zero. There are 66 compatible odd-hidden-parity controls, 205 cases with a zero empty coefficient in at least one operand, 203 controls with a nontrivial fixed-cut/hidden reorder sign in at least one operand, and 125 nonzero overlaps. A final strict control has two fixed hidden ports with zero mutual entry, and one selected open port paired to each hidden port. Its empty coefficient is zero while its two-port coefficient is nonzero, and the exact Hermitian overlap is one. All checks agree. These are exact algebraic controls, not raw source stock or a universal rank proof.
