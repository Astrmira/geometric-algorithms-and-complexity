# C6: Actual inscribed crossed clique palettes in two opposite normal hemispheres

Status: genuine positive construction of a local pair-exposure bank, not a small independent-set theorem for the full tetrahedral facet hypergraph. It falsifies a natural linear two-hemisphere pair-palette obstruction. All displayed labels are actual vertices on S^3, unlike generic full-rank random cluster refinements. A 3-dimensional convex shadow retains all of them.

## 1. Statement

For every m,k≥3 there is a rational inscribed simplicial affine-GP 4-polytope with N=mk vertices labeled (a,b), a∈[m], b∈[k], and a nonzero direction w, such that:

* every pair of distinct labels in a common row a is an actual edge, strictly exposed by a linear minimum-support functional n with n·w>0;
* every pair of distinct labels in a common column b is an actual edge, strictly exposed by a linear minimum-support functional n with n·w<0;
* orthogonal projection to w-perp is full 3-dimensional and retains every label as an exposed vertex.

Let G_+ and G_- be the two actual pair graphs of edges having some strict exposing minimum-normal in the indicated open hemisphere. Then α(G_+)≤m and α(G_-)≤k. In particular with m=k=s, both pair-palette independent numbers are O(s)=O(sqrt(N)). This does not bound the independence of the tetrahedral facet hypergraph, nor claim every pair in each hemisphere is sampled by one specified macro bitangent-normal curve.

The unperturbed GP-free rational banks below already have every desired strict support and every vertex. A further arbitrarily small GP rational perturbation ON the sphere gives the stated simplicial affine-GP version. The coordinates can be chosen with O(log N) bits per rational numerator/denominator.

## 2. Tangent-compatible crossed bank

Take orthogonal planes U,V. Let r_A=3/5, r_B=4/5 so r_A²+r_B²=1. Use the rational circle parameterization
    C_r(t)=r (2t,1−t²)/(1+t²)
and distinct rational small nonnegative parameters t_a, s_b, say a/(10M), b/(10M) with zero-based a,b and M=max(m,k). Put A_a=C_{r_A}(t_a), B_b=C_{r_B}(s_b), and p_ab=(A_a,B_b) on S³.

Write J(x,y)=(-y,x), f_3(t)=t³/(1+t²), f_4(t)=t⁴/(1+t²). Choose a sufficiently large rational L>0. Crucially introduce a SHARED radial exchange scalar
    q_ab = r_B² f_4(t_a) − r_A² f_4(s_b).
Define the two perturbation blocks
    U_ab = (q_ab/r_A²) A_a + L J A_a f_3(s_b),
    V_ab = −(q_ab/r_B²) B_b + L J B_b f_3(t_a),
    W_ab=(U_ab,V_ab).
Their tangent compatibility is exact:
    p_ab·W_ab=q_ab−q_ab=0.
For rational ε>0 use the rational tangent-sphere parametrization
    P_ab(ε) = ((1−ε²||W_ab||²)p_ab+2ε W_ab)/(1+ε²||W_ab||²).
It has exact unit norm because p·W=0, and
    P_ab(ε)= p_ab+2ε W_ab+O(ε²).
The points remain distinct for small ε. All are exposed vertices of their convex hull because they lie distinctly on the strictly convex unit sphere. The base product of two nondegenerate planar polygons has full affine dimension four, so the small perturbation does too.

The essential device is that the shared radial scalar supplies POSITIVE quartic feature in either row or column after subtracting its fixed-row/fixed-column constant. Thus the two independent tangent cubics can be coupled on the sphere without one side negating the other's quartic support.

## 3. Every row pair, exact actual support

Fix row a and two distinct column parameters s_p,s_q. Expand
    (t−s_p)²(t−s_q)²=t⁴+c_3 t³+c_2 t²+c_1 t+c_0.
The row-normal tangent component is
    u=−A_a/r_A² + (c_3/L) J A_a/r_A².
For sufficiently large L, u strictly minimizes u·A_i over the macro A circle points at i=a: at L=∞ this is the unique outward-minimum normal, and all finitely many pair coefficients are bounded. All A points are on a small arc with positive second coordinate, so u_2 is strictly negative. In fact choosing t_i=i/(10M), L=100M² suffices: the macro difference is 1−cosθ plus a tangent term of magnitude |c_3|/L * |sinθ|; for distinct parameters |tan(θ/2)|=|t_i−t_a|/(1+t_it_a)≥1/(11M), while |c_3|≤2/5.

