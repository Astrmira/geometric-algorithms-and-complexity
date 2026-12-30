# Highgirth coherent regions: absolute-mass and spectral lower for direct real projected-triple multipliers

NAV, 2026-12-28. Strengthens the direct physical support Moore bound to a coefficient-norm bound even for arbitrary REAL (in particular rational) multipliers whose magnitudes decay along the incidence tree. Actual high-RAW-girth coherent region with degree-one local ports and degree-three private materials, connected nontrivial interior. A true integer projected onehot triple must have an original-linear witness. Its absolute weight grows exponentially and squared Euclidean norm grows linearly in raw Berge girth. Weighted dense-port cover implies bad direct linear virtual-residual operator norm even on actual REAL residual image. No lower on nonlinear Boolean local defect charges, arbitrary repair maps or solvers.

## 1. Actual direct multiplier and actual targeted boundary rows

Let a connected nontrivial coherent region consist of actual positive proper ternary rows, private material vertices of local degree three and boundary port slots of local degree one. Its local coefficient matrix is C=[C_B|C_P] on actual port/private variables. Its local incidence graph has each port as a leaf (not identified with external global incidences); every local cycle is an actual physical raw cycle, of length >=2g for physical Berge girth g. We assume g sufficiently large for the constants below, say g>=12.

Take any proper three-distinct-port projected onehot identity valid on the ENTIRE nonempty local INTEGER affine chart. As in the preceding direct row-span lemma its port normal b_C (three +1 entries, all other ports zero) is a genuine rational row combination of actual local equations, annihilating private variables. Consider ANY real coefficient row vector w with

    C_B^T w=b_C,    C_P^T w=0.

Such w exists by truth on the whole nonempty local integer chart (integer kernel spans rational kernel, hence rowspace). No restriction on size, signs or choice of proof representation. Its existence is NOT presumed for an arbitrary merely Boolean inferred relation.

Each port is incident in exactly one actual local row. Thus every row touching a selected/targeted boundary port has coefficient EXACTLY +1. Every row touching any other port has coefficient zero. A row cannot touch both kinds if this witness exists, since that would require its coefficient simultaneously 1 and 0. There are at most three distinct target boundary row vertices. They cannot all coincide, since a row with all three ports would be an isolated boundary-only star inside the local region, contradicting connectedness and nontrivial private interior. Thus either three target rows each with one selected port, or two target rows with one and two respectively. Each target row has no other boundary port (other type forbidden), so the one-port target row has exactly two private material incidences, and the two-port target row has one. No target-free nonzero row can have a boundary port: such a port would force that row coefficient zero.

The local private equation at any private material is the sum of its three incident actual row coefficients equal to zero. This exact additive relation and local degree-three structure are all needed for the branching bound below.

## 2. Find one genuinely clean outgoing branch from a target row

Let R=floor((2g-2)/3) (an incidence-edge distance) and h=floor(R/2). In the connected local incidence graph, place an adjacency on the at most three target row vertices if their actual local distance is <=R. Partition them into these small cluster components.

For any cluster of size at least two, choose a spanning tree of this adjacency graph. Realize each chosen adjacency by an actual shortest local incidence path of length <=R. Their union has at most 2R distinct edges, hence contains no cycle (2R<2g), and is a connected tree containing all target rows in that cluster. Prune its leaves not in the cluster until the minimal connector subtree containing all those target rows is obtained. Its leaves are actual target row vertices, and at least two leaves when cluster size>=2. At most one actual target row carries two selected ports, so choose a connector leaf root carrying exactly one selected port. Its connector enters just one of its two private material incidences (connector cannot traverse any degree-one port to another row). Choose its OTHER private incidence as the clean outgoing branch. If a cluster has size one, its sole target row can be the root and choose any private incidence. Even a singleton carrying two selected ports has one private incidence. If needed choose any cluster satisfying these cases; such a choice always exists.

