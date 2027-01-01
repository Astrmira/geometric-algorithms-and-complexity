# Minimal rank 5 torsion in a critical hemispherical nerve and nerve-map cofiber

Status: full proof and exact integer/modular native certificate complete; independently audited before archival. The claimed minimality is specifically for positively spanning hemispherical nonspanning nerves and the earlier sharp center-dependent ordinary restricted-nerve map COFIBER. It is not a claim about absolute homology of arbitrary restrictions, arbitrary unrestricted ball nerves, or the three-dimensional H(16,3) problem.

## Main theorem

There are thirty actual rational-centered ordinary balls in R^5, with rational squared radii exactly at the sharp center-dependent positive-reach threshold on the unit round sphere A=S^4, whose restricted nerve D is homotopy equivalent to Σ^5 RP^2. Thus H~_6(D;Z)=Z/2 and all other reduced homology vanishes. This torsion also occurs in the homotopy cofiber of the blowup-to-restricted-nerve projection (its type is S^5∨D).

The same nerve is realized by actual ordinary STRICT ball traces on an explicit finite stock of 655 rational integer points in R^5, with all centers and squared radii rational and strict power margin at least 1. This latter construction uses separate finite large balls, not a claim of continuous sharp threshold for those large balls.

By the independently proved rank<=4 torsion exclusion in
 T15615 (positive-flat lattice topology),
rank 5 is therefore the exact least possible rank for torsion in a positively spanning hemispherical nonspanning complex. The center-resolved cofiber theorem then makes ambient dimension 5 the exact least possible dimension for torsion in the restricted-nerve map cofiber under the sharp center-dependent closed reach condition. This is stronger than the previous R6 upper witness. No conclusion about absolute torsion of an arbitrary nerve or A in lower dimension follows from the cofiber lower bound.

## Step 1. A 5D subspace arrangement encoding RP^2 exactly

Use triangles
 T=(123,126,135,145,146,234,245,256,346,356)
of the six-vertex RP^2 triangulation. Its connected closed surface and H_1=Z/2 were verified in the earlier explicit R11 and R6 packets. Every two of these ten triangles overlap (the complementary triangle of each is absent).

Let g_1,...,g_5 be the standard basis of R^5 and let g_6=(1,1,1,1,1). Any five of these are independent: if the all-ones vector replaces an omitted standard basis vector, its coefficient along that coordinate is 1. For each triangle F define
 H_F=span{g_i:i∈F},  L_F=H_F^perp.
Their dimensions are 3 and 2 respectively. If two distinct triangles overlap, the union has at most five indices and independence gives H_F∩H_G=span of their common vertices. This span has dimension at most two; intersecting it with any further triangle span again involves at most five distinct vectors, so the intersection is precisely the span of the shared vertex set. Therefore for EVERY nonempty subfamily J of triangles,
  ⋂_{F∈J} H_F = span{g_i:i∈⋂_{F∈J} F},
and equivalently
  dim Σ_{F∈J} L_F = 5−|⋂_{F∈J}F|.                (1)
The singleton case gives dimension two directly. In particular the full sum is R^5.

Let the lattice of subspace sums of the L_F include 0 and R^5. Its proper nonzero part has order complex homotopy equivalent to the crosscut complex (subsets of the ten generators whose sum is proper): cover the order complex by the chains of sums containing a specified L_F. Each chain has a least nonzero sum and hence lies in one such subcomplex, and an intersection over a subfamily J has a least member Σ L_F if proper, otherwise empty. Every nonempty intersection is a cone. The finite simplicial nerve theorem applies. By (1) this crosscut complex is exactly the nerve of the ten facet subcomplexes F of the original RP^2 triangulation; all their nonempty intersections are simplices. It is therefore homotopy equivalent to RP^2. There are NO extra edges from disjoint triangles, since this particular six-vertex triangulation has none.

The attached independent crosscut audit computes face counts (10,45,60,30,6) in dimensions 0..4. With the star spanning tree of the complete 1-skeleton on ten vertices, cycle-basis rank is 45−9=36. The 60 triangle boundary vectors in this basis have rank 35 modulo 2 and rank 36 modulo 3. Exact Bareiss elimination of the 36×36 column minor selected by the mod-3 independence check gives determinant −2. Thus their full-rank integer column lattice has index dividing 2 and even (mod-2 rank deficiency), hence exactly 2. This proves H_1=Z/2 independently of the topological RP^2 identification.

