# C7: three well-spread circles in 3D cannot realize more than 43 cyclic seven-column requests

This is a new geometric subclass obstruction for the free seven-label three-column problem in main, 07-rosters.tex. It includes arbitrary oriented/translating regular heptagons with unequal radii, not only coplanar or parallel circle axes. It does not give a global bound for freely placed sites, whose established lower bound remains 46.

## 1. Statement

Suppose each of three groups A,B,C consists of seven distinct sites on some circle of positive radius in an arbitrary affine two-dimensional plane in R³. In the circular cyclic ordering of each group, assume every consecutive angular gap is less than \(\pi/3\) (strict). Labels in each group may be arbitrarily permuted. For any Latin square on the three groups having no intercalate, at most 43 of its 49 triple requests can be isolated by a ball, whether open or closed. In particular this holds for the cyclic F_7 requests (middle label \(4(i+j)\bmod7\)), and for any independent relabelling of them. Arbitrary additional ball traces are allowed.

The assumption includes, for example, all regular heptagons in arbitrary oriented spatial planes and all sufficiently small angular perturbations preserving the circle property. More generally the proof only needs, along each common line direction of two circle planes, two labels with wholly positive nearest-cell sectors and two with wholly negative sectors on each circle.

## 2. Circle nearest-cell sign rigidity

For one group write its sites \(p_i=o+r u_i\), where o is its circle center, r>0, and u_i are its unit vectors in its two-dimensional direction plane H. For a ball center c to isolate a request that includes exactly p_i in this group, p_i must be strictly nearer than every other site of the group. This is true for either open or closed balls since every other site in the group is excluded. Equal radii within the circle give
\[
 \|c-p_j\|^2-\|c-p_i\|^2=2r(c-o)\cdot(u_i-u_j).
\]
Thus \(v=\pi_H(c-o)\) has strictly largest inner product with u_i among the circle sites. Necessarily v is nonzero. On the angular circle, the possible directions of v for label i form the open sector between the two angular midpoints of the consecutive gaps adjoining i. This follows because a largest dot product with unit directions is the same as smallest circular angular distance. The consecutive gaps are <pi/3 so these sectors have widths <pi/3 and partition the whole circle except the midpoint rays.

Fix any nonzero line direction l in H. Each of the open semicircles l·v>0 and l·v<0 contains at least two whole open nearest-cell sectors (with their boundaries allowed to coincide with the semicircle endpoints). Indeed at most two sectors can be cut by the two semicircle endpoints; if at most one full sector lay inside, then at most three sectors of widths each <pi/3 would cover a semicircle of angular length pi, impossible. Therefore each sign has at least two distinct labels whose every strictly nearest center satisfies the corresponding strict l-coordinate bound:
\[
 c\cdot l> o\cdot l\quad\text{or}\quad c\cdot l< o\cdot l.
\]

## 3. Every pair of circle groups forbids a two-by-two rectangle of requests

Two two-dimensional direction planes in R³ share a nonzero line direction l, including the parallel-plane case. Choose any such l. By section 2 each group has at least two labels forcing its center projection to either side of its own circle center projection.

If \(o_A\cdot l\le o_B\cdot l\), choose two negative-side labels from group A and two positive-side labels from B. No center can make any selected A,B pair simultaneously strictly nearest in those groups, because it would require
\[
c\cdot l<o_A\cdot l\le o_B\cdot l<c\cdot l.
\]
If the center projection order is reversed, select the opposite sides. This yields a forbidden rectangle of 2-by-2 distinct label pairs regardless of the third group. Equal projections cause no problem because both nearest conditions are strict.

Since a Latin square uses each pair of labels from different columns exactly once, these four pairs exclude four distinct triple requests. Apply the argument to pairs AB, AC, BC independently. The resulting excluded request subsets \(R_{AB},R_{AC},R_{BC}\), each of size four, have rectangular projections in their respective pair types. The chosen 2-label subsets in a shared group can differ between the two rectangles involving that group.

