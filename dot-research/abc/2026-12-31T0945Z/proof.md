# Sharp leading coefficient 1/2 for exact-three ball traces on two affine planes

This is a new unconditional C5 restricted-class theorem. If P consists of n=m+l distinct points partitioned into subsets of sizes m and l lying on two arbitrarily placed affine planes in R³ (planes may coincide or intersect), then for n≥5,

  b3(P) ≤ 2ml + 38n ≤ n²/2 + 38n.

Here b3 is the number of subsets of exactly three labels realized by closed balls with all excluded labels outside, equivalently strict traces. The lower bound b3=2ml−4 for m,l≥2 is attained on two perpendicular skew lines lying in parallel planes. Thus the maximal leading coefficient of this genuinely broad two-plane class is exactly 1/2. It is not a claim about the unrestricted C5 leading coefficient, H(16,3), or arbitrary three-plane stocks. No external packing hypothesis is used.

## 1. Simultaneous sparse Delaunay perturbations through one deletion

**Lemma.** For a g-point planar stock X in R³ and any ε>0, there is an ε-close rational general-position stock X' with at most 4g strict ball pairs. Moreover the union of strict ball-pair sets over X' itself and every X' with one label deleted contains at most 8g distinct pairs of original labels.

For g≤4, the complete graph already satisfies both bounds. For g≥5, first approximate X by distinct points on a large sphere, with no four coplanar, arbitrarily close to the original positions, as in the planar-cluster star lemma of the previous package. E.g. large-sphere stereographic near-cap projection realizes this; arbitrarily small independent changes on the sphere avoid the finitely many forbidden plane sections. All sphere points are hull vertices, as are all points of each subset. All one-deletion subsets are in affine general position.

Choose two distinct apex labels a_1 and a_2. Move a_1 slightly inward along its original sphere radius. Do this sufficiently slightly to preserve all affine determinant signs. For X itself and every one-deletion substock retaining a_1, the other vertices remain on the original sphere, and the actual Delaunay triangulation is exactly the star of a_1 over hull triangular facets not containing it. Indeed let q be the power of the original sphere, and l_F an affine supporting form for a facet F not containing the moved apex, nonnegative on this substock and strictly positive off F. With apex a'_1, q(a'_1)<0 and

  q_F(x)=q(x)-q(a'_1) l_F(x)/l_F(a'_1)

has unit quadratic coefficient, zero exactly at F and apex, and strictly positive on all other vertices. The four zero points are affinely independent, so q_F is a genuine positive-radius sphere power. The tetrahedra a'_1∗F triangulate the hull, by coning from a hull vertex; their strict empty circumspheres prove they make the entire lower Delaunay subdivision. This argument applies simultaneously to the finitely many mentioned substocks.

Next move a_2 inward along its original sphere radius, even more slightly, so that all the above strict empty-sphere inequalities and affine determinants persist. In the substock with a_1 deleted, every other point except a_2 remains on the original sphere, and exactly the same star argument proves the Delaunay triangulation with apex a_2. Finally a still smaller arbitrary rational perturbation of all points preserves all these finitely many strict circumsphere/affine inequalities, and can be chosen in full affine and spherical GP. The star triangulations and convex-position hulls therefore hold in every substock. No assertion is made for two or more simultaneous deletions.

In any stock with such a star triangulation, its Delaunay pair graph is contained in the union of its hull edges and edges incident to its apex: every edge of a star tetrahedron is of one of these types. Strict ball pair equals strict empty-contact pair, hence a Delaunay edge in GP. For clarity, if a ball contains exactly p,q, take its center c and shrink radius to max{||p-c||,||q-c||}. Move c along the segment toward the farther of p,q, retaining radius equal to the distance to that farther point, until the first equality of the two distances. The nested balls remain inside the original ball, have two contact points and no other point even on the boundary; the equality occurs before reaching the farther point. Conversely slightly expand a strict empty-contact sphere to obtain the strict pair. Thus there are at most (3g−6)+(g−1)<4g full-stock pairs.

