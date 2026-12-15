# H52 Q36/E32: two-low core receipts through 1560

This completes the local core range 1–1560 under the two-low guards
of [the first two-low packet](../c5-h52-q36-e32-d2-through-90/README.md).
The first two keys are fully excluded. The third key is local IDs 1081–6111.

The 47 labeled graphs reduce to 33 linker classes, all excluded
(20 cell, 8 empty-five-set, 1 GF(2), 4 overload). The counts and terminal receipts record the exact scope.
This is not a resolution of H52.

Run RECEIPT=1 sh replay.sh | diff RECEIPT.txt - for terminal replay.
Omit RECEIPT to regenerate the contiguous shard enumeration.
