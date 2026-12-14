# Exact nine-outlier label classification for near-plane/sphere C7 at 550–553

For the 135-site, 621-target prescription, the earlier planar/cospherical projected certificate required any ≥550 layout with at most nine outliers relative to one plane or sphere to have exactly nine, none central (layer 2). Every chosen inner label must be paired with its own same-word outer label. We refine that restriction to an exact formula on the label sets, then count all sets surviving it at each threshold from 550 through 553. These are counts of potentially unexcluded *label sets*, not actual geometric layouts or evidence of 551.

Let L,R be the sets of outer words selected from layers 0 and 4; let I⊆L, J⊆R be the words of paired inner outliers in layers 1 and 3. Their sizes are e=|L|+|R| and m=|I|+|J|, e+m=9, m∈{1,2,3,4}. Write ternary words as (a,b,c). Define the following nonnegative integer defects:
- A_L=|L| minus its number of distinct (b,c) projections; A_R analogous using (a,b) on R.
- X counts pairs (u,v)∈I×J sharing a,c and differing b.
- F counts the two kinds of forbidden pairs: (u,v)∈I×R sharing a and differing b,c, and (u,v)∈L×J sharing c and differing a,b.
- Z=m minus the number of distinct (a,c) projections of inner words (count repeated full word across both sides as one projection).

The exact quarter numerator of the old projected dual, as applied to such an outlier set, is
```
Q=2054+16e+20m−4(A_L+A_R+X+F)−2Z.
```
Consequently to realize at least M=550+d traces the exact necessary rule from this certificate is
```
2(A_L+A_R+X+F)+Z ≤ 2m−1−2d.
```
In particular 551 needs at least two inner outliers if only nine sites are off the surface; the collision budgets for m=2,3,4 are 1,3,5. At 553 only m=4 can remain, with **zero** A_L,A_R,X,F and Z≤1. For m=1 and threshold 550 the unique inner-induced forbidden neighbor cannot be retained and neither outer projected axis may repeat.

## Derivation from the physical label graph

The exact first-stage projection contributes baseline 2054 and per-site charges 16 for outer, −2 for inner. Identity pairing adds exactly 22 for each inner, while middle cross pairs add +2X. Without central outliers the only possible three-outlier subsets are 013,014,034,134. The word roster contains one 013 and one 134 per counted X because each selected inner endpoint is paired. It contains one target for each of the defined F pairs. Every one of these triple cubic terms is −4. This produces the combined cross debit −6X and forbidden debit −4F.

For each local K3,3 subdivision the additional loss over the singleton projection is its multiplier times v−1−edges on the selected induced subgraph. Since m≤4 and no centers are selected there is no cycle. In an outer transition block the induced graph consists of its selected outer words and the matched identity edges to any selected inner labels. Its loss is four times the excess of outer words over occupied blocks, giving 4A_L+4A_R. In a middle transition block selected inner words are linked only by X edges; the aggregate loss is 2(Z−X). This is exactly the remaining −2Z+2X and proves the formula. The checker independently reconstructs all four word-trace identities and checks 8,000 deterministic projected dual values against the direct isolated partial-graph certificate.

## Exact count without enumerating endpoint arrangements

For each selected inner set (≤4 labels), quotient by independent relabeling of each ternary digit. The canonical representative is obtained by assigning new digit names in order of first appearance; each input is mapped by an actual symmetry, and the number of inputs per representative is retained. For each fixed inner set choose endpoints separately in nine projection fibers per side. Each fiber's choice must include all forced pairs. Its local charge is [chosen endpoints − 1]_+ plus its forbidden-neighbor total from the fixed opposite inner set. A small convolution counts all left and right choices by count and charge; the fixed X and Z terms are then applied. Cross-fiber endpoint coordinates are not presumed to be geometrically realizable. The one-inner tally is independently checked by an elementary binomial coefficient count: after fixing its word and side, eight fibers on that side have three eligible words, and the opposite side has seven three-word fibers and two one-word fibers.

Run python -B check.py | diff - CHECK.txt and python -B census.py | diff - CENSUS.txt. The latter starts with the first check and prints one line per inner count, with columns for the number of canonical inner lists, the surviving label sets at thresholds (550,551,552,553), and total paired candidates before applying the defect cutoff. Neither these counts nor a nonnegative residual establish a primal planar support graph, much less actual strict ball traces in arbitrary 3D. No Git changes.
