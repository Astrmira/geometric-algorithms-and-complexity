# H54: no two vertex-disjoint four-cliques

Use the missing-pair graph H on sixteen distinct Euclidean three-dimensional sites of minimum strong net twelve at threshold three. Suppose H has 54 edges. **Its four-cliques, if any, are pairwise intersecting.** This is not a bound of one on their number.

Suppose C and D are disjoint four-cliques and let R be the remaining eight vertices. Write b=e(C,D), q=e(C,R), p=e(D,R), e=e(R), choosing C so q≥p. We have

    e + q + p + b = 42.
    e ≤ 17, b ≤ 4, q ≤ 16, e + 2q ≥ 38, q ≥ 11.

Indeed, use the [eight-site cap](../c5-h54-eight-site-cap17/README.md) on R and the [one-clique bound](../c5-h54-eight-site-one-clique/README.md) on C∪D. Any exterior site sees at most two members of a four-clique, by the matching rule on common neighborhoods: among three neighbors in C choose two, whose two common neighbors in C have an edge, and one of these common neighbors also meets the exterior vertex.

## One-sided generation and the missing b=0 case

Label each R vertex by its neighborhood in C (the eleven masks of weight at most two). Order the eight labels by the fixed order in labels; retain one canonical multiset under permutations of C, comparing numerically sorted multisets for this purpose. Within each label group minimize lexicographically the successive integer masks into earlier R vertices. If i<j have equal labels then j's mask restricted to vertices before i must be at least i's mask there: otherwise swapping i,j improves the sequence at i. These orderings never constrain the later enumeration of D.

Adjacent R vertices with double labels must have identical or complementary labels: with labels ab and ac, the common neighborhood of b and the ac vertex contains a, c and the ab vertex, with a adjacent to both others. This violates the matching rule. Thus one can count the available R pairs at every prefix. Enumerate all submasks of available backward contacts, requiring e≤17 and keeping the branch only if even granting all available unassigned pairs can reach e≥38−2q. Check the hereditary guards on C plus each labeled prefix.

The resulting maximum values of e, for q=11,12,13,14,15,16 respectively, are 17,16,15,13,11,8. Each has e+2q≤41. Hence b=0 is impossible before enumerating any D attachments.

For each one-sided chart, also check all subsets containing C and four R sites. At seventeen edges the shape must match one of indices 6,13,15,18,20,26,28 after the seven further single-clique exclusions. The invariant sorts the eight codes of internal degree and neighbor-degree multiplicities and folds them by unsigned modular hashing. Isomorphic graphs always match; accidental collisions can only retain extra candidates. The code uses this same invariant as a preliminary bucket for R graphs, never in place of a required isomorphism.

## Aligning the two sides

Fix b in {1,2,3,4}. For each retained C chart compute p=42−b−e−q; omit it if p>q.

* **Balanced (p=q).** The D chart belongs to precisely the same one-sided list. Either chart may have been relabeled, so try all unordered pairs of charts in a common R bucket, including repetitions, and **all** graph isomorphisms between the R copies. The recursion matches equal degrees and all previously determined adjacency entries. Each surviving bijection transports D labels onto the R copy used by C. Swapping C,D does not change the problem; the inverse bijection covers the opposite orientation.
* **Unbalanced (p<q).** A D chart need not pass the larger-side count threshold. Group C charts by actual graph isomorphism on R and the same p. The first representative fixes an order of R using its densest available backward contacts, then degree, breaking ties by first index. Transport each C labeling by just **one** checked isomorphism into this frame. Now generate every admissible D labeling in this fixed order with total weight p, modulo permutations of D alone. Disallow a mask lowered by a D permutation fixing earlier labels, and retain for the next step only permutations also fixing this mask. This preserves a lexicographically minimal representative. Test the remaining weight budget (at most two per row), the adjacent-double rule, hereditary guards on each D prefix, and the same four-R-site invariant at completion. Pair each surviving D labeling with every transported C labeling of this frame. One transport per C chart suffices here because any actual D labeling carried along that same transport occurs in this enumeration up to renaming D. No automorphism of R is imposed on D in this step.

## Testing all joins at once

Enumerate the binary 4×4 matrices from D to C with b contacts and both row and column weights at most two. Sort the four rows for table construction, then restore **every** distinct row permutation. Do not quotient the C columns. For the sorted matrix test the hereditary guards on C∪D and on the extensions by one and two R sites with their proposed C,D labels and mutual adjacency. When row i of the permuted matrix came from row j, bit i of a D label is translated back to bit j to query the sorted table. Thus the stored bitsets index labeled matrices even after independently normalizing C and D.

For every aligned pair of labelings intersect the 28 pair bitsets, using the prescribed R adjacency in each case. Unused padding bits are zero in every table. On every remaining matrix construct the whole 16-site graph and require safe. The guards are ok, force, bad_five and the cap tests from the one-clique source; they are necessary on induced subsets only. No extension survives.

Run sh replay.sh alongside c5-h54-eight-site-one-clique and c5-h55-k4-exterior32. For each b the first row reports sorted and labeled joins. The six repeated profile rows report multiset count after the available-pair bound and normalization, the maximum preliminary e, and charts kept after the extra invariant test before fixing p. The last two rows count C charts, aligned pairs, full graph tests and survivors; the unbalanced row also counts frames. Visits are not isomorphism-class counts. In particular b=4 requires 37,131,137 balanced and 37,976,002 unbalanced full graph tests. This proof does not assume a complementary cut bound or any earlier two-clique packing computation.
