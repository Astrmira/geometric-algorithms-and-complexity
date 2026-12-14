# H54: every twelve sites span at most 33 missing pairs

Assume the same sixteen distinct sites with minimum strong net 12 for threshold-three open balls, and 54 edges of the missing-pair graph H. Let E be its maximum induced twelve-site edge count. By [the uniform bound](../c5-h12-strength/README.md) E≤36. We exclude 34…36, so each four-set touches at least 21 edges. This does not exclude H54.

## Generate a maximal twelve-set

Starting at 34 or more edges, four successive minimum-degree deletions leave at least 29,24,20,16: deletion with m edges on n sites leaves at least m−floor(2m/n), monotone in m. The eight-site cap is 17 and nine-site cap 21 by averaging. Thus generate the 16- and 17-edge eight-shells using [shell.hpp](../c5-h54-eight-site-one-clique/README.md). The same generator works at 16: a densest four has at least four edges by averaging; any outsider sees at most two by exchange, since a five-set of minimum degree three is complete minus a matching, violating the common-neighborhood condition. Restore each deleted vertex with every possible mask, requiring it to have minimum degree after insertion (at most the previous minimum plus one). Apply the inherited safe tests on induced prefixes.

Enforce on all 7/8 subsets the caps 14/17, reduced to 13/16 when they contain two four-cliques. Any two four-cliques meet in one site by [the intersection theorem](../c5-h54-four-cliques-one-site-intersection/README.md). For a 17-edge eight-set containing one four-clique retain the [seven possible indices](../c5-h54-single-clique-seven-exclusions/README.md) or hash collisions with them, by the same invariant. All graph deduplication here and below requires finding a bijection preserving adjacency; hashing merely buckets candidates. The twelve-site totals at E=34,35,36 are 537,12,2.

## Add the last four

An exterior site with d contacts to the chosen twelve has minimum degree after insertion by maximality under exchange. Hence 11d≤2E and d≤6. Precompute all masks passing this and safe on thirteen sites, order them by decreasing (d, mask), allow repeats and enumerate every subset of previous exterior neighbors. With i sites already added the remaining demand cannot exceed (4−i)d + 6−choose(i,2); after a row the analogous bound is applied with its d. Require exact edge total, safe and [at most two four-cliques](../c5-h54-at-most-two-four-cliques/README.md) throughout extension. Not rechecking global maximality of E only retains extra candidates. After isomorphism reduction and the earlier caps there are 7,488, 2,025, 256 candidates.

## Closure on forced triples

Every five sites contain an exact triple, which must be connected in G, the complement of H. Initialize F(ab) for each missing pair ab with the completions having at least two common H neighbors with a,b. Their exactness follows from [the five-site lemma](../c5-h55-five-site-guard/README.md). Apply the same constraints as force to all known actual completions: at most three; a set of three is independent in H and cannot also be a triple of completions for another missing pair. When F(ab) contains an H edge xy, require F(xy) to contain a,b and no others, by [reciprocal diagonals](../c5-reciprocal-diagonal-completions/README.md).

For each five-set that contains neither a G triangle nor a known full path triple, list all candidate paths (H endpoints a,b with common G neighbor w). Discard a candidate only if F(ab)∪{w} already violates size, independence at three, or reciprocal compatibility with F(xy) for a diagonal. If the list empties reject, and if just one remains it must be exact, so add it. Iterate these implications until stable. Treating every G triangle as available and allowing extras in the path lists is deliberately permissive. There are 3,001, 726, 63 remaining graphs. Apply the original [mod-two linking test](../c5-h55-linking-cap/README.md) using only its original forced triples, changing just the input edge check from 55 to 54. None are consistent.

## Replay

Run sh replay.sh with the sibling directories present. The first rows give site count, edge count, attempted minimum-degree extensions before safe (zero at the seeds), distinct candidates, and accepted count. Then for E=36,35,34 the extension reports input rows, processed rows, visits by depth and raw survivors; closure reports raw, nonisomorphic, caps, closure survivors and two unused zeros. The next line records linking survivors.
