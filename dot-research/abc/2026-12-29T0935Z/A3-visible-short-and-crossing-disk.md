# A3 | What remains local even with arbitrary many interior stations

This note freezes two exact geometric structural lemmas and one counterexample to an overly strong Delaunay strategy. They are intermediate results on the genuinely open arbitrary-interior O(n) residual question following the O(n min(n,k)) bound. They do not establish the remaining upper bound or a superlinear total-ratio family.

## A. Every single source admits short F-compatible helpers simultaneously

**Theorem.** In the noncollinear unique-nearest planar strict all-ordered navigation model of the preceding A3 notes, let G be any feasible graph, F its compulsory nearest forest, B=sum_{e∈G\F}|e|>0, and A the unique short communicating core at threshold B. For every source x∈A, all its F-unpaid rows can be served **simultaneously** by a star of actual edges incident to x, each of length at most 2B, with no edge of this star crossing any F. The stars for different sources are not asserted to be mutually noncrossing.

This conclusion applies to any number of interior stations. It is stronger than merely finding a short responder without checking F compatibility and shows why a superlinear residual lower bound would require collective interactions among otherwise-short possible responses.

**Proof.** All exterior-source rows are already F-paid by the established short-core quotient. At x every unpaid row has a residual improving helper of length≤B. If such a segment crosses a long F attachment ray ab from a∈A to exterior b with b nearest a, rootward dominance makes a improve the row and the nearest crossing inequality gives |xa|<|xy|. Iterate until avoiding every long ray. The resulting actual improving helper y remains in A and has length≤B.

Let Q be *all* actual core stations at distance≤2B from x. Its convex hull lies in the closed radius-2B disk about x, so it contains no omitted real core station (any such would also satisfy the defining distance constraint). No exterior site lies in the core convex hull by the short-core branch-domination lemma, hence no exterior physical point is inside conv(Q). All the shortened actual helpers of all x's unpaid rows belong to Q.

Clip every forced segment to conv(Q). Complete real forced edges with both endpoints in Q are Gabriel (strict empty diameter disk follows from nearestness). For every other forced edge entering conv(Q), keep its portion as a geometric constraint using one or two artificial hull-boundary exits. No-three-collinear excludes an artificial exit through another actual vertex, tangent intersection or overlap along a hull side; F planarity excludes coincident artificial exits of different physical edges. Long exterior/exterior edges are outside the core hull altogether. The high-lift constraint lemma in the preceding A3 interior-parameter note permits these clipped segments with one or two artificial endpoints. Assign artificial exits sufficiently high lifts, all actual sites their true paraboloid lifts. The constrained triangulation minimizing integrated lift has convex folds across every non-clipped unconstrained edge and every complete Gabriel forced edge, even when there are arbitrary many actual interior sites, because the high-artificial nonflippable argument requires only one prescribed inward constraint at each artificial boundary vertex.

The key observation is that a shortened helper segment xy of length≤B **cannot properly cross a clipped short forced edge**. If a short forced edge ab of length≤B meets xy at p0, then

    |xa| ≤ |xp0|+|p0a| ≤ 2B,   |xb| ≤ |xp0|+|p0b| ≤ 2B.

Thus both actual endpoints belong to Q (a short F edge has both endpoints in the core). This is a *complete* Gabriel constraint, not a clipped one. Also xy avoids all long rays by the preceding shortening. Hence along xy the piecewise-affine lifted function is convex across every encountered fold. Subtract the actual target's linear scoring term. An improving actual endpoint y forces an immediate decrease from x along this chord; in the first incident triangle at least one adjacent actual vertex v improves, because the high artificial lifts cannot improve any row. If xy itself is an edge the same conclusion is direct. The entire argument uses a single chosen local Q triangulation for all unpaid rows at x, not a different triangulation for every target.

Discard artificial edges. Keep all actual improving neighbors at x in this triangulation; they form a star, all lengths≤2B by membership in Q, respecting every physical F segment. If Q has just two real vertices, the one needed helper is the actual segment; any F segment crossing it would be either long (already avoided) or a short edge with both actual endpoints in Q (impossible unless same pair). This covers the degenerate case. All assignments are strict.

**Implication and limit.** There is no "one local source must buy a far helper because the fixed nearest forest blocks all nearby options" obstruction under these hypotheses. A prospective lower ratio superlinear in n must instead force conflicts among many separately short feasible stars, or require incompatible alternative choices between sources. The lemma does not justify taking the union of those local triangulations: their regions can overlap and real edges selected by different stars can properly cross. A proof of a single globally plane graph with maximum added edge O(B) is still missing; it would imply the sought O(n) comparison.

## B. Two crossing helpers cannot both have private bad rows against one another

This geometric alternative is independent of nearestness, F, or convex position, and holds for arbitrary actual or external targets.

