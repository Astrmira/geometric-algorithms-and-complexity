# O-minimal one-dimensional architecture barrier for simplicial facet hypergraphs

## Main theorem

Let d≥3 be fixed and work in any fixed o-minimal expansion of the real ordered field. Let X⊂R^p×R^d be any definable family whose fibers X_a have dimension at most one (the parameters a and their magnitudes may vary arbitrarily with N). There exists a finite C=C(X,d) such that for every full-dimensional simplicial d-polytope Q with N distinct vertices lying on one fiber X_a,
chi_facets(Q)≤C, and alpha(Q)≥N/C.
Here weak facet coloring means no full facet is monochromatic, and alpha is the maximum vertex set avoiding every entire facet.

In particular no uniformly definable one-parameter curve architecture, even with N-dependent coefficients, can yield alpha=o(N) in the four-dimensional C6 problem. This applies to fixed-degree polynomial or rational parametrizations, fixed-format semialgebraic curve families, and other one-dimensional families definable in an o-minimal real structure. It also applies to their inscribed versions. It is strictly an architecture obstruction: it does not apply to arbitrary two- or three-dimensional surfaces or to curve descriptions of complexity growing without bound. The main C6 unrestricted polynomial improvement remains open.

A quantitative rational specialization below gives alpha≥N/O_d(M) for a single common-denominator rational curve of homogeneous degree≤M, so any polynomial improvement alpha≤A N^(1−delta) realized on such a rational curve would require M=Omega_{d,A}(N^delta).

## 1. Uniform definable Chebyshev decomposition

We prove an auxiliary fact for finitely many one-variable functions. Let I_a be an interval depending definably on parameter a, and f_1(a,t),...,f_r(a,t) be definable functions that are C^{r−1} in t on I_a. Then there is a number B depending only on the defining families, such that each interval I_a can be partitioned into at most B points and open intervals, where on each open interval J the linear span over R of the restricted functions is either zero or admits an ordered basis g_1,...,g_s drawn from the original function list with the following complete Chebyshev property:
for every j≤s, every nonzero linear combination of g_1,...,g_j has at most j−1 distinct zeros in J.
The basis can vary between parameters and intervals; only the bound B is uniform. No analyticity or nonvanishing Wronskian assumption is imposed on the input.

Use the classical cylindrical cell decomposition theorem and its C^k version for definable sets and functions in o-minimal expansions of real closed fields. A convenient foundational reference is Lou van den Dries, Tame Topology and O-minimal Structures (Cambridge University Press, 1998), Chapter 3, including C^k cell decomposition, https://www.cambridge.org/core/books/tame-topology-and-ominimal-structures/cell-decomposition/04F570063CE5D7F34AE6152836529552 . The application here to this Chebyshev decomposition and the facet problem is the new argument.

Induct on r. Cylindrical cell decomposition in (a,t), with all parameter variables first, compatible with the zero sets of the finitely many f_i and their interval domain, gives a bounded number of interval and singleton cells in each fiber. On every non-point fiber cell either all f_i vanish identically or some fixed pivot g=f_i is nowhere zero. The number of such cells is uniform in a because the global decomposition is finite.

If r=1, the nonzero pivot alone is the required basis. Otherwise consider all r−1 functions
h_i(a,t)=∂_t(f_i(a,t)/g(a,t)), i not the pivot.
On the interval cell they are definable and C^{r−2} in t. Definability of the derivative follows from its ordinary quantified limit description; its existence and regularity follow by the quotient rule because g is nowhere zero. Apply the inductive assertion to this definable family on that cell; its interval endpoints and allowed parameter domain are definable, so the bound is uniform. There are only finitely many cells and pivot choices, hence the total refined interval/singleton count is uniform. If all h_i vanish on a final interval, every f_i/g is constant by the mean value theorem and the span is just g.

Otherwise the derivative span on a final interval has a complete Chebyshev basis h_{i_1},...,h_{i_k} chosen from the derived functions by induction. Use g,f_{i_1},...,f_{i_k} as the basis of the original span. Each ratio f_i/g has derivative in the real span of the selected derivative basis; subtract a combination with that derivative, and the difference has derivative zero and is constant. Thus every f_i lies in the displayed span after multiplying by g. Independence follows in reverse: any zero combination divided by g and differentiated yields independence of the selected h's and then of g. For the zero-count property, consider a nonzero combination of the first j basis functions. Divide by g without changing zeros. If the derivative is zero identically, independence of the h's implies only the constant term could be nonzero, and there are no zeros. Otherwise its derivative is a nonzero combination of the first j−1 derivative basis functions and has at most j−2 distinct zeros. Rolle's theorem between each pair of distinct original zeros gives at most j−1 original zeros. This finishes induction and proves the auxiliary fact.

