# Orthogonal cut-parity readouts and PSD Gram vertex-cover flattening for the complement-symmetric source norm: exact conditional acquisition beyond quotient treewidth

C3/C4. 2026-12-29. This is an exact norm identity and a **conditional coarse-log norm evaluator** for an explicit component decomposition and measured local Gram spectra. It applies in particular to the all-Hadamard complement-symmetric NAE tensor source under investigation. It is independent of the size of the quotient cycle rank when the spectral vertex-cover condition holds. No universal favorable decomposition, local spectrum, sign correction, or arbitrary NP algorithm is claimed.

## 1. Exact component decomposition and orthogonal parity readouts

Consider a real or complex tensor network whose external readout tensor is \(T(x)\). Partition its vertices into components \(C_i\), cutting only internal edges between different components. Each cut edge has one binary label, contracted by equality between its two endpoints. Denote the quotient multigraph of components and cut edges by \(Q\). It has no self-loops by the definition of cutting; parallel cut edges are permitted. Write \(x_i\) for the original readout bits in component \(i\), \(y\) for the global cut-edge assignment, and \(y_i\) for the indexed cut-bit vector incident to component \(i\), of length \(b_i\). Component contractions are ordinary scalar coefficients \(T_i(x_i,y_i)\), so exactly
\[
 T(x)=\sum_{y\in\{0,1\}^{E(Q)}}\prod_i T_i(x_i,y_i).
 \tag{1}
\]
All sums are finite.

Suppose the components are networks with even-parity local tensors on the relevant ports, as occurs after all-Hadamard transformation of a complement-symmetric NAE factor and variable-copy tensors. One can alternatively derive this parity property directly from complement invariance of the original local tensors: flip all original local bit copies simultaneously within a component, then each cut-half Hadamard entry of fixed output \(y_e\) contributes sign \((-1)^{y_e}\), all internal signs cancel, and the original local tensors are invariant. This gives the equivalent original-readout complement eigenvalue. In the all-even transformed convention, summing all local parity rules inside a component cancels the two copies of every internal edge. Therefore any nonzero entry satisfies
\[
 \sum x_i=\sum y_i\pmod 2.
 \tag{2}
\]
Define \(b(y)\) to be the component-wise parity profile of the cut edges (the ordinary binary graph boundary of \(y\) on \(Q\)). In (1), group the terms by this profile. Distinct profiles have disjoint allowed original readout parity sectors by (2); they are orthogonal in the complete readout vector space. Hence adding the profile as a new external readout preserves the norm **exactly**:
\[
 \|T\|_2^2=\sum_{\eta}\left\|
               \sum_{y:b(y)=\eta}\bigotimes_i T_i(\cdot,y_i)
                         \right\|_2^2.
 \tag{3}
\]
Equivalently, the extra readout profile is the deterministic vector of original component readout parities. This is not a claim that exposing individual transformed hidden edge bits always preserves norm. Amplitudes within one parity sector can interfere, so replacing the inner sum by individual terms can change the norm.

