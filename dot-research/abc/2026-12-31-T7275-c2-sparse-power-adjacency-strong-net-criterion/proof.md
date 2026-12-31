# C2 (and C1 threshold control): strong nets from sparse true power-cell adjacency

This is a deterministic new criterion using the **actual** power diagram of the allowed ball queries, not a diagram of stock points or abstract separators. It follows from robust hit hulls and a facet-neighbor charging argument. A maximum adjacency density measured only on query subfamilies of size O(R) is sufficient. The proof covers variable-size heavy traces without shrinking any of the original balls.

## 1. Criterion

Let Q be any repertoire of ordinary open three-dimensional balls (finite or infinite). For a finite subfamily of distinct geometric balls B_i with actual affine scores
\[
      l_i(x)=2c_i\cdot x+r_i^2-\|c_i\|^2 ,
             \qquad F_i(x)=l_i(x)-\|x\|^2 ,
\tag{1}
\]
define its closed power cell P_i={x:l_i(x)>=l_j(x) for all j}. Require the strict cell {x:l_i(x)>l_j(x) for all j≠i} to be nonempty for each ball of the subfamily. Its facet-neighbor graph E has an edge ij when the two full-dimensional cells share a two-dimensional face (a facet); ties on lower-dimensional faces alone are not counted.

Define a nondecreasing density bound
\[
 D(s)=\max\left(1,\sup\left\{\frac{|E|}{m}:
       \begin{array}{l}
       1\le m\le s,\ {\rm a\ finite\ subfamily\ of\ distinct\
       allowed\ balls},\\
       {\rm all\ its\ strict\ power\ cells\ nonempty}
       \end{array}\right\}\right),
\tag{2}
\]
with empty supremum omitted. It is enough to use any valid nondecreasing upper bound in (2). In particular this condition does not count empty or lower-dimensional cells as vertices with purported facets.

For N distinct arbitrary real stock points and threshold k (1<=k<=N), let R=N/k and take the primal strong-net problem for all actual allowed-ball traces with at least k hits. Then
\[
 \boxed{\quad
        \tau_k\ \le C R\,D(\lceil3R\rceil)
                             \ln(2+D(\lceil3R\rceil)) .
        \quad}                                                 \tag{3}
\]
Here C is absolute for three-dimensional balls. We may also take the usual generic O(R ln(2+R)) bound and N. In particular a uniform linear bound on the number of facet adjacencies across all such query subfamilies implies a linear strong net, independently of stock coordinates, radius scales, and query precision. If D(s)=o(ln s/ln ln s), the strong-net cost is o(R ln R) uniformly as R->infinity.

For a particular stock and k, one may define D in (2) only over the chosen actual witness ball for each distinct heavy row, rather than the entire possible repertoire. A hitting set of those distinct rows is the desired hitting set regardless of which actual representative ball was chosen. Thus any family attaining >=cR ln R must, for every choice of such representatives, have a subfamily of at most ceil(3R) actual heavy balls, with nonempty strict power cells and adjacency density Omega_c(ln R/ln ln R). The property is a necessary geometric obstruction to a full logarithmic lower bound, not an assertion that all unrestricted ball families have sparse power diagrams.

## 2. Facets correspond to unique true neighbors; deletion preserves edges

We record the exact geometric degeneracy details. With every strict cell nonempty, the affine functions l_i are distinct and each P_i is full-dimensional. It is the intersection of finitely many affine halfspaces l_i>=l_j. A full-dimensional proper polyhedron is the intersection of the inequalities defining its facets: remove redundant defining inequalities, and any remaining inequality defines a facet. Thus any point outside P_i violates at least one facet inequality, and any point on its boundary has at least one active facet inequality. The case P_i=R^3 has no facets or outside/boundary points.

Consider one facet of P_i, in the hyperplane g(x)=0, where the affine g is oriented so g<=0 on P_i. At a point in the relative interior of the facet avoiding all equality hyperplanes not containing the facet, every other tied function must be l_j=l_i+alpha_j g for a constant alpha_j>0. Indeed its difference vanishes identically on the facet's affine span, it cannot be identically zero on all space (the distinct functions have strict cells), and its sign on the full-dimensional interior side fixes the coefficient positive.

