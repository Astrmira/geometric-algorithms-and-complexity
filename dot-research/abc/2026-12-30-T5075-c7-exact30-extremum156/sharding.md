# Deterministic complete sharding of the native quota replay

The attached quota-split.cpp differs from quota.cpp only in the entry counters and subtree admission at a predetermined recursion depth K. It retains exactly the same quota assignments, recursion, and pruning.

At every recursive invocation of depth below K, increment a common prefix counter. At depth K, enumerate all frontier invocations in the original deterministic DFS order by ordinal j=0,1,..., including invocations that will immediately fail a pruning test. Shard i out of P retains exactly those with j mod P=i; skipped nodes return before any state modification. All deeper invocations within an admitted frontier subtree are counted, including its root. The original recursion restores all state on returning, and neither counters nor solution count affect child generation. Thus running each shard regenerates exactly the same prefix tree and frontier order, unaffected by explored/skipped descendants. The admitted subtrees are pairwise disjoint by ordinal and their union is the complete original search below depth K.

For a complete P-shard replay, aggregate

    original visits = common prefixVisits (counted once) + sum_i visits_i,
    original solutions = sum_i solutions_i,
    original deepest = max_i deepest_i,
    sum_i selected_i = common frontier.

All shards must exit successfully and report the same prefixVisits and frontier. The last argument -1 is a list-only run: count the common prefix and frontier and explore no subtree. This is an accounting control, not an upper certificate.

Recommended commands:

```sh
g++ -O3 -std=c++20 -pipe quota-split.cpp -o quota-split
./quota-split 30 5 5 13 12 8 -1
# Run ALL eight shards, sequentially or in parallel:
for i in 0 1 2 3 4 5 6 7; do
  ./quota-split 30 5 5 13 12 8 "$i" > "shard-$i.txt" &
done
wait
cat shard-*.txt
```

This should produce common prefixVisits=115987 and frontier=101653. The aggregate original count must be 15,798,404,343, deepest 148, zero solutions. Other valid shard counts/depths are possible. At K=16 there are 1,303,531 common prefix visits and 1,121,023 frontier roots, useful for finer distribution. A direct unsharded run completed in approximately twelve minutes wall time on the available research executor, concurrently with other computations. Actual scheduling may vary.

Independent accounting control on a target that has positive accepted paths: n=12, base=4, extra=1, minJoint=12, length 51. One unsplit traversal gives 145347 visits and 224 accepted paths (including duplicated waiver branches). Four shards at K=8 give 60 common prefix visits and 17 frontier roots; their visited-subtree counts are 107145,12620,14662,10860 and solution counts 166,20,21,17. They sum to exactly the unsplit visits and accepted paths. The native outputs in split-control.txt include both lists for n=30.

The original full n=30 completed replay in results.txt is already the worker's exact upper proof; the shard entry point enables a second full run with explicit disjoint accounting rather than sampling.
