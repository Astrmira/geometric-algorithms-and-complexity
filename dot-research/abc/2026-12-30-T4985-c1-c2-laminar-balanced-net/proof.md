# Precision-free laminar balanced-projection incidence theorem and strong nets

This gives a true global counting theorem for an important row-dependent angular case, not merely a necessary near-flatness condition. It also gives linear strong nets for the corresponding family of actual 3D balls, simultaneously in threshold. It uses no coordinate precision, spread, conditioning of sphere centers, or number of hierarchy levels. The genuinely one-sided angular case remains open.

## 1. Laminar projection-core incidence theorem

Let (P) be (N) distinct physical stock points in $\mathbb R^3$, and let $\mathcal B$ be a finite family of distinct actual ordinary open balls. Write $F_B=P\cap B$ for their actual label sets. Suppose that for distinct balls in this family,

    |F_B ∩ F_C| ≤ s,

where $s\ge0$ is an integer. Fix one orthogonal projection $\pi:\mathbb R^3\to\mathbb R^2$ and any laminar family of nonempty stock subsets (any two are nested or disjoint). For each ball B, assign a member Q_B of this family such that

* $|F_B\cap Q_B|\ge t$, where $t>2s$;
* for every deletion D of at most 2s actual labels of F_B, the projection of its remaining convex hull contains the projection of **all stock labels in Q_B**:
$
 \pi(Q_B)\subseteq\operatorname{conv}\pi(F_B\setminus D).
 \tag{1}
$

Then the number M of these actual balls satisfies
$
 \boxed{\quad M\le {N\over t-2s}.\quad}\tag{2}
$

The same statement holds with arbitrary positive label weights, overlaps of weight at most s, inner incidence weight at least t, and every deletion of weight at most 2s in (1). Replace N by the total stock weight W. No integrality of the positive weights or of s,t is required. The proof below uses counts, with the identical argument on weighted incidences.

For instance, Q_B can be membership in a dyadic cell. The query may cut the cell arbitrarily; it is NOT required to contain whole child cells or to have its entire trace supported on a plane. Different rows may choose incomparable, equal, or very deeply nested cells.

## 2. Robust vertical intervals and pair order

Fix the projection plane coordinates x and a perpendicular unit axis z. For each row B and every x in the projected stock membership $\pi(Q_B)$, consider the vertical sections
$
 I_D(B,x)=\{z:(x,z)\in\operatorname{conv}(F_B\setminus D)\},
 \qquad |D|\le s.
$

These are nonempty compact intervals by (1), allowing point intervals. For any two such deletions D,E, the deletion D∪E has size at most 2s. Thus (1) supplies a point of the convex hull after deleting D∪E with projection x, and its height belongs to both intervals. Every pair of intervals intersects. The elementary interval Helly property, or simply the maximum of lower endpoints versus the minimum of upper endpoints, gives a nonempty common interval. Choose any robust height $z_B(x)\in\bigcap_D I_D(B,x)$. This choice can be made independently at each x; no continuity and no coherent triangulation is needed. There are only finitely many relevant label projections. The weighted assertion follows because weight(D∪E)≤2s as well.

For two distinct actual balls A,B let
$
 f_A(y)=\|y-c_A\|^2-r_A^2,\qquad f_B(y)=\|y-c_B\|^2-r_B^2.
$
Their difference is an actual affine function of the physical coordinates, because the coefficient of the common squared norm is one. It is strictly negative on $F_A\setminus F_B$ and strictly positive on $F_B\setminus F_A$ (a hit has power <0, a miss has power ≥0), hence has these strict signs on their respective convex hulls. The deletion of their common labels is allowed in the robust height construction. Accordingly for every common x in the two projected membership sets, the difference has strict opposite signs at ((x,z_A(x))) and ((x,z_B(x))). Its coefficient in the z direction is nonzero. Its zero plane in these coordinates is the graph of an affine height (L_{AB}(x)). The resulting order between (z_A(x)) and (z_B(x)) is strict and depends only on the sign of that fixed z coefficient, not on x or any of the robust height choices. In particular, the order agrees at **every** common projected membership point.

