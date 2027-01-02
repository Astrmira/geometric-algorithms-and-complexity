# General-family approximate-offset obstructions reduce to at most six physically disjoint reassigned long prefixes

## 1. Scope

Use the real common-(1,1,2) stock with true angular maximum b and maximal convex cardinality b+2. H is strict dominance in (x,t=y-hx), and every actual H chain is a descending cap. Every genuine rank-critical pair has H length >=b-3 (c<=1,m<=2), every genuine polygon-critical pair has H length >=b-4 (Q<=6). We consider ANY family of genuine critical pairs and do NOT require that its sources or terminals form antichains. For the useful large-size conclusion take b>=23; therefore all original critical pairs are positive H paths. Allow equality as a zero-edge comparable swapped assignment wherever needed, not as a fictitious positive comparison.

Let U be the distinct chosen sources, m=|U|. Consider exactly the approximate common offset constraints

    s_v-s_u <= H(u,w)-H(v,w) + epsilon,
    epsilon=1-1/m,

for every chosen true pair (u,w) and every v in U with weak H reachability to w. The earlier all-kind two-pair gain theorem proves that no two-edge cyclic reassignment can improve its total H length by at least two. The antichain-family offset theorem excludes ALL negative cycles there using Monge rectangle sorting. The present result gives an all-size reduction of prospective obstructions in the general non-antichain case, not a proof that none exist.

## 2. Integer difference-cycle criterion

If the approximate system is infeasible, its finite difference-constraint graph has a simple negative cycle of length k<=m. Each edge chooses an actual original true pair at its starting source, and assigns that pair's terminal to the next source in the cycle (the corresponding H comparison exists, possibly equality). Denote the source occurrences u_1,...,u_k, original assigned terminals w_1,...,w_k, and proposed cyclic reassignment gain

    G = sum_i H(u_(i+1), w_i) - sum_i H(u_i,w_i),

with cyclic indices. The negative-cycle condition is G>k epsilon=k-k/m. Since G is integer and k<=m, this is equivalent to G>=k. Conversely any such comparable cycle of length k<=m and gain>=k violates these constraints. Any simple one-edge self cycle has gain zero (assigns its own original terminal), so a bad cycle has k>=2. Choose a bad comparable simple cycle with MINIMUM number k of source occurrences, over all choices of true original pairs at those sources. Sources are distinct by simplicity; terminals need not initially be distinct.

## 3. Physical tail swap and permutation-cycle splitting

Take a longest genuine H cap for each proposed reassigned edge u_(i+1)->w_i (or a single vertex for a zero-edge assignment). Regard its consecutive edges as actual straight planar segments in the dominance coordinates (the coordinate transform is affine). The paths are strictly increasing in both coordinates, except that a length-zero path is just its single endpoint.

If any TWO of these reassigned paths intersect geometrically, their suffixes may be exchanged while preserving at least the old TOTAL number of H edges of those two paths. Here are all the cases, including endpoints.

* If they meet at a shared physical vertex r, use each initial path through r followed by the other final path from r. The result is still strictly increasing in both coordinates along each nontrivial part, so no repeated vertex on a new path is possible. If an initial or final part is empty, the same convention applies. Both new endpoint comparisons are real weak H reachability, and the total edge count is unchanged.
* Otherwise a proper intersection lies in the interiors of two edges p->p' and q->q'. The crossing point c satisfies p<_H c<_H p' and q<_H c<_H q' in the two-coordinate order, where c need not be a stock point. Thus p<_H q' and q<_H p' strictly, coordinate by coordinate. Replace those two crossing edges by p->q' and q->p', concatenate each earlier path prefix to the opposite suffix. These are actual H comparisons on original stock vertices, not artificial links through c. Strict increase guarantees genuine simple paths, and the total edge count is unchanged.
* If an endpoint of one edge were strictly interior to the other edge without a shared endpoint, it would be three distinct physical collinear stock points, prohibited by GP (and would also contradict maximal H cover length of the latter edge). Overlapping collinear edges have identical stock endpoints under GP, so the shared-vertex case already covers them. A single-vertex path can intersect another only at a shared vertex or this prohibited interior collinearity. There are no unaddressed contact types.

