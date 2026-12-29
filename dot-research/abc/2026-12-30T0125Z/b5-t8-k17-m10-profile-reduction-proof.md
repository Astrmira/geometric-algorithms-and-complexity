# General K17 at eight pairs: m<=10 and the last two necessary m=10 face profiles

## Statement

For a hypothetical normalized arbitrary-signed actual plane B5 clique with 17 old sites on eight matched pairs, choose a realization maximizing the suppressed old count m (among realizations with these n,t). Perform the safe semantic-fiber normalization and all-degree-three hexagon contact saturation of b5-general-twenty-eight-elevenths, retaining maximum m. Any normalization reducing the paid-pair budget would leave at least 15 olds on at most seven pairs and contradict the exact small-budget result, so no such reduction can occur. Saturation adds contacts only to degree-three old vertices and does not alter m.

Then m<=10. If m=10, the only necessary reduced Q face-count possibilities are D=b=0,X=3, r=7, three pure-C quadrangles, thirteen type-one quadrangles, no zero-old quadrangle, and one of:

* one length-eight face with O=2,M=1,S=3 and one length-six hidden-only face O=0,M=2,S=4;
* one length-nine face with O=2,M=1,S=4 and one length-five hidden-only face O=0,M=2,S=3.

Both have exactly six remaining degree-three olds each with one pure-C corner and one remaining degree-three old with no pure-C corner. This is a necessary reduction, not yet an exclusion of m=10.

## 1. S/M face excess bound and disallow m=11

The exact normalized Euler identity gives D+X+b=3 for t=8,n=17, and X>=1 from n<=2t+3X/2. Thus X<=3. For every long face,

    S−M = ell−2O−2M−B <= ell−4.

Indeed 2O+2M+B<4 requires one or no separators: with B=0 at most one old or matching side (three consecutive S forbidden for a long face), or B=2 and no old/matching sides (the joining bridge darts leave an impossible S-only closed subwalk). These are exactly the usual general face-rule exclusions. Quadrangles contribute zero S−M. Therefore 2m−16<=2X<=6, or m<=11.

If m=11 then X=3,D=b=0, and every long face has equality in the displayed inequality. Since B=0, O+M=2. The case O=2,M=0 is impossible by the general no-M two-old long-face exclusion. The case O=1,M=1 could only be the positive redundant pentagon, by b5-positive-one-old-face-and-four-old-gaps. Its old has degree three (D=0), so deleting its redundant C contact would raise m, contrary to maximality. The remaining O=0,M=2 case has at most two S runs each of length <=2 and hence S<=4, giving weight w=S−4<=0.

Thus every long-face weight would be nonpositive. But the joint weight identity and pure-C corner bound give a required long-face total at least 2n−4t=2. Contradiction, proving m<=10.

## 2. Exclude m=10 with X=2, D+b=1

For m=10 total S−M is four. If X=2 then every long face attains its excess bound, so 2O+2M+B=4. A positive number of auxiliary bridge sides would require B=2,O+M=1 or B=4,O=M=0; both impossible. For B=2 the two bridge darts split the walk into two nonempty subwalks, at least one missing the sole old or matching side, hence solely S. For B=4 with O=M=0, choose an innermost pair of auxiliary bridge darts bounding a subwalk with no other auxiliary bridge darts (the bridge-paired intervals are nested or disjoint because a bridge separates its two graph components). That subwalk is solely S and nonempty, since an endpoint of an auxiliary bridge is a hidden pole retaining its matching edge, so immediate reversal is impossible there. A closed S-only subwalk violates the S-run rule or the triangle/endpoint-degree exclusions. Thus the long face types are again O+M=2. As before their positive weights come only from the redundant positive pentagons, and all hidden-only O=0,M=2 weights are <=0.

