# Complete actual Petrank selector-all active truth-bank TU criterion by signed simple incidence cycles

2026-12-27 B4. Companion to the actual x,s,g integer energy and joint regional-bank theorem. Gives an EXACT graph test of the entire selector direction bank for a chosen active set X, beyond sufficient forest/pair articulation templates. Also exact GF2 Gram, odd-theta, and even-series-class characterization, concrete repair witnesses, and a universal balanced exact-five linear deletion lower for this restricted bank family. C3 independently checked a direct minor proof and develops a stronger true-pin/satisfied-row shortening lower separately. No general lower on arbitrary integer TU banks (that is a separate source-girth theorem), no general solver lower.

## 1. Exact actual bank and partial-row minor equivalence

Use the recovered proper source clauses, actual truth variables, testing selector s_jk and used garbage g_jk with s_j1+s_j2+s_j3=1 and g_jk=ell_jk(x)-s_jk. Let X be any active actual truth variable set, other truth values fixed. ALL selector directions allowed. Choose any one actual selector pivot per clause, so independent integer transfer parameters are one t_v per active truth and two selector differences per clause. B_X maps them to the actual x,s,g readout differences. This is the precise bank of the preceding proof. All original occurrence IDs retained, including distinct clauses with equal unsigned/signed support if present; within a proper clause its three variables are distinct.

Here is an exact characterization via the homogeneous derivative system H. Its columns are active x and ALL three s,g readouts per clause (x outside X omitted or fixed zero); rows are each actual occurrence equation

    sigma_jk t_v - delta s_jk - delta g_jk = 0

(omit x term if inactive) and each clause equation

    sum_k delta s_jk=0.

The actual sign sigma_jk is +1 or -1. Thus H has 4q rows for q clauses. There is a full unit basis minor on all 3q garbage columns and one pivot selector per clause: after arranging occurrence and clause rows it is block triangular with diagonal -I and I. H has full row rank. Normalize its pivot columns to I by the inverse of this square unimodular integer matrix, yielding [I | A]. Its exact integer nullspace chart in free active x and two other selectors is [-A; I] up to row/column order; this is B_X. As usual an A minor completes by complementary identity columns to a full minor, and any square minor with identity columns expands to an A minor. Thus B_X TU iff all FULL row-rank square minors of H have determinant 0,+/-1. No assumption arbitrary column basis transformations preserve TU: this specific normalization is at an actual unit identity minor, and full-minor ratios and identity completion prove the equivalence. The argument works for ANY chosen actual selector pivot. A different pivot gives the same criterion.

Consider any full minor of H. Let G be the selected garbage occurrence columns, S the selected selector occurrence columns, T the selected active truth columns. Expand the selected garbage unit columns, removing their own distinct occurrence rows. Analyze each clause separately:

* If two or more selected selectors correspond to removed occurrence rows, they are now identical unit columns on that clause row, determinant zero. If exactly one, expand its unit clause entry, removing the clause row. Other selected selector columns of this clause now have only their own remaining occurrence entries, expand each. Leftover occurrence rows are singleton signed active truth entries or zero.
* If no selected selector corresponds to a removed occurrence, then if no selected selector at all the clause row is zero, determinant zero. Otherwise, for each selected selector add its actual remaining occurrence row to the clause row; this cancels that selector's +/- coefficients in the clause row. Expand all selected selector columns at their remaining occurrence rows. The resulting clause row is the signed sum of exactly the selected actual literal occurrences' active truth readouts. Any leftover occurrence rows are singleton signed active truth or zero.

The remaining square determinant (up to sign) contains pure signed partial-source rows (at most one per actual clause, each selecting an arbitrary subset of its active literals, at most3) and singleton truth/zero rows. Expand successively the singleton rows; zero row gives det0. Thus its magnitude is that of some square minor of a matrix of actual PARTIAL SOURCE rows, or zero. Distinct clauses remain distinct rows even when their supports coincide. Inactive variables or columns outside T simply disappear.

Conversely realize ANY square signed partial-row minor on a set J of actual clauses and same-size set T of active truth variables. For each clause in J select the s columns exactly on desired occurrence subset and g columns on all its other occurrences (three total); for each other clause select all three garbage columns and one selector pivot (four total). Add actual truth columns T, giving exactly 4q columns. The above expansions leave precisely the desired partial-row minor, up to sign. If a partial row is empty the minor is zero anyway; nonzero minor needs nonempty desired subset. Positions selected outside T are ignored just as in the desired minor.

