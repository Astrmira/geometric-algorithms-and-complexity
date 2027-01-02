# Descending path grid-boundary repair with at most two reverse changes

## Scope

Use the descending-width, increasing-cut path model of the companion reverse-mixed-bank theorem: actual general-position doubles D_0,...,D_r, successive distinct increasing cuts decrease one middle width from h_j to l_j, exactly the neighboring canonical row holes incident to each path double, complete column bank, first-edge cup/cap ranks <=p,q, no convex (p+q)-gon. The maximal consecutive blocks are [a,b]; their endpoints and inner/outer labels use A_j(D)=first j rows W(D) followed by D's remaining rows. We write a block's local sequence E_0,...,E_s, s=b-a+1. A missing middle has neither inner nor outer preimage occupied. As in the local vacancy graph, a missing middle differing in exactly two coordinates of a central double's two canonical holes is a legitimate right-neighbor resource.

Recall block connector R=A_{b+1}(E_s) → L=A_{a-1}(E_0) is actual, strictly nested, with real rank row z∈[a,b+1]. Its rank U lies in [L_z+1,R_z]. The rank-selected block double is E_{z-a}. Upper reverse bank lowers coordinates b,...,z and lower reverse bank lowers z-1,...,a using A_{b+1},A_{a-1}, respectively. All mixed row-only labels are actual under the no-outside obstruction condition of the companion theorem. But at a=1 the lower-bank labels are inner preimages, and at b+1=q the upper-bank labels are outer preimages, not guaranteed merely by available rows.

**Theorem (two-change boundary repair).**

* Top grid boundary a=1 and true connector row z<=3: if the selected upper reverse bank's required labels are actual, the descending block either has a genuine local missing-middle resource on its two first cuts, or has a true (s+1)-edge cap window between A_{b+1} and A_0 of the selected E_{z-1}, or gives an immediate forbidden polygon. For z=1,2 there is no nontrivial inner mixed-preimage requirement at all. The z=3 result uses the explicit no-outside-hole condition on its two-cut mixed shapes below.
* Bottom grid boundary b+1=q and true connector row z>=q-2: if the selected lower reverse bank's required labels are actual, the same alternative holds at the bottom's final two cuts, with real cap window between A_q and A_{a-1} of E_{z-a}. For z=q,q-1 there is no nontrivial outer mixed-preimage requirement. The z=q-2 result uses the same explicit no-outside-hole condition on its two-cut mixed shapes.

The actual bank assumption on the **opposite** side is indispensable to the proof. For example if a block touches both grid boundaries and both selected reverse banks need absent mixed preimages, these statements do not assume either magically exists. A boundary side requiring >=3 reverse changes is not settled here. The no-outside-hole condition is automatic when the path provides all row holes; otherwise we explicitly require the relevant mixed shapes in the forcing chains to support no outside hole. This is a partial boundary theorem, not general boundary or mixed-direction closure.

## 1. Facts and actual partial-window semantics

On an actual directed edge, its true rank cell is in earlier ideal minus later; strict containment forces the actual x-order. Along two successive real edges if U ranges are weakly nondecreasing the turn must be a strict cap. On a first-edge rank U chain the upper/lower canonical intervals are as in the reverse-mixed bank proof. We do not infer x-order from incomparable ideals, except by excluding the opposite actual order via a geometric cap or using a known order and containment.

If A_j(X)=A_k(Y) with j≠k, their widths differ strictly at both cuts, and same-cut sharing requires agreement everywhere off that cut. All ideals sharing a fixed row hole are comparable. It follows in the mixed shapes below that the two local incident holes cannot be supported (incomparability), and any other path hole is excluded by choosing its endpoint with the same coordinate at its cut, ruling out distinct-cut sharing, and noting at least one off-cut coordinate differs, ruling out same-cut sharing. With the explicit no-outside condition, all their intermediate canonical row labels are occupied. None can be a double (complete columns and rows would be a forbidden polygon).

One-cell hybrid fact: if F=E plus one cell at row v, W(E),F actual, E's canonical row prefix through A_v(E) and F's canonical row suffix from A_{v-1}(F) both actual, they form the hybrid q-cap. Together with the actual p-cup from the complete column bank it is forbidden. Thus an ascending unit-cell chain of no-hole middle types each with exactly one preimage cannot have an outer-only to inner-only transition. We repeatedly apply this only to actual preimages.

An actual cap window from A_{b+1}(E_i) to A_{a-1}(E_i) with s+1 edges and the same end rank joins repairs that entire block for E_i, even if E_i is an endpoint with a second, outside block hole. We do NOT assume this outside hole repaired. If E_i is internal, its two incident holes lie in this block and all outside canonical prefix/suffix are actual, giving immediate contradiction. For endpoint windows we retain the true partial cap and use the previous nonconsecutive block gluing (Section 4 below).

## 2. Top boundary a=1, rank row 1, 2, or 3

