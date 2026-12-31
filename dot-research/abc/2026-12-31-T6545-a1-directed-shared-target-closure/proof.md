# A1: compressed directed separator closure, shared exact target minima, and a storage/query bridge

## 1. Statement and relationship to the portal theorem

Let D_0 be an original directed graph on n actual labels, with E_0 original arcs and symmetrization H. Assume H has a recursive balanced vertex-separator hierarchy of maximum home depth h=O(log(n+1)) (such as the hereditary separator hierarchy of the shared-portal ANN graph). Scores of the actual labels may depend on a query. We construct a **directed** separator closure G_D with:
* exactly the original-label best-neighbor greedy semantics, O(h+1) worst strict hops for every fixed score assignment, and all original D_0 arcs retained;
* an implicit adjacency representation using O(n+E_0(h+1)) target-list entries and row pointers, without explicitly storing the potentially much larger directed closure;
* each original source x's row is the union, minus itself, of at most 1+deg_out,D0(x) h static shared target sets. This depends on ORIGINAL OUTdegree, not on indegree or on the augmented degree.

For the shared-portal Euclidean λ-sink base (fixed d,λ), E_0=O(n) and deg_out,D0=O_{d,λ}(1); therefore the compressed representation is O_{d,λ}(n log(n+1)) space, actual greedy hops O_{d,λ}(log(n+1)), and each row needs at most O_{d,λ}(log(n+1)) shared-set minimum queries. Best neighbor is computed **exactly**, not approximately, even though the final guaranteed answer is λ-nearest. These conclusions are independent of aspect.

Below we also give a precise comparison/query-time bridge: in the plane, standard exact Voronoi point location on each shared target set gives O_{λ}(log³(n+2)) worst geometric arithmetic comparisons/time for the full greedy route with linear-in-target-volume index space. In higher fixed dimensions, exact linear/near-linear-space range reporting on lifted target sets combined with a certified small sample gives deterministic sublinear polynomial-in-n query time (or a fresh-sample expected variant, always exact at each row). The compressed graph is a structural alternative, not a claim to beat a direct global ANN index or a practical benchmark.

## 2. Directed target-set closure and confinement

For clarity, use the hierarchy on UNDIRECTED H. In each connected induced region R, its separator is S_R, all labels of S_R have home R and depth d(R). Every original directed edge joins labels with the same home or comparable home regions along one ancestor chain: this follows from the separation by deleting ancestors in H. Define two kinds of OLD outside boundary labels, using only original D_0:
    I_R={u∉R: there is an original arc u→v with v∈R},
    O_R={v∉R: there is an original arc u→v with u∈R}.
All labels in I_R and O_R have strictly ancestral homes. Their cardinalities are permitted to differ. Put the target set
    T_R=S_R ∪ O_R.
For every region add every directed arc from S_R∪I_R to T_R, except self loops. This is the entire definition of G_D.

Every original arc u→v is retained:
* same home: S_R clique emits it;
* u earlier than v: u∈I_{R(v)} and v∈S_{R(v)};
* u later than v: u∈S_{R(u)} and v∈O_{R(u)}.
Homes cannot be incomparable. No artificial or duplicated label is created.

There are two further facts.

**Ancestry:** for an added edge x→v with d(v)>d(x), x∈I_{R(v)}. Its generating region T has both endpoint homes on one ancestor chain; x cannot be in S_T (then no deeper target is possible), hence x∈I_T. This supplies an original directed arc from x into T⊆R(v), giving x∈I_{R(v)}. If d(v)=d(x), the endpoint homes are identical, since they are depth-equal homes on the same ancestor chain.

**Physical outgoing confinement:** if x∈R and an added edge x→y has y∉R, then y∈O_R. Any generating region T is contained in R, because x belongs either to S_T or to I_T with home ancestral to T and inside R. Its target y must therefore be in O_T (not S_T⊆R). The original directed arc witnessing y∈O_T has its source in T⊆R, proving y∈O_R. Thus adding arcs does not introduce an escape from R except through its original OUT-target labels. This does not rely on an undirected boundary bound or on the chosen separator geometry.

## 3. True best-neighbor path theorem

Assign fixed scores f to actual labels (lower is better). Choose any globally best outgoing neighbor v of current x if f(v)<f(x); otherwise terminate. If d(v)<d(x), home depth decreases (ascent).

