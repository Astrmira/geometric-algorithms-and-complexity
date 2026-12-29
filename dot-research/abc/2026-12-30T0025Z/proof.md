# C7: exact N=8 exclusion of thirteen equal-width pairs, separate full and sharded replay

The result is \(M_{\rm pair}(8)\le12\), not a claim of twelve-pair attainability. The necessary-condition proof is the same weak-winner DS3 encoding and two-word offset rank obstruction developed in c7-pair-two-word-cut, reproduced here operationally for a standalone replay. The old/new scores are arbitrary real polynomials of degree at most three with real distinct offsets; arbitrary positive pair displacement, weak maximum ties, different adjacent competitors, and differing effective label sets are allowed.

## Necessary order condition

A marked old run (a,b) of A and shifted overlapping new run (c,d), a<c<b<d, requires d_A>d_B for any old maximizing competitor B tied at b, and d_C>d_A for any new tied competitor C at c. Encode each list as a DS3 word by collapsing identical score functions to representatives and inserting one tied representative at each isolated maximum tie that interrupts the same winning class. The weak maximal sample sequence is DS3 because a nonzero difference polynomial can change assigned weak signs at an odd root at most once and at an even root at most twice, no more than root multiplicity. The total is at most three; thus five alternating symbols are impossible. Marked positions are finite/internal, pairwise nonadjacent in each word, and have identical ordered owner sequences. Their two sets of directed strictly descending offset inequalities must be simultaneously acyclic.

An old and new encoded word may use different subsets of the original eight labels. The exact search includes all canonical words with at most eight active representatives, not merely words using all eight. For thirteen internal nonadjacent marks any such word needs at least 27 runs. The established abstract maximum at eight letters is λ3(8)=32 (v5 04-counts.tex).

## Standalone rank-code replay

The survivor recurrence from monograph 04-counts.tex stores surviving canonical labels in last-occurrence order. Repeat a nonfinal survivor x, deleting smaller first-appearance ranks on its right, move x to the end; a fresh label appends the largest unused rank. After standardization, the permutation and unused count determine an exact maximum continuation length by this recurrence. The replay verifies λ3(8)=32 on the initial state. Any prefix whose exact continuation capacity cannot reach 27 is pruned.

For each eligible word enumerate thirteen nonadjacent internal marked positions. For the two roles separately add the necessary directed inequalities, tracking transitive closure and pruning cycles at once. A marked owner cannot have either extreme absolute offset rank: it needs a smaller old successor and larger new predecessor. For a marked owner sequence, canonically number owners by their first appearance among marks. Enumerate the total-order positions possible for these marked owners under each single-side inequality graph; encode just their absolute ranks in the full eight-label offset order (using anonymous unmarked labels in the remaining slots). Two sides admit a compatible alignment and union offset order exactly when the marked patterns and absolute owner-rank codes agree: remaining labels, including labels absent from one word, can be aligned by their anonymous unused ranks. Conversely any actual joint total order yields the same code. Thus checking intersection between the two rank-code sets for every marked pattern is sufficient to establish this necessary-condition exclusion.

The standalone script replay-n8.js defaults to N=8,m=13,Lmax=32. The actual single-process run used Node with --max-old-space-size=4096 and completed with no compatible code. This is an observed successful heap allowance, not a measured minimum or peak resident memory. Counts: 113,574,912 visited canonical prefixes; 35,466,047 suffix-pruned; 2,975 suffix states; 20,301,320 long words; 92,053,124 acyclic marked records; 39,862,508 cycle prunes; 980,699 marked patterns; 1,906,168 total emitted rank-code occurrences, 242,610 stored distinct side codes; 5,298,861 cached closure/owner-set entries, 86,754,263 cache hits; no intersection.

## Optional reproducible prefix sharding

For lower per-process memory, choose a prefix depth D, for example 8, and number K of shards, e.g. 8 or16. Each shard deterministically enumerates every legal canonical prefix of length D in the same survivor-DFS order. Prefix index modulo K assigns it to exactly one shard. That shard traverses its descendant subtree using the identical suffix pruning and marker enumeration. Every candidate word has length≥27, so for D≤27 this partitions all candidate words without omission or overlap. The default standalone full traversal is unchanged.

Example shell usage:
```sh
node --max-old-space-size=4096 replay-n8.js
# Alternatively run shards, each emits its actual rank-code sets:
for j in $(seq 0 15); do
  node --max-old-space-size=2048 replay-n8.js --shards 16 --shard "$j" --prefix-depth 8 > "shard-$j.json"
done
node replay-n8.js --merge shard-*.json
```

A shard result alone does not certify nonexistence: old and new codes from different shards may match. The merge explicitly validates common parameters, distinct complete shard indices and selected-prefix counts, unions actual per-pattern side code sets, and tests all cross-shard intersections. It reports a matching pattern/code if any is found. If any individual shard reports a local candidate, no exclusion is certified. Since this is a necessary test, any candidate is not by itself a geometric realization.

The sharding implementation was independently controlled on the complete N=5,m=6 exclusion with four shards at prefix depth5. Their selected-prefix counts were 4,4,3,3 summing to the total 14; merged counts were 5,576 long words, 28,390 acyclic marked records, 1,048 emitted rank codes, 94 distinct stored side codes, and zero intersection, exactly matching the one-process replay. The N8 full run above is the actual completed large exclusion; the N8 sharded option is a verified repartition algorithm, not an additional claim of a completed second full N8 sharded run.

This excludes thirteen or more pairs by discarding excess marks. It neither proves twelve pairs attained nor rules out a finite eight-label module with ten or more pairs, which could still improve the separate module-amplification lower bound.
