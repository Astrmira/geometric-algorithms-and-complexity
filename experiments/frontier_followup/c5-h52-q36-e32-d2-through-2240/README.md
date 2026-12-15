# H52 Q36/E32: two-low core receipts through 2240

This completes the local core range 1–2240 under the two-low guards
of [the first two-low packet](../c5-h52-q36-e32-d2-through-90/README.md).
The first two keys are fully excluded. The third key is local IDs 1081–6111.

The 57 labeled graphs reduce to 39 linker classes, all excluded
(23 cell, 10 empty-five-set, 1 GF(2), 5 overload). The counts and terminal receipts record the exact scope.
This is not a resolution of H52.

Run RECEIPT=1 sh replay.sh | diff RECEIPT.txt - for terminal replay.
Omit RECEIPT to regenerate the contiguous shard enumeration.
