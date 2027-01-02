# Nearly full-exponent old-label obstruction by uniform block elimination

Let R(n,m) denote the family of distinct feasible-subset complexes on m labeled new points, obtained by any fixed real general-position old embedding P and any realizable uniform planar order type T on n+m labels agreeing with P on old labels. A subset I is feasible exactly when T restricted to old union I has a realization fixing P. This is the same unrestricted model as the earlier counting theorem (which used separate quantified formulae for every I). Coordinates have arbitrary precision and magnitude.

**Theorem.** There is an absolute constant C such that
log_2 |R(n,m)| <= C (n+1)(m+1) log_2(n+m+2).
The same estimate holds with at most n old labels. Consequently any positive single-label universality theorem for all simplicial complexes on m labeled vertices must allow, for some complexes, at least
n+1 >= c 2^m/(m+1)^3
old labels, where c>0 is absolute. This gives exponent m-O(log m), instead of the earlier m/2-O(log m). It does not decide universality allowing arbitrarily many old labels.

## Primary input: simultaneous sign-family control

Basu, Pollack and Roy, Algorithms in Real Algebraic Geometry, §14.1, Algorithm 14.1 (Block Elimination), in the version whose Theorem 14.13 is the block-structured-sign count, pp.539-546, gives a finite family BElim_X(F) of polynomials in free variables Y. If F consists of s polynomials of degree at most d with one block X of k variables, the possible sign vectors of F(y,X) do not change while y stays in any one semialgebraically connected component of a sign condition on BElim_X(F). Its cardinality is at most s^(k+1) d^O(k), and degrees in Y at most d^O(k). Crucially these bounds on the output family are independent of the dimension of Y; the arithmetic time additionally depends on that dimension and is not used here.

Exact source: authors' download page https://www.math.purdue.edu/~sbasu/bpr-posted1.html . The book text (including Algorithm 14.1, its correctness and complexity analysis, and Theorem 14.13) is also accessible at https://www.academia.edu/2789226/Algorithms_in_real_algebraic_geometry . We use the stated one-block elimination output property (equivalently the two-block sign-tree theorem), not an algorithm implementing it. Numbering here is the version containing Algorithm 14.1 and Theorem 14.13; editions can differ. We further use the standard uniform semialgebraic connected-component bound for all realizable sign conditions of s polynomials of degree at most d in ell variables, bounded by (C max(s,ell+1) max(d,1))^O(ell) with padding for s<ell. See Basu–Pollack–Roy, *An asymptotically tight bound on the number of semi-algebraically connected components of realizable sign conditions*, §3.2, especially (3.3), https://www.math.purdue.edu/~sbasu/combinatorica_final.pdf . These are existing general results; the application to relative realization complexes is our argument.

## Proof

Write N=n+m and split all 2N coordinate variables into Y of dimension 2n (old labels) and X of dimension 2m (all potential new labels). Form one common family F of every orientation determinant on sorted triples of the N labels, together with pairwise squared distances for noncoincidence (to include cases of fewer than three active labels). There are s=O((N+1)^3) polynomials, each of total degree at most d=2.

For each fixed old coordinate vector y, define S(y) as the collection of all attainable sign vectors of F(y,X) as X varies over all R^(2m). We deliberately allow arbitrary degeneracies among unused new labels; S includes zero signs. Fix one target realizable uniform planar order type T. For every I, feasibility is equivalent to the existence of a vector in S(y) whose entries indexed by triples entirely in old union I match T and whose distance entries for pairs entirely in old union I are positive. The forward implication assigns arbitrary coordinates to unused labels; the reverse simply restricts the witnessing X. Thus the entire feasible-subset complex is determined by S(y) and T. No independent enumeration or separate elimination for the 2^m subsets is needed.

Apply Block Elimination to this single F. The output family in Y has size at most s^(2m+1) 2^O(m+1) and degree at most 2^O(m+1), with absolute implied constants. By the sign-condition component bound in dimension 2n, the number of its semialgebraically connected sign components is at most 2^[O((n+1)(m+1) log(N+2))]. Since S(y) is constant on each component, the same number bounds the possible entire sign-vector families, hence possible complexes for a fixed T. This includes old embeddings on exceptional coefficient loci: components of zero sign conditions are counted, rather than assuming genericity of old coordinates relative to elimination polynomials.

The number of possible full realizable target order types T on N labeled planar points is at most 2^O(N log(N+2)), by the same sign-condition count for the original O(N^3) degree-two determinant polynomials in 2N variables (strict signs suffice). Multiplying counts adds only O(N log(N+2)) to the logarithm, absorbed by the asserted bound. Summing over n'<=n adds at most log(n+1). Cases n=0 or m=0 can alternatively be read directly, since there is only the full simplex if no old labels are fixed, and only a single empty-label complex if no new labels are offered.

There are at least 2^binom(m,floor(m/2)) simplicial complexes with all singletons for m>=4: include every set of size <floor(m/2) and any chosen collection of sets of precisely floor(m/2), no larger sets. Their logarithmic count is at least 2^m/(m+1). Universality with at most n old labels requires
C (n+1)(m+1) log(N+2) >= 2^m/(m+1).
If n>2^m the displayed lower bound follows immediately. Otherwise log(N+2)=O(m+1), giving n+1>=c 2^m/(m+1)^3. This completes the proof.

One could improve the polynomial factor using the usual central binomial estimate. No claim of matching upper construction, nonrepresentability with unlimited n, or an ES(7) solution is made.