If D=0, no positive pentagon is possible by maximal m (its old has degree three), contradiction. Therefore D=1,b=0, with exactly one degree-four old U and all others degree three. Every positive pentagon must have U as its only old corner. Let δ=r+D−P be the pure-C corner deficit, where P is the total pure-C old corners. Then the long weight must be 2+δ, whereas if h positive pentagons occur their total weight is h and all other long-face weights are <=0. The old U has p_U pure-C corners and at most 4−p_U=2+δ_U nonpure corners. Thus

    2+δ <= h <= 2+δ_U <= 2+δ.

All inequalities are equalities, all of U's nonpure corners are exactly the h positive pentagons, and all other olds attain their pure-C corner capacities. The other long faces are hidden-only with M=2 and weight zero, hence length six (S=4). As total long-face excess is four, h must be 2 or 4.

If h=4, delete the redundant C wire on one pentagon. Its other incident face is distinct because the pentagon is a simple cycle (the C edge is not a bridge). The deletion merges at most two long faces and lowers U's degree to three, leaving at least two of the original positive pentagon faces unaffected. One of these permits a further redundant-contact deletion raising m, contradicting maximality.

If h=2, equality above gives δ=0, so all pure-C corners attain their universal capacities; r=17−10=7, D=1, P=8 (four pure-C quadrangles). Delete a redundant C edge on one positive pentagon. If its other incident face is not the other positive pentagon, the latter remains a positive pentagon at the now degree-three U, and its further deletion raises m. If it is the other positive pentagon, their merge does not affect any of the four pure-C quadrangles. The resulting graph has r=7,D=0 and still eight pure-C corners, violating P<=r+D=7. These exhaust the cases.

Hence m=10 forces X=3,D=b=0.

## 3. The one exceptional long face

For m=10,X=3 there are six total excess units, but S−M total four. For every long face the exact slack between excess and S−M is 2(O+M−2), since B=0. These slacks are nonnegative even integers; their sum is two. Thus precisely one long face has O+M=3, all the remainder O+M=2. As before, there are no positive redundant pentagons (all olds degree three by D=0 and maximal m), and no no-M two-old long faces. Hence every other face is hidden-only with O=0,M=2,S=3 or4 (length five or six, weights −1 or0).

Since r=7,D=0, the pure-C deficit δ=7−P is an odd integer >=1 (P is twice the number of pure-C quadrangles). The required total long weight is 2+δ>=3. Therefore the exceptional face has weight at least three. The case O=0,M=3 has S<=6 by the S-run bound and weight S−6<=0. The case O=3,M=0 would have to be an all-C hexagon by the general three-old exterior theorem. Its weight is three but its three degree-three olds are all forbidden pure-C corners after saturation (the no-pure-C-on-hexagon-old lemma), giving δ>=3 and required weight >=5, contradiction.

For O=1,M=2 the exceptional weight is S−3, so S>=6. It is impossible even at S>=5. The hidden path between the old's two boundary contacts has two M edges and three S runs (before, between, and after them), each of length at most two. With >=5 S sides each run is nonempty. Because the old's first endpoint is negative, the other end of the initial run is positive: for a one-edge run this is forced by disjointness from that S word, and for a two-edge run their outer negative incompatibility forces it. Likewise the other end of the final run is positive by the other old endpoint. The two matching transitions thus force both endpoints of the middle S run negative in this old's trace. If its length is one the old intersects that S word; if two its outer negative signs are incompatible. Both impossible.

Consequently the exceptional long face has O=2,M=1, weight S. Total excess is six, and its own excess is S+1, so 3<=S<=5. Section 4 excludes S=5 rigorously. For S=3 the remaining two excess units must support one hidden-only six-face of weight zero, as two hidden-only pentagons would contribute −2 and reduce the total weight below three. For S=4 its own excess is five, so exactly one hidden-only pentagon remains, weight −1. In both cases total long weight is exactly three, δ=1, hence P=6 and three pure-C quadrangles. The total S side count on long faces is 7 and total matching side count 3. The drawing has F=18 faces and two long faces, hence sixteen quadrangles. Of those three are pure-C, the other thirteen have either one S/M side each or two each; since precisely 20−7=13 S sides remain for the quadrangles, all thirteen are type one. This proves the announced two profiles.