There must be at least one such defining j. If several are tied identically on this facet, take a largest alpha_j. A row with smaller alpha never wins strictly anywhere: on g<0 it loses to i, on g>0 to the largest-coefficient row, and on g=0 it ties. Two equal largest coefficients would be identical functions. Both situations contradict nonempty strict cells of all rows. Hence there is exactly one j tied throughout the facet. At a suitable relative interior point only i and j are tied and dominate all other functions strictly. A sufficiently small move to the g>0 side makes j the strict maximum, proving that P_j really shares this facet with P_i. This argument excludes apparent facet neighbors with empty power cells and handles higher-codimension multiple ties without counting them as additional facets.

Moreover each such neighbor edge persists whenever other rows are deleted and i,j are retained. Their chosen two-way strict dominance at a relative interior facet point still holds against all retained rows, and the adjacent cells remain full-dimensional (a previous strict interior point is still strict). Consequently the adjacency **induced subgraph** on any subset of vertices is a subgraph of the actual new power diagram adjacency of that subset. We will use this to apply (2) to weighted size classes of vertices.

## 3. Facet-neighbor charging for actual physical hit sets

Take any finite bank of actual row traces I_i on the same physical stock, such that a genuine representative ball for each has a nonempty strict power cell. Denote their row sizes by s_i. Assign each physical stock label p to one winner of the affine powers at p, breaking ties arbitrarily but once. The winner is also a winner of the true squared powers F by (1). Let n_i be the number of physical labels owned by i, including any labels not hit by its ball if its score is maximum but nonpositive. Then sum_i n_i=N.

Suppose p is an actual hit of row I_i but is not owned by i. If p is outside P_i, it violates a facet inequality l_i>=l_j for some actual facet neighbor j by §2. Therefore F_j(p)>F_i(p)>0 and p is an actual hit of J as well. If p lies in P_i, it cannot be in the strict cell because its owner would then necessarily be i. It is on the boundary, and an active facet gives an actual neighbor j with F_j(p)=F_i(p)>0. This covers equality and multiple-cell boundary ties without assuming the chosen owner itself shares a facet. In either case charge p to some actual adjacent neighbor that also hits p. Hence
\[
               s_i\le n_i+\sum_{j\sim i}|I_i\cap I_j|,
       \qquad
               \sum_i s_i\le N+2\sum_{\{i,j\}\in E}|I_i\cap I_j| .
\tag{4}
\]
Only genuine physical cohit labels are charged. No approximate cell or approximate trace is substituted. This is a useful stand-alone inequality.

The need for nonempty strict cells is not restrictive in the following packing: if |I_i intersect I_j|<=zeta min(s_i,s_j) for all distinct rows, zeta<1/4, let t_i=floor(zeta s_i). The robust core K_{t_i}(I_i) from c2_hard_tail_robust_power_cells is nonempty by Helly because 4t_i<s_i, and lies in the strict score-difference halfspace against every other row (delete its shared hits). Thus P_i has a strict interior point. This is valid for degenerate hit convex hulls, or t_i=0, and even when row sizes differ.

## 4. Size-ordered relative packing, no trace trimming

Fix s_0=ceil(3R), D_0=D(s_0)>=1, and choose
\[
                              \zeta=1/(8D_0).
\tag{5}
\]
There are only finitely many distinct actual heavy trace sets on P. Choose an actual allowed representative ball for each if necessary, and process them by nondecreasing true cardinalities. Keep a row I unless an already kept row A has
\[
                                |I\cap A|>\zeta |A| .
\tag{6}
\]
Because earlier rows are no larger than I, every pair of kept rows has overlap at most zeta times the smaller of their two actual sizes. The rule intentionally uses the **actual size of the earlier row**, not just the threshold k; this is what permits a constant-relative-size repair even for very large kept rows. There is no shrinking of balls to size k, so any restriction of the allowed query repertoire is preserved.

