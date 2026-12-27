# Actual old1/old2 true-tail assignment: functional gain without source girth

Frozen 2026-12-27. Ordinary proper OR3 sources on actual labels, **each label total occurrence degree at most five**, no balanced-sign assumption and no source girth requirement. This is a substantive extension of the old1 functional-chunk theorem for the reduction setting where the source need not be high-girth (even if its eventual native compiler output is). It assigns a distinct true tail to an old2 repair as well as an old1 repair, not a stronger chosen false-head requirement.

Mother proofs:
 B2-native-source-actual-functional-comparator-chunk-partition-highgirth-multiowner-surplus-conditioned-no-matching-progress-proof-20261227.md
 B2-native-source-actual-paid-boundary-arbitrary-region-fractional-representative-maxclosure-functional-gain-proof-20261227.md

## Theorem (global and local)

At any actual incumbent w, let H be bad old0 rows, h=|H|, and P be the set of actual old1 and old2 rows. Form the bipartite graph from the actual rows in P to their initially true labels: old1 has one true neighbor, old2 two. Let nu be its maximum matching size and p=|P|-nu. If an original exact target exists and B=h-p>0, set L=ceil(4n/B) for n actual labels. Then a genuine positive actual flip move exists with connected support of size <=6L, and a deterministic actual connected-subset enumeration finds one in time 2^{O(L)} poly(N). The same row-disjoint greedy true-gain batch gives actual gain >=B/(180L)>=B^2/(1080n). No girth or balanced sign condition is needed. All actual old2 losses are covered by the same functional arc boundary charge, not ignored.

More generally, for any actual label region U, let G(U) be initially bad rows whose three actual labels all belong to U. Define P_U as the potential oldgood loss rows relative to U:
- old1 whose unique true owner lies in U;
- old2 whose BOTH initially true labels lie in U.
Let I_U be the subset of P_U whose entire three-label row lies in U. On I_U form the true-label matching graph and compute its actual maximum matching size nu_U. Set
       p_U=|P_U|-nu_U,   B_U=|G(U)|-p_U.
If B_U>0 on an original YES, the same assertion holds on U with L=ceil(4|U|/B_U): a real connected move <=6L and actual row-disjoint batch gain >=B_U/(180L). Full original rows, including outside U, are verified.

These are conditions on mechanically measured margins, not claims the margins are universally positive.

## 1. Why a true tail matching is different from a chosen head matching

Use x_v=1 for a flip relative to w. Original row semantics:
- old0: any flip repairs it;
- old1 with true owner a, false b,c: x_a implies x_b OR x_c;
- old2 with true a,b, false c: x_a AND x_b implies x_c;
- old3: forbid flipping all three.
A potentially violated old1 therefore has its one true tail a flipped. A potentially violated old2 has BOTH true tails flipped, so either true label can be singled out as the designated tail for charging that obligation. The false repair head is NOT fixed by the tail assignment. Under a true comparator T, if the old2 is actually active (both initially true labels in T), its unique initially false label belongs to T; if the old2 is inactive, no subset of T can turn that row false, regardless of whether the designated tail flips. This is crucial: an inactive old2 creates no representative arc, rather than being falsely required to repair its false literal merely because one true tail flips.

The graph of true tails is directly recognized from the actual incumbent. A maximum matching of rows to true labels chooses nu distinct tails, one for each represented physical row. Assign each unrepresented row any one of its actual true labels for a complete tail assignment if useful. For any assignment of tails, selecting one row per nonempty tail gives a genuine matching of those rows to distinct true labels, hence at most nu distinct tails. The assignment from a maximum matching has at least nu distinct tails and therefore exactly nu. Consequently the minimum possible surplus sum_v max(0,d_tail(v)-1) over all complete tail assignments equals |P|-nu=p. Each tail count is at most five by original degree. This is a mechanical min surplus over actual true tail choices, without restrictions on target false heads.

There is a simple exact graph view for this matching. Form a multigraph on actual labels, with an old1 row a loop at its true owner and an old2 row an edge between its two initially true labels. Rows are distinct edges, loops and parallel edges allowed. For each connected component with R rows and V label vertices, its row-to-vertex maximum matching size is min(R,V). If the component is a tree without a loop, orient its edges away from an arbitrary root and assign each edge to its child, covering all rows. Otherwise it has a loop or a cycle (parallel edges may be a length-two cycle). Assign cycle edges to distinct cycle vertices along the cycle, a loop to its own vertex, and choose a spanning attachment forest into all other vertices assigning its edges to new children. This covers all V vertices with distinct real rows. These constructions prove the min formula including isolated vertices. Thus p is the sum of positive component row-minus-vertex excess, or can be computed by ordinary matching. No projected source labels are needed; this is just the true slot incidence graph.

