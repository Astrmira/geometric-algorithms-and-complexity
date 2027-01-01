# Sharp number of overlapping actual scan rectangles on middle matchings; feasible mass-seven-quarters family

Status: PROVED for every k>=2. Refutes the stronger proposed universal uniqueness of actual overlapping M rectangles for arbitrary one-sided H_ab<=4 matching stocks, even with feasible G=2 positive prices. It does not refute the distinct equality-only conjecture (mass exactly 2). The exact overlap maximum on k disjoint M edges is k−1, attained by an explicit arbitrarily large actual family with total dyadic mass 7/4. For k=1 its sole M pair always overlaps.

## 1. The innermost always overlaps, outermost never does for k>=2

Use the actual two-phase ranked prefix-word scans from the preceding head/active-rigidity packets. Phase1 (positive B-view slopes descending) updates the V/Y coordinate on M sources and on L-compatible original earlier/inner labels; for L-compatible pairs it also updates H/X on the original later/outer label. Phase2 (positive A-view slopes descending) updates H/X on M sinks and on R-compatible original later/inner labels; for R-compatible pairs it also updates V/Y on the earlier/outer label. An M source always has a first V in phase1; an M sink first H in phase2. Compatible pairs' actual full dyadic rectangles are disjoint by the established prefix-incomparability proof. All these definitions are exactly the prior scans, not a new code.

Assume middle graph consists of k pairwise disjoint edges and no isolated labels. Their components are strictly coordinatewise ordered boxes in the (r,s) plane. Indeed inversion graph connected components occur consecutively in both sorted coordinate orders and in the same order between components: if a foreign point were between two r-values of a connected component, comparability to it would require that every component point on the left has s smaller and every component point on the right s larger. No inversion edge could connect the left/right portions, contrary to connectivity. All cross pairs are compatible.

For the innermost (coordinatewise largest) component p M q, there are no inner labels from elsewhere. Its two W1 words have only V bits: any compatible H-increment in phase1 would have to come via an even inner L source, nonexistent; M events only generate V. Its two W2 words have only H bits: any compatible V-increment in phase2 would require an even inner R target, nonexistent; M events only generate H. Both pairs of words therefore have compatible prefixes, and their actual rectangles overlap.

For the outermost component p M q when k>=2, there is no even outer label. Its source p cannot get any phase2 H increment (no earlier outer R source, and M H increments go to sinks), so W2_p consists only of Vs. If any inner label occurs after p in original x, the R pair from p to that label makes W2_p nonempty. Since W2_q starts H, the two words are incompatible in this phase. Otherwise every inner label is before p, and thus before q; at least one exists. The compatible L edge from such inner label to q makes W1_q contain an H increment; q cannot receive any V in phase1 (no later still-outer compatible target or outgoing M). So W1_q is a nonempty all-H word, while W1_p starts V. The pair separates in phase1. Thus the outermost edge never overlaps. Since compatible pairs do not overlap, at most k−1 edges can overlap. Remaining sections attain that bound.

## 2. Actual geometry with all cross edges R and increasing A-center slopes

For k>=2 set K=10k². In A-view finite coordinates (u,v)=(1/r,s/r), choose k centers
 u_i=k-i+1, v_i=K+u_i²,    i=1,...,k.
Their A-view horizontal order is k,...,1 (innermost to outermost); the centers lie on a strict increasing cup parabola. In physical projective (r,s) the centers are (1/u_i,(K+u_i²)/u_i), both strictly increasing with i, because K>k². Their original x=r/(r+s)=1/(1+v_i) strictly increases with i.

Take a sufficiently small rational anti-diagonal perturbation of each center in (r,s): p_i=(r_i−epsilon,s_i+epsilon) and q_i=(r_i+epsilon,s_i−epsilon). All coordinate boxes remain strictly separated coordinatewise (and all positive), all cross original x orders remain component 1 through k, and all triples of distinct centers keep their A-cup signs. Within each component p_i precedes q_i and their pair is M. No additional M arises because all distinct boxes comparable; in original order every cross pair is R (outer earlier, inner later). These points have actual GP: three distinct groups follow the noncollinear center signs, two from one group lie on its line r+s=constant and a third from another box cannot lie on that line; all r,s distinct also ensure no collinearity with either anchor. All inequalities persist for sufficiently small epsilon>0.

Every compatible positive A-view cross secant slope at a fixed center to an outer center (larger u) is greater than every such slope to an inner center (smaller u): center slopes are u_i+u_j. This strict finite relation persists at each perturbed label. All cross slopes are positive. Every M edge in A has positive slope strictly greater than any compatible positive incident slope (the established pole comparison: M negative r,s slope has s-intercept above both endpoint s; an R positive r,s secant has s-intercept below both endpoint s). Hence each local M edge is steep relative to the relevant cross edges, and its A-horizontal order is q_i→p_i.

The construction uses actual rational points with ordinary anchors (0,0),(1,0); a specific positive scale for the native controls is L=k!·10^6 k^6, using integer r,s centers R_i=L/u_i,S_i=L(K+u_i²)/u_i and deviations +/-1 (equivalently scale after epsilon=1/L; original x order and all projective signs/rank relations unchanged). The existential proof needs only sufficiently small epsilon.

