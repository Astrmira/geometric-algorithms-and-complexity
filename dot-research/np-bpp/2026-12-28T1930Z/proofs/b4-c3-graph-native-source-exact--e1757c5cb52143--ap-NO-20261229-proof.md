# Native source exact5: all-assignment minority-star pruning, two coarse partition reductions, and a robust local nonnegative-matching obstruction

**Scope.** This note concerns the proper exact5 3SAT source of the already accepted native fixed-gap reduction, not an arbitrary supplied B2 inventory. There are (n) source variables and (m=5n/3) clauses; every variable occurs in exactly five clauses, each clause has three distinct variables, and the signed clauses are retained as supplied. The arguments also work without the connectivity assumption. No new raw inventory was read. The only finite controls below are fixed synthetic source formulas and small abstract matching signatures. The result is an exact coarse partition reduction, not an approximation algorithm for the resulting interacting partition and not a general NP containment.

Source context: the previous verified independent Feige triple-deficit compiler and typed lift preserve the needed fixed gap (see `root-b2-native-independent-feige-triple-deficit-compiler-all-word-entropy-loggirth-promise-reduction-20261227-proof.md`). The source affine-basin obstruction and independent-selector basin obstruction are different prior results: a near target can be exponentially rare under those laws. Here we do not need to sample that rare basin. Parent identified the more appropriate free-energy objective; B4 supplies the structural pruning and two partition comparisons. The alternating-path exchange argument below is elementary matching algebra, not a new general matching theorem. The question left open is an efficient additive-(O(n)) approximation of the actual interacting log partition with a growing penalty.

## 1. Majority orientation and exact unsatisfied-clause formula

For each variable choose its majority literal sign (unique because degree is five), let that truth value be the default, and write (y_v=1) for a flip from the default. Each variable has at most two occurrences where the flip makes the literal true (minority occurrences); at each other occurrence the literal is true when (y_v=0). Let (F=\{v:y_v=1\}). For each clause (C), let (P_C) be its set of minority-occurrence variables and (M_C) its set of majority-occurrence variables. They are disjoint, (|P_C|+|M_C|=3), and the clause's failure indicator is exactly
$$
 b_C(F)={\bf1}[F\cap P_C=\varnothing]\,{\bf1}[M_C\subseteq F].
 \tag{1}
$$
Thus (U(F)=\sum_C b_C(F)) is the original number of violated source clauses, with no approximation. Empty sets have the usual vacuous interpretation, e.g. a purely minority clause is violated exactly when (F\cap P_C) is empty.

Say that a selected variable (v\in F) has a **private active minority witness** if some clause (C) satisfies
$$
 F\cap P_C=\{v\},\qquad M_C\subseteq F.
 \tag{2}
$$
This is a genuine satisfied clause whose truth would be lost by removing precisely this flip. Conversely, the only clauses that can turn from satisfied to violated when removing a flip are exactly those of (2). Removing a flip makes all its majority occurrences true, never spoils one; at a minority occurrence it can spoil a clause only when the other literals are false, which is (2). In particular:

**Pruning lemma.** If a selected variable has no witness (2), removing it cannot increase (U), even if the starting assignment violates many clauses. Repeatedly remove the least-index such variable. Each step strictly reduces (|F|), so it stops after at most (n) removals at a deterministic (r(F)\subseteq F) where every selected variable has a private active witness and (U(r(F))\le U(F)). No promise of satisfiability is needed. This is not a local-search claim that (r(F)) is globally optimal or even immune to adding a flip; it only eliminates removable flips.

Every inclusion-minimal satisfying flip set, when one exists, is therefore witness-valid. More importantly, **every** binary assignment, regardless of its source energy, has a witness-valid image of no larger energy. This latter universal statement is what will make the partition comparison exact.

## 2. A degree-three minority graph and the star-gas representation

Build a labeled undirected multigraph (G_P) with a vertex for each actual source clause. For a variable with two minority occurrences, put an edge labeled by that variable between the two corresponding clause vertices. The clauses are distinct occurrences because a proper clause contains a variable only once. Parallel edges from different variables are permitted. For a variable with exactly one minority occurrence, put an edge from that clause vertex to a fresh private leaf (different for each variable). A variable with no minority occurrence has no edge. No loop occurs. Each real clause vertex has degree (|P_C|\le3), each private leaf has degree one.

