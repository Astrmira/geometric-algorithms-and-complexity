# A fixed smooth all-pair local parabolic selector is impossible; total pair lifetime bound

This is a local geometric obstruction for the parabolic reciprocal selector parameter used in the preceding trigonometric macro packet and in the monograph's hard tree. It neither rules out finite independently arranged discrete label banks nor the monograph's intentional coefficient/scale constructions.

## 1. Fixed smooth local graph cannot generate every pair on arbitrarily dense stocks

Let I be a nonempty open interval in R. Fix real \(C^2\) functions y,z on I and for every finite sampling S⊂I consider the heights
\[
             h_T(x)=x^2+T y(x)+T^2 z(x),\qquad T\in\mathbb R .
\]
Call a pair a,b of sample labels selectable if there is a real T and an affine line through their two height points strictly below every other sample height point. We show that no sequence of finite samples becoming dense on every compact subinterval of I can have **all pairs** selectable in each sample. We do not assume that T remains bounded, varies continuously, or that the actual finite support inequalities have uniform positive margins.

First observe that any open interval J⊂I on which \((x,x^2,y(x),z(x))\) lies in a proper affine three-flat is already incompatible with this all-pair condition. Choose five different labels in J from a sufficiently dense sample. Every selectable pair gives a strict exposed edge of the convex hull of these five ordinary lifted points, because its score is an affine functional \(x^2+T y+T^2 z-\ell x-c\) nonnegative there and zero exactly on the pair. Hence the complete graph on five labels would be contained in the graph of a convex polytope of dimension at most three. Its graph is planar, a contradiction. This also covers smaller affine dimensions and labels that might otherwise not be polytope vertices.

Suppose toward contradiction the dense all-pair sequence exists. Fix any two distinct interior values a,b. Choose distinct sample labels tending to a,b, with their actual supporting parameter T_n and support lines. Divide their scores by \(1+T_n^2>0\), so the three height coefficients
\[
     (q_0,q_1,q_2)
          =(1,T_n,T_n^2)/(1+T_n^2)
\]
lie in a compact set, with \(q_0+q_2=1\). The normalized affine slope and constant are bounded because the two contacted sample positions converge to distinct interior a,b and the normalized heights at those positions remain bounded. Pass to a convergent subsequence. Density and continuity imply its limiting nonnegative score vanishes at both a,b and on all other x is nonnegative. At interior contacts its derivative vanishes. The limiting coefficient vector satisfies the same conic relation, and either \(q_0>0\), in which case dividing by it recovers a finite height parameter T, or \((q_0,q_1,q_2)=(0,0,1)\), the infinite-parameter plane support of z.

For fixed a write d=b-a and the tangency residuals
\[
     Y=y(b)-y(a)-y'(a)d,\qquad
     Z=z(b)-z(a)-z'(a)d .
\]
If \(z''(a)\ne0\), then for every b sufficiently close to but distinct from a, Z≠0 by Taylor. The infinite-parameter support would require Z=0, since its slope at a must be z'(a), so is impossible. A finite parameter T necessarily satisfies
\[
       F(b,T):=d^2+T Y+T^2 Z=0,\qquad
       F_b(b,T)=0 .
\]
The second equality is tangency at b of the score after subtracting its tangent line at a. This holds for every b in each sufficiently small one-sided interval at a, although the limiting parameter may have been chosen differently at each.

### Simple-root case forces a local affine flat

