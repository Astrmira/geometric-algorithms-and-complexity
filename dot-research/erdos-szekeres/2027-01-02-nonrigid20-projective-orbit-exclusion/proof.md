# One-point extension exclusion for the entire convexity-preserving projective orbit of the explicit nonrigid 20-stock

Let P be the actual 20-point integer stock from the saturation-rigidity refutation, supplied again in input.json. Let T be any invertible real projective transformation whose pole line misses the convex hull of P, so T maps the old P to finite points and preserves its convexity data. Then no finite new point in the T chart, in general position with T(P), can make the 21-point set satisfy two-direction a=b=3, common negative cup bound d≤1, and convex size χ≤6 after choosing any strict pair of affine axes.

The scope is ONE fixed physical stock and all its convexity-preserving projective images. A projective pole crossing its old convex hull is not covered. This is not a theorem for all 20-stock realization spaces and does not establish the global central sector upper bound or the Erdős–Szekeres conjecture.

## 1. Pull back the new point and handle both homogeneous hemispheres

Write the original old labels as homogeneous vectors p_i=(x_i,y_i,1). Normalize the matrix of T so that its last row h is strictly positive on every p_i; possible because its pole line misses their convex hull. Absorb the final affine axes into T, and, if needed, swap their roles to make the determinant positive. Equal a,b and the negative-cup condition are preserved by swapping axes: the orientation reversal and reversal of every negative chain cancel.

For a potential new finite point in the T chart, take its homogeneous inverse image q oriented so that h·q>0. Its determinant signs relative to every old pair are nonzero by general position, and after T these are exactly the oriented triple signs, since all scale factors and det(T) are positive.

If q_z>0, choose its standard finite affine representative q'. If q_z<0, choose q=-q' with q'_z>0 (up to positive scale). Every sign row in the latter case is the bitwise complement of the sign row of that original finite q'. If q_z=0, perturb q in a neighborhood preserving h·q>0, all triple signs, and all strict transformed projection comparisons; this is possible because all these conditions are strict and finite. One can then take q_z nonzero. Thus the exact open sign cells on either homogeneous sheet cover all possibilities.

For negative q, a chart with h positive on all old p_i and q is possible iff the finite point q' is outside the old convex hull. Indeed, if q' lies in it, h(q')>0, contradicting h(-q')>0. Conversely a strict affine separating line between q' and the compact convex hull supplies the required h. Since q' is in general position with the old labels, it cannot lie on a hull boundary edge line. Thus no equality ambiguity is involved.

## 2. Complete insertion sign bank and convex-size test

Use the 230-line exact affine insertion arrangement from the previous fixed-stock certificate (190 old pair chords plus 40 old axis lines). Its complete open-cell coverage is independently derived by 1+#lines+Σ(m_v−1), and rational local samples. It gives 22,386 open cells and 15,086 distinct finite q orientation rows (190 bits each). Old-axis ties do not invalidate this enumeration, because any genuine new-chart strict solution can be perturbed off the old axis lines while retaining all strict conditions.

Taking these rows and their bitwise complements gives exactly 29,792 distinct spherical rows; independently, the central great-circle arrangement of the old chord planes has precisely 29,792 chambers (Section 3). The positive finite branch preserving χ≤6 gives 4,390 classes by the exact common-endpoint cup/cap convex-size DP of the preceding package.

We also independently test χ≤6 directly from orientations, for either sheet. There are exactly 1,978 strictly convex old six-label subsets, enumerated by integer convex hull. Any convex seven-set of the augmented stock must use q and one such old six-set. A four-label actual affine GP set is in convex position iff its unique affine Radon relation has two positive and two negative coefficients. For homogeneous labels p_i,p_j,p_k,q with all denominators positive in the proposed chart, the signed cofactors are, up to a common factor,
```
(+det(p_j,p_k,q), -det(p_i,p_k,q), +det(p_i,p_j,q), -det(p_i,p_j,p_k)).
```
The positive rescalings of all transformed labels preserve these signs. Therefore every quartet with q and any 3 of the six old labels must be 2+2, and conversely this suffices for convexity of the seven-set: if a point belongs to the convex hull of others, planar Carathéodory gives a triangle containing it, contradicting one quartet. The old-only quartets are already convex. The bitmask replay uses this exact criterion and verifies agreement with the positive finite convex-size DP for all 15,086 finite rows.

Of the additional (not already finite-positive) negative rows, 13,908 pass the no-seven condition; 9,091 have q' in the old hull and are therefore impossible in any allowed chart. Exactly 4,817 additional chart-admissible negative rows remain. Intersection of the two hemispheres' row sets is handled by the same abstract compatibility test; all 21 positive residual rows identified below are verified NOT to have a representative in the negative hemisphere. Thus the positive physical subcells never need to be repeated on another sheet.

