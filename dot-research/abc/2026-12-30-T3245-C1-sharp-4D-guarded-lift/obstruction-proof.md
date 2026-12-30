# Two-sided line guards obstruct every fixed-degree rational lift to three-dimensional balls

The two-feature angle theorem applies to coordinate-preserving graph lifts. This theorem removes that coordinate-span restriction by a different idea: the six independent parameter jets of a moving double line. It uses a symmetrically guarded rich-line table, not just the one-sided singleton-prefix table.

## 1. Quantitative statement

Fix d≥2. Let P be N distinct rational planar stock labels of coordinate bit length at most B≥1. Let \(\mathcal L\) be M distinct actual lines through stock pairs, each with at least d+1 labels, with \(r_L=|P\cap L|\). Suppose \(U\subseteq\mathbb R[x,y]_{\le d}\) is a common real polynomial space of dimension \(1\le m\le5\).

For each requested nonvertical line \(L\), suppose there is \(q_L\in U\) with coefficient max norm one, and at least d+1 distinct pinned stock points p of L satisfying
\[
 q_L(p)\le0,\qquad q_L(p+h e_y)\ge0,\qquad
 q_L(p-h e_y)\ge0,\qquad e_y=(0,1).                  \tag{1}
\]
Here \(0<h\le1\) is a common positive guard distance; either strict inequality or weak signs as displayed work. The proof also works if individual pinned points have smaller positive distances at most h, using their own distance for Taylor estimates. There is \(C_d>0\), independent of U, N, its coefficient conditioning or the number of requests, such that if
\[
                       h<2^{-C_d(B+1)},              \tag{2}
\]
then for \(J=md\le5d\)
\[
                  \sum_{L\in\mathcal L}r_L
                   \le (J+1) N + J M.                \tag{3}
\]
No off-line sign assumptions are needed for the bound itself. Vertical lines can be included without the two-sided hypothesis: their total stock incidence is at most N. If \(r_{\min}\ge2J\), (3) implies incidence mass at most \(2(J+1)N\). In particular, a table of simultaneously rich lines with \(r_{\min}\to\infty\) and \(\sum r_L/N\to\infty\) cannot satisfy (1) for all its lines in any such shared space.

We prove (3) via a proper algebraic locus in the dual plane. Its key point is that a five-dimensional space cannot contain nonzero double-line multiples for every generic line, even if the polynomials have arbitrarily high fixed degree.

## 2. The six-jet double-line lemma

Write a nonvertical line as \(\ell_{s,t}(x,y)=y-sx-t=0\). Let \(T(s,t)\) be the following linear map on degree≤d polynomials:
\[
   T(s,t)q=
   \big(\text{coefficients of } q(x,sx+t),\
        \text{coefficients of } q_y(x,sx+t)\big).
\]
Use \(d+1\) and d padded univariate coefficients, respectively. In the coefficient basis its matrix entries are polynomials of degree≤d in s,t. Its kernel consists exactly of polynomials divisible by \(\ell_{s,t}^2\): substituting \(y=Y+sx+t\) expands q as a polynomial in Y, whose constant and linear coefficients are the two restrictions above.

**Lemma.** For every polynomial linear space U of dimension at most five, the restriction \(T(s,t)|_U\) is injective for some real s,t.

Suppose otherwise. Choose a fixed basis of U, so the matrix \(T(s,t)|_U\) has generic rank r<m. There is a nonempty open rectangle in the parameter plane on which the rank is r and a chosen r×r minor is nonzero, shrinking the rectangle if necessary. If r=0 use a constant basis coefficient vector. Otherwise solve the kernel system by fixing one free coefficient to one and other free coefficients to zero; using the nonzero minor for the r pivot coefficients gives rational real-analytic coefficients on this rectangle. Because the rank is constant, the solution satisfies all rows of the matrix and is never zero. (All rows and columns outside the pivot sets are accounted for by the rank-r condition.)

This supplies a nonzero analytic polynomial-valued family \(q(s,t)\in U\) divisible by \(\ell_{s,t}^2\) for every parameter in the rectangle. Expand it in shifted coordinate \(Y=y-sx-t\). Its coefficients in x,Y are analytic in parameters, and the Y⁰,Y¹ terms vanish identically. Let a≥2 be the first Y exponent whose coefficient polynomial in x is not identically zero over the rectangle. Such a exists since q is never zero. Factor
\[
                   q(s,t;x,y)=\ell_{s,t}(x,y)^a
                                      v(s,t;x,y)
\]
with analytic polynomial coefficients of v. At some parameter in this rectangle \(v(s,t;x,sx+t)\) is not identically zero as a polynomial in x. Fix such a parameter; write its \(\ell,v\) for the specialized polynomials.

