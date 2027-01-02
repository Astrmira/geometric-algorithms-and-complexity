# High-port gap lemma and complete B-only deletion budget

This is an independent strengthening of b-only-port-budget-and-mixed-witness-order.md in the original zero-slack signed sector K=b+2. In particular the previous exceptional extra-cost pattern for the B-only deletion is eliminated. We also exclude a high K-only port in the same saturated height-row pattern. The remaining arbitrary K-only budget is not asserted closed.

Use full-stock exact incoming ideals, critical sources, K- and B-ports, and real threshold incidence from critical-source-ports-and-monotone-row-implications.md. Let a0 be the first x label. A Bport has actual h=b-1 and incoming I=(r,1); a Kport has a b-edge ordinary suffix cap and that same incoming second-column height one. Mixed roots have h=b-1 and a C successor.

## 1. General top-port gate

If an actual top label q (c(q)=K) has incoming second-column height one, its incoming cup2 witness has a last edge a->q, for some a not the first x label. Since I(q)'s second height is one, the cap maximum ending on that exact edge is one. Therefore every earlier t<a makes t,a,q a strict cup. In particular any original K-cap ending at q must have its source s **not earlier than a**. Otherwise s,a,q is a lower cup sharing its actual two extreme endpoints with that cap: adjoining a if absent yields K+1 convex vertices; if already present, its strict cap subsequence is directly contradicted. This gate holds for every incoming threshold neighbor a of q, whether K-critical or pure-B-critical, and even for an incoming cup2 edge considered independently of that classification.

A Bport q always has at least one such incoming a that is actually a fullheight root: the cap/cup last-edge proof prepends it to q's b-1 Bcap. A Kport q likewise gives an actual K-cap source a by prepending its b-edge ordinary suffix. In either instance a is nonfirst (an incoming two-edge cup needs an earlier label).

## 2. Eliminate the entire B-only extra-cost pattern

The previously proposed direct deletion of the first a0, all Bports, and every mixed root has size at most b+2. Each selected label other than possibly a0 has actual h=b-1. All full-stock labels of that height form a genuine ordinary cap in x order, have strictly increasing incoming cap cardinalities, and may collectively prepend any earlier label (see b-only-port-budget-and-mixed-witness-order.md, section 1).

Thus b+2 cost can occur only if a high Bport q (c=K, the unique high row) is selected and the selected h=b-1 labels occupy every low cap-rank row, except possibly row one when a0 has a different height. In either case their actual cap chain, with a0 prepended in the latter case, is a K-cap from a0 to q. (No other equal-height label can be later than q, since their cap chain would increase c above K.)

But the high Bport q has an actual incoming cup2 neighbor a which is nonfirst and fullheight b by section 1. Hence a0<a<q and triangle a0,a,q is cup. The displayed K-cap has endpoints exactly a0,q and omits a: its nonfirst members are all height b-1, whereas a has height b. Adjoin the genuine lower vertex a to the genuine upper cap, giving K+1 convex-position points. This contradicts the sector's true convex bound.

Consequently the simple deletion has actual cost at most b+1 even with a high Bport. If there are **no K-only ports** (all Kports are Bports), it kills every original maximal K-cap and pure b-Bcap by their second label when their source is nonfirst, and by the deletion of a0 when first. It kills every mixed rotated b-cup at its deleted root. The remainder therefore really has cap maximum <=K-1 and rotated cup maximum <=b-1, at the correct central cardinality budget. This completes that deletion subcase; no cover or Hall conjecture is required for it.

## 3. Ordinary cap obstruction used for a high K-only port

We give the required short ordinary geometric lemma explicitly, to avoid relying on a mistaken identification of ordinary cap length with Bheight.

**Lemma.** In a no-four-cup stock of true convex maximum at most K>=4, there cannot simultaneously be a K-cap C from p to q, an incoming (K-1)-cap A ending p, and an outgoing (K-1)-cap D starting q.

Use the ordinary universal L/R edge labels: L prepends to any cap from its right endpoint; R appends to any cap ending its left endpoint. Every edge admits at least one because otherwise a four-point cup exists. Say an ordinary K-cap from x to y is ordinarily laced if c_in(x)+c_out(y)>=K, with both maxima measured in vertices.

Two ordinarily laced interweaved K-caps p1..r1, p2..r2 with p1<p2<r1<r2 force convex K+1. Indeed if p2->r1 is L, then p1->p2 must be R (otherwise prepend to second K-cap). The middle triangle p1,p2,r1 cannot be cup without giving a lower vertex for the first K-cap. Thus concatenate an incoming cap ending p1, its R edge, the middle cap turn, and the L edge into an outgoing cap from r1. The total edge count is c_in(p1)-1+2+c_out(r1)-1>=K, impossible. If p2->r1 is R, then r1->r2 is L (otherwise append to the first K-cap), and the same argument uses the second cap. This is purely ordinary lacing, not the mixed B variant.