For each component define its full Hermitian Gram table
\[
 G_i(a,b)=\sum_{x_i}\overline{T_i(x_i,a)}T_i(x_i,b).
 \tag{4}
\]
It is positive semidefinite, because it is a column Gram matrix. Equation (2) implies \(G_i(a,b)=0\) unless the two indexed boundary profiles have equal parity. Expanding (1) and its conjugate yields
\[
 \|T\|_2^2=\sum_{y,y'}\prod_i G_i(y_i,y_i').
 \tag{5}
\]
Every nonzero summand has \(d=y\oplus y'\) in the binary cycle space of the quotient graph \(Q\). This is the exact residual hidden difference after the norm-preserving parity exposure.

There is a direct conditional finite-state evaluator. If \(Q\) is a forest, then \(d=0\), so (5) is an ordinary tree contraction on one binary edge label, with local diagonal factors \(G_i(y_i,y_i)\). If \(Q\) has measured cycle-space dimension \(r\), enumerate \(d\) in that space. Choose a spanning forest and enumerate \(y\) on its \(r\) non-tree edges. This determines all the fixed non-tree arguments of the local factors \(G_i(y_i,y_i\oplus d_i)\). Sum over the remaining forest-edge labels by ordinary tree dynamic programming: at each component, iterate its incident tree labels and multiply the child messages and that local table entry. Summing over the two enumerations gives (5) exactly, at cost at most
\[
 2^{2r}\sum_i O((b_i+1)2^{b_i})
 \tag{6}
\]
field operations after the Gram tables are acquired (plus the polynomial quotient/rank acquisition). This bound tolerates high component degree via its explicit boundary cost; it does not assume the component readout count is small.

More generally, from an exact Gram table one may compute
\(K_i=\operatorname{span}_{\mathbb F_2}\{a\oplus b:G_i(a,b)\ne0\}\).
Any nonzero global summand has \(d_i\in K_i\), so linear elimination gives a possibly smaller measured difference-code dimension for the first enumeration in (6). This does not automatically reduce the second enumeration or provide a bound on the smaller code.

Local Gram tables can be obtained by direct finite component contraction if its size is measured small. More importantly, the companion C3/C4 open-port Pfaffian-overlap theorem gives an exact alternative with cost \(2^{2b_i+2k_i}\operatorname{poly}(\text{component size, bit length})\) for a component whose joint original and cut readout phase correction has measured residual rank \(k_i\). The quadratic readout-only phase cancels to unary in each overlap, and the exact connector Pfaffian avoids any exponential sum over the original readouts. The next theorem needs only the actual Gram tables or verified spectral bounds, however obtained.

## 2. PSD vertex-cover flattening: coarse norm without quotient treewidth

Equation (5) has a useful positive operator interpretation. In the tensor product of boundary-label spaces define the unnormalized duplicated-label vector
\[
 |\Omega_Q\rangle=\sum_{y\in\{0,1\}^{E(Q)}}\bigotimes_i |y_i\rangle.
\]
Then (5) reads
\[
 \|T\|_2^2=\langle\Omega_Q|\,\bigotimes_i G_i\,|\Omega_Q\rangle.
 \tag{7}
\]
This identity uses the ordinary Gram definition (4), not a signed approximation. The following comparison does not require the parity assumption in Section 1; it only requires (1) and genuine PSD Grams.

Suppose \(S\) is a vertex cover of the quotient graph \(Q\): every cut edge has at least one endpoint in \(S\). For each \(i\in S\) suppose we have verified positive scalar bounds
\[
 0<l_i I\preceq G_i\preceq u_i I
 \tag{8}
\]
in Hermitian Loewner order. Components outside \(S\) may have singular or otherwise arbitrary PSD Grams. Because the tensor product of PSD matrices is PSD, replacing one factor by a larger PSD matrix preserves the order of the full tensor product: the difference is the tensor product of the PSD factor difference and the remaining PSD factors. Replacing the factors in \(S\) successively therefore gives, in (7), a lower and upper bound obtained by replacing those Grams by scalar multiples of identities.

With identity at component \(i\in S\), the local entry is \(1[y_i=y_i']\). Since every cut edge has an endpoint in \(S\), these identities force **all** global labels \(y=y'\). There is no longer any off-diagonal interference. The remaining sum over \(y\) is
\[
 W_0=\sum_y\prod_{i\notin S}G_i(y_i,y_i)
    =2^{e(S,S)}\prod_{i\notin S}\operatorname{Tr}(G_i).
 \tag{9}
\]
Indeed, no cut edge joins two components outside the cover. A cut edge with both endpoints in \(S\) is a free binary summation, contributing two. Each other edge occurs among the arguments of precisely one component outside \(S\); these disjoint edge sets can be independently summed, contributing its trace. Parallel edges are simply distinct bits. Isolated components are treated by the same formula, with one-dimensional boundary if appropriate.

Consequently we have the exact global comparison
\[
 \boxed{\quad
 \left(\prod_{i\in S}l_i\right)W_0
 \ \le\ \|T\|_2^2\ \le\
 \left(\prod_{i\in S}u_i\right)W_0 .
 \quad} \tag{10}
\]
This bypasses any bound on the quotient's cycle rank, genus, or treewidth. It is a positive comparison of PSD operators, not replacement of signed scalar terms by magnitudes.

If a trace factor in (9) is zero, the corresponding PSD Gram is zero and the global norm is exactly zero. Otherwise \(W_0>0\), and the logarithm of the lower bound estimates \(\log\|T\|_2^2\) with deterministic additive error at most
\[
 \sum_{i\in S}\log(u_i/l_i);
 \tag{11}
\]
the midpoint of the two logarithms halves the interval width. Logarithmic numerical evaluation of the positive certified scalars can be done to the needed inverse-polynomial precision, independently of signed contraction accuracy. In particular if (11) is \(O(N)\) for the desired source size \(N\), this gives precisely a coarse additive-\(O(N)\) log-norm approximation. For the soft source amplitude penalty \(\tau\) per violation, the squared norm is the positive partition with penalty \(\tau^2\), so the desired inverse-polylogarithmic penalty is obtained by choosing its square root for the amplitude. The measured spectrum/cover condition is the essential extra premise.

### Mechanical spectrum and cover selection

For an exactly acquired PSD Gram, a zero matrix is immediately detected. A singular nonzero matrix cannot satisfy the positive scalar lower bound (8) and is ineligible for this identity comparison. For a positive definite matrix, candidate rational scalar bounds are checked by exact Hermitian PSD tests on \(G_i-l_iI\) and \(u_iI-G_i\), in the exact arithmetic field. One can acquire certified dyadic bounds by testing such inequalities or start with coarse positive determinant/trace-based bounds and refine; the required bit precision is included in the exact input complexity. No favorable condition number is presumed.

Given the bank of eligible vertices with verified bounds, cover selection can itself be polynomial. Assign integer cost \(w_i=\lceil\log_2(u_i/l_i)\rceil\), obtained by comparing positive scalars with powers of two. Ineligible vertices may not be selected. If an edge has two ineligible endpoints, this particular identity-cover comparison is unavailable. If one endpoint is ineligible, its eligible neighbor is forced. On the remaining graph of eligible vertices, solve the standard weighted vertex-cover LP and select all rounded variables at least \(1/2\); this is a cover of at most twice the measured optimal remaining weight. Include the forced selections and their cost. Zero-cost eligible sites can be taken freely. The integer rounding adds at most one per eligible component. Thus a supplied or mechanically present cover with total measured log-condition cost \(O(N)\) can be found to a constant-factor such cost (including the number of components), without making the quotient low-treewidth. The construction fails honestly if its spectral/cover hypotheses fail; it does not certify an arbitrary physical NO instance by that failure.

## 3. Strict ordinary NAE component with flat boundary Gram

Here is an actual small source gadget giving a nontrivial improvement over the raw parity-difference rank. It is analytic, with a full literal control below. Use four logical variables \(z_0,z_1,z_2,z_3\) and the three NAE rows
\[
 (z_0,z_1,z_2),\qquad (z_0,z_1,z_3),\qquad
 (z_0,z_2,z_3).
\]
The center \(z_0\) has all three occurrences internal. Each of the three outer variables has two internal occurrences and one cut occurrence going to an external row. Use one original readout per variable. Let a NAE row amplitude be one if its bits are not all equal, and \(\tau\) otherwise, with \(0\le\tau\le1\). The amplitude of the three-row component is the product of its three row factors.

In the original computational boundary basis, the cut bits are the outer variable values, by the literal variable-copy constraints. Thus two different boundary words have disjoint support in the original readout space, and the Gram in that basis is diagonal. For a fixed outer triple:
- if all outer bits equal, setting the center opposite gives all three satisfied rows, while setting it equal gives three violations;
- if the outer triple is mixed, setting the center opposite its majority gives all three satisfied rows, while setting it equal to the majority gives exactly one violation.

The exact diagonal Gram value, after summing the two center readouts and squaring amplitudes, is consequently
\[
 h(z_1,z_2,z_3)=
 \begin{cases}
 1+\tau^6,&\text{all outer bits equal},\\
 1+\tau^2,&\text{otherwise}.
 \end{cases}
 \tag{12}
\]
At zero temperature every outer triple has exactly one satisfying internal completion, namely the complement of its majority bit. This is not an empty trivial tensor; its internal incidence contains cycles.

Apply the normalized Hadamard to the original readouts and all three cut legs. The transformation of the original readout space is orthogonal; on the boundary column space this conjugates the Gram by \(H^{\otimes3}\). Its exact eigenvalues remain (12). Therefore
\[
 (1+\tau^6)I\preceq
 G_{\rm gadget}
 =H^{\otimes3}\operatorname{diag}(h)H^{\otimes3}
 \preceq(1+\tau^2)I.
 \tag{13}
\]
At \(\tau=0\), the transformed Gram is exactly the identity. All distinct boundary readout profiles are orthogonal, not only distinct parity profiles. The measured difference support \(K_i\) of Section 1 is zero whereas the raw boundary parity-even subspace has rank two. At any \(0<\tau<1\), the Gram has nonzero off-diagonal entries for each nonzero even boundary difference: the nonconstant part of (12) is supported on the two equal triples, and their Fourier contributions add for even differences and cancel for odd. Hence \(K_i\) then has rank two again, but the **spectral** comparison (13) is still strong. This is important: the positive evaluator is not just exploiting a tiny exact support rank at strictly positive temperature.

The three boundary bits in this gadget are all variable-side cut ports. The formula is derived before any Pfaffian correction, so there is no ambiguity in hidden signs or field normalization. Each \(H\) is the normalized two-by-two orthogonal Hadamard.

## 4. Connected proper cubic sources with arbitrarily cyclic quotient and exact coarse norm

Take **any** finite connected simple cubic bipartite quotient graph with \(g\) vertices on each shore. Replace one shore's vertices by disjoint copies of the four-variable/three-internal-row gadget above. Assign its three outer ports bijectively to the three edges incident to that quotient vertex. For each vertex of the other shore introduce one external NAE row on the three outer variables specified by its incident quotient edges. They are distinct (and each port is used precisely once). This produces an ordinary actual source with \(4g\) rows and \(4g\) variables:
- every center variable occurs exactly three times in its internal gadget;
- every outer variable occurs twice in its gadget and once in its external row;
- every row is proper and distinct; all internal/external names and ports are actual;
- the source is connected because each gadget is connected and its quotient is connected.

The components are the gadgets and the individual external rows. The gadget shore is a vertex cover, with verified bounds (13) at every site. Each external row has no original readouts of its own; its three cut-port tensor is the NAE amplitude vector transformed by Hadamards. Its Gram is rank one, and its trace is the squared norm of that vector:
\[
 \operatorname{Tr}G_{\rm row}=6+2\tau^2.
\]
No cut edge lies within the gadget shore. Equations (9)–(10) thus give the fully explicit deterministic bounds
\[
 \boxed{(1+\tau^6)^g(6+2\tau^2)^g
       \le\|T\|_2^2
       \le(1+\tau^2)^g(6+2\tau^2)^g.}
 \tag{14}
\]
Their logarithmic width is at most \(g\log(1+\tau^2)=O(g)\), indeed vanishing per gadget as \(\tau\to0\). At \(\tau=0\), the norm squared is exactly \(6^g\): choose any of six NAE patterns independently in each external row (each outer variable occurs in exactly one external row), then each center has its unique majority-complement completion. At \(\tau=1\) it is exactly \(16^g\), all source bit assignments.

The quotient here need not have small width. For a concrete growing family, take the even \(L\times L\) toroidal square grid, \(L\ge4\), split each grid vertex into a horizontal half and vertical half joined by an edge, sending its two horizontal grid edges to the horizontal half and the two vertical edges to the vertical half. This is a simple connected cubic bipartite graph: use the original checkerboard color XOR the half index. It has \(g=L^2\) on each shore and cycle rank \(3g-2g+1=g+1\). Contracting the internal split edges gives the toroidal grid, which contains a growing square grid minor; hence the quotient treewidth is unbounded. Yet (14) evaluates the coarse log norm with the same component-local formula.

The actual expanded source contains short incidence cycles within its majority gadgets. This is a strict connected **short-girth** structural carrier; we make no logarithmic-girth transfer claim. It is easy YES by construction, not a family encoding an arbitrary hard original source. Its value is as a strict conditional positive mechanism: abundant hidden quotient cycles and full off-diagonal parity support at positive temperature do not prevent an efficient norm approximation when true local Gram spectra are controlled. Whether a comparable cover can be acquired uniformly on an arbitrary gap-certified source remains open.

## 5. Fixed literal controls

The replay independently constructs the exact four-variable gadget tensor. In rational arithmetic it computes (12) by the two center assignments and its full boundary Gram by the eight-term Walsh sum. Multiplication by the unnormalized eight-by-eight Hadamard verifies all 64 spectrum entries at each parameter. It then constructs three connected proper cubic circulant quotient sources, with \(g=3,4,6\), assigning each outer port once. For \(\tau=0,1/2,1\):
- the global source norm is evaluated by enumerating outer assignments and summing the center completions;
- for \(g=3,4\) it is independently compared to exhaustive original full binary assignments (208,896 total);
- for \(g=3\) the double-layer transformed Gram contraction is independently evaluated and agrees after the exact Hadamard normalization;
- every value lies in (14), and the endpoint counts are exactly \(6^g,16^g\).

The fixed controls include 800,256 outer assignments, 8,193 nonzero double-layer row-pair contraction terms, and 576 Gram spectrum entry checks. At the intermediate parameter the gadget has 24 nonzero off-diagonal entries, consistent with the full parity difference support, despite the verified near-identity spectral bounds. The separate toroidal quotients for \(L=4,6,8\) give actual cubic connected sources of sizes 64,144,256 with quotient cycle ranks 17,37,65. These are explicit constructions; no fresh raw stock, fixedgap NO, or high-girth solver inference is made.

The constructive takeaway is (10): a genuine PSD comparison, with exact local acquisition possible by open-Pfaffian Gram overlaps, which can yield the desired coarse log norm without requiring a low-width quotient. Its required spectral cover is a measured certificate, not a general property of NP-reduced sources.