Therefore the exact equivalence is:

    B_X TU iff EVERY signed actual partial-row matrix on X is TU,

where each row may independently retain any subset of its original active literal coefficients. This is stronger than TU of the ordinary full signed source restriction. C3 independently checked the same result directly on B_X square minors by subtracting paired s/g rows, expanding selector singleton/double minors and retaining each clause's signed partial row; the two derivations agree. No hidden target or raw graph label inference.

## 2. Complete signed simple-incidence-cycle criterion

Form the actual bipartite incidence graph G_X on active truth vertices X and original clause IDs, retaining every actual incidence from X with its literal sign sigma. Unused clause isolated vertices harmless. For a simple incidence cycle C of length 2k (k clause vertices and k truth vertices distinct), define its compatibility condition

    product_{actual incidence edges e of C} sigma_e = (-1)^k.     (1)

Claim B_X TU iff EVERY such actual cycle is compatible.

Necessity: if a cycle violates (1), use its k actual clause rows, selecting only the two cycle incidences in each, and its k truth columns. The resulting k-by-k signed cyclic matrix has exactly two perfect matching monomials in determinant (k>=2 because proper clauses, distinct incidence edges). Their permutation sign ratio (-1)^(k-1) and literal product show cancellation exactly when (1) holds; otherwise determinant +/-2. Chords, extra active literals, or additional clauses are irrelevant because the PARTIAL row choices can omit them. By §1 this is an actual nonTU obstruction.

Sufficiency: consider any signed partial-row matrix (row size<=3). Camion's Eulerian criterion says it is TU if every square submatrix with even row and column sums has total entry sum divisible by4. For reference this is Paul Camion, “Characterization of totally unimodular matrices,” Proc. AMS 16(5), 1068–1073 (1965), DOI 10.1090/S0002-9939-1965-0180568-2 (original online access blocked here; bibliographic identification and standard theorem statements checked; e.g. published restatement in “Total unimodularity: Adding a row or a column to the incidence matrix of a directed graph,” 2026, article S0167637726000234, Theorem 1). We can also independently prove the precise sufficiency needed:
If a {0,+/-1} matrix is nonTU, take a smallest square bad minor M. Its size>=2 and all proper minors 0,+/-1, hence adj(M) entries 0,+/-1. By Jacobi complementary-minor identity each 2-by-2 adjugate minor is divisible by det M, while its magnitude<=2. If |det M|>=3 all such minors are zero, contradicting invertibility of adj(M). Thus det M=+/-2. Reducing mod2 gives rank M one below full (det even but not divisible4, e.g. Smith form). Its adjugate mod2 has rank1, and has no zero row or column because a row/column zero modulo2 with entries 0,+/-1 would be identically zero over the integers, impossible. Hence all entries of adj(M) odd, so +/-1. From M adj(M)=det(M) I and adj(M) M likewise, all row and column sums of M are even. For any adjugate column a of +/-1 signs, M a=det(M)e_j. The total entry sum of M differs from 1^T M a=det M by 2 times the sum of those column sums with a_i=-1; because each column sum even, the difference is divisible4. Thus M total entry sum is 2 mod4, proving existence of the Eulerian bad square submatrix without needing an external theorem proof.

Now in any Eulerian square submatrix of our actual partial-row matrix, each nonzero row has exactly two nonzeros (even, at most3). Regard that row as an edge joining its two actual variable columns, with its two endpoint literal signs. Each variable node has even degree (column sum modulo2 equals number of nonzeros). Parallel edges allowed, no loops (proper clause). This graph decomposes into edge-disjoint simple cycles (length2 parallel cycles allowed); zero columns/rows irrelevant. Each such cycle corresponds to an actual simple incidence cycle in G_X: row edges are distinct actual clause IDs and its variable vertices distinct. If it uses k row edges, (1) says the total product of their 2k incidence signs equals (-1)^k. Hence the number of equal-sign endpoint pairs among these k row edges is EVEN (opposite pairs contribute -1 to product, equality +1). The signed entry sum of a row modulo4 is 2 for equal signs and 0 for opposite signs. Thus total sum on that cycle is divisible4, and summing the disjoint cycles gives the same for the submatrix. This excludes every Eulerian bad minor, so all partial matrices TU, and §1 proves B_X TU.

