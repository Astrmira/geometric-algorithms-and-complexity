# A1: exact offline coalesced interval cost and online semantic-read bridge with setup plus bytes

This extends the fixed overlapping-block certificate theorem to a specific realistic **arbitrary contiguous interval-read cost model** using a controlled tiling strategy. It does not assume that every actual coalescing cache behaves this way, nor identify tariff cost with wall-clock latency.

## 1. Read model and exact offline coalescing geometry

Each file has a linearly ordered address space. Each legal contiguous read of interval length ℓ costs

    h + λ ℓ,  h>0, λ>0,

where h is a per-request setup tariff and λ the linear byte tariff. Reads may span gaps, including already cached bytes, but pay for the full requested span. Blocks/pages/bytes fetched during a query are retained. Initial cached address ranges are known and fixed; subtract them from each stage's required address set. An actual item precision level is available when all its prescribed cumulative required bytes (or pages) have been fetched or initially cached. Actual nested sound score intervals then apply, exact at top level. This includes overlapping vector encodings and multiple address spans per stage. No variable per-request setup, dynamic eviction, nonlinear bandwidth, parallel IO latency, or cross-file coalescing is modeled.

For a finite required address set R that is a union of intervals, strip the initial cache and merge overlapping or adjacent required spans. If R is nonempty with disjoint ordered runs of total required length |R| and positive intervening gaps g_1,...,g_{r−1}, the exact minimum offline cost of covering it by arbitrary legal intervals is

    C(R) = λ |R| + h + Σ_j min(h, λ g_j).

The empty set costs zero. Indeed each read can be trimmed to the endpoints of spans actually needed inside it, and overlapping/adjacent reads can be merged without increasing cost. Thus an optimum partitions consecutive required runs into read groups. Merging two neighboring groups saves one setup h but reads their gap at tariff λg_j; decisions on separate gaps are independent. This proves the formula, including ties. The same proof works for discrete fixed-size pages with length measured in page units, h per contiguous page read and λ per page.

A useful mathematical identity is

    C(R) = λ · length( ∪_{[a,b] required runs} [a, b+h/λ] ).

Indeed the interval union's ordered overlap formula gives exactly |R| plus the first right extension and each gap truncated by extension length. This right dilation is virtual: it can extend beyond a file boundary and does not require actual bytes outside the file. Consequently C is a **monotone submodular coverage cost** of any set of required level actions. In the discrete page case represent page j as span [j,j+1], and with rational prices scale the endpoints to obtain the same exact identity. Across files sum independently.

This gives an exact offline coalescing-cost oracle, not yet an irreversible online read strategy: buying two intervals at different times may pay setup twice even if their final union could have been read for one setup. One must not simply charge the previous submodular online dual by the final reoptimized C(R). We use actual fixed tiles instead to ensure all charged reads really occur at the stated cost.

The offline formula also allows the previous doubled-cut offline semantic certificate optimizer with **fixed initial cache** and no changing resident decision: each action implies coverage of its virtual dilated spans, represent them by finite elementary segments between all endpoints, price each segment by λ times length, and use the same implication/OR relaxation. Lower bound and 2-approximation then concern exact offline coalesced read cost, without tiling loss. This does not directly optimize mutable resident byte sets, whose subtraction changes the virtual spans.

## 2. Continuous immutable tiling: expected factor 4 and deterministic factor 6

Let L be a fixed tile length. Partition each file into contiguous tiles of length L with an origin shift, clipping only the two boundary tiles to actual file extent. View these tiles as fixed block identities. Reading any tile costs at most h+λL, and we never read a tile twice within a query. For each item stage use as its required fixed tile set every tile that intersects its missing required-address ranges. Reading those tiles suffices to reveal the stage; extra bytes fetched are allowed. Thus the actual fixed-coverage online semantic certificate algorithm from the predecessor applies directly and pays true requested tile tariffs. It certifies the complete deterministic semantic comparison/top-k trajectory exactly.

