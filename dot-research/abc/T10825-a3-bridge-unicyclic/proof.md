# A3 bridge rigidity and a genuine unicyclic length-gap stock

Model: strict station navigation on finite distinct planar P. A connected straight-edge graph G is strict navigating iff for each ordered pair s,t of distinct stations, some adjacent u has |ut|<|st|; successive strict improvements reach t. All results below refer to this original station model. Edges may cross unless explicitly plane.

## 1. Bridges are compulsory EMST edges

Let ab be a bridge of G, with deletion components A containing a, B containing b. For every x∈A, y∈B, a strict decreasing path from x to y crosses ab from a to b, and a strict decreasing path from y to a crosses it from b to a. Therefore
|xy|≥|ay|≥|ab|,
where the first inequality is strict if x≠a, and the second if y≠b. Consequently ab uniquely minimizes length over *all* segments joining A and B. By the standard cut exchange property, every Euclidean minimum spanning tree contains ab. This does not require unique distances in P.

The same argument taking y=b or x=a gives a different useful consequence: for any y∈B, |by|<|ay|; and for x∈A, |ax|<|bx|, because crossing the bridge is a mandatory strict move. Thus the perpendicular bisector of ab strictly separates the two finite component stocks and their convex hulls.

Deleting all bridges partitions vertices into maximal subgraphs connected without bridges (singletons allowed). Contracting these gives the ordinary bridge tree. Distinct contracted components lie in disjoint strictly separated convex hulls, since a bridge in the contracted tree path separates them. If two edges of G cross, they cannot be separated by deletion of a third bridge. The crossing can still be between an incident bridge and an internal edge, a possibility not excluded by this argument.

If G is a tree then every edge is a bridge, every EMST contains every edge of G, and hence G is the unique EMST. It follows that a strict navigating tree, if one exists, is unique and plane; also directly, a pair of properly crossing nonincident tree edges would be separated by a third edge on their unique connecting path, impossible by strict convex-hull separation. Conversely the EMST being a navigating graph implies unrestricted and plane optimum both equal its length. No general claim that EMST navigates is made.

## 2. Even a unique unicyclic optimum can have a genuine plane price

Use the following seven integer sites in row order:
0=(30,12), 1=(24,22), 2=(29,0), 3=(5,1), 4=(20,27), 5=(2,3), 6=(16,19).

No three are collinear and the twenty-one squared intersite distances are distinct. A direct row test proves five individually forced edges F={01,02,14,16,35}; every other uncovered row and all choices of its paying edges are exactly

- 2→3 and 2→5: 23,25,26.
- 3→0 and 3→1: 03,13,23,34,36.
- 3→2: 03,13,23,36.
- 3→6: 03,13,34,36.
- 5→4: 05,15,25,45,56.
- 6→3 and 6→5: 36,56.

Write W_F for total length F. All relevant squared lengths are 36=445, 56=452, 25=738, 26=530, 23=577, 03=746, 13=802, 34=901, 05=865, 15=845, 45=900.

Any solution must choose 36 or 56. If it chooses 36, all 3-source and 6-source residuals are covered. The 2-source and 5-source residuals can be paid together by 25, or separately at cost at least sqrt(530)+sqrt(452)>sqrt(738). Thus the minimum with 36 is achieved uniquely by also buying 25, cost sqrt(445)+sqrt(738). If it omits 36, it must buy 56, and the 3→6 row requires another edge from 03,13,34 of length at least sqrt(746), none of which pays the 2-source rows. Those require yet another edge of length at least sqrt(530). This exceeds the previous cost strictly. Hence unique unrestricted U=W_F+sqrt(445)+sqrt(738).

The two new edges 25 and 36 cross properly, so in a plane solution containing 36, edge 25 is excluded. The two residual 2/5 purchases must be separate, cheapest 26 and 56. These two, 36 and F actually form a plane navigating graph by direct crossing and row tests. If 36 omitted the same previous lower bound sqrt(452)+sqrt(746)+sqrt(530) exceeds this cost because sqrt(746)>sqrt(445). Thus unique plane C=W_F+sqrt(445)+sqrt(530)+sqrt(452).

Numerically U≈90.51735615, C≈107.63322123, ratio≈1.189089317. The unrestricted optimum has n=7 edges and is connected: its only cycle is 0-1-6-3-5-2-0, while 1-4 is its sole bridge. In particular even cyclomatic number one does not imply U=C, and the failure occurs in the only cyclic component, without invoking crossing bridges.

## 3. Exact independent replay

check.js enumerates all 65,536 subsets of the 16 non-forced edges, checks strict rows by exact squared integer distances and proper crossings by signed integer orientation. It encloses each edge length using integer square-root bounds at denominator 10^9; sum lower endpoints for every competing feasible mask strictly exceed the candidate upper endpoint. Therefore no floating cost tolerance is involved. There are 39,680 unrestricted feasible graphs, 160 plane feasible graphs, precisely one optimum each. The exact interval numerators and second-best lower bounds are in control.json. The analytic proof is independent of this exhaustive control.

Scope: tree theorem applies to all finite station stocks (with planar geometric meaning in plane); counterexample is an explicit GP seven-point bank. It refutes exact equality for unrestricted unicyclic optimum, not a uniform constant-factor bound for this graph class. These are ordinary geometric navigation/length statements, no computational complexity classification.