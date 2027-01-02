# Two-sided inversion closure and global rank-pair injection for the common-(1,1,2) angular table

Status: proved all sizes. Part I is a structural result requiring only the middle-sector cap bound of two. Part II requires the two exterior cup bounds of one as well, and applies to the genuine canonical common-(1,1,2) triple. It gives an exact upper charge for all points with both composite cap ranks at least two, and a global ordering of the remaining side sets. **The full canonical count is still open**; the leftover side/corner coupling is explicit. No unrelated decision/complexity claim.

## I. Two nested permutations from a three-sector middle cap bound

Use coordinates x strictly increasing along the original order; all triples are noncollinear and edges avoid two slope thresholds l<h. Write L for slopes<l, M for l<slope<h, H for slopes>h. The only assumption of this part is that an x-increasing two-turn cap using only M edges has at most two edges, i.e. there is no three-edge strict decreasing sequence of M slopes.

We construct two disjoint relations F_high,F_low on x-increasing edges. Each is transitive, and its complement among x-increasing edges is also transitive. Every L edge is in F_high, every H in F_low. For any M-only cap of two edges, its first edge is in F_low and its second in F_high. Thus reversing exactly F_high, or exactly the complement of F_low, in the original x order gives two well-defined total orders. Every inversion set between these extremes that is a total order retains the forced edge classifications. In particular the two endpoints themselves give global compatible two-layer colorings. The sets' disjointness is not an assumption.

### I.1 One-sided closure

For p<q define u_pq=1 (base high) if pq is L, or pq is M and is the second edge of an actual two-edge M cap. Otherwise u=0. The base high condition is downward monotone in slope among edges with the same left endpoint: a smaller slope is either L, or still M and inherits the same preceding M-cap witness. No H edge is base high.

Set v_ij=1 if there is some g<=i for which u_gj=1 and either g=i or g,i,j form a cap. For g<i this means the slope of gj is greater than that of ij. Hence any v-high edge is L or M. 
For i<j<k forming a cap,
  v_ij <= v_ik <= v_jk.
The first implication follows by extending the inherited earlier cap witness across the decreasing triple: the four-point slope implications give g,i,k cap and g,j,k cap (when g<i); same-left monotonicity gives u_gk from u_gj. If g=i, use same-left monotonicity directly. The second implication follows because g,i,k cap together with i,j,k cap gives g,j,k cap, so the same g witnesses v_jk (the direct case g=i also works).
For i<j<k forming a cup,
  v_ik <= max(v_ij,v_jk).
If u_ik itself is high, the smaller slope ij makes u_ij high. Otherwise take g<i with u_gk high and g,i,k cap. Then g,i,j is a cap, since slope gi > slope ik > slope ij. If g,j,k is a cap, it gives v_jk; otherwise slope gj < slope gk, so same-left monotonicity gives u_gj and hence v_ij. In particular for any triple, a high chord v_ik implies at least one high leg v_ij or v_jk, regardless of turn.

Let R_ij=1 iff an x-increasing path of v-high edges leads from i to j. The relation R is transitive by definition. Its complement is transitive as well: take a high path from i to k and some i<j<k. If it avoids j, one edge p->s of the path spans j. The preceding implication gives v_pj or v_js; attaching the appropriate prefix or suffix proves R_ij or R_jk. If the path contains j the conclusion is immediate. Reversing R edges therefore gives a total order (on every triple the two forbidden cyclic patterns are precisely failures of these two transitivity statements).

No H edge is in R, because the slope of a chord of an x-increasing L/M path is less than h. A first edge pq of a two-edge M cap p,q,r cannot be in R either. Indeed take a v-high path from p to q. Whenever two consecutive edges turn cap, delete their common vertex using v_ij<=v_ik; so we obtain a cup path of v-high edges. Its final edge hq has slope at least slope pq> slope qr, and is in M (not H by v-high, not L since pq is M). The v-witness for hq is an edge gq with g<=h, u_gq=1 and slope gq>=slope hq. This edge must be M as well and is base high by a real preceding M edge sg. Thus s,g,q,r form a three-edge M cap, contradiction. This also proves every M-only cap's second edge remains high (it was base high).

We need a strengthened endpoint fact valid without the exterior cup bounds. Define alpha(q) as the maximum cap length ending at q with only M/L edges. If a high M edge pq belongs to R, then alpha(q)>=2. Examine the last v-high edge of a witnessing path. If it is M, its v-witness gq must be M base high, giving a real two-edge M cap ending q. If it is L and the path has at least two edges, we cannot simply infer two L edges turn cap without the exterior assumption. In this case first replace the path by a cup path of v-high edges, as above. Its last slope is at least slope pq, which is M, so its last edge cannot be L. Thus the former argument always applies. This gives the endpoint fact independently of L/H internal geometry.

### I.2 Opposite closure and their disjointness

Apply the same construction after reversing x (and negating slopes). The new exterior L' consists of original H edges, and M' consists of original M edges with order reversed. Restore the original x labels and call the opposite one-sided closure F_low, and call the original R F_high. Both it and its complement are transitive. An M edge is in F_low only if beta(source)>=2, for beta the maximum H/M cap length starting there: this is the exact reflection of the endpoint fact in I.1.