If a move x→v instead has d(v)≥d(x), let R=R(v). By §2 the source x belongs to S_R (equal depth) or I_R (strictly deeper target). In either case the current outgoing row offered every actual label of T_R other than x. Because v was chosen best, no other label in T_R has score strictly below f(v), and x itself is worse. After departing v every later step has STRICTLY smaller score than f(v), so every other T_R label is unavailable, including equal-score ties. Physical outgoing confinement shows the remaining route cannot leave R except through one of the unavailable O_R⊆T_R labels. Its next label must therefore be in R\S_R and strictly deeper. The argument repeats recursively.

Hence every strict best path has decreasing home depths, at most one equal-depth move, and thereafter increasing depths. It has at most 2h+1 moves. This is independent of f, and of best-neighbor ties. The closure retains D_0, so every G_D sink is a D_0 sink. In the application portal-sink.md proves all D_0 sinks λ-good for physical squared Euclidean scores. This proves the claimed hop and terminal guarantees. Merely approximately choosing the row's minimum would NOT justify this argument; we do not do that.

For completeness the same earlier ancestor-boundary charge also bounds the explicit closure: edges I_R→O_R have already been emitted by ancestor regions:
* if u∈I_R and v∈O_R have same home, its S clique emitted u→v;
* if u earlier, its original arc into R⊆R(v) puts u in I_{R(v)}, so that region emits u→v;
* if u later, the original arc from R⊆R(u) into v puts v in O_{R(u)}, so that region emits u→v.
The distinct directed arc count is therefore bounded by ∑_R [s_R(s_R−1)+s_R|I_R|+s_R|O_R|]. With bounded original outdegree and hereditary separator exponent σ, the outgoing/incoming geometric chain charge in closure.md applies to these exact directed counts and gives O(n^{1+σ²}) explicit arcs. However the new representation below does not need to construct these arcs or use that polynomial count at all.

## 4. Exact row factorization with O(n+E_0 h) shared storage

Store each T_R only once. For each source x, store pointers to those T_R with x∈S_R∪I_R. The union of the pointed target sets (removing x) is EXACTLY its outgoing row by construction, not a superset. The home target-set pointer occurs once.

There is an equivalent independent pointer enumeration: for each original directed arc x→y with home of y a STRICT descendant of home of x, add the T_R pointers on the ancestor path from R(y) upward, stopping just BEFORE R(x); arcs to the same or earlier home add no descendant pointers. Indeed a region R meets x∈I_R exactly when an original outgoing arc from x enters it while x is not inside. The home of that arc's target is in R's subtree, and R is a proper descendant of x's home. This is precisely the listed path; conversely every region on it contains the target but not the source. Merge duplicate pointers. Thus the number of pointers for x is ≤1+h·deg_out,D0(x). Summing gives ≤n+hE_0, even with arbitrary original individual degrees. No incoming original arcs are needed to regenerate these pointers.

Total shared target-set entries also satisfy
    sum_R |T_R| = n + sum_R |O_R| ≤ n+hE_0.
To see it, each member of O_R is witnessed by at least one original arc x→y whose source is in R and target is not. A given original arc can be a witness only along the chain of regions containing its source, and never at the root; there are at most h such regions. Counting witnesses with multiplicity therefore bounds the entry sum. The hierarchy itself has ≤n regions since every separator is nonempty. Overall storage (including original sparse arcs, home map and actual labels, at fixed dimension) is O(n+E_0(h+1)) words. One can generate pointers on demand from original outgoing arcs and parent/home map instead of storing them, but the stated bound allows storing them explicitly.

For a fixed query, obtain one actual exact minimum for each pointed T_R, compare these minima and the current label's actual score, and move only if one is strictly better. A T_R may itself contain current label x; this is harmless, since including x cannot hide a strictly better candidate. If all candidate minima are ≥f(x), the row truly has no strict improving label. If some are better, the least such score is EXACTLY a strict best-neighbor score and its label belongs to the physical row. Therefore the procedure has the original graph semantics, without counting a pointer traversal as a greedy hop.

Cache each T_R's result for the duration of a query, because the target set and q are unchanged. If original max outdegree is B, every greedy path (including terminal check) makes at most
    (2h+2)(1+Bh)=O(B(h+1)^2)
shared-set requests and no more distinct exact set-minimum computations. Pointer processing costs the same order. The union of all distinct visited sets has total entry multiplicity at most n+hE_0=O(B n(h+1)). When using direct score scans, an additional per-query label-distance cache can avoid evaluating any actual site more than once, but still may need linear n evaluations and multiple membership reads; sublinear guaranteed bounds require extra structures as below.

