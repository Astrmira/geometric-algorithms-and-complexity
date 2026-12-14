# H52: a 26-edge ten-set has only three or four heavy exterior sites

In the [H52 nested-chain setting](../c5-h52-nested-chain/README.md), let R be **any** ten-set with 26 missing pairs. A heavy site is an exterior site with three H neighbors in R; equivalently it extends R to a 29-edge eleven-set. Of the 42 necessary exterior profiles, the fourteen with five or six heavy sites are impossible. Only 28 profiles with three or four remain. The six exterior vertices must therefore span ten or eleven edges: each contributes at most two contacts plus one for every heavy site, and their edges plus their contacts must sum to 26.

This restriction applies to the residual ten-set of **every** 33-edge twelve-set with an adjacent degree-four pair. Apart from that pair, exactly one or two of the four remaining exterior sites see three sites of R. The twelve-site case with no adjacent degree-four pair is not decided here.

## Exact check

Read the four [ten-site cores](../c5-h52-ten-core-min5/README.md) and the fourteen indicated six-vertex profiles. Each profile fixes every exterior adjacency and the contact degree of every row. Enumerate all corresponding contact masks, using [the compatible-row proof](../c5-h52-q36-e32-low/README.md) with the following changes:

* Permit zero contacts; 1+10+45+120=176 bits suffice. On sizes 10 through 15 the upper bounds are now 26,29,33,37,42,48. Do not apply any tie requirement between different ten-sets. Keep the degree floor four and pair-touch floor ten for core-to-exterior feasibility, not the Q36-specific bounds. For every individual core site pretabulate the possible six-bit exterior neighborhoods by checking these degree conditions and the induced seven-vertex local guards; use their projections on prefixes. On the partial scaffold with all exterior edges inserted in advance use only the monotone common-neighbor test.
* Choose the lexicographically greatest contact-mask sequence under the product of core permutations preserving adjacency and exchanges of exterior twins with the same contact count. Enumerate core permutations directly. A permutation fixing all earlier masks cannot increase the current mask. Interchangeable exterior twins occur in nonincreasing mask order. Both tests are necessary for the same maximum, and neither assumes that the original labeling is globally unique. Mask indices respect integer order.
* Precheck each row alone and every pair for either exterior adjacency. On each longer prefix use ok, force and the five-site test and check all subset ceilings for subsets containing the latest row. Subsets omitting that row have already been tested.

The 56 combinations yield 174,268 labels, 103,429 classes, 2,416 forced-closure survivors and one linking survivor. The [joint cell and trial-linking test](../c5-h52-q37-max43/README.md) leaves no candidate triple on five-set mask 21768, excluding the last graph.

Run `sh replay.sh` with sibling packets present. The first row records ten-core count, visits at depths 0 through 6 and label count. The next two lines give the usual raw, isomorphism, closure and linking counts and two legacy fields, for the full test and the single-row export. The last line identifies the empty domain.
