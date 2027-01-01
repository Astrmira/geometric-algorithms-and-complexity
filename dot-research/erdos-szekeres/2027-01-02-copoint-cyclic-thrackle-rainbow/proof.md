# Canonical crossing decompositions of odd phase codes, with constant-cost spectral filters

**Status: exact geometric/combinatorial theorem and precise application of the supplied convex-hull copying lemma.** It strengthens the generic rainbow-triple-plus-matching decomposition for actual cyclic phase intervals. No general Hall proof is claimed.

Let H be the cyclic vertices of a strictly convex polygon (an actual full hull in planar GP), partitioned into contiguous nonempty cyclic intervals G_j with at least three groups. Let S⊂H be an odd set of size s=2r+1≥3. In actual root phase geometry the additional size cap s≤m_x applies separately. Write t_j=|S∩G_j|.

## 1. A canonical convex thrackle for every chosen singleton

The phase condition t_j≤r for all j is equivalent to the following geometric property: for **every** p∈S one can decompose S into a rainbow triple containing p and r−1 disjoint cross-phase pairs, such that the convex hulls of all these pieces intersect pairwise. More strongly this is realized by a simple deterministic family of opposite-cycle matchings.

Remove p and order the remaining 2r selected labels cyclically, starting at any chosen seam; write them a_0,...,a_(2r−1). Pair a_i with a_(i+r) for i=0,...,r−1. This matching is independent of the seam up to cyclic relabeling. Every two matched segments have strictly alternating boundary endpoints, hence a proper interior crossing in the convex polygon.

Assume t_j≤r. Each matched pair joins different phases. Indeed in the original cyclic order of S the two endpoints have between them at least r−1 other selected vertices along each of the two circular arcs (removing p shortened at most one arc). If one original contiguous phase group contained both endpoints, its connected interval would contain the whole intervening arc in one of the two directions. It would therefore contain at least r+1 selected labels including the two endpoints, contradiction. The selected labels in p's own phase other than p have number t_(phase(p))−1≤r−1. No opposite pair has two of these (already cross-phase), so exactly that many of the r pairs meet p's phase. Hence at least one of the r pairs avoids p's phase. Choose any such pair to combine with p to form a rainbow triple. Every remaining pair segment crosses the edge of this triple that was one of the original matched pairs, and that edge is contained in the triple's convex hull. Every remaining pair also crosses every other remaining pair. The triple is nondegenerate by GP/strict convexity. Thus all piece convex hulls intersect pairwise.

The converse is immediate even without crossing: a rainbow triple and r−1 cross-phase pairs contribute at most r elements to any one phase group.

There is in fact a stronger exact failure statement for this canonical procedure: if some phase has t_j≥r+1, no choice of p produces a completely cross-phase opposite matching and a rainbow triple containing p. If p is outside that majority phase or its size exceeds r+1, the even remainder still has >r labels in it, so any perfect matching includes a same-phase pair. If its size is exactly r+1 and p belongs to that phase, the even remainder has r labels in it. Any matching with all cross-phase pairs then uses one of those labels in every pair, and no pair avoids p's phase, so a rainbow triple with p cannot be formed. These alternatives exhaust all p.

## 2. Exact number of canonical marked decompositions

For a permitted S and fixed p, the number of opposite pairs that can be promoted to the rainbow triple is exactly
  r+1−t_(phase(p)).
Thus the number of **marked canonical decompositions** (choice of removed p and promotion of one eligible pair) is
  C(S) = Σ_(p∈S) [r+1−t_(phase(p))]
       = (2r+1)(r+1) − Σ_j t_j² .
It is positive exactly on permitted odd S, and zero for rejected S under the canonical procedure defined in §1 (the displayed quadratic is asserted for the permitted case, not evaluated as the count on rejected S). Marked decompositions may have the same unmarked triple/pair partition; they are deliberately counted with their distinguished singleton. This offers a noncancelling cyclic alternative to an unrestricted Pfaffian expansion: sum only these canonical crossing matchings, with positive monomial weights, and its support still equals the whole phase-majority family across all eligible odd grades. No global independence is implied.

## 3. Use of the given Euclidean spectral prices

From OpenAI's *Euclidean geometry in the asymptotic spectrum of tensors*, Nov. 24, 2026 (Theorem "Euclidean prices", https://github.com/openai/math/blob/main/preprints/Euclidean-geometry-in-the-asymptotic-spectrum-of-tensors-November-24-2026/build/intro.tex), the shared-label diagonal on a planar piece A has price W(A)log₂ N for N labels, where W is semiperimeter (length for a segment). From the supplied *An exponential bound for sunflowers*, Lemma "Copying inside a convex hull" (https://github.com/openai/math/blob/main/preprints/An-exponential-bound-for-sunflowers-November-24-2026/build/plane.tex), coherent labels on source sites A may be copied at a site q∈conv A with fixed nonzero offset, net normalized cost at most w(A)log₂3, independent of alphabet. The coefficient-field conditions of the given copying lemma are retained.

For the canonical decomposition above, each piece may carry its own coherently shared independent control label. Any two piece convex hulls intersect; applying the already proved arbitrary relation at convex-hulls intersection gate lets us compare those labels at an actual common point for constant cost independent of alphabet, with cost at most [W(A)+W(B)]log₂3 before normalization. In particular we can enforce agreement among all r pieces by using the rainbow triangle as reference and comparing its label for equality with each of the other r−1 pair labels. Each successful test preserves all controls and returns a fixed nonzero offset; any failed test zeroes the term. Starting with independent shared labels on the r pieces, this yields exactly one common label across every selected hull vertex of S (assuming the same alphabet at every piece). Its total cost is at most
  log₂3 [ (r−1) W(triangle) + Σ_(remaining pairs) W(pair) ]
and the joint return is the product of the fixed offsets. For r=1 the single triangle already carries the common label and no comparisons are needed. Arbitrary predicates among pairs may likewise be applied at their own intersections with separate local temporary factors.

Pairwise piece intersection also gives an exact width-discount geometry: their projected intervals overlap in every direction, and adding each subsequent piece reduces the total mean-width sum by at least its overlap with any earlier piece. Since the crossings are proper, every pair of distinct nondegenerate pieces has a strictly positive width discount W(A)+W(B)−W(A∪B) (except the r=1 no-pair case). Hence W(S)≤ Σ W(piece), with strict inequality for r>1. The resulting independent-to-shared-label operation is **not** by itself the positive-surplus comparison used in the sunflower proof: on these pieces the union width is smaller, not larger, than the sum of widths. This direction of the inequality is important. It gives a concrete geometry-based shared-label filter and overlap discount for every allowed odd code, but does not establish any lower bound on the number of such codes across different roots.

## 4. Exact controls
Run `node check.js`. All cyclic interval partitions of hull sizes h=3..10 into at least three groups, every odd subset, and every possible distinguished p are exhaustively enumerated. The checker compares direct majority membership with the canonical pair matching, strict cyclic chord-crossing criterion, exact promotable rainbow-pair count for every p on every permitted subset, absence on rejected subsets, and the marked-count formula. No floating-point geometry is used. Expected exact counts are in control.json.

