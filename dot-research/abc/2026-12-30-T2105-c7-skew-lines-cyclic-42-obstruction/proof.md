# Global skew-line obstruction for true three-column Latin ball rosters

## Statement

Consider three sets of seven distinct physical sites \(A_i,B_j,C_k\in\mathbb R^3\). A request triple is given by a Latin square (each A,B pair has exactly one C symbol, and each symbol gives a perfect matching of A and B). A request is realizable when an ordinary Euclidean open ball contains exactly its three labels among the full 21-site stock.

If the A and B columns lie on two fixed skew affine lines, while **the C column is arbitrary**, then at most 45 of the 49 requests of any Latin square are realizable. For the cyclic request \(C_{4(i+j)\bmod7}\) the necessary combinatorial constraints give the stronger bound **at most 42 of 49**, as proved by exact finite replay below. This is uniform over the locations, spacings, and orders of both line stocks and over the third column. It complements earlier intersecting-line and parallel-line obstructions; it does not impose a bound below 49 for unrestricted noncollinear columns.

## 1. Homogeneous decomposition from two skew lines

Write \(\widehat P=(1,P)\in\mathbb R^4\). The homogenizations of the A and B affine lines span two-dimensional vector subspaces \(U_A,U_B\). Because the affine lines are skew (noncoplanar and disjoint, not parallel), their projective lines are disjoint: \(U_A\cap U_B=\{0\}\). To verify this directly, a nonzero common vector with first coordinate nonzero would normalize to an intersection of the physical lines, whereas one with first coordinate zero would give their common direction and hence parallel coplanar lines. Thus \(U_A\oplus U_B=\mathbb R^4\).

For each fixed C-site write its unique decomposition
\[
\widehat C=u+v,\quad u\in U_A,\quad v\in U_B,
\]
and let q be the first coordinate of u, so the first coordinate of v is \(1-q\). If neither is zero, this gives unique projected points \(A^*,B^*\) on the two affine lines with
\[
C=q A^*+(1-q)B^*.
\]
The projected points need not be within either site's convex hull; either coefficient can be negative, but not both.

We may assume the generic conditions \(q\notin\{0,1\}\), \(A^*\ne A_i\) for every i, and \(B^*\ne B_j\) for every j. This loses no realizable requests: for a finite set of open-ball witnesses, shrink each radius sufficiently little that all selected points remain strictly inside and all outsiders are strictly outside. The minimum power-sign slack across these finitely many witnesses is then positive. A sufficiently small perturbation of each C-site (without moving A or B) preserves all of these signs. The forbidden conditions are finitely many proper affine hyperplanes: q is an affine function taking 1 on the A-line and 0 on the B-line; the condition \(u\in\mathbb R\widehat A_i\) is one linear condition on the two-dimensional U_A component, proper because any different A-site avoids it; likewise for B. Their union has no interior. We can therefore choose nearby generic C-sites preserving all realized requests, including all 49 if that had been possible. No perturbation of the two skew line supports is necessary.

## 2. Conflict rectangle for each request

