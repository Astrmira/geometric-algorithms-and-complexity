# Acute-root geometry: thin-cap necessity and strict parabolic-cylinder sufficient construction

The following are partial rigorous bounds for the unproved acute-root re-realization conjecture. In particular the necessary limit can be degenerate, so this is not a purported negative resolution.

## 1. Width of an acute root cap

Let Q be the inverted mixed-system stock in R³ and let D=diam Q. Suppose all selected root triangular faces have outward unit normals n_i making angle at most δ with a common unit n. Every vertex y of such a selected triangle lies within distance

D·2 sin(δ/2)

of the top supporting plane perpendicular to n. Indeed, choose x∈Q maximizing n·x. Because y belongs to the face supported by n_i, (x−y)·n_i≤0, so

0≤n·(x−y)≤(n−n_i)·(x−y)≤D ||n−n_i||≤2D sin(δ/2).

In particular if every nonroot label occurs in some selected root triangle, the entire mixed stock lies in that upper slab. This requirement is explicit: labels not covered by root triangles can lie far below the cap.

## 2. Necessary compact limit for a fully covered acute sequence

Assume a fixed finite labeled mixed incidence system with every nonroot site covered by a designated root triangle admits a sequence with δ→0. Suppose the inverted stock is full-dimensional (in particular this holds if it has a nonroot selected tetrahedron). Normalize each stock to diameter one by similarity, rotate the common normal to e₃, and translate a highest point to height zero. Let η>0 be the stock's thickness in this direction. By §1, η→0. Write its coordinates as (x_i,y_i,η h_i), with −1≤h_i≤0. All horizontal coordinates are bounded as well after choosing a highest stock point as the full coordinate origin. Passing to a subsequence, all (x_i,y_i,h_i) converge to a common finite limiting labeled stock.

For every nonroot selected tetrahedron, its actual sphere power can be written in these coordinates

x²+y²+η² h²−a_η x−b_η y−c_η h−d_η.

Normalize its coefficient vector (1,−a_η,−b_η,−c_η,−d_η) by a positive Euclidean norm and pass to further subsequences simultaneously for the finitely many selected tetrahedra. Every limit vector has unit norm and first component λ≥0. The h² coefficient tends to zero, since it is η² times the normalized first component. Thus each selected tetrahedron has a nonzero **polynomial function**

λ(x²+y²)−a x−b y−c h−d,   λ≥0,

nonnegative on the limiting stock and zero at its four designated contacts. The polynomial is not identically zero as a function of the ambient (x,y,h) variables, by independence of these five basis polynomials. It may, however, vanish at all points of the limiting finite stock. No lower bound on λ or on the noncontact margins is automatic.

For a selected root triangle, its plane has normal with positive third component for sufficiently small δ. In the normalized height coordinates its inequality is h≤A_η x+B_η y+C_η, with equality on its three root contacts. If those three contact projections in the limiting (x,y)-plane are noncollinear, the three coefficients converge, by the invertible three-point interpolation system and convergence of heights. The limit is the same weak upper supporting inequality, with equality at its designated triple. Without that projected noncollinearity the coefficients may diverge; one can still normalize the four affine coefficients to get a nonzero weak affine supporting function but the h coefficient can vanish.

This is a common parabolic-cylinder-type necessary **weak** limit. Label collisions, projected degeneracy, vanishing λ, extra zero contacts, and feature rank collapse are real possible escapes and are not excluded. Therefore simply failing to find a strict regular limit does not refute acute-root re-realization.

## 3. Strict parabolic-cylinder data are sufficient for an acute-root realization

Conversely suppose a finite stock of points (x_i,y_i,h_i) in R³ has the following specified strict properties:

(a) each root triple is noncollinear in its (x,y) projection and is the strict exposed upper triangle of a graph plane h=A x+B y+C, i.e. equality at exactly its three contacts and h below it at all other labels;

(b) each specified nonroot tetrahedron is affine-independent in these three coordinates and has a strict support of the form

x²+y²−a x−b y−c h−d = 0

at its contacts, strictly positive at every other label.

Then for every sufficiently small positive η the actual physical stock Q_η={(x_i,y_i,η h_i)} has all the desired distinct root exposed triangles and strict nonroot Delaunay tetrahedra. In fact root supports transform to outward normals (−η A,−η B,1), which all tend to the same vertical direction.

For a nonroot tetrahedron, solve its four actual sphere contact equations

x²+y²+η²h²−a_η x−b_η y−c_η h−d_η=0.

The four-by-four matrix with rows (x,y,h,1) on those contacts is invertible by assumption, so the coefficients converge to a,b,c,d as η→0. All other strict inequalities persist because the stock and selected family are finite. These equations are exactly a physical sphere power in (x,y,ηh) with center (a_η/2,b_η/2,c_η/(2η)) and squared radius equal to its squared center norm plus d_η. Its four affine-independent actual contacts guarantee a genuine positive radius; strictness against every other site was proved. The tetrahedra remain nondegenerate after the invertible scale η.

Choose an inversion origin far enough in the direction opposite the common root normals (downwards vertically) so that it is strictly inward of every root triangle plane, is not any site, and is strictly outside every selected nonroot finite ball. This is always possible for each fixed positive η even if ball radii grow as η decreases. By the mixed inversion equivalence, inverting about this origin and adjoining the root produces a genuine strict Delaunay realization whose incident root center directions become arbitrarily acute. A sufficiently small rational generic perturbation preserves all strict and any desired positive-margin angular inequalities. The assumptions in (a),(b) are sufficient; they are stronger than the general necessary limit of §2.

## 4. Explicit non-block-tree positive family

Choose four distinct planar rational points b_i that do not lie on a common circle, for example (0,0),(2,0),(0,2),(3,2). For each i introduce three mixed nonroot labels with planar positions

b_i, b_i+(ε,0), b_i+(0,ε),

and height for all three given by the tangent plane of the concave paraboloid h=−||x||² at b_i:

h=||b_i||²−2 b_i·x.

For sufficiently small rational ε>0, each of the four triples has a strict upper support by its own tangent plane. Indeed for x in the j-th triple, i≠j, the difference between the i-th and j-th plane values is ||b_i−b_j||²+2(b_j−b_i)·(x−b_j), strictly positive for small ε. Within a triple the three projections are noncollinear. Take the one nonroot selected tetrahedron on the four central labels (planar x=b_i). Their 3D lifted coordinates (b_i,−||b_i||²) are affinely independent exactly because the four b_i are neither all collinear nor cocircular. The strict parabolic-cylinder support is

||x||²+h=||x−b_i||²

on the i-th triple: it is zero at each central label and strictly positive at the other eight labels.

Thus the rooted hypergraph with four root edges (root plus each triple) and one transverse nonroot edge (the four central labels) is linearly 4-uniform, has cycles linking different root edges through the nonroot edge, and nevertheless satisfies acute-root re-realization by §3. It is not a one-site block-tree of isolated tetra or loose cycle gadgets: its nonroot edge participates in multiple Berge cycles. This demonstrates actual positive acute geometry beyond the previous wedge class, but says nothing about all linear realizable hypergraphs.

The exact control verifies rational cylinder supports, all finite sphere signs after height scaling, and inversion into actual 13-site strict rooted tetrahedra for several η values, with root-center directions bounded by the expected small slopes. The point of this packet is a precise constructive criterion and a corresponding weak compactness barrier; it does not claim a falsifier of the general conjecture.
