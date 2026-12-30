# Graphic quotient gain circuits acquire paid homology without small quotient-rank enumeration

## 1. Setting and scope

Keep the actual three-cover surface, paid homology and shared quotient basis results. The original cubic inventory has three verified covers L,R,U, |L|=|R|=|U|=W=N/3. Its actual material IDs are edges in the cubic bipartite L/R graph with an actual U color owner. A verified old 3-factorization produces the canonical orientation-compatible triangular surface. Write Z for its ordinary L/R-even material space, B for the pair-cycle vertex-coboundary span, and V=Z/B for ordinary surface cohomology. The supplied full raw odd chart has homogeneous variation K and actual raw homology image J<=V. A target-containing restriction can likewise supply an actual J.

An explicit bank C of ordinary actual L/R cycles provides a material representative z_c and homology label lambda_c in V for every item. Labels need not be inside J, and representatives need not satisfy U homogeneous parity. The paid method can remove the image of their supported cocycles, with measured actual row payment and exact legal defect bound. The previously proved shared quotient-basis acquisition handles a comparator whose cycle labels modulo J span a small-dimensional space. Here that quotient rank may be large, but its actual represented bank can have ordinary graph structure. A verified graph representation of the quotient labels allows minimum-cost **useful quotient circuit** acquisition with no enumeration of a quotient basis subset. This is an exact deterministic additive circuit-basis backend, not a minimum union-cost claim.

C3 proof, credited to the earlier ordinary homology quotient and signed shortest-walk tools, standard graph cycle decomposition, Gaussian linear sections and linear-matroid greedy. No general guarantee of a graphic quotient representation, a favorable bank, low additive cost, or a fixed-gap solver follows.

## 2. Verified graphic quotient bank and gain labels

Compute Q=V/J and the quotient labels q_c=lambda_c+J by exact linear algebra. It is enough to have a **verified binary graphic representation of these actual indexed labels**. A particularly simple mechanically obtainable sufficient condition is the following:

- choose a basis of the actual quotient label span from independent **original quotient columns** of the bank;
- express every quotient label in that basis by Gaussian elimination;
- check that every resulting column has Hamming weight at most two.

If this condition holds, construct an ordinary undirected multigraph X with one vertex per basis coordinate and a distinguished root vertex 0. A weight-two quotient column is an edge of X between its two named coordinate vertices; a weight-one column is an edge to root 0; a zero quotient column is a loop at the root. Preserve each original bank item as the actual edge identity, so parallel edges and zero-column loops are distinguished. Its reduced binary vertex incidence matrix (root row removed, loops zero) is exactly the verified quotient matrix. The rank-basis test is sufficient, not an assertion that every graphic representation is recovered by an arbitrary basis. A supplied other representation can also be used if its actual column equality is verified.

Choose a linear section sigma of the quotient label span into V. For example lift each of the chosen independent quotient basis columns by its original homology label, then extend linearly. For each item define

    gamma_c = lambda_c + sigma(q_c) in J.                  (1)

Calculate these gains in a fixed binary basis of J. This is exact because the quotient of gamma_c vanishes. Any even subset F of X (binary cycle-space element, with loops counted twice at their endpoint) has sum q_c=0. Conversely a set of item edges with quotient sum zero is even at every nonroot vertex; the root degree parity is then also even by handshaking. For any such F,

    sum_{c in F} lambda_c = sum_{c in F} gamma_c in J.     (2)

Every simple circuit of X, including a single loop or two distinct parallel edges, therefore has a useful raw-space homology gain gamma(C)=sum of its edge gains. Its actual ordinary representative is the XOR of the original cycle representatives z_c within the circuit. This remains in Z; it need not be full raw U-neutral. Its material support is contained in the physical union of those original bank cycles, so the actual paid-homology transfer is sound if we pay their supports. The gain zero or nonzero determines whether it can add a new raw homology direction.