A subset of flip variables can be viewed as an edge subset only when every selected variable has at least one minority occurrence. A witness-valid subset always satisfies that requirement. For each of its selected edges, the witness (2) supplies a **real** endpoint with selected degree one; the activation condition (M_C\subseteq F) is additional. Thus there is no selected edge whose two endpoints both have degree at least two. This also excludes a parallel selected pair (both endpoints would have degree at least two). Every nontrivial connected component of the selected multigraph is a star, with at most three edges. Indeed, a component with a vertex of degree at least two can have only degree-one neighbors, so ends there; a component with all degrees one is a single edge. The bound on original vertex degrees limits a center to three edges. Private leaf vertices cannot witness clause truth, but are harmless edges in this structural definition.

Let (\mathcal F_{\rm star}) be all flip subsets represented by vertex-disjoint nonempty stars in this graph, and (\mathcal F_{\rm wit}\subseteq\mathcal F_{\rm star}) the witness-valid ones. The empty subset belongs to both. The decomposition of an edge subset into its connected stars is unique (deduplicate a single edge's two possible center descriptions). There are at most (7(m+n)) candidate nonempty stars, since a center has at most three incident edges. This is a genuine global restriction on energy minimizers but does not bound how many stars a target may contain.

There is also a useful finer constraint on an inclusion-minimal target. For a witness-valid (F), suppose a clause has at least two selected minority variables. It is a center of a selected star. Each of those selected edges has at most one other real endpoint because its minority degree is at most two, and the other endpoint is its sole possible private witness. Consequently the selected-variable sets of different multi-selected minority clauses are disjoint. For a deletion subset (R\subseteq F), only currently active clauses (M_C\subseteq F) can become violated by deletion; an initially satisfied active clause with selected minority set (S_C=F\cap P_C\ne\varnothing) stays satisfied iff
$$
 S_C\subseteq R\quad\Longrightarrow\quad R\cap M_C\ne\varnothing .
 \tag{3}
$$
An active clause violated already is not required to become true in the pruning argument. In the exact-target case all active clauses have nonempty (S_C). The singleton-antecedent constraints (3) are dual-Horn; the multi-antecedent constraints have pairwise disjoint antecedent scopes. This description by itself is not an algorithm for finding (F), and no universal effective witness orientation is assumed.

### Exact coarse partition comparison

For a real (0<t\le1), define
$$
 Z(t)=\sum_{F\subseteq[n]} t^{U(F)},\quad
 Z_{\rm star}(t)=\sum_{F\in\mathcal F_{\rm star}}t^{U(F)},\quad
 Z_{\rm wit}(t)=\sum_{F\in\mathcal F_{\rm wit}}t^{U(F)}.
$$
The pruning map (r) yields
$$
 Z_{\rm wit}(t)\le Z_{\rm star}(t)\le Z(t)\le 2^n Z_{\rm wit}(t).
 \tag{4}
$$
For the last inequality, (U(r(F))\le U(F)) and (t\le1) imply (t^{U(F)}\le t^{U(r(F))}). Group by the deterministic image (G=r(F)). Every image has at most (2^n) preimages (indeed at most (2^{n-|G|}) since it is a subset of its input). The other inequalities are inclusion and positivity. No division by a small probability enters this argument. The minima of (U) over all three sets also agree, directly from the pruning lemma and inclusion. All three partitions are strictly positive because (t>0) and the empty assignment is included.

The (n\ln2) discrepancy in natural log partition is universal, independent of temperature. It can be order (n), so this is deliberately coarse. For example, take a connected proper exact5 formula all of whose literals have the same negative sign. Then all flips have minority degree zero; the only star/witness subset is empty (a satisfying default). At (t=1), (Z=2^n), (Z_{\rm star}=Z_{\rm wit}=1). At every (0<t\le1) there are at least (2^{n/11}) satisfying assignments obtained by flipping arbitrary subsets of a greedily chosen independent set of variables in the graph joining co-clause variables: its maximum degree is at most (5\cdot 2=10), and no clause then has all three flips. Thus one cannot expect the star partition to approximate the original partition with a universal constant factor. The finite control below uses six variables and distinct complementary triples; this larger-family bound is independent whenever such a proper all-negative exact5 inventory is supplied.

### Explicit interacting star gas

For a vertex-disjoint family (\Gamma) of candidate stars, let (F_Gamma) be the union of its edge labels. Write (a(S)) for the number of purely minority clause vertices covered by a candidate star (S), and (m_0=\#\{C:M_C=\varnothing\}). The star partition has the explicit expansion
$$
 Z_{\rm star}(t)=t^{m_0}\!
 \sum_{\Gamma\text{ vertex-disjoint}}
 \prod_{S\in\Gamma} t^{-a(S)}
 \prod_{C:M_C\ne\varnothing}
 \left(1+(t-1){\bf1}[C\text{ uncovered by }\Gamma]
              \prod_{v\in M_C}{\bf1}[v\in F_\Gamma]\right).
 \tag{5}
$$
A purely minority clause contributes (t) unless covered, supplying one factor (t^{-1}) to its unique covering star. For other clauses (1) gives the final local factor, equal to (1) or (t), so no signed cancellation is used. Equation (5) is an equality, including empty families. Each candidate star has at most four vertices and at most three variables; the hard overlap conflicts have bounded degree. For example, a vertex is contained in at most (7+3\cdot4=19) candidates (centered there or at a neighboring endpoint), and an edge is contained in at most eight candidates. Each non-purely-minority clause factor in (5) therefore has at most (19+3\cdot8=43) candidate-star bits in its support. Each star can affect at most four covered clause indicators and at most (3\cdot5) majority-occurrence indicators. All these are fixed bounds independent of input size, and parallel edges/dummy leaves only decrease them after deduplication. Nevertheless the activities (t^{-a(S)}) can grow and the factors (t) can shrink with input size; the majority constraints couple otherwise unrelated stars. Neither bounded-degree star packing nor the standard high-temperature small-activity condition proves that (5) is efficiently approximable in the regime needed below.

## 3. A coarse selector partition with exact minimum energy

There is a second useful comparison, without requiring any selected star structure. For each clause independently introduce a selector with four *formal* modes: skip the clause, or choose one of its three signed literal occurrences. A selector tuple is not yet a satisfying or even consistent assignment. Let (p_v) and (q_v) count selected minority and majority occurrences, respectively, of actual variable (v). Define the nonnegative integer score
$$
 E(z)=\#\text{skips}+\sum_v\min(p_v,q_v).
 \tag{6}
$$
This score is not the indicator of mixed variables; the minimum counts charge every selected losing occurrence. It lies between zero and (m) since there are exactly (m-\#\text{skips}) selected occurrences in all.

Decode (z) by setting (y_v=1) if (p_v>q_v) and (0) otherwise (ties to default). Exactly (min(p_v,q_v)) selected literals of variable (v) are false under this decoding. Any violated clause was either skipped or selected a false literal; hence (U(x(z))\le E(z)), including ties and clauses accidentally satisfied by another literal. Conversely, for an arbitrary original assignment (F), select the first satisfied literal in each satisfied clause (use a fixed order), and skip each violated clause. All selected literal signs are consistent with that assignment, so each minimum in (6) is zero and (E(z(F))=U(F)). These two deterministic maps prove equality of minimum energies, and exact satisfiability iff some selector tuple has score zero. They do not assume the selector law is independent after conditioning.

Define (Z_{\rm sel}(t)=\sum_{z\in\{0,1,2,3\}^m} t^{E(z)}). For (0<t\le1), the two maps give
$$
 Z(t)\le 2^n Z_{\rm sel}(t),\qquad
 Z_{\rm sel}(t)\le 4^m Z(t).
 \tag{7}
$$
For the first, group original assignments by their canonical selector image; their terms equal the image term and each fiber has at most (2^n) assignments. For the second, the decoder's energy inequality implies termwise (t^{E(z)}\le t^{U(x(z))}); each fiber has at most (4^m) selector tuples. Thus the coarse log discrepancy is at most (max(n\ln 2,m\ln4)=O(n)). This explicit formulation charges mixed signs locally and needs no artificially independent consistency event. It is not a claim that the uniform product selector has a useful near-target basin; the earlier independent-selector obstruction rules that out for some stocks.

Equivalently put one selected/unselected terminal bit on each actual literal slot. The clause factor allows at most one selected slot, with weight (t) for none and (1) for exactly one. The variable factor on its five slots is
$$
 f_v(S)=t^{\min(|S\cap P_v|,|S\cap M_v|)} ,
 \tag{8}
$$
where (P_v,M_v) now denote the minority and majority **occurrence-slot sets of a variable**, not clause variable sets. Multiplying these factors and summing all slot bits gives exactly (Z_{\rm sel}); the shared incidence compatibility is the slot bit itself. The local clause factor is realized by a shared optional internal vertex joined to the three terminals by unit edges, with monomer weight (t) at that internal vertex and unit terminal monomer weights: no selected terminals has weight (t), exactly one has weight (1), and two or three cannot all be matched. The variable factor (8), for a mixed-sign variable, is the obstacle to a direct nonnegative matching replacement.

For comparison, (t^{\min(p,q)}=\max(t^p,t^q)) lies between half and all of (t^p+t^q). The latter is a two-state orientation mixture of slot-wise penalties. Introducing it per variable changes the log partition by at most (n\ln2); summing selectors after fixing the orientation produces at each clause (k+(4-k)t), where (k\in\{0,1,2,3\}) is its number of true literals. This is (4t) if (k=0), and between one and four if (k\ge1). This alternative comparison simply returns an interacting original-assignment law, not independent selector coordinates.

## 4. Why an additive (O(n)) log approximation would solve the accepted source gap

Fix the accepted positive source gap (\delta): YES means some assignment has (U=0), NO means every assignment has (U\ge\delta m). Let (t_n=(\lceil\log_2(n+2)\rceil)^{-A}) for any fixed positive integer (A). This is a positive rational with polynomially bounded representation length. If YES, all four partitions (Z,Z_{\rm star},Z_{\rm wit},Z_{\rm sel}) have a term equal to one (use pruning and the canonical selector). If NO, equations (4) and the decoder imply
$$
 Z,Z_{\rm star},Z_{\rm wit}\le 2^n t_n^{\delta m},\qquad
 Z_{\rm sel}\le4^m t_n^{\delta m}.
$$
Their logarithms are then at most (-\Omega(n\ln\ln n)) for fixed (A,\delta>0). Thus a deterministic or bounded-error quasipolynomial-time additive-(C n) approximation to the natural log of **any** of these partitions, for a fixed (C) and arbitrary valid source, separates the promise for all sufficiently large (n); finite small inputs can be handled exactly. For example choose the threshold (-(C+1)n), once the NO upper bound plus approximation error is below it. No exponentially precise relative approximation and no near-target sample from a uniform parent cube is required. The accepted gap-hard source reduction would then give the corresponding ordinary general-NP containment. It is the **approximation backend** that remains unproved. Equations (4), (5), and (7) merely give two exact structural targets for that backend.

## 5. Direct nonnegative matching signatures cannot give a uniform constant local approximation of (8)

The following exchange inequality is a rigorous weighted comparison, not only a support or tropical analogy.

Let (G) be any finite undirected graph with terminals (T_0). A configuration is an ordinary matching. For each terminal characteristic set (S\subseteq T_0), require the terminal vertices in (S) to be matched and all others to be unmatched. A fixed subset of internal vertices can be required matched; all others may be monomers. Nonnegative weights on edges, and fixed nonnegative monomer factors at optional unmatched vertices (also at terminals if desired), define the weighted sum (F(S)). The graph, mandatory internal set, and weights do not vary with the terminal state. Parallel edges can be distinguished. Perfect matching signatures on the graph with unoccupied terminals deleted are included, by requiring all internal vertices and setting absent terminal monomer factors to one. This covers direct terminal deletion or occupancy encoding; complementing a terminal state bit does not change the symmetric exchange inequality. It does **not** assume arbitrary encodings of a single bit into multiple locked terminal vertices.

For all states (S,T\subseteq T_0) and (e\in S\triangle T),
$$
 F(S)F(T)\le
 F(S\triangle\{e\})F(T\triangle\{e\})
 +\sum_{f\in(S\triangle T)\setminus\{e\}}
 F(S\triangle\{e,f\})F(T\triangle\{e,f\}).
 \tag{9}
$$
The single-toggle term may be omitted in a signature with all internal vertices mandatory. To prove (9), expand the LHS as pairs of matchings with first state (S) and second state (T), including edge identities if parallel. Color the first and second matching edges differently. Common edges are doubled; the colored union has degree at most two, and degree-two vertices have one edge of each color (a doubled common edge is a separate alternating component). Since (e\) is matched in exactly one matching, it is the endpoint of a unique finite alternating path. Its other endpoint is either another terminal (f\in S\triangle T\), or an internal vertex unmatched in one matching and hence optional. It is not (e): starting at a degree-one vertex cannot trace a cycle in this degree-two multigraph. Swap colors of every edge on this path.

The new pair is again valid: intermediate vertices remain matched in both matchings, terminal statuses at the path endpoints are interchanged, and in the internal-endpoint case only an optional internal vertex changes which matching contains its incident edge. The product of weights is unchanged, because edge multiset and monomer multiset across the pair are unchanged. In the terminal-endpoint case the new states are exactly (S\triangle\{e,f\}, T\triangle\{e,f\}); in the internal-endpoint case they are (S\triangle\{e\},T\triangle\{e\}). The map into each such state-pair class is injective: from the two output colored matchings and the same (e), the same path and its endpoint are recovered uniquely, and swapping again recovers the input pair. In particular all possible internal endpoint vertices are combined into the one single-toggle class without any multiplicity penalty. Summing these nonnegative weights over input pairs proves (9). The target state-pair sums may include outputs not obtained by the swap, so an inequality rather than equality is appropriate.

Apply (9) to a mixed-sign variable in proper exact5. One sign group (P) or (M) has at least two slots. Let (S) be this whole larger group, (T) the other nonempty group, and (e\in T). Both states are unmixed, so their target factor values (8) equal one. Each exchanged first state in (9), single or paired, contains (e) and at least one member of (S): at most one member of (S) can be removed. It is therefore mixed, of factor value at most (t). The corresponding second-state factor is at most one.

Suppose a direct terminal matching signature approximates (8) within factor (C\ge1) up to arbitrary common positive scaling (\lambda), even allowing its graph, internal weights and (\lambda) to depend on (t):
$$
 C^{-1}\lambda f_v(A)\le F(A)\le C\lambda f_v(A)
 \quad\text{for every terminal assignment }A.
$$
The LHS of (9) is at least (C^{-2}\lambda^2), while each RHS product is at most (C^2\lambda^2 t). There are at most (|S\triangle T|=5) terms, even with optional monomers. Cancelling the common scale gives
$$
 t\ge\frac1{5C^4},\qquad C\ge(5t)^{-1/4}.
 \tag{10}
$$
This excludes any uniform fixed multiplicative local approximation of the mixed-variable factor as (t\to0), for any size of nonnegative matching graph. It also excludes exact such direct matching signatures for (t<1/5). The exponent and bound here are a simple necessary exchange bound, not a claim of optimal constants. For pure signs the target signature is identically one and can be realized by giving each terminal a separate optional internal matching neighbor with unit edge/monomer weights. If there is exactly one slot of each sign (not exact5), the four values (1,1,1,t) are realized with one shared optional internal neighbor joined to both terminals by unit edges, and a direct terminal-terminal edge of weight (t); empty and single matched-terminal states have their unique unit possibilities, while both matched terminals use the direct edge. Thus the larger-group condition is meaningful.

The local obstruction matters to the coarse objective: a constant multiplicative error per variable/constant size clause factor would sum to an additive (O(n)) logarithmic error. Formula (10) shows that this direct nonnegative matching substitution cannot provide that uniform per-factor guarantee in the inverse-polylog penalty regime. It is **not** a lower bound on global log approximation, matching algorithms applied after a nonlocal transformation, a signed Pfaffian cancellation, clever encodings with multiple constrained ports per bit, approximate gadgets whose errors are controlled only on a restricted resultant set of states, or other algorithms. In particular, if most local mixed-sign states can be removed by a verified nonlocal reduction, (10) need not obstruct that remaining instance. No conclusion about general NP hardness beyond the accepted source gap is inferred from (9).

## 6. Fixed finite replay

The companion is a standalone deterministic JavaScript replay. It constructs source clauses and matching graphs itself; no known target is supplied. The source validator checks three distinct variables per clause, distinct signed clauses, exact degree five, and connectivity. A separate original-literal evaluator checks the majority-oriented formula (1). For every enumerated assignment, the replay checks each individual removal against the original clause count, the final private witness/star condition, the component edge/vertex counts (including dummy leaves and parallel edges), and the canonical selector score. For the exact rational tests at (t=1/q, q\in\{1,2,3,17\}), it accumulates integer histograms by source energy and compares the numerators with common denominator (q^m). The first unsuccessful input-validation run detected duplicate *signed* triples when a particular mixed-sign support was naively set all negative; the declared all-negative control below instead uses distinct complementary triple pairs. Random-sign controls reject a sign pattern only if it duplicates an already-present signed clause on that support. Neither choice depends on a solver outcome.

**Source controls.**

1. All 56 subsets of five of the eight signed three-variable clauses on a single variable triple. These are distinct signed clauses, degree exactly five, and all are exhaustively replayed (448 binary assignments, 432 removal steps, 424 star configurations, 136 witness-valid configurations, including 32 multi-center occurrences across witness states). Every one of the 57,344 selector tuples is independently decoded and the exact histogram/partition comparisons (7) are verified.
2. The fixed balanced majority-ring family for block count (b=1,2,3), previously used as a strict source-law control, now evaluated under all assignments. It has (6b) variables, (10b) clauses. The (6b) cyclic clauses are ((x_i,\neg x_{i+1},\neg x_{i+2})) (indices cyclic); each six-block has the all-positive clause on positions 0,1,2 and the three clauses ((x_3,\neg x_0,\neg x_4), (x_4,\neg x_1,\neg x_5), (x_5,\neg x_2,\neg x_3)) in that block. Each variable has exactly two positive and three negative occurrences. The all-one assignment is exact; the replay does not use it in pruning. All (64,4096,262144) binary assignments are checked. In these particular supports the entire minority edge graph is already a union of stars, so all assignment subsets are star configurations. The stricter witness-valid subsets number (6,62,459), with maximum pruning-fiber sizes (25,625,15625). Individual removal steps are (127,16060,1541760), respectively. For (b=1) all 1,048,576 selector tuples are decoded; 933,390 contain at least one mixed variable and the exact score minimum is zero. No full selector enumeration is claimed for (b=2,3).
3. The six-variable pure-negative control: choose the first five distinct complementary pairs of triples, taking one triple of each pair containing variable 0 (lex order of the other two vertices). Include both negative clauses of each pair. This gives ten distinct proper clauses and exact degree five. All 64 assignments and 1,048,576 selector tuples are checked. The only witness/star subset is empty, with pruning fiber size 64. At (t=1), the observed equality (Z=64 Z_{\rm wit}) attains the general map factor.
4. Predeclared 64 random-sign six-variable controls and 16 random-sign twelve-variable controls on the same balanced incidence supports (fixed xorshift seed; sign duplicate rejection only). They include 31,181,364 variables with respectively zero, one, two minority occurrences, and nine parallel-positive-graph edge excesses. All 69,632 assignments are exhaustively checked, 344,079 individual removals, 38,455 star configurations, and 351 witness-valid configurations, including 35 multi-center occurrences. A separate 128 selector tuples per control are decoded (10,240 samples; no support or partition conclusion is based on these sampled tuples). Exact partition (4) is checked on every complete assignment histogram at all four rational values.

Across the 140 exhaustively enumerated proper source controls (56 triple, 4 fixed, 80 random), the actual assignment checks total 336,448 and the completed full selector checks total 2,154,496. Each assignment's original energy and canonical selector score are verified exactly. For the three-block fixed control the partition numerator at (q=2) is (31,373,712,687,104) for all/star and (191,797,133,312) for witness-valid, both over (2^{30}); at (q=17) the exact numerators are in the companion. These are strict measured compression of configuration count, not a claim of a small interacting graph treewidth or a source fixed-gap solver.


**Analytic connected fixed-gap NO source, independent from the satisfiable controls.** Begin with all eight different signed clauses on three logical variables. Replace each of their 24 occurrence slots by its own clone (eight clones per logical variable). For each logical variable, cyclically order its clones and encode every implication \(x_i\Rightarrow x_{i+1}\) by the two proper clauses
$$
 (\neg x_i,x_{i+1},z_i),\quad
 (\neg x_i,x_{i+1},\neg z_i)
$$
with a new private \(z_i\) for that implication. Each clone occurs in one payload clause, two outgoing and two incoming implication clauses, of degree exactly five. Each of the 24 variables \(z_i\) has degree two so far. For each of its three remaining slots, add a clause \((z_i,\neg A_j,\neg B_j)\), assigning \(j=0,\ldots,14\) cyclically over the 72 slots in lex order. There are 15 \(A\) and 15 \(B\) variables, each among the first twelve indices has degree five, and each of the last three indices on each side has degree four. Add the two all-negative clauses on the last three \(A\)'s and last three \(B\)'s. Thus the source has 78 actual variables, 130 proper distinct clauses, and every variable occurs exactly five times. It is connected since the implication cycles are linked by the payload clauses and the padding vertices attach to implication variables.

On any assignment either some implication pair fails (at least one of its two rows fails), or every cyclic implication holds and all clones of each logical variable agree. In the latter case exactly one of the eight payload clauses fails. Hence at least one original clause fails in every assignment, independently of padding. Conversely take any of the eight logical assignments, repeat across its clones, set every \(z_i,A_j,B_j\) to zero. All implications and padding hold and precisely one payload clause fails. Thus the exact source minimum is one.

To get a growing connected fixed-gap NO family, take \(k\) copies and between consecutive cores swap one negative literal occurrence from the final \(B\)-padding clause of the left core and one from the final \(A\)-padding clause of the right core. The rows involved are distinct across interfaces, no variable duplicate is introduced, degrees/signs are preserved, and the core implication/payload rows are untouched. Both new clauses are still purely negative, and all corresponding values are zero in the upper witness. Each core is internally connected without those final padding rows (the padding variables already attach to the \(z_i\)'s); the swaps connect the chain. The preceding per-core lower bound uses disjoint payload/implication rows, so \(U_{\min}=k\) exactly for \(n=78k, m=130k\), a true fixed source gap \(1/130\). This is not an arbitrary-word lower bound for a *different* physical native inventory; the accepted compiler is the separate transfer.

The replay constructs \(k=1,2,4\) (78,156,312 variables; 130,260,520 clauses), validates every occurrence count and signed clause, and checks all eight repeated-logical profiles at each size against the full source rows, with minima 1,2,4. It separately tests those eight upper profiles, all-default/all-flipped, and 128 predeclared arbitrary binary assignments per size (414 physical assignments total), using Boolean arrays rather than the small bit masks. Pruning steps 4,128 / 8,322 / 16,546; every individual step is no larger than its predecessor and no measured energy drops below the analytic lower. Each final selected edge has a genuine real witness leaf. All 414 canonical selector scores equal original energy; another 384 fixed-seed selector tuples decode legally with \(U\le E\). The all-assignment NO minimum proof is analytic; these large controls are **not** exhaustive partition enumerations.

**Matching exchange controls.** The replay constructs 64 fixed-seed weighted graphs with five to seven vertices, three to five terminals as available, random integer edge weights 1–4, monomer factors 1–3, and a fixed mandatory subset of internal vertices for each graph. It enumerates all 1,433 valid matchings and groups their actual occupied terminal states. Exact integer comparison of (9) is performed on 66,624 state-pair/start-terminal triples, of which 30,122 have positive LHS. On the first 24 graphs it separately replays the *individual colored matching path*: build the colored superposition, start at the terminal, swap along its unique component, locate the two output matchings in the enumerated set, check endpoint status and exact product weight, then swap back and require the identical original pair. There are 62,264 path-pair checks, including 11,732 optional internal endpoints and 50,532 terminal endpoints. Thus both classes in (9) are actually exercised, including internal monomer weights and mandatory constraints. This is a finite independent check of the proof mechanism, not evidence that a particular soft signature was approximated.

Replay/output data are exact integer or rational numerators, no floating partition approximation, no favorable parameter search, no new raw data.

## 7. What is and is not accomplished

* Every original source assignment is mapped mechanically to a witness-valid minority-star forest of no larger true source energy; the partition factor (2^n) is an all-input bound, not an average-case or target-only bound.
* The interacting star-gas expansion (5) has bounded local structure and exact physical source weights. The alternative soft selector partition (6)–(8) has exact minimum energy and differs in log by only (O(n)).
* The low-temperature formulation makes an additive-(O(n)) logarithmic approximation sufficient for the accepted arbitrary-source fixed gap. The direct local nonnegative matching replacement fails quantitatively because of the alternating-path exchange inequality (9).
* No quasipolynomial approximation of the interacting partitions has been given. No universal small separator, favorable temperature regime, or near-target sampling law follows from these reductions. General NP in randomized quasipolynomial time and NP in BPP remain open in this campaign.
