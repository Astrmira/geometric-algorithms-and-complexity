# Raw port-scale geometric majority cleanup for the actual highgirth dense-port primitive-region family

NAV, 2026-12-28. The prior spectral partition theorem, even applied to a true constructed raw graph with arbitrarily small constant error FRACTION, had absolute error O(kL), comparable to the entire semantic cloud/port mass. Increasing the guard reservoir ratio J alone did not fix that. This proof gives a second genuinely raw geometric cleanup: deterministic majority of the EXISTING spectral region labels on a fixed-radius ACTUAL incidence sphere. Sparse external guard pads in huge random reservoirs provide many disjoint guard anchor balls. Every meaningful non-guard primitive vertex has a bounded explicit set of such anchors whose correct guard subtrees occupy STRICTLY more than half its global raw sphere. Hence the error among true non-guard vertices, boundary rows and external guard pads becomes arbitrarily small relative kL (actual port scale), by choosing sphere radius T first, then guard reservoir J. No exact region parser, no marks of WHICH vertices are meaningful supplied to algorithm, no total semantic mode recovery and no general solver. Actual shared-label cross-region classification true positives controlled; false positives inside unseen guard core not yet controlled. This is a raw cleanup theorem on the specified genuine highgirth constructed family, not on arbitrary highgirth graphs.

Mothers:
- B2-native-actual-highgirth-dense-port-three-mode-coherent-region-separated-robust-guard-subdivided-expander-uniform-Boolean-retraction-nonlinear-triple-charge-majority-nonaffine-weight-proof-NAV-C7-20261228.md (37,320B, independent C7/Graph PASS).
- B2-native-actual-primitive-dense-port-region-uniform-J-guard-volume-expansion-hypergeometric-entropy-separated-repair-bounded-anchor-Cheeger-raw-spectral-approximate-region-acquisition-proof-NAV-C7-20261228.md (25,330B, Graph independent full PASS).
- B2-actual-graph-measured-hidden-expander-region-cut-separation-low-Laplacian-projector-rational-Bernstein-filter-greedy-dense-ball-approximate-cluster-acquisition-physical-owner-edit-bound-proof-NAV-20261228.md (16,696B, Graph independently PASS plus size-bound clamp).
- Actual highgirth external-only gluing proofs preserve primitive split interiors even when gluing inside a larger macroregion, so results apply to those full native covers.

## 1. Precise primitive-family model and starting label error

Take k independently sampled good repaired highgirth primitive regions of the dense-port three-mode construction, common even L tending to infinity and fixed reservoir ratio J. Each primitive has p=(93+67.5J)L private labels, m=(96+67.5J)L rows, d=9L exposed degree-one port occurrences. Identify all exposed ports into actual global shared degree-three labels by any allowed gluing yielding a genuine proper cubic full raw graph; internal primitive graphs remain unchanged after splitting these external occurrences. Assume final FULL actual incidence girth g_raw grows without bound (e.g. the independently proved actual external-only highgirth repair constructions). This is needed for the full raw sphere tree geometry below; local girth alone is NOT enough. Every physical vertex in the full graph degree3. For the primary application k grows and L polynomial in k with sufficiently large exponent (all local good events and global repair success high probability).

Within each primitive distinguish (proof-only, not provided to raw cleanup):
- private phase occurrences X_j (6L/mode), core Y^c_j (2L/mode), subdivision Y^b_j (3L/mode), j=1,2,3;
- equality rows: core/internal to X, subdivision/internal to X, and boundary equality row between actual globally shared port material and subdivision Y^b, each with exactly one external guard pad distinct per row; 45L equality rows total;
- source rows,6L total, each X one from each mode;
- external guard pads,45L total, each one equality incidence plus two guard incidences;
- other guard vertices (internal pads, owner labels, guard row vertices) in its guard reservoir.

Call the **meaningful** primitive vertices its 33L private X/Y +45L equality rows+6L source rows+45L external guard pads, total129L per primitive. All true physical boundary row vertices (9L) included. Shared labels themselves not in this meaningful set (they may connect multiple regions), and deep guard reservoir vertices not counted in this theorem's improved error guarantee. We aim at correct primitive membership labels on this entire meaningful set, not recovery of their internal semantic roles yet.

