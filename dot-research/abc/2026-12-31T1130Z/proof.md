# Polyhedral multiple-face extensions: exact independent-cover extremum and general leading refinement

This addresses the monograph's open question about sharing and price among faces of a specified old graph. Adopt the actual matched-pole projection model of the monograph's rim-runs and face-ownership results. The fixed original scaffold G is a simple 3-connected planar graph, with a private matched leaf at every old vertex. Its spherical embedding is therefore unique up to reflection. The active old terminals U form an **independent set of G** (a global version of spacing successive terminals on a face). The requested additional conflicts form an arbitrary old demand graph H on U; no other new old conflict is allowed and the old graph stays induced. Supply an old vertex cover K of H of size m; S=U minus K is independent in H. A demand with endpoints not cofacial is infeasible. For each scaffold face f, let H_f be the demands whose endpoints have that common face, and put m_f=|K intersection boundary(f)|. Count only faces with at least one requested demand when summing. Let F_1 be the number of such faces with m_f=1. Prices count new private matched pairs, with arbitrary hidden comparison depth and ordinary additional perfect matchings allowed.

**The exact independent-cover worst price.** If K is itself independent in H (equivalently K,S is the supplied bipartition), then the maximum finite optimum over such triples (scaffold, H, supplied cover K) with m,F_1 fixed is

    F_1 + max{ 12m-24, binom(m,2)+5m-6 }     for m>=3.

The first term is larger for 4<=m<=11, the two are equal at m=3 and m=12, and the quadratic term wins for m>=13. Both constructions attaining the displayed terms have minimum old cover exactly m, so the formula also holds when the supplied independent cover is required to be minimum. For m=2 the maximum is F_1+4, for m=1 exactly F_1, for m=0 zero. With arbitrary (possibly nonindependent) K, the exact same maximum F_1+12m-24 holds for 3<=m<=11, and for m>=12 the general maximum lies between

    F_1 + binom(m,2)+5m-6
    and
    F_1 + binom(m,2)+floor((11m-14)/2).

In particular the leading coefficient is exactly 1/2 in the general polyhedral model as well, and the linear term is exact under the independent-cover hypothesis. F_1 is a real additional parameter and can be arbitrarily large with m fixed, so no price bound solely in m survives arbitrary scaffold faces. The model requires active terminals independent in the scaffold, not merely H independent on one color. Without that restriction existing active-active scaffold conflicts could supply otherwise forbidden bank products, and the results here do not assert the same bounds.

## 1. Face ownership and exact decomposition for general demand relations

By the polyhedral face-intersection theorem and Whitney's uniqueness used in the monograph's Corollary face-ownership, distinct faces of a 3-connected simple planar graph have induced simple cycle boundaries and meet in at most one vertex or one edge. Since active terminals are pairwise nonadjacent in G, a fixed pair of distinct active labels can therefore share at most one face. Any newly demanded active pair must share a face: as proved in the rim-runs model, a productive old-root to old-sink implication path has no internal old literal. Its physical expansion, after dropping the last matching edge to the old sink, cannot pass through or cross the old scaffold and belongs to a single face. The old labels' private matched leaves are local spurs; they do not provide a way to travel between faces. These facts use the exact old projection and are independent of hidden depth.

Thus every new-demand path is confined to the unique face containing its two active endpoints. Select witnesses for all active demands and discard new wires not used by them. The resulting actual new networks in each face realize exactly H_f on its active old boundary roots: any additional local active pair reach would be an allowed H conflict by the original exactness, and this can belong only to this same face by unique cofaciality. No inactive old root needs a new comparator in the selected witness union because all selected endpoints are active and no old transit is allowed. In particular we are not assuming an ability to delete extra allowed original G edges among active roots: there are none by the independence of U. No new old-old comparison is allowed by the induced scaffold requirement. Every private pair belongs to just one face; different faces cannot share a private physical coordinate.

Conversely choose an optimal no-direct circular disk realization of each H_f and put it inside the corresponding actual face disk, using its prescribed boundary order. Old shared-root incidence fans occupy separate local face sectors. All new pair and open-wire interiors remain disjoint between faces, and old root labels are not internal pivots, so union has exactly the requested old projection, including the unchanged old scaffold constraints. More directly each face's feasible hidden intervals may be chosen independently after fixing the old values. This proves

    global optimum = sum of exact no-direct disk optima of H_f,

including detection of infeasibility. This extends the prior complete two-color join per-face formula to arbitrary H_f with the stated active independence. It is not a decomposition for a non-3-connected old scaffold whose nonadjacent roots may lie on more than one common face.

