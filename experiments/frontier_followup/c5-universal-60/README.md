# C5: a universal 60-edge floor for any sixteen-point sharp-net example

For sixteen distinct sites in Euclidean three-space with minimum strong
net size 12 for bounded open balls containing at least three sites,
the graph G of full exact two-site ball traces has **at least 60 edges**.
The statement allows degeneracies and does not settle existence of such
a site configuration or H16. Write H for the complement.
The earlier 59 floor under the same hypothesis reduces the proof to |E(H)|=61.

The inherited geometric filters are: every five-set contains a full
triple; every full triple is G-connected; every H common neighborhood
has size ≤5, maximum induced degree ≤1, and at size five at most one
induced edge. For each H edge ab its forced completion set comprises
all x≠a,b with at least two neighbors in N_H(a)∩N_H(b). Its size is
≤3 and if three it forms a clique in G, and the completing triangle
of a saturated edge cannot also saturate another edge. These rules
follow from the full-trace completion/piercing argument in the preceding
59 proof (including degeneracies). Apply only rules inherited by induced
charts. Every induced 12-set also has H-edge count ≤36.

## K4-free class

The earlier diamond-free 12-set cap 32 tightens to 31: enumerate the
32-edge chart via successively maximally dense four-blocks. Each
outside vertex has at most two neighbors in a selected maximum
four-block by the W5-free greedy lemma. Reverse caps only apply to
ties in the relevant residual; the nine diamond-free four-site types
include the independent block. Quotient the last join by its two
internal automorphisms and keep all other cross joins labeled.
All 667,484 assembled charts are rejected, checking both relevant
greedy maxima and the inherited geometry.

A K4-free 61-edge H must have two disjoint diamonds: if diamond-free,
deleting a dense four-block leaves at least 61−4−24=33 edges, above 31.
Removing any diamond leaves at least 61−5−24=32, so its exterior has
a second diamond. Fix them as A,B, with join e. A is globally maximally
dense, as is B; each has at least 61−5−36=20 exterior visits. Thus
e∈[4,8]. For the remaining eight sites, let dA,dB be their deficits
from 16 attachments into each diamond. Both deficits are ≤e−4,
and the remaining sites must have 19−e+dA+dB internal edges.

The verifier exhausts join masks modulo the two independent internal
diamond automorphisms and then all eight nondecreasing attachment-type
rosters, including 0,1,2 neighbors as allowed by both budgets. It makes
the remaining sites temporarily independent, then lists every
individually compatible internal edge. Where the necessary cardinality
still fits, it tries **simultaneous** internal-edge subsets by monotone
exact DFS, not just an individual count bound.

| e | Join orbits | Eight-site rosters | Passing individual count | Actual survivors |
|---:|---:|---:|---:|---:|
| 4 | 120 | 563,522 | 30 | 0 |
| 5 | 130 | 1,926,860 | 316 | 0 |
| 6 | 84 | 666,005 | 1,904 | 0 |
| 7 | 15 | 94,576 | 124 | 0 |
| 8 | 1 | 0 | 0 | 0 |

## K4-containing class

Pick an H four-clique C. Every exterior vertex has ≤2 neighbors in
it, and there are ≥61−6−36=19 cross edges. Give double-attachment
vertices their two-label in C. Let u be the number of other vertices
and z be the number with zero attachments; u+z≤5. Cases u≤2 are
excluded by the earlier category and common-neighbor caps (total
at most 48,56,59 respectively). Thus consider (u,z) =
(3,0),(3,1),(3,2),(4,0),(4,1),(5,0). Each label has capacity three;
a three-member label is H-independent, and double-vertex H-edges
can occur only between complementary labels or inside labels of size
two. The verifier enumerates every exact allowable labeled double
core modulo the 24 permutations of C labels.

The required exterior edges are 31+u+z. To prune a double core, the
combined number of other edges is at most 22,28,34 for u=3,4,5.
Indeed for each pair of other vertices their total degree toward the
g=12−u doubles is bounded by g+5 minus their shared other-vertex
neighbors. Sum over pairs to bound mixed edges by
floor((binomial(u,2)(g+5)−sum_j binomial(dB_j,2))/(u−1)).
For u=3,4 the bound plus internal edges is ≤22/28 by enumerating
the small internal graphs (or balancing their degrees for each edge
total); for u=5 continuous Cauchy already bounds it above by
30+5*m/4−m²/10<34 for m internal edges. The code also checks this
pair budget for the actual internal graph.

For remaining cores enumerate every unlabeled internal graph of the
u other sites, and every admissible mask into double vertices plus
0 or 1 C site. Canonicalizing the internal graph does not restrict the
individual masks. On every induced prefix enforce the inherited geometry
and the necessary ≤5 total cross deficit for **every already visible**
four-clique, with no unattached site excluded unless the actual budget
requires it. The exact exterior edge target prunes the later branches.
No profile survives; the largest case (five singles) has 1,939
double cores and 4,071,929 DFS nodes. This closes both graph classes.

## Replay

Compile each of df32.cpp, dd61.cpp and k61.cpp with C++17 at -O3;
compare the first two program outputs to CHECK-DF.txt and CHECK-DD.txt.
Run the third for the six (u,z) values above, in that order, and
compare the concatenated output to CHECK-K.txt. All calculations
are finite integer masks; they are not samples from coordinates.
