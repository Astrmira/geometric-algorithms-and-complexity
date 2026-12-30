# C7: simultaneous quadratic gluing for compatible two DS2 forests

## Theorem

Let a DS(3) word \(W=L\,R\) consist of two DS(2) words, each with its own laminar forest of first-to-last occurrence spans. A root component is all labels in the span subtree of one maximal span. Assume **compatible roots**: for each common-label ancestor-descendant pair in either forest, the two labels lie in distinct root components of the other forest. Equivalently each intersection of a left root component and a right root component contains no ancestor-descendant pair of either forest, considering only labels present in both. Then \(W\) has a strict sampled lower envelope of rational cubics. The two bands may be placed arbitrarily close to any two prescribed increasing rational centers. For fixed centers the construction has logarithmic bit length on adjacent-distinct words.

This strictly extends the DS2-plus-permutation theorem; both sides may have arbitrarily many repeated occurrences. It does not cover arbitrary two DS2 words: for example \(L=ABAZN,\ R=ZABZN\) has DS(3), both sides DS(2), but \(A\) contains \(B\) on the left while both are in the \(Z\)-root component on the right. This is outside the sufficient criterion, not a counterexample to cubic realizability.

## 1. Completion of missing labels

A DS(2) word has a laminar span forest: distinct label spans are either disjoint or properly nested; a crossing gives the forbidden \(ABAB\). If a label's span contains another label's span, the latter lies between consecutive occurrences of the ancestor; hence the projection on the pair is \(ABA\) with the ancestor \(A\) outside. A repeated ancestor occurrence inside the descendant span would already produce \(ABAB\).

For common labels \(A,B\), if \(A\) contains \(B\) on the left, their right projection must be the two-run \(AB\): appending \(BA\), \(ABA\) or \(BAB\) to \(ABA\) would produce at least five alternating runs. Likewise if \(A\) contains \(B\) on the right, the left projection must be \(BA\). Under the compatible-root hypothesis these disjoint projected orders are also the corresponding root-component orders.

We can complete both forests by inserting singleton root blocks for labels absent from the side. For the right forest, keep a chain specifying the existing root-component order and add one node for each label appearing only on the left. For every left ancestor-before-descendant relation \(A\to B\), demand that the respective right component of \(A\) precede that of \(B\); a missing label is regarded as its new singleton component. If both labels already appear on the right, the two components are distinct by compatibility and correctly ordered as above. Any directed path of these added edges between existing right components, via only new singleton nodes in between, represents a transitive ancestor relation on the left: at every singleton node the entering and leaving labels are the same. Its endpoints are therefore distinct correctly ordered old right components. A cycle without an old component is impossible by the strict ancestor order. A cycle with old components is impossible because every such path between them, and every old chain edge, goes forward in the old component order. Thus the graph is acyclic. A topological order inserts all missing singleton roots into the right word while maintaining the full contents and ordering of its original roots.

Symmetrically complete the left forest by inserting singleton roots for right-only labels in the order required by the reversed right ancestor relations (child before ancestor on the left). The same argument applies. This preserves both DS(2) conditions and gives two words \(L^*,R^*\) on the full common alphabet, with compatible roots and the required intercomponent ancestor orders. All extra samples can later be omitted.

## 2. Two simultaneous root-line banks

Use local sample coordinates \(s=(h+1)/(|L^*|+1)\) on the left band and \(u=(h+1)/(|R^*|+1)\) on the right band. The final global time will be near centers 0 and 1, respectively.

Index the left roots in span order and assign them distinct decreasing integers \(b_C\) (e.g. \(0,-1,-2,\ldots\)); index the right roots in span order and assign decreasing integers \(a_D\). For each label \(i\), let \(b_i=b_{C(i)}\), \(a_i=a_{D(i)}\) be the two root slopes. Choose root-line intercepts \(h^L_{C(i)},h^R_{D(i)}\) giving strict root winners in both bands at every designated sample in their root span. Explicitly prescribe adjacent intersections halfway between the last sample of one root span and the first of the next; choose the first intercept zero and use the corresponding consecutive line equality to obtain the subsequent intercepts. All adjacent slope jumps have size one. The minimum strict root-line gap on each side is at least the reciprocal of twice its sample denominator, by telescoping adjacent comparisons.

The preliminary common-shape cubic for label \(i\) is
\[
 Q_i(t)=a_i\,t^2(t-1)+b_i\,t(t-1)^2 .
\]
At the left band \(t=\delta s\), its first two scaled coefficient orders are \(\delta b_i s+\delta^2(-a_i-2b_i)s^2\). At the right band \(t=1+\delta u\) they are \(\delta a_i u+\delta^2(2a_i+b_i)u^2\). This simultaneously provides the required root-line slopes and the two internal quadratic curvature profiles
\[
 \alpha_i^L=-a_i-2b_i,\qquad \alpha_i^R=2a_i+b_i.
\]
For \(A\) a left ancestor of \(B\), they have the same left slope \(b\), but distinct right root components with \(A\)'s component preceding \(B\)'s. Thus \(a_A>a_B\), so \(\alpha_A^L<\alpha_B^L\). Likewise for \(A\) a right ancestor of \(B\), the two labels have the same \(a\) but \(B\)'s left component precedes \(A\)'s, so \(\alpha_A^R<\alpha_B^R\). This is exactly where root compatibility is needed; negative curvatures and equal curvatures of incomparable labels pose no problem.

## 3. Internal quadratic banks

