# C7: canonical clock collapse and generic switch-equality rigidity

This packet concerns actual switch times, not the sampled observation problem and not free switch times. It builds on the preceding exact fixed-clock conic representation, but the following rank result is independent of polynomial nonnegativity.

## 1. Canonical finest physical quotient at any fixed clock

Fix a word \(W=w_0\cdots w_{L-1}\) with distinct neighboring labels, and ordered real switch times as in the fixed-clock theorem. Work with appearing labels only. Let \(C\) be the closed convex cone of polynomial coefficient collections of degree at most \(d\) satisfying
\[
 p_{w_i}(t)\ge p_b(t)\quad\text{for every rival }b\text{ and every } t\in\overline I_i .
\]
This cone always contains zero. The intervals are the same as in the fixed-clock theorem, with both closed rays, or the whole line if appropriate. Its definition allows tied polynomials; no nonzero comparison requirement is made yet.

Choose any point \(p^*\) in the relative interior of \(C\). A nonnegative linear functional \(h\) on \(C\) is strictly positive at \(p^*\) unless it vanishes on all of \(C\). Indeed if \(h\) is positive at some \(y\in C\), relative interior means \(p^*-\epsilon(y-p^*)\in C\) for sufficiently small positive \(\epsilon\). Hence \(h(p^*)=0\) would contradict nonnegativity.

Apply this to \(h(p)=p_{w_i}(t)-p_b(t)\) for any individual \(t\in\overline I_i\). Thus the entire zero set of the difference of \(p^*\) on the designated closed run equals the intersection of the zero sets of the corresponding differences over every \(p\in C\). This is simultaneous over all real times; it does not require choosing a finite test set of times or a generic point avoiding uncountably many hyperplanes.

Moreover, at any universal zero, the multiplicity in the comparison of \(p^*\) equals the least possible multiplicity among comparisons in \(C\) (multiplicity infinity for the identically zero polynomial). If this minimum is finite \(m\), every lower-order Taylor coefficient is identically zero on \(C\). The coefficient of order \(m\), taking the local variable increasing *into* the interval from the point, is a nonnegative linear functional on \(C\), since all comparison polynomials are nonnegative there. It is positive somewhere by minimality, hence positive at \(p^*\). At an interior point use the side increasing to the right; nonzero first coefficients at an interior zero must occur at even order. A closed ray uses its inward side. This proves both the set of universal ties and the minimum root multiplicities.

Declare appearing labels equivalent when their polynomials are identical in **every** \(p\in C\). Because each label has an open run in the original word, the relative-interior solution \(p^*\) has precisely those identities, no others: on a run where label \(a\) wins, a not-universally-identical pair \(a,b\) has a nonzero nonnegative comparison for some \(p\in C\); the sum of \(d+1\) interior probe values is then positive at that \(p\), hence at \(p^*\).

Form a quotient word by identifying the equivalence classes and merging consecutive runs of the same class (delete the switches between these merged runs). The \(p^*\) representatives are pairwise distinct; on every designated quotient open run they satisfy the required nonnegativity, including at any removed internal switches. All comparison zeros are finite. Therefore this quotient word has an exact physical realization at the retained clock, using the compressed strict-winner-cell convention (isolated ties ignored). No finer quotient is realizable: pull back any proposed quotient realization to the original labels. It belongs to \(C\), and must identify every pair universally identical in \(C\), because both resulting different classes appear as strict winners in that proposed quotient. In particular, the canonical quotient is uniquely the finest realizable one, and the original unmerged word is realizable exactly when every equivalence class is a singleton.

For the no-interior-tie convention there is a realization of the original word if and only if **no** run/rival comparison has a universal interior zero. Necessity is immediate, and sufficiency follows from the single relative-interior element, which simultaneously has exactly the universal tie sets. This also clarifies what the stronger barrier SDP adds: it excludes unavoidable isolated ties, not merely forced identities.

For rational cubic clocks, all pair identities among appearing labels can be determined by the exact SOCP formulation using *nonnegativity alone* plus one comparison's four-probe sum at least one; one comparison per pair suffices. A positive scale normalization is possible if that pair can be separated. At most \(\binom n2\) feasibility queries determine the unique finest quotient without enumerating any label partitions. This is a finite exact characterization, not a complexity guarantee for degenerate numerical conic solvers. The stronger universal root structure can equivalently be read from any feasible relative-interior solution.

