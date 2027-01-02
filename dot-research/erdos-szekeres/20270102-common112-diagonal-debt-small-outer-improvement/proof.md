# Actual diagonal debt inequality and improved small-outer common-(1,1,2) bound

All-size partial results within the three-direction canonical common-(1,1,2) model. Here d=2, A,a,b>=3, x=a-2,y=b-2, K=A+x+y and B0=binom(A,2). The canonical word count is W=B0(xy+1)+A(x+y)+1. The general exact upper remains open. The first result gives a true coupled deficit obligation, not independent capacities. The second improves the uniform additive bound when a=b=3, for every A.

Use the global two-sided inversion rank-pair separator of the earlier packet. Retain actual composite cap ranks alpha,beta, the optional deletion of the unique (0,0) point only for labeling, and the global labels 0<=i<=j<=A. Every M edge strictly increases at least one label; High then Low M edges are cups. An M edge whose source has beta<=1 belongs to High and increases i, and an M edge whose target has alpha<=1 belongs to Low and increases j. Special H from beta<=1 and L into alpha<=1 give the analogous strict increment. Thus fixed-i vertices with beta<=1 form an L cap, fixed-j vertices with alpha<=1 form an H cap. All low-beta p lying strictly before low-alpha q satisfy i(p)<j(q). In particular the fixed-j H chain precedes the fixed-i L chain whenever i>=j, with only a possible shared endpoint on the diagonal i=j. All labels in this document refer to that earlier separator; no independent arbitrary relabeling is assumed.

Exceptional E means alpha=a or beta=b. Every exceptional pair is M, because every such vertex has no incoming H and no outgoing L. The both-high exceptional subset (alpha,beta>=2) has at most one member per triangular slot (i,j), 1<=i<=j<=A-1. Let a low-alpha exceptional endpoint be E_T (alpha<=1,beta=b), and a low-beta exceptional endpoint E_S (beta<=1,alpha=a). The non-exceptional low-alpha high-beta set T has alpha<=1, 2<=beta<=b-1, and the non-exceptional low-beta high-alpha set S has beta<=1, 2<=alpha<=a-1. At a fixed j label T has at most y points (H cap, strictly decreasing distinct beta values); at fixed i label S has at most x (L cap, strictly increasing distinct alpha values). The corner C=alpha,beta<=1 is charged separately, including the optional removed point. Ordinary cup/cap lengths below count edges.

## 1. Actual coupled diagonal debt

Fix r in 1,...,A-1 and suppose there are an E_T endpoint p with labels (0,r), and E_S endpoint q with labels (r,A). Define:
* t = number of T vertices with j=r;
* s = number of S vertices with i=r;
* c=1 if a remaining corner vertex has i=j=r, else c=0. There is at most one such vertex, since any pair of corner vertices must differ in at least one label (M changes a label and L/H are special).
* Gamma_r is the L-shaped set of triangular slots
  {(i,r):1<=i<=r} union {(r,j):r<=j<=A-1}.
It contains A-1 slots. Let m be the count not occupied by a both-high exceptional point.

Then
  m+(x-s)+(y-t) >= 1+c.

Proof of the lower cup: take p, every occupied exceptional vertex of Gamma_r along its column in increasing i and then along its row in increasing j (count the diagonal only once), then q. All are exceptional, so every edge is M. In a fixed j column an M comparison must increase i in its x-orientation and is High (the alternative Low would change j). In a fixed i row every M edge increases j and is Low. More generally when both coordinates are componentwise nondecreasing between two distinct labels, the x-order must agree: a reverse edge would have to increase at least one coordinate in the opposite direction, impossible. Thus the proposed sequence is a genuine increasing-x path, with High edges on the column, Low on the row, and at most one joining edge between them if the diagonal slot is missing. That joining M edge may belong to either graph; in either case it maintains the High-then-Low order. Empty pieces are allowed, and if Gamma is completely empty just take pq. This is an ordinary cup, of length A-m.

Proof of the upper cap: the T group with j=r and p are an H cap; p is its first vertex since beta(p)=b is maximal and H edges strictly decrease beta. The S group with i=r and q are an L cap; q is its last vertex since alpha(q)=a is maximal and L strictly increases alpha. The global separator orders the H group entirely before the L group, with a possible shared corner vertex c=1 (then it is exactly the last H vertex and first L vertex). If no shared corner vertex, insert the edge from last H vertex to first L vertex; any of the three sectors is compatible with a cap between H and L, since consecutive H or consecutive L always decrease. The possible empty T/S groups do not cause a problem because p,q provide group endpoints. This is a real cap of length t+s+1+c.

