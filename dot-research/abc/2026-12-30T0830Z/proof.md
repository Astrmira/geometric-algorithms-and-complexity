# C5 actual-ball shallow sphere and relative k-set-polytope counts

Status: exact structure theorems for actual 3D Euclidean balls, new relative count inequality, and hull-dependent finite bound. This is distinct from the previous all-signed-cap count bound (which also covers axis-aligned ellipses). It does not claim an unrestricted improved leading constant, a solution of H(16,3), or a separation of the unrestricted two range families.

## 1. Put infinity on the lifted sphere

Let P consist of n distinct points in R^3, initially in physical general position: no four coplanar and no five cospherical. Map p to

    x(p) = (2p, ||p||^2-1)/(||p||^2+1) in S^3,

and add the north pole w=(0,0,0,1). Let X consist of these n+1 points. Every point is exposed by its tangent functional. Physical GP ensures X is affine GP in R^4: the homogeneous rows (2p,||p||^2-1,||p||^2+1) and (0,0,0,1,1) have nonzero determinants for any five distinct labels, by invertible coordinate transformation of the ordinary paraboloid lift (p,||p||^2,1) and its vertical direction. A strict cap avoiding w is precisely a strict finite ball trace: substituting the rational stereographic formula into an inequality l(x)>t gives a quadratic in p whose squared-norm coefficient is negative exactly when l(w)<t. Conversely complete the square for any ball. If w lies in the cap, the complementary cap avoiding w is a physical ball trace of the other P labels. The plane through w corresponds to a linear halfspace in R^3.

For pair caps in a convex-position GP R^4 stock, cap iff edge. Thus the ordinary edges of conv(X) among P labels are exactly the physical ball pairs. An edge {w,p} is equivalent to a strict cap selecting only those two (so its complementary cap is a ball containing P except p). This is possible precisely when p is a convex-hull vertex of P: otherwise convexity forbids exclusion; if p is exposed, approximate a strictly separating affine halfspace containing all others by a sufficiently large ball with the same finite membership. Thus the number of w-neighbors is the physical hull-vertex count h(P). The same statements hold for restricted samples, even samples with at most three sites.

Denote physical pair count by e(P), physical missing original pairs by M, and missing pole pairs by M_w. Put h=h(P), so |M_w|=n-h, |M|=binom(n,2)-e. For each missing pair A of X take the exact projection/deletion dual K_A of the earlier h-polynomial theorem: simple lambda polytope, dimension D=(n+1)-6=n-5, simplicial dual boundary with nonessential coordinates as labels. Its facets are complements of the four-site projected supports (actual 2+4 Radon circuits). Its h-polynomial is h_A(z)=sum_{S in K_A} z^{|S|}(1-z)^{D-|S|}. Write g_i(K_A)=h_i-h_{i-1}, with h outside its formal degree range zero.

If A does not contain w, let K_A^- be the face collection avoiding w, which is the entire K_A when w is essential and otherwise the deletion (antistar) of the vertex w. Use always dimension parameter D in its h-polynomial h_A^-(z). This is important because the number of random outside points is one smaller while the original lambda dimension is D. If w is a vertex of K_A, its link L_A has dimension parameter D-1, and face-by-face splitting gives

    h_A(z)=h_A^-(z)+z h_{L_A}(z).                            (1)

If w is essential put h_{L_A}=0. A remains a missing signed pair after removing w from X iff w is not essential, by the support rule. In that case its deletion dual for X without w is exactly L_A: the coordinate facet lambda_w=0 in the original simple lambda polytope, of dimension D-1, is the lambda polytope of the original missing pair with w removed. Its dual boundary is the link of the corresponding vertex. Every coordinate facet restriction that is nonempty is proven genuine by the positive weight argument in the earlier projection proof, so there are no redundant-constraint surprises.

## 2. Exact physical sphere and plane coefficient identities

Let F_i^- count the ordinary spheres through four labels of P whose open interior contains exactly i other labels (i=0,...,n-4). There is one sphere per four labels by GP. Let G_i count oriented affine planes through three labels with exactly i other sites on their positive side, both directions (i=0,...,n-3).

With p=1-z, sample each original site independently with probability p, keeping w deterministically in the augmented sphere sample. For any missing physical original pair A, conditional on retention of its endpoints, it remains missing iff the outside deletion set, excluding w, is a face of K_A^-. Its conditional probability is p^3 h_A^-(z) because there are n-2 random outside labels and D=n-5. For a missing pole pair {w,v} conditional on v retained, all n-1 outside labels are variable, so the probability of remaining missing is p^4 h_A(z). Therefore

    E e(S) = p^2 binom(n,2) - p^5 sum_{A in M} h_A^-(z),
    E h(S) = np - p^5 sum_{A in M_w} h_A(z).                (2)