Thus the two new assignments have actual longest H distances with sum at least the two swapped constructed path lengths, equal to the old two chosen maximum lengths. Keep all other assignments unchanged.

View the cyclic reassignment as a permutation on the k ORIGINAL pair occurrence indices, each occurrence carrying its selected original terminal label. The terminals may physically coincide, but their occurrence indices remain distinct. Exchanging the two assigned terminal occurrence indices is a transposition on a single permutation cycle and splits it into EXACTLY TWO disjoint cycles, of positive lengths k1,k2 with k1+k2=k. One elementary proof: cut the two outgoing arcs of the cyclic graph, producing two directed chains; exchange their outgoing target links to close each chain into a separate directed cycle. If the original two cut positions were adjacent around the circle, one resulting cycle has length one and is just its own original assignment, gain zero. This case is allowed; it cannot itself be a bad cycle. The original assigned-pair baseline sum separates additively across the two cycles, and the total new H sum does not decrease by the physical switching argument. Consequently their gains G1,G2 satisfy G1+G2>=G>=k. At least one has gain >= its own length: otherwise each integer gain is at most length minus one and their sum at most k-2. That would be a shorter bad comparable cycle, contradicting minimality. The same argument works if some switched endpoint comparison is equality, since such a zero-length assignment was explicitly allowed.

It follows that in a minimum-cardinality bad cycle all chosen longest reassigned H caps are PAIRWISE DISJOINT AS PHYSICAL CURVES, including endpoints. This conclusion holds for every choice of longest paths of the reassigned pairs; a choice with any intersection would yield the forbidden smaller cycle. In particular both terminal and source physical labels of these paths must be distinct across the family (sources already distinct, and any repeated terminal or shared terminal/source would give an intersection).

## 4. Physical rank capacity bounds the bad cycle length

Every internal physical vertex v of a positive H chain has an H predecessor and successor. The true H length bound b implies Hin(v)+Hout(v)<=b by concatenating actual longest H chains through v. Thus internal vertices have Hin in integer levels 1,...,b-1. Any one Hin level is an H-antichain. For an H-antichain of internal vertices, its forward comparisons are all LM; preceding/reversed extending with one H edge bounds both its ordinary cup and LM cap edge lengths by two, as established in the common-(1,1,2) six-width argument. Hence every such internal level contains at most binomial(4,2)=6 actual stock vertices. There are at most 6(b-1) internal vertices altogether.

If h'_i is the actual reassigned H length in the minimal bad cycle, the disjointness gives at least sum_i max(h'_i-1,0) pairwise DISTINCT internal physical vertices, at least sum_i h'_i-k. It does not matter that some path could have length zero. The original h_i are all >=b-4 and the gain is at least k, so

    sum_i h'_i >= k(b-4)+k=k(b-3),
    k(b-4) <= sum_i h'_i-k <= 6(b-1).

In particular, for b>=23,

    k <= floor(6(b-1)/(b-4)) <= 6.

The formula itself remains valid for b>=5. The independently established one-unit two-pair theorem excludes k=2. Therefore any failure of the full NON-ANTICHAIN approximate source potential for b>=23 has a minimum bad comparable cycle of length THREE, FOUR, FIVE or SIX with pairwise physically disjoint reassigned longest H caps. This is a genuine reduction to finitely many cycle cardinalities; the H lengths themselves can still grow, and none of these four cases is yet excluded by this theorem.

## 5. Common middle levels and stable geometric lane order

On any H chain Hin increases strictly by at least one each edge. A path of h'_i edges therefore meets h'_i+1 DISTINCT integer Hin levels among 0,...,b, missing exactly b-h'_i of those possible levels. Since sum h'_i>=k(b-3), the total number of missing-level incidences over the k disjoint reassigned caps is at most 3k. Thus at ALL BUT AT MOST 3k of the b+1 integer levels, every reassigned cap has a vertex. At a common internal level the vertices are distinct and H-incomparable (same Hin); they are physically ordered by x with opposite t order. If k=6 this common internal level consists of all its possible six vertices, not just six abstract lane labels.

