# Physical one-sector stretching, weighted protected width, and a middle-two unsafe-endpoint separation

Ordinary planar general-position geometry, all sizes. The canonical common-(1,1,d) notation is as in the preceding arbitrary-d refined additive bound. The exact canonical count remains open for d>=2. This packet gives a genuinely physical stretch construction, an equivalent weighted protected width inequality, and a simple global order separation for d=2. The width inequality also admits a direct proof, included below: the stretch is not claimed to be the only way to prove it.

## 1. Setting and the enlarged protected set

Fix integer A>=3, d>=1, a,b>=d+1. An actual stock has anchor cup maximum <=A; all cups in either L or H alone have length <=1; all M-only caps have length <=d. Let alpha be the maximum M/L cap length ending at a point, beta the maximum H/M cap length starting. Marker bounds:
  alpha(p)+1[incoming H at p]<=a,
  beta(p)+1[outgoing L at p]<=b.
Every L edge increments alpha and every H edge strictly decreases beta. Assume the canonical genuine three-way angular configuration with K=A+a+b-d-2 and chi<=K (only the stretch proof needs the latter).
A point is L-insertible if there is NO A-edge anchor cup starting there with first edge in M/H. Similarly H-insertible if no A-edge cup ends there with last edge in L/M. The earlier actual cap witness augmentation shows alpha>=d implies L-insertible and beta>=d implies H-insertible. The enlarged protected set is
  S_L={p L-insertible and beta(p)<=b-1}.
Zero weights on all other original points.

Give nonnegative real weights w on S_L and let D be the maximum total weight along an original L-only chain (including a singleton); equivalently the largest weighted chain in the partial order of L edges. All consecutive L pairs turn cap, so all such paths are actual caps. L is a convex cone and its x-increasing relation is transitive; equivalence with the partial-order definition follows.

Writing B0=binom(A+d-2,d), B1=binom(A+d-2,d-1), we prove
  sum_p w_p <= [B0(b-d)+B1] D.
The dual holds interchanging L/H and a/b. This is a statement about every weight array, not merely each fixed alpha row.

## 2. Actual microcluster stretch preserving A,b,d

Prove for integer weights first (the real case follows by scaling and approximation). For integer k>=1 replace each p with a cluster of 1+k w_p points. Leave w=0 points singletons. Choose the local cluster to be a tiny strictly concave chain, with every local slope in an open L interval that sits strictly between all incoming and outgoing original L slopes at p:
  max outgoing L slope < every micro slope < min incoming L slope,
with the empty lower endpoint unconstrained, and the empty upper restricted only by l. If both families exist the gap is positive because any incoming-L/outgoing-L triple must turn cap. Thus any nonempty local slope interval inside L satisfying these conditions is available. Different points may use different intervals. Realize any chosen finite cluster by a small concave quadratic arc with slopes sufficiently close to its interval midpoint; apply a generic still smaller perturbation if needed. Make all clusters sufficiently small that their x-ranges are pairwise disjoint and in original order, all macro edge comparisons to sector thresholds remain strict and correct, all triples on distinct bases preserve their orientation, and each incident macro L vs micro slope comparison preserves the displayed gap. Only finitely many strict comparisons are involved, so this is possible. General position can be ensured simultaneously; for triples with two vertices of one cluster and one other, the relevant macro-vs-micro slope comparison is strict (if macro is M/H, their sectors are distinct; if L, the incident gap is strict). If all vertices are in a cluster it is already strictly concave. Therefore one can choose small clusters directly with no new collinearities.

We show all the required conditions persist with enlarged outer radius a.

### 2.1 Sector and anchor cup bounds

An x-increasing path visits each cluster in one possibly empty consecutive interval. Collapsing consecutive vertices from the same cluster gives a path through the original bases. Whenever the original path is a cup or cap, its macro path has the same type: crossing edge slopes on consecutive macro edges retain their strict order by the distinct-base triangle orientation. This applies even if the actual chain has micro steps between the crossing edges, since slopes along the entire chain are monotone.