Direct calculation using the orthogonality of A and JA gives
    u·U_ab=f_4(s_b)+c_3 f_3(s_b) − (r_B²/r_A²) f_4(t_a).
The last term is constant within the row. Let
    v=(c_1/(2r_B), (c_0−c_2)/(2r_B)).
Then
    v·B_b+(c_0+c_2)/2
       = (c_2 s_b²+c_1 s_b+c_0)/(1+s_b²).
Thus u·U_ab+v·B_b differs from
    ((s_b−s_p)²(s_b−s_q)²)/(1+s_b²)
only by a row constant. It attains a strict two-label minimum exactly at p,q.

The proposed actual support normal starts as (u,2ε v). Equality at the two real sphere points may be restored exactly, without perturbing the base normal u: write Δ\widetilde A,Δ\widetilde B for the U,V blocks of P_aq−P_ap. Adjust v to v_ε=v+τ_ε(1,0), where
    τ_ε = −[u·Δ\widetilde A/(2ε)+v·Δ\widetilde B]/(Δ\widetilde B)_1 .
The denominator tends to B_q,1−B_p,1≠0, since the first circle coordinate is strictly monotone on the chosen small arc. The numerator tends to zero by the established first-order equality. Hence τ_ε→0 and the rational normal n_ε=(u,2ε v_ε) is exactly equal on the chosen pair. Against other labels of this same row the strict inequalities follow after dividing their differences by 2ε and using the positive quartic residual. Against every other row the unscaled limiting inequalities are strict macro A minima. Finiteness gives one sufficiently small ε>0 for all row pair supports simultaneously. Every such strict two-label support is an actual exposed edge, not a hypothesized or selected combinatorial edge.

For columns repeat the entire calculation swapping A,B, t,s and U,V. The shared radial exchange now yields v·V_ab=f_4(t_a)+c_3 f_3(t_a) plus a fixed-column constant. Correct the small first-block normal component in its first coordinate to obtain exact column pair equality. The same positive quartic and strict macro B minima prove every column pair support. The same finite ε works for all of them.

Choose w=(0,−1,0,1). The actual row support has n·w=−u_2+2ε(v_ε)_2>0 for small ε. The actual column support has n·w=−2ε(u_ε)_2+v_2<0. Thus the opposite-hemisphere requirements hold strictly.

## 4. The full 3D convex shadow and GP perturbation

For each label P_ab, take its row edge support with some other b and perturb that support direction slightly in the direction P_ab'−P_ab. This keeps all previously strict outsider margins valid and makes the other endpoint's value strictly larger. The result is a strict single-vertex exposing normal in the positive w hemisphere. Use a column pair similarly to get a strict vertex exposing normal in the negative hemisphere. A positive linear combination killing the w component is nonzero (opposite strict exposing normals could not cancel for a nontrivial full stock) and still strictly minimizes at precisely this same vertex. It lies in w-perp, hence is a strict supporting functional of the orthogonal projection. All projected images are distinct, since a strict projected support cannot distinguish coincident images. Full original affine dimension implies projected dimension three. This proves the promised convex shadow retaining all labels.

All desired conditions persist on some open neighborhood of the actual finite coordinates. For a strict two-point support, after slightly moving its two endpoints, orthogonally project the old normal onto the perpendicular hyperplane of the new endpoint difference; this is continuous and preserves the finite strict outsider gaps and strict hemisphere sign. The strict w-perp vertex-support normals can even be held fixed after a sufficiently small perturbation. Full dimension persists as well.

Rational points on S³ are dense via any stereographic chart avoiding a pole. Choose rational points sequentially in these neighborhoods, avoiding affine spans of at most four earlier points. Each forbidden hyperplane meets the sphere in a proper algebraic subset (its stereographic equation is a nonzero polynomial of degree at most two), so finite avoidance is possible. Thus the final stock can be made affine GP and simplicial on the sphere, preserving all conditions.

