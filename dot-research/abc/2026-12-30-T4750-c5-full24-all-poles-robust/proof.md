# A robust unsigned 24-cell omission theorem

## Statement and scope

Let
\[
X=\{\pm2e_i:1\le i\le4\}\cup\{(\pm1,\pm1,\pm1,\pm1)\}\subset\mathbb R^4.
\]
Labels are fixed in the order adopted by the accompanying verifier (axes, each minus then plus, then the lexicographic sign tuples). There exists an \(\epsilon>0\) such that, for every labeled set \(Y=(y_x:x\in X)\) with \(\|y_x-x\|_2<\epsilon\), and every 16-label restriction \(S\), one may select a 5-label set \(F\subset S\) containing no triple that is the exact intersection of \(Y_S\) with a strict affine halfspace. No inscribedness assumption is needed on \(Y\). In particular the statement is a robust property of the entire 24-cell rather than merely of a chosen 23-point stereographic chart. The radius is existential; no numerical radius is claimed.

The same statement holds on sufficiently small perturbations of any fixed nonsingular affine image, by applying its inverse. For any nearby **inscribed** stock on the radius-two sphere and any stereographic pole not among the 16 selected labels, all ordinary ball triples in the resulting finite \(\mathbb R^3\) stock are affine-cap triples of the original inscribed stock. Indeed the rational inverse stereographic formula transforms a ball inequality into an affine inequality on the sphere, after multiplication by its denominator, which is positive away from the pole. The unsigned halfspace result therefore covers every such pole, including exterior-ball/affine-plane sides. Closed finite ball traces can first be made strict by slightly increasing radius while retaining all excluded points. Thus the transformed 16 points admit an 11-label transversal of their exact three-point ball traces. This is **not** a determination of free \(H(16,3)\).

## Exact weak trace superset

Write \(r_x=(x,1)\). The 24 rows span \(\mathbb R^5\); e.g. the five rows from \(-2e_1,+2e_1,-2e_2,-2e_3,-2e_4\) are independent. At the unperturbed stock, for every 4-row submatrix of rank 4 take its two signed cofactor vectors. For each vector \(u\), define \(I(u)=\{x:r_xu>0\}\) and \(Z(u)=\{x:r_xu=0\}\). There are 10,626 four-row choices; 10,152 have rank 4, 474 do not, and their two orientations give 1,776 distinct pairs \((I,Z)\).

For a restriction \(S\), call a triple \(T\subset S\) weak if for some such cofactor vector
\[
 I(u)\cap S\subseteq T\subseteq (I(u)\cup Z(u))\cap S.
\]
This bank includes every limit of strict halfspace triples along perturbations tending to \(X\). Indeed normalize each affine score coefficient to unit norm and pass to a limit. All selected scores are nonnegative on the limit and all excluded ones nonpositive. Extend the partial signs to signs on all 24 rows, choosing arbitrary weak signs where needed. The resulting closed cone is pointed because the full 24 rows span \(\mathbb R^5\). It contains the nonzero limit coefficient, so has a nonzero extreme ray; any such ray has four linearly independent active rows (the rank-four active-row characterization follows by moving in both directions within the active kernel if that kernel has dimension at least two). A cofactor vector on this ray is one of the enumerated candidates. No strict score on \(S\) is required here. In particular a weak triple need not actually occur on any determined nearby stock.

There are finitely many pairs \((S,T)\); consequently some uniform perturbation neighborhood admits no true triple outside its restriction's weak bank. Alternatively a contradicting sequence gives the compactness contradiction just described.

## Symmetry and the first 731,412 restrictions

Signed coordinate flips, adjacent coordinate permutations, and the normalized Hadamard matrix
\[
\frac12\begin{pmatrix}1&1&1&1\\1&-1&1&-1\\1&1&-1&-1\\1&-1&-1&1\end{pmatrix}
\]
preserve the 24 labels as an orthogonal permutation. Closure gives 1,152 distinct permutations. Applying these to the \(\binom{24}{16}=735471\) restrictions gives 882 disjoint orbits. For 870 orbits, a five-subset of the representative has none of its ten triples in the weak bank. The certificate stores each orbit representative, orbit size, and its safe-five mask. These cover 731,412 restrictions. No claim about the full symmetry group order is needed: this particular verified subgroup suffices.