Any even subset of a finite undirected graph is a disjoint edge union of simple circuits (loops included). Thus the raw intersection of the entire original bank label span with J is exactly the span of the simple-circuit gains of X: a coefficient vector with total homology in J has quotient-even support, decomposes into circuits and then satisfies (2). The converse follows because every circuit label is itself in the original bank span and in J. This is the key completeness statement; it does not say each individual original label lies in J.

Assign each original item its nonnegative additive physical payment upper cost w_c (e.g. touched U count plus four times its individual number of L vertices). The cost of a circuit in X is the sum of these original item costs. Circuits can share bank items; in the physical support union we pay an original item's material support only once. Using the sum of circuit costs is a safe possibly overcounted upper bound, not a claim to minimize the physical support union.

## 3. Exact cheapest gain circuit outside a prescribed span

Suppose H<=J is the span of useful directions already acquired, and we want a lowest additive-cost simple circuit C with gamma(C) not in H. Choose a basis of the annihilator H^perp in J^*. A vector lies outside H iff some functional in this basis is nonzero on it. Thus it suffices to solve, for each such binary functional f, the minimum-cost simple circuit having

    sum_{c in C} f(gamma_c)=1.

The functional gives each edge of X a bit ell_c. Construct the binary state cover of X with vertices (v,a), a in F_2, and a transition along actual edge c from (u,a) to (v,a+ell_c) and conversely, at its nonnegative cost w_c. Distinct parallel edges retain their identities; for a loop the two lifted endpoints may be the same or different states according to ell_c. For each root v, run Dijkstra's shortest-path algorithm from (v,0) to (v,1). Minimize over all roots and retain the actual original-edge walk by predecessor reconstruction. This is the cheapest odd-labeled closed walk in X; if all roots are unreachable no odd closed walk exists.

The optimum is exactly the optimum of an odd simple circuit, and a true simple circuit can be recovered. Any odd simple circuit is itself an odd closed walk, giving one inequality. Conversely take a cheapest odd closed walk and XOR its original edge occurrences. The resulting edge subset is even at every vertex, has odd label, and has total nonnegative edge cost at most the walk's cost. Decompose this even edge set into edge-disjoint simple circuits (including loops/parallel pairs); because the total label is odd, at least one component circuit is odd. Its cost is no greater than the original walk. This gives the reverse inequality, so that extracted odd simple circuit is minimum cost. Any apparent shortcut through overlapping walks cannot undercut a true circuit because the XOR and decomposition argument would recover a circuit at least as cheap. Zero costs are harmless. All operations are polynomial in the graph/weight input size, including a polynomial number of roots.

Take the cheapest answer over the annihilator basis. Every circuit gain outside H has some tested nonzero functional, and every returned circuit has gain outside H. Thus this is an exact **minimum-cost independent gain augmentation oracle** over all actual simple circuits, even though their number may be exponential. It needs no enumeration of a quotient basis subset within the actual original paid comparator.

## 4. Implicit minimum-weight gain basis and its scope

Treat each simple circuit of X as a ground element of a linear matroid represented by its actual binary gain vector in J, and with weight equal to its original-item additive cost. A zero gain is a dependent loop in this gain matroid. Start with H=0 and repeatedly apply §3 to choose a minimum-cost circuit whose gain is outside the current span, until b desired independent raw homology directions have been obtained. If no circuit exists, their bank-wide gain span has been saturated and the requested rank cannot be reached from this bank.

This is exactly the usual weighted linear-matroid greedy on an implicit finite ground set; the previous oracle returns the cheapest element independent of the already chosen set. Thus when b can be reached, the result has minimum **sum of additive circuit costs** among all b independent simple-circuit gain labels of the supplied graphic quotient bank. The usual basis exchange proof applies to the truncated linear matroid; no separate combinatorial optimization claim about the original items is needed. At each step at most dim J annihilator-basis shortest-path tasks are required, each on a graph of twice the quotient-graph vertex count, for every root. There are at most dim J steps. Therefore it is polynomial even if quotient rank and desired gain rank are both large, under the verified graph representation.