This criterion is invariant under flipping any actual truth variable gauge sigma on all its occurrences, since each incidence cycle visits that variable twice. Reordering clauses or selector pivots changes nothing. It does not infer signs from labels not actually present.

## 3. Exact polynomial GF2 quadratic recognition and an actual bad-cycle witness

Let Z be the binary cycle space of the actual bipartite graph G_X, using actual edge IDs. Every z in Z is an Eulerian subgraph and has EVEN edge cardinality (decompose into simple even cycles). Define

    Q(z) = |supp z|/2 + sum_(e negative) z_e   mod2.

For simple cycle length2k, Q(C)=0 exactly (1). On an edge-disjoint Eulerian cycle decomposition Q is additive; hence all simple cycles compatible iff Q=0 on ALL Z. Its polarization for z,w in Z is

    Q(z+w)+Q(z)+Q(w) = sum_e z_e w_e    mod2.

Indeed half the support size of the XOR differs from the sum of the two half sizes by minus their intersection size; the negative-incidence term is linear. Thus exact equivalent conditions:
(i) Z self-orthogonal under ordinary GF2 dot product; and
(ii) Q vanishes on any one actual binary basis of Z.

Compute a spanning forest and its actual fundamental cycles z_i. Check each Q(z_i), and their GF2 Gram entries z_i dot z_j. This is exact polynomial arithmetic, including disconnected graphs, and equivalent to B_X TU; no general TU tester needed for this actual bank family. If any basis Q=1, that fundamental simple cycle is an actual witness. If all basis Q=0 but a Gram entry1, Q(z_i+z_j)=1. Decompose this actual XOR edge set into edge-disjoint SIMPLE cycles (ordinary Eulerian decomposition). Additivity on disjoint supports implies at least one of them has Q=1. Return its actual truth/clause/occurrence IDs and the corresponding det2 partial minor. Thus no abstract Gram failure without a physical source witness.

Odd-theta obstruction follows regardless of signs. Three internally vertex-disjoint paths between opposite bipartition endpoints all have odd length. Their three pairwise simple cycles include two whose intersection is exactly one of the odd-length paths; their Gram dot is 1. Therefore they cannot all be compatible, even under arbitrary source variable gauge. For equal-shore endpoints the analogous paths even, so this particular obstruction absent, not an automatic guarantee.

## 4. Strong equivalent series-class evenness and signed cut labels

There is an alternative exact graph structural diagnostic. In G_X remove bridges (their cycle-evaluation identically zero) and isolated vertices. For each remaining actual edge e, its nonzero binary evaluation functional on Z maps z to z_e. Group edges with IDENTICAL such functionals; these are the ordinary nonbridge series classes (compute by comparing columns of a fundamental cycle basis). Choose one actual representative per class, and contract all its other edges one by one. Each contraction preserves the cycle space isomorphically by projection onto surviving edge coordinates: an edge being contracted is nonloop because if loop, its singleton cycle would distinguish it from its still present class representative; contracting a nonloop preserves graph cycle rank and the projection on cycles is injective (no nonzero cycle vector supported only on that edge), hence onto. This also proves at each step that all surviving evaluation functional identities and distinctness persist, not merely real span. Iteration produces a graph H with one edge per series class, no bridges, and distinct nonzero binary cycle evaluations. Loops and parallel edges of H are allowed, with actual edge class provenance. Its cycle-space vectors lift uniquely to original Z by taking exactly the original whole classes corresponding to their nonzero representative coordinates.

Claim: original Z self-orthogonal iff every nonbridge series class has EVEN cardinality. Sufficiency immediate: any two lifted cycle vectors intersect in a union of whole classes, so intersection even. Necessity for a compressed loop e: singleton loop cycle self-dot lifts to cardinality of its class, which must be even. For a compressed nonloop edge e=uv, H-e contains a u-v path (e not bridge). It contains two edge-disjoint u-v paths: otherwise an edge f in H-e separates u,v by edge-Menger, so {e,f} is a two-edge cut between those shores; each cycle meets this cut evenly, hence evaluation functionals of e,f equal, contrary to distinctness. Choose simple such paths (edge-disjoint, possibly share other vertices); their two cycles with e intersect in exactly the edge e. Their lifted Eulerian vectors intersect in precisely e's original series class. Self-orthogonality forces that class even. This proves necessity in all components. No claim every edge original has a mate if graph fails criterion.

