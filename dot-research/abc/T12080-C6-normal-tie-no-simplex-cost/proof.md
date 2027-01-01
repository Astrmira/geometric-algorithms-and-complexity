# C6 quadratic daughter budget for eliminating simplex facets in fixed-tangent refinement of a neighborly inscribed macro

This is an actual geometric obstruction to the no-simplex-facet construction within a broad fixed single-scale tangent-cluster architecture, not an unrestricted answer to the 4D or 5D original conjectures.

## 1. General normal multiplicity obstruction

Let P be full-dimensional **simplicial** inscribed 4-polytope with distinct old unit vertices u_i∈S³. For each old tetrahedral facet F choose a nonzero outward normal n_F. Define for each parent i its projected-normal planar multiplicity
m_i = max over nonzero tangent v in u_i^⊥ of the number of incident facets F satisfying n_F·v = 0.
This is an actual geometric invariant of the finite old macro stock, not a statement about degrees alone.

Replace each old vertex by arbitrary fixed finite distinct tangent vectors V_i⊂u_i^⊥ via the rational/real sphere chart
p_{i,v}=[(1−ε_i²||v||²)u_i+2ε_i v]/(1+ε_i²||v||²)
for all sufficiently small positive ε_i, arbitrary relative rates. No genericity or full dimension needed in the tangent banks for this obstruction, only distinct fixed tangent coordinates (not changing with scale). Let e_i be the number of edges of their tangent convex hull (for a singleton zero, segment one, polygon its number of sides). In 3D the edge graph is planar, so e_i≤3|V_i| (coarse bound valid all dimensions). This counts hull edges only, not pair distances.

Every old tetrahedral facet F has exactly one actual transversal daughter facet touching all its four parent clusters (T1950). By same theorem its face has no contacts from any other parents and its outward normal tends uniformly to n_F direction as refinement scales decrease. If this daughter facet is NOT simplicial (more than four actual extreme vertices), then at least one of its four parents i supplies two or more distinct daughter vertices. Divide their within-cluster height comparisons by2ε_i and pass to the limiting normal. Their distinct tangent vectors must both maximize the linear form n_F·v over V_i. Since n_F tangent projection at u_i is nonzero (an old facet has multiple parents, so normal cannot be ±u_i), this is a nontrivial exposed tangent hull face, which contains an actual edge e with nonzero direction v. Even if touching daughters in limit are not themselves hull endpoints, existence of such edge in the exposed face follows from its dimension≥1. Thus n_F·v=0.

Call an old facet protected if there exists one such tangent hull edge at any of its four parents with n_F orthogonal to it. Any unprotected old F has exactly one unique maximizer of its old normal on each finite tangent bank, with strict gap; equivalently above limiting argument rules out a repeated-parent transversal for sufficiently small scales. So its actual transversal is a true tetrahedral facet. Uniformity over finite F and daughter banks (arbitrary relative ε ratios) follows by compactness/finiteness, the same within-cluster scaling works independently for each i.

Every tangent edge at parent i protects at most m_i old facets by definition. Consequently the number of actual simplex facets of the refined polytope is at least
[
f_3(P)-\sum_i m_i e_i.
]
These are distinct actual facets, one per unique unprotected old tetra; other repeated-parent facets may give additional simplexes. Thus removing all simplexes by this architecture requires \sum_i m_i e_i≥ f_3(P). This lower count does not assume refined polytope simplicial; nonsimplicial local hulls and daughter facets explicitly allowed.

## 2. Rational neighborly inscribed macros with m_i bounded by6

For every k≥5 choose positive rational geometric-progression half-angle parameters t_i=R^i, i=1,...,k, fixed rational R>1 (e.g.2). On S³ take two-harmonic rational unit curve
[
U(t)=(r_1 \cos a,r_1 \sin a,r_2 \cos 2a,r_2 \sin2a),\quad t=\tan(a/2),
]
with r_1=3/5,r_2=4/5. Coordinates rational from the half-angle identities, norm one. Multiplying each augmented point (U(t),1) by positive denominator (1+t²)² gives a fixed invertible linear transform of (1,t,t²,t³,t⁴) (even-coordinate polynomials span 1,t²,t⁴, odd-coordinate polynomials span t,t³). Thus its affine oriented matroid is the ordinary cyclic 4-polytope on increasing t_i. Every 5 minor nonzero, all vertices extreme.

Supporting polynomial of an old tetra is proportional to monic quartic product through its four distinct parameters. Sign rule implies facet iff the four indices partition into two disjoint cyclic-adjacent pairs: for positive exterior sign the two negative intervals between first-second and third-fourth roots must be empty; for negative exterior sign both outer intervals and middle interval must be empty, giving wrap (1,k) pair plus a linear adjacent pair. Thus f3(P)=binom(k−2,2)+(k−3)=k(k−3)/2.

