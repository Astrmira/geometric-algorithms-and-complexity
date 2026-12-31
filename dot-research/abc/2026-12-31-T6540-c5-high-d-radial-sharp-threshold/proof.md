# Sharp dimension-dependent common-origin ray threshold 2r+3 for every r>=5

This is a follow-up to the exact small-ray and radial-pivot packet. A safe five is a five-subset containing no strict ordinary ball trace of size three of the full stock. Rays share one origin O; the apex may be a physical label, counted once. Empty rays are not counted.

**Theorem.** Let r>=5. In every Euclidean ambient dimension, a stock of at least 2r+3 sites supported on at most r common-origin rays has a safe five, whether or not O is a data label. This bound is sharp in every ambient dimension d>=r-1, for both apex conventions. In these dimensions there are explicit 2r+2-point true Euclidean stocks with no safe five, using r rays. Their exact physical size-three trace count, writing k=r-1, is

    2 binom(k,3) + 4 k^2 + 4 k + 2.

A constant-size scalar R palette suffices for all of these actual triples, independent of r. This establishes a dimension-dependent sharp family result, not an unrestricted three-dimensional H(16,3) result. In particular the sharp lower stock for r=7 occupies a six-dimensional subspace, not R^3.

## 1. Upper bound with and without an apex

The preceding radial-pivot packet proves the no-apex bound N>=max(12,2r+3) in arbitrary dimension, and finite upper thresholds for r<=6 including an apex. For r>=5, the no-apex condition is exactly N>=2r+3. Here we improve the general apex-present bound by one. We use the independently certified no-apex subprofiles (2,2,5),(2,4,4),(2,2,3,4),(2,2,3,3,3),(3,3,3,3), and the apex upper thresholds of 11 for four rays, 13 for five rays. Every physical subset of a stock that has a safe five retains this five in the full stock. Hence we may truncate rays, discard rays, and either retain or omit the apex according to the chosen subprofile.

Suppose N>=max(13,2r+3) includes the apex. Write M=N-1>=12 for the number of positive-radius labels and X=M-2r>=2. If a ray contains at least seven labels, alternating selections on that ray and another nonempty ray suffice for five labels; if there is just one ray the one-ray bound or alternating labels suffice. If the longest has five or six labels and another has at least three, the two-ray alternating shortcut suffices. Otherwise all others have only one or two labels. The excess X>=2 implies at most two singleton rays, and M>=12 guarantees at least two other two-label rays (even if the longest has six labels). Truncate to (2,2,5) without apex.

It remains that all rays have at most four labels. Let a,b,c,d be the numbers of four-, three-, two-, and one-label rays. Then 2a+b-d>=2.

* If a>=2 there is another ray with at least two labels, else a=2,b=c=0,d<=2 and M<=10. Choose (2,4,4) without apex.
* If a=1 then b>=d. If b>=3, choose four three-label subrays. If b=0 then d=0 and c>=4, so keep the apex with lengths (2,2,2,4) on four rays, a total of 11. If b=1 then d<=1 and M=7+2c+d>=12, so c>=2 and (2,2,3,4) works without apex. If b=2 then d<=2 and M=10+2c+d>=12. When c>=1 truncate the surplus three-label ray to length two and use (2,2,3,4) without apex. If c=0 then d=2, so retain one singleton, both three-label rays, the four-label ray, and the apex: at least 11 sites on four rays. All cases are covered.
* If a=0 then b>=d+2. If b>=4, take four three-label rays. If b=2 then d=0 and c>=3; keep apex with (2,2,2,3,3) on five rays, total 13. If b=3 then d<=1 and M=9+2c+d>=12 implies c>=1. When c>=2 choose the no-apex (2,2,3,3,3) subprofile. If c=1 then retain the three three-label rays, the two-label ray, and the apex, totaling 12 on four rays. This also exceeds the verified four-ray apex threshold.

This proves the apex-present general bound N>=max(13,2r+3). For r>=5 it is exactly 2r+3. If the stock uses fewer than r rays, apply the sharper bound at the actual occupied ray count (the small-ray table covers at most four).

## 2. Explicit positive-simplex ray realization

