# A1: linear sparse event-state overlay removes the extra post-seed logarithm for approximate top-k SET retrieval

## 1. Scope and result

Keep the same continuous-event weighted full-band graph and the weak/rankwise approximate top-k query construction, using λ=2, A≥max(256,ceil(64+64/ε)), M=2A+4, c=16/A. A linear-size auxiliary sparse event overlay gives O_{d,ε}(log(n+2)+k) total **post-seed** index and output operations, and O_{d,ε}(log(n+2)) actual query-distance evaluations. The overlay can be constructed in O_{d,ε}(n log(n+2)) additional arithmetic/index operations from the already assembled true full-band interval/event data. Thus, given any labeled actual seed x with true distance d_x≤2r_1, this is a complete rankwise approximate top-k **set** retrieval algorithm in O_{d,ε}(log(n+2)+k) time in the fixed-dimensional arithmetic/distance model, without scoring all output labels. Existing arbitrary-start strict graph navigation still uses O_{d,ε}(log²(n+2)) metadata time to obtain that seed, so the full arbitrary-start query retains that bound and is not asserted to be O(log n+k). Sorted output/scoring requires additional output distances/sorting as before. This is static preprocessing, not a dynamic-update result.

## 2. Sparse actual event neighborhoods and storage

For event t_i (i≥1), let K=ceil(3A/16+4)<M. At each active label v∈N_i, store the neighbor list of every other w∈N_i with true ||v−w||≤K t_i, but create a row only if this list is nonempty. At t_0=0 all lists are empty. Each actual row is O_d(K^d) by separation. If a pair of actual length L occurs in such a row, both endpoints remain active at t_i and N_i is strictly >t_i-separated, hence
    L/K ≤ t_i < L,     t_i < T_*,
where T_* is the earlier drop radius of the pair. As K<M, L/M≤t_i<T_*, so this pair has a nonempty actual continuous band interval already stored in the previous graph. The first-drop packing proof gives O_{d,ε}(n) such distinct pairs in total, even if they are reused at other event scales. Actual event radii grow at least by factor 2, so at most 1+ceil(log₂ K) event radii lie between L/K and L. Each pair thus appears at only a fixed number of event rows.

Consequently all actual nonempty event neighborhood entries and row keys, summed over labels and event indices, occupy O_{d,ε}(n) words. Construct them from the original pair intervals: identify the earlier drop T_*, binary search the already sorted actual event scales for the first positive event >=L/K, and emit the two neighbor entries at every event index with t_i<T_* (and L/K≤t_i<L). All such pairs are actually live there, and the strict separation guarantees the loop has the fixed length claimed. A pair with no qualifying event produces nothing. Inclusive L=K t_i and strict t_i<T_* are preserved. Sorting entries by label and event costs O_{d,ε}(n log(n+2)). No complete active net is scanned per event.

For each label v, its sorted array of sparse state records consists of precisely these event indices:
1. i=0, with weight 1 and empty neighbor list;
2. an event where v is active and has a nonempty stored neighbor list;
3. an event where v is active and its weight increases by receiving any dropped neighbor's old mass.
Coalesce repetitions. Each record stores v's exact mass at that event and the list of actual neighbor labels with their own **actual event masses**, computed using the child-prefix mass lookup from the previous result. Weight-increase events have total O(n) incidences because exactly n−1 labels drop. Additional total storage and construction costs are as in §1. For any event while v is active that lacks a state record, its neighbor list is empty and its mass is identical to its most recent sparse state.

Every dropped label u has its true parent v survive at that event and strictly increase mass. Hence v has a stored event state exactly at u's D(u). Store with that drop edge a direct pointer to v's record including its position in v's sorted sparse state array. Also store each label's initial state and the root's last event state. For n>1 the final root event increases the root's mass, so this state exists. These pointers can be resolved while sorting/merging event records or by binary searches, still within the stated build/space bounds. Thus no query-time dictionary, hash probability or range-tree predecessor complexity need be invoked to access these special states.

## 3. Direct count test at one sparse state

Given q, k and true 2-nearest seed x, as before define R_i=t_i/c. If d_x>2R_i, the count test is a valid NO. Otherwise for v=anc(x,t_i), every N_i center w within R_i+2t_i of q lies at physical distance
    ||w−v||≤3R_i+4t_i≤K t_i
because d(q,v)≤d_x+2t_i. Self is explicitly included. Thus at any sparse state of this v at event i, its stored row contains all possible selected centers. Check their true distances to q against R_i+2t_i, sum their stored actual masses, and return YES iff this sum≥k. This exactly matches the prior count test, including predicate early NO and closed-distance threshold. Only a fixed number of list entries and candidate scores are examined, with already stored exact masses: O_{d,ε}(1) index operations and query distances per sparse-state count test.

At an event where the active v has no state record, there are no stored neighbors and therefore no other eligible center if the early-NO test has not already applied. The count is either zero or the unchanged v mass. Specifically, for an interval of such missing states after a recorded state u of v, the test is YES iff all three hold:
    mass(u)≥k,
    d_x≤2R_i,
    d(q,v)≤R_i+2t_i.
The seed score and v score can be cached; the remaining checks depend only on exact actual event radius t_i. This rule only applies to events where v is active ancestor of x and no sparse record exists. It requires no scan of the ambient net, no approximate fallback and no score evaluation per missing event after the cached v score.