Fix parent i. Every incident tetra can be counted in at least one of its two classes according to which cyclic adjacent neighbor j is paired with i (overcounting only helps). Fix one such j. All affine hyperplane equations through those two old points correspond linearly and bijectively to the 3D space of quartic-or-less polynomials divisible by (t−t_i)(t−t_j), using the same denominator transform. Their spatial normals n range through precisely (u_i−u_j)^⊥ in R⁴: n satisfies n·(u_i−u_j)=0 and unique offset h=n·u_i, conversely every such n determines equation and polynomial. For any nonzero tangent v∈u_i^⊥, the linear functional n·v on that normal subspace is not identically zero, since otherwise v parallel to u_i−u_j, impossible because u_i·(u_i−u_j)=1−u_i·u_j>0 whereas v tangent. Equivalently projection of this 3D normal subspace onto T_i is invertible.

Write the polynomial as
(t−t_i)(t−t_j)(A t²+B t+C).
Then the equation n·v=0 is one nonzero linear form αA+βB+γC=0. For an actual tetra in this class whose other cyclic adjacent pair is in linear order (t_l,t_{l+1})=(x,Rx), normalize the quadratic to monic; its coefficient vector is (1,−(1+R)x,Rx²). Orientation/positive scaling choices do not affect the zero equation. Therefore possible hits solve
α−β(1+R)x+γ R x²=0,
a **nonzero** degree≤2 polynomial in the distinct x=t_l. Thus at most two such secondary linear pairs hit. The one possible secondary wrap pair (t_k,t_1) adds at most one. For each fixed i,j class at most3 facets hit; two neighbor classes give m_i≤6 uniformly in k and all tangent v. No appeal to a generic assertion "every three normals independent" needed; this is an explicit bounded-plane-multiplicity construction. At the two end labels wrap cannot be secondary if i included, so even≤4 there, but no need.

## 3. Consequence: quadratic macro-to-daughter cost for no-simplex

Apply §1 to these actual rational inscribed cyclic macros and any assigned fixed distinct tangent banks of total daughter count N. For sufficiently small scales,
[
\#\{\text{actual tetrahedral facets}\}\ \ge\frac{k(k-3)}2-6\sum_i e_i\ \ge\frac{k(k-3)}2-18N.
]
Thus if this architecture is to eliminate every old simplex descendant, necessarily N≥k(k−3)/36=Ω(k²). In particular any bounded branching N=O(k), or more generally subquadratic N=o(k²), necessarily leaves (1−o(1)) f3(P) true tetrahedral **transversal** facets, even if it is carefully designed to include large nonsimplicial faces elsewhere. This counts actual faces; cannot remove them by declaring the old support no longer exists under arbitrary tiny fixed-tangent cluster replacement. The argument does not prove Ω(k²) daughters suffice, nor estimate transversal ratio of the resulting polytope.

Limit scope essential: tangent labels fixed and distinct before scale→0, arbitrary relative scales across parents; not changing/degenerate multiscale internal tangent coincidences where several daughters have identical leading tangent but differing higher-order displacements. Nor arbitrary macro hulls with large projected-normal multiplicities. This is a substantial necessary quadratic cost for a natural explicit neighborly macro family, not a universal four-/five-dimensional forbidden-facet lower bound.

## 4. Exact independent controls

check.js constructs the rational two-harmonic curve with R=2 and direct homogeneous integer determinant facet tests. Eight old macro banks k=5,6,7,8,10,12,16,20, 411 actual tetrahedra exact matching cyclic adjacent-pair catalogs. For each parent, every pair of independent projected facet normals defines a candidate plane; direct four-row determinant counting all incident normals on it gives exact max m_i (if a set is collinear, any plane extending its line captured with another independent normal; actual sets span3). 568,296 exact normal coplanarity tests. In these finite banks m_i=2 at every parent, stronger than our uniform proved≤6; **not** claimed m_i=2 for all k. 87,097 actual support determinant signs across old/new controls.

Five physical child banks k≤10 choose each parent's two tangent daughters ±v, with v constructed exactly orthogonal to both its old radial vector and one incident facet normal (so genuine possible protected ties in leading normal). Rational chart scales extremely small, actual 83 old distinct-parent facets found exactly; 21 protected,62 unprotected, all83 actual simplex at chosen finite scales (protection necessary only), every actual unprotected one strict simplex. Separate true nonsimplicial equatorial old-simplex control places two tangent daughters in the equatorial support plane at one parent with other three singleton: actual five-vertex supporting facet occurs, demonstrating protection mechanism is not ruled out in general. All tests exact BigInt arithmetic, no numerical tolerance. Proof uniform over arbitrary fixed tangent banks; finite controls do not prove sharper max2 speculation.