Across all single deletions, every surviving original hull edge remains a hull edge, since its exposing strict functional continues to expose it. In the original simplicial 3D hull on g convex-position vertices there are 3g−6 edges. After deleting vertex v (g≥5), the hull has g−1 extreme vertices in affine GP and hence 3(g−1)−6 edges, by the planar graph Euler relation. Exactly deg(v) original edges are removed, so exactly deg(v)−3 new hull edges occur in the deleted hull. Summing over all v gives at most 3g−12 new pairs in the union, using Σdeg(v)=6g−12; duplicate new edges only reduce the union. Including the original hull, at most 6g−18 distinct hull pairs occur in all the substocks. Add at most 2(g−1) pairs incident to a_1 or a_2. Every Delaunay pair of every substock lies in this union, giving the stated bound 8g. This count uses only Euler and strict persistence of exposed hull edges; no unproven neighbor-cycle assertion is needed.

## 2. Apply the two-apex approximation to the actual C5 count

Start from arbitrary original planar groups P_1,P_2. All strict original exact-three traces have positive margins and so survive sufficiently small perturbations of the whole stock (only finitely many witnesses). Independently use the lemma to approximate each group, with ε as small as desired. A further more tiny generic rational perturbation of the entire stock preserves the two groups' full-and-deletion star triangulations, and all original triple traces; it attains full affine+sphere GP for the total stock. Denote the resulting full stock by P'. It is no longer required to lie on two planes. The proof uses its group partition, the star conditions, and its trace superset. The perturbation argument applies even when two original planes coincide, since the original labels are distinct and ε can be arbitrarily small.

Let G_i be the union of all strict ball-pairs of the isolated perturbed group i itself and all its one-label deletions, on original labels. Then |G_1|+|G_2|≤8n. Any same-group pair outside G_i is absent from the full-stock pair traces and from ALL full-stock exact-three traces:
- a full-stock strict pair would restrict to a strict pair on that isolated group;
- a full-stock triple with third point outside the group would also restrict to the pair;
- a full-stock triple with third point inside the group gives the strict pair in the isolated group with the third label deleted.

