# H55: closing the two dense three-packing cases

Under [the low-case conditions](../c5-h55-p3-low/README.md) the only
remaining triples of disjoint diamonds A,B,C in a maximum three-packing,
chosen to maximize residual edges r (preferring a paw at r=4), have
total inter-anchor edge count L=17,18. R is the four-site residual.
Here we exclude both. In particular **every K4-free H with 55 edges
in this setting would have to pack four diamonds**. This does not
address four-packing or the K4 case.

## L=17: residual-first

Necessarily r≥2: otherwise the at-most-seven rule for small residuals
would give 40−17−r>21 attachments. At r=2 include both shapes 3 and
12, respectively two incident or disjoint edges. Use all r=3,4 shapes
from the low case. Use the same normalization, single-anchor exchanges,
join sums, [local and packing tests](../c5-h56-packing-three-complete/README.md)
and [touch bounds](../c5-h55-linking-cap/README.md).
In every induced R plus two anchors a four-set must touch ≥14 edges
since it sends at most eight more to the remaining diamond. Before
any joins, a four-set comprising three sites of R and one anchor site
must touch ≥18, since just that one site can gain at most four edges.

For the largest case, the paw (39), paw.cpp accelerates middle.cpp:

* Each join size is at least 17−7−7=3. Cache sets of labeled joins
  passing the ten-site test on both anchors and each pair of R sites.
  The two eight-bit attachment masks and mutual adjacency suffice;
  their order does not matter. Intersect them for all six pairs before
  testing the twelve sites. Sizes are checked against the bitset.
* With the R contacts fixed but no joins, for each W within one anchor,
  take the maximum over four-sets Q in that anchor plus R with
  Q intersecting the anchor exactly in W of 22 minus current touch,
  floored at zero. The number of external join edges leaving W must
  reach that maximum. Bound its contribution to each of the other
  anchors by twice |W| and by the assigned join size, replacing these
  bounds by exact row sums once that join is known. In row-major
  notation W times 4369 repeats the column mask in four nibbles;
  transpose for row counts. These tests do not assume disjointness
  of the constraints for different W.

## L=18: anchor-first

Use isohigh.cpp. Sort AB≥AC≥BC, so the only patterns are 774,765,666.
As in H56 normalize AB on both blocks and AC on C only, leaving BC
fully labeled. A core has exactly 33 edges. Deduplicate by explicit
adjacency-preserving bijections on the 12 sites, using degree signatures
only for indexing. No fixed partition needs preserving: every valid
extension of any such core in a maximum three-packing has to respect
every partition into three diamonds. No maximal-r or tie-break
condition is used in this search.

A new residual vertex sending d edges into the core must satisfy
d≤deg(v)+[v adjacent to new site] for every core vertex v, by
replacing v and applying the 33-edge bound. Hence cap d at one above
the minimum core degree and require all degree d−1 sites in the
neighborhood. At least 18 contacts are needed in all. For two such
vertices sending d,d′ contacts, each pair of core vertices in that
14-set must touch ≥d+d′ edges even counting only the known graph:
delete that pair, disregard any edge between the two exterior sites
and apply the 33 cap. Use this with the first and each later exterior
site. These conditions depend solely on the twelve-site cap.

Order exterior sites by nonincreasing d, breaking ties by mask and
allowing repetitions. The total deficit from 24 equals L+r−16, at
most six. Use remaining slots times the current deficit for pruning.
After all four contacts test all four-sets inside the core for final
touch. With r fixed by the deficit check the cap 11−r on contacts to
any anchor for r≥3 (anchor plus residual cannot pack two diamonds, so
has ≤16 edges by the [core lemma](../c5-h55-core/README.md)). Try
all labeled r-edge choices, apply full guards, all touches and all
possible four-diamond packings.

## Geometry and replay

Pass every surviving chart through the joint mod-two linking obstruction
of [the linking cap](../c5-h55-linking-cap/README.md). Use the
[endpoint-star](../c5-h56-four-packing-star/README.md) and full-cell
compatibility test star2.py if any pass. Run sh replay.sh with GNU
C++17/libstdc++ and Python 3.10+. In MID and PAW the seven terminal
counters follow the low case, with the later filters as described.
ISO18 reports trials and passing cores before deduplication, then
depth-indexed recursion calls and r-indexed local and final graph
counts. Survivor rows are raw adjacency masks, not orbit counts.