These formulas do not require the sample to be full-dimensional; pair caps and extreme hull vertices still have the same interpretation.

For |S|>=4 (then full physical dimension by GP), the ordinary Delaunay cells are tetrahedra and form a triangulation of conv(S), with e(S) edges, h(S) boundary vertices and 2h(S)-4 boundary triangles. The Delaunay edge count equals the strict ball-pair count: a strict ball pair can be tied by moving the center continuously toward the lower-scoring site, keeping that site's strict advantage over all others in distance-score differences. The tie means an empty sphere touching the two sites only, hence a lower lifted edge. Every such lower face lies in some lower facet, since its outward normal cone has a strictly downward vector and thus some facet generator with negative vertical component. Conversely an edge of a Delaunay tetrahedron can be isolated by a small center perturbation exposing its two labels on the affinely independent tetrahedron, retaining all strict outsider differences. Boundary edges are also covered. Euler of the 3-ball triangulation and the face-tetrahedron adjacency relation give exactly

    t(S)=e(S)-|S|-h(S)+3.

For sizes two and three the same right side is zero (all pairs are physical); for size one it is one and for zero it is three. Independently, expected empty spheres through four retained labels are p^4 F^-(z) with F^-(z)=sum F_i^- z^i, as each interior point must be absent. Consequently

    p^4 F^-(z)= E e(S) -np - E h(S)+3 -np z^{n-1}-3z^n.

Substitute (2) and divide by p^4. Taking coefficients through n-4, the explicit last two correction terms vanish, leaving

    F_i^- = (i+1)binom(n,2) - 2n binom(i+2,2) +3 binom(i+3,3)
            - sum_{A in M} g_i(K_A^-)
            + sum_{A in M_w} g_i(K_A).                     (3)

Here g_i(K_A^-)=h^-_i-h^-_{i-1}; no Lefschetz assumption about a general ball is made.

The separate plane identity follows from oriented empty-side 3-contact planes on a random S. For |S|>=4 they count convex-hull triangles (2h(S)-4). The same gives 2 for size three (both orientations) and 0 for size two. Size one and zero require respective corrections +2 and +4. Thus

    p^3 G(z)=2 E h(S)-4+2np z^{n-1}+4z^n.

Using (2) gives, through degree n-3,

    G_i=2n(i+1)-4binom(i+2,2)-2(Z_i-Z_{i-1}),
    Z_i=sum_{A in M_w}g_i(K_A).                            (4)

In (3)-(4) the exact coefficients are not a sampling estimate. The whole series derivation follows from polynomial identities on 0<z<1; indices permit dropping only the displayed high-degree corrections.

A third check: let F_i(X) be the signed four-contact-plane inventory of the augmented spherical stock. Those planes either contain w (then they give G_i), or avoid w: one orientation gives a physical sphere with i interior sites, the opposite gives w and all exterior original labels. Therefore

    F_i(X)=F_i^-+F_{n-3-i}^-+G_i

for 0<=i<=n-3 with unavailable F indices zero. For X without w, signed F_i^0=F_i^-+F_{n-4-i}^-.

## 3. Direct relative 2-simplicial count for physical k-traces

Let b_k be the true exact k-ball trace count on P, with 1<=k<=n (we use k>=4 below). Take the convex k-set polytope Q_k(X)=conv{k-point sums}. It is full-dimensional and its vertices correspond bijectively to strict k-caps as previously proved. Scale the original P by a sufficiently small positive scalar **before** stereographic lift. This is an invertible homogeneous projective transformation on the lifted rows with positive normalization factors and hence preserves all affine contact orientation patterns, including the pole. Explicitly (2p,q-1,q+1) maps linearly to (2sp,s^2 q-1,s^2 q+1) with q=||p||^2, preserving w after normalization. All x(p) have last coordinate arbitrarily close to -1, unlike w with coordinate +1.

As a result a horizontal affine hyperplane H strictly separates every k-sum not containing w from every k-sum containing w: the former last coordinate is <=-k+k epsilon, the latter >=-k+2, so choose epsilon<2/k. There is at least one vertex of each type by optimizing the last coordinate with a small generic perturbation; thus H crosses the interior of Q_k. Clip to the lower halfspace, obtaining a full-dimensional convex 4-polytope Q^- with old lower vertices precisely the b_k physical traces and extra vertices at crossings of old edges with H.

