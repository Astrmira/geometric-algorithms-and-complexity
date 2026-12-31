# C4 G=10.25, projection class 1

Complete exact exclusion for this class only; classes 0,2,3 remain open, classes 4,5,6 were closed in T6175. All five original compressed chunk hashes plus concatenated XZ and decompressed raw hashes verified natively.

Root executed the independent checker on the archived compact input: 218363 base rows including box, 325 leaves, 87 splits, 23335 input positive weights after earlier compaction, zero holes. The 23096 weights in the manifest refer to the earlier original replay before compaction. The checker additionally recompresses checked output, so the final READY hash is intentionally not the input archive hash.

Replay:
{ printf '1 17\n'; for f in compressed0-3.b64 compressed4-7.b64 compressed8-11.b64 compressed12-15.b64 compressed16-16.b64; do cat "$f"; printf '\n'; done; printf -- '-1\n'; } | python checker.py