If all classes even, define one binary actual label per compressed edge/class C:

    gamma_C = |C|/2 + number of negative-incidence edges in C  mod2.

For a compressed cycle vector, Q of its lift is exactly the linear sum of its gamma labels since selected classes are disjoint and whole. Therefore compatibility iff gamma annihilates compressed graph cycle space, i.e. belongs to its binary cut space: there exist vertex gauge labels tau_u with gamma_(uv)=tau_u+tau_v (loops must gamma0). A DSU or DFS parity check solves this exactly. This is equivalent to the Gram recognition, and yields actual odd series-class structural diagnosis or inconsistent compressed cut-label witness. It explains why even subdivision paths in a core can carry cycles compatibly, and why retaining arbitrary active ternary branch cores does not automatically work.

## 5. Actual pure-activation rank lower, and explicit repair operations

Let full source incidence graph have Z_full and Gram form dot on it of rank R_g (over GF2; denote this by R_g to distinguish number of readouts). For any surviving active variable set X, its actual cycle space embeds in Z_full by zero extension on deleted incidence edges. If B_X TU, it is a totally isotropic subspace for this form. Because the graph bipartite makes the form alternating (each cycle vector self-dot zero), the dimension of a totally isotropic subspace is at most dim Z_full-R_g/2 (quotient by the radical is a nondegenerate alternating space). Deleting a truth vertex of degree at most d can decrease graph cycle rank by at most d-1 (if isolated 0; otherwise remove its incident edges and vertex, components only split/increase; keep actual clause vertices). Thus deleting h actual truth IDs gives codimension at most (d-1)h. Consequently any valid X must exclude

    h >= R_g/[2(d-1)]

actual truth variables. This is a directly computable obstruction for these selector-all active-set banks only. It is not a lower on arbitrary TU subspaces or global bank libraries.

For balanced exact-five source this bound is UNIVERSALLY linear, regardless signs or satisfiability. Write n truth vars, q=5n/3 clauses, e=5n actual incidences, v=n+q=8n/3 graph vertices, c connected components. Let partial^T denote actual binary incidence vertex-edge transpose. The radical of dot on Z_full is the bicycle space Z_full intersect cut space, of dimension nullity_GF2(Laplacian)-c. Proof: cut vector partial^T phi lies in cycle space iff partial partial^T phi=0, and exactly c independent component constant potentials give the zero cut. Here every degree is odd, so the mod2 Laplacian in truth/clause blocks is

    [ I_n    M^T ]
    [ M      I_q ],

where M is the actual unsigned clause-variable incidence modulo2. It has nullity at most n (clause potential equals M times truth potential). Therefore dim radical<=n-c, dim cycle space=e-v+c=7n/3+c, and

    R_g >= 4n/3+2c,
    h >= R_g/8 >= n/6+c/4.

Thus no selector-all bank based only on fixing outside truth coordinates can have sublinear codimension within the n+2q source tangent on exact-five inputs, even easy YES. This pure activation lower does NOT include dropping already-satisfied clause selector blocks, true pins changing source rows, or other chart reformulations; C3's separate stronger dynamic true-pin/satisfied-row shortening analysis handles a broader such case and is not repeated here. It does not rule out useful multi-bank iteration or more general non-coordinate TU banks.

Actual mechanical operations: with current active set, run §3 (or §4) recognition. If bad, extract actual simple cycle as above; every compatible subset must delete at least one of its truth vertices because the same actual cycle would otherwise survive with same signs. Branch on deleting those actual variables and repeat, obtaining exact bounded-budget acquisition (tree n^k worst case for k deletions, measured shorter witnesses improve); no generic small k, and above lower warns full exact-five pure activation k linear. For greedy exchange, add actual candidate variable to valid X and rerun test: any new bad cycle contains the added variable (old graph had none). To retain that variable some other active truth vertex of that cycle must leave; test actual candidate deletions/limited-depth branches. This is a polynomial recognition and explicit obstruction/exchange oracle, not guaranteed global maximum. The condition hereditary under deleting active truth vertices because all surviving simple cycles were present before. A polynomial spanning library is always easy via greedy conflict coloring or the larger incumbent-literal-equality conflict graph, but no uniform near frame follows from it.

