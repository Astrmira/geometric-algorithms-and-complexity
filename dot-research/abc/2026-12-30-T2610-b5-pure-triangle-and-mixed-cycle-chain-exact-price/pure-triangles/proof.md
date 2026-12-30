# Sharp ordinary and singleton-apex price for pure triangle chains

Use the original unrestricted actual signed-pair disk model with one universally adjacent old rim apex Z, prescribed distinct old boundary order, no direct old--old comparisons and no old internal transit. Let the nonapex graph G be a connected chain of k>=1 triangle blocks, with consecutive triangles sharing their common extreme cut vertex, no other blocks, identifications or attachments. By the complete cactus order theorem write the nonapex order

             V_0,B_1,V_1,B_2,V_2,...,B_k,V_k,

with the three vertices of each block i forming the triangle {V_(i-1), B_i, V_i}. Both terminal extremes and every middle B_i have no other block. For k=1 any order makes the same K4 demand including Z, so naming its three vertices this way has no restriction. The reversed chain order is covered equally.

Then the unrestricted ordinary price t and singleton-apex price s coincide, exactly

              t=s=1+k+ceil(k/2) = 1+ceil(3k/2).

This improves the naive per-triangle sector contribution of two by floor(k/2), using the previously established split two-triangle windmill hexagon as a local two-block gadget. The lower is fully analytic for arbitrary original hidden networks, not just glued windmills. Its k=1 base uses the independent short cofacial K4/two-pair impossibility (not the free-placement clique bound). It does not yet settle general triangle cacti with additional pendants or bridge/square connectors.

## 1. One force-private primary mark per triangle

For block i, its extreme edge V_(i-1)--V_i is demanded and its middle old B_i lies strictly between. Take any actual pair-simple signed route for that extreme edge and any actual route Z--B_i. Their old endpoints alternate, so the two real paths share a hidden physical vertex, hence a paid coordinate. At the shared pair the extreme endpoints force opposite poles and Z/B_i force opposite poles. Define X_i to be the extreme endpoint forcing the same negative pole as Z at this pair, and Y_i the other extreme. Then Y_i and B_i force the complementary sign. Mark this coordinate c_i, called the primary mark. This does not assert B_i and Y_i compatible (they are adjacent); it uses only the two signed route oppositions to order the two classes.

The physical pair c_i is on the B_i-side of an actual signed crosscut P_Xi=Z--X_i. Since X_i,Z force the same pole at c_i, P_Xi cannot visit it. Read the actual Z--B_i route from B_i toward the shared pair. That prefix forces the opposite-to-X_i/Z sign there. The signed side-confinement lemma says it cannot meet P_Xi: any shared matching pair would have a prefix forced sign possessed by one of X_i,Z and an actual implication suffix to the incompatible sign of c_i. Thus c_i belongs to the side containing B_i. No choice of a favorable route order or first intersection of two index sequences is necessary here.

The primary mark is **force-private to its own triangle block** (except apex Z). If some nonapex outside root R forces the same sign as X_i/Z at c_i, it conflicts with B_i, which has only its two extreme neighbors inside this block, contradiction. If R forces the opposite sign, then it conflicts with X_i; in a pure triangle chain every such outside neighbor, if any, is in the one neighboring block at X_i and lies on the opposite side of X_i from B_i. Since X_i and Z force the complementary sign, R's literal is nonfixed; there is an actual implication prefix from R's contact word to it by the previously proved feasible-2CNF unit implication property (included in the pure-square-chain proof). Signed side confinement puts R on c_i's side of P_Xi instead, contradiction. Thus no root outside the block forces either sign of c_i.

Primary marks of different blocks are distinct: each has opposite force witnesses among its own triangle roots, at least one outside any other given block, and privacy of that other block's mark excludes coincidence. This yields k coordinates. Their contribution to apex conflicts is explicit: c_i covers Y_i and B_i (opposite Z), and does not cover the center X_i (same Z).

## 2. Residual matching groups and the universal lower

The remaining true edge B_i--Y_i (the middle and far extreme) has both endpoints forcing the same sign at its block's primary coordinate, so any real signed conflict route for it must avoid c_i. It also avoids every other primary coordinate by force privacy of the other blocks: at least one endpoint of B_i--Y_i lies outside each other block and cannot have either negative sign there. Thus all residual edges use only coordinates outside the k primary marks.

