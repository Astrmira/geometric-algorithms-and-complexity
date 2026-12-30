# Exact designated-extra localization for balanced exact-five sources

Frozen 2026-12-27. Pure ordinary signed OR3 set-system theorem. This complements the actual false-head Hall compensation proof, not a claim of a universally small deficiency or of a general solver. The finite Q2003 diagnostic below uses source girth six only.

## 1. Actual source, matching certificate, and head deficit

Let F have n Boolean labels and m=5n/3 distinct physical proper OR3 rows. Every label occurs exactly five times, with two occurrences on one polarity and three on the other. Call the three-occurrence polarity its majority. At a given actual word w, a row is old0, old1, old2, old3 according to its number of true literals. The ordinary defect h is the number of old0 rows. The actual false-head graph has the old0 and old1 rows on its left side, labels on the right, and an edge for each false literal in the row. Write delta for its left matching deficiency.

We can designate exactly one actual majority occurrence of every label, with at most one designated occurrence per actual row. Indeed, in the bipartite graph from labels to their majority rows, each label has degree three and each row degree at most three. For any label set X its 3|X| edges have at most three per neighbor, so Hall applies. Call a full designation M, and call its designated occurrence the extra slot of its label. Do not identify physical slots that happen to have equal signed labels.

For the current word give a designation edge cost one precisely if the designated occurrence is false and its row is old1; otherwise cost zero. The minimum-cost full matching can be computed with ordinary integral bipartite min-cost flow. Let b be its exact cost. Every charged row is old1 and contains exactly one charged designation because the row capacity is one.

**Theorem.** The actual full false-head graph has delta <= b. Moreover a true partial head matching that already matches every bad row is mechanically acquired before augmenting to a full maximum matching.

Proof. Remove all designated false-slot edges from the head graph and drop its b charged old1 rows. Every remaining old0 row has at least two false heads: it originally had three and loses at most one. Every remaining old1 has both its false heads because if a designated false slot were removed, that row would have been charged and dropped. Every label has at most two remaining false occurrences: a majority assignment has two false minority slots, while a minority assignment has three false majority slots, exactly one designated and removed. Thus for any retained left set S, at least 2|S| actual edge incidences go to its neighborhood, which has at most two per label. Hall saturates S. In particular all old0 rows remain and are matched. This matching is also an actual matching in the original head graph. Augment it to a maximum matching of the original graph, using ordinary augmenting paths; all previously matched left rows remain matched after each augmentation. Hence at most the b dropped rows can be unmatched and delta <= b, with the asserted bad-root property.

This bounds the true deficit even when the incumbent has many minority labels. The value b itself need not be small, nor is b a lower bound on the measured delta. The matching is target-independent. It is not a proof that the resulting root closure improves, since unmatched owners and repeated actual old2/old3 contact can obstruct an improvement.

## 2. Fixed extra designation defines an exact safety strengthening, not generally safe for existence

For a designated row e OR a OR c (where e is its one designated majority literal), replace the row by two clauses (e OR a) and (e OR c); leave unmarked rows unchanged. Equivalently, if e is false, then both other literals must be true. Every strengthened exact target is an original exact target, and no false extra appears on an old0/old1 row. This removes the third false-slot pressure.

More generally the exact number of false strengthened clauses on a word is h+b_M+h_M, where h_M counts originally bad marked rows and b_M counts originally old1 rows whose designated literal is false. To check: a bad marked row now has two rather than one failures; a marked old1 row with e false has one new failure rather than zero; all other marked rows have exactly zero strengthened failures. No unmarked defect changes. This is a direct actual count, not a surrogate. In particular, if the strengthening has a near word, it is a near word for the original source. The converse need not hold, even for balanced exact-five connected sources of logarithmic actual source Berge girth that have simple exact targets. Section 3 proves a strict counterexample.

## 3. Explicit growing fixed-designation obstruction

Choose t large. Variables are A_i,B_i,C_i (i mod t). There are five layers 0,1,2,3,4, each with t distinct rows, each row containing one variable of each type. Each variable appears exactly once per layer via a permutation incidence pool. Layer 0 is all positive, layers 1/2/3 have respectively A/B/C negative and the other two positive, and layer 4 is all negative. Every variable therefore has three positive and two negative occurrences.

