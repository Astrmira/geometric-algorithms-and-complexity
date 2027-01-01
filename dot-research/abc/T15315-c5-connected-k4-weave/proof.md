# A dense connected critical-pair weave attaining spatial independence 1/4, not a disjoint clique bank

## Theorem
For any positive odd integers m,n, there exists one connected compact C∞ closed embedded curve X⊂R³ of reach one carrying 4mn distinct labels whose exact two-label trace graph for closed balls of radius at most one is the following connected graph:

- one lower m×n cell array with two lower labels per cell, forming a rectangular grid of 2m columns and n rows (horizontal edges between consecutive lower labels and vertical edges between equal-x labels in consecutive rows);
- one upper array with two upper labels per cell, forming the transposed rectangular grid of m columns and 2n rows;
- in each cell all four cross edges joining its pair of lower labels to its pair of upper labels, and no other cross edges.

Every cell therefore induces K4, and all labels in interior cells have degree six. The exact total edge number is
    E = 12mn−3m−3n.
The graph has chromatic number four and independence number exactly mn (hitting number 3mn), with explicit witnesses for both. This is an actual strongly connected interaction example at the sharp clique scale, not merely the prior disjoint K4 block construction. No universal independence bound or five-color counterexample is claimed; unrestricted H(16,3) is still open.

## 1. Finite physical coordinates and the periodic wave profiles

Use the two-strand constants from the previously archived C5 critical K4 reach-one curve proof (T15190):
    a=1/2, h=√(7/2), m_0=a/h, R_s=6/5,
    b=R_s m_0/√(1+m_0²)<a, η=1/1000.
We denote by z_single(t) the previously constructed smooth even rounded V graph of z₀(t)=m_0(|t|−a). It has |z_single'|≤m_0, |z_single''|<1, equals z₀ for |t|≥b+η, vanishes at t=±a, and gives the exact cross separation proof for the two orthogonal graph lines (t,0,z_single(t)),(0,s,h−z_single(s)): all cross distances are≥2 with equality only at |t|=|s|=a. The explicit previous circle rounding bound and remaining slack were proved for all finite real parameters on those lines.

Let Z_M(t) be the smooth finite-wave profile associated to the centers 2,4,...,2M. Start from the piecewise-linear lower envelope
    z_raw,M(t)=m_0( dist(t,{2,4,...,2M})−a )
              = min_i m_0(|t−2i|−a).
At each center 2i round the convex cusp by exactly the same circular cap as that in z_single before its convolution. At each midpoint 2i+1 between adjacent centers round the concave cusp by the reflected same type of cap, DOWNWARD. Both rounding intervals use radius R_s and half-width b; they are disjoint since b<a=1/2, and all the joining values/first derivatives agree. The new wave is C¹ with bounded weak second derivative ≤K=(1+m_0²)^(3/2)/R_s<1 in absolute value, and slope magnitude≤m_0. Now convolve with the same nonnegative even smooth unit-mass kernel supported on [−η,η]. The resulting Z_M is C∞ with |Z_M'|≤m_0, |Z_M''|≤K<1. It retains precisely the prescribed linear profile within neighborhoods of each label parameter 2i±a because the label parameters have distance a>b+η from all cusps. In particular Z_M(2i±a)=0 with slopes ±m_0 respectively. Beyond the end centers and their small roundings it is exactly linear as the corresponding outer V tails.

We also have the important pointwise inequalities
    Z_M(t) ≤ z_single(t−2i)     for every t and every center i.   (1)
Before convolving this is true by raw lower-envelope comparison at all unaffected pieces and at the downward midpoint rounds, since individual single-V rounding raises the raw V. At a center round the profile equals the respective single-V round. For every other center its raw V is larger there: its distance is at least 2−b>a, whereas the local rounded V is at most its boundary value m_0(b−a)<0 by its even convex increasing-in-|t| shape. The other raw V is positive. Thus the inequality holds before convolution, and convolution by the same nonnegative kernel preserves it. For M=1 this reduces to equality with its sole single profile.

Construct n complete lower orthogonal-coordinate strands and m complete upper strands:
    L_j(x)=(x,2j,Z_m(x))           j=1,...,n;
    U_i(y)=(2i,y,h−Z_n(y))         i=1,...,m.
The 4mn labels are, for each real cell (i,j),
    L_{ij}^±=(2i±a,2j,0),
    U_{ij}^±=(2i,2j±a,h).
They are distinct on their indicated strands.

## 2. The entire infinite weave is thick, not just the labels

As in the earlier packet, we check the global normal guard |n_p·(q−p)|≤||q−p||²/2 for every pair and every unit normal to the tangent at p. Within an individual lower/upper graph, strict second derivative bound <1 implies the guard by annihilating the tangent Taylor linear part and bounding the second-order remainder. Distinct lower rows have fixed horizontal y separation at least two; distinct upper columns have horizontal x separation at least two, so cross-row and cross-column guards are immediate.

For lower x and upper y points compare against shifted copies of the original single V pair centered at (2i,2j). Write X=|x−2i|,Y=|y−2j|. If X²+Y²>4, their full distance is >2. If X²+Y²≤4, then X,Y≤2. Evenness and the m_0-Lipschitz bound for z_single, with z_single(a)=0, give
    z_single(X), z_single(Y) ≤ (2−a)m_0,
