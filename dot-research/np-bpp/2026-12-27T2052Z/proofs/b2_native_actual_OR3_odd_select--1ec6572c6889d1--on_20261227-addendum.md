# ANY common-isotropic uniform affine fiber of the exact actual OR3 selector chart cannot beat random truth guessing
2026-12-27 | B4 | Pure mathematics | Global probability boundary and physical paid-near extension

This is a stronger negative result than the preceding canonical-selector and near-maximum projector obstruction. For the natural target-complete quadratic SAT chart with odd clause selectors, if every original variable occurs in both signs, NO choice of common isotropic direction space improves uniform random affine-fiber consistency probability above the uniform actual truth-word satisfaction probability. The pure-selector space attains that upper bound. The proof counts exact cosets of genuine selector witness subspaces and uses the actual false-literal occurrences of the target (only for the analytical bound, not supplied to an algorithm). It is a method boundary on that particular representation and uniform fiber law, not an arbitrary source algorithm lower bound.

## 1. Actual exact selector chart and notation

For every proper OR3 clause r on three distinct actual variables with true literal bits \(\ell_{r,j}(x)\), use the odd selector triple and equations
\[
 s_{r,1}+s_{r,2}+s_{r,3}=1,\qquad
 s_{r,j}(1+\ell_{r,j}(x))=0\quad(j=1,2,3).
\]
A true original satisfying word extends by choosing one actual true literal per clause; any chart solution selects at least one and only true literals, hence projects to an actual satisfying word. Eliminate s3=1+s1+s2. This is the verified exact quadratic chart on the ambient affine Boolean parameter space of dimension \(d=n+2m\), with n actual truth coordinates and two free selector coordinates per actual clause. All actual polynomial statements retain the affine constant; tangent selectors \(\phi_{r,1},\phi_{r,2},\phi_{r,3}=\phi_{r,1}+\phi_{r,2}\) are the corresponding local nonzero linear covectors on the selector tangent.

Let S be ANY common isotropic space for the 3m actual polar forms. No dimension maximality, choice of coordinate basis, expansion or projector decomposition is assumed. The polar form at literal occurrence v,r,j is the alternating wedge of truth covector \(\xi_v\) and local selector covector \(\phi_{r,j}\). Vanishing on S implies that if the restricted truth covector is nonzero, then \(\phi_{r,j}|_S=0\) or \(\xi_v|_S\), since linearly dependent covectors over GF2 are zero/equal in this case.

Let X be the set of actual truth variables whose covectors are nonzero on S; let q be the truth projection rank of S, so \(q\le |X|\). Let K be the pure selector kernel of that projection, \(k=\dim K\), so \(\dim S=q+k\). Define the following physical-coordinate selector subspace on the entire original selector tangent:
\[
 K_X=\{s:\phi_{r,j}(s)=0\text{ for all occurrences of variables }v\in X\}.
\]
By the isotropic wedge conclusion, K is a subspace of K_X. This remains true even if truth readouts on S are linearly dependent, or if S mixes truth and selector coordinates in a dense way.

The uniform affine-fiber sampling law chooses uniformly among all \(2^{d-\dim S}\) distinct cosets of S in this ambient chart, and tests each fiber for genuine exact profile consistency. It is the same law as uniformly choosing a point in any complementary parameter space and looking at its parallel S-fiber. The computation used inside the fiber may be entirely exact; we bound its probability of containing ANY acceptable solution. In particular this is not an approximation of the affine-fiber test.

## 2. A fixed true original satisfying word and its exact selector extension cosets

Fix an actual original satisfying word x*. In each clause let \(t_r\in\{1,2,3\}\) be the number of its true literal positions. The set of odd selectors supported only on the true positions is an affine linear space of dimension \(t_r-1\): take any actual selected true literal as origin, and the tangent consists of even vectors supported on those t_r positions. The selector choices of distinct clauses have independent coordinates. Let E_x be their full affine space and K_x its pure selector tangent in the original \(2m\)-coordinate parameterization. Then
\[
 d_x=\dim K_x=\sum_r(t_r-1).
\]
The family of exact chart words projecting to x* is \(\{x^*\}\times E_x\), an affine subspace of dimension d_x. Its image under quotient by S has exactly \(2^{d_x-\dim(K\cap K_x)}\) DISTINCT cosets of S: the kernel of this quotient on its tangent is precisely the pure selector intersection K∩K_x. This counts distinct feasible cosets, not the number of selector words with duplicates inside a fiber.

