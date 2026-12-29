# C5: thirteen sites on four coaxial circles force five safe omissions

This closes the two remaining profile tiers after the companion fifteen-site coaxial-circle result. It is a local finite-geometric exclusion, not a solution of unrestricted H(16,3).

**Theorem.** Any thirteen distinct sites assigned to at most four circles sharing a common axis have a safe five-element omission set for threshold-three Euclidean balls. Consequently any sixteen-site sample containing thirteen such coaxial-circle sites has \(\tau_3\le11\), whatever the locations of its other three sites. All radii are positive; heights, radii, angular positions and boundary coincidences are unrestricted.

## 1. Exact geometric reduction to circular states

After a rigid motion the common axis is vertical. A ball center off the axis has a horizontal azimuth \(\phi\) and positive horizontal magnitude. On ring j, distance squared to a site with angle \(\theta\) has the form
\[
 C_j-2\rho r_j\cos(\theta-\phi),\qquad \rho>0,\ r_j>0 ,
\]
where \(C_j\) is independent of the angular label. Thus its nearest-site Voronoi arcs depend only on \(\phi\), not on the ball's vertical coordinate, magnitude or radius, and **the angle \(\phi\) is identical for all rings**. Each ring's Voronoi arcs partition the azimuth circle into consecutive labeled arcs, with one cyclic boundary event per assigned point (a singleton has one whole-circle cell; its boundary event can be placed anywhere as a bookkeeping mark).

Choose an omission set on each ring with no two cyclically adjacent labels, except that a singleton may be omitted. A missed ball intersects a nontrivial ring in a cyclic interval, so it cannot contain two such omitted labels without containing a nonomitted label. If a strictly missed ball contains one omitted ring label, it must be the nearest site of that ring: any strictly closer site would be inside too, and a nearest-site tie would contain an adjacent hit label. Hence a sufficient condition for a five-element total omission set is that, for every azimuth in an open Voronoi state, at most two rings have their nearest label omitted. This excludes a missed ball with at least three sites. This condition is deliberately stronger than true ball geometry: actual cross-ring distance cutoffs obey additional radius/height/magnitude constraints which are not imposed here.

If a center has a boundary azimuth, a strict finite missed trace is preserved by a sufficiently small angular perturbation, so it suffices to test open states. For a center on the common axis all points of any one ring are equal distance; any omitted nontrivial ring with a hit cannot contribute a missed site. Omitted singletons can contribute at most two in any accepted state-depth pattern, since each occupies a nearest cell at every angle. Thus axis centers also pose no exception. For coincident Voronoi boundary events, replace their common angle by an arbitrary strict linear order of those events. This is an abstract refinement: the before- and after-state labels are unchanged, while additional intermediate states may appear. A selection accepted on the refinement is valid on the original open states. Real geometric arithmetic of these angular positions need not be reconstructed.

For positive counts \(n_0,\ldots,n_{r-1}\), therefore consider **all** cyclic words with \(n_i\) occurrences of label i, not just orders realizable by geometric circle Voronoi partitions. Fix any boundary event of ring 0 as the first one by rotating the sequence; choose cyclic starting labels independently on each ring. For equal-size rings other than ring 0, choose their ordering by first occurrence (permuting these ring labels is harmless for the abstract state-depth condition). Starting all cell labels at zero, read each event and increment that ring's label modulo its size, then test the resulting open state. All independent omission masks and their five-element products are invariant under independent cyclic relabeling. Every actual position stock is covered by at least one of these abstract words/refinements.

The number of distinguished words so obtained equals
\[
 \frac{(N-1)!}{(n_0-1)!\prod_{i\ge1}n_i!}
 \prod_{d\ge1}\frac1{m_d!},
\]
where \(N=\sum n_i\) and \(m_d\) is the number of non-first rings of size \(d\). The group action on words of distinct ring labels with fixed counts is free, and ordering first occurrences chooses exactly one representative. Ring 0 stays distinguished even if other rings have its size.

## 2. Single/two-ring rules and third-ring supplementation

The companion proof shows that a single ring of size a supplies \(a-\lceil a/3\rceil\) safe omissions (select hits spaced at most three cyclic ranks apart). Two rings of sizes a,b supply \(\lfloor a/2\rfloor+\lfloor b/2\rfloor\) omissions with at most one per missed ring (cyclic independent sets). Let \(k=\lfloor a/2\rfloor,\ l=\lfloor b/2\rfloor\). For three rings with counts a,b,c≥2, the abstract nearest-state rule gives supplementation of one more point if \(k+l\ge4\) and
\[
 (1+\lfloor(a+b)/c\rfloor)kl<ab.
\]
Indeed some nearest-cell arc of the third ring contains at most \(\lfloor(a+b)/c\rfloor\) boundaries from the first two by averaging; choose independent uniformly rotated cyclic omission sets in those rings. On each open subarc the probability both nearest labels are omitted is \(kl/(ab)\). The displayed strict union bound leaves a choice avoiding both throughout the chosen arc. The omitted third-ring label contributes only within this arc. This argument applies also to coincident boundary events (ignore them at the arc endpoints and count multiplicities inside). These three rules apply to a sorted count distribution by taking its largest one/two/three rings.

The integer partition replay for thirteen sites in at most four rings finds 39 profiles: 16 covered by the one-ring rule, 9 by two rings, 10 by the third-ring supplementation. Exactly four remain:
\[
 (7,2,2,2),\quad(5,4,2,2),\quad(5,3,3,2),\quad(4,3,3,3).
\]
For fourteen sites, 47 profiles split as 23/13/10, with only \((5,3,3,3)\) remaining.