Work in the (r-1)-dimensional linear hyperplane H={x in R^r: sum x_i=0}. Use the integer direction vectors

    v_i = r e_i - (1,...,1),   i=1,...,r.

They span H, have the unique relation sum_i v_i=0, and common squared norm K=r(r-1). All points t v_i lie in H, and an isometric embedding of H in R^d exists whenever d>=r-1. No claim of integer coordinates in intrinsic dimension r-1 is needed. In these explicit coordinates the projected center is rational.

Normalize the ordinary ball score along a ray by K. With s_i=2 c·v_i/K and R=(||c||^2-r_ball^2)/K, it is

    f_i(t)=s_i t-t^2-R.

For each ray choose a slope s_i strictly between all selected lower constraints and unselected upper constraints g_R(t)=t+R/t. The exact scalar condition for a nonempty interval of selected labels from a_i to a_j is a_(i-1)a_j<R<a_i a_(j+1), with missing endpoints infinite (proved in the preceding packet by all selected-vs-excluded pair comparisons). Empty rays impose no scalar restriction. If an apex is present, it is selected iff R<0. For a nonempty trace not selecting the apex choose a positive R in the open scalar intersection; all g_R(t)>0. If the apex is selected, all selected ray portions must be prefixes, so R can be chosen negative but sufficiently close to zero that all g_R(t)>0. For a triple there is an empty ray since r>=5.

First choose all slopes positive within their allowed open intervals; for an empty ray the upper bound is positive and no lower bound exists. Lower the slope on one empty ray by their total sum. This preserves that ray's upper bound and gives sum s_i=0. Thus s is in the exact image of c's dot products. An explicit rational center is

    c = (r-1)/(2r) sum_i s_i v_i.

Indeed v_i·v_j=-r for i!=j, v_i·v_i=K, and sum s_i=0 gives 2c·v_i/K=s_i. The actual squared radius is ||c||^2-KR, strictly positive from any positive selected score. This realizes the entire scalar-interval catalogue of triples by genuine balls in H. The same argument works for all traces occupying fewer than r rays, but we only need triples.

## 3. Two explicit sharp lower stocks

Put k=r-1. Without apex, use k rays with exactly two radial coefficients (2,3), and the final long ray has coefficients (1,2,3,4). With apex, use k rays with coefficients (1,2), the long ray has (1,2,3), and include O. Each stock has N=2r+2 distinct points.

For a two-label ray call the first label near and the other far. Any singleton near trace on that ray requires R<W, and any singleton far trace requires R>W, where W is the common product of its two coefficients. The full pair has no scalar restriction. Thus any triple composed of three singleton labels of the same near/far orientation on distinct two-label rays, or a full pair and a singleton from another ray, is an exact physical triple. In the apex model require R>0 for these triples (possible within the stated intervals). A triple containing O has R<0 and the other labels must form prefixes on their rays.

### Absent apex, W=6

Along the four-label ray, singleton 1 or 2 has a scalar interval below W, and singleton 3 or 4 has one above W. The adjacent long pairs (1,2),(2,3),(3,4) have scalar intervals respectively (-infinity,3),(3,8),(8,infinity); hence the first interacts with a near pair singleton, the last with a far singleton, and the middle with either. Any consecutive long triple is possible.

Take any five-subset S. If it contains a full two-label-ray pair, that pair and any other S label are a true triple. Otherwise S contains at most one label per short ray. If at least three of those are all near or all far, choose them. In the remaining cases let l be the number of S labels on the long ray.

* l=0 is impossible since five short labels have three of one orientation.
* l=1: the four short labels split two-and-two; combine the long singleton with the corresponding pair of same-orientation short labels.
* l=2: the three short labels split two-and-one. If either long singleton is on the majority side, combine with the two corresponding short singleton labels. Otherwise both long labels belong to the minority side, so they are the adjacent pair (1,2) or (3,4); combine with the minority short singleton.
* l=3: two short labels remain. If they have the same orientation, among three distinct long labels at least one has that side, giving a triple. If they are opposite, any three of the four long labels include an adjacent long pair; combine that pair with the short singleton on an admissible side.
* l=4: take a consecutive long triple.

Every five contains a true ball triple.

### Present apex, W=2

