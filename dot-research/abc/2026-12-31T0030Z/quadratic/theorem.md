# Quadratically many mandatory fixed ratios for complete pair traces on finite-bit positive hyperbola stocks

The preceding construction gives a positive hyperbola stock whose exact complete pair palette needs only n−2 ratios (and proves this is minimal on that stock). The worst stock is radically different: for arbitrarily narrow ratio buckets and rational B≈log n+log(1/w) physical sites, complete pair realization can force Θ(n²) different fixed ratios. This is a prescribed-palette metric-cardinality lower bound for pair traces, not a superlinear strong-net lower.

More precisely, for n≥6 and each 0<w≤1 there exists an explicit rational stock on the positive hyperbola xy=1 such that
1. every unordered pair is a strict trace of an actual axis-parallel ellipse with ratio in a multiplicative interval of width 1+w;
2. any ratio palette realizing every pair, even one not restricted to that interval, has at least binom(floor(n/3),2) distinct ratios;
3. its physical coordinates have bit length O(log n+log(1/w)).

The trivial upper of binom(n,2) ratios, one witness per pair, is therefore sharp in order on some bounded-bit stocks, in contrast to the n−2 exact minimum of the geometric-progression hyperbola stock.

## 1. Necessary positive-root product windows

For points (x,1/x) with ordered x>0, an actual ratio parameter r=(b/a)²>0 gives after multiplication by x² the quartic
    Q(x)=r x⁴+C x³+E x²+D x+1.
A strict trace consisting of an interior nonadjacent pair of indices i<j requires four positive roots, respectively in the immediately preceding/following gaps of each included site. This follows from the alternating signs around those isolated true points. Since the polynomial has degree four, these are all its roots, and their product is exactly 1/r. Thus the possible inverse-ratio parameter 1/r for that pair lies in the open product interval
   (x_{i−1} x_i x_{j−1} x_j,    x_i x_{i+1} x_j x_{j+1}).   (1)
This is valid for every actual ellipse witness of that pair; a closed exact pair can first be strictified by an arbitrarily small constant shift preserving the ratio. All inequalities are necessary for physical ellipses, not merely for a selected construction.

## 2. Compact clusters with Sidon pair products

Let m=floor(n/3). For j=1,...,m choose integer cluster labels
   L_j=4m² j+j².
All unordered distinct-pair sums L_j+L_k are distinct: if the index sums differ, the coefficient 4m² dominates the difference of the two square sums; if the index sums agree, equality of square sums fixes the product of indices and therefore fixes the unordered pair. Hence these integer sums have minimum nonzero separation at least one, and max L_j≤5m³.

Choose rational ε of order w/(100000 m⁶), e.g. a dyadic value between half this and this bound, and set τ=ε/100. Put X_j=1+ε L_j and create three sites per cluster at abscissas
   X_j−τ, X_j, X_j+τ.
They are distinct and strictly increasing across the well-separated clusters. If n>3m, add up to two further sites immediately beyond the last cluster with spacing τ; these do not change any middle site's two immediate neighbors. Every actual planar site is (x,1/x).

For a pair of distinct **middle sites** X_j,X_k, there is at least one excluded point on either side of each, as required by (1). Its mandatory 1/r window is
   W_{jk} = ((X_j−τ) X_j (X_k−τ) X_k,
             X_j(X_j+τ) X_k(X_k+τ)).
Its center proxy is S_{jk}=(X_j X_k)^2. For different unordered pairs, expand
   X_j X_k = 1+ε(L_j+L_k)+ε² L_j L_k.
The difference of the linear terms has magnitude at least ε, while the quadratic correction difference has magnitude at most 25ε² m⁶≤ε/4000. Thus the pair products differ by at least (1−1/4000)ε, and their squares by at least 2(1−1/4000)ε (the products are all at least one).

All X_j≤2. Each endpoint of W_{jk} differs from S_{jk} by at most
   τ X_j X_k(X_j+X_k)+τ² X_j X_k ≤17τ=0.17ε.
It follows that all binom(m,2) mandatory product windows are pairwise disjoint, with strict positive separation. By (1), a single ratio parameter cannot realize the exact pair of middle sites from two distinct clusters *and* a different such pair from another unordered cluster pair. Consequently every palette realizing K_n needs at least binom(m,2) fixed ratios. Taking sqrt or reciprocal to express the usual semiaxis ratio preserves disjointness.

This is an elementary additive Sidon separation applied to actual physical ellipse feasibility windows. It does not rely on general-position determinant counts or a near-tangency approximation.

## 3. Existence of every pair in a common arbitrarily narrow ratio interval

All stock abscissas are separated by at least τ (additional trailing sites have that same spacing). For any desired pair x_i<x_k choose four positive roots
   x_i−τ/4, x_i+τ/4, x_k−τ/4, x_k+τ/4.
They are strictly ordered even for adjacent sites, and their two alternating negative intervals contain exactly the two designated stock abscissas. Set r equal to the reciprocal of their product so that the positive-leading quartic has constant term one. Its expansion has the form in Section 1. Since it is strictly negative at the two positive sites, divide by x² and complete squares to obtain an actual nonempty axis-parallel ellipse of axes sqrt(W/r),sqrt(W). Every other site is strictly excluded.

All roots lie in [1,1+w/100] by the choice of ε and τ (the at most two extra sites and root offsets are harmless). Hence their products lie between 1 and (1+w/100)^4, and the physical ratios a/b=sqrt(product) all lie in [1,(1+w/100)^2]⊂[1,1+w]. Thus a palette of at most binom(n,2) actual ratios suffices *inside that narrow bucket*, while the quadratic lower applies to every palette, even unrestricted ones.

The stock abscissas are rational combinations of polynomial-size integers L_j and one dyadic ε of bit length O(log n+log(1/w)); the reciprocal ordinates have the same bound. No rounding is needed here. Therefore the mandatory interval separation is exact on a B-bit rational stock with the stated asymptotic B, not an infinitesimal-coordinate limit. The query coefficients themselves are also rational in the supplied construction, with physical axes given by square roots; only the point-stock bit bound is required.

## 4. Interpretation

For the positive hyperbola, any nonadjacent pair's exact inverse-ratio feasibility interval is precisely (1): sufficiency follows by choosing four roots in the indicated four gaps with the desired product, since taking logarithms makes their achievable sums an open interval. At the first/last stock endpoint the exterior gaps use zero/infinity, because Q(0)=1 and positive leading coefficient. The geometric progression example has an exact n−2 ratio minimum; the three-site Sidon clusters give Θ(n²). Thus the complete-pair palette size is highly stock-dependent, even within one fixed analytic algebraic carrier and a tiny axis-ratio interval. This addresses a concrete metric-palette extreme, not the full trace-palette count or the unresolved unrestricted primal strong-net order.

Having K_n as the pair hypergraph alone is compatible with linear hitting cost: its minimum transversal is n−1. No superlinear hitting lower bound is inferred.

## 5. Independent exact physical controls

The companion pure Fraction replay builds the rational clustered stocks, verifies pairwise distinct integer pair sums, checks every mandatory product window and its exact disjointness, constructs a real legal ellipse for every unordered pair by the displayed roots and completing squares, and tests all original stock sites against every ellipse. It additionally verifies every middle-pair ratio falls in its mandatory interval and the entire constructed ratio palette occupies the requested multiplicative span. Stock sizes 9,18,27,36 and widths 1/8,1/65536 give 240 mandatory disjoint ratio windows, 70470 strict physical signs, 4680 true signs, and at most 61 stock coordinate bits. The proof establishes arbitrary n; the controls are independent exact finite checks of the full physical geometry.