Prescribe these actual incidences in layers 1,2,3:
- Layer 1 row i has negative owner A_i and positive designated C_i.
- Layer 2 row i has negative owner B_i and positive designated A_i.
- Layer 3 row i has negative owner C_i and positive designated B_{i+1}.

These six type-layer pools are fixed. The rows and labels occurring in the prescribed edges form precisely one alternating cycle through all 3t labels and all 3t row vertices of layers 1,2,3. For instance, starting at C_i, follow layer 1 row i to A_i, layer 2 row i to B_i, and layer 3 row i-1 to C_{i-1}. Layer 0 and 4 rows start isolated.

The other nine pools can be completed to actual permutations so that the full bipartite incidence graph has logarithmic girth. Here is a direct finite constructive lemma, so no random lift or presumed rank behavior is needed.

**Far-pool completion lemma.** Suppose current bipartite graph has maximum degree at most 5, girth at least G, and one unfilled pool of t disjoint pending left slots and t disjoint pending right slots (one each per vertex in this pool). There is no current pool edge at unmatched endpoints. Let B be a uniform upper bound for the number of vertices within distance at most G of a vertex in any intermediate degree-at-most-5 graph; we may take B=1+5 sum_{j=0}^{G-1} 4^j. Assume t>4B+4, and all relevant degree budgets allow completion. Greedily join an unmatched a to an unmatched b at distance at least G when there are more than B unmatched slots on the other shore. Otherwise, for any unmatched a,b choose a current pool edge c-d such that both c,d are at distance greater than G from both a,b. There are at least t-B existing pool edges, and at most 2B of these disjoint edges meet the union of the two balls; the inequality on t gives such an edge. Delete c-d and insert a-d,c-b. This fills one additional pending pair and preserves the pool property. It does not affect previously completed pools.

The modification preserves girth: a cycle containing just one new edge would require a long old path between remote endpoints; deleting c-d cannot reduce any old distance. A cycle using both new edges decomposes, after their removal, into two old paths. Their endpoints are either (a,c),(b,d), both remote, or (a,b),(c,d). In the latter case the residual old c-to-d path has length at least G-1 because c-d was an edge in a graph of girth at least G. Hence no such cycle has length below G. New parallel edges are excluded by the same distances. All paths and edges in this argument are actual incidence graph paths and edges. Greedy stage edges likewise preserve girth. This proves the lemma.

Take G=2 floor((log_2 t)/20), for t sufficiently large that G>=6 and t>4B+4. The starting alternating cycle has length 6t, so the hypothesis holds. Completing the nine pools sequentially preserves maximum degree 5 (the final row degree is 3 and variable degree 5), simplicity, and actual incidence girth at least G. Thus actual source Berge girth is at least G/2=Theta(log t); here the claim is a lower bound of logarithmic order, not equality of the shortest cycle with G. The full graph is connected since the initial cycle contains every label and the additional rows attach to labels. The distinct proper clauses are automatic: every row uses three types, and any two distinct rows sharing the same set of variables would create an incidence 4-cycle. No expansion assumption is made.

The original source has exact assignments: any two types all 1 and the remaining type all 0. Layer 0 has a true positive literal, layers 1/2/3 have either a positive true literal or a negative true owner, and layer 4 has a true negative literal.

Now choose the fixed designation consisting exactly of the prescribed positive designated slot in each layer 1/2/3 row. It is a genuine full designation, once per label, at most once per row. Write z_v=1-x_v, so z=0 is the majority assignment. For a marked row with negative owner u, designated positive head v and other positive label w, its two safety clauses become
    (not z_v OR z_u), (not z_v OR not z_w).
The first clauses form the single directed Hamiltonian implication cycle v -> u on every label. Therefore any z_v=1 forces all z=1. The second clause forbids all z=1. The only word satisfying all safety clauses is z=0. This word fails every all-negative layer 4 row, namely t=m/5 original rows. Consequently this fixed strengthening has NO exact target although the original has exact targets. It is an exact existence counterexample, not a general algorithm lower bound; it does not show that every strengthened near word loses m/5 or that adaptive designation is impossible.

