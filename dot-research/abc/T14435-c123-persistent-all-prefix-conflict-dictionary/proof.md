# 292. Persistent all-prefix sampled conflict dictionary with a logarithmic total-incidence budget

Packets 286–290 give a sharp-angle sample index for one chosen sample size. Here the SAME random insertion order gives a persistent dictionary for EVERY sample prefix, with a small expected number of geometry epochs and an O(N log N) total elementary-conflict incidence budget for fixed dimension, clearance and maximum rank. It does not build a separate copy of every prefix's index. This is a cross-scale statement about actual elementary empty/shallow regions and their physical interior labels, not a resolution of the original unrestricted ordinary-ball C1/C2 all-scale strong-net problem.

Let P be N distinct points in fixed dimension d>=2, let Q_t be the first t labels of a uniformly random permutation of all P, and take fixed eta∈(0,1), delta=1-eta, with A=O_d(delta^(-(d-1)/2)) angular programs of 288. Let K>=1 be a chosen maximum query rank and b=K-1. We use the compressed global tolerant palette of 290 at every prefix, with a fixed global tie-order independent of insertion history. Define

    D = d                       if b=0,
    D = d·d!·(b+1)^d+b          otherwise,

the ordinary or count-refined tolerant LP-type dimension from 282/291. All statements below can also use the minimum available sharper dimension bound for the particular optimizer.

The persistent output stores expected O(A (D+1) N) geometry epochs, and expected O(A (d+K)(D+1) N log(2+N)) total original-label conflict incidences over ALL epochs. For k=1 this specializes to O_d(A N) geometry records and O_d(A N log(2+N)) conflict entries with sharper finite constants. The entire random prefix family simultaneously has the usual per-list exponential-tail read bounds; queries may choose the prefix t and rank k<=min(K,t) adaptively from the realized index. We state separately the actual building, geometry metadata and distance-evaluation costs.

## 1. Epochs and a stable stored geometry

For a set Q containing a site p, each fixed angular program has a unique chosen global symbolic affine optimizer a(Q,p;T)=a_0+T a_1 after allowing up to b optional deletions and applying the fixed lexicographic tie preference of 291. If a_1=0 its elementary region is B(p+a_0,||a_0||); otherwise it is the real open halfspace a_1·(z-p)>0. Each is shallow with at most b interior labels of Q and is a physically genuine finite/through-site region. We do NOT replace it by potentially larger true Delaunay vertex/hull regions, since the sampling bounds concern elementary conflict membership as in 286.

For every site p upon its insertion into Q_t, and every angular program j, start a geometry epoch. For later prefixes, start a new epoch for that (p,j) only if the chosen affine optimizer polynomial changes. The stored geometric region may occasionally be unchanged even if the affine optimizer changes (e.g. identical recession slopes), but starting a new epoch then is a conservative upper bound on the necessary epoch count. If the refined tolerant violation count changes while the affine optimizer itself stays the same, no new geometry epoch is required. The count can be updated in the solver's internal state.

A region epoch stores the affine optimizer/region and the prefix start index, with its exact conflict labels defined at creation to be original points in P without the then-current prefix lying strictly inside the region. Store these conflict labels sorted by their rank in the fixed permutation; this is zero extra sorting if the initial conflict scan is performed in permutation order. While the geometry stays unchanged, its true UNSAMPLED conflict list at a later prefix Q_t is precisely the suffix of that epoch list whose permutation indices are larger than t. This identity holds even for b>0 when a new sampled label can be inside the unchanged shallow region: such a label is now sampled and is filtered out by its permutation position. Thus the stored epoch list is immutable, and exact current unsampled retrieval needs only an index-boundary search or suffix pointer. We do not mistakenly count already-sampled deleted or violating labels as new conflict reads. In the ordinary case b=0, a newly sampled physical conflict would itself be an eventual violation and force the optimizer to change, so even this suffix filtering is unnecessary; we keep the uniform definition for simplicity.

Store per-(p,j) epoch start indices in order. For any chosen prefix t where p∈Q_t, the latest epoch with start<=t gives the correct affine optimizer and its exact suffix conflict list. A binary search of start indices takes O(log(2+N)) index comparisons. This is a standard persistent history of geometry records rather than a copied full table for every t; tree or persistent lookup variations are possible but not assumed here.

## 2. Backwards analysis of new geometry records

Fix t and condition on its unordered set Q_t. The latest inserted label q is uniform over this fixed t-element set. For any p∈Q_t and angular program j, define a potential epoch-creation event at step t as follows.

- If q=p, the site is newly present, so its program is created.
- If q!=p, its optional constraint set at the final prefix is G=Q_t without {p}. If its global affine optimizer differs from the one on G without {q}, the refined LP-type value of 291 must differ. By monotonicity the label q is then extreme in G for that refined objective.

Every extreme label of a defined LP-type value belongs to every basis; thus at most D choices of q≠p can trigger the second event. In the b=0 case this is the ordinary dimension d argument. Since the geometry is determined by the unordered constraint set and a fixed tie rule rather than by the history or which basis was returned, the conditional probability of creating this geometry record is at most

    min(1,(D+1)/t).                                             (1)