## 2. Generic switch equalities: a graphic matroid union

Forget inequalities temporarily and require only the equality at every switch. Let \(G\) be the undirected multigraph on appearing labels, with one edge \(e\) for each pair of successive letters in the word. Repeated switches between the same pair give distinct edges. Choose an arbitrary orientation of each edge and a reference vertex. Let \(b_e\) be the corresponding signed incidence row with the reference coordinate omitted. Put \(k=d+1\) and assign independent indeterminates \(s_e\) to switch edges. The homogeneous switch equality row is
\[
     R_e=(b_e,s_e b_e,\ldots,s_e^{k-1}b_e).
\]
The columns may equivalently be grouped by labels. Work over the rational-function field in the \(s_e\).

**Theorem.** A subset \(F\) of switch rows is linearly independent exactly when it splits into \(k\) forests in \(G\). Consequently the generic row matroid is the union of \(k\) copies of the graphic matroid.

**Proof.** Fix any square row/column minor, with the columns divided into their \(k\) degree blocks. Expand its determinant by the blocks of columns. Each term assigns each selected row to one degree block, giving (up to sign) a product of incidence subdeterminants times the monomial \(\prod_{e\in F}s_e^{j_e}\), where \(j_e\) is its assigned degree block. Distinct assignments yield distinct monomials because every edge has its own clock variable. Thus a nonzero minor requires one assignment with all incidence subdeterminants nonzero. Such row groups are forests, since a set of incidence rows is independent exactly when the corresponding multigraph has no cycle (including parallel-edge two-cycles). Conversely if the rows split into \(k\) forests, choose an incidence column minor of full row rank for each forest in its own block. The corresponding monomial has nonzero coefficient, so the whole block minor is a nonzero polynomial. This proves the equivalence.

For real clocks this applies on a nonempty Zariski-open set: choose a nonzero rank minor for each of the finitely many row subsets. Their product is nonzero, whose zero set has empty interior. In particular the complement intersects the open strictly ordered-clock region prescribed by the word. The same reasoning includes all finitely many augmented row sets used below. We call such clocks generic. There is no assumption that the clock may be permuted: the actual strict order is respected.

We use the classical Nash-Williams arboricity theorem: a loopless multigraph can be partitioned into \(k\) forests if and only if every nonempty vertex subset \(S\) induces at most \(k(|S|-1)\) edges. Reference: C. St.J.A. Nash-Williams, *Decomposition of Finite Graphs Into Forests*, J. London Math. Soc. s1-39, 12 (1964), https://doi.org/10.1112/jlms/s1-39.1.12. The multigraph version counts parallel edges with multiplicity.

## 3. Exact generic forced-identical blocks

For two appearing labels \(a,b\), the generic switch equalities alone force \(p_a\equiv p_b\) if and only if some vertex subset \(S\supseteq\{a,b\}\) contains \(k\) edge-disjoint spanning trees (all tree edges contained in \(G[S]\)).

If \(G[S]\) contains \(k\) spanning trees, their union has \(k(|S|-1)\) independent rows by Section 2. These rows compare only labels in \(S\). The dimension after quotienting out the common polynomial on labels of \(S\) is exactly \(k(|S|-1)\), so these equations kill every relative coefficient. Thus \(p_a=p_b\) at generic clocks.

Conversely, choose a maximal independent edge set \(F\). Add a new hypothetical edge \(e\) between \(a,b\) with an independent extra time variable \(z\). The equality of the two polynomials means its row is in the span of the original rows. Conversely if this new row is in the span over the enlarged rational-function field, every solution over the old field satisfies \((p_a-p_b)(z)=0\) as a polynomial in the transcendental \(z\), hence is identical. This gives the equivalence between forced polynomial identity and matroid dependence of \(F+e\): the maximal independent \(F\) spans all original rows. By Section 2 and Nash-Williams, \(F\) partitions into \(k\) forests, but \(F+e\) does not if and only if some \(S\supseteq\{a,b\}\) is tight,
\[
               |F[S]|=k(|S|-1).
\]
Indeed adding a single edge affects only those subsets including both endpoints. In the forest partition of \(F\), each forest restricted to \(S\) has at most \(|S|-1\) edges; tight total size forces all \(k\) restrictions to be spanning trees. Thus \(G[S]\) contains the \(k\) edge-disjoint spanning trees required.

