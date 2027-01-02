# Mixed lacing of interweaved caps and row-minimum transfer

This geometric strengthening addresses a limitation of the previous pure-B lacing and does not assert a complete induction. In particular a cap-only stock with just one top endpoint cannot have two strictly interweaved maximum caps under any definition of lacing.

Let b>=2, K>=b+2. Use actual x-cups of at most two edges, rotated (-y,x) cups of at most b edges, C-only cups of at most one edge, and ordinary caps of at most K vertices. Here B is a positive-slope and C a negative-slope x-ordered edge. For a label p write c(p) for maximum ordinary incoming cap cardinality, h(p) for maximum B-only outgoing cap length in edges.

## 1. Two universal extension labels

Give every edge p->q one label L or R. L is allowed when the edge can prepend to every ordinary cap starting at q, equivalently there is no successor z making p,q,z a cup. R is allowed when the edge can append to every ordinary cap ending at p, equivalently no predecessor z makes z,p,q a cup. At least one is allowed: otherwise concatenate the two cup turns to obtain a forbidden four-point cup. If both are allowed choose either, except choose R on every C edge. This latter choice is always possible because B->C is automatically a cap turn, and C->C is a cap turn by the negative-only cup restriction.

Thus every L edge is B. Define alpha(p) as the maximum cardinality of an incoming ordinary cap ending with an L edge at p, or 1 if none. Every such cap is entirely B: a C edge followed eventually by a B edge would give an intervening cup turn. If p->q is L, then alpha(q)>alpha(p) (the L edge may *not* append every cap; to see the inequality instead concatenate a preceding cap ending in L with this L edge, so its previous first-of-turn L ensures the last turn is cap). If p->q is R, then c(q)>c(p). Hence (alpha,c) is injective, with 1<=alpha<=min(c,b+1). An equal-c row has all edges L; an equal-alpha row has all edges R. A chain within a c row is a pure B cap.

The earliest point x_i with c>=i has c=i. Indeed a longest cap of i+1 or more at the first point of a greater level provides an earlier point of level at least i. This proves also that x_1<...<x_K provided c=K is attained.

## 2. Mixed lacing, a sufficient pair conflict

Call a K-vertex cap from p to r mixed-laced if

    c(p)-1+h(r) >= b-1.

Unlike the previous B-lacing, the incoming cap counted here initially may contain C edges.

Suppose two mixed-laced K-caps have endpoints p<q<r<s, namely one p..r and the other q..s. Then the full stock contains K+1 convex-position points. The touching case q=r is already excluded in a true-convex-valid stock by the standard touching-cap lemma.

For proof assume no such convex subset. The endpoint s is not the earliest top label, because r has c=K and precedes it. The earlier suffix-minimum theorem for non-first top cap sources applies: q has no C successor. Thus q->r is B, and r->s is B since both in the same top row. Also p->q must be B: otherwise triangle p,q,r would be a C-B cup, giving a lower vertex for the first K-cap (if q were internal to that cap its strict cap subsequences already forbid this cup).

If q->r is L, then p->q is R, because an L edge into q would prepend to the second K-cap. Since this R edge is B, every incoming ordinary cap into p is entirely B: otherwise its final edge is C, and appending the B edge p->q would be a cup turn, against R. Use a longest ordinary incoming cap into p, append p->q by R, next the edge q->r, then a longest Bcap from r by L. The central turn p,q,r cannot be cup because it would give a lower vertex for the first K-cap. Hence this is an actual Bcap of (c(p)-1)+2+h(r)>=b+1 edges, forbidden.

If q->r is R, then r->s is L, for R on the latter edge would extend the first K-cap. The R edge q->r is B, so the same argument makes every incoming cap into q entirely B. The central triangle q,r,s must be cap rather than cup to avoid a lower vertex for the second K-cap. Now concatenate a longest incoming cap of q, R edge q->r, L edge r->s and a longest Bcap from s. Mixed lacing of the second cap gives length at least b+1, contradiction.

The essential advantage is that the potentially ordinary prefix becomes pure B at the moment a positive R extension is used. Thus one can track the ordinary incoming cap coordinate c instead of a separate incoming B rank when constructing candidate mixed-laced caps.

## 3. Row-minimum deletion and mixed-lacing transfer

Assume c=K is attained, and the earliest top label does not have Bheight b. No top label has height b: a Bcap within this equal-c row can prepend to a Bcap of a later point by its L edges. Also any top label has no C successor, since appending such an edge extends its witnessed K-cap.

