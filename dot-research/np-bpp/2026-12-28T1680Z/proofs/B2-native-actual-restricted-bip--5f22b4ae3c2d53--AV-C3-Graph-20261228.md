# Actual restricted matching-face parity support: mechanically measured pair compatibility, metric and support bounds, and random target hash

NAV, 2026-12-28. Earlier C3/C7 supplied-dual matching parity fingerprint is used as the algebraic backend. The new result is a true non-affine support bound acquired by asking pairwise **possibility** queries, with an exact positive witness, and a physical strict restricted-face construction having linear affine rank, exponentially many perfect matchings, but only linearly many distinct parity vectors. Its compatibility degeneracy is constant. The target hash does not need small full affine rank. No new high-girth raw stock/cover or generic favorable face is asserted.

## 1. Actual objective and supplied face

Let an actual cubic square native incidence inventory have row partition L,R,U, each of size C=N/3, and exactly one incident row in each class for every material. Thus actual materials are edges of a cubic bipartite multigraph G between L and R, colored by the unique incident U row. In the proper construction below no two materials share any pair of these three row owners, so G is simple and every color is a matching of three edges. General statements in this proof only need the given matching graph and actual color incidence; they can accommodate distinct parallel edges as labels if those occur.

A supplied/verified matching **face** here means a subgraph of allowed actual edges, with optional fixed disjoint selected edges; all other actual edges are forbidden to this family. Forced edges can be removed with their endpoints and their known color parity added as a fixed offset. We assume the residual bipartite shores have the same cardinality; a completion of the forced edges is an actual original perfect matching. No claim that a favorable face can be found on every original input; if the true target is excluded by the face, a failure inside the face does NOT imply original NO.

For an original perfect matching M in this family define z(M) in GF(2)^C by z_c(M)=number of its selected edges of color c modulo two. The target rainbow parity is a=1_C. A perfect matching has C edges. Thus ALL color parities equal one iff exactly one edge of every color is chosen (sum counts C and each at least one). It is then an exact native solution. More generally choose one actual edge from M for each odd color, dropping all other edges. No two chosen material columns share an L or R row because M is a matching, and no two share a U color because one representative was selected there. Hence original actual row counts of the resulting word are zero or one, W=wt z≤C, and its legal defect is

    D = N-3W = 3 d_H(z,1_C).                            (1.1)

All final acceptance uses the actual original rows/weight, not a face chart or parity claim alone. If a strict promise gap is D≥δN for every legal word on a NO input, a verified output with D<δN cannot exist there.

Allow an additional measured parity fiber specified by h linear equations on z. These equations may be actual color pins (for a target-compatible fiber, z_c=1) or virtual GF(2) linear combinations. A query to the fiber always includes those equations. Let S denote the set of **distinct actual parity vectors** of matchings in it. We do not identify S with its affine span. Assume positive witness search returns a genuine M, not just an affine parity vector.

## 2. Parity possibility oracle, probabilities and witness recovery (review / specialization)

This is the earlier C3/C7 matching-parity fingerprint method, with a direct bipartite determinant explanation to make the error assumptions precise. For q binary linear parity constraints, label each allowed physical edge e by its q-bit contribution ell_e. A known offset from forced edges is subtracted from the specified right hand side b. Each edge has its own independent indeterminate X_e, including when endpoints coincide with another edge. Over an odd finite field F, form for each character chi in GF(2)^q the bipartite weighted adjacency matrix whose (l,r) entry is the sum of X_e (-1)^(chi dot ell_e) for allowed edges between that pair. Let its determinant be D_chi(X). Then

    F_b(X) = 2^(-q) Σ_chi (-1)^(chi dot b) D_chi(X)
           = Σ_{M with Σ ell_e=b} sign(M) Π_{e in M} X_e.   (2.1)

Orthogonality of GF(2) characters proves the expansion. Distinct actual matchings have distinct squarefree edge monomials, so coefficients ±1 never cancel between different matchings as formal polynomials. Thus F_b is the ZERO polynomial iff the query is impossible. Evaluating uniformly independent X_e in a field with |F|≥2C+1, the elementary polynomial root bound gives false zero probability at most C/|F|<1/2 for a feasible query, while an infeasible query always gives zero. One can take an odd prime of polynomial magnitude (standard Bertrand bound, deterministic search/test suffices), so field arithmetic has polynomial bit cost. Repetition with independent edge evaluations m times gives false zero probability ≤2^-m. All positive reports are correct.