Fix an arbitrary offline actual interval-read certificate O for the same deterministic exact semantic trajectory. Each missing span it makes available is covered by its actual read intervals. Therefore reading all tiles intersecting those offline intervals makes every achieved offline level available, giving a valid offline fixed-tile certificate; duplicate tiles across offline reads need only be bought once.

**Random shift.** Choose L=h/λ and a uniformly random origin shift in [0,L), independently of the fixed query and its offline comparator certificate. For a fixed interval of length ℓ the expected number of intersected tiles is 1+ℓ/L (boundary coincidences are null; clipping can only reduce cost). Each tile costs at most 2h. Thus the expected actual tiled cover tariff of each offline interval is at most

    2h (1+ℓ/L) = 2(h+λℓ).

Sum over the offline reads, ignoring possible deduplication for the upper bound. The fixed-tile offline certificate optimum is therefore in expectation at most 2 cost(O). For each realized shift the online progressive semantic algorithm is at most twice that shift's offline fixed-tile optimum. Choose O to be a minimum offline arbitrary-interval certificate, fixed independently of the shift. We obtain

    E online actual interval-read tariff ≤ 4 × offline optimal arbitrary coalesced certificate tariff.

This is an expected *cost* competitive bound preserving exact semantic decisions, not an expected recall or actual latency approximation.

**Deterministic shift.** Choose L=h/(2λ), any fixed origin. A contiguous interval of length ℓ intersects at most 2+ℓ/L tiles. Each costs at most 3h/2. Hence its tiled cover costs at most

    (3h/2)(2+ℓ/L) = 3(h+λℓ).

Deduplication only helps. Combined with the fixed-tile 2× online policy gives a deterministic 6× cost bound versus the same unrestricted offline interval-read certificate. This holds for every query and every shift, including adaptive query choices; the expected random-shift bound is for fixed queries independent of the shift.

For infinite-line fixed-length tilings, the cover constants two (random) and three (deterministic worst shift) are sharp for choosing a single length, not asserted sharp among all dynamic online policies. In random shift a tiny interval yields limiting factor (h+λL)/h and a very long interval factor (h+λL)/(λL); minimizing their max gives L=h/λ and value two. Deterministically a tiny interval straddling a tile cut may require two tiles, while a very long interval yields the same per-length factor, so minimum possible max of 2(h+λL)/h and (h+λL)/(λL) is three at L=h/(2λ). These lower illustrations concern the **tiling cover** not the multiplied semantic-certificate bound.

## 3. Exact discrete pages: no rounding loss in the competitive factors

Suppose legal reads are contiguous integer page intervals, uniform physical page size, setup h and linear tariff λ per page (convert byte price by page size). If an encoding needs subpage addresses but legal IO requires complete pages, round requirements to their page envelope; this does not weaken the benchmark because any legal offline read covering those addresses must include those pages. The initial cache may consist of arbitrary known pages and need not align with our tiles.

