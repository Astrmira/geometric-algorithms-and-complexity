# C7: exact arbitrary-alphabet scheduled cubic-envelope criterion

This is an exact characterization of the strict simple-switch version of the specified-time problem. It is not an unrestricted word-alone classification, not a claim that all DS3 words are feasible, and not an asserted polynomial-time bit algorithm for exact feasibility at the boundary. It improves finite sample-only tests by including genuinely necessary tail-at-infinity constraints.

## 1. Factored positivity system

Let a word W=(w_0,...,w_L) with adjacent labels distinct use n active labels, and prescribe t_1<...<t_L. Seek one polynomial p_i of degree at most 3 per label, such that the designated winner is uniquely maximal on each open run, only the two adjacent winners tie at a switch, and their difference has a simple zero there. Subtract one polynomial in common, so the coefficient space has dimension at most D=4(n−1). Let E be its linear subspace cut out by the switch equations
p_{w_{k-1}}(t_k)=p_{w_k}(t_k).
For one open run and a competitor j other than the winner a, put q=p_a-p_j. Divide q by all its designated endpoint factors:
* at finite left endpoint l, divide by x-l if j is the preceding label;
* at finite right endpoint r, divide by r-x if j is the following label.
These factors are strictly positive in the run interior and are genuine polynomial factors on E. If both apply, divide by their product. The resulting polynomial F, of degree at most three, depends linearly on the coefficient vector in E. On each unbounded run change variable to outward distance x≥0 from the finite endpoint. On each bounded run use the original coordinate on [l,r].

The prescribed strict envelope with simple switches exists if and only if every resulting F is strictly positive on its closed finite interval or on its closed half-axis [0,∞). Indeed interior signs are unaffected by positive factors. At an endpoint with no prescribed tie positivity means no additional maximum label ties there. At a factored endpoint positivity of the quotient is exactly the strict nonzero one-sided derivative condition. Conversely a simple switch and strict winner signs give positive endpoint quotient by division and continuity. This also covers an interval with the same competitor on both endpoints. A single active label and no switches is trivial.

## 2. A complete finite dual criterion with infinity pruning

For each bounded interval use the linear evaluation vectors of its F in the dual E*. For each half-axis F, initialize its allowed degree d to its formal degree upper bound (3 minus its number of factored finite endpoints). Use the compactification
\[
 \widehat F(u)=(1-u)^d F(u/(1-u)),\qquad 0\le u\le1.
\]
This is a polynomial in u, linear in the coefficients. At u<1, its sign is exactly the finite sign of F. At u=1, it is the coefficient of x^d in F; this value is necessarily nonnegative for any feasible bank even if the actual degree drops below d. As E may already force leading terms to vanish, d need not be the actual degree. Mark evaluations on bounded intervals and on u<1 as finite, and u=1 as infinity. For d=0 the infinity value is the same constant as every finite evaluation and can also be regarded as finite.

Choose any basis of E, and collect all these dual vectors into the compact set K (a finite union of polynomial images of compact intervals). There are two alternatives:
1. If 0∉conv K, strict separating hyperplane gives p∈E with all evaluations strictly positive. Compact separation makes the margin uniform, and all original finite constraints are therefore satisfied.
2. If 0∈conv K, the convex version of Carathéodory's theorem gives a relation \(\sum_{\nu=1}^m \lambda_\nu v_\nu=0\), with \(m\le\dim E+1\le4(n-1)+1\), \(\lambda_\nu>0\), and \(v_\nu\in K\). If at least one participating evaluation is finite, any genuine feasible bank gives a strictly positive evaluation for that term and nonnegative evaluations for every other term, contradicting the relation. This proves infeasibility.
3. Otherwise every participating evaluation is at infinity. The same relation forces all their leading coefficients to vanish in any feasible bank. Impose these linear equalities on E, and decrement the allowed degree of each corresponding half-axis polynomial by one. These new constraints lose no feasible bank. If some constant polynomial is forced zero, it is infeasible; equivalently use the finite interpretation for d=0 above. Reconstruct K and repeat.

Every iteration in step 3 consumes at least one allowed-degree decrement, and no half-axis starts at degree above 3. There are two tails and n−1 competitors on each, hence at most 6(n−1) decrements, then one terminal separation or infeasibility step. This remains valid even if some leading-zero equation is already identically zero on E. At every stage, the current E and degree upper bounds contain every genuine solution of the original problem; if a strict separator is found it itself satisfies the original constraints. Consequently this is a complete, finite, necessary-and-sufficient criterion including all possible leading-degree degeneracies. An infeasible schedule has a certificate consisting of at most 6(n−1)+1 positive-dependence relations, each with at most 4(n−1)+1 dual evaluation vectors, with the stated leading-zero deductions between stages. Degenerate spaces of dimension zero are included (every evaluation vector is zero).

For rational switch times, all subspaces and factor/compactification maps are over Q. If a real strict bank exists, the procedure terminates at a strict separator in a rational subspace. Strict positivity is open inside that subspace because all domains are compact at this final step and there are finitely many continuous polynomial evaluation maps. The rational subspace has a rational basis, so a sufficiently close rational point is also a strict separator. Thus rational times with any real strict solution always admit a rational strict bank, whether or not leading-degree ties are forced. Conversely a rational bank is trivially a real bank. No polynomial bit bound is claimed.

