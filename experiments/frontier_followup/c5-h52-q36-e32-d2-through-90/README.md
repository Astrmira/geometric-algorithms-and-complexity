# H52 Q36/E32: start the two-low eleven-core classification

The [fully exhausted fourth three-low stratum](../c5-h52-q36-e32-d3fourth-through-5417/README.md),
together with the [first two keys](../c5-h52-q36-e32-d3top-complete/README.md)
and [third key](../c5-h52-q36-e32-d3third-prefix79/README.md), rules
out all four degree keys of 28-edge eleven-sets with exactly three
degree-four vertices under the prior hypotheses. The earlier
four-or-more-low exclusions are unchanged.

The same ordered core generator now retains exactly two degree-four
vertices. It gives three keys, with 15, 1,065, and 5,031 local cores.
The first key is (8,5,5,5,5,5,5,5,5,4,4), local IDs 1–15. The second
key is (7,6,5,5,5,5,5,5,5,4,4), IDs 16–1080, and the final key is
(6,6,6,5,5,5,5,5,5,4,4), IDs 1081–6111.

Compared with the last three-low enumerator:

* For a touched 28-edge eleven-set reject three or more degree-four
  sites; use the same full degree-key maximality check.
* A 32-edge twelve-set still has at most three independent degree-four
  sites. If there are l such sites, a particular low site can neighbor
  at most 3−l vertices of degree five: deleting it creates a 28-edge
  eleven-set, with its l−1 remaining lows plus a new low for each such
  neighbor. We now know that this eleven-set has at most two lows.
* A four-contact exterior site is allowed to touch **none** of the
  original two low sites. The previous required contact applied only
  to cores with three lows. All size, induced, symmetry and terminal
  guards otherwise remain as in the linked packets.

This covers the first 90 cores (four completed shards). The first key
emits no full labeled graphs, and the examined prefix of the second
emits three labels, one linker class, excluded by the cell test. It
does not close the full second key or H52.

Run RECEIPT=1 sh replay.sh | diff RECEIPT.txt - for terminal replay
with the preceding linked packets available. Omit RECEIPT to regenerate
the four execution shards as well.
