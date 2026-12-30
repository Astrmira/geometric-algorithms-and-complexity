# Genuine high-source-girth near-incumbent obstruction to old1 near-maximum matching closure

Pure finite ordinary signed exact-five OR3 sources. Frozen 2026-12-27. This strengthens the short-girth all-maximum obstruction and the separate all-bad seed trap. There are **no chosen-head pins on bad rows** in the present result. We obtain a real high-girth obstruction to near-maximum matching restrictions on old1 rows alone, even allowing arbitrary partial matchings, some violated restrictions, and a near incumbent. The original source is elementary exact YES. This is not a fixedgap NO source or algorithmic lower bound.

## Theorem

For all sufficiently large integers t, let n=3t, m=5t, and G=2 floor(log_2 t/40). Choose an integer h=h(t) with h<=t/10 and h/(t/G) tending to infinity. For instance h=floor(t/sqrt(log t)) for large t satisfies these conditions; so does h=floor(eta t) for any fixed 0<eta<1/10. There are connected actual proper signed balanced exact-five sources of n labels and m rows, actual source incidence girth at least G, and an incumbent word w=0 with precisely h failed rows, satisfying all the following.

The old1 rows (exactly one true literal at w) number n. Their actual false-head graph is a simple 2-regular bipartite graph on n old1 rows and n labels, hence maximum matching size n. Fix any actual partial matching M of its edges of size n-s. For each matched old1 row with owner v and chosen actual false head u, consider the optional stronger implication x_v -> x_u, where x is the flip word relative to w. Let k=k(M,x) be the number of these implications violated by a proposed word x. Then there is a sufficiently small absolute constant a>0 such that, for every actual M and every Boolean x with
       s+k <= K = floor(a h / ln(e n/h)),
the actual number U(x) of failed **original rows** obeys
       U(x) >= h/4000.
In particular no original exact target can lie in the union of these near-maximum / small-violation matching domains. Every true exact target must have s+k>K relative to every such old1 matching. For fixed arbitrarily small h/t=eta the lower is Omega_eta(h); for h/n tending to zero, the proved scale is Omega(h/ln(e n/h)), not generally Omega(h).

There is nevertheless an explicit original exact target: set two of three types all 1 and the remaining type all 0. This is an existence construction via a probabilistic final two-layer choice plus a deterministic high-girth repair. It does not presume target labels as input to a solver, and no individual finite fixture is claimed constructed or measured.

## 1. Actual old1 graph, real source incidence girth

There are t actual variables in each of three types A,B,C, treated cyclically. For each actual variable v introduce a distinct old1 row
       (not v) OR P(v) OR Q(v),
where P is a permutation sending A to B, B to C, C to A and Q sends A to C, C to B, B to A. Each type pool is a bijection. The three row literals have distinct types. Choose P as one Hamiltonian directed permutation on the n labels, e.g. P(A_i)=B_i, P(B_i)=C_i, P(C_i)=A_{i+1}. Initially put in the actual owner and P-head incidence edges. These form one alternating cycle of length 2n through every label and old1 row.

Complete the three Q-head pools with the far-pool completion lemma proved in
 B2-native-source-balanced-exact5-actual-designated-majority-extra-slot-mincost-Hall-deficit-upper-and-fixed-safety-Hamiltonian-loggirth-obstruction-proof-20261227.md.
For clarity: in a pending bijection pool of t slots on each shore, greedily join a remote unmatched pair. When few remain, take an existing same-pool edge c-d with endpoints remote from unmatched a,b; replace c-d by a-d,c-b. A cycle with one new edge would have a long old path; a cycle with both has old paths either between remote a,c and b,d or between a,b and c,d, the latter c-to-d path having length at least G-1 after deletion of its prior edge. Thus no cycle shorter than G is created. Maximum degree at most 5 suffices for radius-G ball bound B=1+5 sum_{j=0}^{G-1}4^j. For the present G, t>4B+4 for large t, so there is ample same-pool room. The initial Hamiltonian incidence cycle has length 2n>=G. All three pools preserve actual girth at least G. No edges of the owner/P pools are altered. The completed old1 graph remains connected. Every actual label occurs once as negative owner and twice as positive head (one P, one Q).

At the incumbent w=0 these n old1 rows have one true negative owner, two false positive heads. Their false-head graph is obtained by removing each row's owner incidence. Each old1 row has degree two, and each actual label has degree two (one P-head and one Q-head). It is therefore a disjoint union of even cycles. Every such cycle is also a cycle in the actual old1 incidence graph, so its length is at least G. There are at most 2n/G such bipartite connected components, and each has precisely two perfect matchings. In particular old1 maximum matching size is n. This uses actual false edge identities, not a projected multigraph with hidden edges.