## 2. Actual local comparator has a functional dependency graph with paid rows

Let T be the unknown flip support of an original exact target, and restrict to T_U=T intersect U. Every r in G(U) has a flipped label in T_U. Any old1 row outside P_U is automatically true under any subset of U because its sole true owner is unflipped. Any old2 outside P_U retains at least one of its initially true labels unflipped. Thus only rows in P_U can cause old1/old2 losses in chunk moves inside U. Every old3 remains true when flipping any subset of T_U, because T itself does not flip all three. There is no property of source girth used.

Match the internal potential rows I_U to distinct actual true tails using the exact nu_U matching. For each matched row:
- If it is an old1 with its tail in T_U, target satisfaction supplies one of its actual false heads in T. The row is fully internal, so such a head is in T_U. Add a single chosen actual arc from its matched true tail to that head.
- If it is an old2 with BOTH initially true labels in T_U, target satisfaction supplies its unique actual false label in T_U. Add the arc from its matched true tail to that label.
- Otherwise the row cannot fail under any subset of T_U. Add no arc for it.

This constructs an actual directed graph on T_U of outdegree at most one, because matched designated tails are all distinct. Indegree at most five because each head occurrence is one actual initially false occurrence in a distinct original row. All arcs are actual selected row links, one per active represented row. Unmatched rows and noninternal potential rows are paid as at most p_U distinct physical rows, not assumed satisfied. For a partition of T_U into disjoint flip chunks, each such paid row can be lost in at most one individual chunk: loss requires its one initially true owner (old1) or both initially true labels (old2) to be inside that chunk. If the old2 antecedents split, neither separate move loses that row.

For any represented active old1/old2 row that is lost by flipping one chunk S, its matched tail belongs to S (old1 owner or one of the two flipped old2 antecedents) and its chosen actual false repair head is outside S. Hence its selected functional arc leaves S. This charges every lost represented old2, even in a short-girth source, without pretending its second true antecedent is irrelevant. A representative old2 inactive on T_U cannot be lost by any S subset T_U. This is a sufficient boundary charge and does not depend on the algorithm knowing T.

Mark each actual r in G(U) on one actual flipped label in T_U. Marks total |G(U)|, counted once per physical r.

## 3. Partition and genuine gains, no-girth

Apply the functional partition lemma with indegree bound five rather than three. Detailed constants: noncycle tree residual child pieces each <L, at most five children, so each gathered/output tree cluster has size <=1+5(L-1)<=5L. Cycle packages likewise <=5L. Consecutive cycle segments reaching weight at least L have size <L+5L=6L, last residual smaller. The crossing arc bound remains 2|T_U|/L: emitted noncycle chunks size>=L have at most one exiting arc; remaining terminal/single full-cycle chunks none; cycle residual with >=2 segments has V>=L and at most V/L+1<=2V/L exiting segment arcs. Every crossing counted once at its source. All chunks connected in the actual selected functional arcs. This is identical partition counting independent of source girth.

For each resulting connected chunk S compute conceptually its actual individual gain relative to the SAME incumbent. All marks in S are repaired; sum of all representative old1/old2 losses <=number of crossing chosen arcs; sum of unrepresented potential old1/old2 losses <=p_U, as above; old3 loss zero. Therefore
      sum_chunk G(S) >= |G(U)| - p_U - 2|T_U|/L
                       >= B_U - 2|U|/L
                       >= B_U/2
with the specified L. This proves a positive actual connected chunk exists, without knowing T. The global case U=all labels has I_U=P_U=P, p_U=p, G(U)=H.

Mechanical enumeration: one may fix the actual local matching and connect each represented row's matched true tail to its every actual false head, then enumerate connected supports in this graph (it contains all selected comparator arcs). Or use the full graph connecting true labels to false labels in old1/2 rows. The degree of the latter is at most 2*(actual true occurrences+actual false occurrences)<=10; a conservative bound of 15 suffices (outgoing <=10, incoming <=10 for an unrestricted tail choice graph, but using the fixed represented-tail graph incoming <=5 and outgoing <=10). Choose the fixed represented-tail graph for the explicit degree-15 bound. Thus all connected supports <=6L are acquired by enumerating bounded-length actual DFS walks, time 2^{O(L)} poly(N). Evaluate every original row for each true proposed move; no hidden chart or target. A verified move is real regardless of whether the source is YES; the existence guarantee assumes YES and the measured positive margin.