Pay the union of all original item supports used by the chosen circuits. Their ordinary XOR representatives certify that at least the b acquired independent raw homology directions lie in the homology image of that paid union. The physical payment upper bound is at most the sum of circuit costs; repeated original items or overlapping supports count only once in the true payment, so they cannot invalidate the bound. Combining with the prior paid homology quotient, signed phase solver, and actual trim gives the conditional legal-gap backend. A circuit-basis comparator with sum cost P gives an actual payment bound P, whether or not an optimal original-support union would have been cheaper. No optimality under a general support-union objective is asserted.

If a separately explicit short circuit bank of X can be listed, its circuits can themselves be treated as bundle choices in the previous joint face-cover acquisition. Their triangle coverage is the union touched by their actual original cycle-item supports, and their label is the gain in J; the previous submodular or exact coverage-first theory applies with those actual nonnegative additive costs. The implicit cheapest-gain circuit oracle here is not claimed to optimize a nonlinear triangle coverage/cost objective. This separation prevents confusing rank acquisition with simultaneous minimum union cover.

## 5. Strict actual family: large quotient rank, but all bank labels graphic unit columns

### 5.1 Blocks and actual cut connection

Use p>=1 pairs of the hard cube blocks of the earlier paid-homology proof. A local block is K_{4,4} minus the diagonal, material e=3l+c joining left l to right l+c+1 (modulo 4), old factor c=0,1,2. Its actual physical U classes are

    {0,3,6}, {1,5,10}, {2,8,9}, {4,7,11}.

They are matching triples, so the three row covers are actual and exact. Its full raw homogeneous kernel is span{g=0x145, eta=0xa36}, with hexadecimal mask bit positions the actual local materials. The g direction is the even-left pair02 cycle-unit coboundary; eta has nonzero ordinary surface homology. The unique actual target is 0x48c. The local four-cycle r=0x780 has ordinary homology eta and no connector below lies in its material support. XOR of r with the target is actual PM0x30c of physical U defect two. These fixed local facts are established by the earlier explicit RREF/row verifier and are rechecked by the present companion script.

Connect the 2p blocks into a chain. Within each pair make a factor1 right-endpoint switch: local material ID4 of the first block and ID1 of its paired second block. Between successive pairs use instead a factor0 switch, local material ID3 on each side of the cut. Every switch retains actual material ID, original left endpoint, block-specific physical U owner and old factor color. Each connects previously distinct block chains and swaps two edges of the same old factor. All designated connector IDs within each block are distinct. The old factorization remains proper, and no touched edge belongs to r.

The actual graph is connected simple cubic bipartite: local removal of at most two designated connectors cannot disconnect the cube (same local three-edge-connectivity argument as before), each new cut joins its two sides, and distinct neighbor pairs produce no duplicate cross edge. Every U group stays a matching. If two of its original material right endpoints are moved they move to distinct neighboring blocks (the only possible switches in a block are to its predecessor and successor), and the third endpoint stays local. All left endpoints are unchanged and distinct. Thus all actual physical row covers and row scopes are proper. N=24p, W=8p.

### 5.2 Local restoration, raw dimension, and raw homology

The two crossed material bits agree in every raw odd global word, by summing the actual L/R incidence equations over its prefix with equal shore counts. Restoring each original connector with its original material identity therefore restores each block's raw odd equations; actual U groups have not been reassigned. Conversely compatible local raw words glue.

Within each pair, the factor1 connectors have g-bit zero and eta-bit one, so their actual raw bits are 1 plus the eta coefficient. They enforce that the two eta coefficients in one pair are equal. Between pairs, the factor0 connector ID3 has both g-bit and eta-bit zero, so its bit is always one; it creates no additional relation. Every one of the 2p local g bits is independently free, and there is one independent shared eta bit per pair. Thus the full actual raw kernel dimension is 3p.