The actual local BFS ball of edge-radius 2h around the chosen root is a tree: a non-tree edge would create a cycle of length <=4h+1<=2R+1<2g, by the two corresponding root paths. We will only use the branch of this BFS tree whose first edge is the chosen clean private incidence.

This branch within that radius contains NO OTHER target row. For a target outside the root's cluster, local distance from the root is >R, so impossible. For a target in the same cluster, the connector path from root to it has length <=2R and starts in the other private branch. If the target also lay in our clean BFS branch within radius 2h<=R, there would be two distinct simple paths between root and that target, with different first edges and total length <=3R<=2g-2. Their union contains a cycle of length at most that total (take their first divergence and subsequent reconvergence). Contradicts actual girth. In a singleton cluster there is no such inside-cluster target. This argument does not assume that all targeted boundary ports are far apart; if close, the small actual connector clusters them and provides a clean branch at its leaf.

## 3. Real absolute and squared coefficient growth on the clean BFS branch

The root has coefficient1. Its chosen private material neighbor has local degree three, with the other two row neighbors lying at incidence depth2 inside the actual BFS tree. Their coefficients a,b obey a+b=-1 by C_P^T w=0. Therefore

    |a|+|b|>=1,        a^2+b^2>=1/2.

For j=1,...,h define L_j to be the sum of ABSOLUTE coefficient magnitudes of row vertices in this selected branch at incidence depth2j, and E_j the sum of their SQUARED coefficients. Thus L_1>=1,E_1>=1/2.

For each row vertex in this branch at depth2j with j<h, its parent is one private incidence. If its coefficient alpha is NONZERO, it cannot have any port incidence: there are no other target boundary rows in the branch, and every nontarget port forces its incident row coefficient zero. Hence its remaining two material neighbors are both private. Each such private material has two further row neighbors in this BFS tree, distinct all across branches, with coefficients b,c satisfying b+c=-alpha. The sum of child absolute magnitudes is at least |alpha| per private material, and sum of child squared magnitudes at least alpha^2/2 per material. Two such materials yield aggregate absolute mass at least 2|alpha| and squared mass at least alpha^2. For a zero-coefficient row, the required lower contributions are zero, even if it has a port leaf; actual further neighboring coefficients may add mass but cannot hurt the inequalities. No additional nonzero boundary roots are encountered, so there is no lost nonzero branch at any of these levels. All child depths <=2h remain in the tree; no repeated child rows or cycles counted. Summing over actual row nodes gives

    L_(j+1)>=2 L_j,       E_(j+1)>=E_j.

Consequently the distinct actual row levels in the clean branch certify for EVERY real witness w:

    ||w||_1 >= sum_(j=1)^h L_j >= 2^h-1,
    ||w||_2^2 >= sum_(j=1)^h E_j >= h/2.

Here h=floor(floor((2g-2)/3)/2)=g/3-O(1). Thus absolute mass is exponential in physical Berge girth, squared Euclidean mass grows linearly. This is NOT a count of coefficient support multiplied by a presumed minimum nonzero coefficient: real/rational coefficients can be arbitrarily tiny, but the two private branch cancellation equations force the mass propagation. In the ideal balanced splitting alpha -> two copies -alpha/2 per private incidence, total magnitude doubles across the two private incidences while total squared energy remains constant. That is exactly why the bounds differ. No claim of an exponential Euclidean lower.

## 4. Dense fractional triple covers: direct absolute load and weighted spectral operator lower

Suppose an actual connected nontrivial coherent region with m_rows physical rows and d_ports actual local ports has a true projected integer-affine onehot triple cover, positive weights lambda with exact port coverage one, so sum lambda=d_ports/3. Every triple has the direct witness premise of Section 1; pick ANY real witness w_C for each actual triple. A direct absolute triangle proof of their total local integer residual satisfies

    sum_C lambda_C |w_C^T e|
       <= sum_(physical rows ell) L_ell |e_ell|,
    L_ell = sum_C lambda_C |w_(C,ell)|.