For z=1 select E_0; the lower bank is empty. For z=2 select E_1; the lower bank consists just of its two actual endpoint inner labels E_0,E_1. Therefore in both cases the assumed actual upper reverse bank and the true connector give the ordinary rank-selected cap window with no unknown inner mixed preimage.

Now z=3, so s>=2. Put D0=E_0, D1=E_1, D2=E_2 and denote their first two widths by

    D0=(h_1,h_2,...), D1=(l_1,h_2,...), D2=(l_1,l_2,...).

Since this is a valid descending block, l_1>=h_2. All later row widths of these three agree. The true connector R→L=D0 is in row 3, U in [h_3+1,l_2+1] when row 3 is active, with the indicated fixed exterior lower bound otherwise (d_3+1; at q=3 it is 1). Only its upper bound l_2+1 is needed below; the standard upper reverse bank already fits its lower bound.

Let G be D0 with row 2 lowered to l_2. It is incomparable to D1, and differs exactly in rows 1,2 (both D1 canonical hole cuts). More generally for integer w from l_2 through h_2-1 let G_w be D0 with row 2=w. These shapes are valid, strict mixed relative to D1, and all other path holes are excluded by the row-sharing argument of Section 1 (later cuts retain their high endpoint width, but their earlier coordinates would differ). Require no outside hole on these strict mixed shapes. If any G_w is genuinely missing, it is a true local resource adjacent to D1. If G has its inner preimage actual, the lower reverse bank D0→G→D2 is an actual cap (U intervals [l_2+1,h_2], [l_1+1,h_1]), so repair is complete. Otherwise, absent a genuine missing resource, G is outer-only. Along the ascending unit-cell chain G_w every strict G_w has exactly one preimage, and the hybrid obstruction forces them all outer-only. In particular W(G') is actual for G'=G_{h_2-1}, which is D0 minus one cell in row 2.

Still assuming no resource, set C=A_1(D2). This is an actual row label because D2's incident holes are cuts 2,3 when both exist, not 1. If the block ends at D2, its other possible hole is still beyond the block. There are two actual possible orders of L=D0 and C (incomparable):

* If L precedes C, the true rank of L→C lies only in row 2 strip [l_2+1,h_2]. The following canonical C→D2 has U>=l_1+1>=h_2+1. Use the actual upper reverse bank of D2 up to R, the true R→L connector, then L→C→D2. Its first join at L is a cap because connector U<=l_2+1. The window length is (b-2)+1+2=b+1=s+1. This is the required window A_{b+1}(D2)→D2, with no nonexistent inner G. The real upper prefix fits the standard interval; the lower endpoint is the actual D2. This may be a partial cap if D2 is a block endpoint with another outside hole; no contradiction from that outside hole is assumed.
* Otherwise C precedes L. Set C'=A_1(G'), actual since G' supports no hole, and C' contains or equals C. Thus C' also precedes L. Set B=A_2(D0), actual (D0's incident hole here is cut 1 only, so not cut 2), and H=A_3(G'), actual (outer W(G') at q=3, already known actual). The real edges H→B→C'→L have U intervals
      [d_3+1,h_2], [h_2,h_1+1], [h_1+1,p].
  The first two follow by their strict one-row inclusion differences, and the last from actual order and C'\L consisting only of row 1 cells of column>=h_1+1. Here d_3 is the common third width of D0,G' (zero at q=3). The intervals are nondecreasing. Prepend the complete actual G' canonical prefix from W(G') to H (q-3 edges, empty for q=3); its last U<=d_3+1 when present. This gives a genuine q-cap W(G')→D0. They differ by the one-cell interior addition G'⊂D0, so the complete column bank supplies the true hybrid p-cup, contradiction. There is no dependence on repairing any outside hole of D2 in this contradiction.

Thus the top boundary low-rank subcase is resolved exactly as stated.

## 3. Bottom boundary b=q-1, rank row q, q-1, or q-2

For z=q select E_s, the upper bank empty; for z=q-1 select E_{s-1}, the upper bank is just the actual outer labels W(E_{s-1}),W(E_s). With the opposite lower bank actual these give the ordinary block repair without additional mixed outer preimages.

Now z=b-1=q-2 (s>=2). Put D=E_{s-2}, M=E_{s-1}, N=E_s. Their final two active widths are respectively

    D=(...,h_{b-1},h_b,0),
    M=(...,l_{b-1},h_b,0),
    N=(...,l_{b-1},l_b,0).

Validity gives l_{b-1}>=h_b. The real connector R=W(N)→L=A_{a-1}(E_0) has row b-1, U>=h_{b-1}+1, with the standard upper bound fitting the actual lower reverse bank.

Let G be N with row b-1 raised to h_{b-1}. It is incomparable to M and differs in just the two final incident hole cuts b-1,b. For w=l_{b-1}+1,...,h_{b-1}, let G_w be N with row b-1=w. All are valid strict mixed, support neither of M's holes and no other path holes by the same coordinate-at-other-cut argument; require no outside hole on these mixed shapes. A genuine missing G_w is a true middle resource adjacent to M. If G's outer preimage is actual, the upper reverse bank W(D)→W(G)→W(N) is a cap and the repair is ordinary. Otherwise (no resource) G is inner-only. The ascending one-cell chain G_w cannot pass outer→inner, and its last (G) is inner-only. Hence every earlier G_w is inner-only as well. In particular G'=G_{l_{b-1}+1}=N plus one cell in row b-1 has its actual inner point.

Set B=A_b(D), actual (D's local incident cuts are b-2,b-1, not b; if block begins at D, its earlier possible hole is outside). Consider actual order of B and R=W(N):

* If B precedes R, use W(D)→B→R. The first edge is canonical row q, U<=h_b+1<=l_{b-1}+1. The second edge's rank lies solely in row b strip [l_{b-1}+2,h_{b-1}+1], because B\R consists of that strip. Then join R→L with connector U>=h_{b-1}+1, and the assumed actual lower reverse bank for D. This gives the true s+1 edge window W(D)→A_{a-1}(D), even if D is an endpoint with a still-unrepaired outside hole.
* Otherwise R precedes B. Define B'=A_b(G'), actual and contained in B or equal, so R precedes B'. Set C=A_{b-1}(N), actual (N's local incident hole is cut b, not b-1), H=A_{b-2}(G'), actual (inner G' if b-2=0, already actual). The three real edges R→B'→C→H have U ranges
      [1,l_b+1], [l_b+1,l_{b-1}+2], [l_{b-1}+2,d_{b-2}+1].
  The first follows from the known order and R\B' consisting only of row q cells, the latter two from their strict one-row inclusions. If b-2=0 the last upper bound is p rather than a fictitious d_0+1. Append the complete G' canonical suffix from H to G' (b-2 edges), whose first U>=d_{b-2}+1 when present. We obtain a genuine q-cap W(N)→G'. Since N⊂G' differs by one cell, the complete column bank supplies the actual hybrid p-cup. Contradiction.

