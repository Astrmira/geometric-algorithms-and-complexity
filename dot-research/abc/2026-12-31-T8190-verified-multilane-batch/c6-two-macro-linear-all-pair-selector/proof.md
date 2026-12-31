# C6 — Linear sector lower bound for the all-repeated-pair selector in genuine two-macro facets

## Statement and distinction from the preceding square-root theorem

For every N≥5 there exist N distinct rational old sphere macros forming a full-dimensional simplicial four-polytope, and a macro graph H with χ(H)≤3 hitting all old facets, and actual rational analytic sphere refinements with distinct nominal first velocities and generic second jets (as in the sector-coloring theorem), with K=N−1 the maximum projected chord sector count. One central macro has N collinear velocity labels. Every unordered central label pair belongs to a true strict fine tetrahedral facet involving **exactly two macros**, with two vertices from each macro, and the two macros have no H-edge.

Thus any selector model required to cover every actual repeated pair at a specified macro requires the complete graph K_N at the central macro. Its local proper chromatic number is N=K+1. The preceding O(K) bound on the full all-pair selector therefore has asymptotically sharp linear dependence. This contrasts with the discrete ≥3-macro selector, whose Θ(√K) order was established separately under projected chord injectivity.

**Scope is essential:** the construction here has another repeated pair in the external macro of each prescribed tetrahedron. Those external pairs are consecutive in a path and could all be distinguished with two colors. This theorem does NOT give a linear lower bound on a strategy allowed to pick just one witness pair per facet, nor a lower bound on weak chromatic number, independence number, or actual whole-polytope coloring. The older three-macro clique construction remains the stronger lower bound for the one-witness methodology.

## Compress every group of pairs to one old support sector

Put the central macro at p_0=(1,0,0,0), tangent coordinates (e,f,g). Let s_i=16^i, 0≤i<N, and its first nominal velocities u_s=s e. Initially set its second tangent jets a_s=s³f+s⁴g. For each larger label b=s_j (j≥1), use one projected old chord
\[
                  \hat r_b=(4b,6b^2)
\]
in the (f,g)-plane. For every a=s_i<b write x=2(a+b), v=(x,-1) in that plane and h=4bx−6b². The unique maximum of v·r_c over all projected old chords is attained at r_b. Indeed at c=b the score is 2b²+8ab≥2b², whereas for c<b, c≤b/16 and x≤(17/8)b, so 4cx−6c²≤(17/32)b²<2b². For c>b, c≥16b gives 4cx−6c²<0. Consequently all pairs sharing the same larger label b lie strictly inside its sector normal cone. The r_b form a strictly convex lower parabola chain: all N−1 are distinct extreme points, and since N≥5 their convex hull is a full-dimensional polygon.

Consider the scalar label score
\[
                   q(s)=x s^3-s^4-\tfrac12 h s^2.
\]
Subtract the affine interpolant through s=a,b. Exactly,
\[
 q(s)-I_{a,b}q(s)
  =-(s-a)(s-b)\big((s-a)(s-b)-a^2\big).
\]
This follows by comparing the cubic and quadratic coefficients: the right side is −s⁴+2(a+b)s³−(b²+4ab)s² plus a linear polynomial, and vanishes at a,b. The residual is strictly negative at every other label. At a<s<b the product (s−a)(s−b) is negative. For s<a it is at least (15a/16)(b−a/16)>a², since b≥16a. For s>b it is at least (16b−a)·15b>a². Thus adding an appropriate linear functional ℓs gives exactly the two desired upper maximizers.

These strict gaps persist under sufficiently small independent rational perturbations of the two second tangent coordinates at every label, after readjusting ℓ so a,b remain tied. As in the predecessor, the finitely many up-to-four-point affine determinant predicates for each 3D sector lift are nonzero polynomials, so we choose a generic such perturbation.

## Old physical macros and the sparse macro hitting graph

Give each r_b a free e-coordinate z_b, chosen inductively sufficiently large positive integer, and put
\[
 r_b=(z_b,4b,6b^2),\qquad
 p_b=\frac{(\|r_b\|^2-1,2r_b)}{1+\|r_b\|^2}.
\]
Their normalized tangent chord seen from p_0 is exactly r_b. Because the ordered projected parabola triples have positive affine orientation, choose the next z large so all ordered four-chord determinants in coordinates (1,z,4b,6b²) are positive (linear leading coefficient from the previous projected triple), and all ordered five-paraboloid determinants in coordinates (1,z,4b,6b²,||r_b||²) are positive (quadratic leading coefficient from the previous chord four determinant). This is the same elementary inductive orientation construction as in the earlier three-macro clique.

The projective homogeneous transform (p_0coord,p_e,p_f,p_g,w) ↦ (w−p_0coord,p_e,p_f,p_g,w+p_0coord) sends p_b to positive multiples of the homogeneous paraboloid points and p_0 to the last coordinate axis. Thus all old five-vertex determinants are nonzero, and every old tetrahedral facet has at least three base vertices including a linearly consecutive pair of base indices. Indeed its base triangle (if containing p_0) or base tetrahedron (otherwise) is supporting with all ordered determinants positive; two occupied adjacent interior index gaps would have opposite support signs, so if all selected indices were nonconsecutive this is impossible.

Use H with edges between base indices of distance at least two and with differing residues modulo three, and p_0 isolated. A consecutive pair and any third distinct base index contain an H-edge: a third index adjacent to one is distance two from the other, or if nonadjacent to both then differs in residue from at least one. Hence H hits every old facet and is 3-colorable. Each pair (p_0,p_b) has no H-edge. There are N old macros; the central projected polygon has N−1 extreme vertices, and every other projected polygon uses at most N−1 old chords, so the global maximum sector count equals K=N−1.

