# C6: a full-polytope obstruction via guarded macroscopic pairs

The earlier c6-geometric-kinetic-complete construction gave a one-eighth asymptotic independent fraction only in its designated reciprocal 2+2 hypergraph. Here is a true complete-facet result for a guarded variant of that geometric model: every facet avoiding guard vertices is either a local cyclic facet or a designated reciprocal 2+2 facet. Consequently the actual inscribed four-polytope, including all its additional facets, still has a positive-fraction independent set. This is a model obstruction, not an assertion for arbitrary inscribed four-polytopes.

## 1. Setup and genericity

Use the complete local kinetic edge realization from c6-geometric-kinetic-complete: m≥3 distinct positive macro abscissas u_i, geometric local labels b_i=16^i, i=0,...,k−1, k≥5, F(t)=(2t³/3,t⁴/6), and the local polynomial bank B(b) specified there, with independent nonconstant affine parameter maps z=α_u v+β_u. Require genericity only that no three local height points are collinear at any parameter arising from a distinct macro pair. For rational macros and rational α_u≠0 this is achieved by choosing rational β_u outside finitely many exceptional values: each triple's secant residual in z is a nonzero quadratic, since its leading coefficient is the nonzero secant residual of b² for three distinct abscissas. All our other assertions hold for every such affine choice.

For small positive δ put λ=δ⁴. Use the same main sites
\[
 X=u+\lambda b,\quad Z=F(u)+\lambda bF'(u)+\lambda^2 B(b),\quad P=(X,\lambda^2 Z).
\]
Add exactly two guard sites per macro, at t=u−δ,u+δ:
\[
 P_t=(t,\lambda^2F(t)).
\]
For small δ all sites are distinct. Their stereographic lift to the unit 3-sphere gives every site an extreme vertex, and its facet structure equals that of the paraboloid lifting up to the usual homogeneous row transformation. For the analysis below, use affinely scaled four-dimensional lifted coordinates
\[
 L(P)=(X,Z_1,Z_2,X^2+\lambda^4\|Z\|^2)
\]
for main and guard sites. This is an invertible affine scaling of ordinary paraboloid coordinates. Compactness arguments use these scaled coordinates, not normals in the increasingly flattened physical coordinates.

## 2. Designated facets survive the guards

For any two distinct main macros u,v and any reciprocal pair of strict local kinetic edges, the four contact equations yield a unique sphere as already proved. Its power coefficients converge to those of the macroscopic quartic
\[
 q(t)=\frac{(t-u)^2(t-v)^2}{D},\quad D=u^2+4uv+v^2>0.
\]
The contact coefficient system after within-leaf subtraction and division by λ has an invertible limiting matrix. Its entries are polynomials in λ, so their solution differs from its limit by O(λ) for fixed input data. At every guard t near u or v, the limiting macro power is Θ(δ²), and at every other guard it stays bounded below by a positive constant as δ→0. The extra corrections are O(λ)+O(λ⁴), uniformly for the finitely many guards. Since λ=δ⁴, all guard power comparisons are positive for sufficiently small δ. Main-site comparisons already have strict signs by the existing local contact proof. Thus every designated reciprocal 2+2 strict sphere survives and gives a genuine facet on exactly those four vertices. Such a sphere exists for any macro pair because each local lower hull has at least one strict edge under genericity. An additional guard is strictly off its hyperplane, ensuring affine dimension four.

## 3. No other cross-macro facets avoiding guards

We show that for all sufficiently small δ, every facet containing only main vertices is either entirely in one macro or uses exactly two vertices from each of two distinct macros, with each pair a strict kinetic edge at the other macro's parameter.

Suppose this fails along a sequence δ_n→0, λ_n=δ_n⁴. There are finitely many main labels, so choose a subsequence whose offending facets have the same vertex set. Normalize each supporting affine form in the scaled lifted coordinates to Euclidean coefficient norm one, orienting it to be nonnegative on the whole point set. Extract a convergent subsequence of coefficients. Let its polynomial restriction to a main macro with infinitesimal scale dropped be
\[
 q_n(t)=a_{0,n}+a_{1,n}t+a_{2,n}F_1(t)+a_{3,n}F_2(t)+a_{4,n}t^2.
\]
The limiting polynomial q is nonzero: the five functions 1,t,(2/3)t³,(1/6)t⁴,t² are linearly independent, and the coefficient limit still has norm one.

