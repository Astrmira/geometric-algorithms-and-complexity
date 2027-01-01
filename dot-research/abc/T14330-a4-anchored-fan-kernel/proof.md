# A4 — a bounded anchored fan kernel and actual failure of the anchoring principle

Let V be a strictly convex m-gon in simple chord general position and R a nonempty set of k original roots. Work with the physical fan-marginal problem: central labels for root r are the original hull edges e_i=(v_i,v_{i+1}) with r outside the four local vertices v_{i−1},v_i,v_{i+1},v_{i+2}; each requires unit mass. Every point strictly in K₂ and off all chord lines has a signature of one such label per root. Call an edge **common** if it is central for every selected root, and **exceptional** otherwise. We call a feasible matching (fractional or integer) **anchored** if for every common label i it assigns total mass one to the diagonal signature (i,i,...,i). Since all point masses are nonnegative, no other selected positive signature can contain any common label. Every common diagonal signature is geometrically available by the corner argument of A4-two-fan-integer-matching, for arbitrarily many roots at once. However their simultaneous use need not be compatible with the other marginal demands.

We show an exact bounded geometric reduction for the anchored problem: retain each root and its two nearest original neighbors on each side, forming W of at most 5k vertices. The anchored matching problem on V is feasible if and only if the corresponding anchored matching problem on W is feasible (separately for integral and fractional mass). We then give actual examples that refute anchoring of all common labels as a general operation even in the **fractional** problem.

## 1. Which sector triangles survive deletion

Let W be the induced polygon of original vertices with cyclic indices in ⋃_{r∈R}{r−2,r−1,r,r+1,r+2}; these indices are modulo m. It has at least five vertices, at most min(m,5k), is strictly convex and has simple interior crossings. Every exceptional old hull edge is incident to one of the four directly omitted edge indices for at least one root, so both its endpoints were retained, and it is a genuine hull edge in W with the exact original segment. For any root r the four forbidden neighboring edge labels are unchanged because its two nearest neighbors on both sides were all retained.

The new W hull edges consist of retained original hull edges and possibly merged edges spanning one or more deleted vertices. Every merged edge is central for every selected root: none is one of the four unchanged omitted edges around a root. Therefore the exceptional hull edges that appear as allowable labels for any root are exactly the same physical segments before and after deletion. The central exceptional-sector triangles T_{r,i} (r selected and i exceptional but central for r) are literally identical triangles in both polygons; their three vertices are all retained.

## 2. Exact equality of residual physical signature sets

After anchoring all common labels, the remaining signatures must use only exceptional central labels for all selected roots. Consider any physical point p in V supporting such a residual signature. Every triangle it occupies has retained vertices, so p lies in conv(W).

We prove p lies strictly in W's K₂ as well. Any unchanged singleton ear is already avoided. If a W ear with apex w changed because of deletion, then w is not a selected root (all neighbors of selected roots were retained). If p lay in that open new ear, each of the triangles T_{r,i_r} containing p would necessarily use w as a vertex: any convex hull of a subset of W omitting w is on the closed complement of w's singleton ear chord. Since w is not a selected root, it must be an endpoint of each selected exceptional hull edge i_r. At least one original immediate neighbor of w was deleted, because the ear changed; thus there is at most one original hull edge incident to w with both endpoints in W. Every exceptional edge is such a retained original edge. It would follow that all i_r equal that one edge. Since they are all valid central labels for every r, that edge would be common, a contradiction. Thus p avoids every open W ear. It avoids all W chord lines because those are old V chord lines. In particular it is strictly in conv(W) and strictly inside W's K₂, with the identical residual signature.

Conversely a physical residual-signature point in W is in V's closed K₂, since deleting vertices only shrinks the inner ear core (iterate the earlier one-vertex core containment lemma). Strict interior membership in W's core implies strict interior membership in V's core. All its exceptional-sector triangle signs already hold strictly; perturb slightly inside their common open intersection to avoid any additional old V chord lines if needed. Its signature in V is the same by the identical triangles in Section 1.

This proves equality of the actual residual signature sets, including whether individual signatures are realizable in a physical open cell. No assumption on matching or optimizing the discarded common labels was used in this equality.

## 3. Exact bounded anchored kernel

