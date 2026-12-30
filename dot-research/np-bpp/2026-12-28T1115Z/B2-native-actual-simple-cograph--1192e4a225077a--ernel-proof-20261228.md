# Actual simple cographic marked-triangle inventories: bounded degree 6 forces bounded size

2026-12-28 C7. Natural representation-specific theorem, no general cographic solver/hardness. C3 confirms no overlap with earlier graphic/Tjoin/Ising/topology controls. Elementary local common-neighbor and transport proofs; explicit native degree6 YES/NO instances with FULL GF2 cut-kernel verification. Critical assumptions simple graph and DISTINCT marked actual triangle rows, every material edge in exactly three such rows. Parallel/loop/gadget representations not covered.

## 1. Actual cographic cut-space normal form and marked triangles

Let A be actual proper square cubic native inventory, N original material IDs and N distinct original row triples. Suppose there is a VERIFIED SIMPLE loopless graph G with one edge per actual material ID such that the FULL homogeneous kernel ker_GF2 A equals the binary CUT SPACE of G. Check equality by actual linear spaces if graph given; no recognition guarantee. Every actual row normal orthogonal to cut space, hence is in binary cycle space of G. A set of three distinct edges in cycle space is Eulerian; in a simple loopless graph the only such nonempty 3-edge set is a triangle. Thus every actual row is one marked triangle of G, distinct because native rows distinct actual triples. Every edge lies in exactly3 marked triangles by actual degree3 material condition. In particular every adjacent pair x,y has at least3 DISTINCT common neighbors. Graph components containing edges cannot be joined by any actual row (triangle lies within one graph component), so connected actual inventory implies one nonisolated connected component of G, isolated vertices ignored.

All-one word is actual odd reference. Since kernel precisely cut space, every odd physical word is allones plus cut delta(S) (over GF2, flip cut edges to 0). For any marked triangle, a vertex bipartition either cuts0 edges (monochromatic, actual row count3) or cuts2 edges (split, actual count1). Hence true exact solution iff a vertex bipartition splits every actual marked triangle. Also selected material W=N−|delta(S)| and exact W=N/3 iff cut size 2N/3, all marked triangles split. This is marked-triangle/MaxCut reformulation of verified simple cographic chart only. No arbitrary Ising or cographic representation claim.

## 2. Complete maximum degree ≤5 structural classification

Abstract connected simple graph with at least one edge, max degree<=5 and every edge at least3 common neighbors. Each nonisolated vertex degree>=4.

If a vertex v has degree4, every u∈N(v) must adjacent to all other three neighbors of v (edge uv needs3 common, only3 possibilities), so {v}∪N(v) induces K5. If no exterior neighbors there, component K5. Otherwise some u among its four neighbors has one outside neighbor w (max degree5). The other neighbors of u are all four clique vertices except u, including v of degree4 (no outside adjacency). Edge uw needs3 common neighbors, necessarily the other three clique neighbors different from v; thus w adjacent to all four members of N(v). They all now degree5 saturated. v not adjacent w. If w had any additional outside neighbor t, edge wt would need3 common among four saturated clique neighbors (none adjacent t), impossible. Hence w degree4 and whole component K6 minus the edge vw.

If all vertices have degree5, for each v its neighborhood size5 induces min degree3 (each uv needs3 common); complement on N(v) is matching of size0,1,2. If size0, closed neighborhood K6, every degree5 saturated, component K6. If size1 with missing pair a,b, remaining three neighbors and v saturated inside closed neighborhood; a has degree4 internally and must have an outside neighbor w. Edge aw has no possible common neighbors among its other four neighbors (all saturated), contradiction. If size2 with missing pairs (a,b),(c,d), lone remaining neighbor e and v saturated; a has internally four neighbors v,e,c,d and must have outside w; only c,d might be common with w (v,e saturated), at most2, contradiction. Thus component K6. This proves exactly possible underlying connected graphs K5, K6−edge, K6 under degree/common-neighbor conditions.

Now impose marked DISTINCT triangle coverage exactly3 per edge.

* K5: each edge has exactly3 triangles, so every triangle marked, giving N=10 edges and 10 rows.
* K6−vw: let U be four remaining clique vertices. Every edge incident to degree4 v or w lies in exactly3 triangles, so all triangles containing v or w marked. Each U-clique edge now belongs to two forced marked triangles (one with v, one with w) and needs exactly one marked triangle within K4=G[U]. This would partition the six K4 edges into two distinct triangles. Any two distinct K4 triangles share an edge, impossible.
* K6: every edge in four triangles, so omitted triangles would cover each edge exactly once. Each vertex's five incident edges would then partition into pairs contributed by omitted triangles through it, impossible parity. No valid marked inventory.

Therefore only K5 component with every triangle marked. Its full marked triangle span is the cycle space (complete graph triangles generate cycles), actual kernel exactly cut space. Actual row/material incidence connected, proper and cubic, but N=10 not divisible3. It has no exact split of all triangles (any bipartition of5 vertices has side≥3) and no connected native N divisible3 stock in this simple cographic max-degree<=5 regime AT ALL. If disconnected, multiple K5 components only; actual connected hypothesis excludes that. This is a representation obstruction, not algorithm lower bound.