## 4. Three rectangles exclude at least six distinct cyclic requests

Suppose for contradiction that their union has size at most five. Every pair of the three four-element subsets then intersects in at least three requests. For example \(R_{AB}\cap R_{AC}\) uses only labels in the intersection of the two chosen A-label subsets. Each A-label occurs in exactly two requests of \(R_{AB}\). If those A-subsets had at most one common label, the intersection could have size at most two. They must therefore be identical. The same argument with the other pairs proves that the chosen B-label subsets agree and the chosen C-label subsets agree across their two appearances.

Let these common 2-label subsets be A',B',C', and let T be the number of Latin requests using all three subsets. Every pairwise intersection of the rectangles is now precisely this same triple intersection. Inclusion-exclusion gives
\[
 |R_{AB}\cup R_{AC}\cup R_{BC}|=12-2T.
\]
A Latin square without intercalates has T<=3: if T=4, the entire 2-by-2 table on A',B' uses symbols from C', and each row/column must use both, so it is exactly a 2-by-2 intercalate. For the cyclic F_7 square, an intercalate would give, for distinct a,a' and b,b',
\(a+b=a'+b'\) and \(a+b'=a'+b\) modulo seven after undoing the invertible middle multiplier. Subtraction gives \(2(b-b')=0\), contradiction. Thus the union has size at least six, contrary to the assumption. At most 49−6=43 requests can be realized.

This is a lower bound on the number of forbidden requests forced by the necessary nearest-group condition alone. It does not claim that 43 can actually be realized on well-spread circles with a common ball radius per request. It uses no assumptions on radii, relative offsets, or orientations beyond the circle/full-sector properties.

## 5. Robust near-circle version with explicit center/advantage constraints

Let reference points \(p_u\) satisfy the hypotheses, all with norm <=P. Allow perturbed sites \(\widetilde p_u\) at Euclidean distance <=delta from their reference sites. A request is counted in this robustness statement only if it has a ball witness with center norm <=B and every within-group selected-versus-excluded squared-distance advantage strictly exceeding \(4(B+P)\delta+2\delta²\) in the perturbed locations. For each site the absolute change in its squared distance from c is at most \(2(B+P)\delta+\delta²\), by expansion. Thus every such perturbed nearest-group comparison remains strictly favorable on the original reference circle. The same three forbidden rectangles apply simultaneously, giving at most 43 robust requests. This does not exclude possible very remote centers or small-margin witnesses when the exact circle property is removed.

## 6. Independent exact controls

The replay constructs actual rational points on each circle using rational half-angle coordinates close to a regular heptagon, independently verifies circular gap signs and widths (<pi/3 by dot product >1/2 on consecutive unit pairs), rotates the circle direction planes by rational orthogonal transformations, and selects rational centers/radii. For each pair it computes a common line (cross of direction normals, or an actual common plane vector in the parallel case), verifies both halfplane sectors have sufficient labels by exact midpoint-vector signs, and computes explicit nonnegative linear combination certificates from adjacent site direction differences to the signed common line for every selected label. These imply the strict c-coordinate comparison for any putative nearest center. The incompatible sides are then checked directly against the center projections.

The finite replay includes parallel, equal-offset, and general distinct circle planes, unrelated angular relabellings, and multiple rational small angular perturbations. It counts each of the three literal forbidden rectangles and verifies their union size is at least six in the actual cyclic Latin square.

A separate finite combinatorial oracle checks all triples of rectangular exclusions up to the affine label symmetries of the cyclic 7-table. Normalize the first row pair to {0,1}, then translate and orient the two-element column pair to {0,d}, with d=1,2,3 (the simultaneous nonzero scaling of the two columns and the corresponding sum-symbol map is an automorphism, and labels within each pair are unordered). For each of these three normal forms independently enumerate every AC and BC rectangle. The exact minimum union sizes are respectively 6,7,7. This confirms the sharp combinatorial bound 6 for the rectangle-only argument; it is not a geometric witness attaining exactly six missing ball traces.