The argument does NOT assume the solver's chosen basis is stable from one prefix to the next. An optimizer change is included in the extreme-value event even if a basis itself can change gratuitously; conversely a count-only refinement change need not create geometry, so (1) is just an upper bound.

There are t A site/program pairs on Q_t. Conditional expectation and (1) give at most A(D+1) new geometry epochs at step t, or the trivial t A when smaller. Summing t=1..N gives

    E total geometry epochs <= A(D+1)N.                         (2)

This is a count of actual optimizer-history records; it is not a bound on the number of distinct actual Delaunay simplices of all the prefixes.

## 3. Total physical conflict-label incidences over all prefix epochs

Let C(p,j,Q_t) denote the number of ORIGINAL labels in P without Q_t strictly inside the final elementary region for p,j at prefix Q_t. This nonnegative count is determined by the unordered prefix and the prescribed optimization tie preference. Conditional on Q_t, the conflict list length of a newly created epoch is exactly C(p,j,Q_t). Therefore multiplying the indicator of (1) by this fixed count and summing yields

    E[incidences created at t | Q_t]
       <= min(1,(D+1)/t) · sum_{p∈Q_t,j<=A} C(p,j,Q_t).          (3)

There is no product-of-expectations assumption about region changes and conflict size; the probability bound was conditioned on the entire unordered prefix including every final region and count.

For the ordinary k=1 construction, 286's exact finite-population expectation at a uniform t-subset gives

    E sum_{p∈Q_t,j} C(p,j,Q_t) <= d A (N-t).

Combining with (3) and using D=d gives the explicit upper bound

    E total created conflict incidences
       <= d(d+1) A · sum_{t=1}^N (N-t)/t
       = d(d+1) A N (H_N-1),                                  (4)

where H_N=sum_{t=1}^N 1/t. This is O_d(A N log(2+N)). For t=1 the usual optional-sample exchange identity includes the empty sample, and for t=N there are no unsampled conflicts.

For global rank budget K, each final region arises from one best-after-at-most-b deletion optimizer. The uniform-sample family bound of 289 applied conditionally on p∈Q_t gives expected unsampled physical conflict length O((d+b)N/t) for t>=2 (and the trivial N-1 at t=1). Summing the t A programs gives

    E sum_{p∈Q_t,j} C(p,j,Q_t) <= C A (d+K) N                    (5)

for an absolute C. In addition the realized count never exceeds A t(N-t), independently of dimension. Equations (3) and (5) imply

    E total created conflict incidences
       <= C A(d+K)N · sum_{t=1}^N min(1,(D+1)/t)
       <= C A(d+K)(D+1) N (1+ln(2+N)).                         (6)

If desired for D+1<=N replace the last logarithmic estimate by a constant multiple of 1+ln(N/(D+1)), by separately summing t<=D+1 and t>D+1. When D is larger than N the trivial min(1,...) or all-prefix-copy bound can be better. We keep the explicit polynomial dependence D=O_d(K^d) rather than suggesting large K is cheap.

The total stored list incidences of the immutable epochs are exactly the number created in the sums (4)/(6), even though an unchanged epoch may serve many subsequent prefixes. A particular original label may occur in many epoch lists and is counted each time; the bounds do not rely on deduplication across epochs. Original vectors may of course be stored once. This gives a genuine shared conflict atom family across all prefix sampling scales instead of sum of all per-prefix copies, which could be quadratic in N even at fixed eta and K.

## 4. Uniform high-probability bound at every prefix and future query

For a single uniform prefix Q_t, 286 (ordinary case) or 290 (tolerant case, using 289) supplies the all-site/all-program list tail. In the rank-K case put s=d+b; for t-1>=4s and failure probability beta_t∈(0,1), with probability at least 1-beta_t the UNSAMPLED conflict list length of EVERY current region is at most

    h_t = ceil[ 2(N-1)/(t-1) · (s ln 8 + ln(t A/beta_t)) ],

also deterministically at most N-t. The ordinary b=0 prefactor can use d ln4 instead of s ln8 if desired. For smaller t use the deterministic N-t bound. These are actual current suffix lengths, not necessarily the total lengths of older immutable lists.

Every prefix Q_t has the appropriate uniform t-subset marginal under one random permutation. Choose beta_t=beta/N and take a union bound across all t=1..N, without requiring independence of prefixes. With probability at least 1-beta over the ONE permutation, every such per-prefix list bound holds simultaneously. This event controls all later queries, even when the prefix choice is a deterministic or adaptive function of the realized permutation and previous queries. The log factor becomes ln(t A N/beta) or upper ln(A N²/beta). It is a uniform high-probability work bound, separate from the EXPECTED total persistent storage bounds (2)/(6).

## 5. Exact-or-approximate queries at any prefix, any smaller rank

