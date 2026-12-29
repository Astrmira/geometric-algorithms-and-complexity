# Genuine triangle and four-cycle in the strong-missing-pair graph

This is a small negative structural control, not a claim about dense or asymptotically efficient triple traces.

For a physical affine/lifted-GP stock define its strong-missing graph by joining a missing exact-two ball trace whenever it has three possible single-label deletions restoring the pair (equivalently exactly one five-site blocker triangle). The graph need not be a forest, triangle-free, or four-cycle-free.

The input gives two literal rational unit-sphere direction sets in homogeneous stereographic notation
\[
(c_i,2D a_i,2D b_i,a_i^2+b_i^2-D^2),\qquad c_i=D^2+a_i^2+b_i^2,\quad D=10^6
\]
and integer weights w_i. With M=max(2,c_i,|c_i w_i|), E=10^5 M^6, L=lcm_i c_i, set
\[
P_i=(2D a_i,2D b_i,a_i^2+b_i^2-D^2)(L/c_i)(E+w_i).
\]
These actual integer 3D points arise from rational perturbation of a common sphere. The standalone replay independently confirms all affine and weighted/physical lifted signs and all four-contact monic Euclidean sphere power signs by Cramer, constructs exact strict rational triple ball witnesses, and verifies the complete triple/four trace catalogue by exact local five-site Helly forbidden patterns.

In the first 8-point convex stock the complete strong graph has exactly the edges
- (0,6), unique blocker (1,2,5);
- (0,7), unique blocker (1,4,5);
- (6,7), unique blocker (1,3,5).
This is a triangle. Actual b2=21, b3=34, R=7, unlocker sum=12, hence triple excess over (n-2)² is -2.

In the second 10-point convex stock the complete strong graph is exactly K2,2 between {1,2} and {5,7}:
- (1,5), unique blocker (6,8,9);
- (1,7), unique blocker (3,6,9);
- (2,5), unique blocker (4,6,8);
- (2,7), unique blocker (0,4,6).
Actual b2=28, b3=52, R=17, unlocker sum=22, hence net excess is -12.

Total exact controls: 280 affine minors and 308 paired weighted/physical lifted determinants, 2,240 contact zero tests, 1,540 paired physical strict powers, 86 independently realized strict ball witnesses and 792 full membership tests. Both examples have many weak nonedges; neither shows a positive superlinear excess. Targeted exploratory floating-weight sweeps did not find K2,3 (125 banks, 100,000 lines and 56,992,193 event groups). That **lack of a found example is not a theorem**, and the only certified method obstructions are the displayed triangle and four-cycle.