Every interior vertex of the first path is exceptional both-high, and every interior vertex of the second non-exceptional low-side or corner, so they are distinct. Strict cup and cap on the same extrema form a physical convex-position subset with size their two edge lengths. The bound chi<=K=A+x+y therefore gives
  A-m+t+s+1+c <= A+x+y
as required.

This inequality couples actual missing exceptional slots to missing side capacity and to an actual corner charge. It cannot be summed over r without handling overlaps of Gamma_r and endpoint restrictions on different ranks. It is not a bound on every possible E_T/E_S pair, and does not assert that both endpoints always exist.

## 2. The a=b=3 (x=y=1) refinement for every A

In this section K=A+2 and W=2*binom(A,2)+2A+1. We prove
  W <= M(A,3,3;1,1,2) <= W + 2A+1.
This improves the earlier general W+3A+2 upper by A+1. The exact equality remains open in general A.

Here S consists of alpha=2,beta<=1 and its non-exceptional vertices have distinct i labels in {1,...,A}; T has beta=2,alpha<=1 with distinct j labels in {0,...,A-1}. In each fixed label there is at most one side vertex. Let delta=2A-|S|-|T| be the sum of missing side slots.

Remove from E each E_T whose j label has no corresponding T vertex, and each E_S whose i label has no corresponding S vertex. The former labels are all 0..A-1 and distinct, since E pairs are M and every M edge into a low-alpha point is Low and increases j. The latter labels are distinct 1..A by the analogous High property. There are at most delta removed points; an E point cannot be both low types. Call the remaining stock E'. We claim it has no A-edge cup (all its edges are M).

Suppose such a cup runs from p to q. A full cup cannot start with alpha(p)>=2 or end with beta(q)>=2, by the actual two-edge M-cap witness augmentation. Since endpoints are exceptional, p must be E_T (low alpha, beta=b=3) and q E_S (low beta, alpha=a=3). Because both survived, the corresponding T side vertex t at j(p), and S side vertex s at i(q), exist. The fixed-j H relation gives p<t and edge pt H (beta(p)=3>beta(t)=2); the fixed-i L relation gives s<q and edge sq L (alpha(q)=3>alpha(s)=2).

If t<s, then p,t,s,q form a cap of three edges: H, arbitrary intermediate sector, L. Its vertices are distinct from the cup's exceptional internal vertices, and together they give A+3>K, impossible.

If s<t, their edge must be M: L would strictly increment alpha from 2 to <=1, and H would strictly decrease beta from <=1 to 2. Make the positive linear coordinate transform
  R=y-lx,  S=hx-y
(for x-increasing slopes, M increases both coordinates, H increases R and decreases S, L decreases R and increases S). Denote these coordinate values by R_p,S_p etc. Because pq is M, pt H, sq L, st M, we get strict inequalities
  R_p < R_q < R_s < R_t,
  S_s < S_t < S_p < S_q.
If s lies to the left of p, its edge to p is L by these coordinate comparisons, so it can prepend to the full M-only cup from p, contradicting the anchor bound. If t lies to the right of q, the edge q->t is H and can append to that full cup, also impossible. The vertices are distinct, so p<s<t<q. Now p->s is H, s->t is M, t->q is L. They form a three-edge cap on the same extrema, again giving A+3 convex vertices. This contradiction establishes the claim without any assumption of t/s order from the rank labels.

The usual cup-cap theorem bounds E' by binom(A+1,2)=B0+A points (cup<=A-1, cap<=2). With the removed points, |E|<=B0+A+delta. The only interior cell alpha=beta=2 has size<=B0 by the earlier exact local proof, and |C|<=A+2 by the earlier corner lemma, including the optional (0,0) vertex. Summing with |S|+|T|=2A-delta gives
  n <= B0+(B0+A+delta)+(A+2)+(2A-delta)
    = 2B0+4A+2 = W+2A+1.
This is the asserted refinement, using a true interaction between vacant side slots, actual exceptional cups, and actual convex polygons.

## 3. Reproducibility and scope

The Node replay includes the earlier actual weighted-free two-sided M-rank closure and separator to compute the exact labels. It checks the diagonal debt by constructing both chains, each actual turn, their common endpoints, their disjoint interior vertices and their total convex size; selected true geometric examples have both low exceptional endpoints and occupied side groups. It also checks the small-outer refinement on actual canonical word stocks for several A and independent random GP integer angular tables, including the deletion charge and remaining E' ordinary cup bound. The small selected examples have debt slack one or two; we do NOT claim the diagonal deficit inequality is sharp in all parameter sets. The finite checks are not used as an all-size proof.

No general distributed Hall statement or exact canonical upper follows yet. In particular a general proof must account for one exception-slot vacancy serving several diagonal paths, and for corner/exceptional vertices whose labels do not meet the diagonal endpoint hypotheses. Preserve the earlier genuine one-strip counterexamples.
