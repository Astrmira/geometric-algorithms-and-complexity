# C7: uniform integer observation grids and the finite pure-power clock test

## Exact uniform-grid criterion for repeat-universal words

A compressed word W of score labels (any finite length, any fixed degree bound d≥0) is repeat-universal if every finite expansion of each run by consecutive copies of the same label is strictly realizable by score polynomials of degree≤d at every strictly increasing real clock. Then the following are equivalent:

1. W is repeat-universal over all real clocks.
2. Every finite repetition of W is realizable at its equal-spaced integer clock (0,1,...,M−1).

Proof. Forward is immediate. If (1) fails, choose an actual bad clock of some repetition. The preceding common-translation regularization theorem (proof package 'c7-bad-clock-generic-regularization') gives a further repetition with an open bad-clock neighborhood. Strictly increasing rational points are dense there. Choose a rational clock in that neighborhood, then clear its common denominator and translate its first point to zero. A positive affine transformation of time preserves all degree-bounded polynomial comparison realizations and failures. The resulting bad instance has distinct nonnegative integer clock coordinates u_0=0<u_1<...<u_{M−1}. Fill every intermediate integer position with the immediately preceding old label; after the last old sample stop. This gives a complete uniform clock over all integers 0,...,u_{M−1}. Its label sequence merely repeats the same original compressed runs. Restricting any supposed realization to the old bad samples gives a contradiction. This proves (2) fails. The proof also works with dyadic rational choices in the open neighborhood.

The number of grid points in this reduction may be enormous; no small runtime or polynomial bound is asserted. A finite bound on active observations from the generic minimal-circuit theorem is a distinct statement, not a bound on the number of inserted uniform-grid filler points.

Exact control. The standalone checker independently computes the 17-row positive cofactor certificate of the actual W12 DS3 base at clocks [0,1,513,515,643,651,715,1739,1771,1775,1791,2047]. It embeds it inside the 2,048-point integer grid. Its exact original runs become lengths [1,512,2,128,8,64,1024,32,4,16,256,1]. With k=4 translated rational replicas on each original observation, three rational clock banks are also explicitly cleared and filled to 71,649, 143,294, 214,939 points. Run-length representations are exact; every retained comparison is at a true integer sample bearing the intended winner, all original positive weights annihilate exactly after the common affine substitution, and the compressed word remains precisely W12. Across these four grid witnesses: 400 exact assertions. No generated full grid is necessary for certifying the subword witness.

## Finite exponent bound for fixed observation count (not a solution of the conjecture)

Now the observation word itself is fixed: no additional repetitions are permitted. Let M≥2 be its length, n the number of labels, k=d+1, m=M−1 the number of positive adjacent gaps. Set t_0=0 and t_i=g_1+...+g_i. Write A(g) for its entire winner-rival comparison matrix, after deleting the k common-score gauge columns. All entries are integer polynomials of gap degree≤d. All square minors have degree at most
`
D = d*k*(n−1).
`
Use D_+=max(1,D).

**Finite sign-class theorem.** If some nonnegative integer exponent vector e∈Z^m has eventual badness along g_i=B^{e_i} for all sufficiently large real B, then such a vector exists with each e_i≤m! D_+^(m−1). More strongly, for every exponent e there exists a bounded vector e' with the entire eventual sign pattern of all square minors of A(B^e) unchanged.

Proof. Consider all integer exponent monomials α∈N^m with |α|≤D (including the zero monomial). A polynomial minor after substitution is a sum of coefficients grouped at scalar powers B^{α·e}. Its eventual sign (including identically zero) depends only on the weak order among all α·e, because within each equal-exponent group coefficients are summed, and the sign of the highest nonzero group determines its eventual sign. It is enough to preserve that weak order simultaneously for all monomials of degree≤D. Impose equality (α−β)·z=0 for tied pairs and inequality (α−β)·z≥1 for strictly ordered pairs, choosing α as the larger; also impose z_i≥0. These integer constraints have the original integer e as a feasible solution.

