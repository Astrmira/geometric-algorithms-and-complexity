# Sixteen universal optimum nets and a 23-site free-motion barrier

For the [135 integer sites](../c7-int32-621/README.md), enlarge bounded
open balls in R³ to **all signed spherical caps**:
the positive sets of a||x||² + b·x + c, with no sign restriction on a.
These include open exteriors and affine halfspaces. At threshold three:

* The strong-net number for this **enlarged family** is exactly 87.
  There are exactly **16** labelled optimum nets. Of the 135 sites,
  77 belong to every such net and 38 to none.
* Thus no Möbius transformation taking the sites to finite points can
  improve the original bounded-ball lower bound of 87. In fact 87 is
  the minimum size of one common labelled net working simultaneously
  for **every** such transformation. The count 16 is for common nets,
  not necessarily for bounded balls alone.
* Moreover, move the following 23 labels arbitrarily and simultaneously
  in R³, keeping all points distinct, and optionally apply any such
  transformation before or after. There is still a common 87-site net:
  use all movers and 64 fixed labels. The labels, indexed from zero, are

      8 9 19 29 30 52 57 58 61 64 70 71 72 74 76 77 82 85 89 98 113 116 123

  This is one explicit free set, not all choices of 23 or a maximality
  claim. No assumption that the 621 specified triples survive is needed.

## Why the entire transformation family is controlled

Inversion about p sends x to (x−p)/||x−p||² up to similarity;
multiplying the pulled-back sphere predicate by ||x−p||² gives a
signed cap predicate again. Equivalently on the one-point
compactification, Möbius maps preserve round caps (allowing the
boundary through infinity). Conversely every nontrivial signed cap
trace is a bounded-ball trace in some such chart: make any boundary
ties strict by decreasing the constant infinitesimally, choose a
finite pole strictly outside the cap and off all sites, and invert.
The transformed predicate has negative leading coefficient and a
nonempty positive set, hence an ordinary bounded open ball.
A full trace is already obtained by a large bounded ball.

## Integer certificate and scope beyond Möbius

Lift a point to V(x)=(x₁,x₂,x₃,||x||²,1). A row of all-circuits.txt
lists six distinct labels followed by k=2 or 3. The signed maximal
minors of these six rows give a dependence whose coefficients are
strictly of one sign on the first k labels and the other sign on the
rest. Thus no linear functional can be positive on the former and
nonpositive on the latter. This is also a certificate after any
common linear map of the lifts and arbitrary positive individual
rescalings, including every positive-chart projective image of the
lifted data **tested with affine halfspaces**. This does not assert
that arbitrary projective maps of the original three-space preserve
ball traces.

Each line of nets.txt is the 48-site **omitted** set U of a proposed
net. For every triple in U the verifier finds such a circuit, with
the first k labels in that triple and all others among selected sites.
Consequently even a cap containing more than three omitted sites
cannot miss the net. For the first line we repeat the test excluding
the 23 movers altogether from both sides of every circuit; they are
selected, so the unchanged core suffices. No floating decisions enter
these checks.

## Exhaustiveness

The [6,793-trace certificate](../c7-grid-strong-net-compatibility/README.md)
already excludes nets smaller than 87. Its five local complement
caps sum to 63; a 48-site omission has deficit exactly 15. The
same pair inequalities leave 1,744 profiles, each individual deficit
at most 11. The replay changes only the completion line in the
preceding exact compatibility DFS to **list and continue**, rather
than return on its first solution. It finds 10,033 distinct possible
omissions. For each row of outside.txt the first three labels are the
strictly farthest three sites from the center given by the last
three integers divided by 10⁶. A radius between third and fourth
farthest gives the exterior trace. Just these eight extra constraints
leave precisely the 16 certified omissions. No assumption that the
listed traces exhaust realizable caps is needed.

Run python3 -B verify.py for the direct upper bounds and exterior checks.
Run sh replay.sh for the full census including the previous lower proof
(C++17 and standard Python; allow several minutes). CHECK.txt lists
the final verifier output. The claims concern this layout and its
stated transformations, not free configurations or an asymptotic gap.