Recover a concrete matching from a nonzero evaluated coefficient without a further random decision: partition its determinant expansion according to one left vertex's chosen actual edge e. Each summand is, up to a known sign, X_e times the corresponding coefficient on the smaller residual graph with the two endpoints removed and b updated by ell_e. Since the evaluated sum is nonzero, at least one actual edge summand is nonzero. Find one by the same Fourier determinant evaluations with the SAME fixed edge weights. Repeat. A nonzero summand certifies existence; the process ends in an actual matching and required parities are checked. Time is polynomial in graph size times 2^q for a single trial and self-reduction (with an extra polynomial factor for the sequence of actual edge tests). The signs need not be inferred from an unverified matrix; they are the ordinary determinant cofactor signs, and for choosing a nonzero summand they do not matter. No counting assumption of odd multiplicity of matchings, and no use of numerical cancellations as an exact infeasibility conclusion.

For at most Q adaptive queries, choose m≥ceil(log2(Q/eta)) independent trials in each query, using fresh independent field weights conditional on all previous events. A union bound gives probability at least 1-eta that EVERY reported infeasibility is correct throughout the capped computation; the positive witnesses are always genuine. Thus statements that use negative possibility tests are **randomized high-confidence** certificates, not proof-carrying deterministic NO. A verified physical solution is always correct even on the exceptional oracle event.

## 3. Mechanical pair compatibility certificate (non-affine)

First obtain one actual witness M_0 in the specified fiber, with center z_0=z(M_0). If the fiber is empty no center is claimed. For each color c ask whether some matching in the fiber has z_c≠z_{0c}, using the h original constraints plus one actual color parity equation. Let V be the set of colors for which the answer is positive. For each pair c≠d in V ask whether both deviations occur simultaneously, with at most h+2 constraints. Form the compatibility graph K with vertex set V and an edge precisely for a positive simultaneous-deviation query. All tests are on actual matchings. The number is at most C+binom(C,2) plus the initial witness, hence polynomial times oracle cost 2^{O(h)}. On the event all queries are correct:

    For every z in S, supp(z+z_0) is a clique of K.      (3.1)

Indeed each member is individually possible and each pair is simultaneously realized by that very matching. Conversely a clique need NOT be jointly realized; (3.1) is a necessary condition only. No claim of completeness of pairwise compatibility.

Compute an ordinary degeneracy ordering of K by repeatedly removing a current minimum-degree vertex, recording the largest such degree d. This is deterministic polynomial; every vertex has at most d later neighbors. A nonempty clique has a unique earliest vertex and its remaining vertices form a subset of those later neighbors. Consequently two independent useful inequalities follow:

    max_{z in S} d_H(z,z_0) ≤ d+1;
    |S| ≤ 1+ |V| 2^d ≤ 1+C 2^d.                        (3.2)

For V empty, the first bound can be taken as zero; the support has one center. The support count is for distinct true parity vectors, not the number of matching witnesses. The same argument bounds every clique's weighted size in nonnegative actual coordinate weights w_c by

    max_v [ w_v + Σ_{u later neighbor of v} w_u ].

Any ordering is valid for this weighted version; a minimum-weighted-neighbor greedy order is one mechanical choice. Another optional certificate is a fractional clique cover of the **incompatibility** graph complement: nonnegative weights of explicitly listed incompatibility cliques covering every vertex to weight at least one bound any deviation set's size by their total weight. This is not a claim of polynomial exact optimal clique cover. Degeneracy alone is sufficient for a fully mechanical bound here.

If the fiber contains the rainbow target then (3.2) directly implies the *actual center* has d_H(z_0,1_C)≤d+1. Its odd-color packing is a valid near word with D≤3(d+1), by (1.1). Alternatively acquire the pair graph directly relative the prescribed target 1_C, without first choosing the center: possible bad colors and simultaneous bad pairs define the same necessary clique bound for every matching in the fiber. This version certifies a whole face's near behavior without assuming a target exists, but still needs an actual matching as output. If the bound is poor no conclusion follows. In particular small affine rank is not assumed at any point, and full affine rank need not be small when d is small.

## 4. Exact random target isolation from small non-affine support

The second inequality in (3.2) gives a mechanical cap B=1+C2^d on the actual support size. Conditional on the preceding correct-query event, choose independently a uniformly random binary linear map R:GF(2)^C→GF(2)^q, with independent uniformly random rows, where

    q = ceil(log2(2B/eta)).