An L-only path remains a cap: consecutive edges are either both macro (their triple's distinct bases have the original L cap turn), both micro (strictly concave local chain), macro then micro (incoming macro L is steeper by the gap), or micro then macro (outgoing macro L is flatter by the gap). There is no L-only cup of two edges. H-only cup and M-only cap restrictions are unaffected: internal micro edges are all L, so paths in H or M collapse with the same edges and turns.

Every anchor cup with no micro edge collapses to an original cup of the same length. If it uses a micro edge, it uses at most one L edge in total because all L slopes form one interval and an increasing-slope chain with two L edges would contain two consecutive L edges. That micro edge must be the very first edge: any preceding M/H has larger slope, and any preceding L would contradict the two-edge L cup bound. If the cup continues to another cluster, it cannot leave along L, because that outgoing macro L slope is smaller than the micro slope by construction (equivalently there would be a two-edge L cup). Thus its collapsed macro cup starts at a selected L-insertible p with its first edge M/H. Its length is at most A-1 by definition, and adding the one micro edge gives <=A. A cup wholly inside one cluster has at most one edge. This proves the anchor bound without assuming all selected points have alpha>=d.

### 2.2 Composite ranks and the outer radii

In an M/L cap, once a micro L edge occurs, every later macro edge must be L (a later M slope would be larger). All bases from which the cap takes micro edges therefore lie along a single original L-only chain (take the suffix starting at the first micro contribution). Their total weight is at most D. The number of micro edges from a selected cluster is at most k w_p. The collapsed macro M/L cap is bounded by a. Thus alpha'<=a+kD in the enlarged stock. Incoming H markers add at most one, giving left direction bound a'=a+kD+1.

An H/M cap contains no micro edge, so beta'(point in cluster p)<=beta(p). At a selected p the outgoing L marker may become 1 even when originally absent, but beta(p)<=b-1 absorbs it. At an unselected singleton any such macro marker already existed. Thus the right direction bound b is unchanged.

The three common angular bounds (the L/H-only cup bounds one and M-only cap bound d) were verified in 2.1. For the canonical table with parameters A,a',b,d the same three geometric observation rays can be retained and the unused angular index positions inserted in the stretched L/opposite-L pair of sectors. Its required integer K' equals K+kD+1. The minor gaps remain in the admissible range (all outer radii at least d+1).

### 2.3 Actual maximal convex size

Take any strictly convex subset of the new stock. Its upper cap and lower cup share its actual left/right x-extremes. Collapse consecutive vertices from each cluster in the two chains. They become macro cap/cup chains of the original stock with the same base extremes. If there are at least two distinct extreme bases, no interior base can occur on both collapsed chains: a strict cap through that base places it above the chord of the extreme bases, a strict cup places it below (a two-endpoint chain has no interior point). Hence their union is an actual convex-position subset of original base points, with at most K vertices (two bases cause no problem). The sum of collapsed upper/lower edge lengths equals that number of distinct base vertices.

On the actual upper cap, after its first internal L edge there are only original L-sector macro edges; all bases contributing upper micro edges belong to one original L-only chain (not necessarily the same as any alpha witness), so their extra edge count is at most kD. On the actual lower cup, at most one micro edge occurs, as in 2.1. Summing upper/lower edges gives at most K+kD+1 vertices of the original new polygon. If only one distinct base is used, it is a local concave chain of at most 1+k w_p <=1+k D vertices, also within that bound. This covers the case where both extreme clusters contribute interior points of the actual hull: the upper contributions are charged by their common L-chain weight and the lower contribution by one extra edge, not counted twice as k-sized clusters.

Thus chi'<=K'=K+kD+1, with all the stated direction bounds. The actual new point count is n+k sum w.

## 3. Controlled amplification via the uniform additive estimate

For fixed A,b,d, the already proved canonical additive upper is affine in a with coefficient B0(b-d)+B1, and its excess over the canonical word count is bounded independently of a. Apply it to the genuinely physical stretched stock with a'=a+kD+1. Then
 n+k sum w <= W(A,a,b,d)+(kD+1)[B0(b-d)+B1]+constant(A,d).
Divide by k and let integer k tend to infinity. This proves the promised weighted inequality. If d=1, one may use the main exact necklace count instead; it is stronger and likewise has no a-dependent error. Rational weights follow by a common denominator and real weights by continuity of the finite sums and the maximum over finitely many L-chains.

The argument does not multiply an assumed excess by changing an unrelated complexity parameter. It is an ordinary geometric thin-cluster operation with verified angular and convexity budgets.

## 4. Direct width proof and its precise significance

For any L-antichain S of S_L, all pair edges are M or H. Every nontrivial cup within S therefore starts M/H and has length at most A-1 (L-insertibility). For each fixed beta in d,...,b-1, there are only M edges within that beta class (H would strictly decrease beta). Its cups can be extended by one real beta-witness edge: if its first witness edge is H it is steeper; if M the beta witness consists of d M edges, and a decreasing turn into it would make an illegal d+1-edge M cap. This extended cup still starts M/H at the selected point, so its length is at most A-1, and the original cup at most A-2. Its cap bound is d, giving B0 points in each such group. The aggregate group beta<d has only M/H edges; every cap in it has length<=d-1 by the starting beta, while its cup has length<=A-1. This gives B1 points. Therefore every L-antichain in the selected set has size <=B0(b-d)+B1, exactly the preceding coefficient. By Dilworth, partition the selected poset into that many L-chains, bounding sum w by their number times D. Conversely the unit weights on any antichain have D=1 and give the width bound.

This direct argument means the weighted width inequality, though global in that it applies to arbitrary antichains and weights rather than fixed-alpha rank rows, does not need a separate amplification hypothesis. The stretch is independently useful as an actual all-size geometry construction and a way of exploiting uniform additive bounds. It is not asserted to close the remaining canonical boundary compensation.

## 5. An additional d=2 global unsafe ordering

When d=2 let U be the set of points that are not L-insertible, and V the points not H-insertible. Then U is entirely in alpha<=1 and V entirely in beta<=1, by the physical cap augmentation. Moreover there cannot be q in V strictly to the left of p in U. Choose an actual A-edge cup ending at q whose last edge is L/M, and an A-edge cup starting p whose first edge is M/H. If qp is L, it prepends to the latter, exceeding A. If qp is H, it appends to the former. If qp is M, avoiding both extensions would require the last edge into q to have slope greater than qp, and qp to have slope greater than the first edge out of p. Both bounding edges must then also be M, so those three consecutive edges form a forbidden three-edge M cap. All four vertices are distinct by x order and slopes are strict. This excludes q<p.

Thus all U lie weakly before all V, with at most one shared point. There is a single x-order cut with every point strictly left of it H-insertible and every point strictly right of it L-insertible (one possible common point can be treated separately). This is a global ordering of the unsafe endpoints of maximal cups, not a proof that arbitrary individually insertible choices in both directions can be simultaneously doubled: an (A-1)-edge cup with both endpoints selected can gain two edges. The one-sided theorem does not assume such a joint safety property.

## 6. Controls

Run the native Node replay small/default. It constructs exact integer canonical stocks, computes the true maximum cup start/end lengths and unsafe predicate, actual composite ranks, weighted longest L chains, and the corresponding integer microclusters (each micro slope chosen in the incident gap). Actual rebuilt stocks are independently checked for no-collinearity, anchor/transverse angle ranks, all three common bounds, and maximal convex size. It also checks the d=2 unsafe ordering on independent actual GP stocks. The native code uses finite integer scale separation, not a symbolic assumption that real clusters preserve the sector comparisons. These controls check the all-size proof's mechanisms; they are not proof by enumeration.

Dependencies: the genuine canonical word construction and earlier common-(1,1,d) uniform additive theorem; elementary cup/cap and chain partition bounds. No claim about general ES or unrelated complexity is made.