Indeed an adapted designation is explicitly possible at the original exact target A=B=1,C=0: choose all C slots in layer 0 (these are false but their other two literals are true), all A slots in layer 2 (true), all B slots in layer 1 (true). These three layers are distinct, every actual row is used at most once, and this exact target satisfies that adapted safety strengthening. The counterexample concerns a fixed target-independent designation choice without a further proof of safe adaptation. Min-cost designation on any particular incumbent does not prove existence safety for that incumbent's strengthened instance.

## 4. Linear true Hall deficit at an easy exact source

The same actual source shows why no universal small delta theorem follows merely from high source girth. At the all-minority word x=0, layer 0 has t bad rows, layers 1/2/3 are all old1, and layer 4 is old3. There are 4t left low rows and 3t labels. Matching the prescribed designated heads of layers 1/2/3 gives a matching of all labels, so delta=t=h. For any full extra designation, only the t layer-0 rows can receive uncharged majority extras at this word; all other allowed majority slots lie in old1 rows. Hence b>=2t. The adapted three-layer designation just described achieves this bound, so b=2t. A single variable flip repairs one layer-0 row but loses the unique row in which this variable owns the only true negative literal, so it has zero net gain. This does not exclude collective improvement or canonical retraction.

By contrast the all-majority word has t bad layer-4 rows and b=0; the theorem gives delta=0. Thus genuine rechart matters even within one easy family. There is no assertion of a universal algorithm for selecting a successful rechart.

## 5. Fixed finite actual diagnostic

The separate predeclared Q2003 control has n=6009, m=10015, five occurrences per variable, balanced polarity counts, and actual source Berge girth 6. No asymptotic girth or hidden target is assumed. The exact source recipe is:
  B2-ordinary-balanced-exact5-cyclic-K35-Q2003-source-g6-control-20261227-recipe-initial-and-repair-words.json
The standalone deterministic backend is:
  root-Q2003-fixed-mincost-extra-rechart-NAV-20261227-replay.js
It constructs min-cost designation via actual integer shortest augmentations and checks a residual reduced-cost dual; then removes designated false slots and charged owners, saturates the retained left set, augments to a true full maximum head matching, extracts all actual bad-root owner/head closures, and checks each proposed word against all original rows. Choose lowest defect with smallest actual root-row ID as tie-break, only accept strict actual gain.

The initial one-time B8 test produces 8 clean root closures, all true defect 7; exact b=1036, full actual delta=39. This is recorded in the separate B8 certificate files. The later authorized transfer to the same source's independently reached B6 incumbent uses exactly the same rule, repeated until first no strict move. It gives actual defect 6,5,4,3,2,1 and stops. Selected actual root row IDs are 2763,3741,5201,6047,7854. True final single bad row is 6930; its candidate closure merely transfers the failure to 6924, so is not accepted. The measured b values are 1039,1048,1055,1055,1060,1064; measured full delta values are 41,46,48,48,50,56. Thus small delta/h is not the progress explanation on this trajectory. Every accepted movement has actual gain one with no loss. All 21 root candidates were verified on all 10015 rows, 210315 checks total. Root independently reconstructed the five accepted steps and final word from the B6 starting word, performing 60090 original row checks and confirming the final histogram [1,5333,3904,777].

Authoritative artifact prefix root-Q2003-fixed-B6-mincost-extra-rechart-NAV-20261227- :
  verified-index-manifest-final-B1.json
  final-B1-word.json
  iteration0 through iteration5 actual-head-matching-hex.json and extra-matching-dual.json
The manifest has the complete true closure candidate sets, including all 31 flip IDs in the fifth accepted move. Per-round dual and head matching are indexed by iteration, not by b (two b values repeat). The earlier round-b draft names are not authoritative.

Only the actual fixed trajectory is claimed. The final word is a valid near assignment with one failed row. This is neither a proof of exact satisfiability/unsatisfiability nor a guarantee of continued ascent. The gain rule was not retuned at the final plateau.

## Scope

The exact designation/Hall inequality and the fixed-strengthening counterexample are general elementary combinatorial statements for balanced proper exact-five sources. They concern actual signed literal occurrences and physical rows. Repeated local root compensation can be very useful, as the finite control illustrates, but its success cannot be inferred from an arbitrary fixed designation or from high girth alone. No unconditional polynomial or quasipolynomial algorithm for the original fixed-gap B2 source, no NP inclusion, and no general computational lower bound are asserted.
