# C6 — common-radius realization of every linear degree-two tetrahedral hypergraph

## Theorem and distinction

Every finite linear 4-uniform hypergraph H in which each site belongs to at most two edges has a real strict-Delaunay realization in R^3 with a **single common circumradius** R>0 for all selected tetrahedra; one may prescribe R by uniform scaling. All intended tetrahedra are nondegenerate, all unlisted sites lie strictly outside their closed circum-balls, all sites are distinct, and one may require global general position (no four sites coplanar, no five sites cospherical). Their inverse-stereographic images are thus selected genuine simplex facets of an inscribed 4-polytope.

This is separate from the arbitrary-acute theorem in ../T12575-c6-universal-degree2-strict-Delaunay/proof.md. We do not claim that the common-radius and arbitrary-acute requirements hold simultaneously. We claim real coordinates, not rational equal-radius coordinates; rational perturbing chosen sites directly can destroy common radius. Our general-position argument instead uses the open exposure condition in the center parameters and then chooses contact points on the exact common-radius spheres.

As in that theorem the owner graph is simple with Delta<=4. Matsumoto's original vertex linear arboricity theorem (J. Graph Theory 14(1), 1990, 117–126, DOI https://doi.org/10.1002/jgt.3190140113) gives two induced path forests in every connected component except K5. We give a congruent-ball geometry for both cases. Components can be scaled to the same radius independently and then widely separated by translations. No auxiliary sites are necessary for selected tetrahedra (add a distant one only if needed to lift to a full-dimensional convex 4-polytope).

## Congruent-ball two-path-forest geometry

Order the red and blue vertices i=1,...,r and j=1,...,b so every specified within-color edge is consecutive. The construction gives strictly exposed intersection arcs for all cross-color pairs and every consecutive pair of either color, and a private exposed patch for every owner. Actual graph nonedges are ignored; we choose no label on their arcs. Empty colors allowed.

Take s>0 small, u=s²,
    w=2u/(1+u²),   L=(1-u²)/(1+u²),   kappa=2L,
    X0=(99/100) sqrt(2 kappa (1-L)),
    a_i=X0+i s^8.
Let theta_j=2 arctan(j u), v_j=(0,sin(theta_j),cos(theta_j)), w_j=(0,cos(theta_j),-sin(theta_j)). All red sphere centers are a_i e_x, all blue centers kappa v_j, **all radii exactly 1**. Since s→0 with finite r,b, all a_i=O(s²) and consecutive blue angle differences divided by s² tend to 2. Red power is
    ||X||²-2a_i x+a_i²-1,
so its minimum at fixed x is the nearest a_i. Blue power is
    ||X||²+kappa²-2 kappa v_j·X-1,
so its minimum at fixed nonzero yz azimuth is the closest blue direction among the small positive theta_j's.

### Red-red and red privacy

At the midpoint x=(a_i+a_(i+1))/2 choose y=0 and z<0 on red sphere i. The two neighboring red powers agree and are strictly smaller than all other red powers. Every blue center tends to 2e_z, whereas X→−e_z, so all blues strictly exclude X. Center distance i/i+1 is s^8∈(0,2), a genuine exposed intersection circle. For privacy use x=a_i,y=0,z=−1, similarly strictly exposed.

### Blue-blue and blue privacy

For consecutive j,j+1 put U=(v_j+v_(j+1))/||v_j+v_(j+1)||, h=(theta_(j+1)-theta_j)/2. Their equal-distance upper point is
    X=q U, q=kappa cos(h)+sqrt(1-kappa² sin²(h)).
For small s the radicand is positive, q→3, and its distance to both intended centers equals 1. All other blue centers have strictly smaller dot product with U, hence strictly greater power. All red centers tend to 0, so are strictly excluded. Two blue center distances are nonzero and <2, giving a genuine exposed circle. Use X=(kappa+1)v_j for blue privacy, with strict exclusion by the same estimates.

### Every red-blue pair

At x=a_i choose yz vector Y=D_i v_j+T_i w_j where
    D_i=kappa/2+a_i²/(2 kappa)
       =L+(99/100)²(1-L)+o(s⁴),
    T_i=sqrt(1-D_i²)>0.