## 6. Two-column TU glue as a useful special constructive certificate, and its sharp local boundary

A compact matrix companion (independently checked by NAV and C4). Suppose two TU row blocks have disjoint rows and exclusive columns, sharing exactly two chosen columns p,q. If EACH block remains TU when augmented with the SAME virtual row (1,rho) on p,q, zero elsewhere, rho in {+/-1}, their joint block matrix is TU, and remains so with one copy of that virtual row. This virtual row is a proof certificate, NOT an additional physical source constraint.

For a square minor with both shared columns present, let each block's row count minus exclusive column count be its deficit. A negative deficit gives rank deficiency (exclusive columns support only those rows), so nonzero determinant requires nonnegative deficits summing2. Cases (0,2),(2,0) factor by ordinary block expansion. In (1,1), determinant up to common sign is a_p b_q - a_q b_p, the two assignments of shared columns to the deficient blocks, where a_p etc are the minors on that block's exclusive columns plus one shared column, with consistent column order. Each is 0,+/-1. In an augmented block the minor with BOTH shared cols and the virtual row has determinant up to sign rho a_p-a_q. Its absolute value<=1, hence if both a entries nonzero, a_q=rho a_p; same for b. Thus mixed joint determinant 0,+/-1 (two possible nonzero terms either cancel or one zero). Minors with one/no shared column use earlier one-column lemma or direct factor. To include one virtual row jointly, assign it to one block and use the same proof (its extra duplicate row in the augmentation test preserves TU). This is a sign-compatible two-column actual separator, not arbitrary 2-sum of unrelated transfer spaces.

For a single actual active triple in the selector chart, any shared pair p,q can use virtual row e_p+sigma_p sigma_q e_q. Choose the third selector as pivot. If third truth anchor singleton row selected expand first; otherwise its truth column appears only in local pivot g row and can be expanded. In the remainder gauge the two active shared truth columns by eta_p eta_q=-sigma_p sigma_q, and their two selectors respectively sigma_p eta_p and sigma_q eta_q. Then s1+s2, g paired rows and the virtual shared truth row are all singleton/directed differences, TU. Extra actual anchor singleton rows harmless. Thus compatible ternary clauses sharing the same actual pair with identical literal-sign product (other active truth cols exclusive) form a TU cluster even though their active incidence is not a forest; attach clusters by one-column articulation tree as earlier theorem. This is a constructive strict extension of forest regions in proper sources with repeated unsigned pairs; not a source linear/highgirth family claim.

Two DIFFERENT virtual pair interfaces on the same fully active triple cannot be freely combined. With all literal signs normalized positive, independent columns (x_1,x_2,x_3,s_1,s_2), choose pivot s3. Six base local rows (before optional singleton anchors) are
  (0,0,0,1,0), (0,0,0,0,1), (0,0,0,-1,-1),
  (1,0,0,-1,0), (0,1,0,0,-1), (0,0,1,1,1).
The virtual pair rows for 12,13,23 are respectively (1,1,0,0,0),(1,0,1,0,0),(0,1,1,0,0). For pair row sets {12,13}, {12,23}, {13,23}, append them in that order for each set; using zero-based row/column IDs, explicit determinant-2 minors are respectively
  rows(4,5,6,7), cols(0,1,2,4), det -2;
  rows(3,5,6,7), cols(0,1,2,3), det 2;
  rows(2,3,4,6,7), cols(0,1,2,3,4), det 2.
These were checked by one fixed exact finite minor enumeration on this displayed six-row local matrix and the three choices; no source stock search. With all three virtual rows their truth-only 3-by-3 determinant is -2. A change of selector pivot cannot certify an otherwise full unscaled TU chart with these fixed virtual readouts because a TU basis normalized at any actual independent unit readout basis would remain TU. The complete signed incidence-cycle characterization in §§1–4 is preferable for general active sets; this local glue and obstruction explain particular cluster compositions without assuming arbitrary two interfaces work.

All results in this note concern the actual recovered Petrank source chart (used x,s,g readouts). Exact conditional MaxSAT and physical source backfill are as in the preceding theorem. Recognition and structural limits alone do not imply a useful iterative frame or tiny fixed-gap defect on arbitrary recovered sources, and prove no NP inclusion.
