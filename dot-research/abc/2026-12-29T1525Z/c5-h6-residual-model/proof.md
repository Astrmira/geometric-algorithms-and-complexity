# C5 h=6 residual: actual exact geometric near-candidates, not a counterexample

The component-capacity v2 results leave a two-missing hull-edge row at h=6 only when all nine other interior vertices occupy a connected three-face merged component with five hull vertices \(U\). The sixth hull vertex \(v\notin U\) is nonadjacent, in the true exact pair trace graph, to every one of those nine inner vertices \(A\). In a no-safe-five candidate every four-subset of \(A\) must contain a true exact triple on the **whole stock**, since otherwise its safe four could be united with their common exact-pair-nonneighbor \(v\). This is a stronger requirement than merely a difficult restriction of \(A\).

## 1. Source of true difficult nine-point controls

The established 15-point lower witness of main monograph C5 (experiments/three_point_balls/lower.py) has integer coordinates:
\[
(22,-7,-19),(-19,5,2),(-8,-26,31),(21,6,15),(15,-11,-16),(4,-16,5),(36,4,27),(2,7,4),(-9,10,1),(5,7,7),(-35,25,-16),(15,6,12),(7,-14,-4),(23,-9,-35),(8,-5,5).
\]
Independently enumerate every 9-subset, rederive all of its actual exact pair and triple ball traces (on the nine-site restriction), and test all 126 of its four-subsets. Of the \(\binom{15}{9}=5005\) restrictions, 375 have no safe four. Their exact pair counts have histogram: 30:1, 31:5, 32:50, 33:95, 34:127, 35:89, 36:8. All 630,630 four-site orientations, 3,153,150 signed power comparisons, and 630,630 four-subset coverage tests of the bank are independently checked with integer arithmetic. The eight complete-pair restrictions show that no-safe-four at nine sites does not require any missing pair. These are actual true trace catalogues, not merely inherited traces of the 15-point parent.

## 2. Genuine h=6 residual embedded in physical coordinates

A numerical constructive method first chose a six-vertex hull with five points near a northern pentagonal cap, and a sole opposite hull vertex \(v\). An inner point \(x\) was chosen inside. A second interior test point \(q\) was searched so the \(x+\)hull-edge row had precisely two absent triples whose corresponding dual faces formed a single path of three triangular faces, with hull union \(U\) of five labels and \(v\notin U\). Then a selected difficult nine-point restriction was rotated, scaled and translated to a small cloud near \(q\), preserving strict sphere trace signs where possible.

24 independent shell/q designs, 75 rotations/scales and source subsets each (1800 trials), gave in the numerical guidance 1239 configurations retaining two specific missing hull triangles and 1036 also retaining all the 126 four-set cover requirements on the nine inner labels in the whole stock. One best trial had 331 safe five-sets. Its rationalized physical points (common integer scale \(10^{10}\)) are given in input.json. Exact BigInt Cramer catalogue gives:
* precisely six hull labels; all other ten strictly interior; no zero four-point orientation or five-point sphere determinant;
* nine other inner points \(A\) in the merged three-face component, \(U\) of size five and \(v\) the remaining hull vertex;
* exactly two missing \(x+\)hull-edge triples;
* every one of the 126 four-subsets of \(A\) contains a true exact triple of the full stock, i.e. no safe four on \(A\);
* all nine exact pairs between \(v\) and \(A\) absent, as required by the separator theorem;
* 70 exact pairs (above necessary 68), 155 exact triples, 331 safe five-sets.

This realizes the residual structural model itself; it does not realize no-safe-five globally.

## 3. Joint movement with pair-local requirements

Starting at that point set, five successive 5000-trial joint movement runs varied all six hull points, \(x\), and individual or collective positions of the nine inner points. The numerical trial acceptance required a strict six-vertex hull of the same face combinatorics, every inner label in the required merged component, the same two missing hull-edge triangles, and no safe four on \(A\). The geometric path/capacity constraint thus remained rather than simply optimizing unrestricted safe-five count. The score was the safe-five count plus penalties for violations of common pair-nonneighbor cardinality and minimum pair degree, and the observed best counts progressed 331, 171, 134, 120, 120, 109. These runs are optimization guidance, not exhaustive search or local-optimality proof.

The final integer-rationalized 109-hole physical stock is provided separately in input.json. Independent exact catalogue:
* 75 exact pairs, minimum pair degree six;
* every pair's common exact pair-nonneighborhood has at most five labels, induces a matching with isolated vertices, and has at most one missing pair if its size is five; all these pair-local conditions pass exactly;
* every missing pair has at most three actual exact triple completions;
* every one of the 126 four-subsets of \(A\) is covered on the whole stock; the row missing pattern, merged component and nine absent \(v-A\) pairs are unchanged;
* 109 safe five-sets, so the stock is not a twelve-hit witness.

The initial 331-hole sample has 22 full pair-local common-nonneighbor violations and 60 missing mandatory triples; the 109-hole sample has zero such pair-local violations. Its specific remaining obstruction to main mandatory-triple closure is 15 missing true triples that have at least two common pair-nonneighbors. Such a triple is forced in any no-safe-five stock (adjoin two common nonneighbors). Their literal labels and common nonneighbor masks are supplied. Counts by labels (H hull, A the nine, x distinguished): HHH 2, HHx 1, HHA 3, HAA 3, HxA 1, AAA 5. Every failed mandatory-triple condition leads to an actual safe-five witness derivable directly by adjoining two common pair-nonneighbors. The other safe-five obstructions are not all of this form.

## 4. Scope of exact replay

The independent audit enumerates all actual pair and triple traces from four-site circumcenters using BigInt Cramer determinants and power comparisons, and applies every contact subset permitted by affine/sphere GP. The order-two/three cell has a vertex since cross-distance normals span 3-space; each active contact is at the same tie level, exactly four sites at GP. Every subset of four tied contacts is strictly realizable by a small affine tilt of the score while preserving exterior gaps. Thus the catalogue is complete, including paths not forming Delaunay faces. Exact hull facets are obtained by oriented supporting planes; cone sector labels are determined by strict barycentric determinants. The audit checks degree, component capacity, true-trace separator absences, no-safe-four within \(A\), pair-local and mandatory conditions, as well as whole-stock safe-five counts. It independently repeats the 5005 nine-subset source search. The 109-hole sample is neither a counterexample to \(H(16,3)\le11\) nor a theoretical optimum. It is a genuine realization of all current h6 two-missing structural and pair-local conditions except the mandatory true triples and global five-set coverage; any purported proof based only on those already-passed conditions cannot exclude this sample.