## 3. Complete abstract state census for the remaining profiles

Enumerate all distinguished words defined in section 1 and all choices of cyclic independent omission masks with total exactly five. For every word test all open states; accept a combination precisely when the number of selected nearest labels is never greater than two. The table gives the exact counts, checked twice by independent enumeration orders and state tests.

| Profile | Candidate five-omission combinations per word | Distinguished words | Minimum accepted combinations per word | Failing words |
|---|---:|---:|---:|---:|
| (7,2,2,2) | 196 | 13,860 | 5 | 0 |
| (5,4,2,2) | 160 | 103,950 | 2 | 0 |
| (5,3,3,2) | 90 | 138,600 | 2 | 0 |
| (4,3,3,3) | 54 | 61,600 | 1 | 0 |
| (5,3,3,3) | 135 | 200,200 | 11 | 0 |

For the fourteen-site profile the count also follows directly from \(715\cdot28\cdot10=200200\): select the four remaining ring-0 positions among thirteen after the initial event, assign the first remaining position to ring 1 and two of the other eight, then the first unused position to ring 2 and two of the other five, finishing with ring 3. The minimum eleven is attained, for example, on word 01023012031023. The full histogram of accepted-choice counts is archived, not merely the minima. The other rows also have full histograms.

The abstract words include every geometric boundary order and do not assume all words geometrically realizable. Every word has a nonzero number of accepted five-element omissions. Together with section 2, this proves the thirteen-site theorem, hence also the fourteen-site theorem. A larger sample can first select thirteen sites on the circles and retain the safe five from that subsample; inserting other sites cannot create a missed heavy ball inside the same five retained omissions.

## 4. Twelve-site controls: explicit method obstruction, not a ball witness

For twelve sites there are 34 count profiles, of which the three elementary rules above cover 11/6/7 and leave ten. Two further profiles \((7,3,1,1),(5,5,1,1)\) have ten sites on the two largest coaxial circles. Two coaxial circles are coplanar if at the same height, or lie on a common sphere centered on the axis if at different heights (solve equality of the two radial squared distances). The v5 ten-site sphere/plane theorem covers them. The eight remaining profiles have these results under the same sufficient independent-omission state test:

| Profile | Choices | Words | Failing words | Minimum |
|---|---:|---:|---:|---:|
| (7,2,2,1) | 112 | 6,930 | 0 | 1 |
| (6,2,2,2) | 96 | 6,930 | 1 | 0 |
| (5,4,2,1) | 90 | 34,650 | 0 | 1 |
| (5,3,3,1) | 45 | 23,100 | 7,975 | 0 |
| (5,3,2,2) | 60 | 34,650 | 325 | 0 |
| (4,4,2,2) | 80 | 34,650 | 190 | 0 |
| (4,3,3,2) | 36 | 46,200 | 324 | 0 |
| (3,3,3,3) | 0 | not tested | — | — |

The last profile has independent omission capacity only four, so the test cannot apply. Other failures are **only failures of this sufficient angular state test**. Not all abstract failing orders are claimed geometrically realizable.

There is one rigorously realizable failure of the method, in (6,2,2,2). In angular units of \(\pi/12\), set the four rings' angular site lists to
\[
 (2,6,10,14,18,22),\quad (8,20),\quad (12,0),\quad (16,4).
\]
These are a regular hexagon and three antipodal pairs. They can lie on any four distinct coaxial circles, e.g. rings of radii 1,2,3,4 and heights 0,1,2,3. The nearest-cell boundary events occur exactly at \(0,2,\ldots,22\) in these units; their boundary word is 010203010203, the unique failing distinguished word of this profile. There are no admissible independent five-set omissions satisfying the angular depth-two test.

One can even abandon independence in this *particular real angular template*. For any omitted subset on a ring and given azimuth, the maximum number of sites a missed ball might contain from that ring is at most the length of the initial omitted prefix in its complete nearest-to-farthest ordering. Compute all four complete distance orderings on the twelve open angular states at \(1,3,\ldots,23\) in the given units. All changes of complete rank order occur at the even boundaries: every relevant pair bisector on these regular/antipodal rings lies there. Exact distance comparisons simply use circular integer angular differences, since cosine decreases strictly with distance on \([0,\pi]\). Enumerating **all** \(\binom{12}{5}=792\) five-omission subsets, the minimum over subsets of the maximal sum of omitted prefix lengths over the twelve states is three. Histograms of this maximum at values 3,4,5 are respectively 234,390,168. Thus no five-set succeeds even under this stronger common-azimuth prefix-sum criterion on these real angular sites.

This does **not** show that any actual coaxial sample has no safe five: realizing arbitrary simultaneous ring prefixes by a single three-dimensional ball requires the coupled height, radius and center constraints. Nor is it an unrestricted H(12,3) result. It only pinpoints why a proof based solely on simultaneous angular ranks cannot lower the thirteen-site local threshold automatically.

## Replay

Run `node construct.js > regenerated.json` to produce the partition and word censuses. Run `node audit.js results.json` to independently replay. The constructor uses recursive boundary words and bit masks of angular states. The auditor instead chooses positions of ring labels by combinations, generates candidate masks by direct adjacency checks, and explicitly sums the four selected-nearest indicator values at each state. Both independently produce the same full histograms for all tested profiles, including the twelve-site negative method controls. The real twelve-site angular rank calculation is also replayed exactly using integer circular distances, verifying all 792 subsets.