hence the single-V vertical gap h−z_single(X)−z_single(Y) ≥ h−3m_0>0. By (1) the actual periodic-wave vertical gap h−Z_m(x)−Z_n(y) is no smaller. Therefore their squared distance is at least that of the single-V pair at X,Y, which is at least four, with equality only when X=Y=a by the strict original estimate. At those exact four parameter values corresponding to the same cell, both wave heights vanish, and equality is indeed attained. No additional cross-group length-two contacts occur. Consequently the whole infinite orthogonal weave satisfies the global quadratic normal guard. All cell cross-label chords are minimum cross distances two, and are normal at both endpoints by first variation.

Its eventual ray directions are the same four distinct ones as before:
    ±e_x + m_0 e_z,  ±e_y − m_0 e_z,
after normalization. The first two directions have n parallel lower rays each, with perpendicular offsets separated by at least two from one another (different row y coordinates), and the other two have m parallel upper rays with their analogous x separation. Apply the previous exact fan-out and partial matching construction in each same-direction bundle from the previously archived C5 critical K4 reach-one curve proof (T15190) §3a. The two opposing lower-direction bundles pair the lower strands alternately, leaving one unmatched ray each because n is odd; the two upper-direction bundles do the same for m odd. This reduces the weave to two through paths with four eventual straight rays of distinct directions. Place all interfaces sufficiently far out after fixing the bounded-perpendicular fan scales and arc templates. The isolation inequality for different ray directions (ibid. §4) ensures new portions remain separated by ≥2 from the bounded central region and others in different groups. Pairs involving earlier same-group straight segments are covered by the full fan-out normal guard and mixed starter estimates. Thus the partial matching preserves the global guard for the whole continuum. Finally use the outward-ray two-match closure (ibid. §3b) across the two through paths to make a single connected compact smooth embedded circle, maintaining the global guard. All labels retain their coordinates and tangents, and their original distance-two cross contacts force actual reach equal to one. This checks the full geometry including remote connections.

## 3. Exact graph identification by midpoint balls and distance exclusions

The lower labels at each fixed row form a uniformly spaced one-dimensional stock of step one in increasing x over 2m points, since a=1/2. Adjacent ones have exact midpoint balls of radius1/2, with no other row label in their interval and all other row/upper labels too separated. Nonadjacent lower pairs in the same row have distance≥2; at equality the intervening lower label is exactly their midpoint, so no radius≤1 ball can be an exact witness. Strictly larger distances are of course impossible. Two different lower rows have distance≥2, with equality precisely if they are consecutive rows and the labels have identical x-coordinates. Their unit midpoint balls contain exactly those two labels: the other lower labels in those two rows differ in x by at least one, giving squared distance≥2 from the midpoint; other rows are vertically further; all upper labels have vertical z displacement h>1 from the midpoint and are excluded. Hence the lower graph is exactly the specified rectangular grid. The upper case is identical by interchanging coordinates and heights.

The cross-label distance proof in §2 shows that only the four within-cell cross pairs can have distance≤2, and each has distance exactly two. Their midpoint unit balls are exact. Within that same cell this is already the explicit K4 check (the other same-cell labels have squared midpoint distances 1+2a²>1). For a label from another cell belonging to the lower layer, either its row differs (absolute y-coordinate difference from the midpoint≥2−a/2=7/4), or its row is identical but its column differs (absolute x-coordinate difference≥2−a−a/2=5/4), both >1; for an upper label the analogous coordinate argument holds. Thus no other label is in these balls. Every claimed edge and every excluded pair has been accounted for using actual distances and exact physical witnesses.

Count lower horizontal edges n(2m−1) and lower vertical edges 2m(n−1), total4mn−n−2m. Upper grid contributes4mn−m−2n, and cross edges4mn. Thus total12mn−3m−3n. All lower and upper interior grid labels have four grid neighbors and two cell-cross neighbors, giving interior degree six. The graph is connected, and each cell induces K4 because its two lower and two upper labels are respective grid-neighbor pairs.

## 4. Exact independence and chromatic behavior

Each cell's K4 permits at most one independent label, so α≤mn. There is a physical independent transversal: choose the positive lower label in every cell of each odd row j and the negative lower label in every cell of each even row j. In a fixed row the chosen x-positions differ by multiples of two, and lower horizontal graph edges require step one, so none are adjacent horizontally. In consecutive rows the chosen signs differ, hence their x-coordinates differ and no vertical grid contact exists. All chosen labels are lower, so cross edges are irrelevant. Thus exactly mn independent labels are obtained.

An explicit four-coloring uses colors1,2 on lower labels, alternating between their plus and minus labels within each cell (the same sign-to-color assignment across one row, reversed in the next row). Horizontal step-one neighbors always have opposite signs, vertical adjacent rows reverse same-sign assignments, so every lower edge is proper. Use colors3,4 analogously on upper labels with reversal across consecutive columns. Cross edges automatically join different palettes. The K4 in each cell requires four colors, so χ=4 exactly.

This physical connected weave remains a sharp 1/4 equality example even after adding Θ(mn) real contacts to the disjoint K4 stock. It does not establish a universal spatial independence lower bound; in particular no assumption that all critical pair graphs are 4-colorable is justified by this construction.