For each target a<b, n_0(x)=(h,0,x,−1) is an old outward support normal meeting precisely p_0,p_b: the inequality at another macro is equivalent to v·r_c≤h after multiplication by the positive 1−p_{c0}. In particular this is strictly a two-macro old support, not a limit at a polygon edge.

## Give the outer macro an actual independent contact pair at each desired direction

For fixed b, the normals n_0(x) form the linear family
\[
             n(x)=x A+B,\qquad A=(4b,0,1,0),\quad B=(-6b^2,0,0,-1).
\]
Their span is two-dimensional and orthogonal to both e and c=p_b−p_0. Let L_b be the two-dimensional plane in p_b's tangent space spanned by the orthogonal projections of A and B. The projection from their span is injective: if a nonzero vector in span(A,B) were proportional to p_b, it could not be orthogonal to c because p_b·c=1−p_{b0}>0. Thus the map u↦(A·u,B·u) on L_b is invertible, and rational coordinates are possible.

Order the j target abscissas x_i=2(s_i+b), 0≤i<j. Give macro b exactly j+1 velocity labels u_t∈L_b, t=0,…,j, determined by
\[
        A\cdot u_t=t,\qquad B\cdot u_t=c_t,
        \quad c_0=0,\quad c_t=-\sum_{i=0}^{t-1}x_i.
\]
The score n(x)·u_t=tx+c_t is a collection of affine lines with successive intersection x_i in strictly increasing order. At x=x_i exactly the consecutive labels i,i+1 uniquely tie for upper maximum (summing successive differences verifies strict against every other label). They form a strict convex chain of nominal velocity points in L_b, so no three of them are collinear. For j=1 the stock is a line of two points, otherwise a planar convex polygon (including the closing lower chord). Every nominal edge of these outer stocks therefore has only two labels. Their edge-lift genericity is automatic; their planar second-jet genericity is obtained by arbitrarily small independent rational tangent perturbations, for example along the normal to L_b within the tangent space. For each upper or lower planar lift and every four projected labels the affine determinant is a nonzero polynomial in these normal perturbations.

For the prescribed pair of outer labels write d=u_{i+1}−u_i, which is nonzero and belongs to L_b. Then e,c,d are linearly independent. In fact any vector of span(e,c) is orthogonal to both A,B; if tangent at p_b it is also orthogonal to both projected A,B and hence perpendicular to L_b. Its intersection with L_b is zero, and e,c themselves are independent since c has nonzero radial component at p_0. This independence is exactly what was missing in a naive outer choice of a single fixed velocity edge.

## Genuine strict four-vertex facets for all sufficiently small scales

Take analytic unit-sphere paths in every macro via the rational chart
\[
  X_{p,u}(\epsilon)=\frac{(1-\|y\|^2)p+2y}{1+\|y\|^2},
  \quad y=(\epsilon u+\epsilon^2 a_u)/2.
\]
They have first velocity u and second coefficient W_u=a_u−||u||²p/2. Use the generic jets specified above. For target a<b, choose the designated outer pair u_i,u_{i+1} at macro b. Choose n_1 solving the three independent linear equations
\[
 n_1\cdot e=\ell,\quad
 n_1\cdot d=-n_0\cdot(W_{u_{i+1}}-W_{u_i}),\quad
 n_1\cdot c=n_0\cdot(ae-u_i).
\]
The first equation gives the central pair the desired second-order equality. The second gives the outer pair equality to second order, and third aligns cross macro contact values through order ε. These equations are compatible since e,c,d independent.

Under n_0+εn_1, the central and outer pair score differences are O(ε³), and the fine-to-fine cross-macro tie error is O(ε²). The three linear orthogonality constraints for exact tie are defined by the two within-macro differences divided by ε, and the cross-macro difference unscaled. Their limit rows are nonzero multiples of e,d and c, so a fixed three-column minor is invertible near ε=0. Correct the normal by O(ε²) to achieve exact equality. This changes central within-macro comparisons by O(ε³), preserving all strict order-ε² pair margins; the outer first-order strict gaps survive, and every other old macro retains its order-one support gap. Rank three of the three actual contact differences also ensures affine independence of the four points. Therefore their common exposed maximum is a **strict actual tetrahedral facet**. All targets are finitely many, so one sufficiently small common scale works simultaneously.

The designated external pairs form only a path at each separate external macro, and no one macro edge of H is involved. Hence every central pair is present in a strict two-macro fine facet, but these particular facets could be individually witnessed by the other macro. This is why the lower bound is for the universal all-pair selector rather than arbitrary per-facet selection.

## Independent exact replay

Run `node check.mjs` (Node 18+, no dependencies). It constructs the actual rational old macros, verifies their homogeneous general position and **all** old facets against H, checks the strict sector support and adjusted central quartic margins for all pairs, verifies outer velocity score interpolation and exact planarity, chooses central/outer generic second jets (all specified nontrivial determinants), and tests the three independent limiting difference directions. Outer tangent jets are constructed with exact integers in a vector normal to the two-dimensional nominal tangent stock.

At two exact rational scales the checker computes the actual rational sphere positions and the homogeneous supporting hyperplane cofactors for **every** designated pair's 2+2 tetrahedron; it checks equalities, affine rank, and strict signs against every other vertex. Four banks N=5,6,7,8 have respectively K=4,5,6,7; all 74 central pairs are actual strict two-macro tetrahedra at both scales, 148 strict facet-scale checks, 12,026 total assertions. This tests the continuum proof on actual configurations, not a claimed lower bound on global weak colors.
