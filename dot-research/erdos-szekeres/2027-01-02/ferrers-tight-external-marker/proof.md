# Arbitrarily interleaved F0-chain markers: exact Ferrers completion without increasing residual pair pressure

## Scope and result

Let A be any finite pure pair-consistent three-order stock. Let T be a nonempty external block whose a values are all above A, whose c values are all below A, and whose own a,c orders are opposite (T is an F0 chain). Its d-order may be interleaved arbitrarily among A's d values; no contiguous-zero-sum physical insertion is assumed. Retain the original relative orders of every old root. Let D12(A∪T) be the raw adjacent supply pair degree diagram of ordinary1 and ordinary2 over d cuts, with integer cells counted by raw compatibility. Define residual
  E(A,T)=|D12(A∪T)|−|T|.
Then there exists an enlarged F0-chain marker T' such that:
1. T's own two-color pair rank diagram is unchanged and its original root rank codes are unchanged; T' has one root for every cell of that diagram (Ferrers tight).
2. At every old A/T root d cut, both combined ordinary1 prefix rank and ordinary2 suffix rank are unchanged. One can additionally preserve any prescribed finite list of fixed d cuts for the marker rank functions.
3. E(A,T')≤E(A,T). Each inserted root increases the combined raw pair count by at most one.
4. If A has no coherent ordinary-color rainbow, neither A∪T nor A∪T' has one.

This is a pure ordinal construction with free placement of new marker roots, preserving all old relative coordinate orders. It is not a claim that arbitrary given real a,c,d coordinates of A,T can be retained with a prescribed numerical d value for the insertion and zero-sum satisfied. It addresses the external-chain residual route, not yet the inequality bounding this residual by a general A covering number.

## 1. Marker rank labels and Ferrers completion

Sort T by a increasing (c decreasing). Define for each marker root x the positive rank pair
  p(x)=longest ordinary1 chain ending at x,
  q(x)=longest ordinary2 chain starting at x.
Equivalently these are longest decreasing and increasing subsequences starting at x of the d-values in a-order. Distinct roots compare only in ordinary1 or ordinary2. Along ordinary1 the ending rank increases strictly; along ordinary2 the starting rank decreases strictly. Thus the rank pairs are injective.

The marker's own degree body D is exactly the down-closure of these rank pairs. Every pair code lies in the body's rectangle at its own d cut. Conversely suppose an integer cell (p,q) belongs to the body. There exist an ordinary1 p-chain ending at x and an ordinary2 q-chain starting at y with d_x≤d_y, by the compatible prefix/suffix rank conditions. If x=y, its code dominates both. Otherwise the pair x,y is ordinary1 or2 (only these colors exist). In the first case y's ending1 rank is at least p+1 and its starting2 rank at least q; in the latter x's starting2 rank is at least q+1 and its ending1 rank at least p. So some code dominates the cell, proving equality.

Use the missing-cell Ferrers filling construction. For p,q coordinates define the a-order as an extension of the reverse componentwise product order (both ranks decreasing), and the d-order as an extension of the order p increasing, q decreasing. The actual marker orders already satisfy these relations: if an earlier a root has both ranks weakly below a later root, neither possible ordinary comparison has the required strict rank inequality; if an earlier d root has p weakly above and q weakly below those of a later root, the same contradiction follows. Conversely any two such independent linear extensions on a set of distinct assigned codes force the correct strict rank comparisons on all pairs. For example an ordinary2 edge needs increasing a,d; if q did not decrease, the a-order requires p to decrease while the d-order requires p to increase, impossible. The ordinary1 case is dual. Thus actual chain ranks are upper bounded by the assigned codes.

Choose a missing cell (p,q) minimal in the ordinary product order among missing cells of D. Its nonzero immediate predecessors (p−1,q),(p,q−1) are present. Insert the new a and d ranks in permitted gaps of the two linear extensions without changing old orders. Old rank witnesses remain, and the just-proved upper bounds prevent their ranks from increasing. For the new root, the (p−1,q) point precedes it in d and follows in a, giving an ordinary1 predecessor. The (p,q−1) point follows it in both, giving an ordinary2 successor. Hence the new ranks are exactly p,q (trivial rank one when a predecessor is absent). The marker's body stays D because we added a code already in that downset. The number of missing cells decreases by one. We refine the choice of d gap next.

## 2. Preserve all prescribed finite old d cuts

For the old marker, let G_T(t) be its ordinary1 prefix rank at d≤t and H_T(t) its ordinary2 suffix rank at d≥t. Let D_p be the first d value at which G_T≥p and E_q the last d value at which H_T≥q. The target cell belongs to D, so D_p≤E_q. In fact D_p<E_q for a missing cell: equality would mean that the unique root at that value has ending1 rank exactly p and starting2 rank exactly q (rank jumps have unit size), and the code is already present.

The allowed d insertion interval is (L,U), where L is the maximum d of required predecessors (old code p_z≤p,q_z≥q, distinct from target), and U the minimum d of required successors (p_z≥p,q_z≤q). An empty set gives the corresponding infinite endpoint. The interval is nonempty by the product-order comparisons between any required predecessor and successor. Every predecessor has q_z≥q so d_z≤E_q; every successor has p_z≥p so d_z≥D_p. Thus L≤E_q and U≥D_p.

If (L,U) meets the open interval (D_p,E_q), insert there, avoiding all fixed cut coordinates. Any old cut at or after the new point already has G_T≥p; any old cut at or before it has H_T≥q. Hence marker rank profiles cannot increase at any such cut, and old roots/ranks are unchanged.

The only remaining positions are a contact at U=D_p or at L=E_q (since D_p<E_q). If U=D_p, choose the new d just below D_p, after every prescribed fixed cut strictly below D_p and still within the allowed interval. Since only finitely many cuts are fixed, such a gap exists. Its effect on the marker prefix rank can be confined to this subinterval with no fixed cut: every fixed cut at or after D_p already has G_T≥p. Its suffix rank at any earlier fixed cut is protected because E_q>D_p. If L=E_q, choose just above E_q before all fixed cuts strictly above E_q, the exact dual argument. Include every old A and T root d coordinate among the prescribed cuts. This proves exact preservation at these cuts. It does not claim unchanged profiles at every real point between fixed cuts; in a contact case a rank jump can shift within a sufficiently small empty gap.

All a-order choices above can be made independently inside T's existing block, so all A/T comparisons in a,c remain as required (new marker root above A in a and below in c).

## 3. Combined supplier ranks at old cuts are unchanged

For X=A∪T, every ordinary1 chain crossing the two blocks moves from T to A, since all T c are smaller. Its d increases. At any old cut b the exact full prefix rank is the maximum of the pure T prefix rank, the pure A prefix rank, and, for each possible first A root y with d_y≤b,
  G_T(d_y) + longest ordinary1 chain of A starting at y and ending with d≤b.
The marker cut d_y is strict because stages are globally injective and y∈A. Every expression is attainable by concatenation, and every crossing chain has such a first A root. All G_T values at A roots and b are preserved by section 2, and A is unchanged. Therefore the combined prefix rank is unchanged at every old root cut b.

For ordinary2 any cross-block chain moves from A to T. The exact suffix analogue is the maximum of pure ranks and, for each possible last A root y with d_y≥b,
  longest ordinary2 A chain ending at y and starting with d≥b + H_T(d_y).
All its terms are likewise preserved. This proves both combined supplier-rank claims without requiring the marker to occupy one contiguous d interval.

## 4. Only one new possible integer pair cell per insertion

The raw pair degree body is the union of integer rectangles [G_X(t)]×[H_X(t)] over cuts t; it suffices to use cuts at actual roots (between roots the prefix rank is that at the preceding root and suffix rank that at the following, so their rectangle is contained in one at an endpoint). Thus every old rectangle is exactly unchanged after insertion.

Let the new root be in the gap between two consecutive old roots of the *combined* stock (or an exterior gap). Write G^- for the old prefix rank at the preceding root, H^+ for old suffix rank at the following root, treating an absent side as zero. At the new root full ranks G',H' satisfy
  G^-≤G'≤G^-+1,   H^+≤H'≤H^++1
since a single added root can increase each rank by at most one. If a following root exists, the new G' is at most its prefix rank, unchanged by section 3, so the old rectangle at that following root covers [G']×[H^+]. If none exists H^+=0 and this claim is vacuous. Dually the old rectangle at the preceding root covers [G^-]×[H'], or G^-=0 if absent. These two old-covered parts cover the new rectangle except possibly its top-right unit cell, because each difference is at most one. Therefore the combined pair body gains at most one integer cell. The marker gains exactly one root. Hence E(A,T) is nonincreasing under this insertion.

Iterate until every original downset cell has a marker root, adding new roots to the prescribed finite cut list at each step. The final marker is tight, the marker body is unchanged, and its residual does not increase.

## 5. Coherent triangles

All cross pairs A/T are ordinary1 or ordinary2 because a,c orders oppose. Pairs within T also have only these ordinary colors. A coherent triangle using a marker point must therefore have two A roots x→y in ordinary0 and one marker root t. The coherent cyclic order would require y→t ordinary1, t→x ordinary2. But ordinary1 across A/T can only go T→A, while ordinary2 can only go A→T, by the c and a orders respectively. These two required edges are impossible. Thus an external F0 chain above a no-coherent A preserves the no-coherent property for arbitrary third-stage interleaving, before and after completion.

This proves an exact reduction of the external-marker residual minimization to Ferrers-tight markers. It does not assume or establish that all such residuals exceed a given chain-cover palette size; that remains a separate proof obligation.

## 6. Strengthening: the combined pair body is exactly unchanged

For the particular placement rule in section 2, the possible one-cell increase of section 4 is in fact zero. If the new d lies strictly between D_p and E_q, both marker prefix and suffix ranks are already large enough also at that new cut (the old marker had rank≥p and≥q there). Thus the two combined supplier formulas of section 3 leave both full ranks at that cut unchanged, in addition to every old cut.

If the placement was forced just before D_p, its marker suffix rank at the new cut is unchanged, because that cut is before E_q and the old suffix already has rank≥q. All marker values at A cuts stay fixed. Consequently the combined ordinary2 suffix at the new cut is exactly its old value H^+, by the same suffix splice formula. As the next old root retains its full prefix rank at least G', its old rectangle already covers [G']×[H^+], the **entire** new rectangle. There is always a next root in this forced-before case, namely D_p eventually (the placement was immediately before it relative to the fixed old cuts). Dually in the forced-after-E_q case the marker and combined prefix at the new cut are unchanged, and the preceding old root covers the entire new rectangle. Thus no new cell is created in any of the three cases. All old rectangles were unchanged. The combined body is exactly preserved.

Hence the completed Ferrers-tight marker satisfies
  D12(A∪T')=D12(A∪T),   E(A,T')=E(A,T)−(|T'|−|T|).
This stronger identity is valid for the stated controlled placement rule, not for arbitrary hole insertion. The rank-profile proof allows inserting in a tiny interval adjacent to an old jump, but still does not promise continuous profiles at all real thresholds are identical.

The deterministic exact replay check.js/expected.json confirms 320 arbitrary-marker trials with 600 actual missing-cell insertions, including 147 interior placements, 212 forced-before and 241 forced-after jump placements, 8,339 old marker cut checks and 8,339 combined old root cut checks. Every one of the 600 insertions has combined pair-body gain zero; the residual decreases strictly by one at each. In 248 trials where the old A had no coherent triangle, no coherent triangle is created. The largest completed tight marker has 21 cells. All code ranks, missing-cell predecessors and new/old combined bodies are checked directly, not merely their final inequality.