In the three-label long ray, singleton 1 has a scalar interval 0<R<W; singleton 2 or 3 has one R>W. Adjacent long pairs (1,2),(2,3) have intervals respectively (-infinity,3),(3,infinity); the first interacts with either short orientation using R>0, and the second with far short singletons. The complete long triple is possible at positive R.

If S does not contain the apex, the absent-apex case analysis with l<=3 is unchanged except the side capacities are one near and two far. If l=2 and both long labels are on the minority side, they must be the two far labels 2,3 (the only side with two). If l=3, one long singleton belongs to either specified short orientation; for opposite orientations the adjacent pair (1,2) or (2,3) works. A full short pair and any other label still gives a trace at positive R.

Now suppose S contains the apex and four other labels. If a full short pair occurs, it and O are a true prefix triple. Otherwise each short ray appears at most once. Two near short labels with O give a true triple; the first long label and one near short label with O give a true triple; the first two long labels with O also do. In the other cases:

* l=0: at most one near among four short labels, so choose three far.
* l=1: three short labels, at most one near. If all are far choose them. Otherwise there are two far and one near; long 1 would make an apex prefix triple, while long 2 or 3 combines with the two far labels.
* l=2: two short labels. If both near use the apex. If both far, at least one of the long labels is 2 or 3 and combines with them. If one near and one far, either long 1 is present and forms an apex prefix triple with the near, or both long 2 and 3 are selected and their adjacent pair combines with the far singleton.
* l=3: the first two long labels and the apex are selected, giving a true prefix triple.

This proves no safe five for all r>=5 in intrinsic dimension r-1, and hence sharpness of 2r+3 under the upper bound.

## 4. Entire physical triple catalogue size and fixed finite palette

In the absent-apex bank, count triples by their number of long labels. Zero long labels contribute 2 binom(k,3)+2k(k-1): three same-side singleton rays, or one full short pair and another singleton. One long label contributes 4k+4 binom(k,2): one full pair or two singleton short rays of matching side. Two long labels contribute 4k from adjacent pairs with one, two, and one matching side respectively. Three long labels contribute two consecutive triples. The sum is 2 binom(k,3)+4k^2+4k+2.

In the present-apex bank, excluding O gives zero long labels as above, one long label 3k+3 binom(k,2), two long labels 3k, and three long labels one. Including O gives k+binom(k,2) if both other labels are short, k if one is the first long label, and one if both are the first two long labels. The sum is identical. These are exact counts from the full necessary-and-sufficient scalar intervals, not just lower-cover counts.

The proof-checker uses independent fixed finite R candidate sets (normalized units): absent apex {1,4,7,9,13}, present apex {-1/2,1,3,4,7,9,13,5/2}. Every accepted triple in the exact catalogue is realized by some member of the respective constant-size bank. In fact the displayed pair and singleton intervals make the bank's coverage immediate. The checker directly assigns the center slopes, constructs the rational center and radius, and verifies each actual squared distance, independently of its separate exact scalar interval logic. It scans every five-subset and checks that it contains at least one such literal physical triple. Thus it provides a direct independent witness to lower sharpness, requiring no numerical optimization or abstract solver.

The twelve controls r=5,6,7,8,10,12 for both apex conventions have actual triple counts respectively 90,142,210,296,530,860; each entire trace catalogue is attained by the fixed finite scalar palette. In particular r=7 gives 16 actual sites and 210 exact triples with zero safe fives **in intrinsic dimension six only**. Contrast the main three-dimensional seven-hole stock and the explicit three-dimensional seven-ray relaxed controls in the preceding packet: the shared scalar catalogue is generally not physically realizable in R^3 once more than four rays are occupied. The higher-dimensional exact lower theorem cannot be projected down while preserving all those strict signs without a separate proof.

## Reproduction

Run python verify.py in this packet's directory. It uses exact standard-library fractions; for every literal accepted triple it constructs a real rational Euclidean ball centered in H and checks all selected/excluded distances. Full output replay.json is deterministically generated with its bytes and SHA pinned in the manifest. The upper bound uses the earlier packet's exact finite subprofile checker and small table, whose proof and verifier are independent of the new lower construction.