## 3. All projective observation orders

For a nonzero homogeneous observation vector v with det(p_i,p_j,v) nonzero, define the comparison signs of the old ordered pairs by these determinants. Every actual directed strict linear projection in a positive chart corresponds to such a v: use the projective preimage of its appropriate directed point at infinity. These signs form a transitive tournament for the actual projected order. A general chamber with nontransitive signs can be discarded. A tournament is transitive iff its indegrees are all distinct, in which case sorting the indegrees yields its unique order.

Enumerate the entire spherical central arrangement of the 190 planes det(p_i,p_j,v)=0. Two nonparallel planes meet in a line with two antipodal primitive rational rays. At every such ray, all incident plane directions within the tangent plane are sorted by their exact signed 2D determinants. Each consecutive angular sector gives a sample direction v+εd, ε>0 sufficiently small, whose sign is the fixed determinant at v when nonzero and the directional determinant on d otherwise. Enumerating these local chambers covers every full-dimensional sign cone: its closure is pointed because the old plane normals span R^3, so the corresponding convex spherical polygon has vertices. An independent Euler count of spherical faces verifies complete coverage:
```
F = 2 + Σ_v(m_v−1), with v ranging over directed intersection rays.
```
There are 29,110 distinct directed vertices, 117,800 tangent sector samples, and 29,792 different chambers. Exactly 11,610 transitive comparison orders arise. Standard endpoint DP retains 2,354 with cup limit ≤3. (There are 52 complementary cup/cap orders, proving that linear-projection rigidity and projective-order rigidity are different questions.) For each retained order, the closure rays V of its full-dimensional pointed cone are obtained by attaching every incident spherical vertex during chamber enumeration. These lists contain 9,314 total rays with multiplicity.

An actual central-sector extension would supply two strict projected orders alpha=increasing x, beta=decreasing y. Ordinary cup length in each is ≤3, and d≤1 precisely rules out any common ordered positive-orientation triple. This assertion follows from positive determinant, and the beta order reverses the order of the swapped-coordinate cup so that both cup predicates use the same orientation sign. Restrict both orders to old labels. Encode each old unordered triple's unique positive cyclic orders by its first label. Disjoint bitmasks give the 737,472 compatible unordered pairs of retained old orders (1,738 active orders). Same order cannot occur twice, since an order without any positive triple would be a cap of all 20 labels, contradicting χ=6.

## 4. Exact abstract slot relaxation

For every surviving q sign row, permit q at every one of the 21 insertion slots in every active old order. Ignore whether the slot can actually arise from geometry or whether both orders can arise in a common chart. This relaxation necessarily contains every genuine solution.

The longest-cup slot test is the exact interval recurrence from the prior affine package. For old order O, let U_ij be maximum cup ending on (O_i,O_j) and R_ij maximum cup starting there. For new q, let
```
L_i=max(1,1+U_ji : j<i, orient(O_j,O_i,q)>0),
M_i=max(1,1+R_ij : i<j, orient(q,O_i,O_j)>0).
```
A new forbidden >3-edge cup occurs iff L_i>3 with slot k>i; M_i>3 with k≤i; or L_i+M_j>3 and orient(O_i,q,O_j)>0 with i<k≤j. Hence all allowed slots are exactly found by interval additions. For each surviving slot its q-involving ordered positive triple mask can be computed directly, or updated when q crosses the next old label. For a pair of compatible old orders, reject if their masks share a positive ordered q-triple.

The complete C++ abstract screen processes all 4,390 positive rows and all 4,817 additional admissible negative rows, via exact finite integer DP and bitsets. Only 21 positive and 13 negative residual classes have any compatible pair of abstract inserted orders. Every such row and one literal compatible tuple are stored. The geometric stage independently reconstructs ALL abstract-compatible pairs in each residual, rather than relying on the single logged witness. The independent literal slot-DP and mask recheck in projective_abstract_checked.cpp avoids circular validation of the optimized mask update.

## 5. Crucial two-neighbor actual slot lemma

Let C be the closure of one of the retained old full-dimensional observation cones, and v its strictly interior observation vector. In the two-dimensional quotient R^3 / span(v), the old homogeneous labels have nonzero projected vectors p'_1,...,p'_n with determinant of every earlier/later pair positive. Thus their rays occur in an angular wedge of total aperture strictly less than π, with positive orientation and the specified order. This can be seen by choosing the first ray as angle zero: all other angles lie in (0,π), and pairwise signs order them increasingly.

