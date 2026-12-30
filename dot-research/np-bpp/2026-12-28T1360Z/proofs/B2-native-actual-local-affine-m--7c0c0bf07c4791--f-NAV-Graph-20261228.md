# Actual local affine menus: bounded support independence gives exact prefix acquisition

NAV, with Graph's pair-saturation/shattering-count antecedent. Frozen 2026-12-28. Analytic only; no inventory acquisition, raw replay or target oracle. This is a measured local menu acquisition theorem, not a universal small-menu theorem.

## 1. Verified actual affine bit chart and support bank

A local block has an exact affine parametrization by independent actual Boolean representative readouts \(x_1,\ldots,x_k\). For each other actual scalar readout its affine expression is known over the rationals:
\[
y_i(x)=c_i+\sum_{j\in S_i}a_{ij}x_j,\qquad a_{ij}\ne0.
\]
A rationally scaled representative is interpreted using its verified affine Boolean states, not presumed to be an actual physical bit. Here the chart is already reparametrized by those states, so their values are ordinary 0/1. A complete local menu consists of all \(x\in\{0,1\}^k\) for which every designated actual material readout is 0 or 1, and all other expressly designated local table conditions hold. The latter have explicitly verified bit scopes; exact evaluation of a fully determined condition is polynomial in the input table/description size. Nothing here assumes that a local affine chart or complete block partition can always be found.

For every actual affine readout with \(|S_i|\ge2\), some Boolean pattern on its own support is impossible. Indeed, fix the other bits and choose two nonzero coefficients \(a,b\). The four readout values are \(c,c+a,c+b,c+a+b\). If all are in \(\{0,1\}\), the first three and \(a,b\ne0\) force \(c\in\{0,1\}\), \(a=b=1-2c\), and \(c+a+b\notin\{0,1\}\). Contradiction. This argument works with arbitrary signs, rational coefficients and offsets; it is not an unproved monotonicity assumption.

Make a hypergraph \(\mathcal H\) on the actual \(k\) basis bits with an edge \(S_i\) for each such readout. One may add the actual scope of any additional local condition with a verified forbidden pattern. For a general table this means a genuinely excluded pattern on its complete scope, not merely an excluded endpoint value after imposing unrelated constraints. Singletons may be included if forced. An independent set in \(\mathcal H\) is a subset containing no entire hyperedge. All supports are computed exactly from the verified affine expressions and actual table scopes. Constant conditions with no variables are tested at the outset; a failed constant gives an empty menu.

This support bank uses only necessary truth conditions. Extra conditions can reduce the feasible menu further and do not weaken the bound below.

## 2. Strong prefix bound and exact enumeration

Fix any order of the basis bits. For the prefix \(P_s=\{1,\ldots,s\}\), let \(\mathcal F_s\) be the family of assignments on these bits satisfying every local condition whose actual scope lies wholly within \(P_s\). This is NOT an existential projection of the global solutions: a prefix can be locally consistent but have no extension, and no SAT feasibility call is made.

Identify an assignment with its subset of selected bits. A set \(T\subseteq P_s\) is shattered by \(\mathcal F_s\) if all \(2^{|T|}\) restrictions occur. If it contained an edge \(S\in\mathcal H\), that entire support would already be exposed, and its certified forbidden pattern would be absent from the projections. Thus every shattered set is independent in \(\mathcal H[P_s]\).

We use the exact elementary shattering-count inequality \(|\mathcal F|\le|\operatorname{Sh}(\mathcal F)|\). For completeness, induct on the number of coordinates. Split \(\mathcal F\) into projected families \(\mathcal F_0,\mathcal F_1\) according to the last bit. Then
\[
|\mathcal F|=|\mathcal F_0\cup\mathcal F_1|+|\mathcal F_0\cap\mathcal F_1|.
\]
Every shattered set of the union is shattered by \(\mathcal F\), without the last coordinate. Every shattered set of the intersection, augmented by the last coordinate, is shattered by \(\mathcal F\). These two collections are disjoint; induction proves the inequality (including the empty family). This is the elementary Sauer--Shelah shattering-count argument, not a new combinatorial inequality.

Let \(I(\mathcal H[P_s])\) denote the number of independent subsets of the induced support hypergraph. It follows that
\[
|\mathcal F_s|\le I(\mathcal H[P_s])\le I(\mathcal H).
\]
The second inequality holds because leaving all other coordinates absent preserves independence. In particular if \(\alpha(\mathcal H)\le d\), then
\[
|\mathcal F_s|\le\sum_{j=0}^d\binom{s}{j}\le \sum_{j=0}^d\binom{k}{j}.
\]
This gives a uniform bound at EVERY prefix, not just on the final number of extendible solutions. Bounding only the number of global solutions would not justify prefix enumeration.

Algorithm: start with the single empty assignment (or no assignment if a constant condition fails). Extend each retained prefix in both ways. Test every newly fully exposed constraint, retaining exactly those satisfying the tests. Induction proves that the retained list is precisely \(\mathcal F_s\). At the final prefix all actual local conditions have been tested; the list is the complete local Boolean menu, with exact affine values of all actual readouts.

With rational coefficients of input bit size \(B\), a fully exposed readout evaluation is an exact rational sum of at most \(k\) terms; its bit size is polynomial in \(k,B\). A local table test is exact as stipulated. If \(M=I(\mathcal H)\), at most \(2kM\) attempted prefixes are examined. Thus the complete list can be acquired in \(M\operatorname{poly}(\mathrm{input})\) bit time, or \(k^{O(d)}\operatorname{poly}(\mathrm{input})\) when \(\alpha\le d\). No SAT oracle, fractional distribution, or supplied feasible reference is required. Empty final menu is a valid NO certificate for this complete local block; an early cut at a time cap is UNKNOWN.

