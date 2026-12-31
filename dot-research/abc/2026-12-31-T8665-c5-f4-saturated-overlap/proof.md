# The normalized F4 root stock: a genuine 48-point saturated repair-overlap graph

This packet gives a new analytic real spherical/ball-lift construction, not an abstract overlap model. In dimension d=4 of the sphere/norm lift, n=48, all 288 actual tetrahedral facets are shared by exactly two maximal-repair stars, and all 192 maximal stars (minimal missing triples, each with two repairs) form one cubic bipartite connected component. The equal-type minimal n=10 signed-regular-simplex stock is therefore not the only kind of physical saturated architecture. This is not an H(16,3) witness or closure. The underlying 24-cell and F4 root system are classical; no priority claim for those objects is made.

## 1. Two mutually dual 24-cells

Set h=1/sqrt(2). In R^4 on the unit sphere put
A = {(s e_i+t e_j)/sqrt(2): i<j, s,t in {-1,1}},
B = {±e_i} union {(s_1,s_2,s_3,s_4)/2: s_i in {-1,1}}.
Both colors have 24 points. These are normalized long and short F4 roots, two dual regular 24-cells. For different same-color labels the maximum inner product is 1/2. Every cross inner product is at most h. A same-color pair is an edge of its 24-cell exactly when its inner product is 1/2. In each color every vertex has 8 such neighbors, hence 96 edges per color.

Signed permutations act transitively on A edges; the orthogonal block Hadamard matrix with blocks (1,1;1,-1)/sqrt(2) on coordinate pairs 1,2 and 3,4 exchanges A with B. Thus it suffices to check A edge
a_1=(1,1,0,0)/sqrt(2), a_2=(1,0,1,0)/sqrt(2).
The B labels incident to both are exactly
b_1=(1,0,0,0), b_2=(1,1,1,1)/2, b_3=(1,1,1,-1)/2.
The three B points have mutual inner products 1/2. By symmetry each same-color edge has exactly three common opposite-color labels with cross inner product h, themselves a triangle of opposite-color edges.

## 2. All actual tetrahedral facets, and no others

For each A edge a,a' and any pair b,b' among its three indicated B points, choose support normal z=a+a'+b+b'. The four listed points all have score 3/2+2h. For any other A vertex, the score from a+a' is at most 1 (since each distinct same-color inner product is at most 1/2), while the score from b+b' is at most 2h. The same argument for any other B vertex gives strict support gap at least 1/2. The four listed points are affinely independent: a-a' and b-b' are nonzero orthogonal edge directions, and the difference of the two edge midpoints is orthogonal to both, with squared norm 3/2-2h>0. Thus each listed tetrahedron is an actual strict facet.

There are exactly 96*3=288 listed tetrahedra. Any ridge with two A and one B has two of the listed facets, since every A edge has three indicated B labels. Any ridge with two B and one A has two by the color-swapping symmetry. These are all ridge types. Each such ridge is already incident to its two actual facets; the dual adjacency graph of the actual convex polytope facets is connected. Therefore there cannot be any unlisted facets. In particular the entire polytope is simplicial, and all monochrome actual edges are precisely the indicated 96 per color.

## 3. Strict exterior barycentric conditions: actual repair stars, not just small links

For the representative edge R={a_1,a_2}, take S={b_1,b_2,b_3} and W=R union S. In affine coordinates on W, writing u=λ_a1+λ_a2, v=λ_b2+λ_b3, the coordinate equations imply
x_1+(x_2+x_3)/2=1+(3/(2 sqrt(2))-1)u,
λ_a1-λ_a2=sqrt(2)(x_2-x_3),
λ_b2-λ_b3=2x_4.
The coefficient 3/(2 sqrt(2))-1 is strictly positive, so these equations and the total affine sum uniquely determine all five coefficients (W is a full affine basis). For any x outside W, the left side of the first equation is at most 1/sqrt(2): on A, selecting two nonzero signs gives this maximum outside a_1,a_2; on B, only b_1,b_2,b_3 reach 1, and all others give at most 1/2. Hence u ≤ -2(sqrt(2)+1). Also |λ_a1-λ_a2|≤2. Both R coefficients are strictly negative. The three S coefficients are strictly positive because omission of each s in turn gives one of the strict supporting facets proved above, and all other stock labels have the same strict sidedness as the omitted s.

Every outside x supplies a strict Radon circuit S versus R+x. S is a minimal noncap: it is not a cap because of this Radon dependence, but its pairs are actual edges and singletons actual vertices. Any convex combination of points outside S lying in conv(S) must assign positive weights to BOTH R labels: otherwise the relevant R affine coordinate is a strictly negative combination of outside-W points, and cannot be zero. (A combination solely of R cannot intersect conv S because W is affine independent.) Thus R is precisely the indispensable repair core, of size 2=d-|S|+1, and this is a maximal star. All the same-color edges yield such stars by symmetry.

Each listed facet belongs to exactly two proved stars, at its two monochrome edges. The established general maximal-star lemma says no facet can belong to more than two. Consequently no additional maximal stars can occur. All 192 stars have degree 3 in their overlap graph, and all facets are double-occupied. The general saturated-component cocycle/propagation theorem then ensures the whole overlap graph is one component (a saturated component exhausts all true facets). This graph is cubic and bipartite, girth at least six. It is exactly the middle-rank incidence graph between edges and triangular ridges of the 24-cell: the A core is an edge, and the B core represents the two adjacent facets at an incident triangular ridge. The base 24-cell is a classical 2-simple 2-simplicial 4-polytope, with f=(24,96,96,24); see e.g. Ziegler, Convex Polytopes: Extremal Constructions and f-Vector Shapes, https://arxiv.org/abs/math/0411400. Our claim concerns the actual normalized union and its strict repair-star realization.

## 4. Rational physical GP controls, full affine/lift catalogues

The finite strict facet and strict barycentric inequalities above persist under sufficiently small perturbations on S^3. Rational stereographic charts are dense; use the rational orthogonal Householder matrix H=I-ww^T/15, w=(1,2,3,4), followed by inverse stereographic coordinate y=(Hx)_{1:3}/(1-(Hx)_4). The pole is not a stock label. The recorded physical integer coordinates in physical.json were obtained from the scaled stereographic coordinates (scale 100000) with small integer offsets of magnitude at most 4. This is merely a discovery recipe; verification treats the actual integers as the input. Their physical norm lifts are (x,y,z,x^2+y^2+z^2) and correspond via a positive projective scaling to spherical points. The full exact checks below independently certify general position and every claimed physical star.

Independent verifier reconstructs all 288 facet labels and 192 star labels using only integer inner-product tests on the original long/short root labels (no floating-point), tests all 194,580 affine four-point determinants and all 1,712,304 five-point norm-lift determinants (none zero), checks 12,672 strict facet/outside signs and 41,280 strict barycentric signs, all 576 ridges have exactly two incidences, and all 288 facets have exactly two star incidences. The determinant evaluator uses explicit 2x2 minors/Laplace; discovery used independent direct 3x3 minors. The independently reconstructed output exactly matches replay.json (187 bytes, SHA256 824f2a9ed82e6baacafd67faedc375611662d129857bf44f9ddc33ee46bd026d).

The result concerns generalized caps on the physical ball lift, hence absence of a generalized cap also excludes ordinary balls. No free H16 claim, no numerical-only realizability, no inference about arbitrary near-saturation.