Indeed, X0=O(s²), the perturbation i s^8 gives a_i²−X0²=O(s^10), and (1-L)/s⁴→2. Thus D_i<1 and
    T_i/s² -> 2 sqrt(1-(99/100)²) <1.
Set X=a_i e_x+Y. Its red power is zero since ||Y||²=1. Its blue power is zero since a_i²+kappa²−2 kappa D_i=0. All other red powers strictly positive by the unique nearest a_i. Its yz angular offset from v_j, arccos(D_i)=arctan(T_i/D_i), is asymptotically < s², while the neighboring angular half-gaps divided by s² tend to 1; hence all other blue powers strictly positive. Red and blue centers are not collinear with X (T_i≠0), so this is on a genuine circle and a relatively open strict exposed arc.

This proves the geometry in all two-path-forest cases: even with the single common radius, all finitely many chosen exposed arcs/patches hold simultaneously for small enough s. Unlike the prior acute construction, the cross-color normals here approach opposite directions, which is why that stronger joint requirement is not asserted.

## Congruent-ball K5

Let three equatorial owner centers E_i lie on the unit circle in the xy-plane at angles 0,120,240 degrees, and let the two polar owners have centers P_±=±(9/10)e_z. Use common radius squared R²=13/16, which may be scaled to 1. All pairs of distinct centers are at nonzero distance <2R.

Both poles: their common circle is z=0, radial norm 1/20 since R²−(9/10)²=1/400. Every equatorial center is at distance >=19/20>R from every point of this circle. Thus any small arc is strictly exposed.

Two equatorial owners E_i,E_j: their chord midpoint M=(E_i+E_j)/2 has norm 1/2, and their common circle radius is sqrt(13/16−3/4)=1/4. Choose X=(3/2)M, reaching norm 3/4 on the outward radial ray. It is at distance R to E_i,E_j, and farther from the third equatorial center (which is -2M). Its distance squared to each pole is (3/4)²+(9/10)²>R².

Equator-pole pair, say E_i and P_+: let M=(E_i+P_+)/2 and V=((9/10)E_i+e_z)/sqrt(1+(9/10)²) a unit direction perpendicular to their chord. Their circle radius is
    sqrt(13/16-(1+(9/10)²)/4)=3/5.
Choose X=M+(3/5)V=alpha E_i+z e_z, alpha>0,z>0. It is on the two intended spheres. For a different equatorial center E_j, its power minus E_i's power is 2 alpha(1−E_i·E_j)=3 alpha>0. For P_−, its power minus P_+'s power is 4(9/10)z>0. The lower pole case is reflected.

Each equatorial owner has private outer radial patch at (1+R)E_i, and each pole has private outward axial patch at ±(9/10+R)e_z, where its power is zero and strictly minimized. All ten pairs have strict exposed arcs, proving K5. These conditions are open in the center parameters at fixed radius.

## Exact common-radius stock and generic choices

For every desired pair there is a genuine transverse sphere-intersection circle with a point outside every other sphere strictly; for each owner a private sphere patch. All these properties persist under sufficiently small independent perturbations of all centers at **fixed** radius R: circle center midpoint, plane and radius are continuous when the two distinct centers are at distance <2R; choose a nearby point on the new circle to preserve strict signs. Private patches persist likewise. There are finite constraints. After separating components, use a generic center perturbation (real or rational centers when R fixed) in this open set. Require:

1. no two centers coincide and no two distinct unoriented center-pair chord vectors are parallel;
2. for each subset of at most five owners, the homogeneous sphere equation vectors
   q_i=(||C_i||²−R²,−2 C_i,x,−2 C_i,y,−2 C_i,z,1) ∈R^5
   are linearly independent.

These are open dense conditions on the centers. The first uses nontrivial cross product polynomial conditions. The second follows because any five points on the paraboloid can have linearly independent homogeneous lifts [1,C,||C||²] (example C=0,e1,e2,e3,2e1), and the q_i are a common invertible linear transformation of those lifts. Conditions for smaller subsets follow by embedding the same example. All finitely many nonzero polynomial zeros can be avoided in the open exposure neighborhood.