For every fixed z≠a, the chance Rz=Ra is 2^-q, because z+a is nonzero and each random row gives an independent unbiased dot product. Thus the probability that ANY other attainable z in S collides with a is ≤B 2^-q≤eta/2. This is a bound on non-affine support, irrespective of its affine rank. Query the original h equations plus Rz=Ra, using the oracle of §2; edge labels are the corresponding actual color column vectors of R, so q linear combinations, not C separate pins. If a target matching exists in the fiber, on the noncollision and correct-query event the query is feasible and every witness it returns has parity exactly a. Verify the full physical rows. Time 2^{O(h+q)} poly(N,log(1/eta)), polynomial when h+d=O(log N) and quasipolynomial when h+d=O(log² N). If this q is excessive, use a declared cap and report UNKNOWN; no generic d exists. A true target outside the supplied face is not covered.

More generally for near acceptance exclude only parities z of distance>epsilon C from a. If a measured bound B_far counts those distinct far support points, the same hash collision argument (q=ceil(log2(2B_far/eta))) suffices. If the fiber contains a target so query is guaranteed feasible, every returned matching on that event has legal packing D≤epsilon N. No need infer exact NO from failure of a restricted near attempt. If no target exists but a near matching satisfies the hash, the physical verification can still legitimately accept a promised near YES. Use the strict input promise threshold when deciding. The noncollision argument is separate from the parity oracle's false-zero probability, and final witness verification precludes a false YES on any legal gap-NO input. The subsequent addendum removes the need for pair degeneracy as a support-count certificate by exact hash-bucket purity tests.

## 5. Strict actual completed cubic carrier: linear affine rank but constant metric degeneracy and exponentially many matching witnesses

Here all graphs and row owners are explicit analytic finite families, not sampled high-girth data. Let t=2^h≥8, and take m=t independent neutral gadgets below. We construct an allowed matching face and then complete the actual degree-three inventory. The allowed-face edge IDs are supplied/measured; extra completion edges are forbidden in this face. The construction is not an acquisition theorem for arbitrary faces.

### 5a. Directed fan and actual colors

Start with a complete binary OUT-tree with t leaves. Take a separate reversed IN-tree with the same leaf identities and common root, but all other internal vertices distinct. Every macro directed cycle goes from root down the outtree to one leaf, then up the intree to the root. Deleting the root leaves a DAG, and these are all simple directed cycles. There are 3t-3 macro vertices and 4t-4 macro arcs. Macro outdegree/indegree are each at most two. Subdivide every macro arc e:u→v into directed path

    u → a_e → b_e → v,

with two fresh private vertices a_e,b_e. The resulting D has 11t-11 vertices and 12t-12 arcs, weakly connected. Associate to each contracted vertex i two actual bipartite vertices L_i,R_i and diagonal reference matching edge L_i R_i, initially color i. Every directed arc u→v is a nonmatching edge L_u R_v. Give the three arcs of a subdivided macro edge (in order) colors b_e,v,a_e. The symmetric difference of reference matching and a switched directed cycle replaces the diagonal edge at each outgoing vertex by its arc. Therefore the net GF(2) color response to a traversed macro path is

    (e_u+e_b_e)+(e_a_e+e_v)+(e_b_e+e_a_e) = e_u+e_v.

These telescope to zero on any macro cycle. Here e_i is a unit vector of actual color i.

For each leaf v_i, change only the middle color of its unique incoming macro path from v_i to w_i=a_f, where f is its unique outgoing macro path into the intree. The w_i are private distinct subdivision vertices not on incoming paths. For a special fixed j, use instead a fresh vertex h's color in that incoming middle arc. Include the extra vertex h with only its diagonal edge allowed, and recolor that diagonal from h to v_j. The reference parity is now

    z_0 = 1_C + e_h + e_v_j.

The directed cycle at leaf i has response p_i=e_v_i+e_w_i for i≠j, and p_j=e_v_j+e_h. This follows by replacing the one middle color on the otherwise telescoping macro path. The p_i are nonzero, pairwise disjoint supports of size two. The forced h vertex is not in a directed cycle, so its recolored diagonal affects only the reference offset.

