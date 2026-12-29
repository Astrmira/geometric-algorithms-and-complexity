# Compact connected shape continua: free scale compatibility iff finite one-dimensional length

A consequence of `c4-ellipse-rectifiable-cover.md`, with a self-contained quantitative proof. Let X be a nonempty compact connected determinant-one shape set and use the metric d=log lambda_max of relative shape matrices. Write H¹_d(X) for its one-dimensional Hausdorff measure in this metric (the normalization that gives a real interval its usual length). Allow a possibly discontinuous single scale assignment per distinct shape, requiring **all translates** to form a pseudodisk family.

**Theorem.** A bounded compatible log-area spread for X exists if and only if H¹_d(X)<infinity. Quantitatively,

    3 H¹_d(X) ≤ optimal log-area spread ≤ 24 H¹_d(X).

The constant 24 is not claimed sharp. This refines the earlier free rectifiable-path characterization for connected continua, while the continuous-scale criterion remains only rectifiable simple arcs (or a singleton).

The lower inequality follows from the previously proved equality of optimal spread with three times the minimal ambient rectifiable covering-path length. A one-dimensional Hausdorff measure cannot exceed the length of a path covering the set, by length parametrization as a 1-Lipschitz map from a real interval.

For the upper inequality put H=H¹_d(X)<infinity, with the singleton case trivial. Choose a maximal epsilon-separated finite subset F of X (pairwise distances ≥epsilon; make maximal by adding any eligible point, which terminates by compactness). It is an epsilon-net. If it has at least two points, the open epsilon/2-balls around F are disjoint, and each intersects X in measure at least epsilon/2: the distance-to-its-center function on connected X is continuous, takes zero at the center and at least epsilon at another selected point. Therefore its restriction to X inside the open ball has image containing [0,epsilon/2), and is 1-Lipschitz. One-dimensional measure cannot increase under this map. By disjointness of the Borel ball intersections, |F| epsilon/2≤H.

For any eta>0 the open balls of radius (1+eta)epsilon centered at F cover X. Their intersection graph **on X** is connected: if not, the unions from different graph components would partition X into disjoint nonempty relatively open sets. Thus there is a spanning tree on F whose edge lengths are each at most 2(1+eta)epsilon. Connect its vertices by the explicit shape geodesics, then traverse the tree in both directions along each edge. This constructs a continuous ambient path visiting all F points, of length at most

    4(1+eta)epsilon(|F|−1) ≤ 8(1+eta) H.

If F is a singleton use the constant path. Now let epsilon→0 and eta→0. Reparameterize all these paths by arclength and extend them constantly on a common time interval of length, say, 9H. Their images lie in a common compact ball of the proper shape metric, and their Lipschitz constants are at most one. A uniformly convergent subsequence has an image containing all X (pass to convergent visit times of net points approaching each prescribed shape). Its length is at most 8H by lower semicontinuity of length under uniform convergence, or by direct limits of distances on each finite time partition. The earlier exact span-vs-path theorem then gives a minimum spread at most 24H.

This is a complete existence classification for a bounded **free** scale schedule on compact connected shape sets: all finite-length compact continua, including finite networks and loops, admit it, whereas connected continua of infinite one-dimensional measure do not. It is no longer necessary to first exhibit an explicit parameterization. In particular the obstruction applies not only to full two-dimensional parameter patches but also to connected zero-area fractal shape continua with infinite one-dimensional length. The result says nothing about arbitrary linear-net constructions that need not make every pair of translated shapes pseudodisks.
