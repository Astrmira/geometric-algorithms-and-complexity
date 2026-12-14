# Fourth three-low H52 Q36/E32 degree stratum: cores 1937–3456

This certifies the first 1,520 cores of the fourth key
(6,6,6,6,5,5,5,5,4,4,4). The full key has global IDs 1937–5417.
The 38 shards examined 12,791,145 depth-three and 821,222 depth-four
prefixes. The 56 labeled graphs reduce to 35 linker classes, all
excluded: 20 cell, 5 overload, 9 empty-five-set, and 1 GF(2).
No terminal class survives in this prefix.

The [third-stratum packet](../c5-h52-q36-e32-d3third-prefix79/README.md)
explains the same exact automorphism pruning, degree and induced
guards, and 14 exterior patterns. Nothing after core 3456 is
asserted here, and this does not exhaust H52.

Run `RECEIPT=1 sh replay.sh | diff - RECEIPT.txt` for the terminal
check on the certified label set; omit RECEIPT to regenerate the
shard counts and labels too.