At any macro u supporting at least one of the chosen main vertices, equality at that site gives q_n(u)=O(λ_n), because labels and local B data are fixed and bounded. Both guard comparisons give q_n(u±δ_n)≥−O(λ_n⁴), since the only omitted guard lift term is the squared-norm correction. Taylor expansion at u, division by δ_n, and λ_n/δ_n→0 therefore force q'(u)=0 as well as q(u)=0. More explicitly the plus-guard comparison bounds \(\liminf q_n'(u)\) below by zero, and the minus-guard comparison bounds \(\limsup q_n'(u)\) above by zero. The second derivative remainder is uniformly O(δ_n²) since coefficients and macro locations are bounded.

A nonzero quartic cannot have three distinct double roots. Hence an offending facet cannot use three or more main macros. If it uses exactly two, u,v, then q(t)=K(t−u)^2(t−v)^2. At a third macro fixed main vertices converge to that third macro, and support nonnegativity gives K≥0. Since K≠0 and m≥3, K>0. In particular the limiting coefficient a_4=KD>0 and dividing by it gives precisely the normalized macroscopic sphere form from section 2.

Suppose the facet has two labels a,h in macro u. Subtract from its affine form within that macro the linear interpolation in b through these two (zero) contact values and divide by λ_n². In the limit this gives, for every local label b, the secant residual of
\[
 a_2 B_1(b)+a_3 B_2(b)+a_4 b^2
 =a_4\bigl(b^2-pB_1(b)+qB_2(b)\bigr).
\]
The affine terms cancel exactly; the λ⁴ norm correction after division tends to zero. This residual is nonnegative at all b because the original supported values are nonnegative, and zero at any other contact label in that macro. The generic no-three-collinearity hypothesis shows that it is strictly positive at every b other than a,h, hence these two are a strict local kinetic edge and there cannot be a third contact in the macro.

If a facet uses exactly two macros but contains only one vertex in one of them, it must contain at least three in the other: every three-dimensional facet of a four-polytope has at least four affinely independent vertices. This was just ruled out. Therefore exactly two vertices in each macro, both strict reciprocal pairs, is the only cross-macro possibility. The contradiction proves the assertion for all sufficiently small δ.

## 4. Local cyclic facets

Within a main macro u, make an invertible affine change of the scaled lifted coordinates to subtract constants and the linear tangent terms in b, and divide by the nonzero powers of λ. The local points become
\[
 \bigl(b,B_1(b),B_2(b), b^2+\lambda^2\|Z\|^2\bigr).
\]
As λ→0 this is affinely equivalent to the ordinary four-dimensional moment curve \((b,b^2,b^3,b^4)\): B_1 has nonzero b³ coefficient \(2/(3\alpha_u)\) with lower b² terms; B_2 has nonzero b⁴ coefficient \(1/(6\alpha_u^2)\) with lower b³ and b² terms. Every five distinct labels of the limiting moment curve have nonzero affine determinant, hence all oriented determinant signs persist for sufficiently small λ. In particular the local hull is four-dimensional and simplicial, and its facets have the cyclic four-polytope vertex-set description: two disjoint consecutive pairs in cyclic label order. This description follows directly by noting that an affine contact functional along the moment curve is a quartic with four distinct roots. To be nonnegative at every other sampled b, its negative sign intervals between roots must contain no other sampled b, or, after reversing sign, the two exterior negative tails must contain no sampled b and the middle negative interval must be empty. This yields exactly two cyclically consecutive pairs. The determinant signs ensure the same classification in the perturbed bank.

Any facet of the full polytope having all its vertices in a single macro must also be a facet of that macro's local hull: restrict the global support; its contact dimension is three, and the local hull is four-dimensional. Thus it has the described cyclic adjacency property.

## 5. Independent fraction in the full polytope

At each macro keep a parity set containing floor(k/2) labels and no two cyclically adjacent labels (if necessary remove the wrap endpoint). Consequently no local cyclic facet can be fully present, regardless of later deletions.

Apply the directional window argument of c6-geometric-kinetic-complete to this parity set. Discard at most one label whose closed window [h/2,2h] contains the local hypothetical diagonal parameter z_0=α_u u+β_u. Retain whichever side has more labels, giving at least floor(k/4) labels. Every local strict edge among them is exposed only toward other macro parameters on one fixed side of u. Keep only the macros sharing the majority choice of that direction, at least ceil(m/2), and select their retained main labels. Do not select any guard vertices.

Every full facet containing a guard is automatically hit by the omission of the guard. A guard-free single-macro facet cannot lie inside the selected parity set by section 4. A guard-free cross-macro facet is exactly a designated reciprocal 2+2 by section 3, and cannot be wholly selected because two retained macros point in the same direction. This proves
\[
 \alpha(Q)\ \ge\ \lceil m/2\rceil\lfloor k/4\rfloor,\qquad N=m(k+2).
\]
In particular as m,k grow this guarded architecture has α(Q)/N≥1/8−o(1), despite the complete local kinetic edge schedule. Rational δ sufficiently small gives rational three-dimensional sites and hence rational inscribed coordinates.

The result does not prove that all four-dimensional inscribed polytopes have such independent fractions. The earlier unguarded geometry may have additional facets; the two per-macro guarding rule is essential to this classification. It does show that one natural way to realize and cleanly isolate a one-axis complete pair schedule cannot yield the desired polynomially small independence.