Classify facets of Q_k by the four tied labels and selected j=1,2,3 contacts as in the previous full k-polytope proof. Every facet is a tetrahedron (j=1 or 3) or octahedron (j=2), and every 2face is a triangle. For Q^-:
- Entirely lower facets (w strictly below kth cutoff) have counts T=F^-_{k-1}+F^-_{k-3} tetrahedra and O=F^-_{k-2} octahedra.
- Entirely upper facets are removed.
- Mixed facets have w among the four tied labels, and their counts J_j=G_{k-j}; these correspond exactly to the oriented 3-point planes in physical space through the other three ties. Mixed facets are genuinely cut. A j=1 tetrahedron with three lower and one upper vertex becomes a prism with five 2faces (three quads, two triangles). A j=3 tetrahedron with one lower and three upper becomes a tetrahedron. A j=2 octahedron has a lower triangle and upper triangle; each lower vertex has two cross edges. It is clipped to nine vertices and eight 2faces: one original lower triangle, three quads from mixed triangles with two lower vertices, three triangles from mixed triangles with one lower vertex, and one new hexagon on H. This is independent of the geometric positions of the cut points along the crossed edges.
- The new base facet on H is a convex 3-polytope; its 2faces are precisely one intersection polygon for each mixed old facet. There are J_1+J_3 triangles and J_2 hexagons. Therefore by edge-ridge incidence in the base and its Euler formula its vertex count (the additional old-edge intersections) is

    v = (J_1+J_3)/2+2J_2+2.

Distinct crossing edges yield distinct new vertices because H contains no old vertex, and relative interiors of distinct edges of a polytope are disjoint. Each base face arises from a unique mixed facet of Q_k, since supporting facet normals remained distinct and H intersects relative interiors; no two cut facets share a full base 2face (their intersection would be a ridge, cut to dimension one). All other ridges remain clipped old ridges or removed; clipping by a strictly separating plane creates no further faces beyond the usual restrictions and base intersections of faces.

Now count f0=b_k+v, f3=T+O+J_1+J_2+J_3+1. Double-counting facet-ridge incidences yields
    2f2=4T+8O+6J_1+9J_2+5J_3.
Euler of the boundary 3-sphere gives
    f1=b_k+v+T+3O+2J_1+(7/2)J_2+(3/2)J_3-1.

The only nontriangular ridges are the quads and the base hexagons. Every quad comes from a mixed old triangle with two lower vertices, incident to two mixed original facets. Both j=1 and j=2 contribute three such quads to their incidences, j=3 none. Hence #quads=3(J_1+J_2)/2, #hexagons=J_2. The total polygon excess is

    Delta = sum_{2faces F} (f0(F)-3) = (3/2)J_1+(9/2)J_2.

Kalai's general (not merely simplicial) 4-polytope LBT is f1+Delta>=4f0-10. It is Theorem 1.4 and the explicit 2-simplicial corollary in Kalai 1987, Rigidity and the lower bound theorem I, Invent. Math. 88, https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Kalai/kalai.rigidityI.pdf ; the polygon-excess convention is written explicitly as toric g2 in Kalai's own survey *The many faces of the g-conjecture*, https://math.huji.ac.il/~kalai/mmf.pdf . Apply to the actual clipped convex Q^-, substitute f1 and v, and simplify:

    3b_k <= T+3O+2J_1+2J_2+3
         = F^-_{k-1}+3F^-_{k-2}+F^-_{k-3}
                       +2G_{k-1}+2G_{k-2}+3.              (5)

This exact relative inequality removes all clipped-polytope boundary terms except the two indicated plane levels. No asserted triangulation of a nonconvex complex is needed. It is an actual-ball result, not achieved by mistakenly counting both orientations of physical sphere boundaries.

## 4. Relative g-vector monotonicity, with proof for the exact link setting

The following use of hard Lefschetz is compatible with the earlier deletion proof; we include a ring-level justification rather than assume an arbitrary face-ring map has Lefschetz behavior.

For a simplicial convex D-polytope K with boundary complex and vertex w, its link L is the boundary of a simplicial (D-1)-polytope, and
    g_i(K)>=g_i(L) for 0<=i<=floor((D-1)/2).                (6)

