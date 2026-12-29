# C5 — All-vertex deletion via capped inverse upper triangulations; one-blocker sphere identity

Scope: distinct finite points P in R^3, n≥6, no four coplanar and no five cospherical. Exact traces are ordinary Euclidean balls, all made strict by finite radius perturbation. This note extends the earlier interior-only deletion-cavity and inverse-essential packets, without asserting a resolution of H(16,3).

## 1. Inverse convex hull, named boundary site, capped link

Fix any physical vertex v (possibly on the convex hull), translate v to the origin and invert the remaining labels, forming
```
Y = {0} ∪ {u_p=(p−v)/||p−v||² : p∈P\{v}}.
```
The label 0 is synthetic and represents v at infinity. It is in the hull boundary iff v was a physical hull vertex; in the generic case it is then a vertex. Indeed, signs of supporting linear forms through 0 are unchanged by the positive radial inversion factors. For an interior physical v the conical span of its directions contains every direction, so 0 is interior.

The real hull vertices of Y are precisely the d exact two-point neighbors of v in the original stock: the inverse containing-0 ball can omit just u_x iff u_x is outside the convex hull of the other inverse labels, as in the inverse-essential packet. Let δ=1 for v on the old physical hull, 0 otherwise. The inverse hull has d+δ vertices and triangular facets.

The inverse hull boundary sphere is precisely the original simplicial Delaunay link of v, capped by synthetic 0 on the boundary if δ=1:
* A hull triangular facet of Y on three real labels is supported by an affine plane n·u=t with all remaining labels including 0 strictly on the same side. Orient it so this side is n·u<t, t>0. Divide by t; the inverse plane corresponds to the sphere through original v and the three contacts, with all other sites strictly outside. Hence these facets are exactly original Delaunay tetrahedra incident to v with v removed.
* A facet of inverse hull containing 0 has a linear supporting plane. Its sign on real inverse sites is the same as on the original physical directions. Thus such facets are exactly original physical convex-hull triangles incident to v, replacing v by synthetic 0. Similarly an inverse hull edge incident to 0 corresponds precisely to a physical hull edge incident to v. In particular if δ=1 and r is the physical hull degree of v, the synthetic 0 has boundary degree r in this cap.

This construction produces a genuine hull sphere even for boundary v: the old Delaunay link disk is capped along its boundary.

Y is also generic: four coplanar inverse points imply a sphere through v and four original sites, or a plane through v if the inverse plane contains 0, forbidden by the hypotheses. Five cospherical inverse points imply five cospherical original points when their sphere misses 0; if the sphere includes 0 it inverts to a physical plane containing at least four original sites. This applies when 0 is itself among the contacts as well. All upper tetrahedra in the following are simplicial.

## 2. Interior edges of the inverse upper triangulation

Take the genuine upper/farthest-site Delaunay triangulation of Y, using all d+δ hull vertices and no other vertices. Recall that an upper edge is characterized by a sphere through its two contacts strictly enclosing every other inverse label.

Write c for the number of new original exact pairs arising upon deletion of v, and q for the number of original interior sites newly exposed as physical hull vertices by deletion (q=0 if v interior). Then the inverse upper triangulation has exactly c+q interior edges, in two categories.

### Real-real edges

For two real inverse hull vertices u_x,u_y, an upper edge exists iff {v,x,y} is an exact original trace. In one direction, shrinking a strict enclosing contact sphere gives the inverse omission of x,y, while retaining synthetic 0 strictly inside, which maps to the original triple. In the other direction, both physical vx and vy are exact because x,y are inverse hull vertices. Thus all four strict inclusion/omission patterns on x,y with v kept are attainable in the inverse space, always keeping 0 and all other labels inside. The convex hull of the two-contact outside-score vectors from the four orthants contains 0; convex combination gives a strict enclosing sphere through the contacts, proving the upper edge.

If xy itself is original exact, then all three pairs and the triple vxy are exact, so vxy is an original Delaunay triangle by the all-subsets contact criterion. Thus xy is an inverse hull boundary edge. Conversely every such boundary edge gives a Delaunay triangle. Every real-real **interior** upper edge is therefore an exact original triple vxy with missing pair xy, precisely a new exact pair after deleting v. Indeed any new pair must have contained v in its original witness; a pre-existing strict witness otherwise contradicts that it is new. Conversely deleting v from a true exact triple makes its missing pair exact. The two endpoints are old neighbors of v by exact-triple connectivity. This proof applies to all v, boundary or interior, without invoking an interior cavity hypothesis.

### Synthetic-real edges