The parameter-dependent derivative bases above need not be chosen continuously; no such requirement is used. The finite decomposition is obtained independently of N, so this argument is uniform even for parameter sequences diverging to infinity or approaching singular parameter loci.

## 2. Curve fibers and rank/alternating pieces

Apply cylindrical C^d cell decomposition of X with the p parameter variables preceding all d ambient coordinates. Since every fiber has dimension at most one, each nonempty fiber cell is either a point, or has exactly one free interval coordinate and the others are graphs over its earlier coordinates. A one-dimensional fiber cell is therefore parametrized injectively by that interval coordinate t; all the other coordinates q_j(a,t) are definable and C^d in t. The number of such fibers in each X_a is bounded by the total number of global cells. This is a direct consequence of the cylindrical cell form; no appeal to an arbitrary global curve parametrization is necessary.

For each interval family apply Section 1 to the d+1 functions (1,q_1,...,q_d). The resulting finitely and uniformly bounded pieces J fall into two classes:
* If their homogeneous function rank is at most d, a nonzero linear combination vanishes everywhere on J; since the first function is 1, this defines a genuine proper affine hyperplane containing all points of the curve piece.
* If their rank is d+1, every nonzero linear combination of all d+1 homogeneous coordinate functions has at most d distinct zeros on J. Hence the homogeneous determinant on any d+1 distinct t values is nonzero. Its sign is constant over the connected space of increasing (d+1)-tuples in the same interval by continuity. In other words the ordered affine type of every finite sample in this interval is alternating, with the same supports as the d-dimensional moment curve (the overall possible sign reversal has no effect on supporting sets).

Together with singleton cut points, X_a is partitioned into a uniformly bounded number, say B_X, of points and interval-parametrized pieces of these types. The case of an empty fiber or cells with no stock points is harmless.

## 3. Weak two-coloring of each piece

Consider the original simplicial full-dimensional Q and its vertex subset S coming from one piece.

If |S|≤d, use at most two colors so that a possible set of d vertices is not monochromatic (if |S|<d a single color is enough). If the piece is contained in a proper affine hyperplane and |S|≥d+1, S itself is independent. Indeed any full facet has d affinely independent vertices and so spans a (d−1)-dimensional hyperplane. If its vertices all belong to S, then the proper affine hyperplane containing S must coincide with that facet's supporting hyperplane. It would contain at least d+1 vertices of Q, contradicting the simplex-facet assumption. If the piece actually lies in a lower-dimensional subspace, even the d affine-independent facet vertices are impossible.

It remains to color an alternating piece with |S|≥d+1. The convex hull Q_S is full-dimensional since every d+1 vertices are affinely independent, and every original Q facet supported entirely on S remains a facet of Q_S, because its original support has the same d vertices with all further original labels strictly on the interior side. Thus it is enough to weakly color the alternating facet family of Q_S.

Order its labels by increasing t. For every d-set F, appending an omitted label i to its increasing row order changes the increasing (d+1)-minor sign by (-1) raised to the number of labels of F greater than i. Therefore F is a facet iff this parity is the same for every omitted label. Between any two consecutive omitted labels, the run of selected F-labels must have even length. If F had no two consecutive selected labels in the full linear order, every internal selected run would have length one, which is impossible. The only possible selected positions would be the two endpoints of the order, so |F|≤2. This contradicts d≥3. (There is always an omitted label because |S|≥d+1; the same argument for one omitted label leaves only endpoint runs, each of length≤1 under the no-adjacent assumption.) Thus every facet contains a consecutive pair. Alternate two colors along the linear order; every facet contains both colors.

Use disjoint palettes of two colors on all pieces. A facet crossing pieces cannot be monochromatic, and one contained in a piece has just been dealt with. Consequently chi_facets(Q)≤2B_X; the largest color class has size at least N/(2B_X). This proves the main theorem with C=2B_X. The argument is not limited to even d, nor does it require the entire Q to be in affine general position: only full dimensionality and simplicial facets are needed.

## 4. Explicit common-denominator rational degree bound

Suppose X is parametrized by q(t)=(P_1(t)/P_0(t),...,P_d(t)/P_0(t)) for real polynomials P_j of degrees at most M, P_0 not identically zero, at parameters for which P_0(t)≠0. Select one parameter for every distinct stock point (necessarily all selected parameters distinct). If the homogeneous polynomials (P_0,...,P_d) are linearly dependent, the entire stock lies in a proper affine hyperplane, so cannot be a full-dimensional d-polytope. Thus assume full rank, which implies M≥d.