Let actual segments xy and uv cross properly. Say xy has a bad row against uv if in either direction one endpoint improves the other toward some target t, but neither u nor v improves that marked source toward t. Define uv bad against xy analogously. **Both bad-row conditions cannot hold simultaneously.** In particular for any assignment of target groups at both ends of the two segments, at least one whole segment's assigned groups can be served by replacing its original helper at each marked source with one of the opposite segment's endpoints (different targets may choose different endpoints).

Proof by the radical-axis identity: suppose row x→t is served by y while u,v fail, and row u→s served by v while x,y fail (rename the endpoints as needed). Define powers

    f(q)=||q−t||²−||x−t||²,
    g(q)=||q−s||²−||u−s||².

Then f(x)=0, f(y)<0, f(u),f(v)≥0; and g(u)=0,g(v)<0,g(x),g(y)≥0. Their difference f−g is affine. It is strictly negative throughout the relative interior of xy by the two endpoint signs, and strictly positive throughout the relative interior of uv. These open segments intersect, contradiction. This proof includes tied non-improvements without perturbing them. Since the contradiction holds for each potential pair of bad rows, at least one edge is replaceable by the opposite two endpoints for **every** row it serves.

**Delaunay-safe refinement.** If ab is any edge with an open empty disk through both endpoints (relative to the whole actual stock, or just the four endpoints in question), it always replaces any properly crossing helper xy via one of a,b. To prove, suppose x→t currently served by y but neither a,b improves. Let h be the empty disk's power and f the target-disk power as above. On a,b, h=0 and f≥0, so f−h≥0. On x,y, h≥0, f(x)=0 and f(y)<0, so f−h is strictly negative inside xy, contradicting the crossing. Thus one endpoint of the locally Delaunay diagonal of a convex quadrilateral is always an admissible replacement for the other diagonal's row. This gives a particularly succinct universal crossing alternative.

This lemma alone does not produce a bounded-weight planarization. Choosing which replaceable edge to delete and drawing all its replacement spokes may interfere with other edges; a sequence of replacements can increase helper lengths. It is not a proof of the open arbitrary-interior linear comparison.

## C. Ordinary Delaunay cannot by itself control the length of a row's improving neighbor

Even on just five strictly convex sites with unique nearest partners, a shortest improving helper can have length one while the only Delaunay improving neighbor has length M for arbitrarily large M.

Set M≥2, δ=1/(5M), and

    x=(0,0), v=(49/100,−δ), u=(1,0),
    w=(0,M), t=(3/5,M+1/M).

The strict cyclic convex order is x,v,u,t,w; the unique nearest pairs are x→v, v→x, u→v, and w↔t. The circle through x,v,w has center (h,M/2), where

    h=( (49/100)²+1/5+1/(25M²) ) / (98/100)
      =0.4490816...+0.040816.../M².

For u its signed circle power relative x is 1−2h>0 for M≥2. For t its circle power is (3/5)²−(6/5)h+1+1/M²>0. Thus xv w is a strictly empty triangle, present in every Delaunay triangulation. At x it spans the entire hull-adjacent angular wedge, so x's only Delaunay neighbors are v and w.

For actual target t, the squared distance difference from x for u is 1−2(3/5)=−1/5, hence u improves; the corresponding difference for v is

    (49/100)² − 2(49/100)(3/5) + 2/5 + 11/(25M²)
      = 0.0521 + 11/(25M²) > 0,

so v does not improve. w improves but has distance M from x. The actual shortest improving helper is u (length 1), since v is the only other pair shorter than M and fails. The Delaunay row-helper ratio is exactly M. This family refutes an unqualified constant stretch claim for single-row improving helpers of the global Delaunay triangulation; it is **not** a residual-cost counterexample to the monograph's all-convex constant theorem.

## Independent exact controls

The first replay independently enumerates geometries and actual feasible graphs (from targeted scale-separated branch banks and generic integer stocks) using the short-core checker. On 335 valid positive-residual banks it directly verifies, for all 3,170 F-unpaid directed rows, an actual core responder within radius 2B that properly crosses no forced edge. B is an exact integer upper budget of residual lengths, obtained via integer square-root ceilings, allowed as an upper parameter in the theorem. 12,354 exact eligible candidate checks are made. The geometric proof, not this finite search, establishes the theorem; prior constrained-lift replays already cover complete Gabriel folds and clipped high-high constraints. The largest measured squared helper/B-upper ratio was 21242610/21242881<1, which is only an empirical finite maximum and not an asserted stronger universal factor. The same replay checks the radical alternative directly on 13,429 pairs of properly crossing physical chords, using all actual targets and four additional fixed external query points, including equality failures: 372,886 actual directed target comparisons pass.

A separate independent integer coordinate/incircle replay scales the five-point family by 100M. At M=2,10,100,1000,10000 it verifies all strict hull triples and nearest uniqueness, enumerates the exact strict empty circumcircle triangles (DT faces), and confirms that x's only Delaunay improving neighbor for target t is w while the global shortest responder is u. The squared stretch values are precisely 4,100,10000,1000000,100000000. This is an independent finite audit of the analytic family, not an extrapolation.