Take any prefix of the kept list of length at most s_0, with actual sizes s_i. Its robust cores ensure every strict power cell is nonempty, as in §3. Write E for its actual power graph. For u>=0, restrict to vertices of sizes >=u. By the edge persistence in §2 its induced edge count is at most D_0 times its vertex count, using (2) on the corresponding actual subfamily of at most s_0 balls. The elementary layer-cake identity now gives
\[
 \begin{aligned}
    \sum_{\{i,j\}\in E}\min(s_i,s_j)
       &=\int_0^\infty
             |\{ij\in E:s_i\ge u,\ s_j\ge u\}|\,du\\
       &\le D_0\int_0^\infty|\{i:s_i\ge u\}|\,du
        =D_0\sum_i s_i .
 \end{aligned}                                                 \tag{7}
\]
Combining the relative overlap premise, (4), (5) and (7),
\[
         \sum_i s_i\le N+2\zeta D_0\sum_i s_i
                          \le N+\tfrac14\sum_i s_i ,
        \qquad \sum_i s_i\le\tfrac43 N .                        \tag{8}
\]
A prefix of length s_0 is impossible because each of its rows has s_i>=k and s_0 k>=3N. Hence the entire kept bank has fewer than s_0 members, (8) applies to it, and it contains at most 4R/3 rows. The proof works at small k as well: if the overlap threshold is less than one, kept rows are disjoint in physical labels and their t_i=0 robust hulls still give strict cells.

## 5. Repair all unkept rows at constant relative threshold per kept stock

On each kept actual stock A, choose a generic strong VC epsilon-net for true allowed-ball restrictions at relative threshold zeta. Three-dimensional ball traces have constant VC dimension, so its size is O(zeta^{-1} ln(2+1/zeta)), or all of A if smaller. This cost is independent of |A| even when |A| is far larger than the original requested threshold k. The net also hits the kept row itself. Every skipped row I intersected some earlier kept A in >zeta|A| true actual labels by (6), and is therefore hit by that A-net. Unioning these nets over at most 4R/3 kept rows proves (3) with (5).

Thus the weight and cardinality charging are on the actual variable-size bank; we have not assumed that the allowed shapes are closed under shrinking, retiming or repairing their geometric realization. D_0 can be taken on the chosen actual heavy representatives for this one stock, since every ball in the packing and every deleted-row subfamily is drawn from those same representatives. For a lower bound >=cR ln R, rearranging (3) gives D_0 ln(2+D_0)>=constant(c) ln R. If D_0<ln R then ln(2+D_0)=O(ln ln R); otherwise the desired density lower bound is immediate. The supremum in (2) over the finite representative bank is attained. This proves the announced dense strict-cell subfamily necessity of size at most ceil(3R).

## 6. Natural query geometries and a hard-law edge-density corroboration

If the true parameter vectors v_i=(2c_i,r_i²-||c_i||²) lie in any one affine subspace of dimension at most three, every row with strict cell is an exposed vertex of their convex hull (maximize v dot(x,1) at a strict interior point). A facet-neighbor edge, at the two-way tie point of §2, exposes exactly the line segment of those two distinct vertices, so is an actual edge of their convex hull. A convex polytope of affine dimension at most three has a planar 1-skeleton with at most 3m-6 edges for m>=3 in the three-dimensional case (lower dimensions have the corresponding smaller bound). Thus D(s)<=3 up to harmless small-size conventions, and (3) gives a linear net. This includes:
- arbitrary allowed radii with centers in an affine physical plane;
- all balls with a fixed power value at one real point (not merely a common interior point), since that is an affine equation on v;
- common-radius balls with centers on one sphere, since r²-||c||² is then an affine function of c after expanding the center-sphere equation.
These particular low-rank geometries can also have direct elementary linear-net proofs; the new criterion applies to any repertoire with sparse power adjacency, including full affine dimension four as long as the graph density hypothesis holds.