This category exists only if v is a hull vertex. An upper edge 0,u_a is equivalent to a physical affine supporting plane exposing a uniquely in P\{v}, with v strictly on the outside side. A sphere through synthetic 0 has outside score ||u||²+A·u (zero constant), with all other inverse labels negative except contacts. Multiplying by ||p−v||² gives the physical affine score 1+A·(p−v), positive at v, zero at a, negative elsewhere. Conversely such a plane can be normalized to this expression and inverted; its contact sphere has positive radius because the two contacts are distinct.

If a was already a hull vertex of P, choose another strict exposing affine functional at a in all of P; its value at v is strictly smaller than at a. Combining the two exposing functionals to tie v and a keeps all other labels strictly below both, proving that va is an original physical hull edge. Thus upper edges 0,u_a for old hull vertices are boundary edges of the inverse hull. Conversely every such boundary edge is also upper, as hull edges lie on the upper subdivision.

If a was not an original hull vertex but becomes a hull vertex after deleting v, any strictly exposing functional for a among P\{v} has v strictly above a (else a would also be a hull vertex in P; if tied then it is an exposed hull edge of P and a is still a hull vertex). Hence it yields the synthetic-real upper edge, necessarily interior. Conversely such an interior edge's real endpoint must be a newly exposed vertex. So there are exactly q synthetic-real interior edges. All old hull vertices except v persist, and for hull v one has q=h(P\{v})−h(P)+1.

## 3. Universal cavity and link restrictions including hull vertices

The inverse upper triangulation is a simplicial 3-ball with boundary the capped link and **all** vertices boundary. Let D=d+δ and C=c+q. Its tetrahedron count T and interior triangle count F_i are, by Euler,
```
T = D−3+C,
F_i = D−4+2C,
dual cycle rank = C.
```
Every structural result in the deletion-cavity packet therefore applies to this capped link for boundary vertices too. In particular:
* C≤2 forces a boundary link vertex of degree ≤4; C=0 gives degree 3; C=1 with no degree-three vertex gives a suspension of a cycle.
* If n_j counts degree-j boundary vertices, the star length k_e of any interior edge and its number A_e of interfaces to outside tetrahedra obey k_e≤2A_e+n_4 and A_e≤2C−2+n_3.
* Write p for number of distinct endpoints of all interior edges, s for number of adjacent pairs of those edges, and σ for number of non-facial boundary three-cycles. Then D−n_3−n_4≤p+2s+3σ, and p+2s≤C²+1 for C≥1. In particular if the capped link has minimum degree ≥5, σ=0 and D≥12, then the deletion price satisfies c+q≥4.

If v is hull and its original physical hull degree r≥5, any low-degree capped link vertex in the first statement must be real, not the synthetic cap. If q=0, the price c is exactly the ordinary new-pair count even at boundary v.

One also obtains the exact local count of original triples vxy whose endpoints are both old neighbors of v:
```
3d−6+c       (v interior),
3d−3−r+c     (v hull).
```
Indeed these are all real-real inverse upper edges. The total upper edge count is 3D−6+C. In the boundary case remove all r+q upper edges incident to synthetic 0, leaving the second expression.

## 4. Exact one-blocker sphere count and marked five-sets

An inverse upper tetrahedron with four real vertices is precisely an original four-contact sphere which strictly contains v and strictly excludes every other noncontact site. This follows from inversion of a sphere strictly containing synthetic 0: the inverse ball's outside corresponds to the original ball's inside and the original v is inside. Equivalently it is a new Delaunay tetrahedron on deleting v not present before deletion. Such a sphere is unique because its four contacts are affinely independent. Call the five-set consisting of its contacts and v **marked at v**.

A second characterization: a five-set T containing v is marked at v iff **every** subset of T containing v is a true original exact ball trace. The forward implication is simple affine interpolation at four contacts: perturb their scores by any sufficiently small prescribed signs, keeping v and all outsiders strict. Conversely invert about v. The 16 inclusion/omission patterns on the four real labels are attained by inverse balls strictly containing 0 and all other sites. The convex hull of their four-label outside-score vectors contains 0 by the opposite-orthant separation argument. A convex combination gives an enclosing sphere through the four labels, strictly enclosing synthetic 0, hence the one-blocker sphere after inversion. (The score normalizations have a fixed positive quadratic coefficient in this argument.)

If v is interior, all T=d−3+c inverse upper tetrahedra are real-only and count as marks. If v is hull, the star of synthetic 0 has as link a triangulated disk with boundary cycle length r and q interior vertices (the q neighbors of 0 joined by interior edges). Euler gives exactly 2q+r−2 triangles in that disk, i.e. that many upper tetrahedra containing synthetic 0. Subtract from T=d−2+c+q. The mark count at v is thus
```
d+c−3         (v interior)
d+c−q−r       (v hull).
```