Consequently the exact probability that the uniform fiber contains some true selector extension of this PARTICULAR x* is
\[
 p_x=2^{\,d_x-\dim(K\cap K_x)-n-2m+q+k}.
\]
Because \(K\subseteq K_X\), the dimension inequality inside the space K_X gives
\[
 \dim(K\cap K_x)\ge
 k+\dim(K_X\cap K_x)-\dim K_X.
\]
Substitution yields the upper bound
\[
 p_x\le
 2^{-\left(n-q+2m-d_x-\dim K_X+\dim(K_X\cap K_x)\right)} .
\]
The inequality remains valid if the displayed lower bound on intersection happens to be negative (then it is simply weaker); no hidden exact equality of these arbitrary mixed selector subspaces is assumed.

## 3. Exact local dimension computation and the actual false-occurrence loss

The actual K_X, K_x and K_X∩K_x spaces are products of their local pure selector tangent spaces, even though the true K from S need not factor. At clause r denote by c_r the number of its actual positions whose variables are outside X, and by u_r the number of its actually TRUE positions outside X at x*. (Thus c_r=3−|r∩X| and \(0\le u_r\le c_r\).) The even-selector tangent restricted to any given set of j allowed positions has dimension \((j-1)_+\). This includes j=0 or1, for which there is no nonzero even variation.

It follows exactly that the local dimensions of K_X and its intersection with K_x are respectively \((c_r-1)_+\) and \((u_r-1)_+\). The contribution to the correction exponent in the previous display, apart from \(n-q\), is therefore
\[
 \begin{split}
 b_r&=2-(t_r-1)-(c_r-1)_++(u_r-1)_+\\
    &=3-t_r-(c_r-1)_++(u_r-1)_+ .
 \end{split}
\]
The number of false literal occurrences in the actual positions WITHIN X in that row is
\[
 f_{r,X}(x^*)=(3-c_r)-(t_r-u_r)
             =3-t_r-c_r+u_r .
\]
Their difference is
\[
 b_r-f_{r,X}=c_r-u_r-(c_r-1)_++(u_r-1)_+\ge0.
\]
For clarity, if c_r>=1,u_r>=1 this is zero; if c_r>=1,u_r=0 it equals one; if c_r=0 then u_r=0 and it is zero. Thus no case of an all-false allowed-position set was lost from the even-selector dimension counting.

Sum over actual rows and write \(F_X(x^*)\) for the total count of physical false literal occurrences of variables in X in the TRUE word x*. We obtain the simple universal bound
\[
 \boxed{\ p_x\le 2^{-n+q-F_X(x^*)}\ } .
\]
This is an actual source physical occurrence count, not the number of changed selector coordinates or the rank of a repeated alias. It accounts for the fact that making more truth directions available in an isotropic fiber forces many local selector variations to be lost.

If variable v occurs in \(P_v\) positive and \(N_v\) negative physical positions, every actual word makes at least \(\min(P_v,N_v)\) of its occurrences false. Hence
\[
 F_X(x^*)\ge\sum_{v\in X}\min(P_v,N_v).
\]
In particular if every actual variable occurs with both signs, \(F_X(x^*)\ge |X|\ge q\) and \(p_x\le 2^{-n}\). On balanced proper exact5 (two and three occurrences of signs), \(F_X(x^*)\ge2|X|\), so the stronger
\[
 p_x\le2^{-n-|X|}
\]
holds for every common isotropic S and every individual true word. These inequalities do not assume that the truth readouts in X are independent, or that the actual fiber contains x* uniquely.

## 4. GLOBAL uniform-fiber success, with exact pure-selector equality

Let \(\mathcal T\) be the set of actual original satisfying truth words. The event that a uniform S-fiber has ANY exact chart solution is the union, over x∈\(\mathcal T\), of the events that it meets that x's exact selector extension family. Different truth words may appear in the SAME affine fiber (if their difference belongs to the truth projection of S), so we take a UNION UPPER BOUND, not assert additive disjoint probabilities. The preceding individual bound gives
\[
 \Pr[\text{uniform S-fiber is consistent}]
 \le \sum_{x\in\mathcal T}2^{-n+q-F_X(x)} .
\]
If every variable occurs with both signs this is at most \(|\mathcal T|/2^n\), precisely the uniform independent original truth-word success probability. On balanced exact5 it is at most \(2^{-|X|}|\mathcal T|/2^n\). In particular changing the common-isotropic directions to include any free actual truth support can only worsen this bound for that balanced source.

For the PURE SELECTOR tangent S (all 2m selector directions, truth projection zero), equality with \(|\mathcal T|/2^n\) holds: each coset has a single fixed actual truth word and all its selectors, hence is consistent iff that actual word satisfies the source. These feasible cosets are disjoint across distinct truth words. Therefore on the stated two-sign source family, no common-isotropic space WHATSOEVER improves uniform random parallel-fiber consistency probability above uniform truth guessing on this exact natural odd-selector SAT chart. This is a complete probability bound for uniform fibers over an arbitrary such S, not merely for greedy, maximum or near-maximum S, and not merely for testing whether a sampled Jacobian is full row rank. A perfect exact inside-fiber solver cannot improve its hit probability under this sampling law. On a sparse satisfying-word YES instance the uniform sampler can be exponentially rare.

