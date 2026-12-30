# Exact attained palette cardinality n−4 (unrestricted angular bank) and n−3 (common hemisphere)

The previous radial pair-palette bounds can be closed on explicit infinite families. For every n>=6 there is a generic rational angular stock of n nonanchor labels and an added anchor, with sufficiently lacunary radial coordinates, whose minimum number of arbitrary SPD metric shapes covering every strict nonanchor pair trace on the whole stock is exactly n-4. In the common-open-hemisphere class, for every n>=4 there is such a stock whose minimum is exactly n-3. The lower bounds are the previously proved exact ordered-hemisphere maximum-four (or common-half maximum-three). The improvement is to avoid the one additional ordinary circle metric in the upper construction.

## Two early axes are enough to provide the reserved suffix-four pair witnesses

Fix the successful four-label ordered angular bank

    (-1,-1),(1,2),(1,3),(-1,-4)

as the last four labels. For every one of its six pairs choose one strict origin-hemisphere witness on that pair's minimal suffix interval. This is a finite set of actual nonzero normals g. They need not agree on other labels outside the interval.

There are k=n-4>=2 earlier directions. Choose the first early direction u rational, not parallel to the suffix directions and not perpendicular to any of the six witness normals. Choose the second early direction v very close to -u but not parallel to u or any suffix direction, so that for each of those finitely many g, g dot u and g dot v have strictly opposite signs. This is possible by strictness and small rational perturbation. Choose any remaining early directions generic relative to these. All projective directions are distinct.

Use just the k early metrics Q_i, each with tiny common eigenvalue epsilon=s^(4n+4) along its own early direction and eigenvalue one perpendicular to it. As previously proved, Q_i realizes every pair {i,j} with j>i using B=s^(2j-1)g_{ij}, D=s^(4j), with g_{ij} negative on both endpoints. Thus every pair containing an early label is already covered.

For a pair of suffix endpoints a<b, take its chosen strict interval-hemisphere normal g. At least one of the first two early directions has positive dot product with g; let i be that early index. Use its existing Q_i with

    B=s^(2a-1)g,    D=s^(2a+2b).

At each label h of the suffix interval, the normalized power is g dot d_h plus O(s), preserving its exact strict hemisphere sign. This holds uniformly for Q_i because its largest eigenvalue is one. Every later h>b is excluded by the dominating constant term. Every earlier h<a other than i has a quadratic coefficient bounded below by a positive number independent of epsilon (different projective line), so is excluded by the dominating quadratic term. At the unique early exception i the linear dot product is itself strictly positive, hence it is also excluded regardless of its tiny quadratic coefficient. The anchor is missed (D>0), and the radius is positive for small s exactly as in the previous reverse-transfer construction. Thus every suffix pair is realized by one of the already present Q_1,Q_2, not by an additional circle metric.

All finite strict signs hold simultaneously for sufficiently small s. This gives m<=n-4; the existing ordered-angular lower bound gives equality.

## Common-open-hemisphere construction with only one early auxiliary axis

Reserve the last three angular directions (1,1),(1,3),(1,2) in that order, all with positive first coordinate. Each of the three pair interval traces has a strict lower-ray witness g=(-T,1): take T=4 for the adjacent pairs and T=5/2 for the first-last pair, which excludes the middle value 3. Choose the first early direction (1,M) for rational M>4, different from every other projective line, so its dot product with every chosen witness is strictly positive. Choose any remaining early directions with positive first coordinate and distinct slopes. There are k=n-3>=1 early directions.

Exactly the same metric argument gives all early-involving pairs by their own Q_i and all reserved suffix pairs using the single already present Q_1, which misses its own early exception by positive linear sign. Thus k=n-3 shapes suffice and the common-hemisphere lower bound matches. For n=3 a single ordinary circle already gives all pair traces for the reserved nonmonotone bank. For unrestricted n=4 a single circle gives the four-label bank; n=5 needs at least two metric shapes by planarity of a single disk Delaunay graph and the earlier n-3 construction attains two. The main exact infinite-family claim is n>=6.

These are exact minimum palette cardinalities for the **nonanchor pair** family on explicitly chosen stocks; the anchor is a required miss for every target. Covering all pairs involving the anchor can require extra shapes and is not claimed to attain the same bound. The unrestricted all-ellipse strong-net size on these same stocks remains linear O(n/r), so the separation is exact in cardinality.

## Actual rational replay

The independent replay chooses finite strict rational suffix-hemisphere normals, constructs the early near-opposite (or high-positive-slope) exceptions with exact signs, and chooses s small using the explicit determinant bound ensuring the forward radial transfer. It checks every literal quadratic power at every actual label, positive radii, anchor misses, distinct projective directions, and counts exactly the k given SPD metric shapes. No additional circle metric is used in these exact matching examples.