For GP P', let m_r count missing pairs with r unlockers (third labels making a true exact-three trace), h be hull vertex count, and s=m_3 be the number of strong missing pairs. The previously established C5 identity is

  b3(P')=(n−2)^2+n−h+s−m1−2m0.

The preceding pair union argument gives

  m0 ≥ binom(m,2)+binom(l,2)−8n.                                 (1)

To bound s, use the unconditional arbitrary high/low edge coloring inequality of the preceding direct-core-triangle-packing result:

  s ≤ A + 6|H|,

where H is the set of marked actual edges of the original north-augmented inscribed convex 4-polytope and A is the number of all-low triangular faces among the union of the two actual finite Delaunay blocker tetrahedra per strong pair. This inequality was proved by the parity charge of irregular tets and the joint planar link drawing of wedges and regular owner pairs, without any external asymptotic hypothesis. Mark high exactly the actual finite edges whose endpoints lie in the same group. Every high edge is a strict finite pair, hence it remains a strict pair in its group. The full-stock group bounds give |H|≤4n (North is not marked and does not matter). Every core triangle is finite and has three vertices in two groups, so at least one edge is high. Thus A=0 and

  s ≤ 24n.                                                       (2)

Substitute (1), (2) in the identity, using m1≥0 and h≥4 for the perturbed full-dimensional stock:

  b3(P) ≤ b3(P')
         ≤ (n−2)^2+n−h+24n−2[binom(m,2)+binom(l,2)−8n]
         = 2ml+38n+4−h
         ≤ 2ml+38n.

No claim is made regarding the optimal linear term. In particular no external (P) result about edge-disjoint triangles in general convex 4-polytopes is assumed. The result is a theorem about actual finite 3D ball traces of original two-plane stocks, not merely a bound on the geometry of an abstract order type.

## 3. Sharp lower family and exact count

Take two disjoint perpendicular skew lines in parallel planes:

  A_i=(i,0,0), 1≤i≤m;
  B_j=(0,j,1), 1≤j≤l.

Any ball intersects each line in an interval (possibly empty). Conversely, any pair of desired consecutive index intervals of combined size three admits a ball. Choose x and y the respective interval midpoints, and desired squared half-lengths t_A,t_B that strictly include the intended intervals and exclude all other points. If a chosen interval is empty set its squared half-length to −1. One may use center 0 in that line coordinate when empty. With center c=(x,y,z), the two threshold squared half-lengths are

  R²-y²-z²=t_A,
  R²-x²-(z-1)²=t_B.

Solving gives z=(x²-y²+1−t_A+t_B)/2 and R²=t_A+y²+z². Since at least one interval is nonempty (total 3) and its threshold was chosen positive, R² is positive by the corresponding equality. This realizes each pair of strict intervals independently. Exact three-traces therefore total

  (m−1)_+ l + m(l−1)_+ + (m−2)_+ + (l−2)_+,

where x_+=max(x,0). For m,l≥2 this equals 2ml−4. Balanced m,l give n²/2−O(1); the upper above gives n²/2+O(n). Hence the leading coefficient is sharp.

## Scope and wider methodological consequence

The two-apex perturbation is useful whenever an argument needs simultaneously sparse Delaunay pair catalogs of a planar cluster through one deletion. The initial single-apex lemma alone would not suffice: deleting that apex could permit densely many additional pairs. The new proof explicitly guards that case with the second, much smaller radial move. The two-group argument also relies crucially on the pigeonhole fact that every finite core triangle contains two labels in one group. For three or more groups this can fail, so no general three-plane leading coefficient follows. The unrestricted coefficient1 transfer remains conditional on the unverified external (P) packing assertion and is separate. H(16,3) remains open.

## Exact physical independent replay

Six literal perturbed rational stocks on two originally planar groups (parallel, orthogonal intersecting, oblique, highly unbalanced, and two skew-line lower controls), with sizes n=10,13,16,13,13,11, are generated by rational stereographic caps of radius 10^8, two ordered radial moves, and tiny independent integer rounding on a common 10^180 grid. All displacements are less than 10^-4 per coordinate and actual full-stock affine and spherical general position are certified. The replay checks every subgroup and every deletion separately against its literal strict lower empty-sphere facets and its actual hull facets. It verifies all apex stars, Euler new-edge identities, the full and union pair bounds. A separate complete physical contact-sphere catalog on the full stocks recovers every strict pair and triple trace, all missing pair unlockers/strong cores, the no-all-low assertion for each strong-core triangle, and the exact b3 identity. Strict pairs agree with independently reconstructed actual Delaunay edges. For the two line controls all original true triples are exhibited with explicit rational ball centers and checked both on the original coordinates and on the perturbed stock, retaining every witness. Their counts are 46 and 80, exactly 2ml−4.

Aggregate counts: {"stocks":6,"n":76,"close":228,"affines":4505,"spheres":8943,"hullTests":24520,"spherePowerChecks":17039,"tracePowerChecks":44715,"fullPairs":295,"b3":536,"strong":6,"high":140,"coreTriangles":42,"missingIntra":3,"lineTargets":126,"linePhysicalChecks":3000,"substocks":88,"starTets":324}. The 3 same-group missing pairs outside all subgroup pair catalogs are verified to have zero unlockers, so that part is nonvacuous; six actual strong cores and 42 core triangles check the two-group marking, while the cases with no strong pairs are not mistaken for that test. Finite replay is not a substitute for the arbitrary-size proof. All literal integer coordinates, exact code, and result inventory accompany the theorem.
