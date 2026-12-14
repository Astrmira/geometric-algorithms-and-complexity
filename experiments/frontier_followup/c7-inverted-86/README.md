# The inverted C7 chart alone has exact strong-net number 86

Let X be the [135 integer sites](../c7-int32-621/README.md), and apply
Yᵢ=(Xᵢ−p)/||Xᵢ−p||². For **every** p in [−1,1]³ in the listed grid units,
the minimum number of sites meeting every bounded open ball containing
at least three Y-sites equals **86**. One fixed choice works throughout
the cube. Thus the origin-inverted chart has strictly smaller optimum
than the original chart (87) or the [common two-chart problem](../c7-two-chart-minimum/README.md)
(87). The labels of the sites, not a preassigned roster of 621 tests,
are transported. This does not determine a minimum over all poles.

## Lower bound: 6,732 strict triples, no omission of 50

For each old ball witness in the [compatibility files](../c7-grid-strong-net-compatibility/README.md)
whose listed radius places the origin strictly outside, reuse its center.
We add 225 witnesses (extra.txt): three zero-based indices, three center
numerators, and a signed denominator k. Its absolute value d is the
denominator; positive k requests an interior, negative an exterior.
The checker independently verifies **every** target triple by ordering
sign(k)||d X−c||², where c is the numerator vector. The three target values
are strictly smaller than all other site values and also smaller than
the value at p. Indeed the value at p can fall from its value at zero by
at most 2d||c||₁ + 3d² [k<0]. A strict intermediate threshold therefore
gives a genuine signed cap with p strictly outside. Under inversion
the resulting positive-inside polynomial has negative leading quadratic
coefficient (equal to its value at p), so this nonempty trace is cut by
a **bounded** open ball. No assertion of exhaustive geometric enumeration
is needed.

The census reuses the 27-site groups and compatibility recursion, not
the old numerical caps or pair bounds. For a 50-site omission avoiding
these triples, let its deficits from the five within-group maxima
(13,12,12,14,12) be dᵢ. Their sum must be 13. Each local candidate is
enumerated in increasing bit order, excluding any third vertex completing
a triple with an already chosen pair. Each candidate records all vertices
forbidden by its pairs. For each group pair search by increasing combined
deficit for a compatible pair (neither forbidden mask hits the other
block); the first feasible deficit gives a necessary lower bound.
Exactly 987 deficit vectors remain, with all dᵢ≤10 (asserted, not
truncated). In the global search the next block has smallest remaining
domain. Pair tests check all two-group triples; the new block plus each
previously assigned block forbids the third site of any three-group
triple in a remaining group. All 987 profiles fail. A larger omission
would contain one of size 50.

## Upper bound: exactly certified geometry, not just the finite list

Omit the 49 labels U in verify.py. Each row of supports.txt gives five
site labels and then m=2 or 3. The first m labels are omitted, the
others selected. Write Wᵢ=(Xᵢ,||Xᵢ||²) and Vᵢ=(Wᵢ,1).
At p=0 the signed maximal minors give coefficients w on these five
rows W satisfying Σwᵢ Wᵢ=0, positive on the omitted side and negative
on the selected side after a common sign choice. We check Σwᵢ≥0 and
the five Vᵢ form an invertible matrix.

For general p, uniquely expand V(p)=Σλᵢ Vᵢ in those five rows.
At zero λ=w/Σw (the sum cannot vanish by invertibility).
Each numerator replacing row i by V(p) has form a·p+e||p||²+h.
The verifier checks |h|>||a||₁+3 max(0,−sign(h)e), guaranteeing
the signs do not change on the entire cube. Thus
Σλᵢ(Xᵢ−p)=0, Σλᵢ||Xᵢ−p||²=0 and Σλᵢ=1. On the inverted sites put
μᵢ=λᵢ||Xᵢ−p||². Then Σμᵢ=0, ΣμᵢYᵢ=0 and
Σμᵢ||Yᵢ||²=1. For every prospective ball center z, therefore,
Σμᵢ||Yᵢ−z||²=1. A ball containing the first m sites strictly
and avoiding all the selected ones would instead force this sum
strictly negative. The 1,049 supports cover all 18,424 triples in U.
This rules out larger missed traces as well, regardless of ties.

Run python3 -B verify.py for all geometric certificates or
sh replay.sh | diff - CHECK.txt for the entire proof including the
C++17 census, with assertions enabled. The ten rows after the five
group maxima are group-pair indices and their new deficit bounds.
