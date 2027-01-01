# Independent first-order resolution of every empty Delaunay circle in the plane

## Exact theorem

Let P=(p_1,...,p_n) be a finite, distinct, affine-general-position planar stock (no three collinear), n≥3. Let F range over the maximal empty closed-circle boundary sets with |F|≥4 (the interior disk contains no stock point). These are precisely the nonsimplicial bounded cells of the Delaunay subdivision under the paraboloid lift. Write each unique circle equation as |x|²−b_F·x−c_F=0. Define V_F=R^F/Aff(F), where Aff(F) consists of evaluations of all affine functions on the labeled points of F. Then the real linear map

L: (R²)^P → ⊕_F V_F,     u ↦ [(2p_i−b_F)·u_i]_{F,i}

is surjective.

In particular, simultaneously prescribe arbitrary generic local relative lift heights h_F modulo affine functions for EACH empty cell. There is one common physical velocity u of all actual sites realizing their prescribed height classes exactly to first order. For any sufficiently small positive t, P+t u realizes every prescribed local strict generic lifted-circuit sign on those cells, while all originally nonzero lifted-circuit signs are preserved. Different empty cells can be assigned independent generic weighted resolutions. This also realizes *every independently chosen triangulation* of each polygonal empty Delaunay cell: every triangulation of a convex polygon is regular (elementary proof below). The theorem does not include arbitrary nonempty co-circular sets, higher dimensions, or all generic signs of other nonempty degenerate circuits. The arbitrary-circle stress from the companion theorem is genuinely different.

## 1. Planar triangulation angle derivative

Triangulate each Delaunay polygon arbitrarily, without adding vertices, to make a straight geometric triangulation T of conv(P). The original Delaunay skeleton G is connected and has all hull boundary edges. Let H be the hull vertices, h=|H|. The full finite triangulation edge set E has |E|=3n−3−h (Euler, counting one exterior h-gon; all interior faces triangles). Let J=E\G be the artificial diagonals inside the nonsimplicial cells.

For an edge e, define A_e as the sum of the angles opposite e in its incident triangles, two for interior edges and one for boundary edges. Work in a sufficiently small open neighborhood of the original coordinates in which every triangle remains nondegenerate and oriented as at P. Because the finite original triangles embed a polygonal disk strictly, the same triangulation is valid there. For an infinitesimal velocity u, write a_e=A'_e, and α'_{T,e} for the individual angle derivatives.

There are n−h+1 linear equations on a:
1. ∑_{e∈E} a_e=0, since each triangle has angle sum π.
2. For every interior site v, ∑_{e∋v} a_e=0, since for each incident triangle the two angles opposite edges through v sum to π minus its angle at v, and those angles at v sum to 2π.

On either the whole triangulation edge set E or merely G, these equations have independent rows. Indeed a linear combination with coefficients c (global) and λ_v (interior vertices, extended λ=0 on H) has coefficient c+λ_i+λ_j at edge ij. If all these coefficients vanish on G, any hull edge gives c=0. Connectedness to the hull then propagates λ_i=-λ_j=0 throughout G. This proves both independence and the stronger fact that no nonzero combination is supported only on J.

## 2. Exact rank via a cotangent positivity identity

Suppose a_e=0 on every finite edge, including the hull. For each e write x_e=(log |e|)' at the given velocity. From the triangle sine law, for each triangle T and its side e,
  x_e=s_T+cot(α_{T,e}) α'_{T,e},  s_T=(log(2R_T))',