For integer tile length K≥1 pages and random uniform integer origin shift 0,...,K−1, an m≥1 page interval has

    E[#tiles] = 1+(m−1)/K,
    worst #tiles = 1+ceil((m−1)/K).

The formulas follow by counting its starting page's position within a tile: for offset r∈{0,...,K−1}, the count is 1+floor((r+m−1)/K). Averaging or maximizing yields the stated exact formulas. File boundary clipping reduces each tile's charge.

Let L0=h/λ. For the random-shift case take K=max(1,ceil L0). The expected ratio for each read is bounded by

    (L0+K)(1+(m−1)/K)/(L0+m).

As a linear-fractional function of m≥1 its supremum is the max of its value at one and its limit at infinity:

    max{ (L0+K)/(L0+1), (L0+K)/K } ≤2.

Indeed K≥L0 and K≤L0+1 (also valid for L0<1 with K=1). Therefore the expected tile cover factor remains exactly at most two, and actual online semantic-read factor remains at most four; no integer rounding loss.

For deterministic shift take K=max(1,ceil(L0/2)). If K=1 then each read m requires exactly m tiles, whose ratio is at most 1+L0≤3. If K≥2, for t intersected tiles the smallest m that can intersect t≥2 in worst alignment is (t−2)K+2 pages. The worst ratio over m is therefore bounded by the max of t=2 and t→∞ (the t=1 ratio is no larger than t=2):

    max{ 2(L0+K)/(L0+2), (L0+K)/K } ≤3.

Here K≥L0/2 and K≤L0/2+1. Thus deterministic tile and online cost factors are at most three and six on genuine discrete pages, with no continuous approximation needed.

The cases h=0 (purely linear fixed elementary-page reads) reduce directly to the fixed-block 2× policy. For λ=0 and finite files, reading a whole needed file once is a fixed block cost h, also directly handled. The main theorem uses positive h,λ.

## 4. Practical scope

Use the actual physical read alignment granularity, known setup vs transfer tariff, and fixed immutable tiles. For each query the previous online dual-prefetch procedure reads only whole needed tiles, retaining them for that query, and certifies the true semantic search trajectory with reliable nested bounds. Initial resident information may remove arbitrary pages beforehand; for that fixed cache state the certificate comparison remains valid. Unmodeled dynamic cache state, variable window merges across time and actual hardware parallelism are not covered. In a real engine report distinct measured requested physical bytes, request count, cache hits, coalescing/window reuse, and tail latency separately; setup+linear price is an explicit optimization proxy, not itself a wall-clock claim.

This is a bridge from a fixed-block exact-semantic certificate to an unrestricted arbitrary contiguous read benchmark with the stated setup+byte tariff. It does not prescribe a new ANN graph or change its true exact search semantics. A changing graph requires a new trajectory/certificate problem.

## 5. Native exact controls, including actual discrete page alignment

The independent replay computes exact discrete arbitrary interval cover costs via a direct grouping DP over sorted required pages, verifies the gap threshold formula and scaled virtual right-dilation union identity, tests actual fixed arbitrary cache subtraction, and checks the submodularity inequality. For integer setups/prices and interval lengths it enumerates all starting page offsets and verifies exact counts and the factor-two/three tiling inequalities.

It also constructs real rational normalized vector/query scores with actual hierarchical coordinate quantization and deterministic accepted-beam semantic requests. Each stage requires explicit nested page masks across a finite address range, with arbitrary overlap and initial cached pages. It independently exhausts all final level assignments certifying the actual semantic transcript, computing exact optimal **arbitrary coalesced interval** cost for each union of required pages. For each legal shift it uses actual clipped fixed page tiles and the predecessor closure-cut runtime policy, comparing to each fixed-tile optimum and verifying exact equality of the entire adaptive semantic trajectory from live interval decisions. It compares true synthetic paid setup+linear-page tariff to the unrestricted offline arbitrary-interval optimum, both averaged over every possible random shift and on every deterministic tested shift.

MATCH:
- 30,690 independent exact interval grouping DP cases, 30,690 scaled virtual dilation identities, 30,690 coalescing submodularity checks, 30,690 initial-cache DP removals.
- 2,000 exact integer tile count banks; 150,000 factor-two expected and 150,000 factor-three deterministic inequalities.
- 48 true quantized beam banks, 96 actual queries, 41 banks with nonempty initial cache.
- 448 actual online shifted-tiling executions, 278 uniform-random-shift components; 132,192 exhaustive offline level states.
- 1,246 online witness rows, 3,268 exact slack min-cuts, 2,172,672 action-subset slack/load checks.
- Every full semantic trajectory exact; maximum observed expected tariff ratio 2.3125 and deterministic 2.875 in these finite controls (not asserted worst).
- 1,730,260 assertions. Actual data geometry plus synthetic aligned read tariffs; not a production storage/latency benchmark.