## 3. Elementary transport: maximum degree ≤6 gives diameter ≤12

Now allow degree<=6 with same every edge≥3 triangle common neighbor condition. Define for each vertex v probability measure mu_v on v and its neighbors: mass 1/7 at each neighbor, mass (7−deg(v))/7 at v. Nonnegative and total1 because deg<=6. For two measures on finite connected graph define transport cost W1 as min over couplings of expected ordinary shortest-path distance between samples. Only use elementary facts: any explicit routing gives upper bound on cost, and couplings can be glued by conditional probabilities at common marginal to show triangle inequality (expected distances add by ordinary graph triangle inequality). Point mass delta_v to mu_v costs exactly deg(v)/7<=6/7.

For adjacent x,y let t=|N(x)∩N(y)|>=3. Cancel mass on each common neighbor (both 1/7), and cancel 1/7 at x and at y (both measures have these masses; center masses >=1/7). Remaining excess at x (mu_x−mu_y)=(6−deg x)/7; deficit at y=(6−deg y)/7. Each of n_x=deg x−1−t unique x-neighbors contributes excess1/7, each n_y=deg y−1−t unique y-neighbors deficit1/7. These sets are disjoint and exclude x,y/common neighbors.

Explicit routing: send every unique x-neighbor's excess to x, then send total excess at x, equal to

    [(6−deg x)+n_x]/7 = (5−t)/7 >=0,

across edge xy, then distributе from y to its unique neighbor deficits; its own remaining deficit exactly balanced. This defines transport along those paths (cancelled mass stays, excess origins routed to deficits; path cost bounds actual shortest distances). The total cost is

    [n_x+(5−t)+n_y]/7
      = [deg x+deg y+3−3t]/7
      <= (12+3−9)/7 = 6/7.                                        (1)

No probabilistic independence or asymptotic graph expansion assumed. For arbitrary u,v at distance ell, take shortest path, glue these edge couplings along it to get W1(mu_u,mu_v)<=6ell/7. Triangle inequality with point masses gives

    ell = W1(delta_u,delta_v)
        <= deg(u)/7 + 6ell/7 + deg(v)/7
        <= 12/7 + 6ell/7.

Hence ell<=12. Thus connected graph diameter at most12, vertices at most

    1+6 sum_{j=0}^{11} 5^j

by ordinary breadth-first ball counting, and edges at most three times this absolute constant. This is elementary positive transport curvature proof, no need external curvature theorem. Actual marked triangle assumption ensures t>=3, so applies to every connected verified simple cographic stock of maximum vertex degree<=6. There is no growing family in this scope; exact exhaustive cut check is asymptotically constant for this certified subclass (bound huge, not practical claim). Does not say vertex degree7 sufficient for growing or general cographic exact algorithm. Graph loops/parallel/material gadgets or repeated triangle row copies can break assumptions.

## 4. Actual degree6 YES control: complete four-partite K_{2,2,2,2}

Graph with parts A,B,C,D of size2, each vertex degree6, edges all cross-part, N=24. Every edge lies in exactly4 triangles, through either of the two other parts' two vertices. Label vertices by bit0/1 in each part. Omit eight triangles specified as four part-face pairs of antipodal bit patterns:
* ABC: 000 and111;
* ABD: 010 and101 (bits in listed order);
* ACD: 011 and100;
* BCD: 010 and101.