For rational times, an infeasibility certificate can use real-algebraic evaluation positions and relation weights: at each stage the finite relation conditions, the interval restrictions and the positivity of weights are a finite system of polynomial equalities and inequalities over Q. By transfer to the real closed field of real-algebraic numbers if such a real tuple exists an algebraic tuple exists. This also follows by exact semialgebraic sampling. They can therefore be checked by exact algebraic arithmetic; no bound asserting polynomial algebraic degree or height is made.

## 3. A separate polynomial-size conic formulation

The same factored system is equivalent to an exact affine second-order-cone feasibility problem with rational data for rational times. Each F is strictly positive on its entire closed domain if and only if it has a positive lower bound there: compactness handles bounded intervals; on a half-axis a strictly positive polynomial is either a positive constant or eventually tends to +∞, so it too has positive minimum. There are finitely many F, and they are linear in p. Thus a global positive rescaling gives every F≥1. Conversely such a normalized system is strict.

For completeness, any real polynomial P of degree at most three nonnegative on [0,∞) can be written as S(x)^2+xT(x)^2 with S,T affine. For nonzero P, factor over the reals. Positive real roots have even multiplicity; the zero root may have any multiplicity; negative roots give factors x+a with a>0. These are squares, x, or \((\sqrt a)^2+x\). An irreducible monic quadratic \(x^2+bx+c\) has c>0 and b+2√c>0, and equals \((x-\sqrt c)^2+x(b+2\sqrt c)\). Positive constants are squares. The identity
\[
 (s^2+xt^2)(u^2+xv^2)=(su-xtv)^2+x(sv+tu)^2
\]
combines factors. The degree bound follows since the squares are nonnegative at +∞ and cannot cancel leading terms. Zero has the trivial representation.

For [l,r] use x=(l+ry)/(1+y), multiply by (1+y)^3, and apply the half-axis representation. Substitution back gives \(P(x)=(x-l)A(x)^2+(r-x)B(x)^2\) with affine A,B (positive constant factors absorbed into them). This also works for degree below three, including constants.

These representations equivalently allow each square to be a sum of affine squares, represented by a 2×2 symmetric positive semidefinite Gram matrix on (1,x). For F−1, coefficient matching supplies affine linear equations in the p coefficients and the two Gram matrices per run/competitor. A symmetric 2×2 PSD block \(\left[\begin{smallmatrix}a&b\\b&c\end{smallmatrix}\right]\) is exactly the second-order constraint \(\|(2b,a-c)\|_2\le a+c\). Hence just O(n(L+1)) blocks and linear coefficient constraints suffice. The formulation allows leading degeneracies without enumerating degree profiles. Ordinary numerical SOCP feasibility does not by itself establish exact rational or algebraic feasibility at weakly infeasible boundaries; the preceding exact convex-hull criterion is the mathematically certified alternative.

## 4. Why infinity cannot be omitted: an explicit six-run example

Consider W=CABABC at switches 1,2,3,4,5. It obeys the DS3 pairwise alternation bound, but the common tail C forces all polynomials' cubic leading coefficients equal (otherwise another label beats C on at least one tail). Then B−A has degree at most two and cannot perform its three prescribed simple switches at 2,3,4. Thus there is no whole-axis strict realization.

Nevertheless for every M≥6 there exists a rational bank satisfying the entire strict word on the finite truncation [−M,M], with all switches simple and no additional maximum ties there. Set
\[
 C=0,\quad q=(x-1)(5-x),\quad
 A=q-\tfrac32\lambda(x-1),\quad
 B=A+\lambda(x-2)(x-3)(x-4),
\]
where \(0<\lambda\le1/[2(M+2)^2]\) is rational. Then
\[
 A=(x-1)(5-x-\tfrac32\lambda),\qquad
 B=(5-x)[x-1-\lambda((x-2)^2+1/2)].
\]
A is positive on its prescribed intervals (1,2),(3,4), B on (2,3),(4,5); the difference has exact alternating signs at the three simple internal switches. On x≤1 within the truncation both are nonpositive with the correct sole endpoint tie, and on 5≤x≤M the B bracket is positive while A is strictly negative, again with just the specified tie. The derivative at each C switch is nonzero. The normalized quotients at every finite test position therefore satisfy strict positivity for small enough λ, no matter how many finite positions are specified in advance. In particular no positive linear combination involving **only finite evaluation vectors** can certify nonrealizability in the initial switch space.

An explicit three-vector certificate including infinity is immediate. Write a,b,c for the leading cubic coefficients of A,B,C. The factored left-tail comparison C−A has infinity evaluation a−c; the right-tail comparison C−B has infinity evaluation c−b. Since B−A is \((b-a)(x-2)(x-3)(x-4)\) on the switch space, its factored quotient on the B interval (2,3) at x=5/2 is (3/2)(b−a). The sum of that finite evaluation with 3/2 times each of the two infinity evaluations is identically zero. This certifies infeasibility and explains exactly why truncating the whole line and checking only finitely many midpoints or switches can fail. This is a separate infinity phenomenon, not a new shortest forbidden word (the common-tail rule already excludes this word).

## 5. Relation to earlier C7 work

The previous leading-root interval LP is a low-dimensional necessary relaxation; this criterion is instead exact for arbitrary alphabet and specified times under the strict simple-switch convention. It avoids relying on a finite list of old patterns. It does not decide existence over all variable schedules with this convex method, because switch coordinates are then variables and the system ceases to be affine. The all-time four-letter and length≤12 distinct-tail classifications remain stronger in those special scopes. Exact independent controls are in replay.py/results.json, including the six-run truncated family and its negative dual, a positive common-tail bank requiring leading-degree pruning, and the monograph's five-letter finite certificate.