As in previous surface controls, each cut merges the two pair-cycle types containing the switched factor, never splitting cycles (it joins distinct graph components). All local g cycles are untouched by their connectors, so the supported 2p g directions remain actual vertex coboundaries. Within a pair the pair12 (D) cycles merge, and outside the pair the connector is factor0, which never merges D cycles. Hence each pair's combined D face remains local to that pair. The restrictions of global surface coboundaries to restored local edge coordinates are local coboundaries because every local face maps to one merged global face. Therefore the p independent raw eta pair directions remain nonzero and independent modulo the actual global B: on an active pair each hard cube has its nonzero local eta homology, and independent pairs have disjoint block support. Consequently the raw homology J has dimension p exactly.

The unique global exact target is the union of the unique local exact targets with restored connectors. On an internal factor1 cut its two edge bits are zero; on an external factor0 cut (ID3) its two bits are one, so the crossed actual selected edges cover both endpoints correctly. All local U counts remain attached to original IDs. This gives one actual global true target, whose nonzero homology contains all p shared eta directions. There is no exact target in the zero-homology coset.

### 5.3 The full length-four bank has a mechanically verified graphic quotient

Use **all** ordinary actual four-cycles of the global L/R graph. Any simple cycle crossing a prefix cut uses both cross edges. The two endpoints of the crossing on each side correspond to a removed original connector's left and right endpoints, on opposite shores, and have no parallel replacement original edge because the graph is simple. Every path joining them within that side therefore has length at least three; the two cross edges then give cycle length at least eight. Thus every global four-cycle remains wholly in a local cube.

The original cube's six simple four-cycle masks are

    0x145, 0xa28       (the pure type02 cycles, local homology zero),
    0x1e,  0x780       (the two eta-class cycles),
    0xf0,  0xc03       (a second nonzero local homology class beta).

These exact masks are obtained by listing the local square cycles (also recomputed by the replay). The distinct nonzero local classes eta,beta are independent in the local genus-one binary homology. The internal connector ID4 in the first block of each pair destroys its 0x1e and 0xf0 cycles; inner connector ID1 in the second destroys its 0x1e and 0xc03 cycles. Any external connector ID3 cannot destroy r=0x780 or the remaining beta cycle (and may destroy the odd pure cycle). Consequently in every hard cube block the surviving length-four bank contains exactly one eta cycle (r), one beta-class cycle, and whichever local pure pair cycles avoid the connectors. Those pure cycles are untouched global surface face cycles and represent zero homology. No new length-four cross cycles arise by the preceding cut argument.

The two r labels of one pair have identical nonzero image in V/J: they are individually outside J because an individual local eta class does not satisfy the paired homology equality, while their sum is the raw eta direction of the pair. For the latter, the two local eta representatives differ from their r cycles by their D face masks; those two D faces are exactly the merged pair D coboundary, so their sum vanishes globally in homology. This verifies the actual adjusted pair identity, not just its local shadow.

The distinct quotient labels consisting of one eta-label per pair and one beta-label per local block are linearly independent. Suppose a combination lay in J. Restricting to local homology in each restored block, its beta coefficients would have to vanish, as raw J has only eta components. Its eta coefficients would have to agree within every pair. Taking just one eta representative per pair, its coefficient must therefore also vanish (the other block of that pair has no selected eta representative). All chosen coefficients vanish. This uses both the local independence of eta,beta and the exact local-to-global coboundary restriction argument, and establishes actual global independence. Conversely the original bank's remaining labels are zeros or duplicate the indicated pair eta labels, as checked above.

There are p independent pair labels and 2p independent beta labels modulo J, of total quotient rank 3p. Any Gaussian basis of original independent distinct nonzero bank columns consists of representatives of these distinct labels. Expressing all original quotient labels in such an actual column basis therefore gives **unit or zero** columns, mechanically verified, without guessing a graphic chart. The auxiliary graph X is a star of root-to-coordinate edges, with one parallel pair of edges for every useful eta coordinate, individual bridge edges for the beta coordinates, and zero-label loops from the actual pure cycles. The only nonzero-gain simple circuits are the p parallel pairs. Their raw gain labels are independent (the paired eta directions); their costs are 11+11=22 each.

