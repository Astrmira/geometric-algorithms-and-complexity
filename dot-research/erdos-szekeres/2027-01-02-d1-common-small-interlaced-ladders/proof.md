# Common-small coupled interlaced ladders give an independent vacancy obstruction

Scope genuine planar GP d1 sectors, arbitrary a,b≥2 directional cup bounds and convex size K=a+b+s, s≥0. Use actual positive B-edge outgoing rank ideal O in [a]×[b], source rectangle [a]×[b−1], sink rectangle [a−1]×[b], common-small rectangle [a−1]×[b−1]. Source/sink augmented pools share isolated W labels. Prior independent work established the outer canonical ladders and separate distinct-start two-track bridge; this theorem finds a broad additional family of shared-type starts entirely inside the common-small rectangle. A1 independently found the canonical diagonal-shift maximum E case (2027-01-01); the arbitrary interval and skip extension below strengthen it.

Let D be any interior downset in [a−2]×[b−2], treated as a common-small type with zero-padded top row and rightmost column. Let A=a−1,B=b−1. Write d_c for its row widths (bottom first), d'_u column heights. Define

  Low(D) = D ∪ (D+(1,0)) ∪ (D+(0,1)) ∪ ([A]×{1}) ∪ ({1}×[B]),
  High(D) = (D+(1,1)) ∪ ([A]×{1}) ∪ ({1}×[B]).

All sets lie in [A]×[B]; Low and High are downsets, Low⊆High. Let E be ANY downset in this interval. The exact equivalent inequalities are e_c≥d_c+1 for every row, e'_u≥d'_u+1 every column, together with e_(c+1)≤d_c+1 for c<B and e'_(u+1)≤d'_u+1 for u<A. The lower condition is exactly including both one-axis extensions and the first row/column; the upper condition is exactly the interior of E shifting diagonally down into D. Thus there can be multiple admissible E for a single D, not only the maximal E.

Suppose actual S_E and V_E both exist (their common augmented type E is occupied on both sides and not shared isolated Z), and actual S_D and V_D exist with an actual negative C-track of r_D≥2 labels from S_D to V_D. Equal-type S_E,V_E necessarily have a directed C edge S_E→V_E: an actual B edge between equal outgoing types is impossible, and C edges from sources to sinks point in the stipulated direction.

## Two exact interlaced ladders

Starting E, replace its top row with the corresponding row of D, then its next row below, and so on until D. Every intermediate type is a downset: rows still from E are wider and lie below the replaced rows from D, while each family is individually monotone. Every replacement is strict because e_c>d_c. In successive difference blocks, the first removed row c has u-coordinate interval [d_c+1,e_c]; the next lower row c−1 has minimum u=d_(c−1)+1 ≥ e_c. Therefore any actual B edges along this sequence have first-rank u coordinates weakly increasing, forcing each turn to be a strict cap (an outgoing B cup would require strictly decreasing u). When arbitrary intermediate augmented S slots are absent, skip them; each new difference block is a union of old consecutive blocks, retaining max previous u≤min next u. With k_S missing internal slots, real B-cap length B−k_S from S_E to S_D.

Transpose the construction, reducing columns right to left. This gives real B-cup length A−k_V from V_E to V_D, with k_V missing internal augmented sink slots. Intermediate labels can be genuine source/sink or isolated W; the augmented pools are B-only, so nested rank separation orders them correctly. Crucially all these slots are common-small, regardless of full outer occupancy. The endpoint actual copies E,D are stipulated nonisolated.

Joining S_E cap to S_D, then the negative C-track to V_D, gives a strict cap (positive slopes then negative; all consecutive negative edges form cap by d1). Joining the C edge S_E→V_E to the B cup V_E→V_D gives strict cup (negative then positive slopes). Both chains have common strict-x endpoints S_E and V_D and lie on strictly opposite sides of their chord, so all internal labels distinct. Their union is a genuine convex polygon with exactly

  (B−k_S)+(r_D−1)+1+(A−k_V) = a+b+r_D−2−k_S−k_V

vertices. Consequently a stock with χ≤a+b+s requires k_S+k_V≥r_D−2−s for every such E with actual endpoints. This applies without any outer W label and uses only common-small vacancy slots. No geometric converse claimed.

## Corollaries and debt-only obstruction

At zero surplus, any actual middle M_D with both same-type endpoints, D interior, and full common-small augmented occupancies/no common-small isolated labels is impossible, by E=High(D). This owes no charge to missing outer-exclusive source/sink slots. In particular in central a=b3, D empty or singleton is ruled out under these assumptions; the other four 2×2 common-small ideals may remain.

A1's abstract all-interlaced outer-debt overage family deletes outer-exclusive source/sink slots but retains every common-small slot and all middle types. This theorem excludes real realization immediately when a,b≥3, despite abstract outer debt satisfaction. This does not independently prove that abstract family's all-debt properties (A1's separate note).

Another explicit central abstract mask a=b3: missing augmented S rows (3,0) and (2,1), missing augmented V column heights (3,0), no shared isolated Z; actual M types empty and one cell, outer W corresponding to these types by full 3×3 diagonal shift. Mask tuple (75927,1015,0,3,20480), standard increasing integer ideal enumeration. Its canonical outer debt can be satisfied; nevertheless one-cell D and E=2×2 square have actual S_E,V_E and row ladder E→horizontal domino→D, column ladder E→vertical domino→D. None of these slots missing. Same-type S_D→M_D→V_D gives real seven-point convex contradiction. This is exactly the F3 arbitrary-start witness (types S7→S4→S1 and V7→V2→V1) behind the initial exact δ3 screen exclusion. The occupancy counterprofile is explicitly ABSTRACT and never asserted actual.

Independent exact interval/skip controls verify both equivalent descriptions for all A,B≤6, downset intermediates, strict differences, every subset of skipped internal slots and both monotonic rank bounds. The analytic proof carries the finite combinatorial calculations into true planar geometry.
