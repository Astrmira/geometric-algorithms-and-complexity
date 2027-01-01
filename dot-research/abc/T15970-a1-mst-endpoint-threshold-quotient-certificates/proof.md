# Endpoint-row certificates and tolerance quotient sparsity

## Scope and relation to earlier A3 results
This is an exact site-to-site navigation diagnostic for finite symmetric positive dissimilarities, including metrics and Euclidean stocks. The previously frozen all-MST multiplicity-two theorem is strengthened by reducing its hypotheses to only MST endpoint rows; the tolerance quotient and failure-count inequalities are new extensions. It does not guarantee an arbitrary external query's progress, HNSW recall, or bounded query time. Prior T11175 has a stronger defect count for the relative-neighborhood base, and is not superseded.

Let X be n≥1 labels, d(x,x)=0 and d(x,y)=d(y,x)>0 for distinct labels. No triangle inequality is needed. An undirected graph G supplies strict progress for an ordered row (s,t) if a neighbor v of s has d(v,t)<d(s,t). Fix a tolerance τ≥0. Let Pτ partition X into the connected components of the complete threshold graph with edges d≤τ; write c=|Pτ|. Let Gτ be the multigraph induced by G's crossing edges on Pτ, retaining the original edge identities and distance weights. Parallel edges are not identified. Edges internal to Pτ are discarded. Select any complete-graph minimum spanning tree T, and let Tτ be its edges of length >τ, so Tτ is a spanning tree on Pτ and |Tτ|=c−1. Equivalently select any minimum spanning tree of the complete multigraph on Pτ (individual original edges across parts, with their true weights).

For the 2(c−1) ordered endpoint rows of Tτ, let Fτ be the number without strict progress in G. Let mτ=|Tτ\Gτ|, and let bτ=|Gτ|−c+1, a signed surplus (negative if a disconnected crossing graph has too few edges).

**Theorem 1.** For every G, mτ≤bτ+Fτ and |Gτ\Tτ|≤2bτ+Fτ. Buying each absent Tτ edge with one or both failed endpoint rows makes Fτ zero; this uses at most Fτ new edges.

**Theorem 2.** If Fτ=0 then Gτ is connected and bτ is its cycle rank. For every nonnegative nondecreasing function φ on positive distances and every minimum spanning tree S* of Gτ,

    Σ[e∈Gτ\Tτ] φ(d(e)) ≤ 2 Σ[e∈Gτ\S*] φ(d(e)).

In particular the number of missing tree edges is ≤bτ and the number of off-tree crossing edges is ≤2bτ. For τ=0 this gives the entire earlier multiplicity-two statement under only the 2(n−1) T endpoint rows, not all n(n−1). Different choices of T, including ties, are permitted.

**Corollary.** Full tolerance navigation (all ordered rows d(s,t)>τ) implies Fτ=0. This property itself does not require G to be connected: only the threshold quotient is guaranteed connected.

## Proof
Every MST of a finite weighted multigraph is the output of some Kruskal tie order, by ordering the selected tree edges before the other edges of each weight. This follows because a non-tree edge has all weights on its unique tree path ≤ its own weight; after the selected tree edges at its weight have been accepted, it therefore closes a cycle. Consequently, start Kruskal with components Pτ and process Tτ in such a tie order. All accepted edges before an event have weight ≤ the event's weight; all complete pairs of weight strictly less than the event have their endpoints in one current component. The latter holds because Kruskal has finished every smaller weight, and its forest spans each smaller-weight component. This remains valid when some equal-weight edges were already processed.

At event e=ab of weight w>τ, two current parts A containing a and B containing b merge. Every strict witness u for row (a,b) must belong to B, since d(u,b)<w. Every strict witness v for (b,a) belongs to A. Both associated graph edges au,bv cross between A and B. If e is absent and both rows satisfied, these two witness edges are distinct: their equality would imply u=b and v=a, hence e is present. If e is present, both rows are automatically satisfied.