For an interior insertion slot between old labels a,b, the two determinant signs det(p_a,q,v)>0 and det(q,p_b,v)>0 are equivalent to the projected q being a positive linear combination of the two adjacent old vectors in this quotient. All other comparisons then follow from the old positive determinants. For an extreme slot, use the comparisons with both first and last old labels; all intervening old rays belong to their positive cone, so again the two strict signs suffice. This proves that actual slot feasibility within the old open observation cone is the feasibility of exactly two strict linear inequalities on v, with normals l1(q),l2(q) equal up to signs to p_a×q and p_b×q. The two old endpoint labels are distinct and q is GP, so these normals are independent.

## 6. Exact physical q-cell decomposition and constancy

Slice a full-dimensional pointed closed old observation cone C at ℓ(v)=1, where ℓ is strictly positive on all its nonzero vectors. One can take the sum of its signed old plane normals because they are nonnegative on C and span R^3. This slice is a compact convex polygon. Two strict linear inequalities are feasible in the interior iff they are feasible somewhere on its boundary: from any strictly feasible interior point, choose a nonzero direction in the slice plane having nonnegative directional derivative for BOTH inequalities (two homogeneous closed halfplanes in a two-dimensional plane always have a nonzero common vector). Move along this direction until first boundary contact. The inequalities remain strict. Conversely perturb a feasible boundary point toward an interior point of C to retain strictness. Thus it suffices to test vertices and edges. Our direct edge-interval verifier even allows every pair of extreme rays, which is an equivalent test: their positive linear combinations belong to the closure, and some adjacent pair suffices whenever feasible.

For adjacent extreme rays u,w, their span is a supporting old chord plane. Feasibility of l1(q)·(u+t w)>0 and l2(q)·(u+t w)>0 for t>0 is determined by signs of the four endpoint coefficients and the sign of the 2×2 coefficient determinant. The latter obeys
```
det([l_i(q)·(u,w)]) = (l1(q)×l2(q))·(u×w).
```
Up to the fixed slot signs, l1×l2 = det(p_a,p_b,q) q, since both normals contain q. Because u×w is proportional to a defining old chord normal, the determinant's sign is constant throughout an original q orientation row. Endpoint coefficient signs can change only on finite q-location lines det(p_a,q,u)=0 etc. A zero coefficient identically is harmless; a line coinciding with an original pair line is already excluded from the open row. The distinct remaining lines are the ONLY needed walls. This proves exact slot-feasibility constancy on each open subcell of an original q row cut by these walls. For q in the negative sheet, simply use the complement finite row to define the open region, and evaluate oriented q=-q'. The same signs argument applies. 

Find those walls which actually cross the original strict q row by rational linear-interval feasibility along the wall. Find the true original convex-cell facet lines similarly. The original closure is pointed (old chord normals span the affine-plane dual), so every open subcell closure has a finite vertex. Enumerate exact intersections, incident sectors, and rational local samples; deduplicate by wall signs and verify exact planar Euler count, just as the earlier insertion arrangement. Existence of two genuine strict viewpoint slots is itself open in q, so an actual solution on a new wall still yields a solution in some adjacent open subcell. Thus no missed boundary exception. No actual common chart requirement is used in this final exclusion: even two independently realizable strict viewpoint slots with a compatible pair would be required.

For each rational q sample, direct integer/rational interval arithmetic tests the two inequalities on every candidate pair of cone rays; vertex checks included. For each residual row, exhausting all abstract pairs on all subcells eliminates it if no two compatible slots are simultaneously separately feasible.

## 7. Result and replay scope

The 21 positive residual rows divide into three groups of seven. Their actual q subdivisions have 45, 1, and 64 open subcells respectively, hence 770 total. The 13 negative residual rows each have a single actual q subcell (no relevant crossing wall). Across all 783 subcells, no compatible pair has both actual viewpoint slots feasible. This proves the stated fixed-stock projective-orbit exclusion, stronger than affinely reorienting the original chart. The exact positive geometry was also checked by an independently implemented full-cone polygon clipping plus the two-endpoint edge interval verifier; the authoritative standalone replay uses the latter.

The accompanying native scripts regenerate the spherical viewpoint orders, both complete insertion sign banks and their hashes, exhaust the abstract rank/slot relaxation using integer C++, and exhaust all remaining strict physical q subcells using BigInt. The two hit files are the complete small residual lists of the corresponding generated banks. The original nonrigidity counterexample itself remains verified by its companion independent Python coordinate proof.