## 3. Mechanical measured tests and sharper count variants

A bound \(\alpha\le d\) can be verified directly by checking that every \((d+1)\)-subset contains an actual support hyperedge. If \(k\le d\) the claim is vacuous. This test itself costs \(k^{O(d+1)}\operatorname{poly}(\mathrm{input})\), in agreement with the solver bound (the extra factor \(k\) harmless also at \(d=0\)). For fixed \(d\) the whole acquisition is polynomial. For \(d=O(\log N)\) and input size polynomial in \(N\) it is quasipolynomial. No such general bound on \(d\) is implied by the B2 promise.

More directly, any desired count cap \(M_0\) can be checked by enumerating the independent subsets of the actual hypergraph (ordered incremental additions, checking each proposed addition for an entire edge). Stop after \(M_0+1\) distinct sets. The downward-closed property ensures that the recursively expanded nodes are independent and the complete count is obtained in \(M_0\operatorname{poly}(\mathrm{input})\) time when the cap is met: at most \(k\) proposed additions per expanded node. If the support count exceeds the cap, the actual truth-prefix algorithm can still be tried under its own cap; it may be far smaller. A failed cap is not a structural NO.

Graph's earlier pair-saturation result is the \(d=1\) case when every basis pair is itself a certified forbidden support. The present argument generalizes it to arbitrary support sizes and multiple independent groups, without using 2SAT to generate prefixes.

For example let \(G\) be the graph of actual two-element supports and \(\overline G\) its complement. Every independent set of the full support hypergraph is a clique of \(\overline G\). If the measured degeneracy of \(\overline G\) is at most \(b\), a degeneracy order assigns every nonempty clique to its earliest vertex and a subset of at most \(b\) later neighbors. Hence \(M\le1+k\,2^b\), even if the crude independence-size bound is much weaker. This order is acquired by successively removing a vertex of minimum degree. One may also use a supplied or mechanically verified partition of the actual support-pair graph into cliques: a feasible independent subset chooses at most one vertex per clique. These are alternate measured certificates, not claims about typical instances.

## 4. Strict analytic local control with a high-support cross interaction

For \(n\ge2\), use two sets \(a_1,\ldots,a_n\) and \(b_1,\ldots,b_n\) of actual independent Boolean readouts. Include the actual pair sums within each group, and no cross pair sum. Include also the single cross affine readout
\[
q=a_1+a_2+b_1.
\]
Every sum must be Boolean. The pair support bank is two disjoint \(n\)-cliques; the cross support \(\{a_1,a_2,b_1\}\) creates no additional independent-set restriction (it already contains a forbidden pair). Thus \(\alpha=2\) and exactly \((n+1)^2\) independent subsets remain. Truth conditions require at most one selected bit within each group; the cross readout removes precisely the two choices \((a_1,b_1)\) and \((a_2,b_1)\). The full projected menu has \((n+1)^2-2\) states. Its projection on a pair \(a_i,b_j\) with \(j\ne1\) is all four choices, so VC dimension really is two. It is not a \(d=1\) panel, and the complete menu is not a product of its two group menus (each of the individual states appears, but those two combinations do not).

These are realized by ordinary positive proper logical exact-one rows, not just an abstract truth table. Introduce common \(f\) and fresh \(u,v,w,z\) with rows \((f,u,v),(u,v,w),(f,w,z)\). Subtraction gives \(w=f\), then \(2f+z=1\); Boolean feasibility forces \(f=0,z=1,w=0,u+v=1\). For each within-group pair \(x,x'\), introduce fresh \(s,\bar s\) and rows \((x,x',\bar s),(s,\bar s,f)\). At \(f=0\) these give \(s=x+x'\) and \(\bar s=1-s\). For \(q\), use fresh \(q,\bar q\) and rows \((s_{a_1a_2},b_1,\bar q),(q,\bar q,f)\). The force sector has an independent private choice \(u=0,v=1\) or \(u=1,v=0\); it does not alter the counted projected menu.

Every displayed logical row has three distinct labels, is different from the others, and the incidence inventory is connected via \(f\). There are \(2n+4\binom n2+7=2n^2+7\) labels and \(4\binom n2+5=2n(n-1)+5\) rows. The three force rows have rank 3 over both the reals and GF(2) (the third alone contains \(z\); after it the second alone contains \(w\); finally the first is nonzero); each added sum/complement pair contributes two triangular pivots in its fresh labels over both fields, in order of introduction. Consequently the complete unpinned real affine chart has \(2n+2\) free coordinates; imposing the certifiably necessary Boolean pin \(f=0\) leaves \(2n+1\), of which one is the independent force choice. Eliminating the private force choice and projecting to the actual \(a,b\) basis gives exactly the chart above. In particular no hidden real relation among the basis bits is assumed.

This is a symbolic positive logical control; it does not claim a raw cubic/log-girth carrier, bounded maximum degree, or a hard NP instance. Its point is a strict \(O(n^2)\) local acquisition with a true cross relation, not an inventory experiment.

## 5. Use after acquisition

The acquired local states and corresponding actual scalar values can be projected to any designated interface, with duplicate interface states deduplicated and a witness retained per state. Exact local projection truth, two-state affine readout range, majority closure, and the prior tolerant cap2 constraints can then be checked on this explicit bank. If using the local block in a global product/generalized factor procedure, actual shared coordinate equality and every retained cross owner condition must still be enforced; the small local bank does not by itself supply a small global interface width, small cross risk, or an exact tree decomposition.

This theorem removes the previously supplied exponential local-menu input assumption on a verified support-count subclass. It does not acquire the initial affine factorization, guarantee low density or small independence for raw high-girth B2, or prove a general quasipolynomial/polynomial algorithm. No raw experiment was made.