Hence the quotient-graphic minimum circuit basis oracle acquires rank p in polynomial time, paying exactly the two original r cycles in each pair. A bank filtered to individual labels lying in J has no nonzero useful label, because the above nonzero labels are all outside J. Moreover any subset of the full four-cycle bank whose original span intersects J in all p raw directions must contain both r items in every pair, since equality of their local eta coefficients is necessary and no other individual bank item supplies the local eta label in that block. Its quotient-label rank is therefore at least p. The previous small shared-quotient enumeration parameter is linear here, even though the entire bank mechanically has the simple graphic quotient representation. This is a strict algorithmic-parameter separation for this actual finite bank family, not a lower bound on all ways to acquire directions or solve the stock.

### 5.4 Actual payment and near verifier

The p useful circuits have disjoint original item supports across pairs/blocks, so total additive cost22p is also the stated upper bound for their actual material support union (and their measured row counts can be verified separately). Each r has four actual materials; they are all distinct across blocks, so the support size is8p. The touched original L/R/U row counts are respectively 4p,4p,6p because none of r's materials is a switched connector. The actual paid trim bound from §1 is 22p.

XOR their total representative into the unique true physical target. In every hard cube this gives x=0x30c (a local L/R PM with U defect2). The internal factor1 cut bits remain zero, and the external factor0 connector ID3 remains one, so these local post-switch PMs glue to an actual global PM of weight W. The actual U parity defect is exactly 4p. Its homology is zero: in each pair the target difference after XORing both r masks is the merged pair D coboundary plus the two local g faces, and external switches do not merge D across pairs. All original physical parity and exact weight facts are verified. This shows the acquired directions can be used with the earlier legal paid relaxation; we do not claim its D/N=1/6 is arbitrarily small, or infer fixed-gap behavior of NO inputs. Adding unrelated padding would not prove hardness. The strict claim here is the graphic quotient acquisition parameter and the actual support/near backfill, not a small-payment guarantee for arbitrary delta.

The carrier is short-girth. No high-girth transfer, universal small graphic representation, or universal polynomial NP solver is asserted.

## 6. Fixed independent replay

The companion script builds the four predeclared strict chains p=1,2,3,4. It computes all original physical factors/row scopes, actual full binary kernel by RREF, actual three-family surface columns, every actual ordinary four-cycle of the graph, and its homology and quotient labels. It mechanically extracts a basis of original quotient columns and checks every weight is at most one. It constructs the quotient multigraph with gains, runs the doubled-state shortest-odd-closed-walk oracle on annihilator-basis functionals, recovers parity subsets and a minimum-weight odd simple circuit by splitting closed trails, and greedily adds independent useful gains. The chosen original bank items and physical support union are checked literally. Every actual raw odd word on each finite chain is enumerated to verify the unique target; the resulting paid XOR representative is verified as an actual legal zero-homology near word.

| p | N | raw dim | raw homology dim | quotient rank | full 4-cycle bank | old individually useful | acquired circuit-basis rank | paid original cycles | additive pay | actual near D |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 24 | 3 | 1 | 3 | 8 | 0 | 1 | 2 | 22 | 4 |
| 2 | 48 | 6 | 2 | 6 | 14 | 0 | 2 | 4 | 44 | 8 |
| 3 | 72 | 9 | 3 | 9 | 20 | 0 | 3 | 6 | 66 | 12 |
| 4 | 96 | 12 | 4 | 12 | 26 | 0 | 4 | 8 | 88 | 16 |

Totals: 4,680 raw physical words, 68 actual four-cycle bank labels verified as quotient unit or zero columns, 20 annihilator shortest-odd-circuit oracle queries, ten minimum-cost independent rank steps, and four actual target and legal near word verifications. Every useful chosen original cycle is the designated local r support; no selected item is counted twice in the actual support union. Exact gain basis cost is 22p in all four fixed controls, as predicted by the analytic strict family. No raw inventory or new high-girth lift was accessed.
