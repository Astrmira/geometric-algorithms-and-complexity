# H52: unified nine- through thirteen-site ceilings

In the sixteen-site, threshold-three, minimum strong-net twelve open-ball problem in three dimensions, suppose exactly 52 pairs are missing; write H for this missing-pair graph. The upper bounds on H edges on 9,10,11,12,13 sites respectively are

    22, 26, 29, 33, 37.

These are necessary bounds, not a construction. We also classify the 26-edge ten-sets and derive restrictions on the 29-edge eleven-sets and 33-edge twelve-sets.

## From thirteen to ten

The [thirteen-site maximum Q is 36 or 37](../c5-h52-q38/README.md). For any twelve-set with E edges, 52≤E+4(Q−E)+6 by adjoining each exterior site individually. Thus E≤32 at Q=36, and E≤34 at Q=37, with the latter equality [excluded](../c5-h52-binary-split/README.md). At maximum E=33, the [eleven-set theorem](../c5-h52-q37-e33-min3/README.md) gives the ceiling 29. At maximum E≤32 this follows directly from 52≤t+5(32−t)+8 for t edges on eleven sites. Using the same five- and six-site bounds as there, ten sites with s edges therefore satisfy 52≤s+6(29−s)+11 and s≤26.

A 26-edge ten-set has at least 15 contacts with the other six vertices. One exterior vertex has three contacts, since all have at most three. Replacing a vertex of internal degree below two by this exterior vertex would improve 26 even if one contact were lost. Enumerate the cores with minimum degree at least two using the [same ordered-block canonical search](../c5-h52-q36-e32-low/README.md), now with degree sum 52. There are nine rows, recorded first in CORES.txt. All have minimum degree at least four. More precisely, either two degree-four vertices occur and the list is (6⁴,5⁴,4²), one occurs with (6³,5⁶,4), or none with (6²,5⁸). The two degree-four vertices, if present, are nonadjacent.

## Nine-site cut

A nine-set with t≥23 edges must have at most 25 edges upon adjoining any single site: reaching 26 would give the added site degree at most three. Since seven sites span at most fifteen edges, 52≤t+7(25−t)+15≤52. Thus t=23, all exterior contacts have count two, and the exterior is the [unique fifteen-edge seven-site shape](../c5-h54-seven-site-cap14/README.md). Only that proof's initial seven-site census is used, not any H54 ceiling.

Every eight-set spans at most twenty edges by summing its seven-site bounds and dividing by six. Thus the nine-set has minimum degree at least three. The same ordered-block census on nine vertices with degree sum 46 (allowing even degree two) yields just the last row of CORES.txt: a complete bipartite graph on A=0123 and B=45678 augmented by 01,23 and 45. Each exterior vertex meets at most one A vertex, since a pair in A already shares five neighbors. It meets at most one B vertex: otherwise that pair has the four A vertices and this vertex as common neighbors, including two internal matching edges, contrary to the [five-common-neighbor bound](../c5-h12-strength/README.md). Thus its two contacts split one per side.

Try each of these twenty masks on each successive exterior site, imposing the same hereditary ok, force, and five-site tests at every prefix. Among sequences equivalent under the 96 explicit adjacency-preserving permutations of the nine-set, keep only the lexicographically smallest by requiring each next mask minimal under permutations fixing all earlier masks. The 176 labels reduce to eleven classes, all failing [forced closure](../c5-h53-mid32/README.md) before linking. This excludes t=23.

## Local consequences

In any 29-edge eleven-set the minimum degree is at least three. There is at most one degree-three site since deleting two would leave at least 23 edges. If one exists it cannot touch a degree-four site: deleting the degree-three site would violate the minimum degree of a 26-edge ten-set. More strongly the eleven-set is then obtained from one of the nine recorded ten-cores by adding exactly three contacts.

In any 33-edge twelve-set minimum degree is at least four. The degree-four sites induce a matching with possible isolates: deleting one of them leaves a 29-edge eleven-set in which its degree-four neighbors now have degree three. For any such adjacent pair, deletion of both leaves 26 edges. Thus they have no common degree-five neighbor; the total number of degree-five sites adjacent to either plus common degree-six neighbors plus the other degree-four sites is at most two, and all those counted are pairwise nonadjacent (they are exactly the residual degree-four sites). In particular there are at most four degree-four sites if any two are adjacent, and at most one edge among the degree-four sites in all cases.

Run `sh replay.sh` with sibling packets present. COUNTS.txt gives nonempty ten- and nine-site strata (list index, descending degree list, complete and accepted counts); then permutation count and visits to depths 0 through 7; finally labeled, nonisomorphic, closure and linking counts followed by two legacy zeroes.