## 2. Counting all partial matching domains and near-closed words

Fix an integer s>=0. For a real partial false-head matching of size n-s, choose its s unmatched actual old1 rows and its s unmatched actual labels. On the induced remaining graph, every connected component is a path, an isolated vertex, or a complete residual cycle of the original 2-regular graph. A path has at most one perfect matching (when the number of vertices permits it), an isolated vertex prevents perfection, a cycle has two. The number of residual cycles is at most the original number 2n/G. Therefore
      # actual M of size n-s <= binom(n,s)^2 * 2^(2n/G).
This is an upper bound even if some pairs of unmatched subsets are infeasible. It counts **all** partial matchings, not just restrictions of an original perfect matching.

For a fixed M turn each selected (old1 owner row v,head u) into the actual directed arc v->u on the labels. Each label has outdegree <=1 (one owned old1 row) and indegree <=1 (true matching). Thus there are directed paths, including isolated labels, and directed cycles. There are exactly s path components: a cycle contributes equal vertices and arcs, and a path contributes one more vertex than arcs, while the whole graph has n vertices and n-s arcs. Every directed cycle of length ell uses ell distinct owners, ell distinct old1 rows and ell distinct actual labels, so it is an actual incidence cycle of length 2ell using owner/head pairs. Hence ell>=G/2, number of directed cycles <=2n/G. The arc endpoints have different types.

For a Boolean flip word x, a 1->0 transition along an arc is exactly a violated selected matching implication. If there are k such transitions, the number of 0->1 transitions is at most k+s: on each directed cycle the numbers are equal; on a directed path their difference is at most one, telescoping between its end and start bits. Therefore the total number of transitions is at most 2k+s. Choosing a start bit for each path and a representative bit for each cycle and naming the transition arc set determines the whole word. Some choices are inconsistent on cycles, which only overcounts. There are at most
       2^(s+2n/G) * sum_{j=0}^{2k+s} binom(n,j)
words for this M with at most k violations. These are actual Boolean words, including all possible near-closed assignments, with no bad-root pin.

Consequently the total number of pairs (M,x) with s+k<=K is at most
       (K+1) * 2^(K+4n/G) * binom(n,K)^2 * sum_{j=0}^{2K} binom(n,j),
for K<=n/4. We sum possible s, use k<=K-s, and bound each factor monotonically by its largest listed cutoff. This overcounts a word from different matchings, harmless for union bounds. Standard elementary binomial bounds binom(n,r)<= (e n/r)^r and monotonicity up to n/2 give its log at most
       4 K ln(e n/K) + K ln 2 + (4n/G) ln 2 + O(ln n).
For K=0 omit the zero entropy terms. For K=floor(a h/L) with L=ln(e n/h)>=1 and small a, the function x ln(e n/x) is increasing on [0,n], so
       K ln(e n/K) <= (a h/L)(L+ln(L/a))
                    <= a h (2+ln(1/a)).
Here ln L/L<=1 and 1/L<=1. The term n/G=o(h) by hypothesis. Thus for any desired absolute c>0, choose a>0 sufficiently small, independently of t and h, such that the displayed log is at most c h for all sufficiently large t. This is the precise entropy price used below, not an enumeration procedure.

## 3. Type balance for a near-closed word

Let X_i be the number of x=1 labels of type i, Y_i=t-X_i. For a partial matching M, among the outgoing arcs from X_i labels, at most s labels have no outgoing arc, at most k outgoing arcs go to a zero label, and all remaining selected head labels are distinct members of X in the other two types. Thus
       X_i <= X_j+X_l+s+k.
Similarly at most k+s arcs go 0->1, so
       Y_i <= Y_j+Y_l+2s+k.
These actual count inequalities include missing selected edges and do not require M extend to a perfect matching.

If 2s+k<=t/10, then either every X_i>=t/5 or every Y_i>=t/5. Suppose otherwise, so X_i<t/5 and Y_j<t/5 for some i,j. They must be distinct. Then X_j>4t/5 and the X inequality implies X_l>3t/5-(s+k), hence Y_l<2t/5+s+k. But Y_i>4t/5 and its Y inequality implies
       Y_i <= Y_j+Y_l+2s+k < 3t/5+3s+2k.