## 2. Global face-size budget on cover K

Every face with exactly one K old and at least one demand is a nonempty star, hence its exact no-direct optimum is one. These F_1 faces contribute precisely F_1, independently of the remaining geometry. A face with zero K old cannot have a demand.

For the remaining demanded faces, let q be the number with exactly two K olds, and let s_1,...,s_p (each >=3) be the sizes of the other faces. A pair of distinct members of K is a pair of active scaffold-independent labels, hence has a unique possible face. Consequently

    q + sum_j binom(s_j,2) <= binom(m,2).                  (1)

There is also a stronger planar face budget. Inside each selected face with at least three K roots draw a simple polygonal cycle through its K roots in their inherited face order, with open edges in that face interior. Inside each selected two-K face draw one connecting curve between its K endpoints. The resulting graph on K is plane and simple: edges of distinct face interiors do not cross, and no unordered K pair can appear twice because it cannot have two common faces. The polygon interiors contain no other K root (all their vertices lie in the original face interior except its own boundary anchors), nor edges from another face. Thus each selected polygon is an actual empty face of this graph, with s_j boundary edges, and these selected polygon faces have pairwise edge-disjoint boundaries. Isolates can be included. If the plane graph is disconnected, add bridges connecting its components in their unselected complementary regions; selected empty face interiors do not contain another component. This preserves all selected faces and only increases edge count. In the connected simple graph on m>=3 old roots, each unspecified face has boundary length at least three (bridges counted twice), and every selected face has its exact s_j. Euler then gives E<=3m-6-sum(s_j-3). But the original graph already has q+sum s_j distinct edges. Therefore

    q + sum_j (2 s_j - 3) <= 3m-6.                        (2)

This is the central face budget. It is stronger than simply bounding the total number of incidences, and does not double count the selected polygon boundaries.

## 3. Exact objective bound for independent cover

By the previous exact circular independent-cover theorem (b5-circular-sign-run-slot-exact-independent-cover-price-proof.md), each remaining face with cover size s>=2 has no-direct price at most

    f(s)=binom(s,2)+2s-1.

In particular f(2)=4. Thus the total after subtracting F_1 is bounded by

    T = 4q + sum_j f(s_j).                                (3)

For all 3<=s<=11, f(s)<=4(2s-3), because their difference is (s-2)(s-11)/2<=0. If m<=11, (2) immediately gives T<=12m-24. This will be sharp.

Now m>=12; put C=binom(m,2), and we prove T<=C+5m-6. If there are no polygon faces, T<=12m-24<=C+5m-6, since their difference is (m-3)(m-12)/2. Otherwise let L be the largest polygon size and d=m-L.

**Large L.** Suppose L>=(m+7)/2. If d=0, the unique large face consumes all K-pair cofaciality, so all other remaining faces are impossible and T=f(m)<=C+5m-6. If d=1, there can be no other polygon face, for any other face shares at most one of the L old K roots with the large one and at most the single exterior K root; (2) gives q<=m-1, and

    T <= f(m-1)+4(m-1) = C+5m-6.

If d>=2, every other polygon face has u>=2 roots outside the largest K set and at most one in it. Its binom(s,2) value is at most binom(u,2)+u. The unordered pairs among the d exterior K roots are disjoint across these other faces, so sum binom(u,2)<=binom(d,2). Also u<=2 binom(u,2), giving sum of the other binom(s,2)<=3 binom(d,2). From (2) the remaining two-K count is at most m+2d-3 minus the other polygon charges (2s-3). Substitute in (3):

    T <= f(L) + 4(m+2d-3) + sum_other [f(s)-4(2s-3)]
      <= f(m-d)+4(m+2d-3)+3 binom(d,2)
      = C+(6-d)m+2d^2+5d-13.

Here f(s)-4(2s-3)<=binom(s,2) for s>=3. Its difference from C+5m-6 is (d-1)(2d+7-m)<=0, since L>=(m+7)/2 implies m>=2d+7.

**Small L.** Suppose L<=(m+7)/2. If L<=11, the initial ratio bound gives T<=12m-24<=C+5m-6. Otherwise for s>=12, f(s)/(2s-3)<=s/4+5/4 (expand both sides), while for smaller s the ratio is <=4. So every term in (3) is at most (L/4+5/4) times its corresponding charge in (2). Then

    T <= (3m-6)(m+17)/8 <= C+5m-6,

the last difference being (m^2-9m+54)/8>0. This completes the all-m upper proof for independent cover.

## 4. General-cover upper without independence of K in H

