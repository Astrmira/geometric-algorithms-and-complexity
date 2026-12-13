# C7: cross-axis fiber obstructions and an exact skew-product endpoint escape

For the actual R(3,4,3) table, the previous [endpoint-grid obstruction](../c7-r343-endpoint-product-obstruction/README.md) excludes independent orthogonal grid frames by 324 mandatory nearest pairs versus at most 233 arrangement regions. It also gives a local obstruction for parallel fibers changing the **same** digit. The following genuinely different local graph forbids parallel fibers for **different** digits, with no orthogonality requirement. Conversely an exact pair of strongly skew affine product grids realizes all 729 possible endpoint-only balls, so unrestricted nonorthogonal obstructions cannot use endpoint pairs alone.

## Six cross-axis K₂,₂ motifs, including an actual five-site one

Use the actual table and query notation A=(0,A₁,A₂,A₃,A₄), B=(B₀,B₁,B₂,B₃,0), with a hit at layer k iff A_k=B_k. Internal vertex labels use A before the cut and B after it. Select different digit indices i,j in {1,2,3}, let o be the remaining digit, and set A₄=B₀=0. Set both sides' digit o to zero. Hold A_i=0 and B_j=0, and vary B_i and A_j independently in {1,2}; all unspecified coordinates are zero. The query hits **precisely** layers 0,o,4, so its triple is actual and minimal. The two left endpoint sites differ only in digit i, and the two right endpoint sites only in digit j. All four pairings are required, forming K₂,₂ on these four endpoint sites. The middle site is allowed to vary as prescribed by the real table. For i=1,j=3 it is the *same* layer-2 vertex in all four triples, so just five actual sites participate. The exact checker pins all six ordered-axis motifs and their actual global vertex IDs.

Suppose these two endpoint segments are parallel in an arbitrary 3D placement. In each required ball the chosen endpoint must be strictly nearer than the other endpoint of its segment. Both comparisons depend on the same scalar projection of the center, with one breakpoint per pair, even when the lines have different offsets and orientations. The two breakpoints yield at most three different joint nearest choices, and a center on a breakpoint cannot strictly select one of the tied sites. The four distinct choices are therefore impossible. Middle geometry and other traces do not matter for this proof. In particular, in any **affine**, possibly nonorthogonal, product embedding of the two full endpoint layers, no coordinate direction of one layer may be parallel to any coordinate direction of the other: cross-axis pairs by this argument, same-axis pairs by the previous exact six-edge motif. This is necessary, not sufficient.

### Quantitative angle-vs-power-slack law

Let the segment lengths be d,e, and suppose their four witness balls all separate the chosen endpoint from the alternative endpoint in each pair by at least µ>0 in **squared distance** (not radius margin). Suppose the four centers have diameter D. Orient the unit vectors u,v along the endpoint segments so that u·v≥0, possible because all four choices are mandated regardless of label order. Choose a center c+ selecting the positive-u and negative-v ends, and one c− with the opposite choices. Comparing squared distances to a segment's two endpoints is an affine comparison with normal twice the segment vector. Thus

    (c+−c−)·u ≥ µ/d,    (c+−c−)·v ≤ −µ/e.

Subtract and use Cauchy–Schwarz:

    2D sin(acute axial angle / 2) ≥ µ(1/d+1/e).

If both radii are ≤R, then D in this derivation can be replaced by 2R+min(d,e), by bounding the distance between the two actual crossing centers via either pair of their selected endpoints. This is a quantitative obstruction to almost-aligned endpoint fibers with finite certified power slack; without a lower slack or upper center separation it does not give a universal minimum angle. At exact parallelism it gives the combinatorial impossibility independently of quantitative tolerances.

## Why arbitrary skew endpoint grids are not ruled out by pair requirements alone

For any two truly skew lines in R³ and any designated point p on one and q on the other, choose the center c to have orthogonal projections p and q onto the respective lines, and to have equal distance to p and q. These are three affine equations with normals along the two line directions and q−p; they are independent because the lines are skew. Every other site on either line is then strictly farther from c. A slightly enlarged bounded radius realizes the designated pair only, within the union of these two line samples.

For an exact **nondegenerate affine product** realization, let each digit label u have distinct code x=u₁+3u₂+9u₃, and let ε=1/100000. Use

    L(u)=(x, εu₂, εu₃),     R(v)=(εv₂, y, 1+εv₃),

where y is the corresponding code of v. Both affine product bases are invertible (determinants +ε² and −ε²). For each pair of labels take the same sphere as for the unperturbed skew lines, center c=(x,y,z) where z=(1+x²−y²)/2 and squared radius y²+z²+1/2. At ε=0 the two selected squared distances are equal and every other endpoint adds at least 1 by integer-code separation; thus each sign has slack at least 1/2. The perturbations have norm <3ε and each original point is within 418 of any of these centers (|z|≤338.5, x,y≤26). The squared-distance changes by <2·418·3ε+9ε²<1/2. Consequently **all 729** possible endpoint pairs, not merely the 324 demanded ones, are strict bounded-ball traces of the 54 endpoint sites in this exact nonorthogonal product model. The checker redoes all 39,366 actual Fraction sign comparisons and reports the exact smallest slack.

This construction does **not** place the 81 middle vertices. The pair traces are tested only on the endpoint union; their simultaneous extension to exact labelled triples is unproved. Thus any unrestricted impossibility argument needs more than an endpoint-only obstruction, and one cannot generalize the old arrangement bound 233 from orthogonal to arbitrary affine product endpoint grids.

Replay: python -B check.py | diff - CHECK.json. The coordinate calculation and motif incidence require no external dependencies, solver, floating tolerances or assumed oriented-matroid drawing.
