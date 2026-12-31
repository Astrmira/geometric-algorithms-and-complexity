# Offline candidate-mask trace pilot: separate logical vector opportunities from page-cache simulation

This is a standalone workload diagnostic supporting the earlier exact geometry/ANN proofs. It never connects to TriviumDB or modifies any index. Its inputs are synthetic here. It does not measure device I/O, cache behavior of a real engine, throughput or latency, and it must not be used to claim that graph traversal can skip all excluded sites.

## Run
    node trace_evaluator.js example.jsonl
    node check.js
Node.js built-ins only. The CLI reads one JSON object per nonblank line, processes each query in stream order and emits one JSON report. It retains layout/masks, two simulated warm caches, distinct vector-ID sets and seen query IDs (rather than materializing the full trace). The exported Evaluator class accepts individual records; evaluate(header,queries) is a convenience for an iterable. Counters reject totals exceeding JavaScript's safe integer range rather than pretending huge integer counts are exact.

### JSONL schema

First record:
  {"type":"config","pageSize":4096,"capacityPages":128,"maxRunPages":16,
   "initialCachePages":[["data",0]],
   "vectors":[{"id":"x","pages":[["data",0],["data",1]],"bytes":2048}],
   "masks":[{"id":"cell-A","vectors":["x"]}]}

* Vector IDs and file IDs are unique strings; physical vector IDs may share pages and individual vectors may span several pages. Page indices are nonnegative integers within a file. Each vector's own page tuples must be distinct. bytes is optional known full logical vector payload size (not an exact stored/compressed size); requests without it have a separate unknown counter.
* Masks represent the **same stock snapshot**. They are stored per logical cell/routing key, with unique original IDs. The report counts mask entries and unique IDs, not engine-resident bytes. No hidden compaction or file-page mapping is inferred.
* capacityPages sets a fixed page-cache capacity. initialCachePages optionally lists shared-cache initial pages from oldest to newest; if longer than capacity only newest entries remain. Cold-per-query simulations start empty each query but retain within-query cache reuse. Both filtered and baseline warm simulations receive the same initial list, then evolve independently.

Every following record is a logical query:
  {"type":"query","id":"q1","k":1,"model":"exact_best_first_same_leaf_bound",
   "windows":[["x","other-vector-id"],["x"]],"maskId":"cell-A",
   "exactTopK":["x"],"observedResult":["x"]}

* windows are the supplied batches/coalescing windows of actual original vector payload requests, in chronological query order. Repeated accesses are permitted and counted logically, including requests that could hit a cache.
* exactTopK is an **independently obtained oracle** supplied by the caller, in deterministic distance/ID order. It may be null when unavailable; observedResult is the baseline-reported result and may also be null. The evaluator verifies equality of these ID lists where present and checks mask contains the entire oracle prefix. It does not compute vectors' distances or validate the external oracle/certificate.
* maskId selects an already stored candidate list, or null when unavailable. Missing-oracle or failed-mask rows use the original trace unchanged in the filtered diagnostic. Neither a passing oracle on a held-out finite set nor the existence of a mask is proof that it is geometrically certified for unsampled queries.
* For the prior lemma's precise model (complete exact deterministic best-first, fixed per-leaf lower bound, same physical-ID tie rule, one original ID per leaf, no preseeded exact distances or speculative reads, no batching that changes which leaves are evaluated), the filtered set of leaf IDs is the exact logical read-set saving **if those algorithm assumptions really hold**. This model is optionally labeled exact_best_first_same_leaf_bound. The evaluator additionally checks observed output equals supplied oracle, unique logical requests, and all oracle IDs among accessed IDs; it reports compatibility rather than attesting the algorithm satisfies the model.
* All other algorithms, including graph-based or approximate ANN, should be marked other_or_unknown. On oracle-audited queries the computed intersection only measures excluded-read opportunity: an intermediate vector can have navigation value even when it is not in the exact result. Filtering its traversal could change the route or stop condition. Thus no safe graph acceleration claim follows from a smaller filtered diagnostic count.

## Page model and what numbers mean

For each supplied window, compute unique requested page tuples. A single page containing many read vectors is requested at most once in that window. At window start determine which distinct pages are resident; the rest are simulated page misses. Count contiguous missing-page runs by same file + consecutive page index, cutting any run at maxRunPages. No gap-reading, prefetch or compressed-byte sizing. The model treats the window's working set as pinned for its consumption and updates LRU for the next window by deterministic first-touch page order, evicting oldest entries above capacity. This is one explicit, reproducible hypothetical buffering policy, not a universal device/cache model.

The report separates:
- Logical vector requests (repetitions count), sum of unique vectors within each query, and distinct original IDs across workload.
- Known logical payload bytes and unknown-payload requests.
- Logical page references through all original requests, distinct page requests within each supplied window, simulated hits and simulated missing pages.
- Simulated fixed-page bytes and number of bounded contiguous read runs.
- Cold-per-query and shared warm-LRU results, independently simulated for baseline and the mask-filtered diagnostic.
- Static candidate storage, used masks, oracle validation failures, and exact-model compatibility versus other-model opportunity.

A proposed mask can save many logical vector requests but no missing pages because removed IDs share pages with kept IDs or their pages are already resident. Fewer simulated page reads may still increase read-run count, and the warm trace can trade an earlier avoided read for a later extra miss. Baseline warm state is never given to the filtered simulation. We do not infer actual disk reads from logical requests or from these simulated misses: filesystem cache, engine buffering, compression, prefetch, asynchronous overlap, page targeting, query scheduling, routing cost and construction costs remain separate. Supplied baseline coalescing windows are held fixed for comparability; an actual changed query planner could change them.

## Replay findings

The six-query synthetic example demonstrates both rejected and accepted mask-oracle checks, repeated reads, other-model opportunity, multipage vectors and shared pages. It goes from 16 to 10 logical requests, simulated cold misses 16→11, shared-cache misses 8→4, without asserting actual I/O. Separate controls:
* Two requested vectors share one page: removing one logical request changes neither cold nor warm page reads or runs.
* In a two-query warm-transfer fixture, one fewer logical request produces zero total warm page savings; the later query has one additional missing page. The contiguous-read-run total actually **increases by one** after filtering, because the baseline loaded adjacent pages together earlier.
* A preload example has one cold miss and zero warm misses for the same read.
* Unsafe and missing-oracle masks retain the baseline trace, not false confidence.
* Independent list-based cache and contiguous-run oracle on 18 parameterized workloads covering 1,134 randomized queries: all 288 aggregate cross-check fields pass across cold/shared and baseline/filtered cases.

For a real offline pilot, export a pinned stock snapshot and logical-ID access trace with actual page placement if available; make the geometry-based masks offline and obtain an independent complete exact top-k oracle on a separately held-out query set. Run this evaluator to determine whether simulated page, run, or vector savings justify a real engine experiment. Measure actual index build/storage, latency and page/device counters separately. There is no production connector or external-data acquisition in this package.