## Step 2. Realize the subspace sum lattice by genuine positive-flat normals

For every F choose two independent rational vectors a_F,b_F in L_F, and the three normals
  a_F, b_F, −a_F−b_F.
Each block is a genuine positive dependence spanning its two-dimensional L_F. The whole list of thirty normals positively spans R^5, because its cone contains every L_F as a linear subspace and their total sum is R^5.

We impose the following simultaneous independence condition: for every selection E of at most five normal labels, with at most two from each block, the selected vectors are independent if, for every nonempty subset J of the selected blocks,
  number of selected labels in those blocks <= dim Σ_{F∈J}L_F.    (2)
This is the usual generic independent-transversal criterion of Rado: replace each block subspace by a finite vector basis, and each chosen label by a copy of that block's basis list. Rado's independent-transversal condition is exactly the rank inequality for all sublists; it suffices to check whole selected counts within each given collection of blocks. Any choice of <=2 of the three slots in a block can be prescribed as arbitrary independent vectors in L_F and completed by its positive relation (e.g. prescribed a and c determines b=−a−c). Thus an independent selection provided by Rado is feasible for these positive triples, so for every eligible subset some independent determinant polynomial is not identically zero. A finite product of such polynomials is nonzero; rational dense parameters in fixed rational L_F bases give simultaneous generic choices if desired.

However the explicit certificate below avoids relying on a generic-existence theorem or a numerical assumption: it verifies (2) for ALL feasible selections of the concrete integer normal list over an exact prime field, proving their independence over Q and R. The dimensions in (2) are the exact integer values (1).

We now prove that condition (2) forces the complete positive-flat lattice, not just a necessary rank relaxation. Let E be any minimal linear circuit in the actual thirty-vector list. If it contains all three labels of a block, minimality forces E to be exactly that block and its span is L_F. Otherwise E has <=2 labels per block. Because the ambient dimension is five, a circuit has size <=6. If its size is six, its rank is five, hence its span equals the sum of the participating L_F. If its size is at most five, every proper subset of E is independent. Therefore every proper subset of participating blocks satisfies (2): the labels of E in those blocks form a proper independent sublist. The full selection E is dependent, so the verified condition (2) must fail, necessarily for the FULL participating block set. Hence dim Σ L_F < |E|. On the other hand span(E) is contained in that sum and has dimension |E|−1 by minimal dependence. Therefore equality holds and
  span(E)=Σ_{F with a label in E} L_F.                (3)
This proves the exact span classification for ALL linear circuits, including every cross-block positive circuit.

Any positive dependence with given support can be decomposed into finitely many positive circuits on subsets of that support. For completeness restrict the positive-dependence polytope to this support, normalize coefficients to sum one, and express the given point as a convex combination of its vertices. A vertex's positive support has a one-dimensional linear dependence kernel: otherwise choose a nonzero kernel variation of coefficient sum zero, perturb both signs within the support and contradict extremality. Its unique dependence has full positive support, so it is a minimal linear circuit. Every index of the original positive support occurs in some such vertex support. Thus the span of any positive dependence is the sum of the spans of its positive circuits; by (3) that span is a sum of original block subspaces L_F.

A positive flat is positively spanned by its contained normals and hence has a strictly positive dependence on all these labels (average positive dependences witnessing each, as argued in earlier packets). It follows from the preceding decomposition that every positive flat is a sum of L_F. Conversely any sum of L_F is positive because the triple in each participating block positively spans that entire L_F. Hence the ACTUAL positive-flat lattice of the constructed rational normals is exactly the subspace sum lattice from Step 1, with no additional flats. By the earlier positive-flat closure equivalence, the bad dependence boundary complex is homotopy equivalent to this proper order complex, which is RP^2 up to homotopy. By the exact dependence-suspension theorem
 T15570 (dependence-suspension theorem)
