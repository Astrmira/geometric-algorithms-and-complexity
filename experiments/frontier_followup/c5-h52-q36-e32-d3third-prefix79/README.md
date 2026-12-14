# Third three-low H52 Q36/E32 degree stratum: exact exhaustion

This exhausts the third degree key (7,6,6,5,5,5,5,5,4,4,4), not the
full H52 question. All 1,830 cores (global IDs 107–1936) have been
processed. The 28 labeled graphs reduce to 20 linker classes, all
excluded: nine have no separating cell, four exceed capacity,
six have an empty five-set, and one violates GF(2) consistency.
See RECEIPT.txt for individual outcomes.

Use the previous [two strata packet](../c5-h52-q36-e32-d3top-complete/README.md)
with an additional symmetry cut. Compute the exact automorphism group of
each core by invariant color refinement followed by adjacency-preserving
bijection search. Store its action on 11-bit contact masks. Keep only the
lexicographically largest extension mask sequence under this group,
using the stabilizer of the assigned rows at every node. Exterior twin
ordering remains valid: the full valid assignments are invariant under
both core automorphisms and exterior twin permutations; the joint orbit's
lexicographic maximum satisfies each rule separately. All induced guards,
degree-key pruning and 14 exterior patterns are unchanged.
There is no assumption that color classes characterize automorphism orbits.

The 58 receipts processed 9,846,719 depth-three prefixes and 545,125
depth-four prefixes. Other degree keys are outside this packet.
Run `RECEIPT=1 sh replay.sh | diff - RECEIPT.txt` for the terminal
check, or omit RECEIPT for the full 58-shard enumeration and check.
