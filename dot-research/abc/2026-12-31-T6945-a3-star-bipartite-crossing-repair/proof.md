# A3: Plane repair of arbitrary star and bipartite crossing components in strict convex position

2026-12-31. Extension of the component-local pair repair in T2900 and of the insertion argument in main `paper/geometric-transversals/chapters/19-length.tex`. It does not solve the unrestricted strict-convex residual constant (~40.979 current universal bound), nor replace the previously established 3/2 global lower construction.

## 1. Exact geometric setting and conclusions

Take a planar stock of n sites in strictly convex position, so no three are collinear. An edge is individually admissible when for every ordered pair v,t on opposite open arcs of its two endpoints a,b,
\[
\min(|at|,|bt|)<|vt|.
\]
Distances and edge prices are genuine Euclidean lengths. As in the main chapter, every forced nearest-neighbor edge is admissible and crosses no admissible edge. Keep the forced union F, with total price W0. Let an admissible purchased residual graph H pay the remaining original ordered strict navigation rows. We may also consider H simply as a collection of individually admissible chords and require preserving EVERY row it pays at its own endpoints, including target sites outside each selected component.

Construct the proper-crossing graph on purchased residual chords, with adjacency for a proper segment crossing. Isolated chords can be retained.

**Star theorem.** Every crossing component whose crossing graph is a star (arbitrarily many leaves) can be replaced by a plane set of chords among its own endpoints, paying every original row of that component, at strictly less than twice its original total length for a nontrivial component. Thus if all nontrivial crossing components of a chosen admissible navigation graph are stars, their simultaneous repair gives
\[
C-W_0\le2(A-W_0),
\]
where A is the total price of that chosen graph and C the optimum plane price. This is conditional on the chosen admissible graph's crossing structure, not a universal theorem with coefficient 2 relative to unrestricted U.

**Bipartite theorem.** Suppose a nontrivial crossing component has bipartite crossing graph with maximum degree Δ. Write d(e) for a chord's crossing degree within the component, and ell(e) for the number of its crossing neighbors whose crossing degree equals 1. There is a plane repair preserving all of the component's original rows, of total length at most
\[
\frac12\sum_e (\Delta+2+d(e)+\ell(e))|e|
\le \frac{3\Delta+2}{2}\sum_e|e|.
\]
When this crossing graph has no leaves, the bound improves to (Δ+1) times its original length. This is a uniform-in-component-size bound for bounded crossing degree, whereas the earlier arbitrary-component triangulation bound is 2k−1 for k chords. For degree-two even cycles it gives factor 3. For stars the sharper factor 2 above applies, regardless of degree. The more precise instance-dependent formula in §3 may be used rather than either coarse bound. No assertion is made that unrestricted optimal graphs always have these crossing structures.

## 2. Two-color face grouping and genuine ordered row preservation

Choose one crossing color K as fixed chords, and let M be the other color removed. Both are plane by the proper-crossing coloring (shared endpoints allowed). Every M chord meets some K chord, since the component is nontrivial and connected. Use the hull boundary plus K as a geometric dissection; boundary sides are not automatically purchased or charged.

For each marked end s of a removed chord su, follow it from s to the first K chord ab that it properly crosses, at contact o. The fragment so obtained lies within the face R entered from s and reaches side ab in its relative interior. An edge cannot encounter a different station along its interior because the stock is strictly convex with no three collinear. Every row s→t previously paid by u is improved by at least one of a,b. If t is on the far side of ab from s, its admissibility test at (s,t) gives that strict improvement. If t is on the near side, u is on the far side, and the test at (u,t) gives an endpoint closer to t than u, hence also strictly closer than s. If t=a or b it is itself the improving endpoint. This uses the admissibility of the fixed side and the actual original strict progress comparison.

