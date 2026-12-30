# A1 / ANN: certify semantic extrema and beam decisions, rather than internal heap comparisons

## Result and model

Use the actual-score, cached weighted exact-read, certified interval model of A1-weighted-lazy-ann-transcript-recheck. This extension distinguishes a fixed search's **semantic state transitions** from its implementation's choice of internal heap/sorting comparisons. A semantic request is one of:

- return the minimum-key (or maximum-key) label in a revealed finite nonempty set;
- return a specified pair's key comparison;
- perform a mandated exact anchor read (if using anchored compression).

Keys are (true real score, fixed tie label). The deterministic search may adaptively choose the next request and its candidate set from previous returned labels, comparisons and structural state. Cheap baseline intervals may be fixed, or exposed causally according to the shared reference state/mandatory anchor data as in the earlier theorem. An offline semantic transcript certificate must force all reference request answers using the intervals available at those requests and its chosen exact scores. It need not determine comparisons between losers or the internal order of a heap.

**Theorem.** There is an online scheduler giving exactly the reference request answers, hence exactly the original semantic state sequence and return result, with weighted exact-read cost at most twice the minimum such offline semantic transcript-certificate cost. The factor two already cannot be improved for all deterministic strategies on a single two-label request, by the previous one-comparison control. The bound concerns semantic request certificates rather than arbitrary comparator transcripts, and is consequently substantially stronger for practical greedy/beam execution. It is not a guarantee against output-only certificates or methods using additional geometric relations beyond the interval model.

An explicit true Euclidean low-bit-code family below has offline full comparator-transcript cost n, whereas the semantic greedy-path certificate costs zero. The distinction therefore cannot be dismissed as changing an unimportant accounting constant.

## 1. A two-label witness for the actual minimum certificate

At a minimum request on S, use all currently cached exact keys and currently available valid intervals. Denote their current lower and upper keys by l_i,u_i, including tie labels. If |S|=1, its label is known for free. Otherwise take a,b to be the labels with the smallest and second-smallest current lower keys.

If u_a<l_b, label a is the true minimum, certified for free. Otherwise both a,b have ambiguous order in the following strong sense.

**Witness claim:** every offline certificate of the actual minimum label for this request must read at least one of a,b if both are currently unread; if b is already exact and the test u_a<l_b fails, then it must read a.

Proof. If a is already exact, u_a=l_a<l_b by distinct tie keys, so the failed test cannot occur. Thus a is currently unread, and its current lower is exactly its cheap baseline lower. Let w be the actual minimum. If w≠a, the valid key l_a is strictly below K_w: indeed all current lower keys are ≤ their actual keys and l_a is the least among S, with distinct labels imposing strict order. An offline certificate not reading a could allow a=l_a while leaving all other true scores unchanged. It cannot force winner w. Therefore a is compulsory in this case.

If w=a and both a,b are currently unread, failing the test gives u_a>l_b (the two different labels preclude key equality). If neither is read by an offline certificate, the consistent choices a=u_a, b=l_b make a lose. Hence at least one must be read. If b is currently exact, l_b=K_b; even with b exact, the unread a could take u_a>K_b, so reading a is compulsory for every certificate. This proves the claim. It is a certificate of the actual winner, not merely a pairwise comparator assertion between two arbitrary candidates.

This proof is relative to the independent-score interval information model. If a hypothetical completions changes earlier requests too, it still disproves certification of the entire semantic transcript: either it first diverges earlier, or diverges at this request.

For maximum requests apply the same argument with the total key order reversed (reverse both endpoints and tie rule), taking the labels with largest upper keys and testing the candidate lower against the runner-up upper.

## 2. Online weighted algorithm and global guarantee

Initialize each label's credit load b_i=0 and cost c_i>0. On a minimum or maximum request, apply the free test above. If it fails, use the associated witness pair or compulsory unread label.

- If both witness labels i,j are unread, add Δ=min(c_i−b_i,c_j−b_j) to each's credit, record a pair charge Δ, and fetch every newly saturated label (load reaches its cost). Cache its true key.
- If one witness is exact and the other compulsory unread label v remains, add c_v−b_v to its credit, record a singleton charge, and fetch it.
- Recompute the minimum/maximum lower/upper ordering and repeat until the free certification succeeds.

Every paid step fetches at least one previously unread label; at most |S| can be fetched within a request. Max requests are handled by reversed order. For explicit pair comparisons and mandatory exact anchors use the earlier scheduler. All share one persistent per-query cache and load state.

