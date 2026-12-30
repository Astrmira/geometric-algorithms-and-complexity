# Parallel-circle / planar-fan obstruction for the full Latin nearest roster

## Theorem

In a real affine plane, suppose the first two seven-label winner partitions are pointed fans: each consists of seven open convex angular sectors separated by seven distinct rays from a common apex, with every sector angle strictly between 0 and pi. The third seven-label winner system has the property that the strict winning sets of any two distinct labels are strictly separated by some affine line (in particular it may be the maximum of seven affine scores, or a nearest-site / power-diagram winner partition). Then there cannot exist 49 actual planar points such that for every i,j∈Z7 the corresponding point belongs simultaneously to the first fan's i-sector, second fan's j-sector, and the third winner label k=4(i+j) mod7. All three label assignments are arbitrary. We consider strict winners, so points on actual winner boundaries do not count.

**Physical corollary.** Let the first two groups each consist of seven distinct points on a Euclidean circle in R³, with the two circle planes parallel. Let the third group be arbitrary seven distinct points in a plane parallel to those circle planes (not necessarily on a circle, not necessarily convex position). Then the full 49-row Latin roster cannot even be realized by assigning each label the strict nearest site in its respective group at a common physical center, and in particular cannot be realized by 49 ordinary balls.

Indeed project physical centers orthogonally to the shared plane direction. The heights of each group's sites are constant within that group; the within-group squared distance differences therefore depend only on the projected center, and are affine differences of its projected coordinates. For a circular group with projected circle center O and circle radius r, nearest label is precisely the maximizer of (x-O)·u_i where u_i are its seven radial unit directions. Their convex circular polygon gives the pointed normal/winner fan centered at O, with seven sectors of angles strictly less than pi. The third group's comparisons are just affine planar ones. 

This is independent of the prior one-balanced-fan no-go theorem, and excludes all-unbalanced parallel circles too. It is consistent with the independently constructed nonparallel rational three-circle stock realizing all49 within-column nearest combinations. It is not a contradiction for arbitrary nonparallel circles or the free 49-ball roster.

## 1. The first two fans force a five-by-five rectangular subgrid

If all 49 pairs (i,j) are realized by strict-interior fan sectors, the overlay of the first two fans has at least 49 cells. Indeed the intersection of any two angular sectors is convex and hence connected, and a cell has only one label pair. The assumption permits small independent perturbations of both fans (translate their apices and perturb their ray directions); choose one planar witness for each full row and retain their strict sector memberships by openness. The third affine strict comparisons remain unchanged; the labels assigned to perturbed sectors retain their original order. Thus assume distinct apices A,B, no ray lies on their connecting line, neither apex lies on the other's ray, and all crossings are generic. If they originally coincide this perturbation is equally valid; alternatively coincident fans have at most fourteen sectors in the joint overlay.

Normalize A=(0,0), B=(1,0). Let c be the number of ray crossings between the two fans. A large disk containing the apices and every finite crossing, with its boundary included as a graph cycle, has 2+c+14 vertices (the two apices, crossings, fourteen exits), and 14+2c+14 edges (fourteen fan rays cut at crossings, fourteen boundary arcs). The planar graph is connected via the boundary circle. Euler gives exactly 13+c interior cells. Consequently c≥36.

Let a,b be the numbers of rays of each fan in the upper open halfplane y>0. Each is between 1 and 6: if all rays of a pointed seven-sector fan lay on one side, its complementary angular gap would exceed pi, contradiction. Crossings between rays on opposite sides cannot occur above or below the connecting line because a ray remains wholly on its own side except for its apex. Therefore
\[
c\le ab+(7-a)(7-b).
\]
If (a,b) is neither (6,6) nor (1,1), the right-hand side is at most 32. For example at fixed a it is affine in b, and the extrema over b∈[1,6] occur at endpoints; for a∈[2,5] the maximum is 32, while a=1 or6 attains at least36 only with b=1 or6 respectively matching the same side. Thus both fans have exactly six rays in the same open halfplane, which we may take as upper.

