# Arbitrary actual macro: one-child-width box erosion and a quantitative boundary transfer

## 1. Model and exact structural statement

A pair-generic actual tropical macro consists of vectors p_v=(a_v,b_v,0) with all pair coordinate differences distinct. For distinct roots v,w, C[v,w]=argmax_r(p_{w,r}−p_{v,r}); the reverse class is the argmin and is distinct. This is the established three-role macro face-union model. A compact nonnegative downward child set D_v⊂R_+³ has widths w_{v,r}=max_{x∈D_v} x_r, and bounding box B_v=∏_r [0,w_{v,r}]. All maxima are attained; finite downward integer sets have the same definitions. Empty sets may be treated as {0}.

Let F_C(D) be the union over selected subsets S of the sums of child vectors, with a selected child's coordinate r forced to zero whenever some other selected root w has C[v,w]=r. Equivalently F_C is the existing face-union operator. Set A=F_C(D_v), B=F_C(B_v), and M_r=max_v w_{v,r}.

**Theorem.** For every actual pair-generic macro (arbitrary size) and arbitrary compact downward children,

A⊂B, and for every y∈B, ((y_r−M_r)_+)_(r=0,1,2)∈A.

The same holds exactly for integer downward children and integer y. It requires neither a count-body lower conjecture nor any special macro module decomposition. The proof also applies to nonadditive common weak-order rank triples whenever their pair class/threshold compatibility rule is the same and all three coordinate orders are strict.

## 2. Why only three double-role roots can occur

Let c=a−b. The three stage coordinate orders are σ0 increasing a, σ1 decreasing c, σ2 decreasing b. We first verify the needed cross-role inequality directly. If root x contributes role 0 and y contributes role 1, cross compatibility is equivalent to c_x>c_y for x≠y. Indeed put da=a_y−a_x, db=b_y−b_x. Role 0 at x is allowed iff da is not the maximum of da,db,0; role 1 at y is allowed iff db is not the minimum. Both hold if da<db. If da>db, either da≥0 gives the forbidden maximum at x, or da<0 gives the forbidden minimum db at y. Pair-genericity excludes equality. Thus this is exactly σ1 position(x)<σ1 position(y). For role 1 at x and role 2 at y, the same argument with db and 0 gives b_x>b_y, i.e. σ2 position(x)<σ2 position(y). For role 2 at x and role 0 at y, comparison of 0 and da gives a_x<a_y, i.e. σ0 position(x)<σ0 position(y). Equality holds when x=y rather than distinct roots.

Take any witness y∈B written as a sum of feasible selected box-child face vectors. Let R_r be the roots whose contribution in role r is strictly positive. For every stage r, every root of R_(r−1) precedes or equals every root of R_r in σ_r (indices cyclic). Thus choose a common stage threshold between max position(R_(r−1)) and min position(R_r), using arbitrary empty-family bounds if a group is absent. In particular if a root contributes both roles r−1 and r, then its σ_r position is forced to equal that threshold. Since the σ_r positions are all distinct, at most one root contributes any specified pair of roles. There are exactly three pair types (01),(12),(20). Hence either there is one triple-role root and no other multi-role root, or there are at most three double-role roots with distinct pair types. There may of course be arbitrarily many single-role roots. This conclusion is about a feasible contribution witness, not about all roots eligible for arbitrary unrelated thresholds.

## 3. One width lost, not three

For each double-role root, keep exactly one of its two positive role coordinates and discard the other. Choose the discarded coordinates so that no role is discarded twice: for the complete three-pair cycle, orient the three edges cyclically and discard their respective head roles, a bijection with the three roles; for any proper subset just use the same orientation restricted to its edges. If instead a single triple-role root occurs, keep any one role and discard its other two, again no role discarded twice. Single-role roots remain unchanged; zero vectors can be omitted.

Every retained vector has at most one nonzero coordinate and is still in its original box. The actual child D_v contains the full coordinate-axis interval up to each of its widths, by downwardness and attainment. Thus all retained vectors belong to the actual children. Their original external forbidden-mask restrictions are preserved because we merely zeroed coordinates (omitting a zero child only relaxes masks). Their sum z therefore lies in A. In each coordinate r at most one original contribution was discarded, so z_r≥y_r−M_r and z_r≥0. Since A is downward, ((y_r−M_r)_+) lies in A. The other inclusion is immediate from D_v⊂B_v.

The constant one is unavoidable for arbitrary child body shape already with one macro root: take widths one and the union of the three unit coordinate-axis intervals plus a very small positive cube. Its box contains (1,1,1), but any fixed erosion by less than one in all coordinates fails if the small cube is sufficiently small. The theorem is a sharp uniform coordinatewise loss statement, not exact volume preservation.

## 4. Boundary-strip budget and conditional coarse-to-fine transfer

For compact downward sets, translation of B∩{y_r≥M_r all r} by −M lies in A. Consequently

vol(B)−vol(A) ≤ Σ_r M_r vol_2(π_r B),

where π_r projects away coordinate r. This follows by bounding each coordinate strip by its width times its projection area and union bounding the strips; null boundary endpoint choices have no effect. For integer positive-count sets the analogous inequality is

|B⁺|−|A⁺| ≤ Σ_r M_r |π_r(B⁺)|,

since for each fixed pair of other positive coordinates at most M_r positive integers of the discarded coordinate satisfy ≤M_r. In particular A⁺ contains the integer translate of the strict upper tail {y∈B⁺: y_r>M_r for all r}.

To state a useful special case, suppose all children have the same integer widths w_r≥1 (shapes can differ). Let K be the unit-box macro's integer feasible count downset; let g=max_{k∈K} Σ k_r. The bounding-box parent is the union of boxes [0,w⊙k] over k∈K. Indeed each compatible root-role selection contributes independent full axis intervals in the child box, and its number of available roots by role is k. Partition into integer grid blocks ((k_r−1)w_r,k_rw_r] to get exactly |B⁺|=(∏w_r)|K⁺|; the volume formula is the same for real common widths by unit orthant boxes.

Eroding one child width per coordinate keeps the blocks k_r≥2 all r, so

|A⁺| ≥ (∏w_r) (|K⁺|−3 binom(g−1,2)).

Each lost macro layer k_r=1 has at most binom(g−1,2) positive pairs of other coordinates since their sum≤g−1. A sharper expression uses the exact tail count rather than this strip bound. Analogous statements hold for volume using real common widths.

Thus **conditionally on the unit macro lower |K⁺|≥n for this macro**, arbitrary same-width children whose total positive count (or volume) is at most (1−ε)n∏w_r satisfy the desired parent sum bound whenever εn≥3 binom(g−1,2). This gives a genuine boundary-budget transfer for sufficiently large dense macros and nonbox child shapes. It is NOT a proof of the still-open unit macro lower in general, NOR arbitrary heterogeneous children without a slack/size assumption. The erosion theorem itself has no such assumptions.

## 5. Exact finite replay

Run node check.js; compare structural JSON with control.json. It creates actual strict integer tropical macros, arbitrary integer downward child banks via finite maximal vectors, recomputes both complete face-union parents by exact subset enumeration and maxima, tests erosion on every box-parent maximal vector (downwardness then covers all vectors), and checks actual positive count, exact tail and boundary strip budget. The additional larger random compatible-mask control verifies the threshold equalities and the distinct-discard orientation on actual selected masks. This verifies the geometric/algorithmic interface rather than merely the numerical inequality.