the non-positive-spanning complex D of our list is homotopy equivalent to Σ^5 RP^2. This proves the required torsion topologically.

## Step 3. Deterministic exact normal data and rank checks

The explicit data is in exact.json, with the finite witness array stored in the four witness shards, and deterministically rebuilt by audit.js. For a triangle F not containing 6, use as a rational basis of L_F the two unused standard basis vectors. For a triangle containing 6, with the other two fixed basis indices, let x,y,z be the three remaining indices in increasing order; use e_x−e_z,e_y−e_z. These are the exact orthogonal complement bases. Choose integer coefficients [a,b,c,d] for (a_F,b_F) in each block using the saved seed 20270102 and the specified 32-bit deterministic recurrence in the standalone audit. The exact coefficients and all thirty integer columns are also included independently in exact.json. Negative sum is the third slot of each block.

Use p=1000003, a prime (trial division by integers 2 through floor sqrt p suffices to verify primality; also known prime). For each block its chosen 2×2 basis-coefficient determinant is nonzero modulo p, so its two vectors are independent over Q. Enumerate all selections of size 1..5 with at most two labels per block, and compare the profile to (2) using the exact dimension formula (1). For every eligible selection verify rank equals its size by modular elimination in F_p. A nonzero rank minor over F_p is a nonzero integer determinant and therefore independence over R; no bound on the integer minors is needed for this direction. The code uses exact integer Number operations for modular products: representatives are <p and products/subtractions of two products have absolute value <2p²<2^53. Elimination uses nonzero pivot multiplication without floating division.

The exact counts are:
- total selections with <=2 per block: 170646;
- feasible and full-rank modulo p: 153663 (by size 1:30, 2:435, 3:4050, 4:27000, 5:122148);
- infeasible by (1)–(2): 16983 (size4:135, size5:16848);
- distinct block-count profiles: 2342.
The first tested seed 20270101 had an unsuccessful modular check; it is not used. Seed 20270102 passes ALL eligible selections simultaneously. The certificate requires no claim of completeness for a random search, no reliance on numerical ranks, and no claim that every failed modular certificate would be an actual dependency. Only the successful exact rank lower bounds are used in the proof.

## Step 4. Actual continuous ordinary balls at the critical reach threshold

Use the unit sphere A=S^4 in R^5. For each actual integer normal u_i choose rational center c_i=−u_i/10^7 and rational squared radius
  R_i^2=1+||u_i||^2/10^14.
The certificate verifies ||u_i||^2<10^14 for every i, so the center lies strictly inside the unit sphere and dist(c_i,A)=1−||c_i||. Hence these are exactly the larger sharp center-dependent radii from the closed positive-reach theorem. The true ordinary ball section on A is the hemisphere <u_i,p><=0 since |p−c_i|^2−R_i^2=2<u_i,p>/10^7.

A subfamily of these hemisphere sections meets A exactly when their normals fail to positively span R^5, by the existence of a nonzero polar vector. So the actual restricted nerve is exactly D, proved above to be Σ^5 RP^2. The full normal list positively spans R^5, so the union of all hemispheres is the entire A; all nonempty intersections are the actual critical disk-or-sphere sections. The center 0 is exceptional: any one positive triple block positively spans its proper two-plane L_F, whose polar subspace is three-dimensional, giving a full S^2 as actual intersection. A round sphere in its own ambient space has unique nearest projection off its center, so there can be no other exceptional center. Its local nerve is the global D and its local contact sphere dimension is 4. The center-resolved cofiber theorem thus gives mapping cone S^5∨D; alternatively the map from Y≃S^4 to D≃Σ^5 RP^2 is nullhomotopic by connectivity. In either case H~_6 of the cofiber is Z/2.

## Step 5. Finite strict ordinary ball realization with exact rational points

We also give an explicit finite ordinary trace nerve, not relying on infinite sphere points or weak boundary signs.

For every 4-element subset of the thirty normals, compute its integer 5D orthogonal cross product by signed 4×4 minors. If nonzero, reduce coordinates by their greatest common divisor and orient canonically (first nonzero positive). Keep each distinct primitive unoriented ray once. For each of its two directions v, the exact mask of all indices with <u_i,v><=0 gives an actual valid hemisphere trace (normalizing v to unit length would not change signs). Keep one ray for each distinct mask, then retain only masks maximal by inclusion; save their corresponding primitive integer vectors p.

