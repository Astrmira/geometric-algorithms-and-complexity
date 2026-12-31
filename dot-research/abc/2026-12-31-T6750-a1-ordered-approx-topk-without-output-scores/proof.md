# A1: ordered rankwise approximate output without k query-vector scores, using an intrinsic metric pair oracle on the same interval graph

## 1. Result and computational distinction

Retain the weighted continuous full-band interval graph and its rankwise approximate top-k SET query. For desired sequence approximation ε>0, put δ=min(1/3,ε/3), use seed route λ=2, and choose integer A≥max(256,ceil(64+64/δ)), M=2A+4. We give an actual emitted sequence p_1,...,p_k of distinct original labels such that
    d(q,p_j) ≤ (1+ε) r_j,   j=1,...,k,
where r_j is the true stock rank distance. This is a genuine multiplicative rankwise approximation for the **returned sequence**, in the standard approximate KNN sense. It need not be the exact distance-sorted sequence; in particular the inequality r_j≤d(q,p_j) is NOT claimed at each emitted position. The previously obtained returned set, when sorted by actual distances, also retains its rankwise set guarantee.

After the earlier rankwise set query, this ordering requires at most Π_P(1024/δ²+4) additional actual query-to-label distance evaluations (often fewer if scores are cached), independent of k for a fixed intrinsic packing bound. It uses O(k log²(n+2)+k log(k+2)) extra metadata/comparison operations and O(k) temporary words, with no additional stock-to-stock metric evaluations once the graph is built. For fixed intrinsic doubling/ε, the entire pipeline still uses O(log(n+2)) actual query scores, even for the ordered sequence. Its metadata time is larger than that of mere unordered set reporting. In practical applications where vector fetches/actual scoring are expensive, this separates them from index-only arithmetic; it is not a universal wall-clock improvement. If exact reranking is wanted, the simpler alternative is to fetch exactly the k selected vectors, calculate their true scores and sort them; do not describe that exact ordering as possible without those score requests in an opaque metric model.

The extra static index stores the existing row records also sorted by target label (plus their already known true representative-pair lengths), using O(number of actual intervals) storage and O(number of intervals × log(n+2)) additional construction comparisons. The theorem holds for the same genuine metric space, with actual real distance arithmetic and data-stock intrinsic packing profile Π_P; no ambient query dimension assumption is added. The build's Euclidean vs generic metric distinctions remain as previously established.