Orient the consecutive extreme spine edges of the path V_0,...,V_k from X_i to Y_i, using the chosen primary orientation. Call s_0 the number of internal vertices of indegree two (internal sinks), and u_0 the number of vertices of indegree zero (sources, including terminal sources). The residual edge graph consists of one edge B_i--Y_i for each triangle; every middle B_i is distinct and incident to only that residual edge. Two residual edges share a root only when consecutive triangles both point toward their common cut Y (an internal sink). Thus its components are single edges or two-edge stars (double residual groups). There are exactly s_0 double groups, k-2s_0 single groups, and k-s_0 groups in total. Internal sinks cannot be consecutive sharing a directed edge, so s_0<=floor(k/2).

Choose one residual edge from each residual group. All these chosen edges are vertex-disjoint. Their actual signed routes cannot share any paid matching coordinate because the sign-crossing rule would create a four-cycle among their distinct nonapex endpoints, whereas a pure triangle cactus has no four-cycle subgraph. Choose one coordinate on each selected residual route. These k-s_0 marks are distinct and none is a primary mark. Hence

                  t>=k+(k-s_0)>=k+ceil(k/2)=p.

Every marked coordinate has opposite signs forced by two true nonapex old roots. In a singleton-Z realization its one actual contact's matching pair has *every* nonapex word forcing the opposite of that contact, so is not any of these marks. Thus s>=p+1. The argument also shows the ordinary t is at least p. We will rule out the equality p without assuming singleton apex.

## 3. Consequences of saturation t=p

Assume an ordinary realization with exactly p pairs. Since the preceding lower holds for its actual chosen primary marks, necessarily s_0=floor(k/2). Every available coordinate is now exactly one of the k primary marks or one residual-group mark (one per residual group). Fix that witness assignment.

Every residual edge's real signed route uses **only its own group's single residual mark**. It cannot visit any primary mark, as already proved from same signs at the own primary and privacy of other primaries. It cannot visit a residual mark of another group, since its endpoints are disjoint from the chosen matching edge of that other group, and that chosen matching edge's actual route visits the mark. A shared pair would force a four-cycle in G, impossible. Therefore the nonempty route must be the one-pair route through its own mark. In particular both leaves and their common cut of a double group actually contact the relevant poles, although the coverage argument below needs only their forced signs. Every residual-group mark has its group's cut Y forcing one sign and one or two middle B_i forcing the opposite. All old roots whose Z conflict is to survive must be "covered" by some available marker, meaning it forces an opposite sign from Z on that marker, because every signed conflict route visits a pair with such opposite signs.

The number of sources u_0 equals s_0+1 exactly. Indeed in the oriented spine with k+1 vertices and k edges, every nonsource has indegree one except the s_0 internal sinks of indegree two; terminal sinks have indegree one. Thus k=(k+1-u_0)+s_0. A source old extreme has no incoming spine edge, so is the center X_i in every incident primary block; it forces the same sign as Z at all of those primary marks. Privacy of all nonincident primary marks prevents it forcing either sign there. Hence **no source is covered by any primary mark**. Middle roots are not among these sources. All Y_i (far endpoints) are nonsources and already covered by their incident primary mark.

We show double residual marks cannot cover any source, and a single residual mark can cover at most one source.

### Double residual group

At internal sink Y the two residual edges B_i--Y and B_j--Y belong to adjacent left/right triangles. Their one residual pair d has Y on one sign and both B_i,B_j on the other. These middle roots lie on opposite linear sides of Y. If Z forced the same sign as Y at d, both middle roots' actual signed prefixes to the opposite sign would by side confinement have to lie on one common side of P_Y; impossible. Therefore Z either forces no sign at d or forces the same sign as both middles.

If Z forces no sign there is no coverage. Otherwise any covered old root R must force Y's sign at d and hence conflicts both degree-two noncut vertices B_i and B_j. Their only common G neighbor is Y, since they belong to two distinct triangle blocks of a pure chain (their other extreme neighbors are different). Thus the only covered root is possibly Y itself, which is already a nonsource. In particular this double group mark covers no source.

### Single residual group

Let the single group edge be B_i--Y_i with residual mark d and opposite forces. If Z is unforced at d, no coverage. If Z shares B_i's sign, then a covered R forces Y_i's sign and conflicts B_i. That middle root has only G neighbors X_i and Y_i. The far root Y_i is not a source, so only the current triangle's center X_i can be a covered source. If Z shares Y_i's sign, a covered R must neighbor Y_i and force B_i's opposite-to-Y_i sign. Signed side confinement applied to P_Yi says that all such R roots lie on the side containing B_i. In a pure triangle chain the only G neighbors of Y_i on that side are B_i and X_i (the other block, if any, lies entirely on its other side). B_i is a middle root and not a source. Again at most X_i can be covered as a source. This proves the one-source bound.

### Parity contradiction