For the row-disjoint greedy maximum-positive-gain batch, comparator chunks are label-disjoint and sum of positive actual individual gains >=B_U/2. Every enumerated selected candidate <=6L labels touches <=30L actual rows because label degree<=5. Such a candidate blocks at most 3*30L=90L comparator chunks (one physical row contains at most three labels, each in at most one comparator chunk). Greedy choosing largest true gain among unblocked positive candidates eliminates comparator positives whose gain is no larger than its own, so charging gives total batch gain >=B_U/(180L). Distinct selected touched-row sets ensure actual simultaneous gain exactly adds. In the global case 3h<=5n by actual false incidences, hence B<=5n/3 and L=ceil(4n/B)<=(4+5/3)n/B<=6n/B. This yields B^2/(1080n). Verify the returned actual word on every original row.

## 4. Mechanical arbitrary-region acquisition, no-girth lower maxclosure

Computing p_U for a given U is polynomial via its actual potential rows and internal true-tail matching. To acquire a useful U without guessing, fix any complete actual tail assignment t(r) of all P rows, optimally minimizing global p if desired. Let d(v) be its row load. Define r_v(U) as the number of its designated rows wholly internal to U, and set
       c(U)=sum_{v in U}[d(v)-1_{r_v(U)>0}].
Select one internal representative row per designated tail having one. These rows are all distinct and use distinct true labels, so nu_U>=number of such tails. Every potentially lost row in P_U has its chosen actual tail in U; hence |P_U|<=sum_{v in U}d(v). Subtracting gives p_U<=c(U). Thus a certified positive B'=|G(U)|-c(U) suffices and exact local matching can only improve that region's margin afterward. We do not assume that a matched old2 is active just because its singled tail flips.

For each owner v with d(v)>0 place actual normalized nonnegative weights on its designated rows, sum one (default 1/d(v); no weights or division if d=0). Fully internal designated row reward sum per label <=1_{r_v(U)>0}, so the following F(U) is an exact lower bound on B_U:
      F(U) = |G(U)| - sum_{v in U} d(v)
                       + sum_{designated rows wholly in U} assigned_weight(row).
Acquire U maximizing F(U)-lambda|U| by the same single max-weight closure as the paid-boundary theorem: label nodes cost d(v)+lambda, each actual bad row profit1 requiring its full triple, each actual designated old1/old2 row profit assigned weight requiring its full triple. Unlike full-reach closure, there are no unconditional owner-to-head arcs in this acquisition, and unlike the old1-only boundary theorem the matched old2 dependencies will be handled exactly by Section 2. All profits nonnegative; including a profit node iff its required actual labels are included gives the exact objective for each U. Rational scaling yields polynomial maxflow/mincut.

Positive closure value at lambda=4/L0 gives exact local B_U>=F(U)>4|U|/L0, so ceil(4|U|/B_U)<=L0. Recompute exact p_U and G(U) from the actual region, build its local tail matching, run the bounded connected candidate enumeration. This is a target-independent measured local progress certificate even if global p>=h or old1-only global/region surplus tests failed. No source girth restriction at any step. A negative or zero lower objective alone is not original NO and does not establish no positive original region. If choosing different normalized weights/tails, recompute actual margin every time; no universal successful selection claim.

## 5. Scope and reduction context

This theorem specifically removes the need for high SOURCE girth in the earlier functional-chunk argument. It uses actual true tail ownership of old2 and a distinct-tail capacity allocation. It neither assumes per-polarity balance nor fixes a matching-compatible false-head selection, and can be applied to proper exact-five sources in a gap-preserving compiler pipeline.

However there is no general proof of h>p, nor of a positive region found by the closure, at arbitrary incumbents. Even a successful move changes all row types, so recompute p_U and every measured bound before another step. If favorable margins with L=O(log^2 N) persist whenever defect is above a fixed required gap, deterministic QP total strict-improvement progress on that input family follows (at most m strict steps); establishing such a family by a target-independent reduction is a separate open requirement. No padding, source-girth assumption, or loss of the compiler's positive promise gap is used here. No general NP inclusion is asserted.

The companion reduction-facing limitation will record the all-word margin obstruction and ordinary occurrence-copy gadget sensitivity, separately from this positive conditional theorem.

Independent mathematical audit requested. No new raw stock run.