This storage theorem also applies to ANY original sparse directed graph with such a hierarchy when E_0=O(n), even without bounded outdegree: for example the bidirected strong planar Voronoi graph. It then gives the same O(n log n) implicit representation and O(log n) exact-nearest hops, but its row pointer count depends on its potentially large original outdegree. Do NOT infer the following polylogarithmic full-query bound for that high-degree exact-planar base. For the λ-portal planar base original outdegree IS uniformly bounded.

## 5. Exact row minimum in the plane (worst-case query bound)

Each T_R is a static finite actual planar point stock. Its Voronoi subdivision has O(k) complexity for k=|T_R| distinct labels, with one nearest-label cell per site; a query on a cell boundary may choose any incident nearest label. Classical planar point location in a subdivision gives O(k) space and O(log(k+1)) worst point-location arithmetic/geometric predicate cost. The construction may use the standard O(k log(k+1)) plane Voronoi algorithm; the point-location structure takes linear storage and linear time from the subdivision in the classical model. References: M. I. Shamos and D. Hoey, “Closest-Point Problems”, FOCS 1975, [primary paper](https://euro.ecom.cmu.edu/people/faculty/mshamos/1975ClosestPoint.pdf); D. G. Kirkpatrick, “Optimal Search in Planar Subdivisions”, SIAM J. Comput. 12(1), 28–35 (1983), [DOI](https://doi.org/10.1137/0212002). Use a point-location implementation admitting the unbounded cells and resolving exact boundary predicates; any incident cell is valid for the row minimum. Trivial singletons are direct.

Building one such independent index on every T_R uses O(n+hE_0) total space and O((n+hE_0)log(n+1)) aggregate index-preprocessing arithmetic after the shared sets have been formed. For fixed λ in the plane, B=O_λ(1), h=O_λ(log n), so each query route computes at most O_λ(log²(n+2)) region minima (including the terminal row), each in O(log(n+2)), giving
    O_λ(log³(n+2))
worst geometric arithmetic/comparison cost with O_λ(n log(n+1)) index/representation space and O(log n) actual greedy hops. This is not a claim of improved planar nearest-neighbor asymptotics over direct global Voronoi lookup, which is faster; it establishes a strict graph-respecting query guarantee for this compressed graph. No randomized row-min tie assumption is needed.

## 6. Exact row minima in higher fixed dimension via a certified sample and strict reporting

This section gives another concrete theoretical bridge, not an efficient implementation of a range-reporting data structure. Let T be an arbitrary static k-label target set in physical dimension d≥3, and D=d+1. Lift p→(p,||p||²)∈R^D. The order of actual squared distances to q is exactly the order of the linear score
    F_q(p)=||p||²−2q·p.
Thus a STRICT better-than-threshold set is an OPEN affine halfspace range of these lifted labels. We must report strictly lower scores, not all equal-score boundary labels (there can be many real ties). This lifting is exact in real arithmetic, not a projection approximation.

**Certified sample for every query.** Put t=ceil(sqrt k). There exists a subset W⊆T of size at most min{k,ceil((D+3)√k log(k+1))} meeting every open affine halfspace range of the lifted stock with ≥t labels. Here is an elementary simultaneous proof. The number of distinct such traces is ≤(k+1)^{D+1}: in the D+1 dimensional coefficient space of affine linear forms, the k input labels define k hyperplanes; the number of full cells is at most ∑_{i≤D+1} binom(k,i) by the hyperplane arrangement recurrence. Any strict trace F<b can be represented in a full cell by decreasing b by a sufficiently small positive amount, below the smallest positive slack of every included label (and choosing any sufficiently small generic decrease if the trace is empty). This leaves exactly the included labels and excludes all former boundary labels strictly. Thus ties and strict ranges introduce no extra traces. If the proposed sample size is at least k, simply store all labels. Otherwise draw the displayed number uniformly with replacement; a range with at least t hits is missed with probability ≤exp(−sample_size·t/k)≤(k+1)^{−(D+3)}. The union bound over all traces is strictly less than one; deduplicate labels. So a fixed sample with the simultaneous property exists. It can be selected by certifying finite traces or by deterministic exhaustive search; we do NOT claim a fast construction time for this fixed certified sample. This is a static storage/worst-query theorem. The sample is O(√k log k) for fixed D and needs ≤k labels.

Given q, evaluate every W label and let w be its least score. Report every lifted label in the strict halfspace F_q<F_q(w). Because that range misses W, it has fewer than t original labels. Evaluating all reported labels plus w finds an exact true set minimum, with no approximation or probability of error. Equal minima at the sample threshold cause zero extra output and w is already exact. If a strictly smaller minimum exists, every strictly smaller label is reported and the best of them is chosen. This proof is valid for ALL real queries simultaneously with a single fixed W. The explicit candidate-score evaluations (sample plus reported) are O_D(√k log(k+1)).

**Published deterministic range reporting primitive.** A fixed-dimensional linear-space partition-tree structure can report the k_T points of an arbitrary halfspace range of k points in R^D in time
    O_D(k^{1−1/D}(log(k+1))^{c_D}+k_T),
with O_D(k) space. We use the standard simplex partition-tree reporting statement of J. Matoušek, “Efficient Partition Trees”, Discrete Comput. Geom. 8, 315–334 (1992), [DOI and primary paper](https://doi.org/10.1007/BF02293051), [PDF](https://link.springer.com/content/pdf/10.1007/BF02293051.pdf). Theorem 5.1 and its reporting paragraph give this complexity; its footnote explicitly permits open and closed ranges. A halfspace has just one bounding hyperplane, so the same crossing argument as for a bounded simplex applies directly. Alternatively for a finite set one can cap an unbounded halfspace by far-away auxiliary facets without changing its trace. We use the open-range version so ties at the incumbent threshold cannot inflate the reported count.

Combining the certified sample with this primitive gives O_D(k) total set index storage and worst row-min arithmetic time
    O_D(k^ρ (log(k+1))^{O_D(1)}),  ρ=1−1/(d+1)<1,
because d≥3 gives ρ≥3/4>1/2. The partition-tree preprocessing bound is classical; the separate simultaneous sample construction need not be efficient and is not counted in a fast build-time claim. There is an optional stronger exponent at a slight storage cost using Matoušek, “Reporting Points in Halfspaces”, Computational Geometry 2(3), 169–186 (1992), [DOI](https://doi.org/10.1016/0925-7721(92)90006-E), which gives O(k log log(k+2)) storage and O(k^{1−1/floor(D/2)}(log(k+1))^{c_D}+k_T) reporting overhead for D≥4. Use its exact strict (or infinitesimally inward shifted) halfspace convention to retain the same small output argument. Then ρ=1−1/floor((d+1)/2)≥1/2. The latter is an alternative published primitive, not necessary for our linear-space bridge.

**Always-exact fresh-sample variant.** If a fixed all-query certified sample's preprocessing is undesirable, instead use a fresh uniform sample without replacement of size ceil√k for each row-min query, report the full strict lower halfspace, and return the true minimum exactly. The expected number of lower-score labels is ≤(k−t)/(t+1)=O(√k): refine ties by any fixed total label order, then the strict-better count is no larger than the rank minus one of the best sampled label; the expected smallest rank of a uniform t-subset is (k+1)/(t+1). The sampling+reporting correctness never depends on this expected bound. Use a deterministic worst-case reporting index and fresh randomness in each requested set; conditional on any previously chosen route, the next set/query is fixed when its fresh sample is drawn. Thus the expected time estimate remains valid for the adaptive graph route, even if the tie resolution and hence route depend on earlier samples. The move is still to a TRUE exact best neighbor, not a sampled approximate one. This expected alternative requires no all-query sample certification at preprocessing. It is Las Vegas style exact row-min behavior, with the deterministic hop guarantee preserved.

## 7. Aggregate query complexity for the compressed ANN graph

Let h=O(log(n+1)), B fixed by d,λ. Cache each region min for a fixed physical query. At most J=O(B(h+1)^2) distinct shared sets are requested, and their total entry sizes K≤O(Bn(h+1)). These bounds hold pathwise for every choice among exact-best ties. For any exponent 0<ρ<1,
    sum_{requested R} |T_R|^ρ ≤ J^{1−ρ} K^ρ
                                 = O(B n^ρ (h+1)^{2−ρ})
by concavity. Similarly ∑√|T_R|≤√(J K)=O(B√n (h+1)^{3/2}). The sample/report score work outside range-search internals is therefore O_{d,λ}(√n (h+1)^{3/2} log(n+1)); it is not a count of ALL geometric operations in the range-search algorithm. Including reporting traversal, exact score comparisons, row pointers and terminal checks yields:
* linear-space reporting choice: total O_{d,λ}(n log(n+1)) representation+index space, worst deterministic arithmetic query time O_{d,λ}(n^{1−1/(d+1)} (log(n+1))^{O_d(1)}) with certified samples;
* optional specialized halfspace reporting: O_{d,λ}(n log(n+1) log log(n+2)) space and O_{d,λ}(n^{1−1/floor((d+1)/2)} (log(n+1))^{O_d(1)}) query time with the same sample method;
* fresh-sample versions give the corresponding expected time with always-exact row choices and same actual worst hop count, without sample-certification preprocessing.

For the expected variant, one may upper-bound the conditional cost of each new cached set query by the stated function of its size; the aggregate concavity bound is pathwise and applies to the random visited sets, so taking expectation proves the route cost. All complexity counts refer to fixed-dimensional real arithmetic/predicate models, not arbitrary numerical bit complexity, physical disk I/O or practical latency. The constants include the directional portal count O_d(α^{−(d−1)}) and a separator balance based on a dimension-dependent ball cover; they can be very large for d growing or λ near one. The exponents tend toward one as dimension grows. No claim of query superiority to a direct approximate nearest index, or of a production ANN benchmark, is made. The point is that exact row choice and its previously proved geometric path guarantee can coexist with factored near-linear storage and a rigorous fixed-dimensional computational bound.

## 8. Independent controls, and what they do NOT implement

The companion replay expands the earlier actual shared-portal bank graphs and their finite certified separator trees, then independently constructs both the explicit directed closure (using incoming/outgoing original boundaries) and the pointer representation (using original OUTgoing arcs and home paths). It verifies identical pointer membership, identical actual outgoing rows, every original arc retained, two-way ancestor-direction accounting for I_R→O_R entries, true outgoing confinement through O_R, exact row-pointer and target-membership counts, exact best-neighbor minima across shared target sets, all best-neighbor tie DAG paths and terminal λ inequalities. It independently traverses physical compressed rows with per-query repeated-region cache and verifies every implicitly selected label is an explicit true best neighbor. This replay uses exact integer/homogeneous score arithmetic and direct evaluation inside each shared set; it does not implement Voronoi point location or partition-tree range reporting.

A second independent control exhausts all true plane query order cells for four stocks (regular grid, irregular points, nonuniform line, near-circular wheel), including every bisector tie boundary. For each query order it forms the smallest complete equal-score prefix containing at least t=ceil√k labels. These are precisely the minimal heavy STRICT-ball traces (the strict-radius boundary can be moved just above that complete tie group); any larger heavy ball trace contains such a prefix. It finds a nontrivial hitting subset for the entire finite complete trace family and checks every true query: strictly lower labels than the sample minimum always number less than t, and sample plus full strict range return the exact global set minimum. Actual lifted linear scores are independently checked equal to squared Euclidean scores minus the common query norm. This is a real all-query sample certificate on the chosen physical stocks, not a claim to implement the general halfspace ε-net or range-reporting algorithm.

Relevant exact replay counts:
{
  "dirRegions": 54,
  "dirPriorCross": 1652,
  "dirBoundaryChecks": 965,
  "dirPointers": 298,
  "dirTargetMembers": 488,
  "dirArcs": 1724,
  "dirRowEquivalences": 147,
  "dirOutPointers": 298,
  "dirQueryRows": 11427,
  "dirMinChecks": 11427,
  "dirStrictMoves": 11443,
  "dirGoodSinks": 908,
  "dirTieStates": 854,
  "queryUniqueSetLookups": 50410,
  "querySharedMinReuse": 25304,
  "sampleBanks": 4,
  "sampleQueryCells": 33032,
  "sampleRangeMasks": 157,
  "sampleStrictReports": 13275,
  "sampleLiftChecks": 267914
}
The targeted 4D bank has 258 distinct directed closure arcs versus 197 target-list memberships and 65 row pointers; in larger asymptotic stocks the representation bound is independent of explicit clique-edge expansion. These particular tiny counts are not memory-byte or performance benchmarks. The graph controls cover every tested initial site and all tie choices when checking the explicit DAG; their implicit cache traversal additionally chooses actual best representatives. All source/data are included.