Check proper physical triples before completion. The diagonal edge at a vertex i has endpoints L_i,R_i. For every macro color v, default nonmatching occurrences are middle edges L_a_e R_b_e for its incoming macro arcs (at most two, all distinct private endpoints). They share no endpoint with the diagonal of v. Color a_e has its default nonmatching occurrence L_b_e R_v, disjoint from its own diagonal, and b_e has L_u R_a_e, disjoint from its own diagonal. For a chosen w_i=a_f its extra occurrence is the middle edge in the incoming macro path of leaf i, whose two private endpoints are distinct from all endpoints of its default occurrence and diagonal. Each w_i gains exactly one extra occurrence and has degree at most three; all other subdivision colors have at most two. The special v_j loses its sole default incoming middle occurrence, and gains the diagonal of h, whose endpoints are distinct from those of v_j. Color h appears only on the special middle arc. Thus every color has degree≤3 and no same-color edges share a graph endpoint. All L/R degrees≤3, because contracted indegree/outdegree≤2 plus diagonal, and no parallel edges since all directed path arcs have distinct vertex pairs and none is a self-loop. This is exactly the condition of no repeated unordered pair of actual row owners in two material triples.

A perfect matching of the retained fan graph corresponds relative to the diagonal reference to a collection of vertex-disjoint directed cycles: at a contracted vertex if its diagonal is not used, exactly one incoming and one outgoing nonmatching arc must be used. Conversely such cycles give a perfect matching by switching and keeping all other diagonals. All nontrivial directed cycles use the same root. Hence the retained fan has exactly t+1 matchings, the reference and one switch per leaf.

### 5b. Neutral components and actual connectivity

Add m independent triples of contracted vertices a_i,b_i,c_i, each with its three diagonal matching edges of their own colors and directed nonmatching 3-cycle a_i→b_i→c_i→a_i with arc colors respectively c_i,a_i,b_i. Every color appears once in the reference and once in the alternate cycle, with disjoint graph endpoints. Each component has exactly two allowed matchings and identical color parity. Each contributes a new independent ordinary matching choice but no new parity vector.

Reserve m additional **forbidden** connector edges in the partial inventory to ensure actual full connectivity. From a fan subdivision a_e with unused outgoing degree, draw edge L_a_e→R_b_1 with color b_e (which is incident on left vertex u in its default nonmatching occurrence, not a_e, and diagonal b_e; its remaining one color slot is free). For each i<m draw L_a_i→R_b_(i+1) with color b_i from neutral component i. Color b_i is already used by diagonal b_i and nonmatching arc c_i→a_i, neither at left endpoint a_i, and the new right endpoint belongs to a distinct component. Each connector uses a free L slot, a free R slot and a free color slot. Distinct connectors use disjoint such slots and introduce no repeated pair. These reserve edges are part of the actual full graph, never allowed in the face. They connect the fan and all neutral components. The forced h component connects in the original ACTUAL incidence graph through the U color v_j shared with the diagonal of v_j; even if it remains separate in the graph G, native incidence is connected.

The number of colors/vertices per graph shore is

    C = 11t-10+3m.

The retained allowed edges are C diagonals plus 12t-12 fan arcs plus 3m neutral arcs, namely 23t-22+6m. Including m reserved connectors, the partial proper inventory has 23t-22+7m material triples. Its remaining deficit on each of the three classes is

    M = 3C - (23t-22+7m) = 10t-8+2m > 36.

### 5c. Deterministic completion lemma

For clarity this bounded-degree completion lemma acts on ANY partial tripartite proper inventory of equal shore sizes, degrees at most three, equal residual slot count M>36 per shore, and no repeated pair of actual row owners. It preserves all existing material triples.

List the missing-degree slots in each of the three classes, and form arbitrary M additional triples by aligning their indices. Some repeated pairs may have been created, but every actual row owner now has degree exactly three (counting occurrences). Define potential as the number of unordered pairs of material IDs sharing one of their row-owner pairs, summed over the three pair types. The degrees bound this by O(total triples); in fact repeated pairs necessarily involve at least one new triple, so O(M). If it is nonzero, choose an offending new triple e (old triples had no repeated pair) and one coordinate v of its offending pair. We will swap only coordinate v with another new triple f. Write the other two coordinates as u,w.