To prove the lemma, reflect the x-axis direction if needed (ordinary cup/cap and convexity preserved and L/R swapped), so p->q can be taken L. Let a be the last vertex of A before p and z the first vertex of C after p. Then replacing D's starting q by the edge p->q prepended to D gives a K-cap from p to D's right endpoint, ordinarily laced by the incoming cap A and the endpoint singleton. C itself is ordinarily laced by A and D.

If a->z is L, replace p in C by a, giving a K-cap from a to q, laced by D and its new source singleton. It interweaves strictly with the cap from p to D's right endpoint. Otherwise take the edge a->z as R and append z to A minus its terminal p, yielding an incoming (K-1)-cap at z. If z->q is L, prepend z to D, obtaining a laced K-cap interweaving with C. If z->q is R instead, append q to the just-constructed incoming cap at z, obtaining a K-cap ending q from the original source of A, laced by D. It interweaves with the cap from p to D's right endpoint. All four comparisons are at distinct labels except possibly interior cap endpoints not used in a joining turn, and K>=4 ensures each needed first/last vertex exists. The pair contradiction proves the lemma.

Attribution: this is the reflected actual-geometric ordinary laced-cup argument in J. Baek, On the Erdos–Tuza–Valtr Conjecture, arXiv:2206.04260v2, Lemmas 5.2–5.3. It is restated and proved here solely for the application below.

## 4. High Kport cannot have an incoming neighbor at c=K-1

A high Kport q has c(q)=K, I(q) second height one, and starts a genuine ordinary (K-1)-cap. If it had a threshold-adjacent critical source p of c(p)=K-1, the gate in section 1 forces every K-cap ending q to have source s>=p. But any K-cap source is a cap-only record and strictly before the earliest original top label (the established touching-cap lemma). Thus its incoming cardinality is <K and increases strictly along the order of these source records. Since p already has c=K-1, necessarily s=p. The lemma now applies to a K-cap from p to q, an incoming (K-1)-cap ending p by c(p), and q's outgoing (K-1)-cap. Contradiction.

Thus a high Kport has no incident critical root in the final low row r=K-2=b.

## 5. The same equal-height low saturation is impossible with a high K-only port

Suppose a high K-only port q exists. Its h<=b-2 since h=b is incompatible with incoming cup2 (prepend the latter's B last edge to the full Bcap by the no-four-cup rule), and h=b-1 would make it a Bport. Suppose the low h=b-1 labels occupy every low cap-rank row except possibly row one if a0 has a different height. Their genuine ordinary cap chain (prepend a0 if needed) is an ordinary (K-1)-cap from a0 to its final low endpoint p at c(p)=K-1. The high q follows p in x: if q preceded p then its B edge to p (q top cannot have a C successor) and non-wideness would prepend to p's (b-1)-edge Bcap, contradicting h(q)<=b-2.

Append the direct edge p->q to that (K-1)-cap. If the last joining turn is cap, this is a K-cap from a0 to q, impossible by the top-port gate and q's actual nonfirst incoming cup2 edge. If the last joining turn is cup, that turn is a witnessed incoming cup2 on p->q. As q is a Kport its actual (K-1)-cap starting q can be prepended by p: otherwise the joining cup turn would extend the witnessed incoming cup2 to a four-point cup. Thus p is a critical K-source, and the edge to q is a genuine threshold incidence (incoming cup2 and lastcap one). This violates section 4 because c(p)=K-1. Both cases impossible.

Consequently if there is a high K-only port then the height-b-1 chain necessarily misses at least one low row besides the harmless first exception. Deleting all low Bports and mixed roots plus a0 costs at most b (if there were also a high Bport it would be a different high T1 in the same row, impossible by incoming ideal uniqueness). In particular there is one free slot for that high K-only port. If it is the only K-only eligible port, this gives the full desired deletion budget in that additional subcase as well.

## Scope

These are exact geometric proofs completing the B-only deletion budget and also the one-high-K-only exception just described. They do not handle arbitrary low K-only ports or establish a full weighted graph cover theorem. The corrected row-first lifting issue is irrelevant to these arguments: all ordinary (K-1)-caps used at high labels are supplied by their actual Kport definition, and no inference from no C successor to pure-B ordinary cap is made.
