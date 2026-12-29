# Radical-free exact ellipse shape order and mechanically replayable width

For ellipses of arbitrary orientation represented by symmetric positive-definite 2x2 covariance/support matrices S (support h(n)=sqrt(n^T S n)), the directed Minkowski summand order and universal singleton trace implication have an exact radical-free rational test. This permits direct computation of the strong-net width parameter proved earlier.

For K,L put
    T=tr(S_K^(-1) S_L),  D=det(S_L)/det(S_K)>0.
Then
    K≼L iff D≥1 and T³−3DT≤D+D².                                  (1)
This comparison uses only rational operations when the two input matrices are rational. It remains valid for rotated ellipses, since T,D are the invariants of their relative positive generalized eigenvalues.

Proof. Normalize K to the unit disk. Let a≤b be the eigenvalues of the resulting L support matrix, i.e. squared normalized principal semiaxes. The geometric curvature/summand criterion is sqrt(b)≤a, or b≤a². With ab=D, this is equivalent to a³≥D. If D<1 then a≤sqrt(D)<D^(1/3), so impossible. For D≥1 let u=D^(1/3)≤sqrt(D)≤b. The smaller-root condition a≥u is equivalent to the quadratic characteristic polynomial at u being nonnegative (with equality interpreted inclusively), i.e.
    T≤u+D/u =u+u².
The threshold T0=u+u²≥2sqrt(D) satisfies
    T0³ = D+D²+3D T0.
The function T↦T³−3DT is strictly increasing for T≥2sqrt(D), and the actual positive-eigenvalue trace lies in that range. Thus the latter inequality is exactly (1). At D=1 it forces T=2, so the normalized ellipse is equal to K, consistent with antisymmetry.

For the approximate curvature comparison r_i≤q r_j with rational q≥1, this is just K_i≼q K_j. Use the same test with S_L replaced by q² S_j, or equivalently T→q² T, D→q⁴ D. This is exact, including near-critical equalities and without transcendental tolerance decisions. When constructing a tolerance chain the all-pairs condition must still be checked: it is not automatically a partial order for q>1.

For a finite set of m distinct exact shapes, evaluate (1) on every ordered pair. The resulting strict comparability relation is a poset because Minkowski summands are transitive and area monotonicity gives antisymmetry up to the removed translation. Compute its width and a minimum chain partition by the standard Dilworth bipartite matching construction: duplicate the vertex set into left/right copies, connect i_L→j_R when shape i<j, find a maximum matching of size b, then width=m−b. The matching edges themselves are disjoint directed paths (strict partial order excludes a cycle), yielding the chain partition. O(m²) rational comparisons plus ordinary finite bipartite matching suffices, polynomial in the rational input bit length. This is a geometric shape-family certificate, not a claim about finding a minimum approximate chain cover under a nontransitive tolerance.

The companion replay independently compares (1) with exact algebraic generalized eigenvalues for a diverse bank of rational rotated ellipse matrices, checks all directed pair comparisons at several rational dilation tolerances (including exact critical equality), and implements maximum matching and path extraction. Small shape stocks also enumerate every antichain exactly and confirm maximum antichain size equals the reported width. For explicit m ratio classes and several scales, equal-area representatives guarantee width equal to the number of distinct ratio classes; the replay independently verifies the count. Thus the shape-width parameter of the strong-net theorem is mechanically and exactly available for finite rational ellipses.