Use the previous actual primitive measured expansion proof and generic raw spectral greedy-ball extraction on the full graph. Proof comparison partition: all primitive interior private/row vertices belong to their true primitive; assign each global shared label to any ONE primitive it touches (choice proof-only). For these actual hidden blocks size in [M_min,M_max], C_size<=2, uniform-in-J actual internal Laplacian gap a>0, external cut/size delta=18/(189+135J). Choose fixed J sufficiently large 2delta<a. For k primitive regions, raw n_raw=2N=(192+135J)kL. Thus n_raw delta <=36 kL. Spectral output labels ell(v) on raw vertices are actual extracted-set IDs (give unassigned vertices arbitrary extra labels). There exists a partial one-to-one alignment of its extracted sets to true primitive comparison blocks, with an error set E_0 of all omitted/misassigned vertices satisfying

    |E_0| <= (6 C_size+1) 1600 C_size n_raw delta/a
            <= K_0 kL,       K_0=1,497,600/a,                  (1)

by C_size<=2 and n_raw delta<=36 kL. K_0 is fixed independent of J,L,k. Every vertex outside E_0 has ell(v) equal to the aligned extracted label of its true comparison block. In particular for private/material/row/guard vertices of a primitive, outside E_0 they share ONE correct label for that primitive; the proof choice of shared material ownership does not affect their labels. An unmatched primitive has all its vertices counted in error (by definition of comparison alignment); no hidden correction labels supplied.

Equation (1) is O(kL) absolute, not necessarily small relative all meaningful vertices or exposed port counts no matter how huge J. We now improve precisely this part. No assuming E_0 is random, spread uniformly, independent of guard types or avoidant of the anchors.

## 2. Sparse external guard-pad neighborhoods, with actual repair effect

Fix integer sphere radius T>=12, independent of k,L, to be chosen LARGE before subsequently choosing J. For each primitive, its actual guard-only subgraph (pad+owner labels, guard rows; external pad degree2 here, all other guard vertices degree3) is retained after all external gluing/switches. An external pad is the only kind of vertex of this guard subgraph having an edge to the non-guard interior, via its unique equality row.

In the final guard graph call an external pad p CLOSE if there is some OTHER external pad at guard-only graph distance <=2T+2. This is guard distance (not raw full graph paths through non-guard), so within a primitive. Let C_close total #close external pads over all primitives. We prove it can be made arbitrarily small fraction of kL, by large fixed J for fixed T.

In each ORIGINAL before-repair random guard inventory, explore actual guard ball radius 2T+2 about a specified external pad p. Conditional on the independent owner grouping, each newly queried guard pad matching endpoint is uniform among unrevealed pad/slot stubs of its type; all guard pad halfedges form one random mixed pool of D_g=(90+135J)L stubs on the pad side. To first discover ANOTHER external pad label requires a row-slot-to-pad query reaching its halfedge (the walk cannot already start there). Prior queried endpoints at most K_T=O(2^(2T+2)) due actual maxdegree3; previous query histories arbitrary. Its conditional probability to hit an external pad (including p harmlessly) at any such query <= 2P_e/(D_g-K_T) with P_e=45L. For sufficiently large L at fixed T,J this is <=4/(2+3J) (use K_T<=D_g/2). Thus the probability p originally close <=K_T · 4/(2+3J) <=c_T/J for a fixed constant c_T depending only on T. If owner matches also queried lazily instead of conditioned, the same bound holds. All actual parallel incidences before repair do not increase the degree-bound query count.

Therefore expected #original-close external pads per primitive <=45 c_T L/J. The original random primitive inventories are independent across k, so their normalized close counts /L lie in [0,45] and are independent before any jointly selected output. As k→∞ Chebyshev (or bounded independent concentration) gives w.h.p

    total original close count <= (45 c_T/J + o(1)) kL.          (2)

E.g. variance of their average <=45²/k, choose vanishing k^-1/4 tolerance. This event is unconditional; intersect with the simultaneous good primitive/repair events by union bound. No false independence conditioning on eventual spectral labels. If k bounded, the same expectation bound yields a fixed high-probability statement by Markov after choosing J; intended growing-source application has k→∞.

