# H53: a 32-edge induced twelve-set is necessary

For sixteen distinct sites in three-space with minimum strong net twelve at threshold three for bounded open balls, let H be the complement of the exact two-site trace graph. Assume H has 53 edges. Then twelve sites span at least 32 of them. No assertion is made for larger twelve-set counts or for the attainability of 67 exact pairs.

## Degree rigidity

Suppose instead every twelve-set spans at most 31. The successive caps on 13,14,15 sites are 36,42,48: deletion of a minimum-degree vertex from a graph with n sites and e edges leaves at least e−floor(2e/n), nondecreasing in e. Thus the minimum degree is at least five; any two vertices together touch at least 11 edges, three touch at least 17 and four at least 22, internal edges counted once.

A site p of degree five would be unique and nonadjacent to all degree-six sites L. Write l=|L| and let h count degrees at least eight. The total degree deficit from seven is six; if p exists the total excess above seven is l−4, hence l≥4 and h≤l−4. Deleting p and two sites of L shows L independent; deleting p, one site of L and any degree-seven neighbor of p shows that such a neighbor cannot touch L. Each site of L therefore needs six neighbors among at most

    15−l−5+h ≤ 6

sites. Even if all six are available this gives two sites with six common neighbors, impossible by the [common-neighbor bound](../c5-h12-strength/README.md). This proves minimum degree at least six.

Now l≥6, total excess above seven equals l−6, and h≤l−6. Three sites of L have at most one internal edge. The induced graph there is a matching with m edges. A degree-seven site cannot see both endpoints of any matched edge, by the three-site bound. Each such pair has two five-element external neighborhoods in the other n=16−l sites. These overlap in at least l−6 sites, all of degree at least eight. Thus if m>0 then h=l−6; all high sites have degree eight and see every matched endpoint. Each degree-seven site sees exactly one endpoint of every pair. In particular the two rows have full union and intersection exactly the same set for every pair.

We have l≤9: if l≥10 there must be a matched pair (otherwise at least two vertices have the same six neighbors, or fewer than six sites are available). Then h=l−6≥4, so any two high sites have at least 2m common neighbors, giving m≤2. At least two unmatched sites thus need six neighbors among at most six, again impossible.

## Exhaustive completion

Index matched rows first, in consecutive pairs. Enumerate their column neighborhoods of size five and all unmatched neighborhoods of size six. Enforce the full-union and shared-intersection rule on pairs. No four-clique, biclique, or density exclusions peculiar to H54 are imposed.

Up to matching-preserving row permutations and arbitrary column permutations, retain the lexicographically largest row-major binary representation (column 0 read first). The column order giving this for fixed rows sorts by decreasing column word; new ones precede zeros in each block of identical column prefixes. At an earlier position starting a pair any remaining matched row may head the next pair, swapping endpoints if necessary. At a free position any remaining free row is eligible. If sorting that candidate's ones first in each block strictly improves the vector of counts by block, this row order cannot be maximal. These are the early tests in canonical. For a full matrix, improve tries all eligible rows at each step, obliging the paired second row, following ties with the corresponding refined column blocks. Equal count vectors give the same sequence of block sizes for the next comparison. Reject only when an improvement is found. The original array or one of its relabelings therefore survives these symmetry tests.

For m>0 all column degrees are known. Otherwise distribute l−6 excess units in every way with repetitions, in nondecreasing column order. Subtract the incidence counts. Enumerate all simple undirected column graphs realizing the remaining degrees: remove exhausted columns, choose one with fewest possible remaining neighbor masks, try each such mask and decrement its neighbors. These steps use no uniqueness assumption about the completion.

The only tests used on partial graphs (including prefiltering possible column edges one at a time) are ok and force from [base.cpp](../c5-h55-k4-exterior32/base.cpp). They are necessary even when edges, not vertices, remain undecided. Common neighborhoods and known edges only grow, so common-neighborhood size and matching violations persist. In force every known H edge with a third site sharing at least two H neighbors has a genuine forced triple completion by the [five-site argument](../c5-h55-five-site-guard/README.md). These sets can only grow. Overfull sets, saturation conflicts and nonindependence at three cannot be repaired. When two forced completions are joined in H, the complementary diagonal and its two completions are fixed by [reciprocity](../c5-reciprocal-diagonal-completions/README.md); a conflicting partner or additional completion is impossible in any extension. Only at full graphs do we test the four-site touch lower bound and the inherited five-site feasibility guard. The deleted edges in cap12 are counted from each deleted vertex except those to later deleted vertices, exactly once each.

## Replay

Run `sh replay.sh` with the sibling headers in place. For each l,m the receipt records incidence matrices retained, candidate degree assignments, completion-search nodes, full leaves before final guards, survivors, and incidence-prefix counts at depths zero through l (the last precedes improve). Every case has zero survivors.