The bit bound is uniform polynomial precision: the construction's parameters t_a,s_b,L have polynomial magnitudes and denominators in M, and every input coordinate or tangent component is a bounded-degree rational expression in a bounded number of these parameters. Each pair normal adjustment and each support comparison depends on only a bounded number of labeled points and has a bounded-degree rational expression in ε. Clearing its denominators gives integer polynomials of bounded degree and coefficients at most M^C for an absolute C. The strict limiting support signs just proved imply each comparison's leading nonzero coefficient is at least one in magnitude after clearing, and its desired sign persists at ε=M^{−C'} for sufficiently large absolute C', simultaneously for all comparisons. Each resulting coordinate numerator/denominator and each nonzero determinant/sign margin then has polynomial magnitude or reciprocal magnitude in M. The final GP sphere perturbation can use a rational 3D stereographic grid inside polynomial-radius neighborhoods, with polynomial grid side length greater than the number O(N^4) of forbidden hyperplanes. A nonzero polynomial of degree at most two meets an L×L×L grid in at most 2L² points; this elementary bound follows by induction in the number of variables. Consequently each point can be chosen with O(log N) bit rational parameters. This is a per-coordinate bit bound, not a claim of a shared polynomial denominator.

## 5. Related necessary palette constraints

For any actual full-dimensional 4-polytope, if an edge has strict exposing normals in both open w-hemispheres, their positive combination killing w exposes exactly that same pair in the projection to w-perp. Its endpoints must project distinctly (if they coincide, every strict projected single-vertex support would fail; for the full convex-shadow class this is automatic). Thus for any label stock with all projected images distinct, the common-edge graph G_+∩G_- is a subgraph of the skeleton of a convex 3-polytope, planar and O(N) edges. Our two crossed clique families obey this restriction because no two distinct labels share both row and column.

For the ordinary rank-one cluster model with local quadratic heights H_a(d)=A_a d²+B_a d+C_a over fixed distinct abscissae x_a, a local pair is strictly exposed if some affine function of x interpolates the two heights at d and lies strictly below all others. If the same pair is exposed for some d>0 and some d'<0, take a positive combination of the two lifted supporting linear functionals on (x_a,A_a,B_a,C_a) cancelling the B coefficient. The constant-denominator height coordinate coefficient remains positive, and the same strict pair is exposed in the 3D projection (x_a,A_a,C_a). Distinct x ensures distinct projections. Thus the positive-side and negative-side quadratic-trajectory pair graphs have planar intersection. The crossed actual hemisphere construction shows why planar intersection alone does NOT force a linear independent set in one hemisphere. We have not shown that its entire row/column palettes are accessible along one common conic direction curve of such a rank-one macro model.

A separate combinatorial barrier to one-dimensional single-activation architectures: order macro labels 1,...,m. In each cluster suppose every possible prescribed cross pair with partner j must contain one designated active label (which may depend on j), and each active label's partner set is an interval in the common ordered list omitting its own macro label. Distinct active labels have disjoint intervals. Ignore at most one label per cluster whose interval meets both sides of its own macro index. Every remaining label is active only to the left, only to the right, or never. Taking all right-only (and never-active) labels globally prevents every prescribed 2+2 tetra, since for i<j the right endpoint would need an active label toward its left. All left-only labels are symmetric. The larger selection has at least (N−m)/2 labels. This works with arbitrary local permutations, variable intervals and partner-dependent secondary pair labels; it is only a prescribed 2+2 hypergraph barrier. Beating it requires noninterval active labels or a palette without one mandatory active label. The crossed full clique model is not reduced to this single-active form by the above construction.

## 6. Exact controls

check.js constructs six real rational S³ banks with (m,k)=(3,3),(4,4),(5,5),(6,6),(4,7),(8,8). It checks every original tangent orthogonality and final exact unit norm, full dimension, point distinctness, ALL 2-label support equalities, strict signs against every other label, the strict normal-hemisphere signs, and a strict w-perp vertex support for each actual label. It stores the full integer homogeneous coordinates and primitive integer normals, usable for independent direct dot-product replay. All use ε=M^{−10} successfully in these finite cases (the general bit argument allows a larger absolute exponent). The largest displayed bank has 64 actual vertices and 448 required pair exposures; largest homogeneous-coordinate bit length 171. These base finite tests do not assert the displayed coordinates are already affine GP; the open strictness argument gives GP rational perturbations generally.

Replay: node check.js > actual.json ; cmp actual.json control.json
