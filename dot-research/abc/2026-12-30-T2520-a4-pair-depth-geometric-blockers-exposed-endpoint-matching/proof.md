# A4 — Downward pair depth as a geometric blocker formula, with an exact bipartite matching law for exposed endpoints

## Scope

Fix a finite spatial probability support \(P\subset\mathbb R^3\) and the downward affine caps \(z\le h(x,y)\), with \(h\) affine. For two distinct labels \(p,q\), let \(d_\downarrow(p,q)\) be the minimum weight of a cap containing them. All results are local geometric statements about this finite pair depth, not a universal numerical value for \(\delta_\downarrow\).

Write \(e=[p,q]\), \(\pi(x,y,z)=(x,y)\), \(e_z=(0,0,1)\), and
\[
                         e^- = e + \mathbb R_{\le0}e_z .
\]
This downward closure of the lifted segment is a closed convex half-strip (possibly degenerate).

### General variational characterization

Call a subset \(B\) of at most three distinct other labels a **blocker** if
\[
                          \operatorname{conv}(B)\cap e^-\ne\varnothing.
\]
Let \(\mathcal B(p,q)\) contain all such blockers. Then
\[
 d_\downarrow(p,q)=w_p+w_q+
 \min\bigl\{w(S):S\subseteq P\setminus\{p,q\},\
                       S\cap B\ne\varnothing\ \text{for every }B\in\mathcal B(p,q)\bigr\}.        \tag{1}
\]
This variational equality includes all degenerate projections, same-projection vertical stacks, and all nonnegative weights. It is intended as a geometric description of the exact obstructing configurations.

### Generic simplified blockers

Suppose no three horizontal projections are collinear and no two coincide. In (1) it suffices to retain just:

* **Endpoint triangles:** triples of other labels whose projected triangle contains \(\pi p\) or \(\pi q\) in its strict interior and whose affine interpolated height at that endpoint projection is at most the endpoint's height.
* **Lower crossing pairs:** pairs \(\{a,b\}\) of other labels whose projected segment strictly crosses \(\pi e\) and whose lifted interpolated height at the common projected crossing is at most the lifted height of \(e\) there.

All comparisons of heights may be weak; coplanarity of lifted sites need not be excluded for the theorem. If both endpoints are strictly exposed on the lower envelope of the original stock, the endpoint-triangle family is empty. The remaining crossing pairs form a bipartite graph, with sides the two open horizontal halfplanes cut by the line through \(\pi p,\pi q\).

**Exact exposed-pair law.** In this case (1) is exactly the endpoint weights plus the minimum weighted vertex-cover weight of this bipartite lower-crossing graph, equivalently its maximum fractional matching weight under vertex capacities \(w_i\). For integral weights the capacitated maximum admits integral flows, and for unit weights the pair depth is
\[
              2+\text{maximum number of disjoint lower crossing segments}.       \tag{2}
\]
This is an exact local expression, stronger than using a particular crossing family only as a sufficient lower bound.

## 1. Why blockers characterize caps

Any downward cap containing \(p,q\) contains \(e^-\) by convexity and downward closure. If all labels of a blocker were excluded, their convex hull would be strictly above the cap plane, contradicting its intersection with \(e^-\). Thus the additional labels of any pair cap hit every blocker, proving the lower bound in (1).

Conversely fix \(S\) hitting every blocker and \(R=P\setminus(\{p,q\}\cup S)\). If \(\operatorname{conv}(R)\) met \(e^-\), choose a point of intersection and its horizontal projection. At this fixed projection the least height in \(\operatorname{conv}(R)\) is attained by a convex combination of at most three remaining labels. One direct proof is to minimize the linear height objective over convex combination coefficients with their sum equal to one and two fixed horizontal coordinates. At an extreme optimum there are at most three nonzero coefficients, because if more were positive there would be a nonzero affine dependence of their projections and a two-sided coefficient perturbation. This works even in lower-dimensional projected affine hulls. The resulting lowest point at the same projection is still in \(e^-\), hence gives a remaining blocker, impossible.