## 4. Local O=2,M=1,S=5 exclusion

Such a face has two old corners and hidden sequences in their two gaps. Up to gap exchange and reversal, one gap has the sole M side with i S sides before it and j after; the other has k S sides. The no-three-S run rule gives i,j,k<=2, and i+j+k=5 forces the three permutations of (1,2,2). We check these three exact boundary-occurrence patterns by a finite exterior-relation relaxation. Repeated hidden vertices are allowed as in the regular-neighborhood boundary occurrence proof b5-general-five-halves Section 1. The two old occurrences are distinct: their M-free gap has one or two S edges, and if both ends were the same old, the old would contain the single S word or by majority intersect the two adjacent S words (as in the earlier three-old occurrence argument).

The companion source uses the stronger occurrence relation variables F(i,j) for plain negative-pair incompatibility, E(i,j) for exterior negative incompatibility, K(s,O) for a conflict from the negative requirement at hidden occurrence s to any direct requirement of old O, and T(s,O) for such a conflict achievable exterior to this face. The exact constraints are necessary:

* E implies F. Every F has some exterior E neighbor at each endpoint: its actual conflict route is either exterior (the pair itself is E) or can be truncated at its first interior comparison from either end. Neighbor pairs across S edges or old corners are feasible. The sole matching pair is incompatible and exterior (its matching wire is on the boundary).
* The two matching endpoints are opposite signs of one coordinate. No individually feasible sign is incompatible with both. Concatenating F(i,a) and F(b,j) across opposite matched poles a,b gives F(i,j); if both routes are exterior the analogous E relation holds. These are the exact signed implication and reverse-complement rules.
* Exterior E crossing closure for alternating boundary pairs is as in the previous three-old proof, including possibly repeated positions; we need impose no extra equalities to model actual coincidences.
* Two consecutive S sides force their outer requirements incompatible, but without an exterior conflict route (at least one end of a double run is adjacent to an old, since only one M side exists; use the middle-pole mandatory route argument from the earlier theorem). For a double run in the M-free gap either adjacent old suffices.
* Every S word is disjoint from every remaining old word, hence at least one of its two endpoint negative requirements conflicts with some direct requirement of that old: K(s,O) or K(t,O). We intentionally do not impose disjointness on nonadjacent S occurrences, which might be the same actual old in a nonsimple boundary.
* K is false if its source is one of O's own contact occurrences. T implies K. F(s,p) for either boundary contact p of O implies K, and the corresponding E implies T. If K holds and there is no exterior E from s to a position outside O's two boundary contacts, T must hold by first-interior truncation. For T(s,O) alternating with exterior E(a,b), an intersection gives either E(s,a) with b incompatible with a direct requirement of O, or E(s,b) with a so incompatible. An actual boundary contact of O cannot be that incompatible endpoint. Thus the necessary conditional OR of E pairs is the same as in the prior theorem.
* If two exterior routes T(s,O) and T(t,P) alternate, their hidden prefixes must meet by the occurrence Jordan argument (or their appended actual old endpoints meet). Equal-sign intersection yields both crossed exterior routes T(s,P),T(t,O); opposite-sign intersection yields exterior E(s,t). Thus at least one of the two possibilities must hold. The old-label distinctness here excludes shared old endpoints, but the implication is conservative in that case as well.
* For a one-S gap's two opposite old conflict routes the stronger disjointness/alternating condition still applies: they cannot both be exterior.

All these constraints are explicit finite occurrence-indexed Boolean clauses; true physical paths satisfy them regardless of any unmodeled additional coordinate identifications. The companion exact branch recursion propagates unit clauses and branches on both values of an unresolved variable; all three candidate run profiles are unsatisfiable. There are no limits reached. This local result excludes S=5 for the exceptional face, completing Section 3.

This reduction uses only bounded face occurrence logic and actual semantic contact deletion, not a physical realizability assertion of the two remaining face-count profiles.