Differentiate with respect to s,t, keeping x,y fixed. All six polynomials
\[
     q,\quad q_s,\quad q_t,\quad q_{ss},\quad q_{st},\quad q_{tt}
\]
belong to U, because U is a fixed linear subspace and the parameter coefficient vector is analytic. Their leading orders in the line factor are as follows:
\[
\begin{array}{lll}
 q=\ell^a v,\\
 q_s=-a x\ell^{a-1}v\pmod{\ell^a},&
 q_t=-a\ell^{a-1}v\pmod{\ell^a},\\
 q_{ss}=a(a-1)x^2\ell^{a-2}v\pmod{\ell^{a-1}},&
 q_{st}=a(a-1)x\ell^{a-2}v\pmod{\ell^{a-1}},&
 q_{tt}=a(a-1)\ell^{a-2}v\pmod{\ell^{a-1}}.
\end{array}
\]
These leading terms establish linear independence. In any dependence, reduce modulo \(\ell^{a-1}\) and divide the remaining common factor \(\ell^{a-2}\); on the line the leading relation is a quadratic polynomial in x times the nonzero polynomial \(v(x,sx+t)\). The real polynomial ring in x is an integral domain, so the three second-derivative coefficients are zero. Then reduce modulo \(\ell^a\) to establish both first-derivative coefficients zero, and finally the coefficient of q is zero. Thus U has dimension at least six, a contradiction. This also handles generic multiplicity a>2 without assuming that the first available kernel element has multiplicity exactly two.

The dimension cutoff is sharp for the linear-space lemma alone: the full six-dimensional quadratic polynomial space contains \(\ell_{s,t}^2\) for every line. This is not a claim that every six-dimensional linear system comes from some Euclidean ball geometry.

## 3. A uniform nonzero dual polynomial

Equip degree≤d polynomial coefficient space with its Euclidean norm. Choose an orthonormal coefficient frame of U, and let A(s,t) be the matrix of \(T(s,t)|_U\) in this frame. Each of its m×m minors is a real polynomial in s,t of degree at most \(J=md\).

By §2 at least one of these minors is a nonzero polynomial. Moreover, the maximum absolute coefficient over *all* its maximal minors has a positive uniform lower bound \(c_{d,m}>0\), independent of U and the frame. Indeed frame entries lie in a compact real Stiefel manifold, the coefficients of the finitely many minors are continuous functions of the frame entries, and their max is continuous and positive everywhere by §2. Its minimum is positive. The finitely many choices \(m\le5\) can be handled by a uniform constant depending only on d. There are also uniform upper bounds on these coefficients, since the entries are fixed-degree polynomial expressions in bounded frame vectors. This gives a bit-independent nondegeneracy constant and requires no numerical assumptions on arbitrary initially chosen bases or any quantifier-elimination bounds.

For any particular frame choose one maximal minor F(s,t) achieving a coefficient of magnitude at least \(c_{d,m}\) and divide by its positive coefficient max norm. Thus
\[
                \deg F\le J,\qquad
                \|F\|_{\rm coeff,\infty}=1.          \tag{4}
\]
This one normalized dual polynomial is common to all the requested lines.

## 4. Two-sided real guards force small matrix minors

Coordinate magnitudes on the actual rational input stock are at most \(2^{O(B+1)}\); on its vertical h-neighborhood the same bound holds. Since q_L is a normalized degree≤d polynomial, the absolute second y derivative is uniformly bounded by \(H=2^{O_d(B+1)}\) on all the pertinent small vertical intervals.

At a pinned point p, Taylor's formula with bounded second derivative implies
\[
 q_L(p\pm h e_y)
       =q_L(p)\pm h(q_L)_y(p)+E_\pm,\qquad |E_\pm|\le Hh^2/2.
\]
The two miss inequalities in (1), and \(q_L(p)\le0\), therefore imply
\[
       |q_L(p)|\le Hh^2/2,\qquad
                       |(q_L)_y(p)|\le Hh/2.            \tag{5}
\]
For the first inequality, add the two miss bounds. For the second bound use either sign to bound the corresponding derivative; the term \(-q_L(p)\ge0\) can only strengthen the constraint. The estimates continue to hold for a smaller individual positive guard distance.