For a nested chain of memberships, all its rows have a common relevant projection x, the image of any label in the smallest membership. Sorting the robust heights at that x therefore gives a strict total order of all rows on this chain, independent of the particular common x or robust choices. Transitivity is inherited from the actual real heights at the one common x. We do not assume a total height order for unrelated rows in different branches, which need have no common x.

## 3. Tree insertions and the exact interval incidence property

Adjoin all singleton stock memberships to the laminar family, identify equal subsets, and retain just the finitely many assigned memberships and these singletons. They form a laminar forest by inclusion. At each node Q maintain the list of rows assigned to Q or an ancestor, sorted by Section 2 at one common projection of a label of Q. Since every parent-list row covers the projection of every descendant membership label, its relative order is preserved at the child. Thus a child list is obtained from its parent list by insertion of the rows assigned exactly to that child, with no inherited rows removed or reordered. The argument also applies at a root, starting from the empty list.

Fix a stock label p and its singleton leaf. Its list comprises exactly the rows whose assigned membership contains p. Mark a row as hit in this list precisely when p belongs to its actual ball. These hits are consecutive, possibly empty. Indeed, assume rows A<C hit p with a row B strictly between them missing p. At x=π(p) their robust heights satisfy (z_A(x)<z_B(x)<z_C(x)). By the strict exclusive sign and affine separator of A,B,
$
 p_z<L_{AB}(x)<z_B(x).
$
By the separator of B,C,
$
 p_z>L_{BC}(x)>z_B(x),
$
a contradiction. The same proof works for either label convention of closed/open balls so long as hits and exclusive power signs are consistent; closed actual balls give the strict difference signs as well since their misses have strictly positive power.

For every list insertion of m new rows, at most 2m **new adjacent unordered row pairs** occur: inherited order is preserved and every new adjacency not already adjacent in the old list has a new row as an endpoint; each new row has at most two neighbors. Sum over the whole forest. Even if the same pair occurs at many descendant lists, the number of distinct adjacent pairs across all nodes is at most 2M. This does not charge the inherited list lengths, nor depth, nor the number of zero-insertion nodes.

For each stock label p let d_p be the number of actual hit rows in its leaf list. If d_p>0, the interval property yields exactly d_p−1 adjacent row pairs on that list with both endpoints hit by p. Each distinct adjacent pair over the entire forest has at most s common actual hit labels by assumption. Therefore
$
 tM\le \sum_p d_p\le N+2sM.
$
The first inequality is the assigned inner incidence condition for every row; all hit incidences counted on a leaf are precisely those within that row's own assigned membership. This proves (2). For weights w_p multiply each leaf inequality by w_p, charge every adjacent pair at most s total weight, and the first term becomes W. This gives the asserted weighted version.

## 4. True global strong nets, not just a bound on a separated bank

Fix constants $0<a,b\le1$, and g≥1 choices of (laminar stock family, fixed projection). Consider **any** family of actual ball traces with the following property: every row F in the family chooses one of the g choices and a membership Q, contains at least a|F| actual labels in Q, and
$
 \pi(Q)\subseteq\operatorname{conv}\pi(F\setminus D)
 \quad\text{for every deletion of at most }b|F|\text{ labels}.
 \tag{3}
$
For every integer threshold $1\le r\le N$, a strong net of
$
 \boxed{\quad O_{a,b}\!\left({N\over r}[1+\ln g]\right)\quad}\tag{4}
$
original physical labels hits all members of this family of size at least r. The family may contain infinitely many geometric balls, but the stock has only finitely many distinct label traces, and one qualifying witness per trace suffices. For fixed g, (4) is linear at every threshold. A nested dyadic union of these nets, allocating the larger-threshold nets to all smaller thresholds, also retains this order with only a constant multiplicative factor. This does not assert nested near-optimality for unrestricted balls outside the specified balanced family.

Here are the packing and repair details. In the band $u\le |F|<2u$, fix a constant $0<\delta<\min(a/4,b/2)$. Greedily choose a maximal band bank of distinct members with pairwise intersections ≤s, $s=\lfloor\delta u\rfloor$. Assign one qualifying choice and membership to each representative. Within each of the g choices we have t≥a u and (3) implies (1) because (2s\le b u\). Thus Section 3 yields
$
 M\le {gN\over (a-2\delta)u}.
$
All remaining band rows overlap some representative in more than s labels, which is at least δu (and the representative itself has this overlap). Such an intersection comprises at least a fixed δ/2 fraction of the representative stock, since that stock has size less than 2u.