All loads are of actual original physical row owners. Their total is at least (d_ports/3)(2^h-1), hence

    max_ell L_ell >= (d_ports/(3 m_rows))(2^h-1).

This is an exponential lower on the coefficient absolute-mass/triangle-load strategy for a port-dense highgirth region. It does NOT claim that this triangle estimate is the best possible physical load inequality on Boolean inputs; nonlinear cancellations, Boolean-specific reasoning and different proof families are not covered. Convexly averaging several direct witness choices does not avoid the per-relation lower, since the average is another witness, and charging each separately also pays their mass.

There is also a genuine spectral lower even when restricting to the ACTUAL REAL row-residual image, rather than using an artificial ambient row vector. Let C_r=[C_B|C_P] be the local row matrix as in Section 1. Replace each w_C by its orthogonal projection w_hat_C onto im_R C_r. The difference lies in ker C_r^T, so w_hat_C is STILL a direct witness with the precisely same three boundary coefficients and private annihilation. Thus its squared norm still >=h/2. Because local exact affine chart is nonempty, 1 lies in im C_r; actual real residual vectors e=C_r X-1 run over exactly im C_r as X ranges over real local labels.

Form the weighted virtual residual transfer operator W with row vectors sqrt(lambda_C) w_hat_C^T. Its action on im C_r is the actual vector of all weighted projected triple integer-affine residuals, using the local direct relations. All rows lie in that image, so its norm on im C_r equals its full Euclidean operator norm. Its Frobenius squared norm is

    ||W||_F^2 = sum_C lambda_C ||w_hat_C||^2 >= d_ports h/6.

Its rank at most m_rows, hence squared spectral norm at least Frobenius squared divided by m_rows:

    ||W||_op^2 >= d_ports h/(6 m_rows).

Equivalently some actual REAL local residual e attains projected weighted squared residual to physical squared residual ratio at least this value. This e need NOT be realized by a Boolean local word, and no Boolean defect ratio lower is inferred. This is a precise obstruction to a uniformly bounded direct real spectral projection operator for dense ports at growing raw girth, independently of choosing minimum-norm row preimages. Adding a left-nullspace component to a multiplier cannot change its action on actual real residuals; the projected witness already obeys the lower.

For disjoint covered coherent regions/sheets, one can also sum the Frobenius lower across their block-local transfer matrix. Total d_ports=3N_s and total local physical row coordinates N, so the full block-local operator squared norm is >=h N_s/(2N) (or at least one region achieves the analogous dense ratio). Here the block-local real residual space views regional external ports as independent slots; actual globally shared variables can restrict their joint residual image, so the separate SINGLE-region real image lower is the directly certified fact, not an assertion that every maximizing block vector is simultaneously realizable by a global shared assignment. If port fraction constant, measured local operator cannot all be bounded as girth grows.

## 5. Meaning for nonlinear grouped recourse

The prior highgirth bounded-port result already forces growing average ports for a fixed physical gap of separately Boolean-feasible coherent regions. The present theorem shows that even if ports are dense, true linear projected onehot relations cannot generally be charged by a bounded whole-region direct absolute multiplier bank or uniformly bounded real projected-residual spectral map under high raw girth. The combinatorial Shearer entropy improvement removed exponential regional type-count overhead, but not this geometric restriction on direct linear physical loads.

A possible route must use genuinely different structure: Boolean-only projected relations not true on the whole integer chart, nonlinear local repair/defect charges on actual Boolean words rather than all real residuals, or correlated/grouped residual cancellations that avoid a fixed row-multiplier operator. Existence of such a useful general construction is not proved here. No all-instance robust gap, no highgirth NLP/solver lower, no arbitrary NP inclusion. No numerical/raw run. Graph independently audited connector choice including singleton/two-port cases, actual tree radius and branching mass, projection onto the real residual image and weighted operator/absolute loads; PASS.