For each individual left root, construct quadratics on all labels in that root component with the prescribed leading coefficients \(\alpha_i^L\), giving their required strict winner samples within the root's span. Use the nested-well construction from c7-ds2-block-permutation-cubics (recalled here for a single root): take the root polynomial to be \(\alpha_{\rm root}s^2\); for each child \(i\) of parent \(p\), set
\[
 q_i^L(s)=q_p^L(s)+(\alpha_i^L-\alpha_p^L)((s-c_i)^2-r_i^2),
\]
where \(c_i,r_i\) are the midpoint and half-width of its span interval with boundaries half a sample gap before first and after last. Then the added well is strictly negative at the samples within the child span and positive outside. Comparing an ancestor or a different subtree gives a sum of the appropriate signed wells, and the root is common, so all unique winners within the component are exactly prescribed. Repeat independently on the right. Denote the resulting internal quadratics by
\[
 q_i^L(s)=\alpha_i^L s^2+\beta_i^L s+\gamma_i^L,\qquad
 q_i^R(u)=\alpha_i^R u^2+\beta_i^R u+\gamma_i^R .
\]
All are rational. Well differences have minimum nonzero sample magnitude at least \(1/[4(m+1)^2]\) on a side of length \(m\), since curvature increases are positive integers and both distances to the two interval boundaries are at least half a sample gap. Summing their same-sign comparisons preserves that lower bound for any strict within-root sample winner gap. This lemma only needs strictly increasing curvature along ancestor pairs; incomparable equality is harmless.

## 4. Real cubic Hermite correction

Choose a cubic \(B_i(t)\) by its four Hermite data
\[
 B_i(0)=h_i^L,\quad B_i'(0)=\beta_i^L,\quad B_i(1)=h_i^R,\quad B_i'(1)=\beta_i^R .
\]
Such a cubic always exists over the rationals: its coefficients in increasing order of powers are
\[
 h_i^L,\quad\beta_i^L,\quad
 3(h_i^R-h_i^L)-2\beta_i^L-\beta_i^R,\quad
 2(h_i^L-h_i^R)+\beta_i^L+\beta_i^R.
\]
Choose also the linear \(C_i(t)=\gamma_i^L+t(\gamma_i^R-\gamma_i^L)\). The actual polynomial is
\[
 P_i(t)=Q_i(t)+\delta B_i(t)+\delta^2 C_i(t).
\]
At left sample \(t=\delta s\) it satisfies
\[
 P_i(\delta s)=\delta(b_i s+h_i^L)+\delta^2 q_i^L(s)+O(\delta^3).
\]
At right sample \(t=1+\delta u\) it satisfies
\[
 P_i(1+\delta u)=\delta(a_i u+h_i^R)+\delta^2 q_i^R(u)+O(\delta^3).
\]
Hence, for any comparing label in a different root component, the leading root-line gap of order \(\delta\) gives strict separation; if it is in the same root component, the leading line cancels and the next-order internal quadratic gap provides strict separation. All the gaps are strictly positive on the respective finite sample banks, so a common sufficiently small positive rational \(\delta\) makes every comparison strict. This is a single bank of actual global cubics, not a piecewise-polynomial model. Deleting the extra completed sample positions preserves the original word.

One may give explicit finite numerical precision. Let \(M\ge1\) bound all coefficients of the preliminary \(Q_i,B_i,C_i\); let \(\gamma\le1\) be bounded above by every strict root-line gap and every strict within-root quadratic winner gap on the two sample banks, ignoring empty collections. All local sample arguments lie in \((0,1)\). Taylor expansion of these cubics at 0 or 1 bounds the \(\delta^3\) remainder in either display by \(10M\delta^3\) for \(\delta<1\); the \(\delta^2\) coefficients are bounded by \(15M\) in value on these bands. In particular \(\delta=1/\lceil\max(4,1000M/\gamma)\rceil\) suffices: even two such error terms cannot close an internal gap of order \(\delta^2\gamma\), and the \(\delta^2\) terms and remainders cannot close a root gap of order \(\delta\gamma\). The bands are disjoint. The root slopes/curvatures are integers of \(O(n)\) magnitude. The root intercepts and all well parameters have common polynomial denominator and polynomial magnitude; along a nested path the curvature differences telescope. The interpolating \(B_i,C_i\) retain polynomial magnitude and common polynomial denominator. Both DS2 lengths are \(O(n)\) for adjacent-distinct words, so the explicit scale and all sample/polynomial coefficients have \(O(\log(n+1))\) bits. An affine change of time realizes any two distinct prescribed rational centers; further shrinking \(\delta\) fits arbitrarily small neighborhoods.

The same two-band clone substitution follows exactly as in the previous DS2-plus-permutation result: if \(p_X\) was the old winner at the two centers, use fresh \(p_X+\epsilon P_i\) with sufficiently small positive rational \(\epsilon\), retain all outside strict samples, and remove the old curve \(X\).

## 5. Controls and scope

The independent check.py enumerates canonical DS3 words through four labels and every cut where both blocks are DS2. It tests the root compatibility criterion, constructs both singleton completions with root-component topological insertion, verifies the resulting DS3 and compatibility independently, computes both internal quadratic/line score banks, solves the actual global cubics and tests exact homogeneous integer power comparisons at every sample. The unsupported cuts are counted and are not labeled impossible. Additional stock is a family with two sides containing many repeated labels: left root \(A_i\) contains several \(X_{ij}\) children; right root \(D_j\) contains several \(X_{ij}\) children; \(A_i\) is a singleton on the right and \(D_j\) a singleton on the left. This is compatible for all sizes, has arbitrary independent child permutations, and deleting differently chosen labels in each side supplies missing-occupancy controls. The companion program checks every DS condition and uses strict rational cubic evaluation, not just the combinatorial construction.

As with the other weak cubic theorems, an insertion-maximal covered word has a literal whole-axis realization by the earlier maximal weak-to-literal theorem. No analogous claim is made for arbitrary two-DS2 blocks containing a same-opposite-root nested pair.
