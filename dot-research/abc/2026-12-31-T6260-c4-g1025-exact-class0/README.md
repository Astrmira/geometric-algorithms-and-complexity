# C4 G=10.25 projection class 0

Complete exclusion of this class only. Five of seven projection classes (0,1,4,5,6) now have complete certificate packets; classes 2 and 3 unresolved. All nine original chunks, concatenated XZ and raw SHA verified natively. Independent checker passed 221412 base rows including box, 903 leaves, 227 splits, 54179 compact-input positive weights, zero holes; manifest earlier precompact run 53726. Checker also recompresses output, so READY hash differs from input.

Run:
{ printf '0 36\n'; for f in compressed0-3.b64 compressed4-7.b64 compressed8-11.b64 compressed12-15.b64 compressed16-19.b64 compressed20-23.b64 compressed24-27.b64 compressed28-31.b64 compressed32-35.b64; do cat "$f"; printf '\n'; done; printf -- '-1\n'; } | python checker.py