This is the bottom boundary subcase, with no reliance on an unproved reflection of incoming/outgoing labels.

## 4. How these alternatives compose

For any descending path family, if one of the proved boundary alternatives supplies a genuine missing middle at central D_i, it differs in exactly the two adjacent incident coordinates, so matches D_i directly in the local vacancy graph. Assign all earlier D_k to H_{k+1}, all later to H_k; this uses all r holes exactly once in addition to that resource. This is the same explicit path SDR, independent of the other changes or block directions.

Otherwise, when every block's chosen connector branch is covered by actual mixed-bank assumptions or these boundary repairs, each yields a true window cap at its selected double with the standard boundary U joins. An internal selected double gives a forbidden full q-cap. Thus each surviving block selects its left or right endpoint. First must select right, last left. For the resulting adjacent right/left blocks, their cut windows are separated by at least one cut (maximal consecutive blocks). Their common endpoint double has just the two incident missing cuts inside the respective repaired windows. Between the two caps, the canonical A_{c-1}→...→A_{b+1} chain is actual where c>=b+2 is the next block start; if c=b+2 they meet at the same actual label. At that meeting, the upper repair's last U<=d_{c-1}+1 and the lower repair's first U>=d_{b+1}+1, using the same value when the meeting is one label; otherwise each fits the intervening canonical edge interval. For the top-boundary repair, the only possible endpoint selection with z<=3 on a length>=2 block is z=s+1 (right); its cap starts with the ordinary upper-bank interval or, if that bank is empty, connector low at the uppermost row, exactly preserving the upper join. Its lower endpoint is grid 0. The bottom-boundary repair has the dual property: if it selects the left endpoint (z=a), its final edge is in the ordinary lower bank or high connector at the lowest cut, preserving the lower join, while the upper endpoint is grid q. Hence the new bypasses introduce no extra join requirement at the intervening canonical segment. The entire path splices with actual outer canonical prefix/suffix, keeps the original q edge count, and contradicts the complete column p-cup. This proves composability within the explicitly covered branches, not that every boundary connector satisfies them.

## Exact controls

The verifier enumerates descending path banks on 30 grids p=2..7,q=3..7 and covers both top and bottom two-coordinate mixed chains, checks every such shape's no-path-hole status, all one-row/conditioned true-order differences in the bypass and forcing paths, their cap rank intervals and hybrid cup intervals, and exact q/window edge counts. Genuine integral full Pascal stocks in p=2..5,q=3..5 are independent true determinant/rank controls: choose the actual connector row and actual order of L,C or B,R, then verify the selected bypass or alternative cap and the appropriate cup. They contain all preimages and intentionally admit convex p+q; this checks the conditional branches physically without pretending any missing preimage is a physical point. No claim regarding untreated connector rows is made from these controls.

Run `node verify.js`; compare stdout against `results.json`.