First show the two **pre-closure v-relations** cannot both contain the same M edge pq. A v-high membership gives an actual M cap s,g,q with g<=p and slope gq>=slope pq. A mirrored v-low membership gives an actual M cap p,h,t with h>=q and slope ph<=slope pq. (Indeed in the first witness, and symmetrically the second, the base edge cannot be exterior because its slope is in the appropriate direction from the M edge.) Shear so pq is horizontal. Then g is on or below the horizontal line with x_g<=x_p, and h is on or below it with x_h>=x_q. Consequently
  slope(ph) <= slope(gh) <= slope(gq).
For the right inequality use y_h-y_g<=-y_g and x_h-x_g>=x_q-x_g, with -y_g>=0; the left follows from y_h-y_g>=y_h and x_h-x_g>=x_h-x_p with y_h<=0. Returning from the shear preserves all slope inequalities. We get
  slope(sg)>slope(gq)>=slope(gh)>=slope(ph)>slope(ht).
Every displayed bounding slope is in M, so gh is M and s,g,h,t is an illegal three-edge M cap. Endpoints g=p or h=q cause no problem (the four actual chain vertices s,g,h,t are distinct).

Next suppose their transitive closures intersect and take an overlap pq with minimal x-index span. It cannot be L/H (the opposite closure excludes the respective outer sector). If either relation uses a witnessing path with an intermediate point r, both pr and rq lie in that same closure. Complement transitivity of the other closure, together with its membership at pq, forces at least one of pr or rq in the other closure as well, contradicting minimal span. Thus both memberships must already be direct pre-closure v-memberships, contradicted above.

This proves the stated nested inversion sets. It generalizes the main repository's cap-rank permutation closure (permutation.md) from a full two-rank middle stock to a partial real angular sector, with both exterior edge types fixed and with simultaneous opposite closures.

### I.3 Maximal high and maximal low

For M edges define maximal-high = M minus F_low, maximal-low = M minus F_high. They cover all M edges and overlap exactly in the free middle edges. A maximal-high-only M path is a cup: a decreasing turn would need its first edge in F_low. A maximal-low-only M path is a cup by the second-edge condition. More generally any path that first follows maximal-high M edges and then maximal-low M edges is a cup, including the transition. This requires no globally chosen single permutation: free edges can participate in either phase. Both colored edge families separately are transitive on their M edges (the M cone is convex, and the respective closure complements are transitive).

There is an important distinction: this theorem does **not** assert that one can realize the intermediate order by merely commuting disjoint events in the original slope sweep, preserving the order of all incident events. Section III provides a small physical counterexample to that stronger requirement.

## II. A rank-pair separator for the three-way angular table

Now assume in addition that every consecutive L-only pair, and every H-only pair, turns cap (the two exterior common bounds 1). All anchor cups have at most A edges. Let alpha,beta be as above and assume the directional marker bounds
  alpha(p)+1[incoming H at p]<=a,
  beta(p)+1[outgoing L at p]<=b.
Here a,b>=3 and the canonical common-(1,1,2) configuration has K=A+a+b-4, chi<=K, although Section II's rank-pair argument does not require the maximal convex size except where the canonical count is interpreted. Every L edge increments alpha and every H edge decreases beta strictly, by extending caps in its own sector.

### II.1 A unique removable hinge and two enlarged path relations

There is at most one point with alpha=beta=0: if p<q both had these values, an L/M edge would give alpha(q)>=1, an H edge beta(p)>=1. Remove this optional point from the set on which the following labels are constructed, while retaining the ORIGINAL actual alpha,beta and directional bounds. The proof may use path witnesses through the original point set for augmentation. This removal is simply a one-point charge, not an assertion that the original ranks stay equal after recomputation.

Define graph High by the following x-increasing edges on the remaining points:
* maximal-high M edges;
* special H edges whose source has beta<=1. Their target necessarily has beta=0.

Define graph Low by
* maximal-low M edges;
* special L edges whose target has alpha<=1. Their source necessarily has alpha=0.

Every High-then-Low path is an ordinary cup. Along its M-only portion this is I.3. A special H edge can occur only as the last edge, except if followed by a special L edge: its target has beta=0 and hence no outgoing H/M edges; special L departure requires alpha=0. Conversely a special L edge can occur only first, except if preceded by special H, because its source has alpha=0 and no incoming L/M edges, and special H arrival requires beta=0. Either exception would be at the removed point. The possible first L and last H are in strictly increasing sector order relative to all M edges.

Define endpoint indicators ell(p)=1[alpha(p)>=2], tau(p)=1[beta(p)>=2]. Any such High-then-Low cup can be augmented at its start by ell and at its end by tau actual witness edges. If the first path edge is M and alpha>=2, take the last edge of a longest alpha witness: if L it is flatter, and if M the witness must consist of precisely two M edges. A decreasing turn into the new first edge would then be a forbidden three-edge M cap. If the first edge is H, either type of alpha-witness last edge is flatter. A first special L implies alpha=0 so needs no augmentation. The terminal argument is dual. For a singleton with both indicators, the two witness edges themselves turn cup: if both M and decreasing, extend one of the length-two M cap witnesses to three, impossible. These extensions lie before and after the original path in x order, so they never repeat an original path vertex. It follows that the number of edges of a High-then-Low path from p to q, plus ell(p)+tau(q), is at most A.

