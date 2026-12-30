# Actual active-bank acquisition by fundamental cycle groups, weighted conflict cover, and low-rank singular quotient

2026-12-27 B4. Uses the complete actual source selector-all bank cycle criterion recently frozen. Gives a fully mechanical polynomial construction of a verified compatible active-variable set, and exact optimization of a conservative fixed-tree sufficient family at low cycle Gram rank. Not an optimal acquisition theorem over every compatible active set; no universally small deletion or useful source frame.

## 1. Actual graph and fundamental support certificate

Let U be any candidate actual source truth-variable set (e.g. a local forward-closure region; no need the full source). Use its actual incidence graph G_U (truth vertices in U, original clause vertices, actual literal incidence edges with their original signs). By the preceding theorem its selector-all active bank is TU iff all actual simple cycles compatible, or equivalently its binary cycle space Z has quadratic form

    Q(z)=|supp z|/2 + sum_(negative incidences) z_e mod2

identically zero. Polarization is ordinary GF2 intersection dot B(z,w)=z·w. These are real actual occurrence IDs, not graph generated from a supplied target.

Fix an actual spanning forest F of G_U (can be obtained by any deterministic BFS/DFS). For each physical non-tree incidence edge e, its fundamental cycle z_e consists of e plus the unique F-path between its actual endpoints, a basis of Z. Every cycle vector z in G_U has the EXACT expansion

    z = sum_(e non-tree) z_e * z[e]   over GF2;

indeed subtract the combination with the same non-tree coordinates and a cycle supported in a forest must be zero. Associate the index e/z_e to the actual TRUTH endpoint v of its non-tree incidence edge, not to an arbitrary variable somewhere on its tree path. These groups I_v partition all non-tree edge IDs. Some groups empty.

For X subset U, suppose ALL fundamental cycle vectors assigned to kept variables v in X together span a totally singular subspace (Q identically0 there). Then G_X is compatible. Any actual cycle in G_X, extended by zero to G_U, has non-tree support ONLY at edges whose truth endpoint kept. Its expansion above lies in the good span. This proof remains exact even if some tree-path vertices were deleted: those incidences cancel in the actual expansion, but there are no new non-tree coefficients. No claim the converse holds; a retained non-tree edge's old fundamental path may use a deleted truth vertex, giving a conservative extra restriction.

Thus use this as a fixed-tree SUFFICIENT family of active sets.

## 2. Polynomial actual weighted acquisition via mandatory pins and vertex cover

Compute all actual Q(z_e) and pairwise Gram B(z_e,z_f). By quadratic polarization, a set of vectors spans a totally singular subspace iff every vector has Q=0 AND every pair has dot0 (selfdot already zero).

Build actual MODULATOR constraints:
* Mark truth variable v a mandatory pin if I_v contains any Q=1 vector or a pair of its own vectors with dot1. Such a group can never be kept whole in this sufficient family.
* On remaining actual variables, add a conflict edge u-v if any assigned cycle in I_u has odd dot with any assigned cycle in I_v. Keep each actual truth variable ID once; repeated interaction occurrences do not create fictitious multiplicities in deletion objective. Empty groups no conflicts.

The allowed kept sets of this sufficient family are EXACTLY independent sets of this conflict graph avoiding mandatory vertices. Indeed after removing mandatory groups, internal Q/dot constraints all hold, and cross-group constraints precisely graph edges. Conversely any kept compatible whole group family must exclude one endpoint of each conflict. Consequently with any actual nonnegative rational deletion weights w_v, an optimal pin set for this FIXED-TREE sufficient family is exactly mandatory pins plus a minimum weighted vertex cover of the remaining conflict graph.

Polynomial algorithm: solve fractional vertex-cover LP 0<=p_v<=1, p_u+p_v>=1 on every actual conflict edge, minimize sum w_v p_v. Round every p_v>=1/2 to pinned. Every edge covered, total rounded weight<=2 LPopt<=2 true coveropt. Including mandatory pins in both actual and comparator cost preserves factor2. This is a standard approximation on the explicitly constructed conflict graph, not an approximation to the best general active bank. When conflict graph bipartite, weighted vertex cover exact by usual mincut or integral vertex-cover LP (verify bipartiteness), and mandatory exact. All graph and Q calculations polynomial in actual source size.

