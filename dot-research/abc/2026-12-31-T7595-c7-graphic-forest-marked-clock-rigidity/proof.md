# C7: the graphic-forest characterization of generic marked crossing clocks

## Exact scope and statement

Choose any ordered list \(E=(e_0,\dots,e_{m-1})\) of pairs of **distinct** letters, allowing parallel pairs, each with its own marked time. Seek one real polynomial \(p_a\) of degree at most \(d\ge1\) per letter such that \(p_a(t_i)=p_b(t_i)\) for \(e_i=ab\), but \(p_a-p_b\) is **not identically zero** for any marked pair. This is the signless root system only: it does not impose who is the top winner or require transversality. Put \(k=d+1\).

1. For generic independent times the row matroid of the marked evaluation system is the union of \(k\) graphic matroids of the pair multigraph: a set of marked rows is independent exactly when those edges can be partitioned into \(k\) forests.
2. For generic times the noncollapsed signless system above is solvable if and only if
\[
       |E(U)|\le k(|U|-1)-1\qquad\hbox{for every } |U|\ge2,       \tag{1}
\]
where induced edges count multiplicities. A minimal violation contains \(k\) edge-disjoint spanning trees on \(U\); all polynomials there are forced identical. Strict satisfaction ensures there is one common solution avoiding collapse on *all* marked pairs simultaneously.
3. The same rank and noncollapse classification holds throughout an explicit order-preserving product box, not just “almost everywhere”: for \(m\ge1\) take the centers \(T_i=4^{\,k^i}\) and allow independent relative changes \(|t_i/T_i-1|\le1/(8dm)\). Every square evaluation minor has its generic zero/nonzero state throughout this box, and every structurally nonzero minor has a fixed sign computable from its highest selected forest monomial. The enormous times are an exact existence/control device, not a practical conditioning recommendation.

## The signed expansion

Orient all the pairs and ground one vertex (delete its column in the ordinary incidence matrix \(B\)). The row for edge \(e\) is, in degree-blocked columns, \((b_e,t_eb_e,\ldots,t_e^d b_e)\) where \(b_e\) is the grounded incidence row. In a square minor, group selected columns by degree and expand the determinant by these blocks. A choice of which rows go to each block contributes, up to the row-shuffle sign,
\[
       \left(\prod_{j=0}^d \det B[R_j,C_j]\right)
                \prod_e t_e^{\,j(e)},\qquad |R_j|=|C_j|.
\]
Empty determinants are one. Every incidence minor is \(0,\pm1\); this elementary total unimodularity follows by leaf expansion or by a cycle/column dependence. No two different assignments give the same monomial in the independent row variables. Therefore a minor is nonzero precisely when some assignment has every incidence minor nonzero. Such an assignment partitions the rows into forests. Conversely, for any partition into forests, each forest incidence row family is independent even after grounding one vertex, and in its own degree block some set of columns has a nonzero square minor. Taking all such columns produces a nonzero minor with a monomial witnessing the chosen partition. This establishes the first claim without assuming a generic full-density matrix.

## Why (1) is exact for the signless noncollapse condition