Every requested nonvertical line has rational slope and intercept of \(O(B+1)\) bits, since it is determined by two distinct B-bit labels. The scalar x coordinates of its d+1 pinned labels are distinct. Interpolate both restriction polynomials \(q_L(x,sx+t)\) and \((q_L)_y(x,sx+t)\), of degree at most d and d−1. A rational Vandermonde submatrix of fixed size has inverse entries of magnitude \(2^{O_d(B+1)}\). Using (5) and \(h\le1\), every resulting restriction coefficient is consequently bounded in absolute value by
\[
                                h\,2^{O_d(B+1)}.          \tag{6}
\]

In the common orthonormal frame write q_L by its coefficient vector \(\alpha\in\mathbb R^m\). Its Euclidean norm is at least one (the ambient coefficient max is one), so \(|\alpha_j|\ge1/\sqrt m\) for some j. Equation (6) states that every coordinate of \(A(s,t)\alpha\) has the indicated small magnitude. For any square row submatrix E of A of size m, replacing its j-th column by \(E\alpha\) multiplies its determinant by \(\alpha_j\), by multilinearity. All other columns' entries have magnitude \(2^{O_d(B+1)}\). Expanding the determinant along the replacement column now bounds every maximal minor in absolute value by \(h\,2^{O_d(B+1)}\). In particular, the *common* minor polynomial of (4) satisfies
\[
                      |F(s_L,t_L)|\le
                       h\,2^{O_d(B+1)}                \tag{7}
\]
on all actual requested nonvertical line parameters. Dividing by its positive coefficient max norm loses only the degree-dependent constant from §3.

## 5. Dual incidence bound at arbitrary rational input positions

For each stock point \(p=(x_p,y_p)\), its dual line in the (s,t)-plane is
\[
                            p^*:\ t=y_p-s x_p.
\]
Every requested nonvertical line through p corresponds to a distinct actual dual label on \(p^*\). Distinct original p yield distinct dual lines. The dual labels have rational coordinate bit length \(O(B+1)\).

Call p exceptional if at least J+1 requested nonvertical lines contain it. There are at most J exceptional stock points. Otherwise take J+1 of their distinct dual lines and J+1 dual labels on each. The rectangular evaluation matrix on all degree≤J bivariate monomials has full column rank: a kernel polynomial must vanish identically along each chosen actual dual line, hence must have their J+1 nonassociate linear factors; its degree is too small unless it is zero. The argument holds even when dual labels are repeated as intersections between these line lists.

Take a square full-rank submatrix of fixed size \(\binom{J+2}{2}\). Its rational inverse entries are \(2^{O_J(B+1)}\). By (7) its applied F values are bounded by \(h2^{O_d(B+1)}\). Recovering the F coefficient vector contradicts (4) if (2) holds with a sufficiently large degree-dependent constant. All but J stock points therefore belong to at most J requested nonvertical lines. Their total incidences, plus the exceptions, are at most
\[
                                JN+JM.
\]
Requested vertical lines are mutually parallel and their incidences are at most N. This proves (3). The exact double-factor case follows by the same dual-polynomial argument without needing a bit-length assumption at all.

## 6. Arbitrary fixed-degree rational or polynomial maps into true 3D balls

Let \(\Phi:\mathbb R^2\dashrightarrow\mathbb R^3\) be any one shared rational map with numerator and denominator degrees at most e per coordinate, defined at every actual input label and guard (in a representation with nonzero denominators there). No preservation of x or y, affine function-span condition, injectivity on the plane, coefficient bound, denominator lower bound, or Jacobian condition is assumed. Its coefficients may depend arbitrarily on stock size and guard precision. For polynomial maps take all denominators one.

Choose a common nonzero denominator \(D\) by multiplying the three denominators; then \(\Phi=(Y_1/D,Y_2/D,Y_3/D)\) with all Y_i and D of degree at most 3e. All true Euclidean ball powers multiplied by D² are polynomial scores in
\[
       U=\operatorname{span}\{D^2,Y_1D,Y_2D,Y_3D,
                                     Y_1^2+Y_2^2+Y_3^2\}.
\]
The dimension is at most five; degree≤6e. Indeed for each ball the numerator is
\[
 Q_C=(Y_1^2+Y_2^2+Y_3^2)
                -2\sum_i C_iY_iD+(\|C\|^2-R^2)D^2.
\]
Since D² is strictly positive at actual test points, the signs are exactly the physical ball signs. Under a strict finite hit/miss requirement this numerator is not zero; normalize its coefficient max. We can therefore apply (3) directly with \(d=\max(2,6e)\) (for polynomial map degree≤e the better \(d=\max(2,2e)\) suffices). The true rational map's own derivatives can be arbitrarily large near its poles: the Taylor argument uses only normalized polynomial numerators, so it avoids denominator conditioning altogether.

