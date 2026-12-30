# C1/C2: radial gaps alone cannot bound the number of exact angular windows

The radial-window theorem and its block extension use the actual finite direction library's dependence constant T. One cannot replace this by a numerical gap condition independent of that library, even for a strictly convex ordered curve of directions and true general-position 3D data.

## Construction

Take any even N >= 4 and any integer B >= 8, as large as desired. Let r_i=B^i for i=1,...,N and H=16 B^N. Define c_i=2 for odd i and c_i=1/2 for even i; set

  a_i=c_i r_i/H,   d_i=(1,a_i,a_i²),   p_i=r_i d_i.

All a_i are strictly increasing (successive ratios at least B/4>1), positive, and at most 1/8. Each direction d_i has infinity norm one, and its direction chart projection is on the parabola (a_i,a_i²). The actual stock's infinity-norm radius is r_i, so consecutive radial ratios equal B.

Use the true Euclidean open ball with center h=(0,H/2,0) and radius H/2. Its power test is

  ||p_i-h||² < H²/4
  iff H a_i > r_i(1+a_i²+a_i^4)
  iff c_i > 1+a_i²+a_i^4.

Because 1<1+a_i²+a_i^4<2 for all i, exactly the odd labels hit. Every label has a strict margin; for this ball the closed convention gives the same trace.

## Exact-window obstruction

A direction halfspace is defined by h'·d_i > theta, or the weak counterpart. On the ordered direction list its test is a quadratic polynomial inequality in strictly increasing a_i. Its trace is therefore a union of at most two contiguous index intervals, including possible singleton endpoints in the weak convention. Intersecting with one contiguous index window still leaves at most two intervals.

Any window used in an exact union representation of the actual alternating ball trace must itself be contained in the odd labels: unions have no cancellation. Each contiguous interval contained in the odd labels has at most one index. Thus each angular window can contribute at most two labels, and an exact union requires at least N/4 windows. This applies also to the six infinity-direction charts: every d_i lies in the same unique +x chart.

For the radial-block extension mark at most E exceptional blocks among the singleton blocks. The exact nonexception hit set still has at least N/2-E odd hits. Even if exceptional labels can be removed from the angular-window domain, each surviving index interval can join two distinct odd labels only across intervening excluded even labels. The total number of connected components of the remaining odd subset in the restricted order is at least N/2-E, since deleting one label can decrease that component count by at most one. Thus at least (N/2-E)/2 windows are required (round up). A fixed number of exceptions does not restore a constant window bound.

In fact the construction works with any prescribed radial sequence with successive ratios >4 by choosing H >= 16 max r_i, and alternating the same c_i in fixed index order.

## Genuine free 3D general position

The displayed stock is already truly three-dimensional except possible finite-coordinate coincidences of affine determinants. For an unconditional strict general-position version, keep every a_i fixed and allow r_i to vary independently in a sufficiently small open neighborhood of its displayed value. The true tested ball and the direction list remain unchanged. The alternating signs, radial ratio >B/2, and strict radial order survive by continuity. If a prescribed lower gap is desired, start with a factor B twice as large.

For any four distinct labels, their affine determinant (rows [1,r_i d_i]) as a polynomial in the independent r_i is not identically zero: choose a term of degree three, taking the constant column at one row and the three r_i vector rows at the other three. Its coefficient up to sign is the Vandermonde determinant of three distinct a-values, nonzero.

For any five labels, their paraboloid-lift determinant (rows [1,r_i d_i,r_i² D_i], D_i=||d_i||²) is not identically zero. The coefficient of a monomial with one radial variable squared, three other variables to the first power, and the last variable absent is up to sign D_i times the Vandermonde determinant on those three a-values, also nonzero. Hence the finite union of these polynomial zero sets has empty interior. Choose rational radii within the neighborhood avoiding it; every four stock points are affinely independent and every five lifts affinely independent. This also rules out every lesser affine degeneracy by extending a label subset (when N>=5). The exact angular-window obstruction is unaffected.

## Scope

This refutes a universal exact decomposition into constantly many contiguous radial/angular windows based solely on a bound for consecutive radius ratios, even if that numerical bound grows arbitrarily quickly with N. It does not refute the direction-conditioned theorem, nor does it imply a strong-net lower bound: a single alternating trace is easily hit by one mark. What fails is specifically the fixed library's exact moving-halfplane-window reduction after dropping the directional dependence scale. The stock directions themselves shrink to increasingly small angular scales and are correlated with radial indices. The companion replay checks a variety of large radial gaps and verifies exact true-ball traces and GP-preserving rational radial perturbations.