We use the classical forest decomposition criterion: a loopless multigraph can be covered by \(k\) forests exactly when every induced vertex set of size at least two spans at most \(k(|U|-1)\) edges. See [C. St. J. A. Nash-Williams, *Decomposition of Finite Graphs Into Forests* (1964)](https://doi.org/10.1112/jlms/s1-39.1.12). The clock application and robust deterministic specialization are separate from this classical input.

If (1) fails, choose an inclusion-minimal violating \(U\), and retain precisely \(k(|U|-1)\) of its induced edges. Every proper subset satisfies the forest bound, and \(U\) satisfies it with equality. Thus these edges partition into \(k\) forests on \(U\), each with exactly \(|U|-1\) edges, hence each a spanning tree. Their generic row rank, after grounding any vertex of \(U\) locally, is the full \(k(|U|-1)\). Consequently all within-\(U\) scores equal the same polynomial in every solution. At least one marked pair there collapses.

If (1) holds, adding one more copy of any chosen marked pair \(ab\) continues to satisfy the non-strict forest bound on every vertex set. The original and extended row sets are therefore both independent for independent generic evaluation times. In particular the existing kernel cannot force \(p_a=p_b\): if it did, an evaluation row for that pair at *any* additional time would be redundant. For each marked pair its collapse condition is thus a proper linear subspace of the existing kernel. A finite union of proper subspaces over the reals cannot cover that kernel, so a single noncollapsed solution works simultaneously. This deals with disconnected components and requires no positivity or winner-order conclusion.

## A deterministic clock box realizing every structural minor

Specialize \(t_i=T_i=4^{k^i}\) in a minor expansion. Distinct monomials now have distinct powers of four, because each digit \(j(i)\) is in \(\{0,\ldots,k-1\}\), and missing rows simply have digit zero. Once a particular row subset is fixed, unused-row versus zero-degree ambiguity is immaterial. Nonzero coefficients are exactly \(+1\) or \(-1\), so the sum of all lesser powers is below a third of the largest. With relative changes bounded by \(\delta=1/(8dm)\), each monomial can change by a multiplicative factor between \((1-\delta)^{dm}\) and \((1+\delta)^{dm}\). The ratio is strictly less than three, since
\[
    dm\log((1+\delta)/(1-\delta))\le 2dm\delta/(1-\delta)
                   \le 2/7 <\log 3.
\]
Thus even under independent changes the largest monomial controls the sign, simultaneously in all minors. The boxes are disjoint and increasing. For the noncollapse argument append an unperturbed new edge time \(4^{k^m}\) in one new digit slot; only the original \(m\) variables are perturbed, so the identical \(dm\)-factor estimate applies to extended minors. This proves all fixed-box claims.

## Consequences for observing winner words

For a proposed exact strict switch clock, adjacent winners must give such marked roots without collapsing. For doubled samples at a boundary, the strict opposite signs force a root between them even if additional winners intervene. The same holds with one sample per run if the selected pairs use **disjoint ordered pairs of sample positions**: one can place the two samples of each marked pair inside its own root box, and fill the other positions in between. Thus any subalphabet violation of (1) on such marked pairs provides an explicit order-preserving robust schedule where that word cannot be sampled. The criterion can obstruct a dense subalphabet even though the whole alphabet is below the global parameter count. It remains a necessary test for actual winner words, not a sufficient one.

In particular, pair positions \(1,2\), then \(3,4\), etc. in any word on \(n\) effective letters of length \(L\). There are \(\lfloor L/2\rfloor\) disjoint marks. If the word is strictly sampleable at **every** increasing one-sample-per-run schedule, (1) on the full alphabet gives \(\lfloor L/2\rfloor\le k(n-1)-1\), hence \(L\le2k(n-1)-1\). For cubics this is \(8n-9\), versus the lower \(4n-4\) supplied by the arbitrary-clock exact family. This does not claim the single-sample bound is sharp or bound free-time DS3.

For a visible limitation of signless interpolation, the proposed word \(ABCABA\) has only three direct \(AB\) marks, one \(AC\) and one \(BC\), so (1) holds for cubics and the generic marked equalities alone are possible. But its \(A,B\) projection alternates five times, precluding an actual strict cubic envelope. Negative winner information cannot be discarded.

## Controls

Run `node check.mjs`. The checker independently brute-forces assignments of subgraphs into forests, estimates maximum independent row size by exhausting edge subsets, and compares with matrix elimination at the explicit clock centers modulo a fixed prime. Rank gains from adjoining an extra pair are also checked against appending every coefficient-coordinate equality for that pair. In separate small cases it computes all square minors literally by fraction-free integer determinants at every signed relative-box corner, and compares their signs with independently enumerated signed incidence subdeterminants and highest monomials. Outputs: 312 multigraph banks, 1,596 pair comparisons, 967 forced-pair records, 828 structural minors of which 546 are nonzero, 15,248 exact corner determinants, 18,552 assertions. The proof covers the interior of every box and arbitrary graph sizes; corner testing alone would not establish that.