Thus \(e^-\) and the compact convex set \(\operatorname{conv}(R)\) are disjoint. If the latter is empty choose a cap containing all required labels. Otherwise compactness versus closedness gives positive distance, and strong affine separation produces a plane strictly separating the two convex sets. Orient its normal \(n\) so that \(e^-\) lies in the lower halfspace \(n\cdot x\le c\) and \(R\) strictly on the higher side. Because \(e^-\) is unbounded downward, \(n_z\ge0\). If \(n_z=0\), add a sufficiently small positive vertical component while retaining the strict separation between the compact segment \(e\) and \(R\); downward closure then also stays on the lower side. We obtain a genuine nonvertical downward cap containing \(p,q\) and excluding \(R\). It contains at most \(\{p,q\}\cup S\), so its mass is at most the expression in (1). This proves exact equality.

No assumption about the existence of a supporting cap plane through both endpoints is needed.

## 2. Why endpoint triangles and lower crossings suffice generically

It is immediate from their definitions that endpoint triangles and lower crossing pairs are blockers.

Conversely suppose that after deleting a chosen set of labels the remaining set \(R\) has an intersection of its convex hull with \(e^-\). Consider the lower-envelope piecewise-affine function of \(\operatorname{conv}(R)\) over its projected convex hull. Parameterize the projected segment of \(e\). On the (possibly empty) interval where the segment is within the projected convex hull of \(R\), subtract the affine lifted height of \(e\) from the lower-envelope height. The function is continuous piecewise-affine; at the supposed intersection it is nonpositive. Hence it is nonpositive at an endpoint of some affine piece.

There are only two possible kinds of piece endpoint under the stated generic projection assumptions. If it is \(\pi p\) or \(\pi q\), the lower-envelope height there is the interpolation of a lower triangle of three remaining actual labels, giving an endpoint-triangle blocker. The projection cannot lie on a lower triangle edge because that would make it collinear with two other labels. The second kind is a crossing with a projected lower triangulation edge (including entry or exit at a projected hull boundary edge). The relative height comparison here produces a lower crossing pair. The generic projection assumptions exclude passage through an unrelated projected vertex and overlap with a projected edge. If \(R\) has projected affine dimension one, any possible intersection is directly a crossing pair; dimension zero cannot meet the segment projection with distinct generic projections. Coplanar lower faces may be triangulated with their actual support vertices, and the same argument applies.

Thus after hitting these simpler blockers no intersection remains, allowing the strict separation argument of §1. This proves the claimed simplification.

If \(p\) is strictly lower exposed, an affine score slope makes it the unique minimum among all labels. Its supporting downward plane excludes all other labels strictly, which precludes a convex interpolation of other heights at \(\pi p\) at or below its height. Hence there are no endpoint triangles at \(p\), and likewise at \(q\).

Every strictly crossing pair has its projected endpoints on opposite sides of the line through \(\pi p,\pi q\), so the remaining graph is bipartite. Weighted vertex-cover duality here is elementary: make a network from a source with capacities \(w_a\) to the left labels, with sufficiently large/infinite capacities on crossing edges to right labels, and capacities \(w_b\) from right labels to the sink. A finite minimum cut selects a vertex cover and conversely; its capacity is the cover weight. A feasible maximum flow is a capacity-constrained assignment to crossing edges and vice versa. Max-flow/min-cut proves the equality and the integer/ordinary matching specializations. No assertion is made that the unrestricted blocker family with endpoint triangles admits such a bipartite reduction.

## 3. A necessary microcluster constraint from lower crossings

Here is one application to the ongoing hierarchical insertion attempt. Suppose a generic macro geometry has a hard pair \(i,j\) whose minimum full downward cap size is three and whose only size-three trace containing it is \(\{i,j,e\}\), with \(e\) the uniquely forced third label. Replace \(e\) by three clones and each other macro label by two, with each label's cluster converging to its macro position. Seek a cap of size at most five for every pair of clones from \(i,j\).