Assign every Gτ edge to the unique event joining its two endpoints' current components. This partitions Gτ into event inventories. At a present Tτ edge event, at least one edge is in its inventory. At an absent event with f_e failed endpoint rows (0,1,2), at least 2−f_e edges are there, because every satisfied direction supplies a witness and the two, when present, are distinct. Thus

    |Gτ| ≥ (c−1−mτ)+2mτ−Σ_e f_e = c−1+mτ−Fτ.

Subtract c−1 to obtain the first bound. The second follows from |Gτ\Tτ|=bτ+mτ. If any row of e fails, e must be absent; buying e satisfies both its rows, and cannot erase any witness of another row. This proves Theorem 1, including disconnected graphs, c=1, arbitrary ties, and τ=0.

When Fτ=0, construct S by selecting e if present at its event, otherwise choosing the cheaper (in true distance) of two witnesses au,bv. This is a spanning tree of Gτ by merge induction, even if G is disconnected on original labels. Each selected off-Tτ edge h∈S\Tτ has a distinct partner k in its event inventory with d(h)≤d(k). The partner lies in Gτ\S; it cannot be selected at a different event. Also S contains every present Tτ edge, so the off-Tτ crossing edges are the disjoint union S\Tτ and Gτ\S. Nonnegativity and monotonicity give

    Σ_(Gτ\Tτ) φ ≤ Σ_(Gτ\S) φ + Σ_(partners) φ ≤2 Σ_(Gτ\S) φ.

For any weighted spanning tree S* minimizing the true distances, Kruskal's rank property yields |{e∈S*:d(e)<x}|≥|{e∈S:d(e)<x}| for every real x (the maximal forest of all edges below x has that size). Hence |{e∈S*:d(e)≥x}|≤|{e∈S:d(e)≥x}|. Complementing inside Gτ reverses this inequality. Writing φ on the finitely many occurring distances as its first nonnegative value plus step increments proves Σ_(Gτ\S)φ≤Σ_(Gτ\S*)φ. This proves Theorem 2.

Full tolerance navigation includes all Tτ endpoint rows because their distances exceed τ, proving the corollary. Alternatively, strict descent of the finite distance to a target eventually reaches some within-τ vertex in its threshold component, so the crossing quotient is connected.

## Sharpness and scope
Consider four Euclidean sites P=((0,0),(2,0),(2,1),(0,1)), tolerance one in ordinary Euclidean distance (or squared distance with the same threshold), and G containing only diagonals (0,2),(1,3). The threshold parts are the left and right pairs. For every target at distance >1, the unique G-neighbor is either the target or in its vertical pair, hence strictly closer. G has two components. The quotient has two parallel original diagonal edges of length √5, whereas a complete Tτ consists of one horizontal edge of length 2. Thus mτ=1=bτ, Gτ\Tτ has two edges, and any quotient MST leaves precisely one diagonal. Multiplicity two is exactly attained for φ=1 and any φ positive at √5. This factor has no relation to ANN latency.

The endpoint-only certificate really is weaker than full navigation, even on Euclidean sites. Let p=(0,0), q=(600,0), z=(200,12), t=(450,−6000), and G=pz,zq,qt. This is the complete Euclidean MST: lengths are strictly ordered pz<qz<pq<qt<pt<zt. Every MST endpoint row is supplied directly, but p cannot progress to target t (its sole neighbor z is farther than p). This also shows why the result is diagnostic, not a substitute for query-sensitive true navigation.

## Native control
The exact Python verifier uses positive integer symmetric dissimilarities, true ℓ1 metric stocks, shortest-path metrics, and squared Euclidean fixtures. It audits each merge inventory, actual strict witness identities, independent spanning-tree and threshold comparisons, and every failure-count perturbation, without floating point. It uses multiple tie orders. Replay has 724 runs, 608 endpoint-certified, 355 failed endpoint rows, 4,162 threshold components, 6,619 crossing edge occurrences, 3,438 merge events, 3,623 monotone threshold controls, and 724 failure-count comparisons. Original disconnected rectangle and Euclidean endpoint-only counterexample are both explicitly included.
