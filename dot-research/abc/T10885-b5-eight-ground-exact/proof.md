# B5 fixed-order universal-center exact eight-ground classification by consecutive-module prime reduction

**Status: complete exact finite physical feasibility through eight ground roots (nine total old labels).** The general R4 rectangle-cover condition remains unproved sufficient for unbounded rank. This is a new all-stock finite closure relying on the general consecutive-module prime reduction, not merely sampled graph feasibility.

Use the previously established actual necessary J, F*, and R4 conditions and the sibling general theorem proving that R4 is hereditary under arbitrary ground deletion and closed under consecutive substitution, with exact physical module gluing. At d≤7 ground roots, every stock satisfying these necessary conditions is physically feasible by the previously exhaustive exact classification. We now exhaust d=8.

## 1. Complete naturally labeled poset generation

Every actual universal-center neighborhood in fixed ground order has transitive nonedges oriented by that order (the old center-spoke Jordan condition). Equivalently its nonedge graph is the comparability graph of a poset whose given ground order is a linear extension.

To enumerate exactly all such posets for eight labeled ground roots in their prescribed order, start empty. At step j add the new largest label j to the preceding ground order; its predecessor set may be any downset of the preceding poset. Equivalently if a chosen predecessor i belongs to the subset, all predecessors previously assigned to i must belong too. Set exactly those comparabilities from earlier labels to j. This creates every naturally labeled poset exactly once: every such transitive subset has a uniquely determined predecessor list, and conversely the downset test guarantees transitivity after each insertion. Complement each relation to obtain the possible ground demand graph. No other graph could pass the first necessary center-spoke condition, so this covers all possibly physical stocks without enumerating every one of the 2^28 raw edge masks.

For each candidate apply the full ordinary Jordan crossing test J, the actual exclusive-tag F* fan-order test, and the pure arithmetic R4 compatible-rectangle cover search. The R4 cover checks all possible complete adjacent-interval rectangle candidates at each gap, and exactly branches on an uncovered edge with at most one selected rectangle per gap; every two selected rectangles must avoid the three proved forbidden interval inequalities.

Complete counts at d=8:
- Naturally labeled posets: 2,800,472.
- Full J passing: 198,852.
- J+F* passing: 102,030.
- J+F*+R4 passing: 94,751.
- Among these 94,751 survivors, exactly 91,715 have a proper nontrivial contiguous module, and exactly 3,036 are ordered-prime (none).
- R4 cover search visited 612,705 branch nodes in the full J+F* bank.

Every rejected candidate is impossible by the previous universal necessary laws; no finite layout failure is used as a negative proof.

## 2. All 91,715 nonprime survivors are physically feasible by the proved reduction

For any such stock, choose a proper nontrivial consecutive module S. Its compressed exterior graph (retain one representative of S) and internal graph (restrict to S) are both smaller induced ordered universal-center graphs. Each satisfies R4 by the general hereditary theorem, and the J/F necessary properties are preserved under induced restriction (the tests use retained original root statuses and order). Since both have strictly fewer than eight ground roots, their true feasibility follows from the exact d≤7 classification.

Apply the already proved actual physical consecutive-module substitution with a p/q matched gate and local realization on S plus a universal dummy. It preserves the exact old supports and actual plane embedding, because base and local old states share only the two gate states, and an old path that left and returned to the same side would create a forbidden dummy/proxy self conflict in the original side. Thus every one of the 91,715 nonprime stocks has a real physical witness by induction. It is not necessary to run a separate geometric construction for every individual nonprime stock; this is a mathematically justified shared constructive proof.

This is the key improvement over scanning all 94,751 physical networks: only the 3,036 prime stocks need new actual verification.

## 3. All 3,036 prime stocks have actual straight-chord witnesses

Use the exact signed chord crossing search from the six/seven-ground packets. Draw old points at sorted integer parabola parameters, compute exact rational crossing locations/order, and add only locally compatible switch signs. The fixed-layout sign search is pruned by monotone partial old-literal reachability: any forbidden demand already learned on a partially assigned switch graph remains forbidden after further switches, so these partial assignments can be discarded soundly. Every successful assignment is then built into its actual paid matched-pole comparison graph and checked by independent physical rotation face walking and old literal BFS.

First run, at most ten generic rational layouts per prime stock:
- 3,033 actual prime witnesses.
- 3,017 first-layout, six second-layout, one third-layout, four fourth-layout, two fifth-layout, one sixth-, one seventh-, one eighth-layout successes.
- 65,331 reachability checks, 3,513 sign search DFS nodes, zero cap hits.
- 95,001 actual paid pairs, 755,734 physical darts across those 3,033 positive stocks.

Only three prime stocks fail the first tested layout bank. They are not called negative: the fixed-layout test cannot exclude arbitrary order geometry, or even other convex spacing.

A second independent deterministic rational-layout sequence is run for those exact three stocks, allowing up to 2,000 layouts per stock. All three receive successful actual physical witnesses promptly, at layout numbers 1,3,4 respectively in this second sequence. Their exact ground support masks (28-bit lexicographic edge indices) and physical audits are:

| mask | paid pairs | physical darts | physical vertices | face walks | old demands | old self |
|---:|---:|---:|---:|---:|---:|---:|
|148742335|45|336|108|62|24|0|
|173916351|45|336|108|62|23|0|
|169722047|44|330|106|61|22|0|

The complete exact rational geometry parameters, crossing index pairs/orders, sign assignments and audited old supports for these three formerly missed stocks are retained in the native summary. The source reconstructs their physical matched-pole graph directly from these witness paths on replay. Consequently all 3,036 R4-prime stocks really are feasible. Across them, 95,135 actual paid pairs and 756,736 audited darts are constructed (not minimum budgets).

## 4. Exact finite conclusion and unresolved general problem

All 94,751 passing ground stocks at d=8 are physically feasible: 91,715 by general constructive prime reduction and the already exact smaller cases, and 3,036 by actual independently audited physical prime witnesses. All other ordered ground graphs are excluded by universal necessary conditions. Combined with previous d≤7 exact classification, this proves the fixed-order single-universal-center arbitrary-ground model exactly through eight ground roots.

Run `node replay.js` to reproduce the full naturally labeled poset and compatible-cover counts, exact physical prime sweep, and three successful independent layout retry witnesses. The random seed is explicitly reset before the second layout sequence, reproducing the stored runs.

The eight-ground result strengthens the natural general sufficiency conjecture, especially because every prime in the full range has some straight-chord physical witness. But it remains an exact finite statement; no claim that an arbitrary compatible interval cover can always be physically glued is made. The general prime reduction is already proved; what remains is an unbounded-size prime construction or a genuine larger obstruction. No minimum paid price claim is included.
