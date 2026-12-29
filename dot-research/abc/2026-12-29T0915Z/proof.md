# C5: exact eight-translation-pair maximum is eleven

## Statement

For m distinct base sites \(B=\{b_i\}_{i=0}^{m-1}\subset\mathbb R^3\) and a nonzero vector \(a\), consider the repeated-translation stock
\[
 P(B,a)=\{b_i+a,b_i-a:i=0,\ldots,m-1\},
\]
requiring all 2m physical sites distinct. Let \(M_{\mathrm{translate}}(m,3)\) be the supremum of the strong threshold-three hitting number over these stocks.

**Theorem.** \(M_{\mathrm{translate}}(8,3)=11\).

This is an exact restricted-class extremum for sixteen sites. It is strictly larger than the earlier eight-pair common-plane reflection extremum (10). It does **not** resolve the unrestricted \(H(16,3)\in\{11,12\}\): no unrestricted twelve-hit witness is provided.

## Upper bound

The preceding ordered-mate theorem supplies five safe omissions in every eight-pair translation stock; we repeat the short argument for completeness.

Order the base labels by \(a\cdot b_i\), breaking ties arbitrarily. Let L be the lowest two labels. Among the highest six base sites choose a safe three-element set U by the v5 exact six-site bound \(H(6,3)=3\) (main repository \`docs/geometry-frontiers.md\`, C5, states \(H(N,3)=N-3\) for \(6\le N\le10\)). U remains safe in the full base stock because the additional sites can be hit. L is safe at threshold three by its cardinality. Omit \(b_i+a\) for i in U and \(b_j-a\) for j in L. All their mates are hit sites.

A ball with center c that misses the hit set while containing an upper omitted i requires
\[
 \|c-(b_i+a)\|^2-\|c-(b_i-a)\|^2
 =4 a\cdot(b_i-c)<0 .
\]
A lower omitted j similarly requires \(a\cdot(b_j-c)>0\). The two strict inequalities contradict \(a\cdot b_i\ge a\cdot b_j\), even at projection ties. Thus a missed ball touches omitted sites in at most one layer. Within either layer, translate it to the base stock and use safety of U or L. The five omissions are safe and \(\tau_3\le11\).

## Exact integer lower witness

Take \(a=(0,0,10000)\) and base sites in zero-based order
\[
\begin{array}{r|rrr}
i&b_x&b_y&b_z\\ \hline
0&9909&3215&-4493\\
1&-2198&16329&-2733\\
2&-14197&-14366&436\\
3&14258&8812&6047\\
4&-5029&23841&-18189\\
5&1841&6733&-61\\
6&33222&-3669&33483\\
7&-2952&6437&-1310
\end{array}
\]
List the eight upper sites then the eight lower sites. The explicit integer Cartesian stock is
\[
\begin{array}{r|rrr}
0&9909&3215&5507\\
1&-2198&16329&7267\\
2&-14197&-14366&10436\\
3&14258&8812&16047\\
4&-5029&23841&-8189\\
5&1841&6733&9939\\
6&33222&-3669&43483\\
7&-2952&6437&8690\\
8&9909&3215&-14493\\
9&-2198&16329&-12733\\
10&-14197&-14366&-9564\\
11&14258&8812&-3953\\
12&-5029&23841&-28189\\
13&1841&6733&-10061\\
14&33222&-3669&23483\\
15&-2952&6437&-11310
\end{array}
\]
All sixteen sites are distinct and rank is full.

The archived certificate provides **158 explicit strict rational Euclidean ball scores**, each with exactly three positive sites. A score is
\[
 A\cdot x+C-D\|x\|^2,\qquad D>0,
\]
with integer \(A,C,D\), representing center \(A/(2D)\) and squared radius \(C/D+\|A\|^2/(4D^2)>0\). All 2528 signs on the full sixteen-site stock are verified exactly in the independent audit. Every one of the \(\binom{16}{6}=8008\) six-sets contains one of these strict exact triples. Consequently no six-set is safe, and no larger safe omission set can exist either. Hence \(\tau_3\ge11\). This lower proof uses actual balls on the fixed stock, not only necessary combinatorial tests or heuristic trace survival.

The upper theorem already yields equality. As an entirely independent finite control, mask 4615 (bit zero denotes site 0) is a safe five for the same sample. For each of its ten candidate triples the certificate gives a signed affine relation \(w\) on at most five physical sites, positive coefficients only on that triple and negative only off it, with \(\sum_i w_i(1,p_i)=0\) and squared-norm residue \(\sum_i w_i\|p_i\|^2\ge0\). A strict exact triple score would have strictly positive sum against w, whereas its actual sum is minus that residue. This forbids each exact triple inside the five and, by shrinking any heavier missed ball, proves safety directly.

## Complete catalogue and rank controls

For additional completeness, enumerate all 560 triple targets by the independent affine-circuit criterion: a strict ball trace is forbidden iff some same-sign-supported affine circuit has nonnegative squared-norm residue. Each circuit is represented by a five-row rank-four relation with signed four-row cofactors, allowing zero entries for smaller support. The complete enumeration on this stock has:
- 1792 nonzero four-row affine determinants out of 1820;
- all 4368 five-subsets are rank four;
- all 4368 squared-norm residues are nonzero, so there are no five-point cospherical ties;
- 402 forbidden triple masks and 158 feasible ones, exactly the same 158 as the explicit ball witness bank;
- exactly 213 safe five-sets and no safe six-sets.

The 28 singular four-row determinants include the expected 28 mate parallelograms (one for each pair of base indices); the total counts imply there are no other singular four-sets. These coplanar parallelogram dependencies are handled by the complete circuit test and need not be perturbed away. Since the lower proof consists of finitely many strict witnesses, the six-set coverage persists under sufficiently small perturbations of the eight base coordinates and the translation vector. The restricted upper theorem continues to hold for those perturbed exact translation stocks, so the extremal value eleven is attained on an open set of the translated-pair parameter space, rather than only at an isolated arrangement.

## Replay and independent evidence

Run \`node construct.js > regenerated.json\` then \`node audit.js certificate.json\`.

The constructor builds physical balls by interpolating a sphere score at every affinely independent four-contact, then adds a small affine tie-breaking correction to select each desired three-site subset while retaining every strict off-contact sign. Since this stock has no fifth sphere contact, the four independent boundary values can all be perturbed independently. Its strict score witnesses cover all six-sets and it also generates the ten safe-five obstruction relations.

The independent auditor:
1. recomputes all 2528 exact ball signs and checks positive squared radius, then covers all 8008 six-sets directly;
2. verifies the ten safe-five relations by 40 homogeneous zero-coordinate sums and ten residue comparisons;
3. reconstructs the entire 560-target circuit catalogue via fraction-free Bareiss determinants of the homogeneous rows, checks all 4368 rank-four relations through 17472 homogeneous coordinate equalities, and computes each residue independently as a five-row paraboloid determinant;
4. checks exact equality of the actual sphere witness mask bank and the complete independent circuit-feasible mask bank, together with the safe-set counts.

The direct explicit ball coverage alone supplies the lower bound, and the general ordered theorem or independent finite safe-five relations each separately give the upper bound for this stock. No claim about an unrestricted twelve-hit candidate follows from the result.