Using instead the common upper slack d=2s+k gives the slightly coarser, simple bound Y_i<3t/5+2d. This contradicts Y_i>4t/5 when d<=t/10. (The first tighter expression is not needed.) For K=floor(a h/L) with a sufficiently small and h<=t/10, d<=2K<=t/10. Thus the dichotomy applies to every pair counted in Section 2.

The dichotomy is not a claim that the word is constant by type. It only guarantees a linear density of one polarity in all three types. It remains true for words having nonzero violations, with the explicit slack.

## 4. Random actual extra layers, planted exact target, incumbent defect

Append two actual layers of t rows each, each row one variable of each type; for each of the two layers independently choose independent uniform bijections from row positions to variables of type A, type B, type C. Each label appears once in each layer, so it gains precisely two actual occurrences. The first layer has its first h predeclared row IDs all positive, and its other t-h rows all negative. The second layer has all t rows all negative.

Under the incumbent w=0, all the first h designated positive rows and only these rows are bad; the n fixed old1 rows remain old1, all other new rows are old3. Every label gets a negative occurrence in the second layer, and either positive or negative in the first. Combined with its previous 2 positive +1 negative actual occurrences, its final sign counts are either 3 positive / 2 negative or 2 positive / 3 negative. Both are exactly balanced exact-five. We do not assume a common majority sign. All row scopes contain three distinct actual types (proper). Original exact target with any two types 1, the other 0: in every old1 row, if the owner is 0 its negative literal is true; if it is 1, one of its two positive heads in the other types is 1. Every all-positive row has a true label, every all-negative row has a true negative literal. This remains valid after any type-preserving extension or repair. The result is a true original YES family.

Fix any (M,x) in the low s+k regime. By Section 3 either Y or X has at least t/5 labels in every type. If Y does, inspect the first h all-positive row positions in the first random layer; they are all false when their three labels lie in Y. Otherwise inspect the first h row positions of the second all-negative layer; they are all false when their three labels lie in X. These h positions are predeclared, independent of the word. Reveal the three assigned labels sequentially by row, not revealing other rows. Given all prior revealed assignments, each type has at least t/5-(h-1)>=t/10 still-eligible desired labels among its unused pool of at most t. The three type permutations are independent conditional on their own prior revelations. Therefore at each inspected row, conditional on the complete past, the probability of a failed row is at least p=(1/10)^3=1/1000. This is valid sampling without replacement; no independence of the failure indicators is assumed.

Let I_j indicate failure on the inspected position and S=sum_j I_j. For the past filtration,
       E[exp(-I_j)|past] <= 1-p(1-exp(-1)).
Iterate this inequality using conditional expectation:
       E exp(-S) <= (1-p(1-exp(-1)))^h.
Markov gives
       Pr[S<p h/2] <= exp(p h/2) (1-p(1-exp(-1)))^h
                    <= exp(-c0 h),
where c0=p(1-exp(-1)-1/2)>0. Hence for this fixed pair the actual number of failed rows over its selected inspected layer is at least h/2000 except with probability exp(-c0 h).

Apply Section 2 with c=c0/2, choosing the absolute a small enough once so its entropy bound is <=c0 h/2. Union bound over the complete finite set of (M,x) pairs determined by the fixed old1 graph, independently of the new layers. With probability at least 1-exp(-c0 h/2), every such pair has actual U(x)>=h/2000 in the completed source BEFORE girth repair. Old1 failures can only increase that count. No maximum matching of the full low-row graph is assumed here, and no bad-root witness is enforced. The assertion covers the old1-only near-maximum closure domains.

## 5. Uniform short-cycle bound and actual far repair preserving old1

The connected old1 incidence graph is fixed and has girth at least G. The added two layers contribute six independent random type-permutation pools. Every cycle shorter than G in the full actual graph contains at least one edge of these newly added pools, since no such cycle exists in the old1 graph.