Between consecutive upper rays there are five entirely upper angular sectors in each fan. Their labels form arbitrary ordered five-tuples of distinct residues, one for the first and one for the second group. If all49 requested triples exist, the 25 requested label pairs using only these inner sectors have strict witness points in y>0. Use the projective coordinates
\[
u=x/y,\qquad v=(x-1)/y .
\]
Their inverse is y=1/(u-v)>0, x=u/(u-v). A ray from A along angle theta∈(0,pi) becomes a line u=cot theta within the transformed domain u>v. A ray from B becomes a line v=cot theta. Thus their five inner sectors are five disjoint ordered open intervals in u and five in v. Each of the 25 witness projections is inside the corresponding open rectangular strip cell; the cell may be clipped by u>v, which creates no problem. We need no assumption that every upper-ray pair crosses. The interval ordering is exact even if one extreme crossing is missing.

## 2. A finite combinatorial property of every cyclic 5-by-5 subgrid

Let row labels a_0,...,a_4 and column labels b_0,...,b_4 be arbitrary five-tuples of distinct elements of Z7 in their strip coordinate order. Color the cell (i,j) by a_i+b_j mod7; this relabels the actual third winner k=4(a_i+b_j) by a bijection, so preserves all pairwise winner separations.

For two distinct colors r,s, examine all ordered pairs of a color-r cell (i,j) and a color-s cell (x,y). Say the colors have *full opposite-order dominance* if their differences (i-x,j-y) realize all four strict sign quadrants (both coordinates nonzero). The combinatorial fact is:

**Every such 5-by-5 subgrid contains at least four unordered color pairs with full opposite-order dominance.**

The complete finite verification is particularly small. Apply a common multiplication by a nonzero residue and separate translations to row and column label sequences. Send the first two row labels to 0,1, and independently send the first column label to 0; the color sum is simply permuted by the resulting common scaling and combined translation. The cell positions, sign quadrants and color-pair dominance property are unaffected. There are therefore exactly P(5,3)=60 normalized row sequences and P(6,4)=360 normalized column sequences. Across all 21,600 normalized instances, enumerate the 21 unordered color pairs, accumulate their four direction bits from all distinct-row/distinct-column cell pairs, and check that at least four masks contain all four bits. The verified histogram by number of full-dominance pairs is:
4:34, 5:202, 6:536, 7:1434, 8:2988, 9:3324, 10:3684, 11:3100, 12:2702, 13:1900, 14:960, 15:412, 16:192, 17:84, 18:48. It has 21,600 instances and minimum four. check.py implements this and a second independent computation of the same masks by scanning all ordered grid-cell pairs and building directed color dominance tables. There are 5,760,000 direct comparisons and 453,600 independent pair-mask equalities, all pass. This is a finite exact arithmetic lemma, with all cases covered by the proved translation/scale normalization.

## 3. Why dominance contradicts every third-label affine separator

Take any one of the guaranteed color pairs r,s. By the third winner property, their required witness centers must lie on strictly opposite sides of an affine separator. Under the projective change of coordinates this remains a strict affine separator in u,v: an inequality a x+b y+c>0 becomes a u+b+c(u-v)>0 after multiplying by u-v=1/y>0, and similarly for the negative sign. Thus there must exist L(u,v)=alpha*u+beta*v+gamma which is strictly positive at every color-r witness and strictly negative at every color-s witness.

If alpha and beta are both nonzero, select the color-r cell and color-s cell guaranteed by full opposite-order dominance where the strip order in u is opposite the sign of alpha and the strip order in v is opposite the sign of beta. Concretely if alpha>0 choose the r-cell in a lower u-stratum than the s-cell; if alpha<0 choose the r-cell in a higher stratum; likewise for beta and v. Both coordinates are strictly ordered because the open intervals are disjoint. Regardless of actual witness coordinates inside those cells, L(r-witness)<L(s-witness). This contradicts the required >0 and <0 signs. If one coefficient is zero, use either sign for the irrelevant coordinate and the order opposite the nonzero coefficient; strict inequality still holds. If both are zero a constant cannot strictly separate the two nonempty colors. The argument remains true when the rectangles are clipped by the projective domain, since only their strip-order comparisons were used.

The third-label pair cannot have its required winners. This contradicts existence of all49 rows and proves the planar fan theorem and physical parallel-plane consequence. The only computations needed are the tiny exhaustive modular-grid lemma; the plane arrangement and projective/dominance arguments are exact pure geometry.

## Reproduction

Run python3 check.py. It constructs all normalized subgrids and validates the dominance property by two independent finite methods. Output is stored in results.json. The proof permits arbitrary cyclic orders of labels in both fans and arbitrary label permutation in the third winner scores; no fixed coordinates or nearest-label stock are required.
