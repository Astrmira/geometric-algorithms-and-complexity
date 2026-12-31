# All-tight incidence deficit at least seven: actual finite H(16,3) control (2026-12-31)

## Statement and scope
Let K be the boundary of an actual prime simplicial convex 4-polytope on 16 vertices arising in the hypothetical no-safe-five ordinary 3D ball-trace case, hence min degree at least 5. Use genuine tight edges, i.e., edges whose link is a 3-cycle; let t count them, f3 count facets and D=2f3−3t. **D≥7.** This strengthens the previous D≥6 in ../deficit-six/manifest.json. The older maximal-repair-star deficit is a different incidence statistic; this is not an unrestricted H(16,3) solution.

Background from the preceding theorem: tight edges in any tetrahedron are disjoint (adjacent tight edges imply a degree-four vertex). Therefore every triangular ridge contains at most one tight edge. Mark bad ridges as those with no tight edge. Tight incidence counting gives exactly D bad ridges. In the tetrahedral dual graph the subgraph H of dual bad-ridge edges has vertex degree 0/2/4, according as the tetrahedron has 2/1/0 tight edges. H has no triangles: three mutually adjacent tetrahedra, with normal manifold ridge incidence, form the cyclic three tetrahedra around a tight edge; their three common ridges contain that edge. This also excludes a full dual chord joining vertices two apart on any simple H-cycle. Earlier proof excludes D=0,1,2,3,4,5 under these assumptions.

## 1. D=6 classification
If D=6, H consists of exactly one simple 6-cycle: every nonempty even graph decomposes into cycles, each of length at least 4. Each of its six tetrahedra F_i has exactly one tight edge, namely
t_i = F_i \ (F_{i-1} ∩ F_i ∩ F_{i+1}).
All index arithmetic is cyclic. Nonconsecutive tetrahedra cannot be adjacent in the full dual at distance 2. There can be at most one opposite chord: two opposite chords in a C6 would give a pair of nonadjacent tetrahedra with three common neighbors. In a simplicial closed 3-manifold, distinct nonadjacent tetrahedra with common neighbors intersect in precisely two vertices, and each common neighbor is those two plus one label from each of the exclusive two-label complements. Three such possibilities repeat an exclusive endpoint on one side, which would put three tetrahedra through the same ridge. Thus at most two common neighbors.

The standalone finite enumeration verify.py covers all six-set cycles by starting from F0={0,1,2,3}, replacing one element at each step with any absent existing or next fresh label, rejecting repeated facets, distance-two adjacencies, and more than one opposite chord, and enforcing closing ridge. It need not quotient permutations of labels within F0, hence counts are labeled first-appearance patterns rather than isomorphism counts.

Output: intersection size, union size, opposite chord count → multiplicity:
(0,6,0): 24; (1,7,0): 360; (1,7,1): 72; (2,8,0): 12.
Every one of the 24 empty-intersection patterns has two equal t_i=t_j whose two complementary pairs have union size >3. Real tight-edge link has only three vertices, impossible. The exact canonical list of these witnesses is 1010 bytes, SHA256 0d67c3722ce1bd5ceb7d90b16ec1a7c3671be8ad354031c63fba4f9de52f6276. All remaining cases share an actual vertex a.

## 2. A topological parity law for vertex-supported single bad cycle
More generally let K be any simplicial PL 3-sphere on n vertices, with genuine tight edges forming a matching in each facet, and assume all bad ridges form one simple dual cycle of length D, whose facets all share a vertex a. Then n odd iff D even, in the parity sense n−1 ≡ D mod 2. In particular n even forces D odd.

To prove, set b(e)=0 for a tight edge and 1 for any other true edge, modulo two. Every nonbad true triangular ridge has one tight edge, so db=0 on it. Every bad ridge contains a because both incident facets in the cycle contain a, so b on the full antistar K−a is a cocycle. The induced antistar deformation retracts S³ minus a via radial normalization within each simplex containing a; it is contractible. Thus b=dc for a binary label c on its vertices. Write A={c=0}, B={c=1}. Same-c edges are exactly tight edges in this antistar. Each triangular face avoiding a has two colors, hence both induced complexes K[A] and K[B] are graphs. All tetrahedra not containing a have two colors each of multiplicity two, and two opposite tight edges.

In the link L=lk(a), a triangulated S², set r(v)=b(av)+c(v) mod2. Bad ridges containing a correspond exactly to edges uv of L with r(u)≠r(v), since b(uv)=c(u)+c(v). A link triangle is mixed-r iff its tetrahedron is a bad-cycle vertex. The piecewise affine level r=1/2 is precisely one simple embedded circle in L: every mixed triangle contains one segment across its two mixed edges, and their cycle is H. By PL Jordan, each side is a disk, and its same-r induced subcomplex L_j is a deformation retract of that side (barycentrically renormalize the weights on its r=j vertices). Thus χ(L_j)=1 for j=0,1.

Let t_j denote the number of true tight a-neighbors v with r(v)=j, u_j the number of non-tight a-neighbors with r(v)=j, and B_j the number of mixed-r triangles with majority r=j. Then D=B_0+B_1. In a mixed-r triangle the unique tight edge of the corresponding tetrahedron cannot contain a: that would make the complementary opposite triangle itself a bad ridge avoiding a. Thus all its a-edges are non-tight, so c=1−r on the triangle, with equal-c edge the equal-r pair. In any unmixed-r triangle, the corresponding tetrahedron is good, hence has exactly one tight a-edge. That vertex has c=r; its other two vertices have c=1−r. A tight a-edge has triangular link and therefore appears in exactly three such unmixed triangles. If F_j counts unmixed triangles of r=j, F_j=3t_j. If e_j counts edges of L_j, count triangle incidences on these edges to get 2e_j=3F_j+B_j. Euler gives
χ(L_j)=t_j+u_j−e_j+F_j=u_j−(t_j+B_j)/2=1.  (1)

Let E_A,E_B be the edge counts of induced A/B graphs and L_A,L_B the counts of same-c edges in L. Every link triangle has one same-c edge, so
2 L_A = 3t_1+B_1,  2 L_B = 3t_0+B_0.
Each genuine tight edge of K lies in three tetrahedra. Subtract tetrahedra containing a from the same-c edge incidence counts; every tetrahedron outside a has one A edge and one B edge. Hence
3E_A−2L_A=3E_B−2L_B,
E_A−E_B=t_1−t_0+(B_1−B_0)/3.  (2)

For Euler only, assign a to A. Alexander duality for complementary full induced complexes of a triangulated S³ gives χ(K[A∪{a}])=χ(K[B]); the complement deformation retracts onto the opposite induced complex, and reduced Euler parity in dimension three is positive. The former consists of K[A], the vertex a, t_0+u_1 edges incident to a (the c=0 neighbors), and L_A triangles incident to a; it has no tetrahedra since every link triangle has both c colors. Thus, if n_A=|A| and n_B=|B|,
n_A−n_B=E_A−E_B+t_0+u_1−L_A−1
=χ(L_1)−1+(B_1−B_0)/3
=(B_1−B_0)/3.
This integer has parity B_1−B_0 ≡ D mod 2. But its parity is n_A+n_B=n−1. This proves the parity law; no restrictions on chords are needed here.

For n=16, D=6 would force D odd, contradiction. Combined with the empty-intersection finite enumeration, all D=6 is excluded. Strict scope: this is a necessary geometric/topological constraint for hypothetical no-safe-five physical stocks, not evidence of a free H16 solution or realization of arbitrary signed incidence patterns.