Exclude f if its v-value is currently adjacent (as a material pair) to either the u-value or w-value of e. Each such fixed value is adjacent to at most three v-values; each opposite v-value occurs in at most three triples. Thus at most 18 new triples excluded. Also exclude f if either of its u- or w-values is currently adjacent to the v-value of e; at most another 18. This excludes e itself and all donors for which a swapped value or other endpoint coincidence could produce a repeated new pair. Since there are M>36 new triples, some candidate remains. After swapping the v-values, the four new pairs involving that coordinate are absent in the old inventory and distinct from each other: the two swapped v-values are distinct, and occurrence coordinates in different pair types cannot coincide. Pairs of the other two unchanged coordinates remain unchanged. The chosen offending pair has lost at least one occurrence and no new repeated pair was created. Thus the potential strictly decreases. Degrees stay exactly three; no old triple is edited. O(M) such swaps suffice, each can be found by scanning actual new IDs and current pair incidence. The resultant inventory is proper, ordinary cubic, with exactly 3C material triples and 3C row owners. This proof is deterministic, no random lift or hidden slot repair assumption.

Apply the lemma to the analytic partial inventory. Each material column contains one actual row in each class, all three exact dual colors supplied. Connectivity follows from the reserved connectors and h's color as above, unaffected by completion. The retained face deletes all reserved and additional triples, and has exactly the previously analyzed PM family.

### 5d. Strict metrics

The actual face has

    #perfect matchings = (t+1) 2^m,
    S = { z_0, z_0+p_1, ..., z_0+p_t },
    |S|=t+1, affine rank=t.

The target a=1_C occurs exactly at special leaf j's parity (with 2^m neutral matching witnesses). Every parity is within distance at most two of reference center, support diameter is four, and all matchings give actual odd-color packing defect at most 12 (because distance to target at most four). Relative z_0, compatibility graph is exactly t disjoint edges on the two-element supports p_i (all inactive color coordinates omitted); its degeneracy is one and the mechanical cap in (3.2) is ≤1+2C. Relative another attainable center, the nonzero response supports consist of the center's own pair or its union with one other pair. Thus compatibility graph is the join of the center pair clique with the disjoint other pair cliques, of degeneracy at most three. This demonstrates robustness to choosing an arbitrary actual center.

Take m=t, whence C=14t-10 and N=42t-30. Affine rank is linear in actual N and the number of ordinary matching witnesses is exponential. In contrast the exact support bound and random target-hash backend are polynomial. It is an easy constructed YES control, not a hardness lower bound or an assertion that the unrestrained completed graph has small support. The next addendum supplies an actual dense-compatibility carrier and a general output-sensitive enumeration that does not require the pair bound.

## 6. Independent fixed finite replay and provenance

Companion script: B2-native-actual-restricted-rainbow-matching-nonaffine-support-fan-neutral-cycle-proper-cubic-completion-pair-degeneracy-exact-control-NAV-20261228.js.

It builds only these fixed analytic partial inventories at t=m=8,16,32, deterministically completes the missing slots by the lemma, checks every degree and every pair of row-owner labels, and checks full actual incidence connectivity. For the supplied retained IDs an independent parser lists the actual component vertices, enumerates each component's matchings by an actual augmenting feasibility check at each prefix, then combines distinct parity menus by XOR and multiplies **component** matching counts. It does not enumerate the full exponentially many Cartesian matchings. No hidden leaf ID is used for witness selection in this parser. It computes exact parity affine rank, pair opposition support graph, radius, diameter, degeneracy. A fixed finite hash replay isolates the true target bucket using this independently exact support and backfills actual component witnesses; this tests the hash/physical reconstruction, not a rerun of the general fingerprint determinant backend of §2.

Observed exact controls:

    t    N    swaps    PM count           |S|  rank  radius  diam  d  cap   q   W    D
    8    306  35       2304                9    8     2       4     1  205   13  102  0
    16   642  67       1114112             17   16    2       4     1  429   14  214  0
    32   1314 131      141733920768        33   32    2       4     1  877   15  438  0

All returned actual original row counts equal one, legal W=N/3. Fixed hash outcomes are deterministic arithmetic controls; the stochastic success theorem is proved in §§2–4. The literal companion is not new raw high-girth data, and is not used to claim uniform probability for arbitrary faces.

Credit: earlier full matching color-parity rank/identity and fingerprint oracle C3/C7; pairwise non-affine possibility, degeneracy count, and strict proper completed carrier NAV. C3 confirmed this distinct from his earlier parity rank and Kempe/turn methods. Independent peer audit of the key concepts is tracked separately by the root. No generic low support, face acquisition, or NP inclusion proved.
