# C5: sharp ordinary two-shell triples and a full-row obstruction at 16 points

## Scope and definitions

Let four affinely independent hull vertices (h_0,h_1,h_2,h_3) form a tetrahedron and let (k≥1) distinct points be strictly in its interior. A true exact triple is the intersection of an ordinary open Euclidean ball with the whole stock, of cardinality three. Let (m_x) count exact triples consisting of interior point (x) and two hull vertices; (M_2 = Σ_x m_x). The earlier sharp (4k+2) bound for the more restrictive triples with every pair itself an exact trace is separate. Here **(M_2 ≤ 5k+1) is sharp for every (k)**. Moreover, if (k=12) and any (m_x=6), there is a safe five (a five-set containing no exact triple); hence (\tau_3\le11). For a finite set of distinct points a ball containing at least three selected points but no other labels can be slightly adjusted so that distances to its center become distinct, and then shrunk to an exact trace of three of those labels; this is why a safe five omits five points from the hitting set. This is an actual geometric exclusion of a subfamily, not a resolution of unrestricted (H(16,3)\in\{11,12\}).

### Strict separation fact

Every exact trace of a finite stock can be witnessed with strict interior and exterior signs, by reducing its radius if necessary (for open balls already strict interior, choose slightly smaller). For any two disjoint finite sets each exactly realized as a ball trace, subtract their signed sphere scores (r^2-\|p-c\|^2). The quadratic terms cancel, so the difference is affine, positive on the first set and negative on the second. Their convex hulls therefore cannot intersect. More generally, if (F) is an exact trace and a ball includes two points outside (F) whose joining segment intersects (\operatorname{conv} F), that ball must include some point of (F): otherwise subtract its score and the exact witness of (F). This also applies when its radius boundary would otherwise carry an exterior point, by strict adjustment on the finite stock.

## 1. Full row partitions the tetrahedron

Suppose (m_x=6); every triangle (\{x,h_a,h_b\}) for (a<b) is an exact trace. The tetrahedron is partitioned into four closed tetrahedra (K_i=\operatorname{conv}(x,\{h_j:j\ne i\})) with pairwise disjoint interiors. Their common internal boundary consists of the six closed triangles (\operatorname{conv}(x,h_a,h_b)). No other interior point lies on any internal boundary: the ball realizing its triple is convex and would contain that additional point.

Write (P_i=(P\setminus(H\cup\{x\}))\cap\operatorname{int}K_i). For (y\in P_i), the segment from (y) to the opposite hull vertex (h_i) meets an internal triangle (F=\operatorname{conv}(x,h_a,h_b)) with (a,b\ne i). In detail, the first boundary exit from (K_i) cannot be through the outer face (the segment other than endpoint is strictly inside the full tetrahedron); it must occur before the endpoint since (h_i\notin K_i). This remains true if the exit belongs to multiple faces. The ball separation fact implies:

* Any ball including (y,h_i) includes some vertex of that exact separator triangle. Thus ({y,h_i}) is not an exact pair. Further, if (j\in\{0,1,2,3\}\setminus\{i,a,b\}) is the remaining hull index, ({y,h_i,h_j}) cannot be a true exact triple because it is disjoint from the separator. Hence (m_y\le5); if it is five, its unique omitted hull edge contains (h_i).
* For any (y\in P_i,z\in P_j), (i\ne j), the segment meets an internal separator. Therefore no ball trace contained entirely in (\bigcup_iP_i) can use multiple sectors. In particular any exact pair crossing sectors is absent.
* A true three-trace containing (h_i), any point (y\in P_i), and an additional point from (\bigcup_j P_j\) is impossible, because the separator contains only (x) and two other hull vertices; all are excluded by that triple.

If no interior row is full, (M_2\le5k). Otherwise the full row contributes six and all other rows at most five. This proves (M_2\le5k+1) without general position. At equality there is precisely one full row and every other row has five. Each other inner point is missing the hull-inner pair associated with its sector, and the one omitted hull-edge trace is incident to that hull vertex. In particular at least (k-1) hull-inner pairs are absent whenever there is a full row, whether or not the count is saturated. In the full-row case, with sector sizes (k_i), actual exact pair count is at most
$
6+4k-(k-1)+(k-1)+\sum_i\binom{k_i}{2}=4k+6+\sum_i\binom{k_i}{2}.
$
The terms count six possible hull pairs, at most (4k-(k-1)) hull-inner pairs, at most (k-1) pairs from (x) to other inner points, and only same-sector pairs otherwise. This is a necessary bound, not a sufficient condition.

## 2. Full row yields a safe five when (k=12)

A safe (s)-set in a sector means it contains no exact triple in that sector alone. Any whole-stock exact triple lying in the sector would also be an exact triple on the sector restriction. By the separator property, a union of such within-sector safe sets is globally safe, since a whole-stock triple contained in this union cannot cross sectors. One may also include (h_i) when all but at most one of the selected points belong to sector (i); any new triple containing (h_i) then includes a selected point from (P_i), impossible by the third bullet.

Use only monograph v5's existing (H(6,3)=3), hence every stock of at least six points contains a safe three, and (H(11,3)=7), hence every stock of at least eleven contains a safe four. (Main docs/geometry-frontiers.md C5 explicitly states (H(N,3)=N-3) for (6\le N\le10) and (H(N,3)=N-4) for (11\le N\le15).) Every set of at most two points is trivially safe.

