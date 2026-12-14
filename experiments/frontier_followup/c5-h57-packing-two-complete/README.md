# C5 H57: maximum diamond packing two is already impossible

In the same sixteen-site C5 hypotheses, assume the missing exact-pair
graph H is K4-free and has 57 edges. Then its maximum packing of
disjoint diamonds cannot be two. This does **not** exclude other
57-edge cases or claim a universal floor of 64.

Fix two disjoint diamonds A,B. Let e be their mutual join size, R the
other eight vertices, E its edge count, and a,b the contacts from A,B
to R. R is diamond-free. Neither A+R nor B+R packs two diamonds
(adding the omitted diamond would pack three). Hence the
[weighted single-anchor inequality](../c5-h58-packing-two-complete/README.md)
still gives E+2a≤42 and E+2b≤42: its proof does not assume the total
number of edges. Thus 57=10+e+E+a+b≤52+e, so e≥5. The
[eight-join bound](../c5-h58-four-diamond-packing/README.md) also
does not assume that total and would imply at most 56 edges, so e≤7.

## Exact cases

* **e=5:** Equality is necessary at both single anchors. Exactly the
  same equality rosters as for H58 with e=6 apply, but try all five-edge
  joins in the final comparison. All 16,280 joined charts fail.
* **e=6:** The single-anchor inequalities and E+a+b=41 force
  |a−b|≤1. Enumerate residuals as before, putting the smaller attachment
  deficit first. With d_A=16−a, d_B=16−b the total deficit is E−9.
  The individual search goes to its rounded-up half; pairs use the
  exact total with difference at most one. There are 650,848 joined
  charts tested and none pass. The attachment precompute must use
  the rounded-up cap for both single and pair masks, exactly as the
  full attachment search does. Earlier receipts clipped it to the
  smaller side. The corrected case includes 317,856 additional
  final comparisons (245,960 at E=10 and 71,896 at E=12).
* **e=7:** Enumerate the ten normalized seven-join cores. The residual
  has E=8+d_A+d_B with E≤16. The twelve-site bound of 36 now says each
  diamond touches **at least 21**, not 22 as for H58, giving d_A,d_B≤7.
  At a full attachment roster also use |d_A−d_B|≤2, which follows
  from E+a+b=40 and the two weighted inequalities. Infer no missing
  edge during partial assembly. Allow every residual edge that individually
  passes necessary checks; reject if even their optimistic union fails
  the edge budget or any 21-touch bound. Full residual completion tests
  the exact edge budget, touch, diamond freedom in R, no triple packing
  and the other hereditary tests. Of 7,436,134 full rosters, 83,056
  reach edge search, with 550,771 edge nodes and zero survivors.

Only row totals, deficits and the final join differ from the verified
H58 programs. The single-anchor tests permit all attachments with
the explicit caps; no matching or geometric realization of a passing
partial roster is assumed. H57 with K4 or another packing number is
not settled.

Run all exact integer programs with a C++17 compiler:

    g++ -std=c++17 -O3 -march=native residual.cpp -o /tmp/c5resid
    g++ -std=c++17 -O3 -march=native e7.cpp -o /tmp/c5e7
    for e in 5 6; do /tmp/c5resid "$e" | diff - "E$e.txt"; done
    /tmp/c5e7 | diff - E7.txt
    sha256sum -c SHA256SUMS