Group the marked source ends by their face R and the first side ab reached. If several removed chords from the same s reach that same side, record all their rows but keep only one representative incoming fragment (e.g. shortest) for the geometric charge. All their rows have the same two candidate helpers a,b by the preceding argument. Let the distinct sources in a group be s_1,...,s_g in boundary order along the face chain from a to b not using side ab. They are distinct from a,b. Its representative fragment lengths are x_1,...,x_g, and contacts o_1,...,o_g. Since the original M chords were plane, those fragments do not properly cross. The contacts are distinct and appear in the corresponding order from a to b along side ab; otherwise the boundary endpoints alternate and the fragments properly cross. Equality of contacts from distinct fragments would also give a proper crossing (no collinear distinct chords).

Take any Euclidean Delaunay triangulation of just the group stock {a,s_1,...,s_g,b}; do not charge side ab twice. For a source s_i and each assigned target t, at least one of a,b improves toward t. Hence t is strictly outside the ordinary closed Voronoi cell of s_i on this group stock. That cell is the intersection of the halfspaces of true Voronoi-facet neighbors, so one of those neighbors strictly improves the row and is a triangulation neighbor. This applies to t outside the group hull and at cocircular degeneracies (true facet edges occur in every Delaunay triangulation). For three group vertices the same statement is immediate. Thus the triangulation pays all assigned rows.

### Compatibility within the dissection

For distinct face groups there is no proper crossing across different face interiors. Within one face, consider a representative incoming segment from a marked end toward its contact on side e. It divides the convex face into two parts. Any other side e' and the ends reaching that side are all on one closed side of this cut because their incoming fragments do not cross it and contacts lie in side interiors. Consequently any chord among that other group's endpoints avoids this segment. Reversing roles, such a new chord (whose endpoints are true boundary sites) leaves all sources and the side of the first group on one closed side unless it is itself the shared boundary side. Hence any chord of the first group avoids properly crossing it. The same conclusion holds for shared original source vertices, which lie on the cut boundary and do not count as proper crossings. This is precisely the face-separation argument of the main insertion proof, now applied to every pair of groups. Each group's triangulation is already plane. All new chords therefore are jointly plane with the fixed K chords.

## 3. Group price and the two-color bound

Write B=|ab|. The length of the chain a,s_1,...,s_g,b is at most
\[
 B+2\sum_i x_i.
\]
Indeed the chain can be compared edge by edge to the walk from a to o_1 to s_1 back to o_1 to o_2 to s_2 and so forth through o_g to b. Contact order means the intervening side-walk lengths sum to B. Each source fragment is counted twice. A triangulation of the g+2 strictly convex group sites has g−1 internal diagonals. Each diagonal joins endpoints of the fragments or a,b and so has length at most B+Σx_i by the triangle inequality through their contacts. (Endpoints a,b contribute zero fragment lengths.) Thus the total newly added group length, excluding its already fixed side, is at most
\[
                 g B+(g+1)\sum_{i=1}^g x_i.                 (1)
\]
For g=1 this is simply the two spokes from s_1 to a,b; no internal diagonals.

Let g_e denote the sum of distinct marked source counts in the at most two face-side groups of a fixed e∈K. Each M chord crossing e can give at most one first-contact orientation at e if it crosses at least two K chords (its first and last contacts along the chord are distinct); if it crosses only e, it can give two, in its two opposite face groups. All its crossing neighbors are in K. Consequently
\[
 g_e\le d(e)+\ell(e),\qquad g\le d(e)\le\Delta
\]
for each single face-side group. Deduplication of sources only lowers these counts. The sum of all representative incoming fragment lengths is at most Σ_{f∈M}|f|: for each removed edge the two end fragments are internally disjoint, as they reach its first fixed crossings from opposite ends. Shared endpoints or duplicate group rows do not add a fragment.

A more precise bound for this choice of K is the genuine instance-dependent expression
\[
 L_K \le \sum_{e\in K}(1+g_e)|e|
       +\sum_{\text{face-side groups }G}(|G|+1)
         \sum_{s_i\in G}x_i.
\]
This includes the fixed K price once and charges side cost once per distinct incoming source. Duplicate new edges can only reduce the bought length. In particular
\[
 L_K\le\sum_{e\in K}(1+d(e)+\ell(e))|e|+(\Delta+1)\sum_{f\in M}|f|.
\]
Apply the construction also keeping M and removing K. The smaller price is at most their average, which is the refined sum in §1. Since ell(e)≤d(e)≤Δ, the coarse bound follows; if no leaf then ell(e)=0. For a path component with an odd number of chords, choosing the color containing both path leaves makes all removed vertices have crossing degree 2 and no fixed chord receives a double leaf charge, giving factor 3 too; the general refined bound also handles even paths.