Take a rational vertex realization of K (a small perturbation of a simplicial polytope preserves its combinatorial type), with origin strictly inside; same as in earlier deletion proof. The fan over boundary faces is complete simplicial and projective (normal fan of its polar). The star fan at ray w, modulo the line through w, is the complete projective simplicial fan of the facet of that polar, equivalently the fan for the vertex link L. Its rays correspond exactly to the neighbors of w, with projected ray generators. If necessary scale rational ray variables by positive constants; the face-ring linear parameter presentation is invariant under that rescaling.

Use the Danilov-Jurkiewicz cohomology ring presentation from Stanley 1980 and its detailed exposition already cited in the earlier proof: A=S_K/(theta_1,...,theta_D), B=S_L/(phi_1,...,phi_{D-1}), where the linear forms are the linear functionals evaluated on the respective ray generators. Choose a basis of functionals for K whose first D-1 annihilate ray w and last takes value one on it. The first D-1 restrict to the quotient fan's system phi. Define a graded map from polynomial variables of K to B: neighbor variables go to the corresponding link variables, nonneighbors other than w to zero, and x_w goes to minus the sum of the last functional's coefficients on neighbor rays times those link variables. A nonface monomial of K maps to zero: if it includes a nonneighbor that factor vanishes; if it includes w then its remaining support is a nonface of the link; if it omits w, its nonface support in K cannot be a face of the link either. The first D-1 theta forms map to their phi forms, and the last maps to zero by the definition of x_w. This gives a graded algebra surjection A->B, since the link variables have preimages.

Choose a Lefschetz element omega in A_1 whose image is also Lefschetz in B_1. For each projective simplicial fan an element with the hard-Lefschetz multiplication isomorphisms exists. The property is a nonempty Zariski-open condition, defined by the nonvanishing determinants of finitely many multiplication matrices. The image map A_1->B_1 is surjective, so the pullback of the open condition for B is nonempty and open in A_1. Their intersection is nonempty over the infinite field Q (a finite product of nonzero polynomial determinants cannot vanish on all rational coordinates). Thus a common choice exists. Passing to quotients by omega and its image yields a graded surjection; hard Lefschetz injectivity gives dimensions in each common lower-middle degree equal to the corresponding g_i. This establishes (6). No assumption that a predetermined Lefschetz element automatically restricts is used.

Now define

    X_i = sum_{A in M} g_i(L_A),
    Y_i = sum_{A in M} [g_i(K_A)-g_i(L_A)],
    Z_i = sum_{A in M_w} g_i(K_A),

with all g_i(L_A)=0 in the essential-w case as above. X sums the g-vectors precisely of missing signed pairs in the smaller stock X without w. If n>=2k+4 then all relevant indices k-1,...,k-4 are in the common lower-middle range, and Y_i>=0 there, by (6) and g-nonnegativity for the essential case. Equation (1) shows that (3) becomes

    F_i^-=(i+1)binom(n,2)-2n binom(i+2,2)+3binom(i+3,3)
              -(X_i-X_{i-1})-Y_i+Z_i.                      (7)

Also subtract (7) from the signed-plane identity on X without w, namely F_i^0=(i+1)binom(n,2)-n binom(i+2,2)-(X_i-X_{i-1}). This gives the exact far-side formula

    F^-_{n-4-i}=n binom(i+2,2)-3binom(i+3,3)+Y_i-Z_i.

For i<=floor((n-6)/2), h(P) hull vertices, there are n-h terms in Z_i, each <=binom(i+2,2) by the g-theorem for codimension at most four. Therefore

    F^-_{n-4-i} >= (h-i-3) binom(i+2,2).                   (8)

Use this only when it is positive; this is a genuine physical far-side sphere lower count, e.g. for i=0 at least h-3 enclosing boundary tetrahedra. There is no assumption of all points in convex position in physical R^3.

## 5. Hull-dependent actual-ball upper bound

Combine (4),(5),(7). For k>=4,n>=2k+4, write C=binom(n,2), R0 the number of missing signed pairs in X without w, and define

  B(n,k)=5(k-1)C-(5k^2-13k+6)n
       +3[binom(k+2,3)+3binom(k+1,3)+binom(k,3)]
       -8[binom(k+1,2)+binom(k,2)]+3.

The exact RHS of (5) equals

 B(n,k) + [-X_{k-1}-2X_{k-2}+2X_{k-3}+X_{k-4}]
        - [Y_{k-1}+3Y_{k-2}+Y_{k-3}]
        + [-3Z_{k-1}+3Z_{k-2}+5Z_{k-3}].                 (9)

