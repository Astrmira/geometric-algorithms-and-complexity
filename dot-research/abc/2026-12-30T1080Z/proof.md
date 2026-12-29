# Sharp cumulative 3D ball-trace counts for convex position, with a hull correction in general
_C5, continuation of the exact g-row ball formula. The extremum is cumulative over sizes, not the maximum number of a single exact-size trace, nor a solution of H(16,3)._

## Theorem

For n>=6 distinct points P in R³ let h be its number of convex-hull vertices and b_k the number of distinct size-k real ball traces. For every 1<=K<=n define
\[
 b_k^\star=(k-1)\binom{n-k+1}{2}+n-k+1,\qquad
 B_K^\star=\sum_{k=1}^K b_k^\star.
\]
Then
\[
 \boxed{\sum_{k=1}^K b_k\le B_K^\star+
                  (n-h)\binom{\min(K,n-K+1)}3.}       \tag{A}
\]
The binomial is zero for a top argument smaller than 3. Thus, in convex position (h=n), the exact maximum of the cumulative number of real balls of sizes 1,...,K is B_K^star. A single physical moment-curve stock p(t)=(t,t²,t³), distinct t>0, attains equality simultaneously at **every K**, indeed b_k=b_k^star there for every k. Degenerate convex stocks are included in the upper bound by strict-witness-preserving perturbation.

For arbitrary P and every fixed K>=2, this proves the sharp leading term
\[
 \max_{|P|=n}\sum_{k=1}^K b_k(P)
       =\frac{K(K-1)}4n^2+O_K(n).                    \tag{B}
\]
No single exact-size sharp leading coefficient (except separately established cases) follows by subtracting these extremal cumulative bounds. Some actual nonconvex stocks have cumulative counts strictly above the moment-curve values; the hull term is required. At K=n−2 the hull correction is exactly n−h for GP stocks, and at K=n−1,n the cumulative defect from the baseline is zero, consistent with the total chamber count.

## 1. Transfer of the genuine physical-halfspace g-row

Work first in GP: no four coplanar, no five cospherical. Use the integer-compatible homogeneous rank-5 lifts V=(v(p)) with v(p)=(1,p,||p||²) and W=V+w, w=(0,0,0,0,1), and rank-4 stock U=(1,p). As established in the prior supplement, V,W are pointed and have every singleton extremal. The rank-4 U is pointed but may contain nonextremal singletons.

Let X_i be the sum of the g_i of the dependency-section simple polytopes for missing pairs of V. Let A_i be the sum for missing pairs of W whose two labels are old labels, and Z_i the sum for missing pairs of W of form {w,p}. Define corresponding full h-coefficient sums H^X_i,H^A_i,H^Z_i, extended by zero outside each polytope dimension. Then X_i=H^X_i−H^X_{i-1}, etc., throughout the full g-row including negative upper-half coefficients. The old signed missing pairs remain missing when w is added, since a strict supporting functional for W would also support V.

The contribution Z_i is exactly the g^* row 1 for U in rank4. Indeed, the dependency-section polytope for singleton {p} in U has variables lambda on original labels, with lambda outside {p} nonnegative and their sum one, U lambda=0. In particular lambda_p=−1 and the outside coordinates express p as a convex combination. Extend that dependence uniquely to W by lambda_w=−sum_{q∈P}||q||² lambda_q; its value is
\[
 \lambda_w=-\sum_{q\ne p}\lambda_q\|q-p\|^2<0.
\]
This is exactly the dependency-section polytope of the pair {w,p} in W, with the same outside normalization. The inverse simply forgets lambda_w. Thus these polytopes are affine isomorphic, including their dimensions and g/h vectors. The nonempty ones correspond precisely to physical nonvertices p, n−h in number. The previously proved first-g-row identity (rank4, m=1, pointed) gives Z_i. In rank 4 the factor U_m(x,y) at x=0 is y(1+y), so the cumulative physical strict halfspace count satisfies, at all j,
\[
 \sum_{i=0}^{j}\big(h_i(C_{n,4})-h_i(P)\big)=Z_{j-1}+Z_{j-2}.  \tag{1}
\]
Here h_i(P) denotes a physical halfspace trace count, not a polytope h-coefficient; the H notation above distinguishes the latter. Equation (1) uses the full g-row, not just its nonnegative half.

