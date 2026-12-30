# C6 addendum: direct low-degree rational curves on \(S^3\), without any radial or regular assumption

## Theorem

Let an arbitrary full-dimensional inscribed 4-polytope \(Q\) have all \(N\) of its distinct vertices on a single parametrized real rational curve \(v(t)\subset S^3\) with numerator and denominator degrees at most \(D\) in each of its four coordinates. Assume first this rational curve is not contained in any affine hyperplane. Choose one parameter for each distinct label. There are at most \(124D\) exceptional parameter labels and at most \(124D+1\) complementary parameter classes, each a cyclic-4 oriented matroid up to a global orientation reversal. Consequently
\[
     \alpha(Q)\ge \left\lfloor
             \frac{\lceil (N-124D)/(124D+1)\rceil}{2}\right\rfloor
\]
when the largest class has at least five labels, and in asymptotic form \(\alpha(Q)=\Omega(N/(D+1))\) for \(N\ge C(D+1)\) with sufficiently large absolute \(C\). No assumption that \(Q\) is simplicial is needed. This prohibits a polynomial independence saving from any subpolynomial-degree rational curve on the actual \(S^3\) itself. There is **no** direction-stock, regular-height, near-spherical-radius, fixed-axis, or lexicographic hypothesis here.

The same lower bound with the sum of degrees-plus-one holds for a union of such rational curves; affine-hyperplanar components do not obstruct it. Indeed all labels assigned to a component contained in an affine 3-plane are already independent except possibly one deletion: the hull can have at most one facet lying in that particular plane, and deleting one label from it hits that facet if it exists. Components of affine dimension at most two need no deletion at all.

For a fixed analytic curve defined near a compact interval and not lying in an affine hyperplane, the same result gives \(\alpha(Q)=\Omega(N)\), with the constant depending on the curve and interval, from a finite partition into cyclic classes. These are method obstructions, not a bound for arbitrary inscribed four-polytopes. In the separate near-shell direction model this direct S³ reasoning is not applicable to arbitrary regular height functions of the sampled curve; there one uses the previous dimension-three partition plus the persistent-graph theorem.

## 1. Generalized Rolle using initial Wronskians

For analytic functions \(f_0=1,f_1,\ldots,f_d\) on an open interval, define
\[
 W_k(t)=W(1,f_1,\ldots,f_k)(t),\qquad 1\le k\le d,
\]
the determinant of the functions and their derivatives of orders \(0,\ldots,k\). Suppose every \(W_k\) is nowhere zero on this interval. Then any nonzero linear combination of \(1,f_1,\ldots,f_d\) has at most \(d\) distinct zeros on the interval.