If k is even, s_0=k/2 and every residual group is double. None of the u_0=s_0+1>=1 sources is covered by any primary or residual mark, contradiction. If k>=3 is odd, s_0=(k-1)/2 and there is exactly one single residual group while the rest are double. At most one source can be covered; u_0=s_0+1=(k+1)/2>=2, contradiction. For k=1, p=2 and the whole demand is old rim K4. The independent b5-circular-K4-two-pair-impossibility-model-check-proof.md proves K4/t=2 impossible directly in this original boundary model: four disjoint nonempty traces in two binary coords require the full four-state bank and each old must contact each pair, yielding K_(3,4) by real matching contractions and an outside fan. This also separately covers the case where both triangle extreme vertices are noncut. Thus t=p is impossible for all k. The lower is t>=p+1.

## 4. Actual singleton upper by pairing adjacent triangles

Partition successive triangle blocks into pairs, with one terminal unpaired block if k odd. Each two-triangle interval is a split pure windmill at its shared cut center, with exactly five consecutive nonapex roots (two on either side of that cut). The independently verified triangle-windmill theorem provides the actual **four paid pair singleton-apex hexagon** for this interval. Its explicit network:
- apex Z' directly p, middle cut X directly h;
- left outer root L1 directly q,a, next L2 directly v,b;
- right inner root R1 directly v,d, outer R2 directly q,c;
- pairs (p,q),(h,v),(a,b),(c,d), comparisons q--a,q--c,v--b,v--d.
The physical core hexagon with Z' attached via p and X via h, and the four other roots at adjacent hex corners, is genuine actual planar and exact. Every nonapex root forces q-negative, whereas Z's p requirement means q-positive.

Physically contract Z'--p--q to the sector's inner boundary corner q. This removes the paid singleton pair and changes its surviving comparator incidences to that corner (actual old contacts L1/R2 become contacts to q). No other coordinates disappear. View this corner as a shared hidden negative pole q0 of the one global paid pair p0,q0, with Z directly p0. The local sector now contributes three paid pairs and all its nonapex words force q0-negative, and within that fiber the exact two-triangle graph is realized. Its q0-positive bank is feasible without imposing those old root words, and incompatible with every such old word, as inherited from the actual hex construction. This contraction is the earlier physical singleton-fan contraction at a boundary corner; sectors have matched boundary order q0,V_i,...,V_{i+2} and glue along noncrossing q0 separator radii. There is no direct old--old comparison in the final global diagram.

A terminal unpaired triangle has the known singleton-apex three-pair local construction, or equivalently the following two-pair sector: extreme-centered star between U and two other roots, with pair a,b, center U contacts b and both other roots a, comparator q0--b; both outer roots already force q0-negative through a, and one independent pair chain between its two consecutive noncenter roots gives their required final edge in their fan cap, no extra q comparator. Center U contacts q0 along boundary radius. This contributes two local pairs within the same q0-negative fiber and q0-positive incompatible with all local old words.

Arrange these sectors in their consecutive original chain intervals; they may share an old extreme cut root only at adjacent sector boundaries. Keep a boundary q0 radius to each extreme (if redundant this adds only a sign already forced), and put global p0--q0 and Z--p0 in the complementary sector. Within q0-negative all sector-specific coordinates and comparisons are independent; a shared cut combines its local words, still feasible together, and all demands and nondemands of the chain follow exactly from those local traces. No old root is internal transit. Z requires p0-negative -> q0-positive, conflicting all the other roots with feasible individual bank witnesses. Thus actual singleton price

       s<=1+3 floor(k/2)+2(k mod 2)=1+k+ceil(k/2)=p+1.

Together with analytic lower Section 3 this proves the stated ordinary and singleton equality.

## 5. Independent native control

The source uses explicit local hex diagrams with their boundary singleton apex physically contracted to q0 and independent actual terminal triangle sectors. It constructs both possible terminal pairings (for odd k the singleton triangle at either end, for even k all pairs) for k=1,...,64: 128 actual chains, 2,048 contracted two-triangle hex sectors, 64 terminal triangle sectors, 6,400 total global paid pairs. The actual local polygons are face-inserted, glued along the original q0 radial boundaries, global Euler/rotation and rim are checked; 80,512 rotation darts and 378,944 actual signed projection checks, 12 exhaustive small sign banks (576 satisfying assignments).

It independently chooses eight different deterministic signed-route/force BFS variants per stock, extracts the primary intersection marks, verifies all exact sign orientations, tests force privacy at every outside old root on both signs, then selects pair-disjoint residual group marks and checks the orientation path source/sink identity. All 1,024 mark variants pass, with 33,280 primary marks and 16,896 residual marks, 2,795,520 exact outside force-privacy checks. The native examples attain all sink counts 0..32 according to length; no resource cutoff. The evidence tests real constructed positive optimum stocks, not a finite search for general lower, which is analytic.