## 2. Exact cumulative difference

Recall the previous actual-ball formula
\[
 b_k=n+k+(k-1)\binom n2-\binom{k+1}3
                 -\sum_{j=0}^{k-1}h_j(P) -(A_{k-2}+Z_{k-2})+X_{k-3}.
\]
For the cyclic rank4 stock the strict halfspace signs are binary words with at most 3 changes, giving h_0=h_n=1 and h_j=n+2(j-1)(n-j-1) for 1<=j<=n-1. Subtract its cumulative halfspace count from the displayed baseline polynomial, obtaining
\[
 n+k+(k-1)\binom n2-\binom{k+1}3
 -\sum_{j=0}^{k-1}h_j(C_{n,4})= b_k^\star
 \quad (1\le k\le n).
\]
For example the halfspace sum is 1+(k−1)n+2(n−3)C(k−1,2)−4C(k−1,3) by summing the run formula; simplify to the stated expression. Use (1) in the actual-ball formula:
\[
 b_k-b_k^\star=X_{k-3}-A_{k-2}+Z_{k-3}.                \tag{2}
\]
This is exact for every k, even above the midpoint. Summing k=1,...,K telescopes the three full g-rows:
\[
 \boxed{\sum_{k=1}^K b_k-B_K^\star=
        H^X_{K-3}-H^A_{K-2}+H^Z_{K-3}.}             \tag{3}
\]
This is a stronger geometric statement than a lower-middle coefficient inequality. It works because the cumulative quantity has h-coefficients and not g-coefficients. In particular cancellation of all the missing-pair h-coefficients cannot be assumed for a single exact-k count.

## 3. All-degree h-link comparison

For an old missing pair T let L^-_T be its simple dependency-section polytope for V, dimension D^-=n−6. In L^+_T for W (dimension n−5), the extra outside coordinate lambda_w>=0 is a facet equation at equality; the slice lambda_w=0 is affinely exactly L^-_T, with the same normalization. Facethood follows from the independent zero-coordinate argument in the earlier theorem; equivalently its dimension drops by exactly one. Thus the simplicial polar K^-_T of L^-_T is combinatorially the link of the vertex w in the simplicial polar K^+_T. If a pair is missing only in W, it contributes only a nonnegative h-vector on the augmented side.

For clarity, the all-degree comparison we need is
\[
 h_j(K^+_T)\ge h_j(K^-_T),\qquad
 h_{j+1}(K^+_T)\ge h_j(K^-_T)                         \tag{4}
\]
for every integer j (with coefficients extended by zero beyond degree). This is the same graded algebra surjection already used in the previous relative physical sphere result before applying hard Lefschetz. Details: use the complete simplicial projective fan of the polar K^+_T and quotient star fan of ray w. The Danilov-Jurkiewicz face-ring Artinian presentation uses linear-form evaluations on rays. Choose a basis of functionals with first D^+−1 annihilating w and last equal to one on w. Send variables on neighbors of w to the corresponding link variables, all other variables except w to zero, and x_w to minus the linear combination of neighbor variables evaluated by that last functional. Nonface monomials map to zero, because a nonface containing w leaves a nonface of its link after removing w, and a nonface omitting w cannot be a link face; any nonneighbor factor maps to zero. The first D^+−1 linear forms map to the link linear forms, and the last to zero. Hence there is a graded surjective algebra map from the polar face-ring Artinian quotient to the link quotient, which proves the first inequality on the Hilbert functions (the h-vector). No choice of Lefschetz element is needed for h. The second inequality is the first at D^+−j−1, using Dehn-Sommerville palindromy on dimensions D^+,D^+−1, including the degree endpoints. Rational inputs suffice for this fan proof; arbitrary GP inputs have the same finite maximal-minor sign inventory as some rational stock under a sufficiently small perturbation, preserving both dependency-face lattices and the w facet. Alternatively use any real l.s.o.p. of a complete simplicial real fan. No equality of the two dimensions is assumed.