For completeness the short generalized Rolle proof is by induction on \(d\). The first Wronskian is \(f_1'\), nowhere zero. If a nonconstant combination has \(d+1\) distinct zeros, its derivative has at least \(d\) distinct zeros. Divide by the nonvanishing \(f_1'\); the resulting function is a linear combination of
\[
 1,\quad g_2=f_2'/f_1',\ldots,\quad g_d=f_d'/f_1'.
\]
Their initial Wronskians are again nonzero: expanding the first constant-function column and using the standard Wronskian multiplication identity \(W(a g_1,\ldots,a g_k)=a^k W(g_1,\ldots,g_k)\), obtainable from the Leibniz derivative rule by triangular row elimination, gives
\[
 W(1,g_2,\ldots,g_k)=W_k/(f_1')^k.
\]
The derivative quotient is nontrivial by this Wronskian independence; otherwise the original combination was a constant, which cannot have the required zeros unless it was identically zero. The induction hypothesis gives at most \(d-1\) zeros, contradiction. The base \(d=0\) is a nonzero constant. This proves the test.

It follows that every \(d+1\) distinct points \((f_1(t),\ldots,f_d(t))\) on such an interval are affinely independent. Their affine determinant sign for sorted parameters is constant by continuity on the connected ordered parameter simplex. This is the cyclic \(d\)-dimensional chirotope.

If \(1,f_1,\ldots,f_d\) are linearly independent analytic functions on a connected interval, each initial \(W_k\) is not identically zero. One elementary justification is Taylor elimination: at an interior point the Taylor coefficient sequences of these independent analytic functions are linearly independent (the analytic identity theorem ensures this), so finite Gaussian elimination gives an invertible linear recombination with distinct finite orders of vanishing. The leading term of the recombined Wronskian has coefficient equal to a nonzero product of leading Taylor coefficients times the Vandermonde in those distinct orders (the rows are falling factorial polynomials of consecutive degrees). This leading term is nonzero, proving the assertion for the original Wronskian as well. The argument applies to each independent prefix of the functions. For rational functions, nonvanishing on one connected pole-free interval is enough to conclude the rational Wronskian is not identically zero anywhere; otherwise rational identity would make the coordinate functions affinely dependent globally.

## 2. Degree count

For four rational coordinates of degrees at most \(D\), choose a common denominator \(Q\) and numerators \(P_j\) of degrees at most \(E_0\le4D\). The \(r\)-th derivative numerator of any coordinate has degree at most \((r+1)E_0\) over \(Q^{r+1}\), by the same elementary induction as the direction-curve proof.

Since the first function is 1, expand its column in \(W_k\). The remaining matrix uses derivative orders \(1,\ldots,k\). Clearing the denominator in each derivative row separately bounds the numerator degree of \(W_k\) by
\[
 E_0\sum_{r=1}^{k}(r+1)=E_0 k(k+3)/2 .
\]
For \(k=1,2,3,4\) these bounds are \(2E_0,5E_0,9E_0,14E_0\). Each is a nonzero numerator by the affine-nondegeneracy hypothesis and the preceding Wronskian argument. Together with the zeros of \(Q\), the total number of distinct real critical values is at most \(31E_0\le124D\). On every complementary open interval all initial Wronskians are nonzero. Every ordered sample there is therefore cyclic-4, by section 1.

A parameter at a critical value accounts for at most one label; invalid poles are not sampled. This proves the finite partition. For an analytic curve that extends to a neighborhood of a fixed compact interval and is not affine degenerate, the same finite-partition proof uses isolated zeros of its finitely many nonzero analytic Wronskians instead of degree counts.

The same general argument with \(d=3\) gives \(2+5+9+1=17\) times a common denominator degree at most \(3D\), recovering the preceding \(51D\) direction-curve bound. In dimension three the specific derivative-ratio reasoning gave the same condition explicitly.

## 3. Independent set in the original inscribed hull

Choose a largest cyclic class of \(m\) labels, \(m\ge\lceil(N-124D)/(124D+1)\rceil\), with \(m\ge5\). Its induced convex hull is a cyclic-4 simplicial polytope and every vertex is actual (as all lie on \(S^3\)). By the standard cyclic orientation or directly by the parity of appending a fifth row to the four sorted contact labels, every support tetrahedron in this induced hull consists of two disjoint consecutive pairs in cyclic label order. Indeed if all other sorted labels have even append parity, there can be no label between the first/second or third/fourth contact labels; if all have odd append parity, the first and last contact labels must be the first and last labels of the whole subset (consecutive cyclically), and the two middle contacts must be consecutive. Pick \(\lfloor m/2\rfloor\) alternating positions in the cyclic order, avoiding the wrap adjacency, so no support tetrahedron of this induced hull is wholly selected.

If any original true facet had all its vertices among these selected labels, its original supporting hyperplane would still expose exactly that same vertex set on the induced \(m\)-vertex hull. Since the original facet has affine dimension three and the induced hull is full-dimensional, it would be a genuine facet of the induced hull. The latter is simplicial and its facet inventory has just been hit, contradiction. This also treats an original nonsimplicial facet: it cannot survive wholly inside a cyclic-4 induced hull and still be nonsimplicial. Consequently the alternating independent set in the induced hull is independent in the original arbitrary inscribed hull.

This argument is why the direct S³ curve theorem does not depend on any additional geometric structure or on what the regular weights might have been.

## 4. Actual rational S³ control

The separate exact Python replay constructs four nondegenerate rational curves directly on \(S^3\), obtained by inverse stereographic projection of polynomial/rational spatial chart curves. Their coordinate degrees range from 6 to 12. It computes initial Wronskians with rows cleared of powers of the common denominator before taking symbolic polynomial determinants, verifies the degree numerator bounds, and isolates all their critical real roots by exact rational Sturm intervals. In total it finds 38 critical real roots and 38 sampled noncritical arcs, with 196 distinct rational samples and no exclusions. Every tested within-arc sorted five-row affine determinant has its one constant nonzero sign (33,889 exact integer homogeneous determinants). On representative largest-arc stocks of 13, 13, 13 and 11 actual \(S^3\) points it enumerates all genuine hull support facets using exact five-row determinant signs, verifies the full tetrahedron inventory equals all two-disjoint-consecutive-pair choices, and checks the alternating independent sets. There are 239 actual facets and 21,615 literal support signs. All tests passed native Python. These are actual inscribed four-dimensional stocks, not just a symbolic determinant model.

Combined with the previous six-curve \(S^2\) direction/rational regular tests, this independently controls both dimensions of the generalized Wronskian theorem.