A nonuniform or target-directed fiber selection may do much better; so may a source-independent exact search across particular algebraic fibers, a different semantic chart, or a method using original physical rows directly. The bound does not apply to those arbitrary algorithms and is not a complexity lower bound.

## 5. Physical paid-near extension, with careful chart meaning

The ultimate source question allows fixed-gap physical near words, not necessarily exact ones. The same counting proof gives a scoped near-selector version.

Fix an actual original word x, not necessarily satisfying all rows. Let R be an actual set of PAID original clause IDs including every clause which x fails. For clauses outside R require the odd selectors to choose only actually true literal positions, just as before. For clauses in R impose ONLY odd selector parity (all four local odd choices allowed), removing their selector product conditions. This gives a true affine selector extension family for the particular x,R; it is nonempty because all uncharged clauses are satisfied. These are real physical row IDs and we do not forget the actual truth objective or assume all paid rows failed.

On every uncharged clause the previous calculation gives exponent contribution at least its false-X literal occurrence count. On a paid clause the local selector tangent of the x,R family is the full two-dimensional even tangent; its intersection with the local K_X is K_X itself, so the local exponent contribution is exactly \(2-2-\dim K_{X,r}+\dim K_{X,r}=0\). The identical quotient-coset argument therefore gives
\[
 p_{x,R}\le 2^{-n+q-F_{X,\bar R}(x)},
\]
where \(F_{X,\bar R}(x)\) counts actual false occurrences of variables in X on UNPAID rows. Since a proper ternary paid clause removes at most three such occurrences, on balanced proper exact5
\[
 F_{X,\bar R}(x)\ge2|X|-3|R|,\qquad
 p_{x,R}\le2^{-n-|X|+3|R|}.
\]
The actual probability is of course at most one.

In particular define a near-witness-compatible chart word as an actual word x with at most r failed original physical rows, selector-consistent on every original row that x satisfies, and arbitrary odd selectors on the failed rows. Here R is uniquely the actual failed-row set of x. Let \(\mathcal T_{\le r}\) be the set of actual original truth words with at most r failed rows. Union bound yields on balanced proper exact5
\[
 \Pr[\text{uniform fiber meets such a near-witness word}]
 \le \min\{1,\ 2^{3r-|X|}|\mathcal T_{\le r}|/2^n\}.
\]
For a more permissive actual chart defect threshold of at most r paid selector-product rows, allow any R of size <=r containing the original failed rows (possibly also some satisfied rows whose selectors are inconsistent). Union over these actual paid-row sets adds at most \(\sum_{i=0}^r\binom mi\) as a factor. If counting individual violated selector-product equations, their affected row set also has size <= that count, so this same permissive union upper bound covers them. We do not claim the factors are tight for linear r. For r=0 the exact theorem of Section 4 is recovered. In contrast, a near physical truth word ignoring selector witness consistency even on its satisfied rows need not be a near-witness-compatible point of this approximate chart; no probability bound on such an unrelated sampling criterion is asserted here. This distinction is essential for the fixed-gap goal.

## Scope

The exact bound is a uniform affine-coset sampler limitation for every common isotropic direction space of the ACTUAL odd-selector quadratic SAT representation, proved from true selector extension counts and actual source occurrence signs. It gives no generic lower bound against nonuniform/target-acquired fibers, different semantic charts, direct methods using original rows, or all approximate SAT algorithms. The optional near-witness bound explicitly spells out the paid physical row and chart conditions and preserves their distinction from merely returning a near physical truth word. No assumption of source expansion or native highgirth is involved, no general NP inclusion or solver lower bound follows, and no raw experiment is used.

Independent NAV mathematical audit PASS Sections 2–5: exact genuine selector image coset count, subspace intersection lower bound inside K_X, every local dimension/false-X inequality, union-only upper and pure-selector equality, and paid-near full local tangent/physical row union scope. Root independent finite semantic chart control used n=3,m=2 opposite OR3 clauses (six distinct satisfying truth words, 12 complete selector witnesses), exhaustively checked all 328 common isotropic spaces and 1,968 individual fixed-target counts. Every p_x<=1/8, no uniform fiber hit fraction exceeded 3/4, pure selector attained 3/4. This is a finite semantic probability control, not exact5 raw or arbitrary algorithm lower. No physical compiler replay.