## 4. Three direct binary searches on actual sparse states

For distinct stock, if r_k=0 (equivalently k=1 and a true 2-ANN seed has d_x=0), return that seed. For n=1 return its label. Otherwise start at t_0=0 with a valid NO. Evaluate the final root state at t_h, which is a direct pointer. If NO, the earlier root-diameter argument provides the desired rankwise approximate set by any k original labels; nothing more is needed.

If that final test is YES, walk the seed x's drop-parent chain, of length O(log n), using the stored pointers at each drop to form a small sequence of ancestor group starts:
    (0, initial state of x),
    (D(x)'s event, receipt state of parent(x)),
    (D(parent(x))'s event, receipt state of next parent), ...
The groups start at strictly increasing event indices. From a group's start through the event immediately preceding the next group start, the seed's actual ancestor is that group's label. Append the final root state as a sentinel if it is not already the last group start. If x reaches root earlier, this sentinel is a second pointer to the same root label at a later event.

Binary search this small sequence of group pointers with known initial NO and final YES, using §3's direct count at each intermediate start. Keep a concrete NO endpoint and a concrete YES endpoint; no monotonicity of approximate counts is assumed. After O(log log(n+2)) tests there are adjacent group boundaries L (NO) and H (YES). All event indices in [L,H) have the same ancestor v (the label of L). H either is v's drop event, at which v is no longer active and its sparse list ends before H, or is the final root-event sentinel, at which v is already root. In the latter case H's state is the final entry of its sparse array. Thus the subarray of v's sparse states in [L,H) has known direct boundaries:
* its first position is the record pointer of L;
* if v drops at H, its right-exclusive position is the length of v's array;
* if H is the final root sentinel, its right-exclusive position is the sentinel's own array position.
No additional search along v's row array is needed to find these bounds. Append H as a conceptual known-YES sentinel; never query a dropped v at it.

Binary search the bounded sparse subarray using direct §3 counts at its actual record midpoints, maintaining a known NO and YES as before even if predicates oscillate. After O(log(n+2)) tests this finds two consecutive sparse-state endpoints p (NO) and q (YES, possibly the conceptual H sentinel). There are no stored states for v at any actual event strictly between p and q, and v remains the seed ancestor at these indices. At every one of those missing states, apply the exact cached empty-row rule of §3, using the known mass from p. Binary search the original global sorted event-index array between p and q, with endpoints constrained by their known NO/YES labels. Each such midpoint is genuinely missing from v's sparse list, so no additional row lookup or cluster prefix search is needed. This final binary search takes O(log n) metadata comparisons and only one possible new actual score to cache d(q,v).

The result is two consecutive actual global event indices i,i+1 with a genuine NO at i and YES at i+1, as required by the previous aspect-gap query proof. The proof only relies on retained labels of search endpoints at every stage, not on an approximately counted monotone mass profile. Larger empty raw-event ranges do not require a scan. Special event-zero and empty-list states are represented explicitly. Group boundaries and the final sentinel are true actual event pointers whose stored masses match the graph state at that event.

Using the already established final pre-event gap enumeration on that actual N_i (constant-size live band probes from seed ancestor and child-prefix masses), recover O_{d,ε}(1) relevant centers and output exactly k labels with the previous rankwise-set bound. This adds O_{d,ε}(log(n+2)+k) metadata/output operations. Summing the three searches and final selection proves O_{d,ε}(log(n+2)+k) post-seed total time with O_{d,ε}(log(n+2)) actual query distances. The initial seed route, if required, remains O(log² n) metadata time. In particular the improvement is useful given an external or already available certified 2-ANN seed, but does not silently remove its acquisition cost.

## 5. Exact independent controls

The replay builds sparse state records directly from the real weighted hierarchy's stored interval pairs on the nine actual top-k test stocks. For all active states it independently checks that the sparse row has exactly every physical neighbor within K t_i and that stored target/source weights, or predecessor state's unchanged weight in a missing row, equal the tabulated physical net masses. It then replaces the earlier count-based gap search with the three-stage group/row/raw search. Every sparse and every missing-event direct count is compared against the full true active count for the same query; the final two actual consecutive event indices must satisfy a legitimate NO/YES bracket, not merely a record-array bracket. It checks all previous physical final top-k outputs including rankwise sorted distance, strict early cutoffs, nonexact witness, ties, large aspect gaps and final-root NO. Full incidence/reference scans are audit work, not algorithmic query costs.

Nine banks, 173 actual points, 70 events with 799 total active occurrences. 460 sparse state records, 1,868 directed neighbor entries, 799 complete true row and mass checks. For 911 queries and 5,439 top-k requests, 17,543 direct state count checks (5,035 group and 7,360 row midpoint checks plus final-state checks), 642 nonstate raw gaps and 1,497 direct missing-state count checks, all exact. 4,623 genuine adjacent event-gap resolutions, including 310 squared huge-gap controls, 525 final root NOs, 55,561 actual rankwise set comparisons, 34,357 exact early-prefix checks, 1,412 zero ranks and 1,433 partial final cluster truncations. All pass. Instrumentation counts distinguish score requests from true reference scans; the build and query bounds are theoretical and not a claimed measured speedup.

Files: proof.md, replay.js, data.json.