By ordinary linear elimination on polynomial coefficients select an invertibly transformed basis g_0,...,g_d of their span with strictly increasing degrees e_0<...<e_d≤M. For prefix size k=1,...,d+1, let W_k(t) be the ordinary Wronskian determinant of g_0,...,g_{k−1}, derivative orders 0 through k−1. Its leading coefficient is the product of the leading coefficients of those polynomials times the Vandermonde product of their distinct degrees: the matrix of falling factorials in e_j has determinant equal to that product. This is nonzero. Moreover
deg W_k = sum_{j=0}^{k−1} e_j − k(k−1)/2 ≤ k(M−d),
because e_j≤M−d+j. Thus the union of all Wronskian real zeros has at most ((d+1)(d+2)/2)(M−d) points. Include the roots of P_0, at most M, and set
K=M+((d+1)(d+2)/2)(M−d).
The parameter line splits into at most K+1 open intervals and K singleton cuts, altogether at most 2K+1 pieces. Discard P_0 zeros.

On any open interval with no W_k zero, the g_j form a complete Chebyshev system. For clarity this follows by the same quotient-and-derivative induction: g_0 nowhere vanishes; W(g_0,...,g_{k−1}) = g_0^k W((g_1/g_0)',..., (g_{k−1}/g_0)') after triangular Leibniz row operations and expansion of the initial constant column. Thus all relevant derivative prefix Wronskians nonzero, and induction plus Rolle gives the zero-count criterion. The original homogeneous polynomial evaluations have (d+1)-determinant signs differing by the fixed determinant of the basis-change matrix, and division by P_0(t) changes row signs by a constant on the interval. Hence the original rational curve is alternating on each such interval.

Apply the coloring argument of Section 3 with 2K+1 pieces. Explicitly,
chi_facets(Q)≤4K+2, alpha(Q)≥N/(4K+2).
For d=4, K=16M−60 and chi≤64M−238 for M≥4 (a coarse universal bound). If P_0=1 we can omit the M denominator contribution; with M=d this gives the expected one alternating interval bound of two colors. If a curve is given by separate rational functions with numerator/denominator degrees≤D, multiplication by a common denominator yields M≤dD, so the asymptotic bound O_d(D) is unchanged. The same reasoning applies to finite unions of rational curves with a palette sum, or to polynomially described o-minimal families by the qualitative theorem without a degree formula.

If alpha≤A N^(1−delta), comparison N/(4K+2)≤A N^(1−delta) forces K≥(N^delta/A−2)/4. Since K≤[1+(d+1)(d+2)/2]M, this gives the asserted polynomial degree lower bound uniformly over location and coefficients. This is about exact parametrization of the actual stock, not interpolation approximation or a representation by a surface.

## 5. Exact controls

The accompanying standalone BigInt checker gives two actual four-dimensional stocks.

1. Polynomial curve q(t)=(t,t²,t³,3t^8−70t^6+840t^4) has fourth derivative of the last coordinate equal to 5040(t²−1)(t²−4). Its five alternating intervals are separated by −2,−1,1,2. Thirty actual convex-position points (exposed by the first two power coordinates), six per interval, have all 142,506 five-point determinants nonzero, with precisely the alternating interval signs +,−,+,−,+. All 712,530 supporting-side predicates and all 275 actual facets are checked; 18 within-interval actual facets contain consecutive local labels. The interval palette is a valid weak coloring.
2. A genuinely inscribed example uses stereographic images of p(t)=(t,t²,t³−t), with true norm lift h=t^6−t^4+2t². Thus its affine lift polynomial span is (1,t,t²,t³,h), and h''''=360t²−24 changes sign between three intervals at ±1/sqrt(15). Eighteen rational actual sphere vertices, six per interval, pass all 8,568 five-point determinants, 42,840 support-side predicates, and 116 actual facet tests including 12 within-interval facet tests. The interval signs are +,−,+, and all 18 homogeneous sphere norm equalities hold exactly.

Run node check.js and compare control.json. These are illustrations, not the proof of uniformity, which is the definable Rolle decomposition and cylindrical cell argument above.

## Open distinction

The bounded-description conclusion genuinely relies on the fibers having dimension at most one. The C6 high-transversal stocks in the current monograph are not covered; their hierarchical complexity increases with N. Whether an analogous bounded-color theorem holds for any important class of fixed two-dimensional surfaces in R^4, or whether even one fixed low-degree smooth surface already supports unbounded weak facet chromatic number, is a structurally different question. No implication from the curve theorem to either alternative is claimed.