The earlier general circular bound is f_G(s)<=binom(s,2)+floor((5s-3)/2) for s>=4, with exact small maxima f_G(2)=4 and f_G(3)=8. Replace f by f_G in the same planar face budget. For s<=10 the ratio f_G(s)/(2s-3)<=4 (including the small exact values). Therefore for m<=10, T<=12m-24. For m=11 the same holds unless one face contains all eleven K roots, then no other q or polygon face exists by cofacial uniqueness, and its price <=81<108. Thus the sharp independent-cover construction below realizes the unrestricted general maximum as well for all m<=11.

For m>=12 we prove T<=C+floor((11m-14)/2). For L=0 (no polygon faces) or L<=10 the linear bound 12m-24 suffices. For large L=m-d>=(m+7)/2, the d=0 case has only one face and is immediately below target; the d=1 case gives f_G(m-1)+4(m-1)<=C+floor((11m-14)/2). For d>=2 use the same other-face pair bound 3 binom(d,2) and f_G(s)-4(2s-3)<=binom(s,2) to obtain

    T <= f_G(m-d)+4(m+2d-3)+3 binom(d,2)
      <= C+(13/2-d)m+2d^2+(9/2)d-27/2.

Its difference from C+(11m-14)/2 is (d-1)(2d+13/2-m)<=0 since m>=2d+7. Integrality gives the floor.

For small L<=(m+7)/2, if L<=10 use the linear estimate. If L=11, then m>=15 and the worst ratio is 81/19; the estimate (3m-6)*81/19 <= C+(11m-14)/2 follows by expanding (at m=15 the difference is positive and increasing thereafter). If L>=12, for s>=12 the ratio of the real bound [binom(s,2)+(5s-3)/2] to (2s-3) is <=s/4+3/2; for s<=11 it is <=81/19, itself smaller than L/4+3/2. Thus T<=(3m-6)(m+19)/8<=C+(11m-14)/2, the difference (m^2-11m+58)/8>0. All floors are justified by T being integral. This proves the stated general upper, differing from the exact independent-cover extremum by at most floor((m-2)/2) for m>=12 (unresolved in general).

For m=2 at most one face with both K roots is possible by pair cofacial uniqueness; its sharp universal local price is four. For m<=1 no face with two K exists and only F_1 singleton-face charges occur.

## 5. Sharp realizability of the quadratic term

We construct actual simple 3-connected plane scaffolds with independent active roots attaining (3) with exactly the large face size m-1 and q=m-1 two-K side faces. The required local demand graphs are the earlier explicit exact no-direct independent-cover worst family (binom(M,2)+2M-1 with M=m-1>=2) on the large face, and exact price-four cover-two worst witness on each side face.

Start with a wheel whose large rim face has exactly the original active roots of that M-cover family, spaced by one inactive old vertex between each successive active root. Its hub c is one additional active K root, which at first is adjacent to the rim active roots. We eliminate these forbidden active scaffold adjacencies by a basic 3-connectivity-preserving operation:

    subdivide an edge ab by a fresh vertex x,
    add one edge xc to an old vertex c distinct from a,b.

This BG subdivision-and-brace operation preserves 3-connectivity. If deleting up to two vertices removes x, the old graph minus at most one old vertex and minus edge ab remains connected (the former is 2-connected and has no bridge). If x survives, surviving old vertices remain connected using the subdivided old paths; x has at least one of its three neighbors surviving. This proves the claim directly including repeated operations.

For each active rim old a_i, with preceding and following inactive rim spacers u_(i-1),u_i, subdivide spoke c-a_i with new inactive v_i and brace it to u_(i-1), inside the incident triangle on that side. On the other side of that spoke the former triangle becomes quadrangle with vertices c,v_i,a_i,u_i. This operation is disjoint in the triangle interiors for distinct active spokes, and maintains the large rim face. At the end c and all original active rim labels are pairwise nonadjacent in the scaffold. Each c,a_i pair has its unique quadrangular face.

For each of the M cover anchors a_i of the big-face demand stock, expand its quadrangle while preserving its two K roots and its cofacial ownership. In each of the two arcs between c and a_i, subdivide the edge incident to c along that arc with six consecutive fresh vertices alternating inactive, active, inactive, active, inactive, active. At each subdivision add the BG brace to the third vertex of the adjacent triangle on the OTHER side of that quadrangle edge, not the designated face itself. Initially this third vertex is inactive. Repeatedly subdivide the remaining segment toward the other old endpoint, so every step retains that adjacent triangle and inactive brace vertex. If neighboring expansions in an adjacent sector have already subdivided its side of such a triangle, the third vertex of the triangle adjacent to the edge at c is the first previously inserted inactive vertex; thus we can still use an inactive brace. Every chosen new active label remains nonadjacent to all other active labels: its neighbors along the expanded edge are inactive spacers, and its brace endpoint is inactive. The designated quad expands into a simple larger face with three new active S olds in each arc and its original two active K endpoints. Other designated faces stay intact.