where R_T denotes its circumradius. Hence
  0 = ∑_e x_e a_e = ∑_T ∑_{e⊂T} cot(α_{T,e})(α'_{T,e})².
The terms s_T vanish because the three angle derivatives sum to zero.

For any actual triangle angles A,B,C>0 summing to π, the quadratic form ∑cot(A_i)t_i² is positive definite on the plane t_A+t_B+t_C=0, including obtuse triangles: eliminate t_C=−t_A−t_B. The resulting 2×2 symmetric matrix has positive first diagonal (cot A+cot C=sin B/(sin A sin C)>0) and determinant cot A cot B+cot A cot C+cot B cot C=1. Thus every α'_{T,e}=0. The sine law then gives x_e=s_T on every triangle. Adjacent triangles share an edge, so the common s_T is constant on the connected triangle dual. Subtract the corresponding global dilation field; all edge length derivatives become zero. A nondegenerate triangle with its three edge length derivatives zero has a single infinitesimal planar Euclidean isometry field; neighboring triangles agree on two distinct vertices, so these fields coincide (a planar infinitesimal rigid motion fixing two distinct points vanishes). The kernel is precisely the four-dimensional space of planar similarities: translations (2), rotation (1), uniform dilation (1).

Consequently the full map u↦a has rank 2n−4. The independent equations in §1 leave dimension |E|−(n−h+1)=2n−4, so they describe its exact image. They have full row rank when restricted to G, therefore any arbitrary vector a_J of derivatives on artificial diagonals can be extended to some a_G satisfying all equations. Equivalently the map u↦(A'_e)_{e∈J} is surjective.

## 3. Local circle heights versus artificial diagonal bending

For each nonsimplicial cell F, write its common circle power Q_F(x)=|x|²−b_F·x−c_F. Its lifted relative height derivative at p_i is g_i=(2p_i−b_F)·u_i. If the perturbed triangle abc determines its own circle Q_{abc,t}, then
 (d/dt) Q_{abc,t}(p_d(t))|_0 = g_d−ℓ_{abc}(p_d),
where ℓ_{abc} is the unique affine function interpolating g on a,b,c. This follows by differentiating Q_{abc,t}(p_a(t))=Q_{abc,t}(p_b(t))=Q_{abc,t}(p_c(t))=0, and uses no approximate physical circles.

For an artificial diagonal ab of F, let c,d be the opposite vertices in the two neighboring triangles. They are on opposite sides of line ab. Write α_c,α_d for the angles opposite ab, and let D=|det(p_b−p_a,p_d−p_a)|>0. The exact identity, valid also under small perturbation,
  Q_{abc}(p_d)=D(cot α_c+cot α_d)
follows by placing a=(0,0), b=(L,0), c=(x,y>0), d=(z,w<0); the circle coefficient in the vertical direction is (x²−Lx+y²)/y. At the initial cyclic quadruple α_c+α_d=π. Differentiating gives
  g_d−ℓ_{abc}(p_d)=−D csc²(α_c) A'_{ab}.
Thus each artificial diagonal angle derivative is a nonzero linear multiple of the corresponding local affine-height circuit. It depends only on [g] in V_F.

If all the diagonal derivatives of F vanish, the affine height interpolants of neighboring triangles coincide, since they agree at the shared edge endpoints and the fourth site. The triangle dual across artificial diagonals is connected, so all g_i are one affine function on F. Hence the local map V_F→R^{J_F} is injective. A k-gon has k−3 artificial diagonals and dim V_F=k−3. Therefore it is an isomorphism. Taking direct sums and using the surjectivity of u↦a_J proves L surjective.

## 4. Physical consequences and scope

Every zero lift determinant on a cell F has a unique affine circuit on its four points (affine GP). Its differential equals that circuit paired with g, up to a fixed nonzero orientation factor, by differentiation after subtracting the circle's affine lift. This gives simultaneous prescribed strict signs for all finite local circuits. All initially nonzero lift determinants stay nonzero with the same sign for sufficiently small t by continuity. For a desired local polygon triangulation, choose a continuous convex piecewise-affine function with exactly its internal diagonals as strict bends: for each diagonal e spanning an internal edge of the triangulation choose any affine functional ℓ_e vanishing on its line, take the sum of positive multiples |ℓ_e|. Since a chord of a convex polygon intersects its interior only along its chord segment, the sum is affine on every triangle and bends strictly at each prescribed internal diagonal. Sample its heights at the vertices. The resulting lower regular triangulation is precisely the chosen one. Generic small height perturbations preserve these strict internal bends and avoid all remaining circuit zeros.

This is a statement for all original *empty* planar cells and arbitrary independent first-order generic local height data. Restricting to any subcollection retains surjectivity. It does not say arbitrary nonempty circles can be independently resolved, nor does it claim unrelated degenerate lift circuits resolve at the same order. It implies local physical independence at every original noncollinear planar stock, not merely existence of a weighted Delaunay refinement. The stress criterion in the companion theorem gives zero incidence-stress dimension for this empty-cell subcollection.