The separated INTERNAL primitive repair changes at most two physical row incidence lists per switch and has <=C_0=O(L^(1/16)) switches on each good event, as in local mother. A newly close pair in FINAL guard graph either already had an original guard path of length <=2T+2 (if final path uses only old edges), or its final short connecting path contains a newly inserted guard edge. In the latter case each endpoint external pad is within guard graph distance <=2T+2 of some changed endpoint. There are O(C_0) such endpoint IDs and maxdegree3, so at most O_T(C_0)=o(L) additionally affected external pad roots per primitive. This uses the final path, not falsely comparing old and new distances in arbitrary repairs. Global external-only gluing repair does not change any guard-only subgraph. Thus combining (2) and per-primitive good cap,

    C_close <= (c'_T/J + o(1)) kL,       c'_T=45c_T,              (3)

w.h.p over actual sampled primitive family. Constants fixed when T,J fixed. No need pair proximity event to hold for every region; aggregate count suffices.

Define external pad p to be an anchor BAD if CLOSE OR if its final guard radius-(T+1) ball contains more than 2^T/1024 vertices from E_0. (T>=12 makes this fixed threshold integer.) Otherwise anchor GOOD. For distinct nonclose pads, their radius-(T+1) balls in their guard graph are disjoint, since their centers guard distance>2T+2; across distinct primitives their guard graphs physically disjoint. Consequently number of nonclose anchors with many E_0 vertices <=1024 |E_0|/2^T. Thus total bad anchors B_pad satisfies

    B_pad <= C_close + 1024 K_0 kL / 2^T
           <= (c'_T/J + 1024 K_0/2^T + o(1)) kL.               (4)

This is the crucial amplification: a bad spectral error set of size O(kL), located entirely adversarially relative to port labels, cannot populate most disjoint large isolated guard anchor neighborhoods with substantial mislabels. No statistical independence of E_0 from guard balls is required.

Parameter order: for any prescribed small eta>0, first choose large CONSTANT T so 1024 K_0/2^T is as small as needed (e.g. eta/400). Then choose fixed J still satisfying prior Boolean reservoir and spectral gap premises and so c'_T/J similarly small. Then take k,L→∞ with previous good-event control and raw girth>2T+1. No requirement T grow logarithmically with L; R of separated repair may remain fixed at previous parameter, since O_T(C_0) still o(L). Increasing J AFTER T is essential; we do not trade spectral dilution for an unbounded ball size recursively.

## 3. Deterministic raw sphere-majority step, no anchor labels needed

Algorithm: take actual raw vertex labels ell(v) from the spectral extractor. For EVERY actual raw vertex v, compute the sphere of graph distance exactly T in the full raw incidence graph. Assign ell_new(v) to the most frequent ell label among that sphere's vertices, ties by fixed rule. In native cubic maxdegree3 and true girth>2T+1, each full radius-T ball is a TREE, so each sphere contains exactly 3·2^(T-1) distinct physical vertices. (Even if global graph disconnected this local degree/girth property holds, but full family connected.) Computing these spheres is O(n_raw 2^T) actual graph traversals up to polynomial bookkeeping, constant T; no primitive membership, external pad identities or good/bad anchors supplied. We do not decide which vertices are meaningful. Proof below uses those types only to certify actual labels for most meaningful vertices.

For a GOOD external pad p itself, its guard-only sphere radius T consists of 2^T distinct vertex descendants: two outgoing guard neighbors at root, then degree3 in guard throughout, since no other external pad within guard radius2T+2. Full raw highgirth tree ensures these are also actual full sphere vertices (a shorter alternative path would create a short cycle). All lie in its own primitive guard and hence correct aligned label outside E_0. At most 2^T/1024 thereof incorrect. So correct label count >=2^T(1−1/1024), strictly over half of full sphere 3·2^(T-1)/2=(3/4)2^T. Thus raw sphere majority correctly labels EVERY good external pad.

Now consider a true non-guard private or row vertex v in primitive interior (X,Y,equality,source). We identify a short list of distinct OWN-PRIMITIVE external guard pad anchors with paths from v of length<=5, reaching guard ONLY at their terminal pad. At each such terminal pad the two unused guard incidences (its other edge goes back to equality row) give two outward guard branches. If pad good, no other external pad inside guard radius T+1, so its outward guard subtree full to required depth. If anchor at distance ell, it contributes 2^(T-ell) distinct guard vertices in full raw sphere of v, all from v's true primitive. Because T-radius ball tree, all listed paths are tree paths; their guard subtrees at terminal anchors are disjoint. Paths may share non-guard prefixes, but once an anchor reached its guard-only outgoing branch cannot contain another listed anchor path (those paths remain non-guard until their own distinct terminal) without contradicting tree uniqueness. This explicitly avoids counting a shared subbranch twice.

For each vertex type below construct the anchor paths purely to prove majority correctness; algorithm did not know them.

### 3a. Boundary equality row

Its three actual incident materials are one global shared label (formerly its port), one subdivision Y^b of own mode, and its unique external guard pad g. Use:
1. direct g at distance1;
2. via Y^b at distance1 to each of its TWO internal equality rows at distance2, then their respective external pads at distance3;
3. choose one of those internal rows, take its actual X occurrence at distance3, then that X's other internal equality row (core-side) at distance4, then its guard pad at distance5.
Paths are nonbacktracking with distinct terminal pads, not using shared-label branch. Core-side row cannot be same as the other internal row of the original Y^b (different typed side); anyway full tree excludes collisions. Anchor lengths 1,3,3,5; sum 2^(1-ell)=1+1/4+1/4+1/16=25/16.

### 3b. Internal equality row

Its materials are one X, one Y (core or subdivision), and one external pad. Use direct pad distance1. Via X choose its OTHER internal equality row (other typed side) and pad, distance3. Via Y choose its TWO other equality rows and their pads, each distance3; subdivision Y's other rows include one boundary but its pad reached directly without crossing its shared label. Anchor lengths 1,3,3,3, coefficient sum 7/4. Distinct paths/anchors by actual types and full tree.

### 3c. Private X occurrence label

It has two internal equality rows (one each core/subdivision side) and one source row. Via both internal equality rows reach their pads, distances2,2. Via its source row at distance1, reach OTHER TWO X labels (different modes) at distance2, then each's two internal equality rows at distance3, their pads at distance4: four pads length4. Finally via one of the original X's internal equality rows reach that row's Y label at distance2, choose another equality row of this Y at distance3, then its pad distance4. Anchor list lengths 2,2,4,4,4,4,4 (7 anchors), coefficient sum 1+5/8=13/8. All paths remain non-guard until terminal pad, do not traverse port boundary label, distinctions by incidences/tree.

### 3d. Private Y label (core or subdivision)

Three equality rows incident, each with guard pad, give three anchors at distance2 (3/2 coefficient). Choose one of its INTERNAL equality rows (core has3, subdivision has2), via that row's X at distance2 to X's other internal equality row at distance3, guard pad distance4. List 2,2,2,4, sum13/8. Even when subdivision's third row boundary, its direct pad route does not go through shared material.

### 3e. Source row

Its three X of distinct modes each at distance1. Each has two internal equality rows at distance2, their pads at distance3: six anchors length3. Choose one of these internal equality row paths; via its Y at distance3 to another of that Y's equality rows at distance4, then its pad at distance5. List six length3 plus one length5, sum 6/4+1/16=25/16. Full tree assures all seven distinct.

Thus every such non-guard interior vertex has <=7 listed terminal external-pad anchors, min coefficient sum >=25/16. If ALL its listed anchors are good, the correctly labeled own-primitive guard vertices among the actual full raw sphere of v number at least

    (25/16) · 2^(T-1) - 7 · 2^T/1024.                         (5)

Indeed sum ideal guard subtree sizes =2^(T-1) sum 2^(1-ell); all actual wrong initial spectral labels in each such subtree lie in that good anchor's guard radius-(T+1) ball, at most threshold. Double-count would only weaken subtraction but subtrees actually disjoint. Equation (5) is strictly larger than (3/2)2^(T-1), half of full sphere, since extra margin 2^T/32 exceeds 7·2^T/1024. Therefore deterministic raw sphere majority assigns the CORRECT primitive label to v. Ties cannot occur in this guarantee. No inference that labels of all other sphere vertices correct; we pessimistically allow arbitrary labels outside authenticated own guard subtrees. This is why raw global paths through shared labels do not spoil the result.

## 4. Actual port-scale semantic membership error bound

Every meaningful vertex for which majority cleanup may be wrong is either a bad external pad itself or a non-guard vertex having at least one bad anchor in its explicit list. Such a vertex lies within full raw graph distance<=5 of a bad external pad. A degree3 graph radius5 ball has <=1+3(2^5-1)=94 vertices, so counting actual vertices once,

    #meaningful vertices with incorrect ell_new <= 94 B_pad
       <=94 (c'_T/J + 1024 K_0/2^T + o(1)) kL.                 (6)

This bound holds regardless of how the spectral E_0 errors concentrated, and includes true boundary row labels, internal equality/source rows and X/Y labels, plus external guard pads. For any prescribed small eta>0 choose T first large, then J large according to §2, so RHS <=eta kL with high probability for the actual good raw gluing family. Since total port occurrences=9kL and meaningful vertices=129kL, this is arbitrarily small FIXED fraction of their own volume, not diluted by J times the guard reservoir. No claim error o(kL) for one fixed choice of J,T, although any desired constant tolerance attained by parameters. Spectral extraction alone gave K_0 kL independent of J; (6) is a genuine port-scale improvement by highgirth geometric smoothing.

Algorithm requires actual raw graph, its initial deterministic spectral labels, and fixed radius T; does not use actual meaningful vertex names, guard anchor/path choices, primitive assignments or semantic word. Statement is a proof-wise alignment guarantee relative same comparison true primitive labels as spectral stage. Unmatched primitive cannot have good anchors (all its guards are in E_0), consistent with bound. It may leave deep guard vertices incorrectly labeled; no extension to all raw vertices' error relative kL claimed in THIS theorem. No generic ability to identify which spectral clusters are fully correct.

## 5. Limited true boundary-label consequence and precise remaining obstacle

In the full clause-per-row compiler, each genuine base shared material copy has one occurrence in each of THREE distinct primitive regions (because base row proper and label has three distinct row incidences). More generally in any primitive gluing an identified label can be internal to one primitive or connect multiple; we classify only whether it is interprimitive, not its semantic hidden variable type. A simple mechanical test on updated ROW labels marks a material as a candidate crossing label if its three incident row labels are not all equal.

Whenever a true interprimitive material's incident boundary row labels are all correct, the test detects it, and moreover their distinct/equal pattern identifies their correct primitive-label grouping. Since every such row contains precisely one exposed-slot material, the number of true interprimitive labels with any incorrect incident boundary-row label is at most the number of wrong boundary rows (<=94 B_pad). Thus all but O(eta kL) true crossings in these families have their actual primitive incidence pattern correctly revealed. For the clause compiler this means all but an arbitrarily small constant fraction of the actual shared material fibers' incidences (port scale) detected with correct region labels, relative to alignment; no base fiber grouping yet.

A true private non-guard X or Y label has its three incident rows inside one primitive and all these equality/source row types meaningful. If their updated labels correct the test does not falsely mark it. Number of such possible false positives is at most3 times wrong meaningful row counts, by physical incidence. HOWEVER external guard pads also touch guard row vertices, and deep guard pad/owner labels' neighboring rows are not all in the improved meaningful set; false positives from guard-side labels are not bounded at port scale by THIS lemma. So the simple crossing test is not yet a complete semantic boundary extractor. A second guard-side smoothing/external-type proof would be needed to control false boundary marks and actual structural adjacency beyond this true-positive/meaningful-color error result. Similarly even mostly-correct occurrence-to-region labeling does not itself recover each of three mode clouds, true complete local Boolean menus or base source types. No exact raw parser, no generic theorem that such neighborhoods or expansion exists on arbitrary promised B2 instances, no solver inclusion.

The proof is purely local geometric/graph counting on the actual highgirth dense-port region family, does not use a satisfying source or guess actual target values, and explicitly addresses the absolute port-scale error issue in the earlier spectral acquisition. No numerical raw replay.