Summing (4) over old missing pairs and adding possible new old-label pairs gives H^A_{K−2}>=H^X_{K−3}, for *all* K, not just below the middle. Formula (3) yields
\[
 \sum_{k=1}^K b_k-B_K^\star\le H^Z_{K-3}.              \tag{5}
\]
Each pole-associated simple dual has D^+=n−5 and at most n−1 facets. Its simplicial polar's Artinian face ring has at most 4 degree-one generators (h_1=f_0−D^+<=4), so h_j<=C(j+3,3) in every nonnegative degree, being a standard graded quotient of a polynomial ring in at most four variables. Dehn-Sommerville symmetry bounds it also by C(D^+−j+3,3), with zero when outside the range. There are n−h such terms. Insert j=K−3:
\[
 H^Z_{K-3}\le (n-h)\binom{\min(K,n-K+1)}3,              \tag{6}
\]
where the out-of-range cases K<3 or K>n−2 give zero. Equations (5),(6) prove (A) across the entire threshold range. For K=n−2 the old H^X and augmented H^A terms vanish in (3), while H^Z_{n−5}=n−h since h at its top degree is one. This proves the claimed exact correction there. At K=n−1,n all three vanish.

For nongeneric P choose finitely many strict ball witnesses, one for each trace, and strict separating functionals exposing each existing hull vertex. A small common GP perturbation retains all witnesses and all existing hull vertices, so h'≥h and the upper bound with h is still valid. For fully convex original P all points remain vertices. The exact h-difference expression (3) itself is asserted only in GP.

## 4. Exact attaining family and sharp cumulative asymptotics

Choose t_1<...<t_n positive real numbers and p(t)=(t,t²,t³). The four-point affine determinants of p are Vandermonde, so no four coplanar. On the homogeneous lifted rows, the last coordinate is f(t)=t²+t⁴+t⁶, with f^(4)(t)=24+360t²>0. The determinant of lifted rows for any five distinct parameters is the ordinary Vandermonde times the divided difference of f of order four, strictly positive. Thus no five lifted rows dependent; addition of w for a contact determinant of four old rows gives a nonzero ordinary Vandermonde in degrees 0 through 3. Both V,W are in GP. The original points are in convex position: the polynomial (t−a)² vanishes only at a and is a linear functional of (1,p(t)).

Moreover every pair in W is extremal. For two old parameters a,b, let H be the cubic Hermite interpolating polynomial to f at a,b (matching values and first derivatives). The Hermite remainder formula gives
\[
 f(t)-H(t)=\frac{f^{(4)}(\xi)}{4!}(t-a)^2(t-b)^2>0
\]
for t distinct from a,b, xi in the interval of a,b,t. The functional f−H has coefficient of the squared norm one, hence is also positive at w. It vanishes precisely at the old pair. For a pair {w,a}, use (t−a)² as a functional with zero squared-norm coefficient, positive on every other old label. Consequently both lifted stocks are neighborly, so no missing pair terms occur in (2), and no physical missing singletons. Hence b_k=b_k^star simultaneously for every k. This is an actual Euclidean integer family if t_i are positive integers, not an abstract neighborly order type.

For fixed K, b_k^star has n² leading coefficient (k−1)/2, so B_K^star has K(K−1)/4. The correction (n−h)C(K,3) is only O_K(n), yielding (B), attained asymptotically by the explicit family. This is a theorem on the cumulative **number of regions in the first K order Voronoi diagrams**, since true exact k-ball traces correspond bijectively to nonempty full-dimensional order-k regions.