The X term is the same signed deletion contribution from the previous k-cap proof. Each of its R0 dual polytopes has codimension at most four, hence contribution <=(k-2)(3k-5)/2. Drop nonpositive Y term. Drop negative Z_{k-1} and bound remaining g terms by 3 and 5 times the corresponding binomial maxima. Since Z has n-h terms, this proves the true-ball bound

    3 b_k <= B(n,k)+(k-2)(3k-5)R0/2
                         +(k-1)(4k-5)(n-h).                (10)

We can use R0<=binom(n,2)-4n+10 by the earlier simplicial 4-polytope lower bound. Take the minimum of (10) and the earlier uniform signed-cap upper bound; (10) is not uniformly stronger, and its leading n² coefficient is exactly the same after bounding R0. It is a linear-order gain for large hull fraction; in particular for stocks all of whose 3D sites are convex-hull vertices, Z vanishes and the resulting bound is strictly better in the 45<=n<=95,k=5,6,8 window. Its exact integer omission via the earlier product-integral method improves by one additional label in nine of the 153 window settings; the whole physical-convex-position class is excluded from the corresponding larger transversal values. This is a restricted-support result, not a separation of the unrestricted extremal families.

Degenerate physical input transfer: make all finitely many ball traces under consideration strict by tiny radius adjustments preserving excluded points (for open ranges shrink if needed). Pick a sufficiently small common perturbation of the original 3D points, preserving every witness sign and every original hull vertex's strict exposing functional; avoid the finite determinant-zero sets of coplanarity and cosphericity. Original hull vertices persist (h' >= h), and the physical trace count cannot decrease. Thus the R0-uniform version of (10), which decreases with h, holds also with original hull count h on possibly degenerate stocks. Bounds depending on a particular R0 use the actual general-position control or the corresponding fixed perturbation.

## 6. Exact controls and independent replay

The input consists of all 16 actual physical stocks from the preceding 17-stock audit (the free 4D relaxation dropped), using their 3D coordinates. Every stock satisfies raw physical GP. The replay computes raw integer oriented tetrahedron determinants (3D) and lifted five-point determinants separately for the true sphere-power signs. Direct raw planes through three labels give G_i. It also independently recomputes the stereographic homogeneous five-row determinants and all six-row oriented circuits of X, with exact residuals, to obtain the support families. Non-normalized homogeneous rows preserve signs, since their normalizing denominators are all positive. For each missing pair of X it computes every dual face from support complements, h_A, h_A^- and link h-vectors, checks all formulas and direct catalogues. Physical trace enumeration uses either raw sphere planes and plane-at-infinity contacts, or equivalently strict affine score chambers of X with w excluded. The homogeneous score arrangement in R^5 has pointed full-dimensional chambers and an extreme ray with exactly four tied labels by GP; arbitrary perturbation of the four contact signs is feasible while preserving all other signs. The two enumerations agree on every checked trace size.

16 stocks yield 563 missing-pair dual polytopes (478 physical nonpole plus 85 pole), 22,736 raw tetra determinants; 56,412 raw lifted five-row determinants; 282,060 true sphere-power signs; 90,944 raw plane side signs; 79,148 augmented determinants; 167,595 augmented six-row circuits and 837,975 exact residuals; 51,376 blocker supports; 779,401,184 dual subset visits; 32,621,759 distinct dual face visits; 5,349 h/link deletion identities; 179 exact physical sphere coefficient checks; 195 oriented split checks and 20,793 physical-trace comparisons. The separate relative profile replay verifies all 195 plane coefficients in (4), 2,671 common-range g monotonicity inequalities, and all 64 instances of (9).

The truncation replay is a third independent facet construction: all oriented four-contact hyperplanes of X are reconstructed with BigInt, then their k-vertex labels, edge exchanges and triangle ridges. The vertices of the clip are either original lower labels or a unique crossing old-edge identifier. Every clipped old ridge and base ridge is recorded explicitly; all ridges have exactly two facet incidences, new vertices/edges/facets are counted, and Euler, polygon excess, and (5) are independently checked. 64 k-polytopes, 76,806 original facets (39,358 entirely lower, 18,298 mixed and 19,150 entirely upper); 463,932 old edge incidence visits; 309,288 old triangle-ridge visits; 298,086 clipped old ridge visits; 18,298 cut base-ridge visits; 35,823 clipped vertex checks. All pass. The new n=20 physical stock has b_5=379,b_6=462,b_7=516,b_8=553; for k=5 the true relative RHS divided by three is 690. These counts are controls, not extrema.