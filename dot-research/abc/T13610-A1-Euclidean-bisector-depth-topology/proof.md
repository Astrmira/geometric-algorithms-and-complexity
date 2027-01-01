# A1/A4/C5 — Actual Euclidean pair rank regions realize arbitrary affine depth topology on the bisector

## 1. The exact geometric realization

Fix an arbitrary finite generic arrangement of strict affine halfspaces in R^{d−1}, d≥2,

H_j={s : u_j·s>b_j}, u_j≠0, j=1,...,m.

Here generic means that at every common boundary point the tied hyperplane normals are linearly independent (in particular at most d−1 boundaries meet there; parallel lines with distinct intercepts cause no simultaneous-tie problem). For every k∈{2,...,m+2} define its closed depth sublevel

L_{k−2}={s : #{j : s∈H_j}≤k−2}.

**Theorem.** There is a genuine Euclidean stock of m+2 distinct sites in R^d, all strictly lower exposed for the squared-distance scores, with a fixed pair p,q such that the actual (free) top-k pair region in query space strongly deformation retracts onto L_{k−2} in their bisector. The same stock realizes all k simultaneously. If the halfspace coefficients are rational, all sites can be rational, without evaluating a square root. No claim that arbitrary convex/closed sets are halfspace-count sublevels: the exact realized family is that specified above.

Set p=(0,−h), q=(0,h), h>0. For each j take a small λ_j>0, with h²+2λ_j b_j−λ_j²||u_j||²>0, and put

a_j=(λ_j u_j, sqrt(h²+2λ_j b_j−λ_j²||u_j||²)).

At a query (s,0) on the true bisector p,q,

||a_j−(s,0)||²−||p−(s,0)||²=2λ_j(b_j−u_j·s).

Thus a_j is strictly nearer than the endpoints on exactly H_j. Distinct choices of the small positive λ_j avoid collisions with each other and the two endpoints. All sites are strictly exposed as the nearest neighbor at their own positions. This is an actual Euclidean scene, not independent abstract rankings.

For an entirely rational construction take h>0 rational, choose small rational δ_j>0, write t_j=b_j/h−δ_j and

λ_j=2(b_j−h t_j)/(||u_j||²+t_j²)>0,
a_j=(λ_j u_j,h+t_j λ_j).

Expanding the squared norm gives ||a_j||²−h²=2λ_j b_j exactly. As δ_j↓0 the scale tends to zero and the point tends to q. Vary the rational δ_j independently to keep sites distinct; the formula never needs irrational coordinates. A label's xy-direction is nonzero, and its λ_j can be chosen arbitrarily small in a nontrivial interval because λ_j is continuous nonconstant at δ=0; avoiding finitely many coincident xy positions suffices.

## 2. True cap membership and strong deformation retraction

Define the actual pair rank region R_{pq}^k as the closure of queries whose strict top-k set contains p and q. Equivalently this is the union of closures of genuine top-k open cells selecting both; it is not the naïve intersection of two individual closed rank regions at false cutoff ties.

On their bisector \{t=0\}, the displayed exact signed differences show that if more than k−2 competitors are strictly nearer, the query cannot be in R_{pq}^k (the strict signs persist). Conversely if at most k−2 are strictly nearer, use independence of the normals of the simultaneously tied H_j to take an arbitrarily small step within the bisector making every tied competitor strictly farther, while preserving every strict comparison. Then perturb off the bisector slightly and generically to remove the endpoint tie and any other score ties without changing the existence of a top-k set containing both. Thus

R_{pq}^k∩\{t=0\}=L_{k−2}×\{0\}.

No genericity of unrelated score ties off that bisector was needed, only the stated exact genericity of the comparison halfspaces in it.

On the side where q has smaller score than p, consider a query x whose actual strict top-k set contains both. Follow the segment from x toward the exposing query p itself (where p has strictly lowest squared distance score), stopping at the first meeting with the bisector. Each other site's squared-distance difference relative to p is affine in x and strictly positive at p. Along this segment every competitor initially farther than p stays strictly farther, so the number of competitors closer than p cannot increase past its initial value. Until reaching the bisector q remains closer than p, so both continue to belong to a true top-k set. In particular all labels excluded from the starting strict top-k set stay strictly farther than p and q, so even at irrelevant intermediate ties the query is in the closure of genuine top-k cells selecting both. Taking closures makes the segment construction valid on the entire side of R_{pq}^k. Meeting the bisector is a continuous map since the endpoint p lies strictly on the opposite side; it fixes queries already on the bisector. Straight interpolation to that meeting point is therefore a strong deformation retraction of this part onto the bisector region. Do the symmetric construction with q on the other side. They agree identically on the bisector, giving the claimed strong deformation retraction of the entire region.

This is the same exposing-slope path principle as in the A4 planar affine Euler packet. It also explains why dependence on the query dimension becomes qualitatively different at d=3: the bisector has dimension 2 and may already have genuine holes and disconnected components despite every site's singleton rank region being star-convex.

## 3. Concrete topology and fixed-rank obstruction as n→∞

In R³ take the five integer sites

p=(0,0,−4), q=(0,0,4),
a=(1,0,0), b=(0,1,0), c=(−1,−1,0).

They have full-dimensional genuine Euclidean score geometry. On the bisector the three strict closer halfplanes are

s_x>−15/2, s_y>−15/2, s_x+s_y<7.

Their joint intersection is a bounded open nonempty triangle. For k=4, both endpoints can belong to the top four iff at most two competitors are strictly closer. Its bisector region is the complement of this open triangle, including its boundary. Retraction above shows that the full true pair region is homotopy equivalent to a circle, with c=1, β1=1, β2=0, χ=0. In particular an all-exposed squared-Euclidean three-dimensional rank region can have intermediate homology. This invalidates any naive use of the two-dimensional free-pair acyclicity (after retaining only component duplicates) in dimension three.

The obstruction survives arbitrarily many added Euclidean sites with k=4 fixed. Choose a compact annular collar enclosing the original triangle, contained in e.g. [-20,20]². All new sites sufficiently far in R³ have squared-distance comparison to p strictly positive throughout this compact set and the original triangle (uniformly since the query positions there are bounded); they cannot change its strict nearer-count. Choose distinct far sites, if desired generically so all induced bisector halfspaces also have independent simultaneous ties. The finite nondegenerate avoidance conditions are compatible with distances being sufficiently large. The collar remains allowed and its interior triangular hole remains forbidden. A loop in that collar winds nontrivially around a point of the excluded triangle, hence cannot be null-homologous in the new allowed sublevel (it is inside R² minus that point). The same pair retraction gives β1≥1 of the actual query region for arbitrarily large n, even k/n→0. No assumption on practical high-dimensional HNSW latency or recall follows.

More elaborate exact topologies already available for affine halfplane depth sublevels transfer directly. For example the previous actual ten-label minimal 3-fold planar halfplane cover, with its rational near-opposite offsets and independent line normals, has at threshold≤4 a connected allowed region with six distinct bounded complementary components. The rational bisector construction with two additional endpoints yields an actual Euclidean top-six pair region with six independent intermediate cycles. This is not merely a formal rank graph: each halfplane is the strict squared-distance comparison of one actual rational site to both endpoints on their true bisector. The finite planar collar loops around the six disjoint holes witness six independent winding classes; the full pair deformation gives the same rank lower in query space.

Prior adjacent work: Biswas–Cultrera di Montesano–Edelsbrunner–Saghafian, 'Counting Cells of Order-k Voronoi Tessellations in R³ with Morse Theory', SoCG 2021, https://doi.org/10.4230/LIPIcs.SoCG.2021.16, already studies planar arrangements on Euclidean bisectors and Euler sublevel counts; singleton higher-order rank regions are classically star-shaped. The present independent result gives an explicit rational converse realization of arbitrary generic halfplane-count arrangements on a given pair bisector together with the true full-rank pair deformation and the all-exposed fixed-k intermediate-homology counterexample. No priority claim beyond this checked derivation.

## 4. Independent exact physical controls

Run verify.py. It embeds all given rational halfspace coefficients as distinct rational actual sites via the explicit formula and checks exact squared norms and comparison coefficients. For seven generic planar arrangements (58 competitors total) it clips the full line arrangement using Fraction, checks all 3211 actual Euclidean score signs at 313 cell centroids, constructs 392 vertices and 698 edges, and calculates the true bisector sublevel components/holes independently by selected cell union and complement adjacency. The literal triangle control has β1=1 and the literal ten-label cover at allowed count4 (k=6) has c=1, χ=−5, six bounded holes. Samples in ambient dimensions 4,5,7 give 3000 additional exact signed squared-distance comparison identities, verifying the rational algebra without inferring topology from sampled signs. Forty explicit distant integer competitors each have a uniform positive comparison margin over the stated square. The companion all-dimensional Euler-polynomial replay independently assembled the whole 3D arrangement of the actual five-site integer stock and a seven-site far extension and obtained β1=1, χ=0, c=1, β2=0 for their true top-four pair regions.

This is a topology-realization theorem and concrete obstruction relevant to A1 query rank geometry, A4 lifted depth, and C5 real ball traces, not a solution of their general global extremal numbers.
