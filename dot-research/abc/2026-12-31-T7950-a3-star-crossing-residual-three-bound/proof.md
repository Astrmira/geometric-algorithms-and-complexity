# A3: an arbitrary-degree one-hub crossing residual has coefficient 3

Let R be the residual edge set of a feasible F+R all-ordered-demand solution on a strictly convex planar stock. F includes every forced nearest tie. Suppose there is one original residual chord f=uv such that removing it leaves a pairwise noncrossing residual set R_L. Equivalently all proper residual crossings have a common original chord (the crossing graph is one star plus isolated vertices; the hub can have arbitrarily many leaves). Write W_L=w(R_L), W=|f|+W_L. Then

    C−W₀ ≤ 3 W.

More precise constructive bounds are given below. This is independent of the size or degree of the star. It genuinely extends the matching-component result to unbounded crossing degree, but no sharpness or unrestricted multi-residual constant is asserted.

## Leaf-first exchange, not a full-face Delaunay replacement

Remove the forced edges and temporarily remove the one hub f. Mark every originally unpaid row at one original serving edge, with fixed source. Keep the marks belonging to f aside. The other original edges R_L form a plane set. Use visible witness shortening from chapter 19-length (as proved in the earlier plane-residual packet) to turn them into a plane **admissible** marked graph L′. Every source bundle remains intact and only shortens. For each original leaf length λ, its final marked helpers either coincide on one edge of length ≤λ, or are two separate edges with squared lengths summing to ≤λ². Total W′=w(L′)≤√2 W_L. Coalescing coincident chords is allowed while preserving origin marks.

These admissible edges form a convex-face dissection. Now examine the old geometric segment f against L′, not merely against the original leaves. There are three cases.

### No crossing

Insert f itself with its original marks; its chord is compatible with the dissection. If it fails admissibility, the usual visible shortening in this fixed admissible dissection splits it at most once into source bundles of total ≤√2|f|. Keep L′ fixed. This gives cost ≤√2W.

### Two or more crossings: only first and last paid sides are needed

Let e_u be the first L′ chord crossed by f from u, and e_v the first from v. Let their crossing points on f be O_u,O_v in that order. For a mark from u to target t formerly improved by v, one endpoint of e_u improves u. Indeed if t is across e_u from u, use its admissibility directly at u; if t and u are on the same open arc relative to e_u, use admissibility at v, which was closer to t than u. A target equal to an endpoint of e_u is immediate. The same reasoning applies to marks from v and e_v.

Thus replace the hub marks by at most two spokes from u to the endpoints of e_u, and two from v to the endpoints of e_v, choosing only serving spokes. These spokes lie in their respective first convex end faces of the fixed dissection, so are visible and do not cross fixed edges or each other. The end faces are distinct because f traverses at least one dividing side. Both new spoke bundles are single-source; subsequent visible shortening with L′ fixed costs no more. This is crucial: no all-vertices triangulation of either face is used, so the recently demonstrated unbounded Delaunay-local-helper issue does not apply.

By following the first crossed side,

    sum of the two u-spoke lengths ≤ 2|uO_u|+|e_u|,
    sum of the two v-spoke lengths ≤ 2|vO_v|+|e_v|.

Since O_u precedes O_v, their distance-from-endpoint terms sum to ≤2|f|. With e_u≠e_v, their side lengths sum to ≤W′. This yields

    C−W₀ ≤ W′+2|f|+|e_u|+|e_v|
          ≤ 2|f|+2√2 W_L ≤ 2√2 W.

It is not necessary to pay for the other crossed sides again, regardless of how many there are.

### Exactly one crossing: use the paired-crossing local exchange

Let e be the only L′ chord crossing f. All other L′ chords cross neither e nor f. Apply the four-endpoint crossing-pair witness/perimeter replacement (the preceding matching packet) to the marked edges e and f, keeping all other L′ chords fixed: if a witness is an opposite endpoint use its two spokes, otherwise use the necessary perimeter sides. The quadrilateral compatibility proof applies, and subsequent visible shortening can stay inside the fixed admissible dissection of the other L′ edges. Its cost is bounded by

    W′−|e|+2√2(|e|+|f|)
      = 2√2|f|+W′+(2√2−1)|e|.

This expression has a sharper bound than separately using W′≤√2W_L and |e|≤W_L. Pick any original leaf whose source mark reached e (unused edges are absent from L′). Let its original length be λ. In the original-origin accounting of W′, that leaf contributes the length x=|e| and at most one other descendant of length y≥0, with x²+y²≤λ². (If both original bundles stayed on e, set y=0.) Other leaves contribute at most √2 each. Coincident edges or duplicate origins can be overcounted by that accounting. Thus the selected leaf's **entire** charge after replacing e is at most

    2√2 x+y ≤ sqrt(8+1) λ = 3λ,

and the other leaves still cost at most √2 per original length. The hub costs at most 2√2|f|≤3|f|. Therefore the total is ≤3W, finishing the theorem.

After all cases all marked chords are admissible (with the fixed admissible sides respected), hence restore every F edge. The construction works even when the original hub or leaves cross forced edges, and regardless of their count.

## A further parameterized corollary

If the residual crossing graph has a known vertex cover H of t original chords, remove H first. Shorten the remaining plane set to an admissible marked graph and reinsert the t omitted original mark bundles one at a time. At a step the old marked graph is plane admissible; the above no-cross / first-last / exactly-one-pair exchange gives the coarse update W_new≤2√2(W_old+|new f|) without tracking original leaf origins. Hence

    C−W₀ ≤ √2 (2√2)^t W.

For t=1 the sharper coefficient 3 just proved applies. This is an explicit crossing-cover parameter rather than a uniform bound for arbitrary crossing-connected components. In particular the one-hub argument may not be applied independently to many stars after a global shortening: shortened edges can change which hubs they cross. The stated sequential insertion corollary is safe for many hubs.

## Controls

The independent verifier makes 9,006 actual one-hub residual trials on 1,501 integer convex stocks, with maximum physical hub crossing degree 10 and 30,091 original hub crossings in total. It assigns 234,411 real marks, applies 4,405 initial leaf transfers, checks each original leaf's exact squared bundle bound and distinguishes 1,463 no-cross, 3,595 one-cross, and 3,948 multiple-cross repaired states. It tests first and last crossing fractions exactly by integer determinants, 11,742 endpoint-mark transfers, both single-pair alternatives, and 512 final visible transfers. All 5,634 initially complete all-demand states finish fully plane and navigating. The ratio check is illustrative numeric; the proof of coefficients uses the exact analytic inequalities and not observed extrema. The separate six-site necessary residual-crossing stock is included.