For sufficiently small micro scale, both selected endpoint clones in any such cap are isolated from their other respective cluster clones, the entire triple \(e\)-cluster is included, and no additional label is included. To justify the statement even for cap planes with unbounded slopes, suppose there is a violating sequence of sizes-at-most-five caps as the micro scale tends to zero. Normalize their four affine halfspace coefficients to unit length and pass to a subsequence. Their limit is a nonconstant downward or vertical halfspace (a constant sign would either contain all labels strictly or exclude both selected endpoints strictly). Every strictly interior macro label contributes its entire cluster eventually. At most one macro label besides \(i,j\) can be strictly interior, since two extra clusters have at least four labels and the two selected endpoint clones already give six. The two endpoint macros are in the closed limit.

At a nonvertical limiting plane at most three macro labels can be on its boundary (generic lifted coordinates), and their inside/outside choices can be set independently by a small affine perturbation. At a vertical limit at most two projected labels lie on its boundary; make a small positive vertical normal component and perturb the horizontal affine coefficients to prescribe signs at those two labels while preserving the other strict signs. If \(e\) were not strictly interior, we could thus include \(i,j\), exclude any tied \(e\), omit all other tied labels, and keep at most the one strictly interior additional label different from \(e\). This would be a different strict full macro cap of size at most three, a contradiction. Therefore all three \(e\) clones are indeed inside. The size-five bound leaves exactly one clone from each endpoint cluster, as asserted.

Now if the four projected endpoint clones form a strictly convex quadrilateral, their two cluster pairs are polygon sides (they are separated into two distant clusters), so the opposite diagonals are two cross-cluster pairs. The diagonal with higher lifted intersection must include one endpoint of the lower diagonal in any cap containing it, by the lower-crossing blocker. Thus the four cross-cluster pairs cannot all be double-isolated, contradicting the requirement. In particular if the first-order projected difference of the two clones in each of \(i,j\) has a nonzero transverse component to their macro chord, both intra-cluster segments become exposed sides of the four-point convex hull for all sufficiently small micro scales (both projections from the opposite cluster lie strictly on the same side of each segment). Hence those four projections are convex. A necessary first-order condition to pass this particular hard pair is that at least one of the two endpoint separation directions be aligned with the horizontal macro chord (or be zero at that scale).

This is a constraint on the new hierarchical 19-site construction attempt, not an exclusion of all finite- or infinitesimal-scale arrangements. Radially aligned and nonconvex projected microclusters, multiple-chamber tie designs, and entirely different macro stocks remain candidates.

## 4. Independent exact reality controls

The companion Node replay obtains the exact full-cap pair-depth oracle independently from all actual generic three-label planes: their strictly lower set together with any subset of the three tied labels gives a realizable strict trace, and every strict trace is represented near a vertex of its pointed affine-parameter cell. It uses BigInt signed-area height interpolation for endpoint triangles and exact lifted-height rational comparison for crossings.

On 22 small integer stocks (sizes 5–12, arbitrary real-lift patterns and dedicated hidden-interior banks), it builds the actual blocker family independently from that cap oracle, checks the variational equality by exhaustive small subset controls, and verifies the weighted bipartite cut/flow formula whenever both endpoints are exposed. These finite controls are exhaustive over subsets only for their small listed inputs; the proof of (1) is geometric. A larger exact bank is the original EGSW28 planar coordinates lifted to the paraboloid and given varied integral weights. Since all 28 sites are lower exposed, the replay independently checks all 378 pairs' true full-cap minimum masses against the bipartite crossing-flow formula, with no subset enumeration in that bank.

Totals:
* 23 geometric stocks, 1,130 actual pair minima compared;
* 95,332 strict supporting-plane score signs in the independent oracle;
* 2,050,778 endpoint-triangle tests and 142,998 projected-crossing tests, yielding 3,770 endpoint triangle blockers and 10,802 lower crossing pair blockers;
* 276,304 finite subset reality checks and 701 exact bipartite cut/flow comparisons, all matching the independent pair oracle.

This establishes the stated local equality and constructive constraints, but does not prove a new unrestricted numerical bound on \(\delta_{\rm down}\).