Given an allowed prefix t, an integer 1<=k<=min(K,t), and a query x, obtain the exact sample top-k set T of Q_t by ordinary exact sample search (brute t distance evaluations is sufficient). Let p be a farthest label in T and D_Q its distance, which is the sample's kth order statistic. All previous statements allow choosing ties arbitrarily. If D_Q=0, distinct stock labels imply k=1 and the answer is exact.

The relative query center belongs to the union of sample cells deleting at most k-1 labels, and therefore also to the union allowing K-1 deletions. The compressed arbitrary-center cover of 288/290 at rank K implies that the one current palette of p covers the whole open B(x,eta D_Q). Thus a single maximum-rank persistent structure supports EVERY smaller rank up to K; no deletion tree lookup or separate precomputation for each smaller k is needed. It likewise supports a smaller shrink fraction than eta if the query chooses a more permissive distance factor.

Retrieve the current region epoch for p and each angular program via its ordered start-time lookup. Apply 283's metadata fixed-radius subcover solver to these O(A) common-site elementary regions, selecting at most d covering the shrunk target. Read the actual unsampled suffix conflict labels from only these at-most-d epoch lists (using their permutation-order indices), and compare their exact distances along with the already-computed sample top-k. Every original label STRICTLY inside the target is in the candidate bank: unsampled labels by physical region coverage and exact suffix reporting; sampled labels because they are strictly closer than the sample kth distance and hence belong to its top-k. As in 290, if the returned candidate kth distance is at most eta D_Q the returned set is EXACT top-k of the original P up to allowed cutoff ties, and otherwise it is a certified 1/eta kth-distance approximate set. Equality with the shrink boundary may leave equal-distance omitted ties, not strictly closer omitted points. All these correctness statements are deterministic for any index built as specified.

On the common high-probability event of section 4, the exact vector-distance evaluations in any such query are bounded by

    t + d min(N-t,h_t),

including a brute t-distance sample scan. Geometry metadata work is O(A log(2+N)) index lookups for epoch selection and expected O_d(A+1) exact subcover geometry work, with an additional O(d log(2+N)) suffix-boundary index search for the selected lists. Ordinary top-k selection/label traversal is separate. The raw vector count does not multiply by A, D, or the number of earlier epochs. A different exact sample oracle is allowed with its own explicit costs. These are mathematical geometric/list/label counts, not physical page I/O, storage cache behavior or empirical speedup.

A conservative online policy can choose t based on memory/read budgets and target rank; query correctness does not require a predetermined t, and the work bound applies on the one uniform sample-tail event. We do not claim that success proving exactness is monotone in t or that progressively increasing t avoids an independent exact fallback.

## 6. Explicit persistent construction work and scope

A straightforward construction processes the permutation in order. At a new site, solve its A global programs initially. For an old site/program maintain the current refined optimizer and optional violated count (fixed b). The new original optional row has an exact affine eventual-sign test. By the locality proof of 291, if it does not violate the chosen optimizer the refined value is unchanged. If it violates but count was less than b, the chosen state remains and only count increases. If it violates and the former count was already b, the state cannot remain feasible in that subproblem; compute the new globally preferred tolerant state. Thus deciding which geometry must be recomputed takes one such test per old program per insertion, even when many potential deletion components exist. The ordinary b=0 case is the usual violation update. At every actual geometry creation perform an exact scan of the original labels not yet in the prefix, in their permutation order, to write the immutable interior conflict list.

For clarity the naive metadata update tests total O(A N²). At most the expectation (2) of geometry recomputations are performed. For the ordinary b=0 optimizer each recomputation has expected O_d(t) arithmetic by 282 at prefix t, so total expected solver work is O_d(A N²). The exact future-label scans cost at most O_d(A(D+1) N²) expected membership work by (1), regardless of the sharper output-storage count (4)/(6). In the tolerant case each recompute can use any of the methods of 290/291, with their explicit fixed-rank/parameter costs (for example the polynomial-in-D coefficient linear t plus additive dimension bound). This update procedure is exact but not advertised as a time-optimal dynamic Voronoi or ANN construction. Earlier sample-index static algorithms and classical fixed-dimensional ANN baselines remain alternatives depending on the query pattern. In particular storing a full index for only one known prefix can be more economical if arbitrary-prefix access is unnecessary.

The theorem gives a coherent multi-scale shared elementary conflict family with expected O(A N log N) label incidence in the ordinary case, and polynomial-in-K extension for all ranks up to K. It does not say these are universal atoms covering all unrestricted heavy original balls without clearance or sample-rank conditions. A missed original ball whose dilation avoids the sample sufficiently can be covered by this dictionary, but converting that fact into an unrestricted full-log strong-net theorem is a separate problem.

Native controls use exact rational optimizer states on all prefixes of small actual stocks, enumerate conditional latest-label creation events for every unordered small sample, compare them with the extreme-refined-value count, verify epoch creations and immutable-list suffixes on nested prefixes, and replay sample rank-query controls. No production storage engine or speed measurement is involved.