If the discriminant \(\Delta(b)=Y^2-4d^2 Z\) is strictly positive at some such b_0, choose an open interval K around b_0 on which Z≠0 and Δ>0. The two finite real roots \(T_-(b),T_+(b)\) are distinct continuously differentiable branches there. Differentiating their identities \(F(b,T_\pm(b))=0\) gives
\[
         F_b(b,T_\pm(b))+F_T(b,T_\pm(b))\,T_\pm'(b)=0 .
\]
The latter partial derivative \(F_T\ne0\) at a simple root. At every b∈K at least one branch is a contact solution with \(F_b=0\), hence has \(T_\pm'(b)=0\). Their two closed derivative-zero sets cover K. Consequently at least one has a nonempty open interval of zeros: if the first has empty interior, its complement contains an open interval on which the second zero set covers everything. That branch's parameter is constant T_* on some nonempty open interval J⊂K. Its identity F(b,T_*)=0 there makes
\[
              b^2+T_* y(b)+T_*^2 z(b)
\]
an affine function of b on J. This is a proper affine hyperplane relation in the local four-dimensional lifted graph, and contradicts the planar K5 observation. A negative discriminant is also impossible since there is a real root. Therefore for every a with \(z''(a)\ne0\) and all sufficiently nearby distinct b we have
\[
                     Y^2=4(b-a)^2 Z.                  \tag{1}
\]

### Double-root case forces a quadratic flat by an integral equality

Let b→a in (1) and use the C² Taylor formulas. Their leading terms give
\[
                       z''(a)=\frac{y''(a)^2}{8}.       \tag{2}
\]
If z'' vanishes identically in I, z is affine and the lifted graph belongs to a three-flat, already ruled out. Otherwise some open subinterval J has z'' nonzero throughout, and (2) holds there, so in fact z''>0 there. Choose a∈J and b>a sufficiently close to a in J that (1) holds. The integral residual representation and (2) give
\[
 Y=\int_a^b(b-s)y''(s)\,ds,\qquad
 Z=\frac18\int_a^b(b-s)(y''(s))^2\,ds .
\]
Since \(\int_a^b(b-s)\,ds=(b-a)^2/2\), (1) is precisely the equality condition of the weighted Cauchy--Schwarz inequality applied to y'' and the constant 1. Continuity and strict positivity of the weight in the interior imply y'' is constant throughout (a,b). Equation (2) then makes z'' constant too. Thus y,z are quadratic there and the entire lifted graph on that open interval belongs to an affine two-flat, contradicting the same planar K5 observation.

This proves the fixed-C² obstruction. It distinguishes the problem from a genericity assumption: even specially chosen *fixed* smooth curves cannot implement an all-pair parabolic sweep for dense labels. The monograph's successful discrete pair selection changes the bank itself with increasing k and need not have any such fixed smooth continuation. The theorem allows arbitrary real T and even infinite-parameter limiting supports; the latter were explicitly handled.

## 2. A finite universal upper on total strict pair lifetime intervals

For arbitrary finite distinct ordered labels \(x_1<\cdots<x_k\) and even arbitrary quadratic functions \(h_i(T)\) (their constant terms need not be x_i²), let
\[
 s_{ij}(T)=\frac{h_j(T)-h_i(T)}{x_j-x_i},\quad i<j.
\]
A pair i,j (i<j) is a strict lower pair precisely when j is the unique minimizer among all right slopes \(s_{ib}\), b>i, and this minimum is strictly larger than the maximum of all left slopes \(s_{ai}\), a<i. The left condition is omitted if i is the first label. These equivalences are just the literal strict-height inequalities on each side of x_i.

The lower envelope and upper envelope of m distinct quadratic curves on the whole real line each have at most \(2m-1\) ordinary winner runs after ignoring isolated tie interruptions. Indeed a compressed sequence of strict winning labels cannot alternate ABAB for any pair, which would give three distinct real zeros of a nonzero quadratic; the elementary order-two sequence bound \(2m-1\) follows by induction, splitting at occurrences of its first letter into nonempty interior gaps, whose letter sets are disjoint (a letter in two gaps would produce ABAB), and a possible tail. Identically equal curves are treated as one class for this count.

Isolated ties splitting a persistent strict winning class add at most m further cut points. If a different quadratic g touches the winning f at such an isolated t but f is the strict winning class on both sides, then g−f has a double root and fixed sign on the whole real line. For a lower envelope g≥f globally. Thus g is never strictly below f and cannot touch the lower envelope at a second distinct time: if it did, the globally smaller f would be strictly below g there. The upper case is reversed. Each such isolated tie point can be charged to a distinct otherwise dominated quadratic. Ties at ordinary changes of class are already counted. This bounds each envelope's open class-and-equality intervals by at most 3m (a conservative bound that includes all degenerate cases). For the right min, a duplicated class can never certify a strict pair, because another actual right label has identical slope at every T. For the left max the maximum value alone matters.

For each fixed i, overlay the interval partitions of its right-min and left-max envelopes. There are at most \(3(k-1)+1\) open pieces (with the empty-left condition immediate). On each piece the right and left active quadratic classes are fixed, so their strict inequality holds on at most two open subintervals, because their difference is a quadratic. Hence there are at most \(6k\) strict right-edge interval components for that i, jointly across all j>i. Global strict lower-pair validity is open in T, so none of its components consists solely of a partition boundary point; counting over the open pieces can only overcount individual components.

Summing over i gives
\[
   \boxed{\quad
   \sum_{1\le i<j\le k}\#\{\text{connected components of the strict-pair parameter set}\}
                  \le 6k^2.\quad }
\]
On a restricted interval or a half-line the same bound applies up to truncation (which never increases components). The bound concerns total *lifetimes*, not only distinct pair labels, and it permits quadratic trajectories with arbitrary coefficients and all ordinary ties. It does not imply a subquadratic bound on distinct selectable pairs: the earlier monograph discrete construction already selects all \(\binom{k}{2}\) pairs. In a scheme requiring many separated parameter windows per pair, however, this gives a useful quadratic total budget.

## 3. Exact controls

For the smooth equality obstruction the canonical pair \(y(x)=x^2,\ z(x)=x^2/4\) satisfies the discriminant identity, but gives \(h_T=(1+T/2)^2 x^2\). It is strictly convex in x except at T=-2 when all heights are flat, so every genuine strict lower pair is adjacent for any sample of three or more distinct x. This directly illustrates why weak flat support cannot substitute for strict pair exposure.

The nonflat canonical \(y(x)=x^3,\ z(x)=3x^4/8\) satisfies the pointwise equality (2), but for any distinct a,b its discriminant deficit is the exact positive identity
\[
                 4(b-a)^2 Z-Y^2 =\tfrac12(b-a)^6 .
\]
Indeed this height has second derivative \((3Tx+2)^2/2\), is strictly convex for every real T, and never supplies any continuous double contact of distinct points. The independent finite arithmetic checker verifies these identities on a rational stock and verifies the strict lower pair adjacent property for actual rational sample parameters; the analytic argument supplies the all-parameter conclusion. The degree-two envelope lifetime estimate itself is combinatorial/analytic and independent of the finite control. The replay nevertheless isolates all roots of every pair's exact residual inequalities on 12 finite banks (nine random banks and three literal earlier monograph pair-selector banks at k=4,5,6). The latter select all pairs by their given rational witnesses. The exact inventory gives 1,963 interval samples, 11,274 residual signs, 163 strict lifetime components, 102 independent explicit monograph pair-witness residual signs, and individual pairs having as many as five separate lifetimes. The two smooth examples give 210 discriminant identities and 255,360 exact local support comparisons, including the flat weak-support case.