Each root has m−4 central labels in V (respectively |W|−4 in W). The exceptional central labels for each root are the same in both, while common labels change only by position and count. Anchoring all common labels fills their constraints exactly with one unit per label, independent of all residual constraints. The required residual total equals the number of exceptional central labels at any root, which is the same in both geometries. By Section 2 the entire residual multi-partite hypergraph is identical. Hence the exact-cover problem and its nonnegative unit-marginal fractional relaxation are identical, proving both anchored equivalences. In lifting a W residual matching to V, keep representatives of those same residual signatures and use separate common diagonal representatives for every V common label; conversely discard V common diagonal masses and insert W's ones. All points can be strictly physical (rational for rational input). In particular each root has at most 4(k−1) residual labels, and the anchored problem has a bounded geometry of at most 5k vertices. These are genuine fixed-root kernel bounds, but only for the explicitly anchored class.

## 4. Two actual four-root fractional anchoring failures

Use the supplied literal generic 13-stock with full continuous feasibility. For R=(7,8,9,10) (0-based indices) the common labels are {0,1,2,3,4,12}; anchoring them leaves total three units over the following thirteen physical residual signatures, and no others:

    (9,5,6,7)   (9,10,5,7)  (9,10,6,7)  (9,10,11,7)  (9,11,6,7)
    (10,5,6,6)  (10,10,5,6) (10,10,6,6) (10,10,11,5) (10,10,11,6)
    (10,11,5,6) (10,11,6,6) (11,5,6,6)

Every feasible nonnegative fractional assignment is forced to give mass one to (11,5,6,6), the unique row for label 11 at root 7, and mass one to (10,10,11,5), the unique row for label 5 at root 10. These rows fill two labels of each root, leaving exactly the simultaneous signature (9,11,5,7). It is absent. Nonnegative mass cannot partially reuse already filled unit labels. Hence no fractional anchored matching exists. An actual unanchored integer matching is

    (4,4,4,4)   (3,3,3,3)   (2,2,2,2)
    (1,5,6,6)   (0,1,5,5)   (12,0,0,0)
    (9,10,1,7)  (11,12,12,1) (10,11,11,12).

Each is the signature of a distinct real eligible full arrangement cell.

For R'=(9,10,11,12) the common labels are {1,2,3,4,5,6}. Its thirteen residual signatures are

    (0,7,8,8)   (11,0,8,9)  (11,7,8,9)  (11,12,0,9) (11,12,7,9)
    (11,12,8,9) (12,0,7,8)  (12,0,8,8)  (12,7,8,8)
    (12,12,0,7) (12,12,0,8) (12,12,7,8) (12,12,8,8).

Again the unique rows (0,7,8,8) for root 9 label 0 and (12,12,0,7) for root 12 label 7 force unit masses. The only possible remaining signature would be (11,0,7,9), which does not occur. Thus this anchored fractional problem is also infeasible. Its unanchored physical integer witness is

    (0,0,0,1)   (1,1,1,2)   (2,2,2,3)
    (3,3,3,4)   (4,4,4,5)   (5,5,5,6)
    (6,6,6,7)   (12,7,8,8)  (11,12,7,9).

These examples disprove the principle "one may always align every shared common sector first", even with arbitrary real nonnegative masses. They do not contradict the earlier two-root matching theorem, which explicitly realizes all common diagonal signatures, or full continuous feasibility of the original polygon. In particular no inference from failure of the bounded anchored kernel to unrestricted fan-marginal infeasibility is valid.

## 5. Native exact geometry

verify.py constructs all actual eligible cells and strict physical fan signatures from the original line graph by exact rational determinants and oriented face walking. It independently reconstructs each reduced W stock and obtains its physical eligible cells and signatures, then compares the complete residual signature sets in both directions (not just their counts). This covers 1321 kernel banks in the original 13-stock and two perturbed-parabola generic 17/20 stocks, 1035 strict vertex reductions, 350 distinct reduced polygons, 74401 residual signature instances, and 14025 total reduced vertex instances. It also exhausts every root subset of size 1–4 on the 13-stock for integer anchored feasibility by arbitrary-precision bitmask exact cover. All 13 one-root, 78 two-root, 286 three-root cases are affirmative; of 715 four-root cases precisely these two are negative. Both ordinary integer matching witnesses are produced from actual cells, all 13 rows of each residual bank are enumerated, and the forced unit rows and missing last rows are checked exactly. The impossibility argument itself is fractional and needs no numerical linear program. Other stocks/roots are not claimed to have only these anchoring failures.
