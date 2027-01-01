# C6 — two-path-forest owner geometry: universal degree-two strict Delaunay realizability

## Theorem and scope

Let H be any finite linear 4-uniform hypergraph (distinct edges meet at most one vertex), and suppose each label belongs to at most two edges. Then there is an injective realization of its labels by points of R^3 in general position such that **every edge of H is an actual strict empty-circumsphere Delaunay tetrahedron**. Moreover, for every prescribed epsilon>0, the outward unit circum-sphere normals at every shared label of the two incident tetrahedra can be made to have angle <epsilon, simultaneously.

Consequently H is realized by selected actual simplex facets of an inscribed convex 4-polytope, using stereographic lifting. A support sphere contains exactly its four intended labels; other Delaunay tetrahedra/facets are permitted. This is not a statement about exactly realizing an entire Delaunay triangulation, nor a degree-three or arbitrary C6 independence result. If fewer than five labels occur, add a distant auxiliary site when a full-dimensional inscribed 4-polytope is required. Isolated labels can similarly be placed far from the selected empty spheres. Coordinates in R^3 can be rational.

The owner graph G has one vertex per hyperedge and one edge per shared label. Linearity makes G a simple graph; degree at most four follows from four labels per owner, and label degree at most two makes this graph encode all overlaps, with enough private labels to bring each owner size to four.

The geometric core below is stronger than the particular degree limit: **any simple owner graph with a partition into two induced linear forests admits a bank of real spheres with an open exposed pair-intersection arc for every specified edge and an open private patch for every owner, all specified pairs simultaneously arbitrarily acute**. A linear forest means every connected component is a path, including isolated vertices. All cross-color pairs are actually exposed, but one chooses shared labels only on specified arcs. The four labels per owner subsequently impose its degree limit.

The classical theorem of M. Matsumoto, Bounds for the vertex linear arboricity, J. Graph Theory 14(1) (1990), 117–126, DOI https://doi.org/10.1002/jgt.3190140113, states that a connected graph has linear vertex arboricity at most 1+floor(Delta/2); for even maximum degree equality occurs only for cycles or complete graphs (publisher's abstract). Thus any connected maximum-degree-at-most-four graph except K5 has linear vertex arboricity <=2. With Delta<=3 the bound itself is <=2; Delta=4 cannot be a cycle and the sole complete exception is K5. See also Erhardt–Wolff, https://arxiv.org/html/2505.18885v1, section 1 (correct K5 exception in the body; their abstract incorrectly lists K4). The K5 component was separately constructed in ../T12520-c6-k5-owner-acute-split/proof.md with arbitrarily acute outward normals. Different connected components may be separated by sufficiently large translations. Accordingly the theorem follows once the two-path-forest geometry is proved and checked.

## Two-path-forest geometry

