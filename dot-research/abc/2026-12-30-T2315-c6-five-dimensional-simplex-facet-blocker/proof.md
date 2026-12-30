# Five-dimensional completion up to a vanishing simplicial-facet blocker

**Theorem.** For every \(\eta>0\) and \(\zeta>0\), there is a rational ordinary 5-polytope \(Q\) with facet transversal ratio at least \(1-\eta\), and a set \(B\) of at most \(\zeta|V(Q)|\) vertices meeting **every simplicial facet** of \(Q\). More strongly, after the macro block is fixed, the absolute size of B is bounded independently of an arbitrarily large number M of suffix copies. Every facet disjoint from B is nonsimplicial.

This is a partial result toward the main 5D no-simplex near-one question, **not** a proof that B can be removed while preserving both ratio and absence of simplex facets. No assumption of inscribability is made. The proof uses a tangent-plane quadratic lift and two auxiliary covariance guards per macro line, different from the main 6D extra-coordinate completion.

## 1. Macro line block
Fix a full grid of words in \([k]^H\), \(k\ge6\), \(H\ge2\) from density Hales–Jewett so any subset of density \(\eta/2\) contains a complete combinatorial line. As in main's 14-polytopes.tex, encode letters by algebraically independent reals, project linearly and generically to the plane. Projected labels are distinct; any collinear triple comes from collinear original word vectors, by preserving the finitely many nonzero two-by-two difference minors. Ratios of two nonzero letter differences can agree for different coordinate triples only when their ordered triples are identical, by unique factorization of the linear differences in independent letters. Thus every projected line containing at least three labels is a complete combinatorial line, with exactly k labels. The finitely many strict projection conditions allow rational choices of all letter and projection parameters, while genuine collinearities persist identically.

Write these planar macro points as \(p_i\), \(1\le i\le n\), and let \(\mathcal L\) be the finite inventory of all lines with at least three macro labels. Every site lies on at least two distinct such lines (coordinate lines varying one original word position); projected directions for two such incident lines cannot agree without introducing a false collinear triple. The family has transversal size at least \((1-\eta/2)n\). The later argument works for any finite planar stock with no lines of sizes 3, 4 or 5; for the transversality use this DHJ stock. Choose a rational direction d not parallel to any difference of distinct macro points.

## 2. Original suffix sites and exact designated facets
Write \(V(x,y)=(x,y,x^2,xy,y^2)\). A general affine score on this ambient space is a quadratic polynomial \(q(z)\) on the plane, with symmetric quadratic part H; write its ordinary gradient as \(\nabla q\). Fix M≥6 and choose rational parameters \(|u_i|<1/4\) independently, satisfying finite genericity conditions below. For \(t=1,\ldots,M\) and small \(\delta>0\), use the genuine 5D point
\[
A_{i,t}=V(p_i+\delta t d)+\delta u_i D_d V(p_i+\delta t d).
\]
The value of the affine score at this point is exactly
\[
q(p_i+\delta t d)+\delta u_i\partial_dq(p_i+\delta td).
\]
For \(L\in\mathcal L\), let \(\ell_L(z)\) be its nonzero affine equation with linear part \(n_L\). The score
\[
q_{L,t_0}(z)=(\ell_L(z)-\delta t_0 n_L\cdot d)^2
\]
vanishes exactly on the original labels \((i,t_0)\) with \(p_i\in L\). Indeed at any original point its value is \(r^2+2\delta u_i(n_L\cdot d)r\), where \(r=\ell_L(p_i)+\delta(t-t_0)n_L\cdot d\). For i on L it is strictly positive off \(t=t_0\), by \(|u_i|<1/4\) and integral suffix difference. For other i it is strictly positive for sufficiently small δ, uniformly over the fixed finite stock.

On the sites of L at one suffix, use affine planar coordinates \((s,r)\) along L and along d, translating the suffix to \(r=0\). In the lifted coordinates the five potentially nonzero homogeneous features are \((1,s,s^2,\delta u_i,\delta s u_i)\). At five distinct s they have generically rank five: the coefficient of \(u_i u_j\) in the determinant is a nonzero multiple of \((s_j-s_i)\) times the Vandermonde on the other three s. Choose the u's to have this property on all such tuples. Thus each designated zero set spans a 4-dimensional facet, with k≥6 labels. There are \(nM\) original labels; in the DHJ stock each is the singleton intersection of its two distinct designated line supports, so remains a true vertex as long as all added points are strict at these supports.