The independent verifier reconstructs the mother rows, cofactor kernel bank (via permutation-expansion integer determinants), and orthogonal permutation group. It checks all stored orbit sizes, minimal representatives, disjointness, and total coverage by exact set counting. For the 870 easy representatives it independently tests each safe-five against the complete local weak bank. Since it checks the residual orbits as well, there is no unexamined 16-substock.

## Residual 4,059 restrictions: geometric finite contradiction

For a representative of each of the remaining 12 orbits, choose generic nearby coordinates with every five affine rows independent. Any nearby point set failing the theorem would also fail after arbitrary sufficiently tiny generic perturbation: for each five-subset choose one strict halfspace triple contained in it, and these finitely many witnessing strict inequalities persist on a common open neighborhood. Thus the generic restriction is without loss for exclusion. Stable nonzero base five-row determinants retain their signs throughout a sufficiently small neighborhood. Every base zero determinant has a free Boolean sign variable; there is no requirement in the test to satisfy Grassmann--Pluecker identities, so the relaxation is genuinely larger than geometric realizability.

Each weak triple has a Boolean variable meaning that it is a true strict cap. If a five-subset contains no true triple, the desired result holds. Therefore the contrary assumption is that, for every five-subset, at least one of its weak-triple variables is true. These are precisely the positive covering clauses.

For a six-substock \(K=\{i_0<\cdots<i_5\}\), its affine dependence has coefficients
\[
 \lambda_j=(-1)^j\det(r_{K\setminus i_j}).
\]
All are nonzero in generic position. Let \(A\) be its positive side and \(B=K\setminus A\) its negative side. Since \(\sum_j\lambda_jr_{i_j}=0\), no affine score is strictly positive on all \(A\) and strictly negative on all \(B\), nor the reverse. Thus a triple whose restriction to \(K\) equals \(A\) or \(B\) is forbidden if the determinant signs specifying that dependence hold. Each forbidden triple implication gives a clause consisting of the negations of the specified signs of all zero base minors in the six-substock, and the negated triple variable. Signs of the remaining nonzero base minors are checked against their exact stable values.

There is also a valid clause excluding a specified dependence whose positive-side size is outside \(\{2,3,4\}\). The side sizes zero and six are impossible from the affine last coordinate. A singleton side makes one point a convex combination of the other five, which is impossible: every base label has squared norm 4 and its tangent normal strictly exposes it against every other label, with minimum score margin 2 over all ordered pairs. The same strict exposure persists uniformly under sufficiently small arbitrary perturbations, even for the entire mother stock. The clause simply negates all specified zero-minor signs.

Only these three types of logically necessary clauses are used. The certificate's CNF cores are not assumed to be trustworthy solver output: the independent verifier reconstructs stable sign maps and weak banks for every residual representative, and decodes each clause. It confirms every covering clause exactly matches a five-substock, or finds a literal six-substock whose affine dependence signs imply the forbidden triple / convexity clause; it checks that every condition is used, every stable sign correct, and no missing sign is assumed. There are 3,058 such clauses in the final cores: 768 cover, 2,289 local Radon, and one convexity.

Finally, the accompanying LRAT files prove those cores contradictory using **only reverse unit propagation**, not a trusted solver. The verifier maintains the active clause dictionary, temporarily assumes the negation of each asserted new clause, and checks that each listed active antecedent is unit or conflicting under the current partial assignment. It checks an actual conflict before accepting the new clause, then inserts it; deletion references must be active and the final asserted clause is empty. The replay checks 7,038 accepted RUP additions, 278,650 used hints and 828,639 literal readings. No SAT solver, third-party arithmetic package, external proof checker, network, or prior packet is required to verify from scratch. The nonempty trusted input is only the geometric definition, mathematical arguments above, and elementary integer/Boolean computations in the verifier. The generation used a SAT search and an external DRAT-to-LRAT trimmer, neither is required for verification.

All 12 representatives therefore exclude the contrary assumption within a sufficiently small neighborhood. Orthogonal symmetry preserves strict traces. Taking the minimum of finitely many positive neighborhood sizes (for weak-bank exclusion, stable signs, strict exposure and orbit transfer) establishes the uniform statement.

## Replay

Place the attached lossless gzip certificate next to `verify.py` as `certificates.json.gz` and run `python3 verify.py` (do not disable assertions). The checked summary is recorded in `replay.txt`. The input is the complete self-contained orbit and clause proof data; compressed data may be reconstructed from the numbered base64 fragments, then checked against its SHA-256 digest. No part of the theorem requires the earlier fixed-pole 23-label proof. All results are scoped to the displayed 24 mother vertices and their perturbations.
