# Preserving a linear number of net matches costs quadratic precision

Fix θ>0 and C≥0. In the fixed-arity depth-L product table, suppose
an exp(−ηL) fraction of the indexed queries retains at least θ(L+1)
of its prescribed positive decisions and introduces at most C(L+1)
false positives in total. For some η,c>0 depending only on θ,C
and arity, ordinary three-dimensional open balls then require at
least cL² bits, under the conventions of
[the many-matches theorem](../c2-many-matches/README.md).
No individual decisions are protected in advance.

In particular, if a query differs in Hamming distance by at most
(1−θ)(L+1) from its entire target column then these hypotheses
hold with C=1. The all-empty answer costs L+1 errors per column;
hence saving even a constant fraction of its error on a
subexponentially dense set of columns incurs quadratic precision.
More generally the same applies to precision and recall both
bounded below by positive constants on that many columns.
This concerns sparsity-normalized error, not a constant fraction
of **all negative rows**.

**Proof.** Suppose a contrary sequence has joint budget b=o(L²)
and qualifying fraction exp(−o(L)). As before the one-sided
transfers apply to the actual answers. Take b≥L log q with q
the fixed arity. Choose B→∞ slowly with q^{10B}B² b=o(L²).

Call a matched height clean if it has at most
T=⌈2C/θ⌉ false positives. At least θ(L+1)/2 heights are clean.
Fix an integer K>8(T+1). In each qualifying column greedily choose
n+1 clean heights v₀<⋯<v_n at gaps ≥KB, with n=⌊θL/(4KB)⌋,
as in the many-matches proof. At each chosen height, for each
false positive row, **mark one displayed digit where it disagrees
with the querying word pair**. Such a digit exists since there is
only one prescribed positive there. At most (n+1)T digit positions
are marked, counted over both words and all chosen heights.

In each of the two gap intervals
(v_{j−1},v_j] vertically and (L−v_j,L−v_{j−1}] horizontally
take its first K consecutive disjoint B-digit packets. A gap is
bad if on at least one side every packet contains a mark. Since
the intervals are disjoint within each word, fewer than n/2
gaps are bad for large L. Keep v₀ and **the right endpoints of
the first m=⌊n/2⌋ good gaps**, taking one unmarked packet on each
side from each such gap. After omission of intermediate heights,
each packet still lies inside the corresponding enlarged gap.
All marked digits stay frozen.

Record the original height list, the good-gap choices and packet
indices. Their combined count is at most
$$
 {L+1\choose n+1}2^n K^{2m}=\exp(o(L)).
$$
Do not record marked digits. One common record serves exp(−o(L))
of all columns. Freeze all other digits using one common assignment
of at least mean density; in retained rows at the chosen heights
keep only displayed words agreeing with the frozen digits. Every
false positive at these heights was marked at a displayed digit
not in the free packets, hence disappears. The original correct
hit survives. This argument holds individually for every surviving
column although its actual marked positions may differ.

As in §2 of the many-matches theorem this gives a full-decision
Q-ary subtable on an exp(−o(m log Q)) fraction of columns with
Q=q^B and m log Q=Θ(L). The sequential lemma there contradicts
Q^{10}b=o(m²). This proves the claim by diagonalization.