Metric distance oracles, approximate KNN and hierarchical metric indexes are established subjects. For instance Har-Peled and Mendel, *Fast Construction of Nets in Low Dimensional Metrics, and Their Applications*, [arXiv:cs/0409057](https://arxiv.org/abs/cs/0409057), construct metric nets and give applications to approximate distance oracles, while Arya et al., JACM 1998 §5, [primary paper](https://cse.hkust.edu.hk/faculty/arya/pub/JACM.pdf), give ordered rankwise approximate KNN. The contribution here is the explicit pair-distance reduction and bounded-extra-query-score ordering on the **same previously constructed actual arbitrary-start full-band graph**, not a claim of first metric oracle or first ordered approximate nearest-neighbor algorithm.

## 2. Data-to-data pair distance interval from the existing live graph

For two distinct original labels x,p, write L=d(x,p)>0. Each label's active ancestor path has at most floor(log₂ n) nonidentity drops, with strictly increasing drop radii. The actual ancestor c_s(x) is constant on half-open scale windows
    [0,D(x)), [D(x),D(parent(x))), ...,
with the new ancestor selected at each finite drop equality; the common final root survives indefinitely. Merge the two lists of drop radii as in a merge of sorted arrays. There are at most 2 floor(log₂ n)+1 windows, each with a fixed pair of actual ancestors c=c_s(x), b=c_s(p). At a shared drop event both pointers advance together. The first window starts at scale 0, and any s=0 handling is automatic because every actual live interval lower endpoint is strictly positive. Ignore a window if c=b; once both paths reach the same ancestor their larger-scale ancestors coincide. In particular no infinite-root self-record is needed.

For a window with distinct c,b, look in c's target-ID sorted row for b's actual band interval I(c,b). This binary lookup needs O(log(n+2)) metadata comparisons. Each record stores the true representative-pair length L_c=d(c,b), available from the ordinary interval lower endpoint L_c/M (if endpoints are stored squared, retain L_c separately so no new metric-oracle evaluation is needed). A record is present precisely when its band interval is nonempty:
    [L_c/M, L_c/(A−4)]∩[0,T_*),
where T_* is the earlier true drop radius of c,b. Its lower endpoint is closed; the upper endpoint is open if clipped at T_*, otherwise closed. Intersect with the actual common ancestor window [a,e), testing the open window upper boundary and the record flag exactly. Concretely choose s=max(a,L_c/M). It is valid iff s<e and s satisfies the stored upper closed/open inequality. This accepts a singleton intersection at a **closed band upper** exactly when its common ancestor window still contains that scale, and rejects a drop-equality upper even if every other scalar inequality holds. It also accepts a record lower coinciding with the beginning of a new ancestor window. If there is no valid intersection, advance to the next merged ancestor window. Missing records and common ancestors cannot yield a witness.

There is always at least one witness: choose s=L/A. At that actual scale the two ancestor centers are within <2s of their respective original labels. Triangle inequality gives |L_c−L|<4s; since A≥256 both centers are different. Therefore (A−4)s≤L_c≤(A+4)s≤Ms, and both centers are live at s. They have a stored actual interval and their common ancestor window contains that s, even if s equals a true event radius (the right-continuous convention is used throughout). Thus the finite merge search finds a valid witness without knowing L or calculating any metric distance. It may find a different earlier admissible scale, which is equally valid.

For any chosen witness, set
    L^- = L_c−4s,   L^+ = L_c+4s.
True metric triangle inequalities show L^-≤L≤L^+; and L_c≥(A−4)s implies L^-≥(A−8)s>0. Hence
    L^+/L^- ≤ 1+8/(A−8) = 1+η.
This interval certificate holds even at every closed geometric boundary. For x=p return [0,0] exactly. The merged-window search costs O(log²(n+2)) metadata per pair, O(log n) path workspace or less, and zero extra stock-metric evaluations, since lengths and drop data are existing index records. No assumption of an already stored all-pairs distance matrix is needed.

## 3. Convert every output label's score to a narrow certified interval

Use the real 2-ANN seed x of the prior top-k routine, and its known actual score d_x=d(q,x). We know r_1≥d_x/2, but the algorithm need not know r_1. For each label p in the returned set U, use §2 to get [L^-,L^+] for its data distance d(x,p). Define B=16/δ and η=8/(A−8)≤δ/8 by the parameter choice.

### Zero seed:
If d_x=0, metric distinctness implies q=x. Thus for every p the stock-pair interval [L^-,L^+] directly bounds its true query distance, including the exact x=p zero case. Its positive ratio is ≤1+η≤1+δ. No new query scores are needed.

### Far labels:
If d_x>0 and L^-≥B d_x, use the query-score interval
    lower(p)=L^-−d_x,  upper(p)=L^++d_x.
By the triangle inequalities this contains the actual d(q,p). Its lower endpoint is positive; its width is 8s+2d_x for the stock-pair witness scale s. The ratio is bounded as follows:
    upper/lower ≤ 1 + (η L^-+2d_x)/(L^-−d_x)
                ≤ 1+2η+4/B
                ≤ 1+δ/2 ≤ 1+δ.
Here B≥2 ensures L^-−d_x≥L^-/2. No true query score at p is calculated in this branch. The bound includes equality L^-=B d_x.

### Remaining near labels:
They have L^-<B d_x. Because L≤L^+≤(1+η)L^- except for the exact x=p case where L=0, every such p has true d(x,p)<2B d_x. Choose one positive scale
    s_0=δ d_x/16
for ALL near output labels. Find their actual ancestors z=anc(p,s_0) by the stored drop chain. Cache the actual q-distance of each distinct such z (reusing known scores whenever available). Give each p interval
    lower(p)=d(q,z)−2s_0,  upper(p)=d(q,z)+2s_0.
The physical ancestor property implies containment. Since every true output distance is at least r_1≥d_x/2, we have
    lower(p)≥d(q,p)−4s_0≥d_x/2−δ d_x/4>0.
The interval width is 4s_0=δ d_x/4. Consequently
    upper/lower ≤ 1+ [δ d_x/4]/[d_x/2−δd_x/4]
                = 1+δ/(2−δ) ≤ 1+δ,
as δ≤1/3. This controls each interval's own multiplicative width, not merely relative to its unknown true score.

All those distinct z belong to the **same** actual net N(s_0), whose separation exceeds s_0/2. They satisfy
    d(x,z) ≤ d(x,p)+d(p,z)<2B d_x+2s_0.
Thus their number is at most the data-stock packing profile centered at the real seed x,
    Π_P((2B d_x+2s_0)/(s_0/2))
    = Π_P(1024/δ²+4).
Only that many actual query-to-label score evaluations can be added, regardless of k. There is no need to enumerate all points of the near ball or assume any ambient doubling property at q. Process each selected label once, compute its ancestor and consult the cache. This also handles p=x even if its ancestor is another old label. For bounded intrinsic doubling or expansion and fixed δ, this extra score budget is an absolute constant in n and k; in general high-packing data do not have that guarantee.

In every branch the interval is nonnegative, contains the actual score, and its upper endpoint is at most (1+δ) times its lower endpoint, with exact zero iff lower=upper=0. In particular upper(p)≤(1+δ)d(q,p).

## 4. Certified ordering of the returned set

The preceding rankwise approximate set theorem with A≥64+64/δ gives sorted actual score order statistics d*_j(U)≤(1+δ)r_j. Sort the k labels by the newly computed **upper interval endpoints**, breaking equal upper endpoints by any fixed label order. If p_j is the jth emitted label, at least j members of U have true distance at most d*_j(U), hence their upper endpoints are all at most (1+δ)d*_j(U). The jth sorted upper endpoint is no larger than that quantity. Therefore
    d(q,p_j) ≤ upper(p_j) ≤ (1+δ)d*_j(U)
                            ≤ (1+δ)^2 r_j ≤ (1+ε)r_j.
The last inequality follows from δ=min(1/3,ε/3): for ε≤1, (1+ε/3)^2≤1+7ε/9; for ε>1, (4/3)^2<2<1+ε. This proves ordered approximate accuracy for every emitted position, including all zero-distance and positive rank ties. It does not give exact actual order, nor a lower-bound r_j on the score of the jth emitted label. Some later emitted label can in fact be strictly closer than that position's true rank. The guarantee is the usual one-sided multiplicative upper condition for approximate KNN sequences.

Pair-window metadata for each label costs O(log²(n+2)); near-ancestor lookup costs O(log n), and sorting the k scalar upper endpoints costs O(k log(k+2)). The extra q-score bound is independent of k for fixed intrinsic packing. Each label uses only precomputed actual pair lengths, scale metadata and the shared bounded number of true center scores. This does not pretend the index comparisons are free; if query scores are cheap, ordinary exact reranking of the k labels may be preferable. We do not claim a speedup for a specific approximate NN system or growing Euclidean dimension.

## 5. Exact reranking has a black-box score obstruction even for low-dimension data

Here the query is opaque and only its score oracle is accessible, even though the stock metric is known exactly. Let the stock be n sites p_i on an ordinary unit-spaced real line, with immutable stock distances d(p_i,p_j)=|i−j|. Its intrinsic doubling and counting expansion are bounded by absolute constants. Introduce one external query with distances
    d(q,p_i)=n+e_i,    0<e_i<1/4.
Choose each e_i independently within that interval, distinct if wanted. This defines a valid metric extension for **every** such collection: for i≠j, |d(q,p_i)−d(q,p_j)|<1/4≤|i−j|, and |i−j|≤n−1<d(q,p_i)+d(q,p_j). Positivity and symmetry hold. The query extension need not lie on the original Euclidean line; only the stock's metric is that line, as permitted by the arbitrary metric query model.

Consider exact ordering of any specified returned set U⊂P with k≥2. Preprocessing P cannot distinguish these query extensions. If an algorithm leaves even one output score unread, adversarially fix every already read offset as distinct values in a small internal interval (e.g. (1/10,3/20)). The unread score can validly be set below all these values or above all of them, while leaving every previously read score unchanged, including all scores outside U. If several U labels remain unread, two different relative orders of them are also possible. Since those extensions are both genuine metrics and the observations are identical, exact ordering has different correct answers. In the deterministic worst case the algorithm must acquire every U score (k true query evaluations in total, unless already cached).

Even with a known multiset of k distinct small offsets uniformly permuted among U, a randomized opaque oracle algorithm that leaves at least two U scores unread has conditional probability at most 1/2 of reporting the entire exact order correctly: the unread values retain an unobserved uniform permutation. Uniform success at least 2/3 therefore requires at least k−1 acquired U scores with probability at least 1/3 under that input distribution, giving expected Ω(k) true requests including previously cached exact scores. This lower bound is specifically about exact ordering in the score-oracle model. It does not apply to a known-coordinate query lying on the same line or other circumstances with additional query geometry/score restrictions. Approximate order can avoid it, because all these opaque query scores are extremely close in relative value.

## 6. Independent exact controls

The native source extends the already verified metric/tree replay with ten finite actual metric banks: the previous six, a true Euclidean line reaching powers-of-two scales with an external query at 2^640, and three explicit three-site Euclidean event-boundary banks. All old metric triangle/interval/actual navigation/rankwise-set checks remain. New controls compute every pair-distance oracle between each stock's ordered labels using only target-ID binary lookup plus stored representative lengths and merged actual ancestor windows. Integral metric lengths allow exact rational (ordinary length) interval endpoints; the underlying squared drop scales are exact integer squares. The independent full metric distance matrix is used only to validate the returned intervals and precompute the true stored pair lengths, not as a query oracle for pair estimates.

Three physically explicit A=256 line banks use original labels [0,-1,516], [0,-1,515], [0,-1,252]. In each, label −1 drops to 0 at T=1. Respectively these test (i) intersection at the new ancestor window's exact lower endpoint s=1, (ii) missing old live interval because its length equals M T=516 and the drop clip is open, (iii) the new pair interval containing the singleton boundary s=1 at its closed band upper. The last case is independently checked even though an earlier valid witness may already suffice for the actual oracle. There are 10 actual oracle witness choices at an exact common-window start.

For each returned set output, the replay generates the above exact lower/upper intervals by the real zero/far/near score branch, counts only distinct required true center scores (tracks additional actual score requests beyond those already cached), and sorts scalar upper certificates. Both interval width and containment are checked exactly against the true metric score, and every ordered emitted position is compared to its true global rank. It also records cases where an emitted position's true distance is BELOW that true rank, to explicitly falsify any accidental two-sided sequence/order claim. Exact opaque-sort lower controls construct the scaled line metric for n=2,4,8,16,32,64; for each possible single unread score they build two valid query extensions (that unread label nearest vs farthest), with identical all-other answers, and verify every triangle.

Ten banks, 180 actual stock labels, 287 queries, 1,949 top-k requests. 25,150 pair oracle calls, 43,509 merged windows, 125,638 lookup comparisons, 23,065 positive pair interval certificates; maximum six windows in these finite banks. 20,816 output true-score interval containment/width checks and 20,816 emitted approximate rank comparisons all pass. Of the output-label estimates, 3,771 use the far rule, 3,653 near and 13,392 zero-seed; 3,185 distinct near-center occurrences across requests, just 510 additional actual query score requests beyond the already cached top-k/seed scores in this replay. These counts are correctness instrumentation, not an empirical speedup prediction. There are 881 emitted positions strictly closer than their nominal true rank; the stored real Euclidean line witness demonstrates why the output is not exact sorted order. The exact sorting lower suite verifies 126 unread-score choices and 599,184 genuine query metric triangle comparisons. The proof is general; the tested finite banks are independent exact controls.

Files: proof.md, replay.js, data.json.

## 7. Optional word-RAM lookup refinement (separate from the deterministic comparison version)

The deterministic target-ID sorted arrays above are sufficient and are the version actually replayed. Under a standard integer word-RAM with constant-time modular arithmetic on O(log n)-bit label keys, each row instead admits a linear-space exact static FKS dictionary. See Michael L. Fredman, János Komlós and Endre Szemerédi, *Storing a Sparse Table with O(1) Worst Case Access Time*, JACM 31(3), 538–544 (1984), [primary paper](https://www.cs.umd.edu/~gasarch/BLOGPAPERS/FKS.pdf), §2 and its random expected linear-time construction variant. Use each target's actual integer label ID as key and store the complete record pointer with that key. Verify the stored key on lookup, including absence; once the table is constructed successfully there is no probability of an erroneous query. Sum the row dictionary sizes, yielding the same O(number of interval records+n) words. With a suitable prime/constant-time hash primitives available, the total randomized expected dictionary-build work is linear in total entries plus row headers; providing the prime for the bounded integer ID universe can be included within the earlier O(n log n) preprocessing budget. No geometric randomness is required.

These constant-time worst-query lookups reduce one merged-window pair certificate from O(log² n) to O(log n) metadata time, and the ordered output's additional index/comparison time to O(k log(n+2)+k log(k+2)). All actual score and interval geometry guarantees are unchanged. This optional refinement has integer word-RAM and randomized expected-build assumptions; it does not replace the primary deterministic comparison bound and the native replay does not claim to implement it.