Let m be original exact-pair count, h physical hull vertex count, B exact induced-path triple count, Q=sum_v q_v and M count of marks over all five-sets. Sum these local identities, using sum_v d_v=2m, sum_v c_v=B (each path triple has unique missing pair and unique center), and sum_{v hull} r_v=6h−12. This yields the exact global identity
```
M = 2m + B − 3n − 3h + 12 − Q.                       (5)
```
Furthermore Q≤3(n−h): for each original interior point a, the hull vertices v whose removal exposes a are essential convex-combination labels for a in original physical coordinates. A containing tetrahedron exists by Carathéodory and genericity; if all four vertices were essential, any extra point yields a replacement by the ray-to-boundary argument of the inverse-essential packet (n≥6). Hence at most three deletions can newly expose a. This is an upper bound on the total number of exposure events, not the number of distinct exposed sites.

Every five-set has at most three marks. If it had four or more, every subset of size at least two contains a marked vertex and so is exact; singletons and the empty trace are always exact. But all 32 strict sign patterns cannot be realized for five fixed sites by four-dimensional affine ball scores: their affine image on the five labels has dimension ≤4, yet vectors in all 32 strict orthants have convex hull containing 0 in its full-dimensional interior.

In fact a three-mark five-set corresponds **bijectively** to a missing pair having exactly three completion centers.
* If three marks occur, the remaining two labels must be a missing pair, because otherwise all subsets of the five-set would be exact by the same reasoning. Every marked vertex completes that pair, giving saturation by the known ceiling.
* Conversely suppose vx is missing with three completions a,b,c. Invert at v. By the strict negative-cone criterion in inverse-essential, every remaining relative inverse vector (including synthetic 0) has all three coordinates strictly negative in the basis u_a−u_x,u_b−u_x,u_c−u_x. The affine plane through u_x,u_b,u_c thus separates u_a from all other inverse labels (except its three contacts), including 0. Normalize its inside side to a negative score with value −1 at 0. In original coordinates this is a sphere through v,x,b,c, strictly containing only a and excluding all others. Therefore this five-set is marked at a, and cyclically at b and c. There cannot be more than these three marks. Their complement recovers the missing pair, proving bijection.

Thus (5) connects an inventory of strict one-blocker spheres, known saturated missing-pair structures, the ordinary pair/triple counts, and a verifiable global hull-exposure correction. It also yields a lower bound on the number of distinct exact five-sets with at least one mark, M/3, potentially improved by counting the known saturated missing pairs. The identity alone does not settle five-set safe omissions.

## 5. Independent real controls

Reused six integer 16-point controls from the cavity and inverse-essential packs. The audit is independent Cramer interpolation of all original and all 96 inverted stocks. In inverse coordinates each homogeneous affine row is multiplied by its positive squared physical distance D_i, becoming [D_i,p_i−v]; its norm target is 1 for a real label and 0 for synthetic 0. This evaluates sphere signs exactly without common denominators. It compares:
* ordinary actual pair/triple catalogue (strict earlier controls) to real-real upper inversion edges and all neighbor-neighbor link traces;
* original Delaunay links and convex-hull facets to the full capped inverse boundary;
* original Cramer sphere inventories after deleting v to all real-real interior upper edges and all real inverse upper tetrahedra;
* newly exposed original hull vertices to synthetic edges;
* all Euler, link-degree, edge-star and separator inequalities, all local and global mark identities, and exact equality of saturated missing-pair and three-mark inventories.

Additionally for every one-blocker sphere, all 16 choices of contact signs are given explicit affine Cramer perturbations and checked for positive radius squared and every one of the 16 strict power signs. No numerical tolerance is used.

Totals: 96 real deletions/inversions (52 interior, 44 hull), 174,720 original raw power comparisons, 174,720 inverse four-contact spheres and 2,795,520 inverse raw power comparisons; 274 real and 34 synthetic added edges (308 edge-star bounds), 2,260 true neighbor-neighbor link triples, 938 actual upper inverse tetrahedra. Exactly 766 one-blocker four-contact spheres (454 distinct five-sets with one mark, 117 with two, 26 with three), 196,096 strict perturbation power comparisons. The independent saturated missing-pair inventory also has exactly 26, with equality of actual label masks. All checks pass. The exact six reports can be regenerated by audit.js input.json.

**Scope and novelty.** Basic triangulated-ball Euler, the three-completion ceiling and saturated-pair geometry are established in the monograph and used here. This packet extends the deletion-cavity structural constraints to physical hull points using the inverse capped sphere, and gives exact real/synthetic edge correspondence, local mark counts and the aggregate identity (5). These are strict checks on any generic 16-point stock; they are not a proof that it has a safe five-set. Both unrestricted values 11 and 12 remain possible at the present stage.