## 3. All actual words and exact overlap count

Phase1 has no compatible L events at all. Every M source receives just one V (one outgoing M to its matched sink), and every sink receives none. Therefore W1_(p_i)=V, W1_(q_i)=empty.

In phase2, each label’s X increments along compatible cross edges go to larger-u (outer) endpoints in A-view; its Y increments come from smaller-u (inner) endpoints. By the strict secant comparison all its cross X events precede all its cross Y events; the M sink head is earlier still, of type H. Thus each W2 word consists of all H increments followed by all V increments.

Compute X=A^+ (longest outgoing positive A cup edge count). At outermost p_1 it is zero and q_1 has exactly one local M edge. For any i>=2 it equals i on either label: take one point from each of the successive outer groups, choosing q_1 then p_1 in the last group. Distinct-center portions form a strict cup and the final local M slope is higher, so this has i edges. Any cup using distinct groups can use two points from at most its final group: a local M edge before a later cross edge would be followed by a lower slope. Hence no cup from component i has more than i edges, and one staying inside has at most one.

For Y=B^- use the actual descending slope updates. At a cross edge from an inner A-view label j to an outer label i, label j's own incoming cross Y events (from still inner labels) all have smaller slope than this outgoing cross edge, hence have not occurred yet. M events make no Y increment. Thus the source Y_j for this cross event is zero, updating the outer Y_i to at least and at most one. Each component i<k has some inner target and Y=1; component k has none and Y=0.

It follows EXACTLY that
   W2_p1=V, W2_q1=HV;
   W2_p_i=W2_q_i=H^i V for 2<=i<k;
   W2_p_k=W2_q_k=H^k.
Each nonouter matched pair has prefix-compatible W1 and identical W2, hence overlapping actual rectangles. The outer pair is separated in W2. No cross component pair overlaps. Therefore the sharp k−1 overlap maximum is attained, not just a small counterexample. As a concrete k=3 short witness, one may instead use (r,s) centers (2,20),(3,21),(6,36) scaled by 10000, with deviations +/-1; this is the same positive strict A-center-cup mechanism.

## 4. Exact feasible positive G2 prices and mass 7/4

The above actual scan words give exact anchored ranks alpha,beta by the previous scan identity. They are:
 p_1:(0,2), q_1:(1,1);
 for 2<=i<k, p_i:(i,2), q_i:(i,1);
 p_k:(k,1), q_k:(k,0).
Set costs t=alpha+beta−1, i.e. both component-1 fees 1, middle p_i=i+1 and q_i=i, final p_k=k and q_k=k−1. All positive. Their mass is
   1+sum_{i=2}^{k-1}(2^-(i+1)+2^-i)+2^-k+2^-(k-1)=7/4
(with empty middle sum at k=2).

To verify genuine feasibility, let A=alpha,B=beta. Same-component old endpoints are consecutive and H=2<=B_p+A_q. Across components i<j, their original x order agrees with reverse A horizontal order. Any actual convex subset with those old x-extreme endpoints has
  H_uv <= j−i+1 + 1{u=p_i} + 1{v=q_j}.
Indeed in A-view its lower cup can take two points within a group only finally (outermost i), since local M slope high and cross afterward smaller, and can do so only if the final endpoint u=p_i. Its upper cap can take two points within a group only initially (innermost j), since preceding cross would be smaller than local M, and only if first endpoint v=q_j. A middle group cannot lie on upper cap: upper cap would then have three distinct centers including first/last, forming a cup contrary to cap. Thus at most one vertex from each middle group, plus precisely the indicated possible endpoint extras. This counts distinct vertices (the two chains share their extreme endpoints). All A-view convexity statements preserve actual convexity by the positive affine denominator.

Here B_u is 2 for u=p_i and 1 for u=q_i, since i<j implies i<k, and A_v=j. Therefore the bound for H_uv is at most B_u+A_v (use i>=1 and each indicator<=1). The exact original tight connector potential condition holds.

Finally H_ab=4: the direct a→b is the only lower cup because all old points above chord. An upper cap a→...→b cannot contain a cross R edge u→v, because that edge has slope strictly below the right-anchor ray at u. Every subsequent possible last old label w (at v or later) belongs to a strictly more inner component than u, so s_w>s_u and its right-anchor ray slope −1/s_w is strictly larger than −1/s_u, hence larger than the cross R slope. This is incompatible with decreasing slopes. (Equivalently use the prior general M-chain characterization of H_ab<=4.) Thus the cap can use at most two old points, and a,p_i,q_i,b is a cap for any M pair. This gives H_ab=4. With A_i+B_i=t_i+1, exact potential criterion (or summing all connector inequalities along any written sequence) proves G<=2; empty path attains 2. Hence the family really lies within the pinned feasible model. Its 7/4 mass is not equality, and it does not falsify any matching-only mass-two assertion.

## 5. Controls

Independent exact native replay verifies GP, middle matching, R cross classification, actual integer-rational projective scan words, all overlapping edges, direct H dynamic ranks, potential inequalities, exact dyadic mass and pinned budget in finite banks through large k. It also verifies the small explicit non-obvious witness above. No finite census is used for the general theorem.