Thus a high-incidence family of actual rich planar straight lines, guarded symmetrically at sufficiently fine bit-controlled distances, cannot be realized simultaneously by **any** fixed-degree shared rational map into R³ followed by arbitrary actual Euclidean balls. This is not merely an obstruction to rational graph maps.

## 7. A genuine guarded planar precursor and the distinction from the original table

Use the HS rich-line stock in main note 75, with N base labels of B=O(k) bits, lines each of size at least k/4, and transversal greater than N/2048. The latter property implies the number of requested lines is greater than N/2048. Thus \(\sum_Lr_L/N\to\infty\) as k grows. Discard vertical requested lines if desired; their incidence mass is at most N, so the remaining mass still grows superlinearly. The incidence theorem itself allows keeping the vertical lines with no guard hypothesis.

Build a *new symmetrically guarded* planar strip table: for each base label p add the two labels \(p\pm h e_y\), using \(h=2^{-C'_{e}k}\) for a sufficiently large fixed multiplier (and decrease h to avoid coincident labels). For every nonvertical requested line, select exactly its original on-line base labels by an arbitrarily thin strip centered on that line, excluding all other base labels and both vertical guards at each on-line hit. The vertical guard displacement is genuinely transverse to any nonvertical line. All off-line guard labels remain off the line as well for sufficiently small h: the finitely many nonzero signed rational base distances in a fixed line equation admit a \(2^{-O(B+1)}\) lower bound, and the added height t is much smaller than this bound. Thus suitable positive strip widths exist for these strict finite tests. Add unused guard labels for vertical tests only if they are not part of the requested table: the analytic conclusion is from the nonvertical subfamily. This construction has at most 3N labels with log-bit stock coordinates, and each guarded strip request has exactly the original base hits. The guard labels cannot satisfy any of the nonvertical strip requests, so adding them leaves that subfamily's transversal unchanged. Removing vertical tests can only remove at most their contribution to incidence mass; we do not rely on an unproved lower bound on the transversal after removing vertical requests.

The symmetric table is a natural stronger precursor; it is **not** the original one-sided singleton-prefix table of note 75. The earlier graph-lift obstruction only needed a miss on one side; the current all-rational-map argument fundamentally needs two sides for (5). Genuine one-sided physical balls can have a normalized normal derivative bounded away from zero even at arbitrarily close hit/miss pairs, as the replay confirms. We do not claim arbitrary polynomial/rational maps are excluded for the original one-sided table by this proof. Neither do we exclude nonrational placements, degree growing with the stock, per-query maps, or arbitrary free physical ball realizations.

## Exact independent controls

The replay verifies the six-jet independence for moving multiple lines with multiplicities 2,3,4,7 and parameter-dependent nonzero remainders, including tiny rational parameter values; 48 coefficient-rank checks and 8 exact multiplicity tests. It independently checks 120 restriction-matrix ranks across five spaces, including the full quadratic dimension-six countercontrol (all 24 lines have a one-dimensional double-line kernel), dimension-five missing-xy/pencil spaces, an actual polynomial nongraph ball space, and a nonaffine degree-five space; 32 exact double-factor checks include the dimension-six controls. Four actual dual incidence banks of degrees 1,2,3,5 have precisely the planted exceptional stock points and 84 independently evaluated point-line degrees.

Three real rational maps \(\Phi(x,y)=((1-x^2)/(1+x^2),2x/(1+x^2),y)\) with true ball centers on the third axis realize five horizontal line traces with both vertical guards missed at distances \(2^{-40},2^{-120},2^{-240}\). This map genuinely lacks the original x in its affine-coordinate span. These are real positive controls for the permitted linear incidence case, not abstract polynomial sign assignments. Across these banks and separate real one-sided near-halfspace balls the replay verifies 1,152 exact physical powers, 1,293 guard/Taylor-related sign or derivative checks, and 3 nongraph-span rank controls. In the one-sided examples the normalized y derivative is exactly one for all three precisions, demonstrating the guard distinction. The general theorem follows from the six-jet/determinantal dual proof, not from numerical rank experiments.

This is independent of the preceding two-feature angle and denominator-excision methods. It exploits the dimension-five total true-ball numerator function space, the second normal vanishing forced by actual symmetric misses, and the dual algebraic incidence budget.
