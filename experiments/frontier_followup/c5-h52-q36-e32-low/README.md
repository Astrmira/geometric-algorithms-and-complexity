# H52 Q36 E32: all nine-sets have at most 21 edges

Use the [previous hypotheses and eleven-set bound](../c5-h52-q36-e32-min3/README.md).
We prove the maxima on sizes 9 and 10 are at most 21 and 25 respectively.
In particular every 25-edge ten-set has minimum degree at least four.
On any 32-edge twelve-set, the degree-four vertices induce a matching
(possibly empty, with isolates), and adjacent degree-four vertices have
no common neighbor of degree at most five. Indeed deleting such an edge's
endpoints leaves ten sites and 25 edges; the minimum degree there
prevents a further degree-four neighbor of either endpoint, or a common
degree-five neighbor. This result does not exclude the remaining cases.

## Reduction

Enumerating the 2^15 graphs on six sites with the inherited ok, force
and five-site guards gives at most eleven edges (asserted in profiles.hpp;
graphs with fewer than nine edges do not affect the assertion). For any
ten-site R spanning t edges the six exterior contact degrees are at most
28−t. Hence 52 ≤ t + 6(28−t) + 11 and t ≤ 25.

Suppose a 25-edge ten-set has minimum degree at most three. Choose
a 25-edge ten-set maximizing the sum of 11^(9−degree). This key first
maximizes the number of lowest-degree vertices, since its base exceeds
the number of sites; hence the chosen set still has a degree at most
three. There are at least 16 contacts into R, so some exterior vertex
has three contacts. Swapping it for a degree-zero or degree-one site
would strictly improve 25. Thus the minimum degree is two or three.
The six exterior vertices have 9 to 11 internal edges and contact
counts one to three (a zero would give at most 15 contacts).

## Finite verification

Generate ten-cores by the same ordered-block algorithm as in the
eleven-set proof, now with degree sum 50 and minimum degree at least two.
125 rows remain, 16 of minimum degree two or three. Generate each
possible six-site graph and contact-degree vector with total increment
27. Require each full exterior degree to be at least five, and every
pair of exterior vertices to touch at least eleven edges, as follows
from the ceilings on 15 and 14 sites. Quotient by all 720 permutations
using the lexicographically greatest list of (contact count, adjacency
mask) pairs. There are ten profiles.

For each low core and each profile, extend as in the previous proof,
using contact masks of sizes 1 through 3, passing the same guards with
eleven- and twelve-site single and pair checks. Sort interchangeable
rows of identical contact count by nonincreasing mask index. On every
prefix check new induced subsets of sizes 10 through 15 against
25,28,32,36,41,47 when applicable, including ties at size 10.
The final degree test enforces that every pair touches at least eleven
edges in the presence of a degree-five site. Two further filters:

* For each individual core vertex x, try its 64 possible exterior
  neighborhoods. Check guards on x plus all six exterior vertices;
  require full degree at least five and the pair bound for each x and
  exterior site. Store the union of possible next bits after each
  prefix. Test every core vertex against these bits during extension.
* Add the remaining exterior vertices with only exterior edges and
  apply **only ok** to this partial graph. Its prohibitions are monotone
  under addition of edges: codegree above five, two touching edges in
  the common neighborhood, or at least two edges in a common neighborhood
  of size at least five. No induced-only guard is applied to this scaffold.

Finally apply the [same closure and linking test](../c5-h53-mid32/README.md).
Run sh replay.sh with sibling packets present, GNU C++17 and Python 3.10+.
COUNTS lists nonempty degree strata, then the number of low cores, visits
at depths 0 through 6 and final labels, then label, isomorphism, closure
and linking totals and two legacy counters. **8,062 labels, 491 classes,
two closure survivors, zero after linking.**

## Passing to nine sites

Every seven-set spans at most 15 by summing its seven six-set bounds
and dividing by five. If nine sites span t ≥ 22, extending by one site
cannot give 25: that would give the new vertex degree at most three,
just excluded. Each exterior vertex therefore contributes at most
24−t contacts, so the whole graph has at most t + 7(24−t) + 15 ≤ 51,
a contradiction.

For independent continuation the other 109 core rows are not part of
the exclusion: restrict r10 output to min degree at least four and shard
the rows. f10 reads such rows on stdin and optionally an integer profile
ID 1..10; leaving it off runs all profiles. Run the postprocessor over
complete SURVIVOR lines; no solver miss or partial run implies exclusion.