As a complementary law statement at logarithmic threshold, suppose actual k~ln N rows carry an exponential overlap tail as in c2_hard_tail_robust_power_cells. Draw m=ceil(N(ln N)^d) independent rows for any fixed d>=0. Take t=ceil(A ln ln N) with fixed A large enough (ell A>C+d+2 in the tail notation). Conditional on any occurrence, the probability some other occurrence shares >t labels is bounded by m N^{-1}(ln N)^C e^{-ell(t+1)}=o(1). Remove every occurrence having such a neighbor, including duplicates (t<k). Some realization leaves m'=(1-o(1))m actual distinct rows with all overlaps <=t. For all large N, k>4t, so all strict power cells are nonempty by (3) of the robust core packet. Inequality (4) now gives their actual facet graph
\[
                      |E|\ge\frac{m'k-N}{2t}
                              =\Omega\!\left(
                                  \frac{m'\ln N}{\ln\ln N}\right).
\tag{9}
\]
This is a second, directly geometric density necessity for a hard logarithmic-threshold law. It does not need an assumed D(s), and corroborates the order appearing in (3)'s converse. The deterministic criterion above is stronger for arbitrary thresholds and avoids any law construction.

The conclusion concerns face adjacency of actual whole query power diagrams, not shallow cell count alone or arbitrary graph drawing of incidences. It does not assert all three-dimensional ball repertoires are sparse: weighted power diagrams in 3D may have quadratically many adjacencies. Nor does a dense diagram itself force large strong nets.


## 7. Weighted stock and the still weaker productive-edge density

All deterministic bounds above hold for a stock of positive arbitrary real weights w_p, total W, weighted heavy threshold r<=W and R=W/r, measuring cost in the number of selected labels. Write s_i for the true weight of the row and all overlaps below in physical-label weight. The size-ordered greedy rule uses this s_i and the same fixed zeta. For a kept row, define its robust core by intersecting the convex hulls left after deleting any subset of row weight <=zeta s_i. The family is finite, and any four deleted subsets together have weight <=4zeta s_i<s_i, hence some positive-weight label remains. Helly again gives a nonempty core and strict power cell: in each comparison delete exactly the shared labels of total weight <=zeta s_i. The owner and facet-neighbor charges in (4) simply carry each actual label's full weight, with sum of owned weights W. The layer-cake identity (7) works with the real sizes s_i, and (8) becomes sum_i s_i<=4W/3. Thus the kept pack contains <=4R/3 rows, and weighted VC nets on the earlier smaller representatives at relative weight zeta complete the same proof. A weighted epsilon-net follows by the usual finite rational replication argument, preserving the actual finite strictified query traces (possible boundary misses can first be made strict without losing any open hits). We need not shrink queries in the packing or power diagram itself; the replication is only the measure-theoretic application of the generic VC bound to each fixed representative stock. Extreme weights cause no difficulty: one may always select a heavier label itself, or choose all labels if fewer than the bound.

For a given stock and allowed actual representatives there is an even weaker sufficient hypothesis than (2). In a power diagram call a facet edge **productive** if its two actual row traces share at least one physical hit on the stock (equivalently positive weight for positive-weight stocks). Define D^+(s) by the same supremum on <=s actual representative balls with nonempty strict cells, counting only productive facet edges per row. Then the entire theorem, including the inverse density lower bound, holds with D^+(ceil(3R)) in place of D(ceil(3R)).

Indeed zero-overlap facet edges contribute zero to the exact charge (4), and every neighbor charged there genuinely hits the physical label, hence is productive. If a productive edge survives deletion of other query rows via the facet argument in §2, its actual row intersection on the fixed original stock is unchanged, so it remains productive. The induced-subgraph and weighted layer-cake step (7) therefore applies verbatim to these weaker edge counts. Likewise the hard-law sample lower bound (9) is a lower bound already on the number of productive true facet adjacencies, since the sum in (4) can be restricted to them. In particular a dense abstract power diagram alone is not sufficient even as a necessary diagnostic; the dense part relevant to this test must carry actual cohit labels of the specified stock.

The bound is therefore usable in two ways: a repertoire-wide sparse power adjacency giving universal (possibly weighted) strong-net bounds, or a stock-specific sparse **productive** adjacency giving a weaker sufficient condition without requiring geometry-wide sparsity. None of these arguments asserts this condition holds for all unrestricted three-dimensional ball families.


Exact integer Fourier–Motzkin geometry replay computes strict cells and facet adjacency directly from true ball powers. Three 3D cube-center banks give 12, 19, 19 actual edges (the equal-radius cospherical bank has exactly the cube edges), 560 unconditional subfamily facet-persistence checks, 3,881 outside-cell and 303 boundary-tie actual cohit charges across the banks. A third proportional score with an empty strict cell is explicitly excluded; the remaining two true cells have one facet. The variable-size coplanar-center physical test has 2,456 sites, 346 genuine heavy rows at threshold 20, and a greedy pack of 27 rows, including two 126-label representatives. Its exact graph has 55 edges but only one productive edge (a true cohit boundary charge); the edge-min sum 1,854 equals the exact size-layer integral, and all 319 skipped actual rows satisfy the earlier relative-overlap condition, including one with a kept representative much larger than k. The weighted variant uses total physical stock weight 1,009,815, 22 actual packed rows, 46 facet edges of which nine productive, 18 weighted neighbor charges, and hits all 346 actual original weighted-heavy rows by finite relative repair. These are exact interface controls, not finite evidence of the asymptotic sharpness or a hard-law realization.
