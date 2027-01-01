# Actual 2,734-root adaptive-binary-volume counterexample: every partition loses, even with convex box children

**Status: proved negative for a proposed proof mechanism, not for the full actual-count superadditivity conjecture.** Four genuine tropical macro children can all be replaced by exact realizable anisotropic box-count stocks, yet every nontrivial bipartition of the four children yields a sum of subparent positive counts strictly larger than the full parent's positive count. Thus choosing the best adaptive binary split, even without requiring either side to be a one-way module, cannot establish general three-color macro superadditivity by simply summing the full subparent volumes. The full parent in this example still exceeds the original sum of child volumes substantially.

## 1. Exact four-root macro and box input

Use normalized integer tropical macro roots
  P_0=(4397,247,0), P_1=(4622,9439,0),
  P_2=(7820,2302,0), P_3=(3586,2966,0).
Their directed class matrix (maximum difference role), with absent diagonal, is
    —  1  0  1
    2  —  0  2
    2  1  —  1
    0  1  0  — .
This has canonical type 001101121220 from the complete actual four-root classification. The one-way modules here include {0,2}, {0,3}, {0,1,3}, and {0,2,3}; nevertheless even a freely chosen binary partition fails below.

Take the four exact downward count boxes with inclusive nonnegative integer bounds
    B_0=(2,5,22), B_1=(11,11,10),
    B_2=(15,5,16), B_3=(13,8,1).
Their respective positive counts are 220, 1210, 1200, 104, totaling 2734. Each box is also a compact convex anti-blocking body with these same three-dimensional volumes.

For a nonempty macro subset S, the corresponding feasible count corner for selecting all its specified children is
  p(S)_r = Σ_{i∈S} B_{ir} 1{ C[i,j]≠r for every j∈S minus {i} }.
Every such face-restricted sum is an axis-aligned integer box, so the exact parent for a macro subset T is the downward closure of {p(S):S⊂T}; zero-count summands can always be dropped. There are no continuous approximations.

## 2. Exact all-partition obstruction

The positive count for each macro subset, indexed by its 4-bit mask 0,...,15 (bit i represents child i), is
  [0,220,1210,3146,1200,3300,4290,4290,
   104,456,1353,3410,2040,3420,4389,4389].
The full parent has precisely two maximal feasible triples (15,11,26) and (24,11,1), hence count 15*11*26 + (24−15)*11 = 4389. For m=1,...,7 (one representative of each complementary nontrivial partition), the full count minus the counts of the two parts is
  [−220, −241, −797, −221, −264, −357, −5].
All are strictly negative. Note that this includes all four singleton-versus-rest partitions (the strongest one-child insertion strategy) and all three two-versus-two partitions, including any eligible module split. No choice of binary partition preserves the full inferred subparent volumes. The same arithmetic is exact in the continuous convex-box model: face sums are boxes with integer corners and the Euclidean measure of their finite union equals its positive lattice count via disjoint unit cubes ignoring null boundaries.

But the full conjectured superadditivity compared with the *original* child boxes still holds, 4389−2734=1655>0. Thus the obstruction is specifically to a local partition proof whose only input invariant is the entire positive subparent count. It does not refute arbitrary macro superadditivity or even this particular macro's genuine stronger bound.

## 3. Every anisotropic box is exactly realized by true tropical geometry

For positive integers k_0,k_1,k_2 choose an integer L>8 max(k_i). Make one root for each digit triple (u,v,w) with 0≤u<k_0, 0≤v<k_1, 0≤w<k_2 at tropical homogeneous coordinates
  z=(Lv+w, L²u−w, −L²u−Lv).
Normalize by subtracting z_2 to write (a,b,0). Then
  a=L²u+2Lv+w,
  b=2L²u+Lv−w,
  c=a−b=−L²u+Lv+2w.
For any distinct two digit triples, the leading differing digit determines the middle (omitted) role of the difference of the three homogeneous coordinates: differing u omits role0 because z_1,z_2 have opposite dominant L² terms and z_0 is between; equal u but differing v omits role1 because z_0,z_2 have dominant opposite L terms and z_1 is between; equal u,v but differing w omits role2. The stated L scale makes every dominance strict even at adjacent leading digits and maximum lower-digit changes. Thus these are pair-generic actual normalized tropical coordinates with all a,b,c distinct.

A pure role-r clique consists only of pairs omitting r; hence its maximum length is at most k_r (distinct u for r=0; same u and distinct v for r=1; same u,v and distinct w for r=2). These bounds are individually attained. They are attained **simultaneously in one actual inflated clique** by the following three chains:
- role0: vary u through its full range, keep v=k_1−1,w=k_2−1;
- role1: vary v through its full range, keep u=k_0−1,w=0;
- role2: vary w through its full range, keep u=v=0.
Same-root overlaps are permitted. The cross comparisons for distinct roles are exactly a_2≤a_0, b_2≤b_1, c_1≤c_0. For these chains the displayed coordinate equations give each comparison immediately: role2 maximum a=k_2−1 is at most role0 minimum a=2L(k_1−1)+k_2−1; role2 maximum b=0 is at most role1 minimum b=2L²(k_0−1); role1 maximum c=−L²(k_0−1)+L(k_1−1) is at most role0 minimum c=−L²(k_0−1)+L(k_1−1)+2(k_2−1). This works also for k_i=1. Therefore the complete feasible count set is precisely the nonnegative integer box of bounds (k_0,k_1,k_2) and the number of actual roots equals its positive count.

To realize the four box children jointly, use these digit-product coordinates for each B_i, multiply the macro coordinates by a common integer scale exceeding four times the maximum absolute normalized child coordinate, and add each child's normalized coordinates to its scaled macro root. Every between-child strict coordinate-order sign is maintained: the macro coordinates a,b,c are distinct integers, whereas the within-child perturbation in each of these differences is bounded by less than this scale. The code verifies every directed cross-child class exactly. This yields one genuine normalized tropical stock of 2,734 roots, with four actual disjoint two-way-uniform children of the stated class matrix. The earlier tropical-to-physical bridge then realizes the same entire class arrangement by a general-position planar point set with three hull anchors and exactly three copoints per inner root; the counterexample concerns the actual inflated copoint count operation, not a merely abstract class coloring.

## 4. Independent direct large-stock computation

Run node check.js and compare control.json. In addition to the exact 16-mask macro face sum arithmetic, it constructs all 2,734 actual integer tropical roots by the anisotropic product and exact scaling above. It verifies 4,511,440 directed between-child class signs. For every nonempty macro subset it independently recomputes the **full actual feasible count downset directly from those roots**, not from the macro formula. It uses the proved suffix/prefix LCS sparse threshold reconstruction to enumerate all compressed threshold triples, records actual three-role chain-count triples, takes their downward closure by a two-axis suffix maximum array (infeasible entries initialized to −1), then compares every maximal feasible corner and positive count to the separate macro face-union result. In total there are 493,056 direct compressed threshold triples across these 15 substocks; for all 2,734 roots the full capacity table is [52,37,41,26,35,11,24,0], the three threshold axes have sizes 51,38,36, and the exact maxima are (15,11,26),(24,11,1).

Every comparison passes, and all seven partition gaps are independently negative. The exact whole-stock replay does not use the proposed (false) adaptive partition assumption. This demonstrates why a proof for irreducible larger macro nodes must retain genuinely joint information or different accounting rather than merely select the best decomposition into two full feasible-count volumes.