## 3. Two guards per macro line
For each \(L\in\mathcal L\), choose a rational point \(p_L\in L\), nonzero rational perpendicular vectors \(e_L\) along L and \(n'_L\) normal to L, and a rational \(C_L>0\) so large that
\[
w^T\big(C_Le_Le_L^T\pm(e_L(n'_L)^T+n'_Le_L^T)\big)w>0
\]
for every macro line normal w not perpendicular to \(e_L\). This is possible since the coefficient of \(C_L\) is then positive and the list is finite. Write the two indicated symmetric matrices as \(K_L^\pm\). Form two auxiliary lifted points \(G_L^\pm\) as \(V(p_L)\) plus the quadratic moment-coordinate entries of \(K_L^\pm\), i.e. add \(K_{11},K_{12},K_{22}\) to the last three coordinates. For any score q their values are exactly
\[
q(p_L)+C_Le_L^THe_L\ \pm 2e_L^THn'_L.
\]
Each guard is STRICTLY positive on every designated translated-line square. For a nonparallel target line its covariance contribution is positive and its ordinary square nonnegative. For a distinct parallel target, covariance contribution zero and the ordinary residual nonzero for δ small. For the same L, covariance contribution zero and ordinary residual \(-\delta t_0 n_L\cdot d\ne0\) since \(t_0\ge1\).

Let Q be the hull of all originals and all these guards. It is full-dimensional: a designated facet spans dimension four and another point is strictly off it. Some guards need not be extreme, which can only reduce their cost. The designated facets survive and all original labels are distinct vertices. A transversal must meet the separate DHJ copies in each suffix, hence has size ≥\((1-\eta/2)nM\). There are at most \(nM+2|\mathcal L|\) vertices.

## 4. An original-only simplex facet meeting no endpoint cannot exist
Consider an exposed facet with exactly five vertices, all original and all with \(2\le t\le M-1\). Nonnegative orientation of its affine score q means nonnegative evaluations at all stock points and zeros at its vertices. Along macro i the original score as a function of t is a quadratic with leading coefficient \(\delta^2d^THd\), independent of i. At any interior zero, adding the two adjacent t inequalities forces \(d^THd\ge0\). If zero, the polynomial is linear with an interior minimum zero, hence identically zero, so all M≥6 original vertices of that macro are also contacts, impossible for a simplex. Thus normalize \(d^THd=1\). The derivative in t at any interior zero has absolute value at most \(\delta^2\), from its two neighboring inequalities. Therefore, at each contacted macro,
\[
|\partial_dq(p_i)|\le C_M\delta,\qquad |q(p_i)|\le C_M'\delta^2
\]
with constants independent of q and small δ. The second follows from the first and the exact zero value; the first uses \(\partial_dq(p_i+\delta td)=\partial_dq(p_i)+2\delta t\). Also at most two suffix labels per macro can be contacts, as the suffix polynomial is genuinely quadratic. Thus five contacts meet at least three distinct macros.

If at least three contacted macros were noncollinear, the affine function \(\partial_dq\) is determined by its values at those three fixed points. Its two gradient coefficients are \(O(\delta)\) because the finite noncollinear-coordinate matrix has fixed inverse, contradicting \(\partial_d^2q=2\). For sufficiently small δ, all contacted macro points must therefore lie on one line \(L\in\mathcal L\).

Parametrize this line by \(p_L+s e_L\), with fixed distinct \(s_i\). In coordinates \(p_L+s e_L+\delta td\), define \(Q_\delta(s,t)=\delta^{-2}q(p_L+s e_L+\delta td)\). Its t² coefficient is 1. The restriction of q to L is quadratic and has \(O(\delta^2)\) values at at least three distinct fixed s, hence all its coefficients are \(O(\delta^2)\). The affine derivative \(\partial_dq\) on L is \(O(\delta)\) at at least two distinct s, so its coefficients are \(O(\delta)\). Thus all coefficients of \(Q_\delta\) are bounded. Also \(q(p_L)=O(\delta^2)\), \(e_L^THe_L=O(\delta^2)\). Nonnegative evaluations of both guards for L give
\[
2|e_L^THn'_L|\le q(p_L)+C_Le_L^THe_L=O(\delta^2).
\]
Since d is in the span of \(e_L,n'_L\), \(e_L^THd=O(\delta^2)\). Consequently the mixed st coefficient \(2\delta^{-1}e_L^THd\) in \(Q_\delta\) tends to zero.

If this simplex were possible for arbitrarily small δ, pass to one fixed five-label tuple (finite M) and a convergent subsequence of the bounded coefficients. The limit is
\[
Q_0(s,t)=A(s)+t^2+b t,\quad \deg A\le2.
\]
The original zero equations, divided by δ², are \(Q_\delta(s_i,t)+u_i\partial_tQ_\delta(s_i,t)=0\). In the limit, each contact thus satisfies
\[
A(s_i)+b(t+u_i)+t^2+2t u_i=0. \tag{*}
\]
These are five equations in four unknowns. We now exclude them uniformly by generic fixed \(u_i\), independent of δ.

If all five suffixes agree, their five independent actual original vertices lie in the true designated facet for L and that suffix. The unique hyperplane through them also contains every macro label of L, at least six, contradicting a simplex. Otherwise there are the following possibilities because each macro has at most two contacts.

* Five macros: the determinant with rows \([1,s_i,s_i^2,t_i+u_i,t_i^2+2t_i u_i]\) is a polynomial in the separately variable u's. For two unequal suffixes at distinct rows i,j, its coefficient of \(u_i u_j\) is, up to nonzero sign, \(2(t_j-t_i)\) times the Vandermonde determinant of the remaining three s's. Nonzero. Thus generic u's exclude the determinant-zero necessity of (*).
* Four macros: exactly one macro r repeats at suffixes t1≠t2. Order its two rows adjacently. For a different macro j, the coefficient of \(u_r u_j\) in the same determinant sums the choices of either repeated row. Their cofactors have opposite signs and equal nonzero Vandermonde determinants (same repeated s remains). The coefficient is therefore nonzero, proportional to \(2(t_2-t_1)\) times that Vandermonde, independently of the suffix of j.
* Three macros: two repeat pairs. Subtract the two equations (*) at each repeated macro r to obtain \(b=-(t_1+t_2)-2u_r\). The same equality at the other repeated macro is incompatible with distinct \(|u_r|<1/4\): the integer suffix sums must agree and then the u's must agree.

All the nonzero polynomials in the first two cases can be avoided simultaneously for each fixed M and finite macro bank, together with the row rank conditions and distinctness from the third case. A finite union of proper polynomial zero sets has empty interior, and rational parameters in the indicated open box exist. Fix them first, THEN choose δ sufficiently small. This order is essential; no shrinking-u argument is used. The contradiction proves that for all sufficiently small positive δ no five-vertex facet consisting solely of original nonendpoint labels exists. The result is uniform by finiteness of candidate tuples, and rational δ can be chosen.

## 5. Blocker and ratio
Let B contain the original vertices at suffix 1 or M and any extreme guard vertices. Then \(|B|\le2n+2|\mathcal L|\), independent of M. Every simplex facet meets B by §4. Choose M sufficiently large so that this bound is at most ζ times the number of vertices and \((1-\eta/2)nM/(nM+2|\mathcal L|)\ge1-\eta\). This proves the theorem. In particular the proportion of vertices required to soak up every simplicial facet can tend to zero while the transversal ratio tends to one.

The original macro block need not change as M goes to infinity for fixed eta; u and δ may depend on M. The theorem does not bound degrees of the blocker vertices. Truncating them may introduce many vertices and is not asserted to give a full solution.

## Independent replay
The checker verifies the determinant exclusion on finite macro-line and suffix banks using a large prime with exact integer arithmetic (explicitly checks nonzero modular minors, a sufficient exact certificate). It also enumerates true five-point support candidates on small rational actual 5D stocks, independently before and after adding the covariance guards, with exact affine ranks, all support signs, and true zero counts. This checks the literal physical construction rather than only the limit. It is evidence for the theorem and not a replacement for the finite-pattern proof above.