Delete D={x_1,...,x_{K-1}} and let P'=P\D. Then the ordinary cap maximum of P' is at most K-1, and its pure Bcap length is at most b-1.

Indeed any remaining label p of c(p)<K has the deleted earlier row-first x_i in its own c row (i=c(p)), with L edge x_i->p, which prepends to every ordinary cap and every Bcap starting at p. Thus p cannot start a K-cap or b-edge Bcap in P'. A top label cannot start either: its outgoing edges all B with original h<b, so also fewer than K-1 outgoing cap edges. This proves the stated two budgets.

Every actual (K-1)-vertex cap C in P' has source p of original c=i<K: a top source would have only B successors, of height <=b-1<K-2. Thus x_i C is a K-cap in P. No L predecessor of x_i can exist, since it would further extend this cap; hence alpha(x_i)=1. Moreover alpha(p)=2. It is at least two by x_i->p; if at least three an incoming cap of at least three vertices ending with L would concatenate to C and yield at least K+1 cap vertices.

Let two (K-1)-caps in P' have sources p1<p2 and endpoints r1<r2, with p2<=r1. Their source coordinates satisfy alpha(p1)=alpha(p2)=2, so their connecting edge is R, and hence i1=c(p1)<c(p2)=i2. Thus x_i1<x_i2<p2<=r1<r2: the two lifted K-caps remain strictly interweaved.

Moreover every such source p precedes the earliest original top label q=x_K. If p=q, its original h<=b-1 already rules out a (K-1)-cap. If p>q, the edge q->p must be L, since R would append to the original K-cap ending at q. Prepending q to C would therefore yield a K-cap starting at q, impossible because q has only B successors and height <=b-1. Hence p<q.

For each C take a maximal incoming ordinary cap in P' ending at p, on c'(p) vertices. Its source z<=p precedes q and has original c(z)<K. Prepend its deleted earlier row-first x_{c(z)} by L. This gives c(p)=c(x_i)>=c'(p)+1. The endpoint Bheight in P is at least its height in P'. Thus if C was mixed-laced at the reduced pure B budget b-1,

    c'(p)-1+h'(r) >= b-2,

then its lifted cap is mixed-laced at b. Consequently any two such smaller interweaved mixed-laced witnesses would contradict the original convex bound. This transfer requires no separate hypothesis on source ranks beyond the no-fullheight earliest top premise, but does not establish the full rotated cup budget of P'.

## 4. Rotation-budget defect after deletion

The pure Bcap bound after deletion does **not** on its own guarantee the full rotated cup bound b-1. A rotated cup consists of a reversed pure Bcap followed by at most one edge corresponding to a negative original edge. The latter, if present, starts at the original source of the pure Bcap. Consequently the only potential new-budget failure in P' is a point p with a Bcap of b-1 edges and a C successor (both in P'). Such a p is not top (top has no C successor). Its deleted row-first x_i extends the Bcap to b, so h(x_i)=b and x_i has no C successor in the original stock. Each row contains at most one such p: equal-c row labels form a Bcap whose heights decrease strictly. Additionally such p must be the immediate second label of its original c row; two earlier row labels could prepend their all-L chain to its witnessed Bcap, exceeding b.

This provides a real injective map of possible rotation defects to deleted fullheight roots. Every original fullheight root except possibly the last belongs to the initial wide bank: it has a B edge to the next fullheight root (no C successors) and must be wide, otherwise prepend to that later full Bcap. Fullheight wide roots have no C predecessor or successor, so every earlier label is below them. Any such earlier label is wide too, else it extends the fullheight root. Since all earlier labels are wide, they are mutually B, and every later label beyond the root is above all of them. They therefore lie in the initial bank.

The required compensation of these rotation defects is not proved here. Nor is existence of two mixed-laced caps automatic: the one-top counterexample already recorded in bb-only-convex-witness-refutation.md defeats any unqualified pair existence assertion. The new results are an exact pair conflict and conditional transfer, with explicit remaining premises.

Attribution: the universal two-label and row-first deletion mechanism is adapted from the (reflected) slope labeling and rank-plane proof of Jineon Baek, *On the Erdős–Tuza–Valtr Conjecture*, arXiv:2206.04260v2, Sections 3–5. The new use of mixed ordinary-prefix/B-height lacing and recognition of the actual rotation-budget defects is sector-specific. No claim to an independent proof of Baek's published theorem.