# Fourth three-low H52 Q36/E32 degree stratum: cores 1937–4736

This certifies the first 2,800 cores of the fourth key
(6,6,6,6,5,5,5,5,4,4,4). The full key has global IDs 1937–5417.
The 70 shards examined 21,919,844 depth-three and 1,433,801 depth-four
prefixes. The 102 labeled graphs reduce to 60 linker classes, all
excluded: 31 cell, 8 overload, 20 empty-five-set, and 1 GF(2).
No terminal class survives in this prefix.

The [third-stratum packet](../c5-h52-q36-e32-d3third-prefix79/README.md)
explains the exact automorphism pruning, degree and induced
guards, and 14 exterior patterns. Nothing after core 4736 is
asserted here, and this does not exhaust H52.

Run `RECEIPT=1 sh replay.sh | diff - RECEIPT.txt` for the terminal
check on the certified label set; omit RECEIPT to regenerate the
shard counts and labels too.
