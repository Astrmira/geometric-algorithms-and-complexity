# H54: every seven sites span at most fourteen missing pairs

Let H be the missing exact-pair graph of sixteen distinct Euclidean three-dimensional sites of minimum strong net twelve at threshold three for open balls. Suppose H has 54 edges. We use the [eight-site cap 17](../c5-h54-eight-site-cap17/README.md), including its four-clique cases. **Every seven-site set induces at most fourteen edges.** This does not rule out all H54 graphs.

## Rigid complementary cut

Enumerate all masks with at least fifteen edges on seven labeled vertices and apply only ok, force and bad_five, the hereditary necessities used in the eight-site proof. Exactly 315 masks survive, and all belong to the 315-member orbit of a single 15-edge graph A: four-clique 0123, triangle 456, vertices 4,5 attached to 01 and vertex 6 attached to 23.

Each of the other nine vertices sees at most two sites of A by the eight-site cap. In their induced graph O, every eight-set has at most 17 edges. Summing over the nine vertex deletions gives

    7 e(O) ≤ 9·17 = 153, hence e(O) ≤ 21.

But 54−15−9·2=21. So equality in the integer bound is necessary: exactly two contacts per row and e(O)=21. Every vertex of O has degree ≥4 by deleting it, and a vertex of degree exactly four exists by averaging. Removing one such vertex leaves **another 17-edge eight-site set**, not required to contain a four-clique. This converts the unconstrained nine-site side into a small fixed list.

## Certificate

The shell generator is the one in the eight-site proof with its 9- and 10-site cap tightened from 18 to 17. Its eight-site generation is unchanged (safe skips cap on those shapes). It gives all 39 possible 17-edge shapes up to relabeling, allowing extras. For each, insert all 70 degree-four rows and require minimum degree four and hereditary feasibility. This leaves 121 representations, not asserted distinct up to isomorphism.

For each representation of O order its nine vertices by decreasing degree. The 18 individually feasible two-contact masks into A are the forward domains. On assigning a row, intersect each later domain with the masks feasible on the induced A and that row pair, using their prescribed O adjacency. The growing induced prefix also passes ok, force, the [five-site guard](../c5-h55-five-site-guard/README.md), [biclique exclusions](../c5-h54-no-biclique/README.md) involving the newest site and the cap on eight-sets. Redundant tests on some smaller or permuted prefixes need not detect every obstruction.

In reverse, try each of the 512 contact masks of one vertex into the full O, retaining the maximum feasible size extending each initial bit pattern. The seven columns of a partial assignment must each have at least one such extension and their maxima must sum to at least 18. This cannot reject a genuine completion: its actual column sizes sum to 18. No assumption of independent attainability of these maxima is needed.

There are 11,360 visits at depth eight and zero at depth nine. Thus the sole dense seven-site orbit is impossible. In particular each 17-edge eight-site set now has minimum internal degree at least three.

Run `sh replay.sh` next to c5-h55-k4-exterior32. After the seven-site and row counts, each line gives shell index, number of nine-site representations for that shell, cumulative prefix visits at depths 0…9 and cumulative survivors. The implementation is exhaustive integer combinatorics; no floating tolerance or geometric general-position assumption is added.