Order the red vertices i=1,...,r by concatenating their path components in the orientation of our choice; all their specified edges are consecutive pairs. Order blue vertices j=1,...,b likewise. Either side may be empty (simply omit that side's construction). Use a parameter s>0 tending to zero, keeping r,b fixed. e_x is the x-axis and all v_j,w_j below lie in the yz-plane.

Set
    u=s^2,
    w=2u/(1+u^2),
    L=(1-u^2)/(1+u^2),     L^2+w^2=1,
    x_*=99w/100,
    kappa=1-s,
    rho^2=1+kappa^2-2 kappa L.
Hence w/s^2 ->2, (1-L)/s^4 ->2, rho/s ->1 and rho>s. Choose c_i=i s^8.

The red sphere A_i has center c_i e_x and radius squared 1-2c_i x_* (positive for small s); its power is
    A_i(X)=||X||^2-1-2c_i(x-x_*)+c_i^2.
At a fixed x, the minimum red power is attained by the red index nearest to x-x_* because their common difference expression is (c_i-(x-x_*))^2.

Let theta_j=2 arctan(j u), v_j=(0,sin(theta_j),cos(theta_j)), and w_j=(0,cos(theta_j),-sin(theta_j)). Blue sphere B_j has center kappa v_j and radius rho. Its power is
    B_j(X)=||X||^2-1+2 kappa (L-v_j dot X).
For any nonzero yz projection, the smallest blue power is attained by largest scalar product v_j dot X. In the small-angle range in use, this is the nearest angular direction to its yz projection. In particular consecutive theta gaps divided by s^2 tend to 2.

The construction uses a common red exposure band offset to x approximately w rather than x=0. This lets the blue caps at x=0 overlap while red-blue intersections remain in the strictly exposed blue angular bands near the sides of those caps.

### Red-red, private red

For a consecutive pair i,i+1 use x=x_*+(c_i+c_(i+1))/2 and y=0. Choose negative z on sphere A_i. It exists and tends to -1 since x,c_i,x_* vanish and the radius tends to one. Their powers agree, and every other red power is strictly greater, since their c values are farther from x-x_* than the consecutive pair. All blue balls, concentrated near e_z with radii tending to zero, miss this point strictly. The pair sphere intersection is a genuine circle: their common power plane x=constant cuts A_i in a positive-radius cross-section. The selected point thus has a relatively open strict exposed arc. Their outward normals both approach -e_z.

For red privacy use x=x_*+c_i, y=0, negative z on A_i. The index i uniquely minimizes red power, all blue spheres are strictly avoided, and this is a relatively open exposed sphere patch.

### Blue-blue, private blue

For consecutive j,j+1, write h=(theta_(j+1)-theta_j)/2, U=(v_j+v_(j+1))/||v_j+v_(j+1)||. Then v_j dot U=v_(j+1) dot U=cos(h), h/s^2->1. Hence
    (cos(h)-L)/s^4 -> 2-1/2=3/2>0.
On the ray X=q U at q=1 both blue powers are strictly negative; as q tends to infinity they tend to positive infinity. The positive larger common root q is strictly greater than 1. At qU other blues strictly larger than zero (their angles to U exceed h); all red powers are strictly positive since x=0 and c_i>0, x_*>0:
    A_i(qU)=q^2-1+2c_i x_*+c_i^2>0.
Blue spheres have equal radii rho~s and center separation ~2s^2, so their radius circles are genuine; the point has a relatively open exposed arc. Since derivative of the common power in q at q>=1 is at least 2(1-kappa)=2s, the negative power at q=1, of order s^4, gives q-1=O(s^3). The vectors (qU-kappa v_j)/rho and (qU-kappa v_(j+1))/rho tend to e_z, from the order-s radial distance and order-s^2 tangent differences. Thus the outward normal angle tends to zero.

For private blue take X=(kappa+rho)v_j. Then q=kappa+rho>1, other blue strictly larger because v_j has distinct angular direction, and all red powers positive by the same formula at x=0. These conditions are strict and give a relatively open sphere patch.

### Every red-blue pair

Fix i,j. At x=x_*+c_i the red sphere A_i is the unique red minimum, and A_i(X)=0 iff ||X||^2=1+c_i^2. Put
    D_i=L+c_i^2/(2 kappa),
    T_i^2=1+c_i^2-(x_*+c_i)^2-D_i^2
         = w^2-x_*^2-2x_* c_i-(L/kappa)c_i^2-c_i^4/(4 kappa^2).
Because c_i=O(s^8),
    T_i^2/s^4 -> 4(1-(99/100)^2)>0.
Take T_i positive and
    X=(x_*+c_i)e_x + D_i v_j + T_i w_j.
The two powers A_i(X), B_j(X) vanish exactly. Its yz angular offset from v_j is phi_i=arctan(T_i/D_i), with
    phi_i/s^2 -> 2 sqrt(1-(99/100)^2) < 1.
All adjacent blue half-gaps are asymptotic to s^2. Therefore j is the unique angular nearest of all blue vertices for sufficiently small s, so all other blue powers strictly positive. All other red powers strictly positive by the dedicated x band.

The spheres meet transversely at X: their center difference lies in span(e_x,v_j); X has nonzero w_j coefficient T_i, so X and two centers are not collinear. This yields a genuine circle and relatively open strict exposed arc. The normalized red normal tends to e_z; normalized blue normal does also because x=O(s^2), T_i=O(s^2), and D_i-kappa=s+O(s^4) while rho~s. Their angle tends to zero.

All finitely many conditions hold simultaneously for sufficiently small s and all prescribed pairs have angle below any given positive threshold. By continuity, take smaller open arcs/patches as needed; in fact the angle of two normals on a fixed genuine sphere intersection circle is constant by the cosine rule.

## Choosing four labels per owner without degeneracy

For each graph edge independently choose its one shared label from the strict exposed circle arc just shown; for each required private label use an independent point in the respective open sphere patch. All other graph nonedges are ignored; no unwanted selected site can lie on the sphere of an owner not incident to it because every chosen arc/patch has strict positive power at all those owners.

The radical planes for distinct incident shared labels of the same owner are distinct. For a red owner, two red-neighbor planes are x=distinct constants, every blue-neighbor plane has nonzero yz normal and two different blue-neighbor normals have different yz directions; neither kind can coincide. For a blue owner, its one or two blue-neighbor planes pass through the origin (equal radii and equal center norms) with normal v_j-v_k of distinct directions. Red-neighbor normals have nonzero x components (c_i>0), and their yz component is the same nonzero kappa v_j up to a common sign, so distinct red neighbors cannot be proportional. No blue-blue plane equals a red-blue plane.

A genuine circle's open arc affinely spans its plane; an open sphere patch affinely spans 3-space. Homogeneous vectors (1,X) of each label's choice set therefore span a linear subspace of dimension 3 or 4, and any two distinct shared-label subspaces of dimension 3 incident at one owner differ. For four independent choice variables at one owner, the determinant of their four homogeneous vectors is not identically zero on their patch product:
- if there is a private variable, choose its 4-dimensional span last; the first three spans all have dimension >=3, so one can select independent vectors successively from them and then from the full last span;
- otherwise choose one shared plane span last and select first a vector from a differing 3-dimensional span outside it; select next two successively independent (dimensions >=3). The resulting 3-span is different from the last span, so one can choose a fourth outside it.
Multilinearity now implies nonvanishing on some choices from the actual patch sets because each set spans its subspace. A determinant is real-analytic in local arc/sphere coordinates, and a nonidentically-zero real-analytic function on a connected product chart has zero set with empty interior. Choose connected arc/sphere subpatches; perform the same argument for each owner on the full independent-coordinate product. Finitely many such zero sets, together with any private-label coincidences, can be avoided simultaneously. Distinct owner pair labels automatically lie on distinguishable sets by strict missing-owner signs; points on disjoint patches also cannot coincide unless the labels have identical incidences. The resulting four labels on every sphere are affinely independent.

This proves actual nondegenerate tetrahedra with the designated strict empty circumspheres. No other selected labels are in/on those closed balls. Strict empty-sphere inequalities are open conditions in the selected coordinates when each tetrahedron has nonzero volume, because its unique circumcenter and radius depend continuously on four independent sites. Angle inequalities are open too. Thus simultaneous sufficiently small rational perturbation retains every property and can enforce global general position: avoid the finitely many nontrivial coplanarity/cosphericity polynomials for all subsets in a small open coordinate neighborhood. There is no need to preserve the original sphere centers/radii after perturbation.

## Stereographic lifting

Inverse stereographic projection embeds the R^3 stock on the unit 3-sphere in R^4; every finite empty ball corresponds to a supporting hyperplane excluding all other lifted points strictly. Its four independent sphere contacts lift to an affinely independent tetrahedral facet: the supporting hyperplane cuts S^3 in a 2-sphere and this Möbius correspondence maps planes/circles to spheres/circles; a linear dependence of four lifted points within the support hyperplane would put them on a circle or line, whose inverse stereographic image on their finite circumsphere is a circle or line, hence would make the four coplanar. Equivalently substitute the standard rational inverse-stereographic formula and compare the four homogeneous matrix rows [1, x, y, z, ||X||^2]; on their sphere the last coordinate is affine in the first four, which have rank 4. No fifth point can lie on the selected support; with at least 5 general-position sites the polytope is full-dimensional. Add a far auxiliary site if necessary.

This closes the universal degree-at-most-two linear hypergraph Delaunay realization proposition (not just the prior ordinary polytope or proper straight-tetra representation). It gives no general characterization of the selected-facet hypergraphs of larger degree, and no bound for the original unrestricted C6 independence question.