### II.2 The simultaneous labels

On the remaining stock define
  i(p)=max_{q ->High* p} (ell(q)+length(q->p)),
  j(p)=min_{p ->Low* r} (A-tau(r)-length(p->r)).
Allow zero-edge paths, and take actual finite extrema in the x-increasing acyclic graphs. By concatenating the maximizing High prefix and minimizing Low suffix, the augmentation bound yields
  0<=ell(p)<=i(p)<=j(p)<=A-tau(p)<=A.
Each High edge strictly increases i, each Low edge strictly increases j, by extending the corresponding extremal path. Thus each M edge strictly changes at least one of i,j.

Furthermore:
* If p has beta<=1 and q has alpha<=1 and p<q, then i(p)<j(q). For M, it is both maximal-high and maximal-low by the forced endpoint properties in I, hence i(p)<i(q)<=j(q). A special H gives the same inequality; a special L gives i(p)<=j(p)<j(q).
* All points with beta<=1 and a fixed i label form an L-only cap chain: H edges are special High, M edges are maximal-high since their source has beta<=1, so any pair in a fixed-i group must be L. Dually all points with alpha<=1 and fixed j label form an H-only cap chain.
* For any i>=j, all vertices of the latter fixed-j group precede every distinct vertex of the former fixed-i group. Otherwise the first bullet gives the opposite strict comparison. Their chains may therefore be concatenated in H-then-L order, a cap, with at most one shared endpoint (possible only at i=j). In that case the shared point is the last of the H cap and the first of the L cap. Any cross edge in the non-shared case is L/M/H; by increasing x, its insertion between an H edge and an L edge gives a cap, using the L/H same-sector cap property at equality of sector.

### II.3 An exact global charge for both-high points

Every point with alpha>=2 and beta>=2 has 1<=i<=j<=A-1. There are C(A,2) such ordered pairs.

A non-exceptional both-high point has also 2<=alpha<=a-1, 2<=beta<=b-1. For fixed i,j,alpha,beta at most one point exists: any pair edge M changes i/j; L changes alpha and H changes beta. This gives C(A,2)(a-2)(b-2) slots in total.

An exceptional point means alpha=a or beta=b. Every such original point has no incoming H and no outgoing L, by the marker bounds and strict increment facts. Therefore every pair between exceptional points is M. Their both-high portion has at most one member for each i,j, giving another C(A,2) slots. Combining both cases, the total number of original both-high points is at most

  C(A,2) * ((a-2)(b-2)+1).

The optional removed hinge has small ranks and is not in this count. This is precisely the both-high part of the canonical word target:
  W = C(A,2)((a-2)(b-2)+1) + A(a+b-4) + 1.
It removes the previous need to charge all exceptional points to a separate outer corner. The remaining open task is to control vertices having either rank <=1, together with any unused both-high exceptional slots; the fixed-i/j cap-chain order is a constraint on that task. In particular this section is NOT a full proof that the low-side portion alone satisfies its intended bound. The earlier single-strip compensation conjectures are false on actual stocks.

## III. Controls and non-implications

Run the standalone Node replay in small/default modes. It evaluates both mirrored closures, their transitivity/complement transitivity and disjointness, all forced middle caps, endpoint facts, exact rank-pair inequalities, all side-group edges, and the both-high injection. Exact integer coordinates realize the canonical word sets; random checks include general M-only cap-two angular windows (without requiring the exterior cup bounds) for Section I, and actual common-(1,1,2) tables for Section II.

The stronger requirement of retaining the incident swap-event order of the original slope sweep is false. On the following nine actual points in x-order:
 (2559,9470) (2649,4717) (2890,5600) (2894,2617) (3362,6830)
 (3491,4645) (4125,1975) (6849,4341) (8588,8428)
use l=-2987/4 and h=29462048/15522314. Actual A=5,a=b=3,K=7 and all required sector restrictions hold, with chi=7. Zero-based middle events (0,2),(0,5),(5,6) are in strictly increasing slope order; consecutive events share an endpoint. The first is forced low (first edge of an M-only cap), the last forced high (second edge of an M-only cap). Any commutation-only reordering that preserves orders of events on each point must keep this chain. There cannot be a cut with all forced high events before it and all forced low events after it. The two total inversion orders from I exist regardless. The replay independently finds this incident event chain and verifies the geometric restrictions.

Dependencies: canonical angular table conventions in main `graft.md`; ordinary cap-rank closure idea in `permutation.md`. The partial-sector two-sided disjoint closure, max-high/max-low overlap, and simultaneous low-side rank separator proved here are new steps within that framework. Neither finite controls nor this structural reduction closes the general ES conjecture or even the entire displayed common-(1,1,2) table.