Choose each shared label independently in the corresponding strict exposed intersection arc, each private label in an open exposed sphere patch. Each owner's four contacts have nonzero volume for generic choices, and the entire stock is in affine/sphere general position, as follows. We spell out both checks, since simply perturbing chosen sites would not preserve equal radii.

### Linear representative fact

For subspaces V_1,...,V_k of a finite-dimensional vector space, one can choose independent vectors v_i∈V_i iff dim(sum_{i∈I} V_i)≥|I| for every subset I. Standard linear Hall/Rado theorem; elementary induction proof: if a nonempty proper I has equality, apply induction to I and to the quotient by sum_{i∈I}V_i for the remaining labels, whose inequalities follow from those for I combined with any remaining subset. If no proper nonempty I tight, choose any nonzero v_1 and quotient by its span; every subset of remaining labels loses at most one dimension and its original inequality was strict, so induction applies. Single-label case immediate. Necessity obvious. If each V_i is spanned by its actual choice set, multilinearity of determinants (or exterior product) implies nonzero wedge for some independent choices from those sets too.

### No four coplanar

The homogeneous 3D vectors (1,X) on an open spherical patch span R^4. Those on an open circle arc span the 3-dimensional subspace associated with its radical plane. Generic chord directions make radical planes for distinct selected pairs different; different private labels can share the full span without issue. Thus any subset of up to three choice variables spans dimension >=3, and any four have dimension >=4 because either one is private or at least two distinct pair planes occur. A given pair has at most one label. The representative fact gives independent homogeneous vectors for every four chosen-label subset on some patch choices, so no tetra-volume polynomial vanishes identically on the product.

### No five cospherical (no hyperplane dependence of the lifted points)

Let Z(X)=(1,X,||X||²)∈R^5. On an open private sphere patch the lifted homogeneous vectors span the 4-dimensional subspace q_i^perp: the sphere equation makes last coordinate affine in the preceding four, whose span has dimension4. On a shared circle arc their span is dimension3, exactly span(q_i,q_j)^perp: two sphere equations imply a radical plane, the last coordinate is affine in (1,X), and the circle arc affinely spans that plane. Distinct selected pair spans differ by independence of any three or four q_i. Thus every subset of 1–3 label spaces has sum dimension at least its count, and every 4-label subset has dimension≥4 (a private or two distinct arcs).

For any subset of 5 labels, their span sum is full dimension5:
- If some label is private to owner i, the common annihilator is contained in span(q_i). It can be nonzero only if q_i belongs to every other label's annihilator. By generic independent up-to-three q's, this means each label is incident to i. But owner i has exactly four labels, impossible.
- If all are shared, their owner-pairs are five distinct simple graph edges. If no two were disjoint, a pairwise-intersecting set of at least four simple graph edges must be a star: take two edges xy,xz; a third avoiding x must be yz and then no fourth distinct edge can intersect all three. A star of size5 is forbidden by owner degree at most4. Therefore two pairs have disjoint endpoints, and their two-dimensional sphere-equation spans intersect trivially by independence of their four q's; the common annihilator is zero.

The representative fact now gives five independent lifted homogeneous vectors for every 5-label subset on some contact choices. The respective determinants therefore are nonidentically zero on the independent analytic contact charts. All contact charts can be chosen connected; a linear functional nonzero on their span argument remains so for any nonempty open arc/patch chart. Real-analytic nonidentically-zero determinant zero sets have empty interior. Avoid all finitely many such zero sets, all volume determinant zero sets, and coincidences (private patches have independent variables; other coincidences are already excluded by differing owner incidence signs). This gives a single simultaneous actual stock in general position, without moving any chosen site off the exact spheres.

Consequently each intended owner sphere is the unique circum-sphere of its four independent contacts, all have radius exactly R, and every other site is outside strictly. Unselected cosphericity is excluded as proved, not only the selected sphere signs. The inverse-stereographic realization is then simplicial and full-dimensional for at least five appropriately generic sites; an auxiliary distant point may be added generically if needed. None of these results characterize arbitrary larger-degree linear hypergraphs or exact complete triangulations.