These statements transfer to generic real clocks by also including the matrices obtained by augmenting the switch rows with each of the \(k\) individual relative coefficient rows for each pair \(a,b\). If the generic field forces identity, their augmentation has generic rank unchanged; at real clocks where ranks attain the generic values, identity is forced. If the generic field does not force identity, the augmented rank is higher and the pair is not forced. No field-specialization quantifier is implicit.

In particular a generic clock admits a solution of the switch equations with *all* appearing polynomials pairwise distinct exactly when
\[
         |E(G[S])|\le k(|S|-1)-1 \quad (|S|\ge2).
\]
To see the equivalence, if any \(S\) contains \(k\) spanning trees then its induced edge count violates that strict inequality. Conversely if a subset violates it, take an inclusion-minimal such \(S\) and select exactly \(k(|S|-1)\) of its edges. Every proper nonempty subset satisfies the arboricity bound (singletons have no edges), and the selected \(S\) itself attains it. Hence these edges partition into \(k\) forests, each with exactly \(|S|-1\) edges and therefore a spanning tree. The lack of any forced pair permits a kernel solution outside the finite union of proper linear subspaces in which specific pairs coincide, over either the rational-function field or the generic real clocks.

This local strict sparsity law is a necessary condition for generic actual winner-clock realizability. For the full label set it recovers the generic length bound \(L\le k(n-1)\) already suggested by dimensions. Unlike the total bound, the local version detects hidden overconstrained subalphabets even when the full word is short. For example, at cubic degree any five-label block with sixteen switch edges that packs four spanning trees forces those five labels to be identical at generic clocks. Adding arbitrarily many fresh labels elsewhere does not repair the block.

At nongeneric clocks extra algebraic relations among the edges can permit distinct coefficients even when the graph is overconstrained. Even at generic clocks satisfying strict sparsity, the switch equalities alone do not enforce the correct orientation or dominance inside runs; the conic inequalities remain essential. The theorem is neither sufficient for physical words nor a global upper bound on length with freely chosen clock.

## 4. Exact finite controls

Run `node check.mjs. All finite-field arithmetic is exact modulo the prime 1000003, with integer products within exact JavaScript integer range. For 792 generated multigraphs on 2–7 vertices, degrees 0–3 (k=1–4), compare the modular switch-row rank at particular increasing integer clocks against the greedy independent-set size using every induced-subset sparsity inequality. For every pair, independently compare:
1. a tight subset in the greedy forest-independent set;
2. a subset meeting all edge-crossing partition inequalities for k disjoint spanning trees (Nash-Williams–Tutte tree-packing criterion);
3. rank after augmenting with all k individual relative coefficient rows;
4. rank after augmenting with one further distinct-time edge.
For small edge inventories also enumerate literal forest assignments independently of the sparsity test. There are 794 total graph banks including two explicit words, 303 literal forest banks, and 7,417 pair tests. These controls match at the specific integer clocks, not just a simulated generic random formula.

The exact five-label DS3 word `01020303214142434 at switch times 1 through 16 has rank 16 out of 16 relative coefficients, by a square minor nonzero even modulo the prime. Thus every real solution of the weak clock cone is a common polynomial, and the quotient collapses all labels. Appending one new letter gives `010203032141424345 with switch times 1 through 17. Its switch rank is 17 out of 20; the old five labels are still universally identical, but the new label is separable by the real witness \(p_0=\cdots=p_4=0,\ p_5=t-17\). Its finest physical quotient is exactly two runs with the sole retained switch at 17, and the new label wins strictly on the right ray. Both words satisfy the pairwise DS3 condition by literal projection checks. These are controls for a genuine partial collapse, not a claim that this five-label word fails at every possible free clock.
