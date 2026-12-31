# Reciprocal cotangent legal-pair graphs are exactly line graphs: a sharp failure gap and smaller sparse test

This is a complete ordinary planar direction-only graph classification from the exact circle criterion. It gives a new exact extremal bound on failed pair identities and a more economical sufficient list. It does not assert that the ray inventory comes from a common multi-site point stock and does not improve a numerical global contrast threshold on its own.

Fix T>2, q=T/2, k=sqrt(q²−1). In the common-anchor chart, use m non-anchor projectively distinct direction triples (x_i,y_i,z_i) satisfying the exact anchor relation y_i+z_i=T x_i. Define their legal-pair graph: i,j adjacent exactly when their literal signed pair cotangent identity is satisfied. By the already proved circle parameterization, this is exactly when the line through P_i=(x_i,y_i) and P_j=(x_j,y_j), written y=cx-b, has parameters on the circle (c−q)²+b²=k². Each P_i lies on at most two distinct such lines. Denote these lines legal. We assume distinct projective directions in all frames; the converse construction will even preserve the full order.

## Exact graph classification

Every such legal-pair graph is the line graph of a finite simple graph G with m edges. To see this, use one vertex of G for every legal line containing at least two of the given points. A point belongs to at most two such lines. For every point with fewer than two such memberships, give it one or two fresh private dummy vertices, obtaining exactly two distinct endpoints. Regard that point as the edge between these two endpoints. Two different points cannot have the same unordered endpoint pair: shared real line pairs would mean the same intersection point, and private vertices cannot be shared. Thus G is simple. Two of its edges are incident exactly when the corresponding points share a legal line; consequently its line graph is exactly the original pair graph.

Conversely, every finite simple graph G with m edges gives a true direction inventory whose legal-pair graph is L(G), even with all three frame cotangent orders strictly agreeing. Choose a distinct parameter t_v∈(0,1) for each vertex v and legal line parameters

c(t)=q+k(1−t²)/(1+t²),    b(t)=2kt/(1+t²).

On (0,1), c is strictly decreasing and lies between positive numbers q−k,q+k, so the chosen lines do not have parallel pairs. For each edge uv of G use the intersection P_uv of lines u,v. Its precise x-coordinate is

x(t,u)=(b(t)−b(u))/(c(t)−c(u))=(tu−1)/(t+u),

y=c(t)x−b(t), z=T x−y. These are actual projective ray coordinates (1,-x), (1,-y), (1,-z), together with the common vertical anchor.

Here is a fully explicit generic-order argument avoiding any claim that arbitrary line intersections have consistent frame order. Fix t0∈(0,1), and assign t_v=t0+λ 2^v, λ>0 small. Distinct unordered edge pairs have distinct binary sums 2^u+2^v. The first-order change of x(t_u,t_v) from its common limiting value x0=(t0²−1)/(2t0) is

λ h (2^u+2^v),    h=(1+t0²)/(4t0²)>0,

since each of the two partial derivatives of x at (t0,t0) equals h. Moreover c'(t0)x0=b'(t0), so the first-order changes of y and z are respectively c(t0) and T−c(t0) times that same x change, both positive. Thus for sufficiently small λ all distinct pair intersections x,y,z have the same strict order (there are only finitely many comparisons). This also makes all intersection points distinct. At each such point the two selected circle lines already exhaust its possible legal lines. Therefore two distinct intersection points share a legal line if and only if their original graph edges share an endpoint. This proves exact L(G) realization. If T comes from rational r>1 then q,k are rational; choose rational t0 and sufficiently small rational λ to get literal rational rays. For arbitrary real T>2 the same argument gives real rays.

This is a classification of direction-pair graphs, not geometric point-stock realizability or an assertion that arbitrary lines in the physical plane arise as chord directions of one finite stock.

## Exact extremal failed-pair gap