## 4. Arbitrarily large star components

For a crossing star with at least two leaves, keep every leaf and remove only the center chord f. Those leaves are mutually noncrossing. The two ends of f encounter the distinct first and last leaves e_1,e_2; each of the two groups has exactly one marked source. The two fragments have total length strictly less than |f|, because the first and last proper contact points are distinct interior points of f (two distinct leaf chords cannot intersect each other there). Formula (1) gives new edges of total length at most twice the fragment sum plus |e_1|+|e_2|. Add the fixed leaf cost:
\[
 L < 2|f|+|e_1|+|e_2|+\sum_{e\text{ leaf}}|e|
   \le 2\sum_{e\text{ in component}}|e|.
\]
This includes a path of three crossing vertices as a special case. With exactly one leaf (two crossing chords), use the four-side quadrilateral repair of T2900, whose perimeter is strictly less than twice the combined diagonal lengths and repays both endpoint sets. Thus the factor 2 is valid for all nontrivial stars, not merely crossing matchings. The prior four-endpoint pair-local lower shows factor 2 is sharp as a supremum on the broader component-repair class containing stars, but no sharp separate lower for prescribed large star degree is claimed.

## 5. Independent components and the forced union

For any connected proper-crossing component and original chord f outside it that crosses none of its members, all component endpoints lie in one common closed halfplane of the line of f. To see this, the supporting chord line meets the strictly convex global hull exactly in that chord; each original component edge lies on a closed side, and crossing-connected edges cannot change that side. No identical edge outside the component is present. Hence every new chord among those endpoints avoids f. Apply this in both directions to distinct components, giving the simultaneous noncrossing replacement from T2900. Forced edges are individually admissible and cross none of the original admissible chords (main 19-length.tex), so the same argument leaves every repaired chord compatible with F. Isolated original residual edges may remain unchanged.

Every old marked row retains a genuine strict improving neighbor, and forced rows remain covered. The union is therefore a valid plane strict-navigation graph, with its residual price bounded by the sum of the independent component charges. It is unnecessary to assume its new edges individually admissible in advance; complete plane navigation implies such admissibility by the main theorem. This is an instance-structural residual comparison, not a result about an artificial change to the point count or mandatory global Delaunay restrictions.

## 6. Independent exact control

Run `node replay.js` and compare `data.json`. Integer convex coordinates are generated as geometric proposals near circular stocks and all tested orientations/strict comparisons are exact BigInt. It includes explicit stars of degrees 2 through 12, complete bipartite crossing arrangements, and random unions of two plane chord sets, retaining actual admissible chords only. Each nontrivial component is repaired using BOTH choices of crossing color. The checker constructs the actual face dissection, finds strict proper first intersections by rational parameters, merges duplicated incoming source marks per face/side, verifies strict contact order, reconstructs genuine Delaunay group triangulations from exact incircle determinants, tests every assigned actual target improvement, and checks proper crossings in the full union including other components and true forced edges. Length estimates use outward integer-square-root intervals; finite control does not replace the analytic proof.

Archived: 157 physical stocks with 84,036 strict convex triple determinants, 198 nontrivial crossing components (61 stars), 277 isolated chords, 1,346 face-side groups, 567 duplicate-source merges, 2,754 incoming contacts, 841 ordered-contact checks; all 21,599 actual old paid rows handled by the admissible side endpoints and then by a true Delaunay group edge. 1,377 face splits, 1,377 side-load bounds, 46,899 noncrossing checks, 2,692 length-control inequalities, 396 two-color coarse/refined bounds, 61 genuine star factor-2 controls, and 111 nontrivial components with shared endpoints. Maximum component size 18 and maximum source-group size 12. All 157 mixed-bank repaired unions are noncrossing with the actual forced nearest-edge union.
