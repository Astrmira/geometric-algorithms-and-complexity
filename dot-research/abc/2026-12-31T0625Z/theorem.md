# Arbitrarily prescribed well-separated fixed aspect ratios: golden-lattice union density 3tn−O(√n)

Let φ=(1+√5)/2. Let S={ρ_1<...<ρ_t} be any finite nonempty **specified** palette of horizontal-to-vertical semiaxis ratios, with adjacent quotients

    ρ_{j+1}/ρ_j ≥ φ^6 ≈ 17.94427191.

For this fixed palette, not one chosen afresh as n grows, there exist arbitrarily large generic n-site planar stocks (indeed one for each sufficiently large n) whose t actual ordinary exact-pair Delaunay graphs, allowing arbitrary translate and scale at each specified aspect, have pairwise disjoint full interior neighbor directions. All edges shared by any two metrics lie within O_S(√n) boundary vertices, hence each pairwise overlap has O_S(√n) edges. The total union has

    |union of t edge sets| = 3tn−O_S(√n),

attaining the maximal leading edge density allowed by t planar graphs. All but O_S(√n) vertices have no incident edge belonging to multiple metrics. This is a many-shape extension of the C4 two-aspect lattice construction, and treats arbitrary prescribed lists with the displayed gap condition. It is not a universal assertion for smaller gaps, nor a large chromatic/small independence/epsilon-net lower bound from density alone.

## 1. Exact lattice scaling automorphism and aspect cells

Let

    M=[[0,1],[1,1]], S_0=diag(φ,−φ^(-1)),
    L=[[α, αφ],[β,−β φ^(-1)]]  (α,β>0).

The two rows of L are left eigenvectors of M scaled by α,β, so L M=S_0 L. Since M is integral unimodular (determinant −1), the actual physical lattice Λ=L Z² is sent to itself by S_0 and all its integer powers. The signs of S_0's second entry do not matter for a diagonal squared metric. At aspect ρ, use normalized metric Q_ρ=diag(1/ρ,ρ); indeed its horizontal semiaxis to vertical semiaxis ratio is ρ.

For the basis p=L e_1,q=L e_2, set z=α²/(β²ρ²). Up to common positive factor β²ρ, squared norms U,V and dot c are

    U=z+1, V=z φ²+φ^(-2), c=z φ−φ^(-1).

The strict acute-base condition 0<c<min(U,V) is *exactly*

    φ^(-2)<z<φ².

To check: c>0 iff z>φ^(-2); c<U iff z(φ−1)<1+φ^(-1), which is z<φ² since φ−1=φ^-1, 1+φ^-1=φ. And V−c=z(φ²−φ)+φ^-2+φ^-1=z+1>0. Therefore the three unoriented Delaunay directions D_0={e_1,e_2,e_1−e_2} are valid strictly whenever

    α/(β φ) < ρ < αφ/β.                              (1)

As proved in the companion lattice packet, the acute Gram inequalities imply actual strictly empty lattice circumcircles: for integer i,j the power difference to triangle 0,p,q is

    (U−c)i(i−1)+(V−c)j(j−1)+c(i+j)(i+j−1),

strictly positive at every other site. Complementary translated triangles tile the plane and the only exact pair directions are the three signed basis directions above.

The interval (1) has quotient φ². Under physical map S_0^k, one has

    (S_0^k)^T Q_ρ S_0^k = Q_{ρ/φ^{2k}},

because λ_+=φ, |λ_-|=1/φ. Thus the actual Delaunay direction set in lattice coordinates at aspect ρ is M^k D_0 whenever ρ lies in the k-th open aspect cell

    ( (α/β) φ^{2k−1}, (α/β) φ^{2k+1} ),  k∈Z.

These cells fill the positive line except their endpoints, which may be avoided.

## 2. Arbitrary prescribed separated list gives disjoint direction sets

Choose α/β>0 so no specified ρ_j is any cell endpoint. The forbidden values are countable (indeed only finitely many in each fixed compact positive interval). For the resulting cell indices k_j, increasing aspect order gives increasing cell indices. Because every cell has log width 2lnφ, the stipulated gap ln(ρ_{j+1}/ρ_j)≥6lnφ implies k_{j+1}−k_j≥3: points in cells whose indices differ by at most 2 are separated in log by strictly less than three widths. Strictness holds even if the ratio gap equals φ^6 because the cells are open.

Now M^q D_0 and D_0 are disjoint modulo signs for every integer q≥3. Indeed 
    M^3 e_1=(1,2),  M^3 e_2=(2,3),
    M^3(e_1−e_2)=(-1,-1).