On this face prescribe the exact no-direct cover-two price-four stock: in circular order c, a c-only S, two common S, a_i, an a_i-only S, two common S. The six new active S labels are private to this demand family (no demands to other side or big-face old labels). The two K anchors may of course participate in their other specified demands. Its exact local price is four by the earlier general cover-two theorem; exact actual embedding follows by its physical two-copy plus two-group bank construction. The big rim face remains the exact M-cover price binom(M,2)+2M-1 family. All other faces have no demand. The combined H is bipartite with independent K equal to the M large-face anchors together with c. Those M anchors retain their disjoint singleton-leaf demand matching on the big face, and c has a distinct exclusive old S leaf in a side family, so the minimum old cover is exactly m=M+1. By unique face ownership the global price is

    binom(M,2)+2M-1 + 4M = binom(m,2)+5m-6.

## 6. Sharp realizability of the linear term

For any m>=4 take a simple plane triangulation with exactly m prescribed K vertices (e.g. a tetrahedron followed by repeated stacking inside faces). For m=3 begin with the triangle with its two face cycles. Insert an inactive center z_f in every triangular face and connect it to the three face vertices (stellar subdivision). This scaffold is 3-connected: for m>=4 the starting triangulation is 3-connected (the stated stacked family is also directly 3-connected by inductively adding a degree-three vertex), every new center has three distinct old neighbors so preserves 3-connectivity; for m=3 the two new centers give the directly 3-connected triangular bipyramid. Each original K-K edge now borders two triangles with inactive third vertices.

Choose for each original edge one of its incident triangular centers as the braced side, such that every original triangular face is the braced choice of at least one edge. Such a choice exists: match distinct original edges to all original faces in the face-edge incidence bipartite graph, using Hall's inequality. Each subset of q faces has 3q incidences, and any single original edge contributes at most two incidences, so at least 3q/2>=q distinct incident edges occur. Choose the matched edge's face as its braced side and arbitrarily choose a braced side for unmatched edges. Thus every original face has at least one braced edge, and at most two unbraced edges.

For each original K-K edge a-b, subdivide it with an inactive x, brace x to the chosen inactive center on its braced side, and leave its other adjacent face as a designated quadrangle a,x,b,z, where z is the inactive center on the unbraced side. All these operations take place in separate original stellar triangle interiors (each such triangle contains exactly one original edge), so every original edge receives its own designated quadrangle, with the two original K endpoints now nonadjacent. Old K is now pairwise independent throughout the scaffold and 3-connectivity has been preserved by every BG step.

For each such designated quadrangle expand its two arcs between a,b by the same inactive-active alternating subdivisions used in Section 5, producing three new active S roots per arc. The arc through x has an edge incident to a with an adjacent braced triangle outside the quarry face and inactive third vertex. On the other arc via z, at least one of the two edges a-z,b-z neighbors a braced triangle, because the original triangular face centered at z has at most two unbraced edges and this a-b edge is one of them. Choose that safe edge for the second expansion. When other expansions have already occurred, the safe neighboring triangle remains a triangle with inactive third vertex: all chosen expanded edges have one active K endpoint and one inactive endpoint; an earlier expansion of another edge incident to this K places its first, inactive subdivision vertex nearest the active endpoint. Repeated subdivisions keep the required triangle and inactive brace. No other designated quadrangle is cut by these operations because all braces lie in the identified adjacent triangular faces, never in a designated face. Thus all active S and K terminals remain pairwise independent in the scaffold, and all designated demands retain their own intended faces.

In every designated expanded quadrangle use the exact same two-K worst price-four local graph (one exclusive old S per K and two common S olds on each boundary arc, ordered as in Section 5). Its active S vertices are not used in other demand families. The resulting H has independent K of size m, and minimum old cover size m because every K root can be matched to an exclusive S old in one of its incident designated demand faces, these S labels being distinct even if two roots choose the same face. Since there are exactly 3m-6 original triangulation edges, the exact total price is 4(3m-6)=12m-24. This realizes the linear term for every m>=3, independently of the quadratic construction.

## 7. Add any prescribed singleton-face count F_1 to the sharp witnesses