Completeness proof: for any direction x on the sphere and its full actual trace J, the cone
 C_x={v: <u_i,v><=0 for i∈J, <u_i,v>>=0 for i∉J}
is nonzero (contains x) and pointed (a vector and its negative in it would be orthogonal to every normal; they linearly span R^5). Such a closed pointed polyhedral cone has an extreme ray, for example using a strictly positive functional and a compact section. At any extreme ray v, the active normals span rank 4: they are all perpendicular to v; if they span less than 4 then some nonparallel w in their common kernel gives v±epsilon w in C_x for sufficiently small positive epsilon (inactive inequalities have strict margins), contradicting extremality. Hence four of the input normals have independent active constraints and their cross product is a representative of that ray. The ray still satisfies every original included inequality, so the mask extends J. If J is maximal the mask is exactly J. Therefore the finite ray enumeration contains every maximal trace of the continuous hemisphere family, and retaining its distinct maximal masks loses no nerve simplex. In particular this is an exact completeness argument not an empirical sample.

The audit uses integer BigInt Bareiss determinants, exact gcd, and exact dot products. It enumerates:
- 27405 four-normal subsets, of which 27000 have rank-four nonzero cross products;
- 15756 distinct unoriented primitive rays;
- 7410 distinct masks;
- 655 maximal masks, cardinality histogram {14:12,15:43,16:89,17:147,18:162,19:112,20:69,21:11,22:4,23:2,25:4}.
The 655 exact witness points are explicitly recorded in witnesses-00.json through witnesses-03.json, in that order, with decimal STRING coordinates (all integers). Their masks and defining four-normal subsets are also recorded. Distinct masks imply distinct points. Let M be max squared norm of these 655 points and T=M+1. The audit gives
  M=2378213715767345350824256317882777014295628186357,
  T=2378213715767345350824256317882777014295628186358.
For the strict finite ordinary balls choose centers d_i=−T u_i and squared radii R_i'^2=T²||u_i||²+T. Both are exact integers. For any saved point p, its ball power is
  |p−d_i|²−R_i'^2 = |p|²+2T<u_i,p>−T.
If the dot product is nonpositive, this is <= M−T=−1. If the dot product is positive, it is at least 1 (integer vectors), so the power is >= T>0. Thus these actual finite point-ball incidences are STRICT and EXACTLY the previous hemisphere masks. The complete finite bank hence has nerve D, with no missing or introduced simplices. The audit independently recomputes all 19650 integer powers, 11625 included and 8025 excluded, min absolute power exactly 1. All strict rational-ball centers and squared radii are explicitly saved as string integers. If small generic coordinate perturbations are desired, these strict margins give an open incidence neighborhood; rational affine and norm-lift determinant avoidance then applies as in the earlier finite construction. The exact bank itself is intentionally not claimed general position.

This finite ordinary bank is separate from the continuous unit-sphere threshold version in Step 4. It uses larger absolute radii, not the sharp center-dependent condition on an underlying positive-reach stock; it is provided as a fully explicit rational strict finite trace realization.

## Audit instructions and scope

Run node audit.js in the directory with exact.json. The standalone script deterministically rebuilds the 30 normals, exact modular rank certificate, exact crosscut homology minor, full primitive ray enumeration and maximal masks, actual rational center/radius data, and every strict finite integer ball power, and compares the entire regenerated JSON record to exact.json after inserting the concatenated four witness shards. Only arbitrary-precision integer strings are used for coordinates or radius quantities exceeding the safe integer range.

The positive-flat rank<=4 torsion theorem is a proved lower bound for hemispherical nonspanning complexes and sharp-threshold cofiber correction, not an assertion about homology of arbitrary ordinary finite trace nerves in rank<=4. Together with this fully actual rank5 example it closes precisely that minimal-dimension question. All other C5 questions retain their prior scopes. In particular no claim of torsion in R3, no H(16,3) closure, and no computational-complexity research is involved.