For each pair of distinct parts, the pairwise XOR of its two bits is opposite in the two face-pairs containing those parts: AB 0/1, AC 0/1, AD 0/1, BC 0/1, BD 1/0, CD 0/1. Inside each face pair its two antipodal patterns cover precisely the two choices of the stated pairwise XOR. Thus for EVERY actual cross-part edge (fixed endpoints' bits), exactly one of its four containing triangles omitted. Mark all other triangles (32 total minus8 =24); actual row set consists of distinct marked triples of actual edges, each material exactly3 rows, proper square cubic.

Full cut-kernel check: every omitted triangle can be expressed over GF2 as sum of the three other faces of a tetrahedron using any vertex in the fourth part. These three faces are marked because each shares an original edge of omitted triangle, and that edge had exactly one omitted triangle. The three face sum cancels hub edges and gives omitted original triangle. Hence marked span contains ALL graph triangles. All cycles in complete multipartite G are generated by triangles: decompose any cycle having chord; a chordless simple cycle has length3 or length4 alternating two parts (length>=5 impossible because the nonconsecutive vertices v3,v4 of such cycle relative v1 would both have to lie in same part as v1 yet adjacent). Each chordless alternating4 can be triangulated by a hub vertex of a third part; four triangles sum its edges. Thus marked row span equals full cycle space of graph, actual homogeneous kernel exactly cut space. Connected actual incidence: graph line adjacency between incident edges is connected, and any incident pair with other endpoints in different parts lies in a triangle; if same part, use a third-part neighbor edge to bridge by triangles. Full triangle incidence connects all edges. Every omitted triangle's three original edges remain connected through the three marked replacement faces (sharing hub edges), so marked-only incidence still connected. This verifies actual proper connected square cubic N24 raw analytical inventory, not a simulated quotient alone.

Exact YES by grouping parts A,B on one vertex shore, C,D on other. Every graph triangle uses three distinct parts and hence vertices on both shores, every marked row split. Cut16 edges, actual selected uncut material count8=N/3, all original rows1. This is explicit degree6 finite actual positive control.

## 5. Actual degree6 NO control: K7 cyclic 3-orbit triangles, true min legal D=3

Graph K7 on vertex labels i mod7, actual 21 edge materials, degree6. Let a_i denote material {i,i+1}, b_i {i,i+2}, c_i {i,i+3}, all indices mod7, each type seven distinct edges, exhaust all edges. Mark actual triangle rows

    T1_i = {i,i+1,i+2},
    T2_i = {i,i+1,i+4},
    T3_i = {i,i+2,i+4},        i∈Z7,

each interpreted as its three actual edge material IDs. Three translation orbits have distinct unordered circular gap types (1,1,5),(1,3,3),(2,2,3), each orbit size7 by prime translation action. Thus all21 rows proper and distinct. T1 rows contain two a and one b; T2 one a and two c; T3 two b and one c. Translation transitive on each edge type ⇒ each a occurs2+1=3, each b1+2=3, each c2+1=3 actual rows. T1 rows connect all cyclic a_i and all b_i, T3 attach all c_i, so actual row/material incidence connected.

Full actual homogeneous GF2 kernel: use a_i,b_i,c_i also for edge sign values in kernel. Equations

    a_i+a_(i+1)+b_i=0,
    a_i+c_(i+1)+c_(i+4)=0,
    b_i+b_(i+2)+c_(i+4)=0.

First gives b_i=a_i+a_(i+1), third gives c_(i+4)=a_i+a_(i+1)+a_(i+2)+a_(i+3). Substitute in second: a_i occurs three times and each other a exactly once, so equation equals sum_all a=0. Converse these prescriptions for any even-parity a-vector satisfy all rows. Kernel dimension6 and precisely cut space: choose vertex bit v_0=0, v_(i+1)=v_i+a_i consistently around cycle by sum a=0; b_i=v_i+v_(i+2), c_(i+4)=v_(i+4)+v_i true. Thus every actual homogeneous word is a graph cut, and all cuts already satisfy triangle parity. Full verified cographic K, no missing dependencies. Maximum K7 cut size3*4=12, why actual odd exact impossible (needs14, N/3=7 ones but min odd W=9).

Stronger true legal fixed finite gap exact D=3. Compute actual LEFT kernel of row matrix. Let U_i,V_i,Z_i coefficients of T1_i,T2_i,T3_i; actual columns give

    U_i+U_(i−1)+V_i=0,
    U_i+Z_i+Z_(i−2)=0,
    V_(i−1)+V_(i−4)+Z_(i−4)=0.

Set Z_i=u_i, U_i=u_i+u_(i−2), V_i=u_i+u_(i−1)+u_(i−2)+u_(i−3). Third equations exactly sum_all u=0 (same cyclic addition once each modulo2). Thus left kernel parameter all even u, dimension6. Each actual row evaluation functional on this even-u space corresponds respectively to pair support {i,i−2}, consecutive four {i,i−1,i−2,i−3}, or singleton {i}. These 21 actual signatures distinct nonzero modulo annihilator span of allones: supports sizes2/4/1 and complements5/3/6, no overlaps up to complement between types, shifts within each type distinct (prime7, nontrivial subsets). None empty/all7. Hence no member of im A can have weight1 or2 because a vector supported on one row or two distinct rows fails orthogonality to this left kernel. For any actual Boolean word, its even-row defect indicator e=1+A x (mod2)=A(x+allones) lies in im A. No legal D=0 as above; therefore every legal word D>=3.

Attain D=3 with W=6 by selecting all six actual edges of two vertex-disjoint UNMARKED triangles {0,1,3} and {2,4,5} (their circular gap types 1,2,4 and 2,1,4, not among three marked orbits). Any marked triangle contains at most one of the six selected edges: two selected edges sharing a vertex within one of these disjoint triples determine that omitted triangle, and edges from disjoint triples cannot belong to one triangle together (they share no vertex). Thus six selected materials each in3 distinct marked rows cover exactly18 distinct rows at count1, other3 empty. Legal W=6<=7, actual D=3. So exact minimum legal D=3, ratio1/7 on this fixed N21 inventory. No highgirth/growing fixedgap transfer inferred from this finite control.

## 6. Scope

These are exact structural and finite native evidence under VERIFIED simple graph FULL cut kernel and distinct marked triples, not arbitrary parity graph, loop/parallel encoding, graph of virtual class labels, or general regular matroid. Bounded degree<=6 theorem only says no unbounded connected family in this representation regime; degree7 first not ruled out by this bound. Actual connected and N divisible3 conditions explicit. No generic cographic solve, no new hardness claim, no raw sampling. Independent audit requested.
