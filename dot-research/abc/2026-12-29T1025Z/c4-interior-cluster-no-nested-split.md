# No nested nonparallel splitting within an interior collision cluster

This strengthens `c4-interior-cluster-triangle.md` without changing that historical note. Keep its hypotheses: bounded uniformly positive definite ellipse metrics, a collapsing cluster, exterior limiting centers that strictly surround its center c, and the first cluster scale epsilon_t. At each leading location u, let N(u) be the outward supporting normal cone of the convex hull of the leading locations.

For any two different physical labels i,j whose leading locations both equal u, take a subsequence on which their unit separation direction

    v_t = (p_j(t)−p_i(t))/||p_j(t)−p_i(t)||

converges to a unit vector v. This smaller separation scale may be arbitrarily small compared to epsilon_t. For every fixed external direction d, choose empty ellipses through each of the labels i and j and that external site. The strict visibility proof in the earlier note gives subsequential limiting unit support outward normals

    nu_i,nu_j in N(u),  nu_i dot d>0, nu_j dot d>0.

Uniform lower and upper bounds on the gradients were established there using the enclosing external centers. Apply each ellipse's emptiness inequality just to the other one of these two labels. Divide by their smaller actual separation (not by epsilon_t). This gives

    nu_i dot v <= 0,   nu_j dot v >= 0.

The cone N(u) is convex. A convex combination therefore gives a nonzero vector nu in

    N(u) intersect v^perp

with nu dot d>0. Nonzeroness follows from the strict positive dot product. This works for *each* external direction d, although their chosen ellipses and normals may all differ.

Because the external centers surround c, it is impossible for the same nonzero ray to have positive dot product with every d. Consequently the cone N(u) intersect v^perp cannot be zero or a single ray. A convex cone inside a one-dimensional line is either zero, one ray, or the entire line. It must therefore contain the entire line v^perp.

Two consequences:

1. If the first-scale hull is full-dimensional, every leading location is already a true vertex by the previous theorem. Its normal cone is pointed, with aperture strictly less than pi, and contains no complete line. The new condition is impossible. **No leading vertex can have repeated physical labels.** The earlier triangular classification now gives exactly three actual labels, one at each leading triangle vertex. There are no nested duplicates at any relative scale.
2. If the first-scale hull is a segment with direction e, all its outward normal cones have lineality exactly e^perp (the cones at endpoints are opposite halfplanes; at an interior position the cone is the line itself). Thus v^perp must equal e^perp, i.e. v is parallel to e. Every subscale pair with repeated leading location necessarily has its separation direction asymptotically parallel to the first-scale line. Pairs with distinct leading positions already have this same direction. It follows that along a subsequence fixing the first-scale line, **all pair directions within any such collinear cluster converge to one line modulo sign, including all unresolved nested subscales**. This does not imply that its finite point positions are exactly collinear.

In the segment case there is also no external direction parallel to e: if d is aligned with e, the leading endpoint opposite d has its entire outward normal cone in the closed halfplane nu dot d<=0, in direct conflict with strict visibility. The same argument applies to −e using the other endpoint. Thus every outside direction lies strictly on one side of the common limiting line.

In the full-dimensional case, `c4-seven-interior-triangle-odd-cycle.md` already excludes a triangular interior cluster with at least four outside labels in a two-owner full-pair cover. Combined with the new no-repeat theorem, this excludes every full-dimensional first-scale interior collision cluster in the seven-site problem. The companion collinear screen treats clusters of three or more actual sites even when their first-scale hull is a segment. Boundary-center collisions are unaffected.