For m≥4, if no common reciprocal metric exists for the whole direction inventory, the simple auxiliary graph cannot be a star: if all its edges shared a vertex, the vertex could not be private and every projected point would lie on its common legal line, giving the exact metric. Thus its maximum degree Δ≤m−1. If Δ≤2, its line graph has at most m edges because every graph edge is adjacent to at most two others. This is ≤binom(m−1,2)+2.

If Δ≥3, fix a maximum-degree vertex and its Δ incident star edges. Let p=m−Δ≥1. There are binom(Δ,2) adjacent pairs of star edges, at most binom(p,2) adjacent pairs of other edges, and at most 2p cross adjacent pairs: each non-star edge has only two endpoints, each touching at most one star edge. Hence the legal-pair count is at most

binom(Δ,2)+binom(p,2)+2p = binom(m,2)−p(Δ−2).

For 1≤p≤m−3, p(Δ−2)=p(m−p−2)≥m−3, by concavity of this quadratic and equality at both interval endpoints. Therefore a non-common inventory has at most

binom(m−1,2)+2

legal non-anchor pairs, equivalently at least m−3 failed non-anchor pair identities. With n=m+1 directions including the fixed anchor and all anchor identities satisfied, at least n−4 pair identities must fail. If fewer fail the exact common metric exists. This is a sharp **failure gap**, not a numerical approximation theorem.

Equality is attained by a simple star of m−1 edges plus one edge between two leaves. There is also an independent elementary rational direction witness for every m≥4: T=5/2, select m−1 points on y=2x with x=-1,0 and m−3 further distinct integers ≥5, set z=x/2; append D with (x,y,z)=(1,1/2,2). All three frame orders agree. The two legal lines through D reach exactly the two first collinear points (as in the previous four-ray triangle), so only two legal ties to D occur. The remaining points form a legal clique. Thus exactly binom(m−1,2)+2 legal pairs, and no common metric.

## Reduced sufficient sparse inventory

Retain the same anchor checks and the six non-anchor pair checks among four references, forcing the references onto one common legal line L. Choose two fixed distinct reference points P,Q on L. Let k0=m−4 be the number of remaining points.
- If k0=0 no further checks.
- If k0=1, use the previous three distinct reference contacts.
- If k0≥2, check every new point against the two fixed P,Q, and check arbitrary pairs among the new points forming a graph with no isolated vertex. Such a graph uses exactly ceil(k0/2) edges using disjoint pairs, and if odd one final edge to a paired point.

Indeed through P and Q there is at most one other legal line besides L. Those two other lines are either absent, parallel, or meet in a unique common point outside L. Thus among all new points passing the two-reference checks, at most one can be outside L. If there were such an exceptional D, its prescribed new-neighbor check connects it to a different point E, which must lie on L. This gives D three distinct legal lines to P,Q,E (because an off-line point's line intersects L at at most one point), contradiction. Therefore every point is on L. The total number of check identities, including the m anchor checks, is now

3n−5+ceil((n−5)/2),    n=m+1≥5,

with the stated one-point special case giving the same formula. This improves the earlier 4n−10 identity inventory once n≥7. It is an exact sufficient construction, not a minimum-size general graph claim; and its quantitative stability was not asserted here (the earlier three-reference quantitative sparse theorem still applies).

## Independent exact controls

The standalone standard-library replay builds ordered rational intersections from the parameter circle for up to 12 auxiliary vertices and verifies their actual dot/determinant cotangent equations. Exhaust all graphs on 2–5 auxiliary vertices, and sample varied densities plus star/star-extra cases through 12. 1202 actual rational direction banks, 40257 literal pair checks with 22371 failures, 7237 vertices reverse-reconstructed into a simple auxiliary line-incidence graph, largest stock 62. 955 non-common physical direction stocks verify the exact extremal bound, 149 attain it. Nine sampled banks passing the new sparse matching test verify a common metric. Separately 47 independent explicit sharp rational stocks m=4..50 give the exact failure gap, including 46 checks showing the matching-based inventory detects the off-line point. All exit zero. None of these synthetic ray banks is claimed to be a common eight- or multi-site chord stock.