For completeness, total B_n^star=C(n+1,4)+C(n+1,2); adding the empty trace gives sum_{j=0}^4 C(n,j), as expected for the simple four-dimensional affine arrangement of monic sphere parameters. Equality for convex GP stock at K=2 is equivalent to every old pair of W being extremal by (3), since no Z and H^A_0 counts the old missing pairs. As the north pairs are all extremal already for convex physical P, this is precisely neighborliness of W. Equality at all K follows from that, but equality at a particular later threshold need not imply neighborliness. Weighted nonincreasing nonnegative sums of b_k for convex stocks are also maximized by the moment-curve stock, by summation by parts of the entire cumulative majorization.

For joint fixed-threshold omission constants, let P_n be any sequence of physical stocks, let a_{k,n}=b_k(P_n)/n², and let alpha_{k,n}=maximum size of a safe omitted set for k-ball traces divided by n^{(k−2)/(k−1)}. The earlier random-priority bound implies at subsequential limits (with infinite alpha interpreted as contributing zero)
\[
 \sum_{k=3}^K
     \frac1k\left[\frac{\Gamma(1+1/(k-1))}{\alpha_k}\right]^{k-1}
 \le \frac{K(K-1)}4 .
\]
Indeed the summands are at most the limiting a_k where a_k>0, by the same beta-integral asymptotics; if a_k tends to zero then the scaled omission tends to infinity or is at least arbitrarily large by monotonicity of the bound. Sum using (B). One may extract subsequences of the bounded a_k and extended alpha_k (K fixed). This only constrains the sizes of independently optimized safe sets; it asserts no common nested safe set.

## 5. Exact controls and literature boundary

The replay adds 7 concrete moment-curve stocks n=6,7,8,9,10,12,16 to the 15 actual 3D integer stocks of the earlier supplement (reuse its input, not synthetic sign words). It regenerates true balls from rational circumsphere equations, physical halfspaces, signed lifts and missing-pair polar h-vectors. For each old missing pair compare every h_j of the old polytope to h_j and h_{j+1} of the augmented one. Check the pole count n−h, rank4 cumulative halfspace row transfer (1), and exact cumulative identity (3) and upper (A) at **every** K=1,...,n. All controls pass: 22 stocks, 7,096 h-link coefficient tests, 275 exact cumulative comparisons including upper-half indices. Ten stocks (all seven moment-curve controls and three prior D-lex controls) attain the baseline at every K; actual nonconvex controls give strict positive excess at many thresholds, including exact hull-sized correction at K=n−2. These are additional independent finite checks of the all-degree relation and of physical vs signed counts; the proof is not a finite enumeration.

Literature: R. Biswas, S. Cultrera di Montesano, H. Edelsbrunner, M. Saghafian, *Counting Cells of Order-k Voronoi Tessellations in R³ with Morse Theory*, SoCG 2021, https://doi.org/10.4230/LIPIcs.SoCG.2021.16 (authors' PDF https://pub.ista.ac.at/~edels/Papers/2021-05-CountingwithMT.pdf ), already derives moment-curve counts in terms of their **projective** cells (symmetrized k/n−k, see Section 1, Theorem 3.6, Table 1). That signed/projective count in their n=6,k=3 example is 18; the *actual Euclidean ball* count here is 16. Our signed-minus-halfspace relations recover the Euclidean count and the attaining stock is not claimed as a first construction. Their statements and the later *Depth in arrangements: Dehn–Sommerville–Euler relations with applications* (2024, https://link.springer.com/article/10.1007/s41468-024-00173-w ) motivate the present exact h-gap theorem; the checked passages did not state this cumulative Euclidean convex-position maximum with the hull correction. This is not a comprehensive historical priority determination. The external signed g-matrix relations are the established SoCG2025 Streltsova-Wagner ones used in the preceding notes. The new proof uses the all-degree link-h comparison, not a claimed nonnegative sign for every upper-half g coefficient.

No H(16,3) closure is asserted. Formula (A) is exact cumulative sharp over convex P, and leading sharp over all P for fixed K, but not a proof of exact maximal single b_k nor an extremal hitting number.