Both constructions leave at least one triangular scaffold face containing an active K root c and two inactive vertices, with no prescribed new demand on that triangle. To see this, the spoke subdivisions and each expanding sequence leave braced triangles at the active endpoint with inactive first subdivision vertex and inactive brace target; in the linear construction every K vertex has incident designated faces and such a remaining adjacent triangle. Choose one such triangle for a 3-clique sum.

Take a new rim with 2L vertices alternately u_i (inactive),s_i (potential new active S), with L>=3. One hub c' joins all u_i on one side, another inactive hub w joins all s_i on the other; rim edges and these spokes give a simple plane quadrangular bipyramid-like scaffold. It is 3-connected: if both hubs deleted the rim cycle remains; if one hub and at most one rim vertex deleted, the rim path remains connected and the other hub attaches; with both hubs surviving and at most two rim vertices deleted, the rim consists of at most two nonempty paths, at least one with two consecutive vertices of opposite types since L>=3, joining both hubs. Every remaining path attaches to a hub. Add the inactive chord u_0-u_1 inside one quad c',u_0,s_0,u_1, creating triangle c',u_0,u_1. Glue this triangle to the chosen old one with reversed cyclic orientation, identifying c' to c and its inactive vertices to the corresponding inactive old endpoints. Delete the two face interiors and keep each shared triangle edge once. The union is simple and planar, and remains 3-connected: after deletion of <=2 vertices each factor is connected and at least one vertex of their shared triangle survives. Other intended demand faces remain intact.

Take L>=F_1+1 and make any F_1 of the s_i with i!=0 active. Each has exactly one common face with c, the quad c,u_i,s_i,u_(i+1), and these faces have precisely one K old. The new active roots are independent in the scaffold because they are rim-separated and have no edge to c; all other new and shared old neighbors are inactive. Prescribe only the demand c-s_i for each selected new root. These F_1 separate singleton-rate faces cost exactly F_1. They cannot affect any other intended face demand or matching lower, and the old demand cover remains the same minimum independent K. This construction also works on a simpler spaced prism for m=2, using the exact cover-two price-four stock on one large face; for m=1 use only the singleton hub construction, and m=0 no demands.

Thus both extremal terms can independently be attained with ANY specified nonnegative F_1, and F_1 is exactly the counted number of nonempty one-K faces. Combining with Sections 3 and 4 proves the claimed exact formulas. A useful interpretation is that ordinary face sharing of a cover root does not duplicate all its quadratic price: unique cofaciality forbids duplicating K-pairs, while the empty-face Euler budget controls the linear part. The unbounded singleton-face charge is separate and unavoidable.

## 8. Independent exact actual controls

Two standalone Node replays construct the preceding quadratic and linear lower families from actual oriented scaffold faces, recover physical vertex rotations, verify opposite traversal of every scaffold edge and the sphere Euler condition, test deletion connectivity (all pairs on small stocks and a deterministic sample on larger stocks), active independence, exact unique cofacial location of every requested demand, independent minimum-cover matching, and actual private matched-pole rotations and literal reachability after gluing local demand networks into all designated faces. They insert all old private matched leaves physically and verify the complete rotation, every dart and all original plus newly required old demands. Lower local exact prices are the already independently proved B5 disk results and not postulated from upper witnesses.

* Quadratic lower replay: 30 complete scaffolds, global m=4..15 with F_1=0,2,5 (sampled m values), 7,300 scaffold originals, 14,540 scaffold edges, 7,300 scaffold faces, 4,362 BG steps, 178,142 independent vertex-pair deletion connectivity checks, 2,968 active old roots, all 6,361 new demanded edges verified to share exactly one intended face. Full actual extensions have 31,671 physical edges, 63,342 checked face darts, 1,073,955 old unordered reachability pairs and 2,653 paid private pairs. There are 249 two-K side faces and 70 added singleton-demand faces; all 30 exact quadratic formula totals pass.
* Linear lower replay: 30 complete scaffolds (every m=3..12, F_1=0,2,5), 7,150 scaffold originals, 14,675 scaffold edges, 7,585 scaffold faces, 6,435 BG steps, 53,073 independent vertex-pair deletion checks, 3,265 active roots, all 5,020 new demands individually verified to have their unique intended face. Entire physical extensions: 29,955 edges, 59,910 face darts, 1,067,065 old unordered projection pairs, 2,050 private pairs, 495 designated two-K side faces and 70 singleton faces; all 30 exact linear totals pass.

Both independently native exit 0 (about 5.7s and 2.2s respectively). The proof handles all m and F_1 analytically; these exact controls verify the full scaffold and private network geometry, not just abstract face counts.
