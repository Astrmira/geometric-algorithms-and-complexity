# Third three-low H52 Q36/E32 stratum: prefix and first survivor

This is a checkpoint within the third degree key (7,6,6,5,5,5,5,5,4,4,4),
not an exclusion of the whole stratum. In the ordered list of 1,830 cores
in that stratum (global three-low IDs 107–1936), IDs 107–185 have been
fully processed. There is one surviving full incidence label before
the final joint geometric screen. The ordinary linker leaves one class;
the joint binary cell/link check excludes it for lack of an admissible
separating cell. This is a useful survivor witness for testing filters
without needing to rerun the full labeled search.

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

The four receipts processed 322,544 depth-three prefixes and 23,796
depth-four prefixes. Other cores remain open.
Run `RECEIPT=1 sh replay.sh | diff - RECEIPT.txt` for the terminal
check, or omit RECEIPT for the full four-shard enumeration and check.
