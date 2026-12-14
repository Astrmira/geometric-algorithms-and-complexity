# Fourth three-low H52 Q36/E32 degree stratum: cores 1937–2336

This certifies the first 400 cores of the fourth key
(6,6,6,6,5,5,5,5,4,4,4). The full key has global IDs 1937–5417.
The ten shards examined 2,986,341 depth-three and 214,827 depth-four
prefixes. The 18 labeled graphs reduce to 12 linker classes. There
are seven cell, one overload, three empty-five-set, and one GF(2)
exclusions. No terminal class survives in this prefix.

The [third-stratum packet](../c5-h52-q36-e32-d3third-prefix79/README.md)
explains the same exact automorphism pruning, degree and induced
guards, and 14 exterior patterns. Nothing after core 2336 is
asserted here, and this does not exhaust H52.

Run `RECEIPT=1 sh replay.sh | diff - RECEIPT.txt` for the terminal
check on the certified label set; omit RECEIPT to regenerate the
ten shard counts and labels too.
