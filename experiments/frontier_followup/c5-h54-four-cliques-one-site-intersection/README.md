# H54: distinct four-cliques meet in exactly one site

Suppose the missing-pair graph H has 54 edges under the same sixteen-site threshold-three net hypothesis. Two distinct four-cliques cannot be disjoint by the preceding two-sided theorem. An intersection of size three would give a path of length two inside a common neighborhood: take two vertices of the shared triangle, then its third vertex is adjacent to both remaining sites. This violates ok. We exclude intersection of size two below. This does not yet rule out one-site intersections.

## The six-site core

Let the shared edge be 01 and the cliques 0123 and 0145. Between {2,3} and {4,5} there are no edges, since the common neighborhood of 01 already contains disjoint edges 23 and 45 and must induce a matching. Thus the core has 11 edges. By the [seven-site two-clique bound](../c5-h54-eight-site-one-clique/README.md), any exterior vertex has at most two contacts into the core. The exterior R on ten sites therefore has E≥54−11−20=23 edges. It is four-clique-free by the disjoint-cliques theorem. Any nine sites have at most floor(9·17/7)=21 edges by averaging over eight-sets. A minimum-degree deletion from R leaves at least E−floor(E/5), excluding E≥27.

## Census of R

Delete a minimum-degree site twice. Starting at E≥23 leaves at least 19 edges, then at least 15, and no eight-set exceeds 17. Use the shell generator from the earlier [eight-site proof](../c5-h54-eight-site-cap17/README.md) for e=15,16,17 and retain only four-clique-free shells. The same argument works down to 15: by averaging a densest four has at least four edges. Every outsider has at most two contacts into a densest four by exchange: in those five vertices it has minimum degree, and minimum degree three would give a complete graph minus a matching, violating the common-neighborhood rule. Apply the reverse constraint only when both fours tie. The generator tries all eleven types for each block and identifies duplicates by actual bijections.

Reinsert the sites in reverse deletion order, requiring the new site to have minimum degree at insertion. For degrees d and d' we have d+d'=E−e and d'≤d+1, so d≥floor((E−e)/2). Also d≤floor(2e/8)+1 by the starting eight-site minimum degree. These bounds justify skipping seeds with e+2(floor(2e/8)+1)+1<E. Test hereditary guards on each induced extension. Use a signature only for bucketing; a graph is removed as a duplicate only after finding a bijection. The ten-site counts for E=23,24,25,26 are 5,445, 611, 41, 3 respectively.

## Exact join

Order R greedily by most neighbors already chosen, then largest degree. Each row is a 6-bit core contact mask of weight ≤2 passing the single-site test. A row using two sites of {2,3,4,5} is forced into F_01 by its two common neighbors with 0,1, so at most three such rows occur. Try assignments totaling 43−E, retaining only lex-minimal sequences under the 16 core automorphisms: any automorphism fixing earlier masks cannot lower the next. For every future row intersect its domain with every pair and triple test involving the newly assigned row, using prescribed R edges and the inherited safe tests. The sum of maximum domain weights must cover the outstanding total. Full prefixes from four rows onward also pass safe.

In reverse, test all 1,024 masks into R for one extra vertex. For each prefix keep the maximum total weight of any passing extension. The six current core columns must each have an extension and their maxima must sum to at least 43−E. This overestimates feasible totals; a real completion would use six such extensions. No joint sufficiency is assumed.

The replay visits 15 prefixes at depth nine and none at ten. Run sh replay.sh beside c5-h54-eight-site-one-clique and c5-h55-k4-exterior32. The first line gives the core symmetry and single rows. Subsequent rows give E, e, cumulative seed / nine-site / ten-site / solve counts for fixed E, then cumulative join visits at depths 0…10. Use only the last row of each E when summing.