Minimize Σz_i over the closed real polyhedron. Because z_i≥0, the optimum is attained on a nonempty compact face, and this face has a vertex. Such a vertex solves m independent tight integer linear equations with coefficients of absolute value≤D_+, right sides 0 or 1. By Cramer's rule, multiply the vertex by the absolute determinant of the equation matrix to obtain a nonnegative integral vector e'. Every coordinate is bounded by m! D_+^(m−1) via the Leibniz determinant bound (one replaced column has entries at most 1). Equalities stay equalities and strict-order inequalities stay positive. Thus the weak order is preserved, so every minor has the same eventual sign.

The signs of all square minors determine the signed linear dependence circuits of the finite row bank: choose independent column coordinates on its rank-r span and independent rows, and use signed minors to recover the row-oriented matroid and hence the signs of every circuit. Equivalently use each minimal row dependence's rank and its signed cofactor vector in an appropriate independent column restriction. Nonzero nonnegative dependencies exist exactly when a circuit is all one sign after orienting each row winner-minus-rival (a minimal positive dependence is a circuit). Therefore strict feasibility or its failure is determined by this full sign pattern. This proves the finite bound.

This does NOT say the bounded exponent search will find a pure-power bad clock for every actual bad clock. It shows that such an assertion has a finite exact falsification route for any specified word, by comparing real semialgebraic bad-domain nonemptiness to these finitely many sign classes. The bound is intentionally pessimistic, not practical.

## A clarified fixed-length conjecture and a deeper scale-order conjecture

**Conjecture A (fixed length, pure-power clock).** For each fixed d≥3 and each DS_d observation word of literal length M, if there exists a strictly increasing real clock at which its strict realization is impossible, there exist nonnegative integer exponents e_1,...,e_{M−1} such that gaps B^{e_i} produce an impossible clock for all sufficiently large B. No observations may be added or removed, and there are no arbitrary positive leading constants hidden in the gaps. The uniform-grid theorem above resolves the analogous statement for compressed words with flexible repeat counts, so the fixed-length distinction is essential.

**Conjecture B (strict hierarchy, deliberately much stronger).** For each fixed d≥3 and each such literal DS_d word W, if its bad-clock region contains any nonempty open subset of the increasing-clock chamber, then one can choose a permutation σ of its m gaps such that the pure powers
`
g_{σ(j)} = B^{(D_+ + 1)^j},    j=0,...,m−1
`
are impossible for every sufficiently large B. The base D_+ + 1 is chosen only to separate all monomials of degree≤D lexicographically; it can be replaced by any larger common integer. Thus the gap scales would have a strictly hierarchical order, and no monomial tie at distinct exponent vectors can be needed. Conjecture B is independent of any exceptional-clock regularization at the same literal length, which is not proved.

These are genuinely structural and potentially false. Conjecture B would imply that every open real bad region worth detecting has some obstruction whose determinants are decided by lexicographic leading monomials in a permutation of gaps; no subtle balance of same-scale coefficients is required. It would tie the geometry to the extreme cones of a tropical comparison fan and give a finite permutation-label certificate for generic badness. A single word with open badness but all hierarchical gap orders favorable would be a real new mathematical phenomenon (badness created by competition of commensurate-scale terms), not a numerical counterexample. Likewise, Conjecture A could fail through an isolated exceptional bad-clock region or a bad region requiring non-unit scale coefficients. Neither conjecture is being claimed. Existing pure-power counterexamples at selected finite stocks are far too weak to support all these quantifiers.

The original whole-axis extremal cubic problem remains separate: proving that all compressed DS3 words have at least one free favorable clock is stronger than showing exact extremal-length attainment, whereas both conjectures here concern existence of bad clocks, not existence of favorable ones. The exact comparison rank and uniform-grid theorem do not assert whole-axis extremal completeness.
