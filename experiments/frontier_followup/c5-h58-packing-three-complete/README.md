# C5 H58 cannot contain three disjoint diamonds

In the original sixteen-site Euclidean 3-space open-ball problem, assume minimum strong net size 12 for traces of size at least three. Let H be the complement of the exact two-site trace graph. If H has 58 edges and no K4, its maximum number of vertex-disjoint diamonds is **exactly two**: the [exterior proof](../c5-h58-diamondfree/README.md) gives at least two, and we exclude three. This does not itself exclude the two-diamond case.

## Reduction

Select any three disjoint diamonds A,B,C. Let L be the sum of their three joins and r the number of internal edges in the four remaining sites R. Use the established H58 facts:

* Joins are at most seven; four disjoint diamonds are impossible (commit 912a29d). Thus L≤21 and r≤4.
* The eight sites complementary to two disjoint diamonds have at most 16 edges (the R17 exclusion). Applying this to each of A∪R, B∪R and C∪R bounds each diamond-to-R join by 11−r. The densest-four rule also bounds each such join by eight, as any site has at most two neighbors in each diamond.

The total attachments are 58−15−L−r=43−L−r. Thus 43−L−r≤3 min(8,11−r). In particular L≥16; for L=16 only r=3 occurs and for L=17 only r=2,3. Every interdiamond join is at least L−14≥2. There are two different enumerations suited to the two ends.

## L=16,17: residual first

Following the H59 residual-first chart construction, fix R with each possible internal shape, masks 7,11,19 for three edges and 3,12 for two (lexicographic pair order from bit zero). Independently enumerate every four-by-four incidence mask from each diamond to R, imposing at most two neighbors in the diamond per residual vertex, **not** the reverse cap. The attachment deficit from 24 is L+r−19, so each single defect lies between zero and that total. Normalize each mask by the automorphisms of its own diamond only. Sort the three masks since A,B,C can be relabeled; use every ordering of the three join sizes summing to L. No order between these sizes and the sorted masks is imposed.

Cache all legal join masks on each two diamonds together with their known R attachments and R edges. Enumerate the Cartesian product with live checks after each join. Every full chart is tested again for all 1,820 four-set deletions touching at least 22 edges (induced twelve-site bound 36). LOW.txt reports local mask and cache sizes followed by counts of initial rosters, hereditary survivors, nonempty join-list triples, first- and second-join survivors, full local and full deletion survivors.

## L=18–21: anchors first, edges of R last

Order the triple so AB≥AC≥BC. For each allowed size enumerate the legal join bitmaps of two fixed diamonds (mask 62). Normalize AB under the two internal automorphism groups and AC only under the still free C group. Keep BC fully labeled. The resulting twelve-site charts need not be deduplicated further.

Sort the four residual sites by (attachment deficit from six, attachment bitmap on the twelve anchors). This loses no chart because **all** labeled edge masks within R of the required size are considered last, including masks for every ordering of equally attached vertices. A prospective attachment must pass the hereditary checks alone on thirteen sites. When L=18 the maximum total deficit is L+4−19=3, so at least one zero-deficit row is necessary; the code skips charts with none. Allow repeated attachment masks. At each recursion if the current row's deficit times the number of sites remaining exceeds the remaining budget, neither that row nor any later row can work. At four rows the unspent budget equals 4−r. Check the three 11−r caps and all labeled masks with precisely r edges, testing the same hereditary and deletion conditions. In HIGH.txt each index t reports (number of depth-t prefix visits, complete local survivors with r=t, complete deletion survivors with r=t); the latter two numbers are zero throughout.

Both searches use the inherited integer predicates of the [H58 exterior argument](../c5-h58-diamondfree/README.md): common neighborhoods have size at most five and induce a matching with at most one edge at size five; an adjacent pair has no induced common-neighbor edge by K4 exclusion. For each edge the sites other than its endpoints adjacent to at least two common neighbors are forced completions. Three is the maximum and a saturated triple must be independent and unique to that edge. Two adjacent forced completions imply reciprocal obligations. Rejection persists on adding edges: existing witnesses remain, and exceeding saturation is itself forbidden. No geometry sampling, H59 touch bound or H60 join assumption enters.

There are 1,475,400 starting triples of normalized attachments in the low search, and 168,202 safe anchor triples in the high search. Only 8,694 high four-row prefixes reach the residual-edge stage. **No complete chart passes even before the final four-set deletion filter.** These counts describe the specified search, not nonisomorphic graph counts.

Run `sh replay.sh` with C++17 and Python 3.10+; omit -march=native on unsupported platforms. The script rebuilds both searches, compares both receipts, and runs a separate Python orbit/stratum and terminal-count audit. The audit verifies coverage of the low/high rosters, not the C++ adjacency predicate implementation.
