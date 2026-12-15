# H52 Q36/E32: two-low core receipts through 1080

This completes the local core range 1–1080 under the two-low guards
of [the first two-low packet](../c5-h52-q36-e32-d2-through-90/README.md).
The first degree key remains fully excluded. The second key is also fully excluded: all 1,065 cores
with local IDs 16–1080 are certified. The third key starts at 1081 and
is not covered here.

The 6 labeled graphs reduce to 4 linker classes, all excluded
(3 cell, 1 empty-five-set). The counts and terminal receipts record the exact scope.
This is not a resolution of H52.

Run RECEIPT=1 sh replay.sh | diff RECEIPT.txt - for terminal replay.
Omit RECEIPT to regenerate the contiguous shard enumeration.