Each request returns its actual exact answer. Consequently by deterministic induction the adaptive sequence of semantic requests and structural state is exactly the reference one. Pair/singleton charges are valid constraints on every offline certificate of that reference sequence, by §1 and the explicit-comparison proof. The sum Z of charges is ≤OPT_sem: each pair must have one read endpoint in a certificate and each singleton a read endpoint, and total load incident to a label never exceeds its cost. The paid weighted cost is the total saturated loads on fetched labels, at most 2Z since a pair contributes twice and a singleton once. Thus paid cost ≤2OPT_sem.

No offline computation is performed online. Minimum/maximum lower/upper keys can be maintained by ordinary cheap interval priority queues. A straightforward implementation rescans a request's intervals after a fetch; this is correct but not claimed time-optimal. The theorem measures exact reads and their weights, not queue maintenance time. If cheap intervals tighten when a mandatory anchor is exposed, all baseline records at each reference request are supplied equally to both methods and the proof applies with the intervals available at that time. Arbitrary optional-fetch-based extra geometric inference is outside the comparison theorem.

## 3. Offline semantic certificate characterization

Fix the true reference semantic request transcript. For each minimum request on S with true winner w, a score-revelation subset forces that answer exactly when it forces all key inequalities K_w<K_j for j≠w in S. Maximum requests use the reversed inequalities. The necessity and sufficiency follow immediately by the interval endpoint test on each competitor and deterministic induction on requests. Thus the earlier forced/optional-pair vertex-cover characterization applies with these **winner-only comparisons**, plus the explicit pair comparisons and compulsory anchor labels.

The important difference is that no comparisons between nonwinning labels need be certified. The optimum for semantic requests can therefore be strictly smaller than the optimum for a particular scan/heap implementation, even though both implement the same search. We do not claim that every possible semantic request schedule is equivalent; even a needless maximum-label request at a stop can make its certificate stronger. The algorithm specifies an explicit request interface so the comparator state being preserved is checkable.

## 4. Application to actual greedy and accepted-result beam search

For greedy graph search, request argmin of the current label and its outgoing neighbors (fixed tie order); stop if the current label wins. The returned argmin sequence is exactly the semantic path. An empty outgoing list yields a singleton request requiring no exact read.

For one standard accepted-result beam interface, retain SEPARATE candidate frontier F, accepted-result set A of size ≤ef, and discovered set. Request argmin F for the next candidate. When A is full, request its argmax and compare the two keys by the explicit fixed comparison to decide stopping. If continuing, remove the candidate from F and expand its neighbors in fixed order. For each unseen neighbor x:
- if |A|<ef, admit x;
- if |A|=ef, request argmax of A∪{x}. If x is the worst, reject it; otherwise admit x, remove from A the returned worst label, and append x to F.

This is exactly the usual semantic update that would compare x against the current worst accepted label and possibly remove that worst label (assuming strict total tie-key order). It does not need the internal comparison tree of the max heap. Final returned sorted order, if requested, can be produced by repeated argmin requests on the accepted labels; if only an unordered result is needed, omit this extra ordering. The stopping convention for candidate/accepted extremes is explicitly included. We do not replace F by A, and no comparison-only heap invariant is an additional required semantic output.

Thus the weighted scheduler certifies exactly the chosen beam interface's expand/admit/reject/evict/stop/output behavior. If the full-score index misses a true nearest, this scheduler misses it in precisely the same way; it does not improve intrinsic graph recall. Graph construction optimizations and hardware measurements remain separate.

## 5. Actual Euclidean low-bit family separating full comparison and semantic costs

For any n≥2, let q=(Q,0) in R² with Q=64 n². Use n loser sites

    p_j=(Q+64n,16j+4), j=1,...,n,

and a winning site w=(Q,16). All are distinct actual integer points. Use a common coarse grid step 16; the compressed approximation rounds each coordinate to nearest multiple of 16, storing actual squared norm and residual maximum absolute coordinate e as in the previous packet.

For each loser the x coordinate is already on the grid, y is rounded down by 4, so e=4. The actual residual dot with q is zero, hence the approximate score equals the actual squared score. The certified generic interval nonetheless has error radius 2 e ||q||_1=512 n². Its true score is

    f_j=4096 n²+(16j+4)².