The relative x order of any two of these disjoint caps is the SAME at every common level. Otherwise take two common levels r<s where their orders are reversed. Their two intervening subpaths connect opposite antichain endpoint orders. At the x coordinate of the later of the two starting vertices, the subpath starting at the earlier vertex is strictly above the second in t; at the x coordinate of the earlier terminal of the two, it is strictly below. The two x-monotone continuous curves intersect by continuity. The x overlap exists because H paths increase x; equivalently these are the two crossed H chains on the two antichains and the usual H-Monge crossing proof applies. This contradicts the proved physical disjointness. So all common levels support a single consistent order of the k reassigned lanes. When b>=24 and k<=6, at least one common level lies in [3,b-3], because its b-5 possible integer levels exceed 3k. Indeed only a bounded number of levels fail common occupancy even as b grows.

One can also choose one true longest path for each of the original pairs. Their H lengths each >=b-4, so their missing-level sum is at most 4k. Thus all chosen ORIGINAL and REASSIGNED paths simultaneously meet every level except at most 7k of the b+1 levels. This does not say the original paths are disjoint; it only supplies a common rank cross-section for the two families.

These occupancy/order facts are exact and use actual geometric vertices, not a stationarity assumption. They suggest that resolving the remaining k<=6 bad cycles can focus on a bounded number of stable long lanes and short boundary rewards rather than arbitrary numbers of endpoint types.

## 6. Further minimal-cycle shortcut (comparable consecutive endpoints)

The human comparable-endpoint arguments for the two-pair theorem actually prove the following one-sided bounds. If r<_H u and (u,w) is genuine critical, H(r,w)-H(u,w)<=2. If (u,w) is genuine critical and w<_H z, H(u,z)-H(u,w)<=2. These are exactly the rank/true polygon extension inequalities proved there.

They imply two simple additional exclusions in a minimum bad cycle. Write its order instead as original pairs (u_i,w_i) with reassignment u_i->w_(i+1). If consecutive sources satisfy u_i<_H u_(i+1), then remove the next occurrence and directly reassign u_i->w_(i+2). This actual reach exists by concatenating u_i->u_(i+1) with its proposed successor edge. The change in gain (old minus shortened) is

    H(u_i,w_(i+1)) + H(u_(i+1),w_(i+2))
      - H(u_i,w_(i+2)) - H(u_(i+1),w_(i+1))
    <= [H(u_i,w_(i+1))-H(u_(i+1),w_(i+1))] - H(u_i,u_(i+1))
    <= 2-1 = 1.

The original pair (u_(i+1),w_(i+1)) was genuine, so the bound applies. The shortened cycle has gain at least k-1, contradicting minimality. Dually if consecutive terminals satisfy w_i<_H w_(i+1), remove occurrence i and reassign its predecessor source directly to w_(i+1), a real H comparison by concatenation. Its gain loss is at most H(u_i,w_(i+1))-H(u_i,w_i)-H(w_i,w_(i+1))<=1 using the genuine original pair (u_i,w_i). Again contradiction.

Thus no consecutive source comparison or terminal comparison may increase in H order along the minimum bad cyclic assignment. They may be incomparable or decreasing. The lemmas do NOT rule out non-adjacent comparable endpoints; promoting all depth-two endpoints to true critical extreme endpoints reduces the endpoint layers, but depth-one ordering and cycles of size 3..6 remain open.

## 7. Status

This is a fully analytic obstruction-size/geometry theorem, independent of finite SAT performance. It uses the already independently certified one-unit two-pair result only to exclude k=2 and the human one-sided comparable extensions only for the optional shortcut. It does not establish the general approximate source offsets without source/terminal antichains, nor extend the twelve-cut theorem to every stock. The new task is to exclude or physically realize a minimum bad 3..6-cycle with disjoint long reassigned caps, respecting true rank/polygon rewards; any abstract matrix satisfying a few distance inequalities is not automatically a physical witness.