Output actual pinned set S and surviving X=U\S. Check exact cycle-compatibility by earlier Gram test (guaranteed by proof). Optionally improve the MEASURED actual set by one deterministic greedy re-add pass: test each pinned actual truth variable in descending weight/ID tie order, use exact compatibility test after adding, retain if passes. Nonnegative weights ensure never increases deletion cost. A failed addition cannot become feasible merely by adding more variables (compatibility hereditary under deletion, failing actual cycle persists); no need retest unless changing strategy. This re-add may escape the conservative fixed-tree family (valid because exact test) and improve actual p. One may evaluate any polynomial prescribed bank of spanning forests and return best verified actual set, but no such bank uniformly approximates the optimal genuine active set by this theorem. No target used.

Strict conservative-bound example: take original proper clauses (a,b,c) and (a,not b,d), with c,d outside candidate U={a,b}. Active incidence on a,b is a 4-cycle with sign product -1, while compatibility requires +1. Choose its spanning tree with sole chord incident a (any such tree exists). Then fixed-tree family forces pin a because its assigned fundamental cycle has Q=1. Pinning just b instead yields actual compatible active graph (a alone, no cycles), yet not recognized by this fixed-tree sufficient family. If a's deletion weight is arbitrarily larger than b's, tree-relative approximation is arbitrarily worse than true optimum. Exact re-add can help some sets but no general ratio implied. All actual clauses proper; no source regularity/highgirth claim for this small illustration.

## 3. Exact low-Gram-rank acquisition by singular quotient subspaces

Let R=rank_GF2 B on Z, and N=rad(B). The restriction of Q to N is LINEAR because its quadratic polarization vanishes there; Q(0)=0. Put K=N intersect ker(Q). Thus codimension of K in N is at most1. Both subspaces mechanically computed by GF2 Gaussian elimination on a fundamental cycle basis, evaluating Q on a radical basis and using linearity.

Q descends to the quotient W=Z/K: for any z and k in K,

    Q(z+k)=Q(z)+Q(k)+B(z,k)=Q(z).

Dot also descends because K in radical. The quotient dimension d_W<=R+1, regardless of full cycle rank beta (possibly linear). If Q|N=0 then quotient dimension R (ordinary nondegenerate alternating form). Otherwise quotient retains one radical coordinate with nonzero Q; do not collapse it away. Compute exact coordinate images of every actual z_e in W by Gaussian elimination; actual preimage basis and quotient relation explicit.

Enumerate all subspaces T of W (e.g. all ordered independent vector lists of length <=d_W, including empty; at most (d_W+1)2^{d_W^2}, repetitions harmless). Test TOTAL SINGULARITY of each T: Q zero on its basis and dot0 on all pairs, equivalently Q identically0 there. For each passing T, keep every truth variable v whose entire group of assigned fundamental signatures lies in T; empty group automatically kept. Delete all others. The preimage of T in Z is totally singular because Q descends. Therefore surviving actual graph compatible by §1.

For any allowed kept set in the fixed-tree sufficient family, its fundamental signatures span some totally singular T, enumerated. Our rule keeps at least that set for this T. With nonnegative weights, minimum deletion weight among enumerated T is thus EXACT minimum for the SAME fixed-tree sufficient family (equivalently optimum vertex cover above), not just minimum among a subset of candidates. Conversely each output belongs to that sufficient family. Measured exact verification still applied; optional exact re-add may improve beyond fixed tree.

Time 2^{O((R+1)^2)} poly(actual source size, weight bits), no dimension factor from large radical beta-R. In particular polynomial for measured R=O(sqrt(log n)), strict quasipolynomial for R=O(log n). For larger R use the polynomial factor2 conflict cover acquisition in §2. This does NOT assume variable count or true solution rank small. On full exact-five pure activation, earlier theorem gives R linear, so cannot claim universal QP via singular quotient. On local closure regions many cycles may still form a large radical with small R, giving measured favorable cases independent of total cycle rank.

## 4. Relation to actual primal source repair

The returned set is a genuine TU selector-all active truth bank on actual recovered Petrank source chart; exact conditional MaxSAT/reselection and source physical backfill are proved in the earlier energy note. If U is the strong old1 owner-head closure of actual bad source rows around a current majority word, the separate closure-cascade theorem (if its measured pin budget small) further gives a target-free monotone fractional-half-activation repair using actual integral bank boxes. This note only proves compatible modulator acquisition, not that the resulting actual p is within that sufficient repair threshold. The actual measured p may be large, as full-source exact-five obstruction shows. No proof of a universal tiny gap, NP inclusion, or general active-set optimizer.