Put the A-sites in increasing physical parameter order on the A-line, and the B-sites in increasing parameter order on the B-line. At a fixed C-site, fix a request \(T=\{A_i,B_j,C_k\}\). For another index \(i'\ne i\), express the A-part of C in the basis of the two A-points:
\[
q A^*=\alpha A_i+\beta A_{i'},\qquad \alpha+\beta=q.
\]
This is an equality of affine combinations with fixed total coefficient q (equivalently in homogeneous coordinates). Define \(D_A(i)\) to contain all indices \(i'\ne i\) with \(\alpha<0,\beta>0\). Define \(D_B(j)\) similarly by \( (1-q)B^*=\gamma B_j+\delta B_{j'}\) with \(\gamma<0,\delta>0\).

For positive q, the elementary two-site interpolation formula shows that \(D_A(i)\) consists exactly of points strictly between \(A_i\) and \(A^*\) in physical line parameter: if \(a_i<a_{i'}\), the coefficients are
\[
\alpha=q(a_{i'}-a^*)/(a_{i'}-a_i),\qquad
\beta=q(a^*-a_i)/(a_{i'}-a_i).
\]
Both required signs mean \(a_i<a_{i'}<a^*\); the reverse order has the symmetric statement. For negative q the signs reverse in the normalized weights, so \(D_A(i)\) instead consists exactly of the points on the opposite side of \(A_i\) from \(A^*\), farther away in line order. The same description holds for B with coefficient \(1-q\).

Each relation \(i\to i'\) in one column is therefore the union of two disjoint transitive chains on the two sides of the projected C-site, with arrows toward the gap for positive coefficient, away for negative coefficient. A gap after p of the seven ordered sites has chain lengths \(p,7-p\), even when the projected point lies outside the stock (p=0 or 7). There are eight gap positions in each column and only three possible sign pairs, \((+,+),(-,+),(+,-)\).

For every \((i',j')\in D_A(i)\times D_B(j)\), the four coefficients have the specified strict signs and
\[
C_k=\alpha A_i+\beta A_{i'}+\gamma B_j+\delta B_{j'},\quad
\alpha+\beta+\gamma+\delta=1.
\]
Rearranging,
\[
C_k-\alpha A_i-\gamma B_j=\beta A_{i'}+\delta B_{j'} .
\]
Both sides have positive coefficients with common total \(1-\alpha-\gamma=\beta+\delta>0\). Dividing produces an actual point in
\[
\operatorname{conv}\{A_i,B_j,C_k\}\ \cap\
\operatorname{conv}\{A_{i'},B_{j'}\}.
\]
The other request \(T'=\{A_{i'},B_{j'},C_{k'}\}\) is disjoint from T whenever \(k'\ne k\). Two distinct ordinary balls realizing disjoint triples would give strict affine separation of these two convex hulls: subtract their monic power functions
\[
(\|x-c_T\|^2-r_T^2)-(\|x-c_{T'}\|^2-r_{T'}^2).
\]
The quadratic terms cancel; on T this affine function is strictly negative and on \(T'\) strictly positive. The physical convex intersection just obtained is therefore impossible when both requests are realized. Thus whenever T is realized, every cell \((i',j')\) in its conflict rectangle must be missing **unless it has the same Latin symbol k**. This exclusion applies regardless of how either ball is chosen.

## 3. Any Latin square: 4 forced missing cells from a complete symbol

A *complete symbol* k means all seven requests with C_k are realized. They form a perfect matching \(j=\pi(i)\). For that symbol's chain relations, its forced missing cells are precisely the necessary set
\[
U(\pi)=\bigcup_i\bigl(D_A(i)\times D_B(\pi(i))\bigr)
\ \setminus\ \{(i,\pi(i)):1\le i\le7\}.
\]
(The word “precisely” refers to this particular conflict-rectangle necessity, not to every possible geometric obstruction.)

Up to independent relabeling of the orders inside each column, the relation can be written as the forward arrows of two disjoint chains of lengths \(p,7-p\); the orientation sign only reverses suitable chains and does not change this description. The full range of possible matchings remains all \(7!\) permutations after such relabeling. It suffices to enumerate \(p,q=0,1,2,3\) (swapping the chains does not change the set of possibilities) and all 5040 matching permutations. The exact minimum \(|U|\) in each of the 16 cases is
\[
\begin{pmatrix}
15&10&10&10\\
10&6&6&6\\
10&6&4&4\\
10&6&4&4
\end{pmatrix}.
\]
The independently replayable complete enumeration uses set unions of 49-bit masks, no numerical geometry; an explicit minimum mask and witness matching are included in its results. Thus every complete symbol forces at least four missing cells of other symbols. If there were at most three missing requests overall, there would be at least one complete symbol among the seven, contradiction. At most 45 of 49 can be realized for **any** order-seven Latin square.

## 4. Stronger cyclic bound via a common missing-cell inventory

For the specified cyclic roster, use labels \(i,j,k\in\mathbb Z/7\), with \(i+j=2k\). The simultaneous nonzero affine relabeling
\[
i'=a i+b,\quad j'=a j+c,\quad k'=a k+4(b+c),\qquad a\ne0
\]
preserves the cyclic Latin table. Thus without loss of generality the increasing A-line order has first two labels 0,1 (choose a,b) and the increasing B-line order has first label 0 (choose c). There are exactly \(5!\cdot6!=86,400\) normalized order pairs. For any such order pair the seven perfect matchings \(\pi_k\), in line-position coordinates, are determined by the displayed Latin equation.

Unlike §3 we now keep the fixed line orders across all seven symbols. Each symbol C_k can independently have any of the 192 gap/sign modes from §2; this relaxation only enlarges the possible rosters. For a matching \(\pi\) and a mode, compute one 49-bit conflict rectangle \(R_i\) for each of its seven cells, and mask off all cells of the same symbol. If M denotes a proposed common missing set, the necessary condition for this mode is
\[
(i,\pi(i))\notin M\quad\Longrightarrow\quad
R_i\setminus\{(r,\pi(r)):1\le r\le7\}\subseteq M
\quad\text{for every }i.
\]
A symbol is compatible with M if at least one of its 192 modes satisfies all seven implications. Every actual stock with exactly that missing set must pass compatibility for every symbol, since its physical gap/sign mode is among these.

**Four missing.** At least three symbols are complete. For a complete symbol the forced union U has size at least four by §3, so if M has size four then necessarily \(U=M\). Precompute, for every permutation \(\pi\), all forced masks U of size at most six over the 192 modes. For each of the 86,400 normalized order pairs, count whether some size-four mask occurs in the complete-symbol lists of at least three of its seven matchings. None do. Thus four missing is impossible.

**Five missing.** At least two symbols k,l are complete. Choose one complete-symbol mask from each of their lists, with size at most five. Their union must have size at most five and avoid both symbol matchings. If the union has size five it is the candidate M; if size four, extend by every one of the remaining cells outside both complete symbol matchings. (By §3 no smaller union is possible.) Deduplicate the masks for each normalized order pair, then test full seven-symbol compatibility as above. This covers every hypothetical missing set of size five: it has two complete symbols, both actual complete modes occur in the lists, and their forced union is contained in M. Precisely 422 order pairs admit any such two-complete-symbol preliminary mask, yielding 4,324 distinct candidate masks in their respective order pairs. All candidates fail the seven-symbol compatibility test; the exact replay tests 1,045,650 modes before first failures, with no unresolved/capped cases.

Consequently fewer than six missing requests are impossible for the cyclic arrangement on two skew line columns. We next rule out six as well.

## 5. Six missing: complete-symbol seed and exact monotone cover search

For each matching \(\pi\) and each mode, let S be its seven-cell matching mask and \(R_i\) the conflict rectangle after removing S. For any subset K of its seven matching rows that we intend to keep, form a required missing mask
\[
W=(S\setminus K)\ \cup\ \bigcup_{i\in K}R_i.
\]
The matching has a compatible mode at a proposed missing set M **if and only if** at least one of its required masks W is contained in M. In one direction, for a compatible mode choose K to be the rows actually retained, so every part of W is missing. Conversely, if \(W\subseteq M\), every row not missing is in K, and all its conflicts are missing by the definition of W. This also proves monotonicity in M.

Generate these W masks for all 192 modes and all 127 nonempty subsets K for every one of the 5040 possible matchings (the empty K itself deletes seven cells and cannot contribute to a budget of six). Discard masks larger than six and discard any mask containing another surviving required mask: only inclusion-minimal masks are needed by the equivalence. Simultaneously generate the complete-symbol masks (K=S) of size at most six, keeping their inclusion-minimal subfamily separately. This gives 19,356 distinct raw complete masks in aggregate (18,420 after inclusion minimization), and 509,028 minimal required masks in aggregate. The enumeration covers 967,680 modes and 122,895,360 mode/kept-subset choices, all with literal 49-bit integer operations.

Suppose a cyclic roster with at most six missing requests exists. It has a complete symbol k, whose actual mode forces one of the enumerated complete masks U of size at most six. An inclusion-minimal enumerated complete mask is also contained in M. Thus we may seed a recursive search with that U and forbid adding cells of matching k, since it remains complete.

At a current missing mask M (initially U), for each other symbol test whether it contains some one of its precomputed minimal required masks. If all tests pass, the necessary conditions are compatible. If a symbol fails, every valid extension \(M^*\supseteq M\) of size at most six avoiding matching k must contain some one of its required masks C. It therefore contains the proposed next state \(M\cup C\). Enumerate all such unions under the same size and forbidden-matching restrictions, deleting duplicates and strict supersets (a smaller union can later be extended; no valid solution is lost). If there is no union, reject the branch. Otherwise descend on these masks; each step strictly increases M, so this is finite with no arbitrary cap. If several symbols fail, choosing the one with the fewest extension masks is merely a deterministic search-order heuristic with no effect on completeness.

Enumerate all 86,400 normalized line-order pairs and every eligible complete-symbol seed. This native antichain checker tests 2,210,400 seeds, 2,369,936 missing-mask states and 327,403,028 required-mask containment/extension tests (159,536 actual extension branches). It finds **zero compatible missing sets of size at most six**. As a genuinely separate control, the direct mode-based recursion, without precomputed required-mask antichains, starts from every raw complete mask and at each failed symbol branches within a candidate mode on deleting its source row or adding all its offsymbol conflict targets. It checks 2,322,720 seeds, 3,801,184 states, 586,875,296 compatibility-mode tests and 105,789,724 mode-extension attempts, likewise with zero passes and no cap. Both counts are recorded; the self-contained native antichain replay suffices for the result.

Thus for the cyclic Latin request table, **at least seven requests are missing**, proving the upper bound \(42/49\) within the two-skew-line class.

## 6. Scope and implications

The exact search checks only necessary geometric conflicts, so any incompatibility proves impossibility; if an abstract mask passes it would not assert physical realizability. The skew-line decomposition comes from the true physical affine geometry, and the contradiction from two actual ordinary-ball witnesses. Neither simple nearest-column winners nor a bare sign-rank model is used. In particular the result does not exclude a full roster when all three columns are genuinely noncollinear; the general free 48/49 extreme remains separate.

The construction may also be used as a robust near-line certificate: if two columns can be moved onto distinct skew lines without losing the strict signs of all the realized open balls, then the same numerical bound applies. For a physical site perturbation of length at most \(\eta\), its signed squared-distance power for a fixed witness becomes different by at most \(2\|P-c\|\eta+\eta^2\), so a uniform positive margin larger than these changes suffices. This is an explicit margin criterion, not a universal bound for arbitrary nearly collinear stocks.
