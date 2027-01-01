# Dimension threshold and dual corollaries of the ordinary-ball R³ construction

Use the newly proved theorem: for every c>=1,k>=2 there is a finite point stock in R³ and a finite family of ordinary balls whose exact traces include a k-uniform hypergraph that is not properly c-colorable. These are strictly verified variable-radius traces; the theorem does not use unit radii in R³.

## 1. Unit balls in R⁴, primal and dual
Apply a common similarity to the entire finite R³ realization so every radius r_B lies strictly between 0 and 1. Embed each point p as (p,0) in R⁴. Replace each ball center c_B by the center
    C_B=(c_B,sqrt(1-r_B²))
of a UNIT ball in R⁴. On the embedded hyperplane,
    ||(p,0)-C_B||²-1 = ||p-c_B||²-r_B².
Every strict trace is therefore exactly preserved, including cardinality k. Consequently for any c and k the primal point hypergraph of unit balls in R⁴ is not bounded by c at threshold k: its heavy chromatic number is infinite. The same statement holds for all d>=4 by adding zero coordinates.

The dual heavy-coloring conclusion for unit balls in R⁴ follows without any further geometric construction: place a unit ball centered at each embedded stock point p'. Each original query center C_B is now a point of the query arrangement, and the set of those new unit balls covering C_B is exactly the set of original stock labels covered by the unit ball centered at C_B, by symmetry of Euclidean distance. Thus these exact k-uniform dual edges realize the same non-c-colorable hypergraph. This concludes both primal and dual unbounded heavy chromatic number for unit balls in R⁴ and higher ambient dimensions. It does not imply the distinct R³ unit-ball question.

## 2. Halfspaces in R⁴, primal and dual
Lift each p∈R³ to p^*=(p,||p||²)∈R⁴. The strict power of an ordinary ball with center c and radius r is the affine functional
    p_4^* -2c·p^*_{1:3} + ||c||²-r².
Hence every true ball trace is the exact intersection of the lifted stock and a halfspace. For every c and k the resulting halfspace trace hypergraph has the same non-c-colorable k-uniform subhypergraph. Thus the primal heavy chromatic number for halfspaces in R⁴, and hence higher dimensions, is infinite. The configurations lie on the usual strictly convex paraboloid, not merely arbitrary R⁴ point stocks.

There is also a direct dual version: for each original stock point p, take the halfspace in four-dimensional query parameter space (z,b)
    H_p={(z,b): b<2p·z-||p||²}.
At each query point (c_B,||c_B||²-r_B²), membership in H_p is precisely the old ordinary ball inclusion. Thus these affine halfspaces and the finite query point set yield exactly the same non-c-colorable uniform hypergraph as a dual hypergraph. This proves unbounded dual heavy chromatic number for halfspaces in R⁴ with this restricted common orientation as well. Open/closed convention is immaterial on these strict finite incidences.

## 3. Sharp dimension thresholds for the primal problems
Ordinary balls in dimensions one and two have finite heavy chromatic number (intervals in one dimension, planar disks in two; in the plane, proper four-colorability of the planar exact-pair Delaunay graph suffices). Ordinary balls in R³ already have infinite heavy chromatic number by the main theorem. Thus ambient dimension three is the sharp primal finite-to-infinite threshold for ordinary balls.

Halfspaces in dimensions at most three have a finite primal heavy chromatic upper bound. In R³, give all nonvertex points of the convex hull one additional color, and four-color the vertex graph of the convex hull. A strict affine halfspace containing a nonvertex point contains at least one hull vertex (the point is a convex combination of hull vertices), so such a range has two colors whenever any nonvertex point is selected. A halfspace range containing only hull vertices and at least two labels contains an exact top-two vertex pair, which is an edge of the convex hull by the standard improving-edge property of linear functionals. Hence the latter range also has two colors. Degenerate hulls of dimension at most two have planar/polygon graphs, so the same upper bound five holds, and lower ambient dimensions follow by embedding. This finite bound is already noted by Damásdi in the cited survey and is not claimed new. The threshold for primal halfspaces is therefore exactly four.

For unit balls we have finiteness in dimensions one and two, infinity in dimensions at least four, and make no claim about dimension three. In particular a limiting sequence of variable radii tending to one does not justify setting all radii exactly one.

## Sources and precise novelty
The source question answered by the main theorem is Damásdi et al., *Coloring Geometric Hypergraphs: A Survey*, arXiv:2512.09509v1, §6 Problem 6.5 (=§9 Problem 9.7), https://arxiv.org/html/2512.09509v1 . Lines immediately preceding Problem 6.5 explicitly state that no further heavy chromatic bounds were known there for R³/R⁴ halfspaces and (unit) balls, and discuss a R⁵ halfspace construction by taking arbitrary conic-section traces. The R⁴ primal infinity conclusions above follow directly from the new R³ ordinary-ball theorem and advance that dimensional boundary. The geometric lifting/equal-radius embeddings themselves are elementary standard operations; no external priority assertion is made. Unit balls R³ remain open in this packet.
