# Exact low-degree oracle for planar convexified-target ANN coverage

## Statement
Given finite rational inverted candidates W⊂R², chosen subset S⊂W, rational λ>1, and source 0, decide whether the selected original neighbors cover *every* actual target w in the continuous convex hull K=conv({0}∪W) except zero. There is an exact polynomial-time algorithm using only rational arithmetic and univariate real-root isolation of explicit low-degree polynomials. Failure returns an actual rational target w and actual rational original query q, not a sampled direction or approximate feasibility claim. This is a completion oracle; it also applies to specified subsets of boundary edges. It is separate from finding the optimum subset, which may include nonextreme candidates.

## Reduction to boundary edges
The target-specific radial threshold g_w(u) is positively homogeneous in w. Thus any target w on an inward ray from boundary point w* is automatically covered if w* is. Equivalently in the double-inverted ball model the shrunken ball of w=t w* with 0<t≤1 is the radial rescaling t B(w*,k||w*||), and the union of selected big balls is closed under strictly positive inward radial scaling (from 2x·s>||x||²). So in dimension two suffice all nonzero points of K's boundary edges. Degenerate K (point/segment) is handled by its nonzero outer radial endpoints. True hull vertices and edges can be computed by exact orientation.

For an edge parameter t∈[0,1], w(t)=a+t(b−a) and N(t)=||w(t)||². Ignore zero targets where N=0. In original query coordinates the bad target disk has center
    c(t)=A w(t)/N(t),  A=λ²/(λ²−1),
and squared radius
    R²(t)=B/N(t),  B=λ²/(λ²−1)² .
The chosen source sink polyhedron is C={q: u_i·q≤1 for i∈S}, where u_i=2 w_i. It is nonempty (contains 0). A genuine failure is exactly dist(c(t),C)²<R²(t).

## Explicit univariate KKT systems
For every subset J of linearly independent active normals of size 0,1 or 2, let U be their row matrix, G=UUᵀ. Conic Carathéodory applied to the unique Euclidean projection guarantees an active-normal representation of at most two independent constraints (including empty for center already feasible). The multiplier/projection formulas, clearing denominators, are
    l(t)=G⁻¹(A U w(t)−N(t)·1),
    q̃(t)=A w(t)−Uᵀ l(t).
The actual multipliers and projection candidate are l/N and q̃/N. Both numerator functions are rational polynomials of degree at most two. For J empty use q̃=A w, no multipliers. This is the true KKT projection exactly when
    N(t)>0,
    every l_j(t)≥0,
    N(t)−u_i·q̃(t)≥0 for every i∈S.
Active equality is built into the linear solve. These linear/quadratic polynomial inequalities assure feasibility and stationarity; strict complementarity is not required. At such a parameter the bad condition becomes
    B N(t)−||A w(t)−q̃(t)||² >0 .
This last rational polynomial has degree at most four. Therefore completion failure is the existential union over edges and finite active subsets of systems of constant-degree univariate polynomial inequalities, with weak KKT boundaries and strict badness distinguished.

## Exact sign partition; rational witnesses suffice
One can decide each system by exact isolation of the roots of all its nonzero polynomials, partitioning [0,1] into constant-sign cells and testing signs in each. Evaluating algebraic boundary points is a standard option, but is unnecessary here for existence of true failure. The global real failure function dist(c(t),C)²−R²(t) is continuous wherever N>0. A strict failure therefore persists on a nonempty relatively open interval of edge parameters, even if first found at an edge endpoint. For an edge of nonzero length this contains parameters away from all roots of all nonzero polynomials in the finitely many active systems. At such a parameter some KKT active subset is valid, and its strict/weak sign conditions hold on an open sign cell (identically zero polynomials simply stay zero). That cell contains a rational sample. Thus testing rational samples in the open sign cells suffices for detecting any real strict failure; single-point and segment-endpoint degenerate cases can be tested directly.

For one active system, an implementation can multiply all nonconstant nonzero polynomials, remove repeated factors via rational gcd with derivative, remove endpoint factors, and use Sturm root counts and rational subdivision to obtain disjoint interior roots' isolating intervals. Choose a rational point in each intervening sign cell. If a subdivision midpoint is a root, choose any nearby rational nonroot among more candidates than the degree, staying in the middle third. Root-separation bounds for rational polynomials and standard exact univariate isolation yield complexity polynomial in degree and coefficient bit length; the product has degree linear in |S| and polynomial coefficient bit length. Alternatively isolate constant-degree factors separately and merge their algebraic cut points.
If a sample passes, return w=w(t), q=q̃(t)/N(t); direct rational comparison verifies q∈C and ||q||²>λ²||q−w/||w||²||². If no samples pass, all completion targets are covered by continuity and active completeness as above.

## Complexity and extensions
There are O(|W|) planar hull edges, O(|S|²) independent active-subset candidates per edge, and O(|S|) inequalities per system, each of degree ≤4 with polynomial-bit coefficients obtained from fixed-size Gram inverses and rational data. This yields an exact polynomial decision procedure, not a discrete t-grid approximation. Fixed higher dimension can be handled by analogous constant-degree semialgebraic formulas over boundary simplices (or all K parameterized in fixed dimension), but this note makes no practical multidimensional implementation claim.

The oracle is useful for distinguishing finite targets from convexification and for searching actual completion-degree counterexamples to the codimension skeleton conjecture. It does not assert that an optimum selected candidate set can always be restricted to original hull vertices: interior original candidates can improve coverage of convexified targets, as the same-hull gap families demonstrate.