Let R_u=N/u. Draw S independent uniform stock labels with replacement. In each representative F_i, the intersections with actual ball traces form a constant-VC-dimension range space (paraboloid lift to affine halfspaces suffices). A sample of m independent uniform labels from F_i fails to hit every intersection of relative size ≥δ/2 with probability at most $C_\delta e^{-c_\delta m}$, the usual fixed-fraction VC sampling bound including small m by adjusting C. This bound follows also by the elementary doubled-sample argument: a missed relative-heavy trace appears Ω(m) times in an equally sized independent ghost sample with fixed positive probability; condition on all sampled labels, use polynomially many possible traces and a random split, then absorb the polynomial into the exponentially small probability. In particular there is a constant-sized deterministic local repair net per representative meeting every such intersection. Conditional on the number of global draws falling into F_i, those draws are independent uniform labels of F_i. The binomial generating function bounds the unconditional failure probability by $C_\delta e^{-c'_\delta S/R_u}$, using |F_i|≥u. Therefore $S=O_\delta(R_u[1+\ln_+(M/R_u)])$ makes the expected number of failed representatives O_δ(R_u). Repair each failed representative using its prechosen constant-sized net. The global draws and local repairs together hit every band trace: if a trace is missed initially, its overlapping representative necessarily failed the corresponding local net test. For some outcome the total selected net size is of the claimed order, with repeated draws counted only once. As $M/R_u=O_a(g)$, this is (4) on one band. The geometrically decreasing R_u across bands u=r,2r,4r,… gives (4) for all rows of size at least r. No query precision or actual geometry of Q beyond laminarity and (3) is assumed.

## 5. Application to actual row-dependent angular directions at arbitrary scales

Take the usual 27 adjacent dyadic grids; in any one grid cell memberships are laminar. For a cell Q of side L and center o, the far stock of a row consists of its actual hit points with distance at least F L from o. Suppose, for some plane through the origin in direction coordinates, the projected convex hull of their **unit directions** contains the centered planar disk of radius κ after every deletion of up to 2s far labels, where 0<κ<1 and F≥C/κ. The plane may depend arbitrarily on the row and cell. Choose a fixed κ/10-net of plane normals on the unit sphere, of size O(κ^(−2)), independently of any stock. Align the chosen normal to the actual projection by the corresponding small rotation. The projected unit vectors change by O(κ/10) in the aligned coordinates, so their convex hull retains a centered disk of radius κ/2 (by the support-function inequalities in every planar direction). This remains true after every allowed deletion; no quantization of actual points or sphere parameters is performed.

For each unit planar direction v, among the remaining actual far labels there is one whose projected directional dot product with v is at least κ/2. Multiplying that positive dot product by its actual radius from o, at least F L, shows that the actual physical projected far-point hull, translated to π(o), contains the disk of radius κ F L/2. Indeed this is exactly the support-function criterion for inclusion of the centered disk. For sufficiently large absolute C this disk contains the projection of the entire cell (whose Euclidean radius is √3 L/2), hence its entire stock membership. Deleting labels of the full hit row instead of just far hits can only remove the same number of far labels. This proves (1), not a nominal projected-margin surrogate.

Consequently in a family of actual rows with pairwise overlap ≤s, all rows which have even one such cell with at least t>2s of their own inner actual hits have global number
$
 O\left({N\kappa^{-2}\over t-2s}\right).
 \tag{5}
$
For each qualifying row choose one cell and one approximating fixed projection. Across the 27 grids and O(κ⁻²) fixed normals there are just that many choices, each handled by Section 3. This counts rows globally without summing the stock sizes of possibly astronomically many nested cells.

In particular for a row-specific lacunary radial chain about one actual hit p, choose the initial t−1 other marks, so that t actual marks including p lie in a cell of side at most a constant times their outer radius. Take the remaining chain after the next sufficiently large radial gap, at least C'F in ratio. All later marks are genuinely far. If their actual unit directions about p have the stated deletion-robust projected κ-disk, changing the anchor to the cell center perturbs them by O(1/F), which can be absorbed by increasing F's constant. Thus the same global count controls this case for t=2s+1, without requiring a common anchor, common direction pattern, or a fixed radial spread. If the full far hit set is used, it suffices that this extracted actual subset has the robust projection property, because adding directions cannot destroy convex-hull containment.

There is also the direct heavy-ball consequence. For each eligible row at threshold r suppose its chosen cell contains ≥a|F_B| actual hits, and its far directions satisfy the κ-disk property even after deleting any ≤b|F_B| far labels. Use the preceding finite normals and grids to verify (3). Equation (4) gives
$
 \boxed{\quad O_{a,b}\!\left({N\over r}[1+\ln(1/\kappa)]\right)\quad}
 \tag{6}
$
(up to an additional harmless absolute constant), including simultaneous fresh-threshold linear nets when κ is fixed. This provides a strict upper bound for a genuine geometric family of actual ball traces and all its outer radius and depth variations. If κ tends slowly to zero, it remains sublogarithmic whenever ln(1/κ)=o(ln R), (R=N/r).

## 6. Remaining one-sided angular regime and relation to C1/C2

Combine (5) with the earlier precision-free angular-slab theorem. For a low-overlap family with s≥1, after removing $O(N\gamma^{-2})+O(N\kappa^{-2})$ rows (take t=2s+1, fixed s or even general s in that formula), each remaining row's relevant cell with >2s actual inner hits has the angular thin-slab conclusion, but has **no** deletion-robust κ-disk for any projection plane, when the far threshold F is chosen large enough for both conclusions. In particular in the plane parallel to its own near-latitude slab, some deletion of ≤2s far labels and some unit direction v in that plane leave all projected angular dot products $v\cdot d<\kappa$. This is the elementary supporting-hyperplane characterization of failure to contain the closed centered κ-disk. It can be used simultaneously with the earlier deletion of ≤4s giving the thin slab, by taking the union of the deletions. If the fitted latitude stays a fixed distance from the poles, projected radial magnitudes are bounded below, so their planar azimuths are in an angular half-circle enlarged by O(κ) (constant depending on that polar margin). Near-polar latitudes already concentrate in a small angular cap. These are restrictions on actual normalized directions, not on fictitious planar replacements of the input.

For $k\asymp\log N$ and fixed point-pair codegree, the usual greedy thinning to pairwise row overlap at most one costs only a polylogarithmic factor. Taking κ=N^(−δ), γ=N^(−δ) for small fixed δ shows that a hypothesized genuinely superlinear family cannot live in the balanced-angle case of row-specific lacunary chains. The unrestricted small-angle one-sided chains are not covered by this theorem. Likewise the linear/sublogarithmic strong-net bound (6) only excludes the indicated subclass as the source of a full logarithmic C1 threshold. It does not close the unrestricted all-scales or precision-free low-codegree problem.

## 7. Independent exact physical controls

The accompanying standalone Node replay uses rational arithmetic with no numerical geometry tests. Six vertical sphere stocks, five of which are actually rotated by a rational orthogonal transform, realize chains of 1, 3, 5, 8, 13, and 21 overlapping-neighbor query rows. Each row has its true core, shared neighbor labels, and twelve far stock labels in four projected directions. A recursive median laminar assignment places rows at multiple actual subset depths. The replay checks every literal sphere hit, pair overlaps and exclusive affine separator sign, all up-to-two-label deletion projected convex hull membership, inherited neighbor insertion counts, and actual per-label hit intervals. Arbitrarily rotated stocks are checked by applying the inverse orthogonal coordinates independently.

Three additional true two-ball stocks have one physical side-one cube with eleven inner labels: the two opposite balls share exactly the central label and each has twelve genuine far marks of lacunary radii. Their unit directions have exact rational components from the Pythagorean circle, with near-equator heights as small as order 2^(-40), and gap ratio as large as 2^20. Each ray has three labels so the angular diamond survives every two-label deletion. The replay verifies actual projected hull containment of every cube corner after all these deletions. Independently it computes vertical convex-hull section intervals at common projections by exact enumeration of all one-, two-, and three-label convex combinations for each allowed deletion; this is sufficient for the extrema of a linear height over coefficients with two coordinate and one sum equality. It intersects the section intervals and checks their robust ordering and the actual affine sphere-power differences. The exact counts are in results.json. These controls validate the mechanism; the incidence/strong-net theorems are the preceding analytic arguments.