Here (Σ_i |P_i|=11).
* One occupied sector: take its safe four and add its opposite hull vertex.
* Two occupied sectors: if their sizes are 10 and 1, take safe three from the large sector, the single point, and the hull vertex opposite the large sector. Otherwise the large sector has at least six and the small one at least two, giving (3+2=5).
* Three occupied sectors: if at least two have size at least two, choose (2+2+1=5). Otherwise their sizes are (9,1,1), giving (3+1+1=5).
* Four occupied sectors: some sector has size at least two, giving (2+1+1+1=5).

Consequently a 16-point stock with a strict tetrahedral hull and \(\tau_3=12\) cannot have any full row: each interior point admits at most five exact triples with two hull vertices, and (M_2\le60). No claim is made that (M_2=60) is attainable under no-safe-five, or that the no-full-row case is resolved.

## 3. Sharp example for all (k): five common hull edges plus one endpoint edge

Take
$
h_0=(1,0,-1),\quad h_1=(1,1,10),\quad h_2=(-2,1,-1),\quad h_3=(-1,-2,-1),
$
and (x_i=(0,0,z_i)) for (1\le i\le k), where (z_i=(2i-k-1)/(100k)). All (|z_i|<1/100). Strict tetrahedral barycentric coordinates are
$
L_1=(z_i+1)/11,\quad L_2=(1-L_1)/4,\quad L_3=(1+3L_1)/8,\quad L_0=(5-9L_1)/8.
$
They are positive, sum to one, and reconstruct (x_i). The hull determinant is nonzero.

For each inner point (x_i), use the five independent centers below with third coordinate (z_i). At (z_i=0), the vector of squared distance contrasts (\|c-h_j\|^2-\|c-x_i\|^2), indexed (j=0,1,2,3), is:

| hull edge | first two center coordinates | contrast vector |
|---|---|---|
| 02 | (2,9) | (-2,80,-4,46) |
| 01 | (100,100) | (-198,-298,206,606) |
| 12 | (-50,110) | (102,-18,-414,346) |
| 23 | (-100,0) | (202,302,-394,-194) |
| 30 | (100,-100) | (-198,102,606,-194) |

Changing (z_i) modifies contrast for hull vertex (h_j) by (z_i^2-2z_i h_{j,z}), of magnitude less than (0.201). Every sign therefore remains strict. The other inner point (x_ell) has squared distance greater than that of (x_i) by ((z_ell-z_i)^2>0). At each listed center, (x_i) and both indicated hull vertices are strictly closer than all outside points; choose a squared radius between the maximum inside and minimum outside.

For the extra edge 13 with top inner point (x_k), use fixed center ((-7,-6,7)). At (z_k=0) the contrast vector is ((30,-12,4,-18)). Replacing zero by (z_k) adds (14z_k-z_k^2), less than (0.141) in absolute value, so exactly hull vertices 1 and 3 are closer than (x_k). This center's third coordinate is above the entire inner line; every other inner point is strictly farther than (x_k).

These (5k+1) strict true triples reach the upper bound. Every one remains a true trace under sufficiently small arbitrary independent perturbations of every point; the strict hull property also persists. Thus a rational general-position stock exists for every (k), not just a degenerate axial one. The construction uses centers witnessing **ordinary exact traces**, not empty Delaunay triangles. In particular, the 16-point rational generic control has 61 ordinary two-shell traces but only 39 with all three pair traces true; its full exact pair count is 54, below the known necessary 68. This lower example deliberately belongs to the full-row excluded class and is not a candidate for an unrestricted twelve-hit construction.

## 4. Independent exact controls

The supplied replay uses integer scaling (D=100k), exact BigInt powers and exact barycentric reconstruction for the explicit axis construction; the chosen radius is ((\max_{in}d^2+\min_{out}d^2)/2). For generic controls, independently enumerate all four-site circumcenters using rational Cramer equations for twice the center and BigInt signed powers. At general position, every order-two or order-three distance cell has a vertex: its defining cross-distance halfspaces have normals spanning three-dimensional space, hence no lineality; a feasible nonempty polyhedron then has a vertex. At three independent tight cross comparisons all active contacts are at the same boundary distance, and at least four distinct contacts are necessary. General position gives exactly four affinely independent contacts and no fifth tied point. Conversely each subset of contact points can be selected by a sufficiently small independent change in the three center coordinates and squared-radius offset (the four affine equations are independent), retaining all other strict comparisons. Thus enumerating four-site spheres and selected contact subsets is a complete true-trace catalogue. Hull faces are checked by exact oriented supporting planes.

Actual generic 16-point two-sector controls are generated by cloning two distinct sector points of a small exact base. The five splits 10+1, 9+2, 8+3, 7+4, 6+5 keep the full row, are independently verified by exact circumcenter enumeration, and yield respectively 378, 414, 432, 450, 463 safe five-sets. In particular the 9+2 stock has 73 exact pair traces, so the known 68-pair condition alone does not detect this exclusion. Such controls test the theorem, not its necessity in the absence of a full row.

Controls include axis (k=1,2,3,4,6,8,12,24,64,100): 79,474 strict power comparisons. Generic perturbations at (k=1,2,3,4,6,8,12) have no coplanar quadruple or cospherical quintuple; every expected two-shell trace is found and no extra occurs. The control script also verifies sector memberships and exact cross-sector/missing-opposite pair and triple certificates. Exact data and summary are attached. No numerical optimization is used in the theorem.
