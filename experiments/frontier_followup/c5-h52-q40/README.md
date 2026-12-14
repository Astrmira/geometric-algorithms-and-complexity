# H52: no thirteen sites span 40 missing pairs

Use sixteen distinct sites in three-space requiring a twelve-point strong net at threshold three for bounded open balls. Write H for the absent exact pair traces. If H has 52 edges then its thirteen-site maximum Q is at most 39.

## Small dense-core reduction

The [universal twelve-site cap 36](../c5-h12-strength/README.md) implies Q≤42 by minimum-degree deletion (43−floor(86/13)=37, and e−floor(2e/13) is nondecreasing). Suppose Q≥40 and choose a maximizing thirteen-set R. All its vertices have degree at least Q−36≥4 within R. Delete a minimum-degree site, of degree d≤6 by averaging. This leaves a twelve-set of e=Q−d≥34 edges and minimum degree at least three. **There is no assumption that this twelve-set maximizes the twelve-site count globally.**

Thus reuse the 625, 17 and 2 cores of the [twelve-site census](../c5-h53-top34/README.md) for e=34,35,36. These are all the corresponding minimum-degree-at-least-three cores after the inherited local tests, before any exterior restoration. No H53-specific global assumption is needed. For every such core try each d from 40−e through six, all d-contact masks, and require minimum degree at least d after restoring the site. Require the same local guards and prefix linking test from that proof. Only three charts survive, all with e=35,d=5, so Q=40.

## The three exterior sites

Each exterior site has at most six contacts into R since every fourteen-set spans at most 46 edges (47−floor(94/14)=41). For any site with at least three contacts, try all its masks from sizes three through six. Adding the site with k contacts must raise each old site's degree to at least k, else exchanging for that site beats Q. Apply the same induced-prefix tests on fourteen sites. Only the following contact masks are possible, all of size three. Labels use the zero-based bit positions in CHARTS.txt.

* Chart 0: none.
* Chart 1: 1104 and 1216. Both contain 6,10.
* Chart 2: 2088 and 2336. Both contain 5,11.

To add twelve edges altogether the three exterior sites must therefore each have exactly three contacts and induce a triangle. In either nonempty case that triangle lies in the common H neighborhood of two sites. This contradicts the [common-neighborhood matching bound](../c5-h12-strength/README.md). This proves Q≤39, not an exclusion of H52.

## Replay

Run `sh replay.sh` with the sibling packets. The two small C++ drivers reuse the prefix functions by taking exactly the source before main. The first six receipt rows give e,d, core count, total masks, minimum-degree passes, local passes and linking passes. The last twelve rows give chart index, contact count, local passes after the exchange test and linking passes. CHARTS.txt and MASKS.txt give actual adjacency rows, the last entry of each fourteen-site row being its contact mask.