We bound the expected number of simple cycles of length r<G by oriented actual port walks. Label the incident ports at every actual vertex by its fixed owner/P/Q or new-layer/type slot; maximum degree is 5. Every such simple cycle can be rotated/oriented to start at some actual vertex and use an added random-pool edge as its final step. There are at most (n+m)5^r=8t*5^r possible choices of starting vertex and port sequence; invalid walks are harmless. Traverse its first r-1 steps, revealing a random pool pairing only when queried. For a candidate simple cycle, the path is simple until its last closing step. The final random-pool pairing is unrevealed at its endpoints: a previous traversal exposing either same-pool endpoint would have already used that precise incident edge, which would repeat a vertex or use the first/last or preceding/last same edge, not a simple cycle. Conditional on the current valid path history, the remaining entries of each independent uniform permutation are uniform among unused partners. At most r-1 entries of that pool have been exposed. The conditional probability of the specified last step closing to the start is therefore at most 1/(t-r). If the path or slot is invalid, count zero. This yields
       E[# simple cycles of length <G] <= sum_{r<G} 8t*5^r/(t-r) = O(5^G).
We only need an upper bound; rotations may count a cycle more than once. With G=2 floor(log_2 t/40), 5^G <= t^(log_2(5)/20)=o(t^(1/3)). By Markov, with probability 1-o(1) the number of such cycles is at most t^(1/3). Together with the preceding exponentially high probability event, for large t there is a choice of the two added layers satisfying both conclusions. This argument is a uniform raw actual cycle estimate: it makes no random assumption about the fixed old1 graph.

Now deterministically repair that choice without touching any old1 edge. If a short actual cycle remains, choose an added pool edge a-b on it, where a is a row and b a variable. Select another edge c-d in the SAME added type-layer pool whose endpoints are at distance greater than G from both a and b in the current graph, and such that c-d belongs to no current cycle of length <G. There are t disjoint edges in this pool. At most 2B meet the union of the radius-G balls around a,b (B as in Section 1, O(4^G)=o(t)); at most G*t^(1/3)=o(t) actual edges lie on any current short cycle, as long as the count has not increased. Therefore such a c-d exists. Delete a-b,c-d and add a-d,c-b. The result remains a type-layer bijection. No new short cycle is created:
- a cycle containing exactly one new edge would need a remote old path, which cannot have length below G;
- a cycle using both new edges separates into two old paths after removing them, joining (a,c),(b,d) or (a,b),(c,d). In the first case endpoints are remote. In the latter case the old path joining c,d, after their old edge was removed, has length at least G-1 since c-d belonged to no prior short cycle. In either case the total cycle cannot be shorter than G.
This also forbids creating parallel incidence edges. The chosen old short cycle is destroyed, and the number strictly decreases. After at most t^(1/3) such actual same-pool switches there is no short cycle. All old1 incidence edges remain untouched, so every previously counted partial matching domain is exactly the same, not merely isomorphic. The old1 graph connects all original labels and rows; each added row attaches to three labels, hence the repaired full source is connected. All labels still have one occurrence per added layer; the second layer is all-negative, and the first's sign depends on the receiving row, so even a swap between different sign rows retains each label's balanced 2/3 polarity count. Original type exact targets remain true and exactly the predeclared h first-layer positive rows are initially bad.

Each repair changes at most two actual row scopes in one added layer. Thus on ANY fixed Boolean word, regardless of target or matching, the failure count decreases by at most two per switch. The total possible loss in the pre-repair gap is at most 2t^(1/3)=o(h), since h≫t/G. Therefore for all sufficiently large t, simultaneously for every pair with s+k<=K, the repaired actual U is >=h/2000-2t^(1/3)>=h/4000. Full actual incidence girth is at least G, so source Berge girth at least G/2=Omega(log t). This proves the theorem.

## 6. Scope, relation to previous controls, and limits

1. If s=k=0, the result excludes **every** maximum old1-only matching-closed word at actual defect below h/4000, even without seeding any chosen head at a bad row. It is strictly stronger in that respect than the all-bad matching pin counterexample. All selected old1 restrictions are real sufficient implications, not original necessities.
2. Positive h can be an arbitrarily small fixed fraction of n, giving a genuine fixed positive error threshold within the restricted domains. Or h can grow like t/sqrt(log t), making the incumbent asymptotically near exact and still requiring a diverging budget of omitted or violated selected restrictions to reach original exact. We do not claim Omega(h) violations for vanishing h/n: only the proved entropy scale h/ln(e n/h).
3. The theorem concerns the graph of old1 rows alone. Including goal old0 rows in the full low graph changes its matching family, and their chosen heads are not restricted here. A maximum matching of that enlarged graph could omit h old1 edges while keeping all goals matched; such s may exceed our lower-bound budget. Therefore the theorem does not exclude every full low-graph matching choice or a single-root no-loss repair. It excludes the stated near-maximum old1 matching/release domains, and no broader matching algorithm claim is made.
4. The source itself has elementary exact targets and is not a true fixedgap NO. This is a structural scope obstruction, not a lower bound on general computation or a proof against NP inclusion. The construction is pure mathematics with a standard finite probability argument and explicit physical cycle repair; there is no numerical stock search. An independent proof audit is requested before aggregating this into root's conclusions.