Up to sign each is in the strictly positive coordinate quadrant; all subsequent powers remain there. No direction of D_0 has both coordinates of the same nonzero sign (its first two have a zero coordinate and its third has opposite signs). Apply M^{-k_i} to compare any pair of distinct prescribed cell direction sets; their index difference≥3. Therefore the actual lattice Delaunay direction sets for the entire prescribed list are pairwise disjoint.

This construction requires only that each specified ratio land strictly in its own cell, three cells or more from the others. If the desired physical stock should have rational coordinates, approximate the fixed real matrix L by a rational matrix sufficiently closely. For each literal ratio ρ_j the metric is unchanged; the acute inequalities of the corresponding fixed integral basis M^{k_j}(e_1,e_2) are strict and finite in number, so remain strict. The perturbed physical lattice need not exactly preserve S_0 symmetry: the symmetry was only used to find the stable open conditions. The disjoint true lattice directions remain exactly the same.

## 3. Physical finite stocks, near-maximal union, and genericity

In the common integer lattice chart, take an L_side×L_side square index patch; for any n choose the maximal full square and append a bounded number of rows and a partial row. Let R be the maximum absolute coordinate of any of the finitely many signed directions in all t bases. With S fixed, R is finite independent of n (and can be reduced by a common unimodular reference-basis change). All sites at least R index steps inside the full square have complete six-triangle Delaunay fans under every metric. The strict local triangle circumcircles exclude all points of the infinite lattice, so in particular every other retained site. 

Perturb the finite stock slightly to general position simultaneously under all t metrics while preserving these strict triangles. This can be done rationally with O_S(log n)-bit coordinates: local triangle strictness has a uniform positive perturbation margin independent of patch size, because there are finitely many translated local triangle types; relative far lattice points are uniformly too far and only finitely many near positions need strict comparisons. Choose perturbations in a fixed small rational box using a grid with polynomial (in n,t) many values per coordinate, avoiding all nonzero orientation and metric cocircularity polynomials. The standard elementary root-count bound for fixed total degree ensures such a grid location exists. The real metric coefficients need not be rational for this existence argument. For rational lists the replay instead gives an explicit polynomial-denominator integer perturbation preserving all originally nonzero determinant signs, with generic leading coefficients as in the previous lattice packet.

All full interior fans persist and occupy the complete neighborhood around their site. Any additional Delaunay pair incident to an interior site would have to cross a fan boundary edge or pass through another site; impossible for a planar strict Delaunay pair graph and strict two-site ellipse trace. Thus an interior site's actual six neighbor directions under each metric remain precisely its specified disjoint direction set (as index labels after perturbation). Any repeated edge between metrics has both endpoints among the O_S(√n) boundary sites. Each pairwise shared graph is planar, so O_S(√n) edges.

Because the perturbation is generic for every metric, all t actual graphs are triangulations with the same physical convex hull. For t≥2 every hull edge is repeated, forcing hull size O_S(√n); for t=1 the bound follows directly since all interior complete stars enclose their sites and cannot be hull vertices. Therefore each graph has 3n−3−h=3n−O_S(√n) actual edges. The sum of edge counts minus the union is at most the sum of pairwise overlap counts, O_S(√n) for finite fixed t. This proves the total union has 3tn−O_S(√n) edges.

## 4. Arithmetic exact control

The replay uses rational physical basis near L with α=β=1, replacing φ by 1618034/1000000 and −φ^-1 by −618034/1000000, then a common integer scaling. For each prescribed rational aspect ratio it finds its exact **strict acute** transformed integer basis M^k using only integer gram inequalities, checks the empty-triangle factorization on independent integer combinations, and verifies pairwise disjointness of signed lattice directions. A common integer reference-basis shift reduces finite patch margins. To render actual generic finite point stocks, an explicit tiny polynomial-denominator point perturb preserves every nonzero original incircle sign and resolves all collinear and cocircular degeneracies. The physical pair checker uses the exact bisector interval (no floating point), enumerating all expected interior neighbor candidates plus all boundary pairs and checking independently that the complete triangulation edge cardinality is reached. It also tests exact local stars for larger or highly uneven prescribed aspect lists using a finite stock containing all their local fans. The lower-level geometry is the same true translated and independently scaled ellipse pair-trace model throughout.

The golden automorphism / quadratic-irrational lattice itself is classical. The result here is the explicit interval control for arbitrary specified separated aspect lists and the application to near-maximal total actual C4 Delaunay union density. No priority claim is made for golden ratio number theory.