All are positive and strictly increasing in j. The largest difference between any two losers is less than (16n+4)²≤400 n² for n≥2, strictly smaller than 512 n². Thus each loser's true score lies strictly inside every other's cheap interval. (The lower bound is positive, so clipping does not affect this.) The winning site's exact squared score is 256, its coordinates already lie on the grid so e=0 and its interval is a singleton. Every loser lower bound is >3584 n²>256.

Take the complete directed graph on these n+1 sites. Start at loser 1 and at the first state scan closed candidates in the order loser 1,2,...,n,w, using successive comparison to maintain the current minimum. At the next state w itself wins (the graph is complete) and the search terminates. The first scan's exact transcript compares loser 1 to every later loser j. Because each loser exact score lies strictly inside the other's interval, neither read alone can certify any of those comparisons; both endpoints are compelled. Thus the full comparator transcript needs all n losers read, whereas after these reads every remaining compared key is known or free. With equal unit read costs OPT_compare=n.

For the semantic minimum requests, the winning site's cheap singleton is below every loser interval, so the entire greedy path is certified with **zero reads**. In both cases the exact result is the true nearest site, the graph is genuine navigable (in fact complete), and no fabricated score table is used. This example uses the conservative per-site residual∞ bound rather than more expensive directional metadata: it establishes separation for the stated practical compressed-record model, not an unavoidable lower bound on all possible quantizers.

## 6. Independent exact controls

The companion replay checks the weighted witness scheduler on real integer Euclidean points and fixed accepted-beam/greedy requests, independently brute-forcing every label subset as a semantic certificate. It also checks all witness charges against all valid certificates, tied keys, exact recovery of full reference semantic state transitions against direct scores, and the explicit real low-bit separation family for several n. In each certificate test it expands only winner-to-competitor inequalities, not the internal comparisons of its direct implementation. The additional proof comparing the semantic and fixed scan certificates is analytic, independently controlled by these real integer-coordinate examples.

This result and the earlier anchoring error model suggest an implementation experiment: a lazy exact read cache with weighted credit, preserving only semantic extrema rather than arbitrary heap comparison traces, with separate logging of actual fetch latency, cheap interval work, metadata cost, and chosen reference recall. All current controls are exact synthetic finite data, not production ANN benchmarks.

### Replay results

Run `node A1-semantic-extreme-ann-recheck-replay.js` and compare its compact JSON. The replay contains 569,619 exact assertions. For every actual search it checks the independently implemented conventional reference (linear scans/heap semantics) for matching full structural events and returned results, as well as direct-score semantic requests. All score and coarse-code arithmetic is integer BigInt. Every candidate subset is enumerated to directly test certificate validity and verify the forced/optional description; every recorded witness charge is checked against every valid certificate.

- 64 independent adaptive mixed minimum/maximum/explicit-comparison banks: 680 requests, 1,975 winner-competitor/explicit inequalities, 98 numeric-score ties, 466 witness steps; cost 7,255 vs offline 6,807.
- 144 actual Euclidean greedy/beam runs (36 paired configurations in each absolute/anchor, origin/translated combination), 2,856 semantic requests (1,112 min, 1,224 max, 520 explicit comparisons), 6,336 winner/competitor inequalities, 728 expanded vertices and 896 admission decisions. Each combination has exactly the same conventional reference expansion/return/admission trace.
- On the same 36 configurations as the prior full-comparator package, semantic cert absolute origin costs 276 reads/weighted 2,914 (previous 297/3,140); anchor origin costs 275/2,742 (previous 289/2,928); shifted absolute costs 351/3,522 (previous 357/3,544). Anchor origin and large common shift have exactly identical read lists and weights. This is synthetic exact cost accounting, not wall-clock or a guarantee every request order improves reads. Semantic certificate optimum per these settings is 2,808 / 2,707 / 3,496, respectively.
- The five genuine separation banks n=2,3,5,8,10 independently replay complete-graph greedy with the actual low-bit compressed scores, verifying two semantic requests at zero reads, vs the conventional scan certificate cost exactly n. Two equal-cost single-extreme tight examples have online cost 2 vs optimum 1. Two deliberately disconnected graphs retain the reference's incorrect global nearest output, verifying scope.

Compact bank arrays in the data file use order: total requests, numeric-score ties, minimum requests, maximum requests, explicit comparisons, winner/competitor inequalities, free requests, witness steps, expansions, admissions, paid cost, total dual charges, offline optimum, read count, valid certificate count, optional-edge count. Physical banks also include actual read label lists and returned labels.
