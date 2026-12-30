# A3 — optimal global-Delaunay subset total-length price: sharp asymptotic coefficient one

## Result (closes the asymptotic coefficient, not every finite n)

Let P be n strictly convex planar sites in generic Euclidean position. Let U be the minimum **total** Euclidean edge length of any undirected graph strictly navigating every ordered pair of sites, and C the corresponding plane optimum. Let D_sub be the minimum total length under the additional restriction that all purchased edges belong to the full GLOBAL Delaunay triangulation of P; any such subset is plane. Define worst ratios over such stocks as S_n^U=sup D_sub/U, S_n^C=sup D_sub/C. The previous A3-Delaunay-subset-total-linear-loss.md established ceil((n−1)/2) <= S_n^C <= S_n^U <= n−1. We improve to

n−2 sqrt(n)−4 <= S_n^C <= S_n^U <= n−1    for n>=7,

in particular lim_{n→∞} S_n^C/n = lim_{n→∞} S_n^U/n = 1.

The finite-n lower bound is more precisely E−ceil(E/(m+1)) for any integers m>=1, E>=1 and n=E+m+3. The lower bound is a supremum realized by a family for FIXED n as a rational small parameter tends to zero. All strict convexity, uniquely determined Delaunay triangulation, no collinear triples, no cocircular quadruples and all pair distances distinct can be imposed. The cheap comparison graph itself is plane. This closes the leading constant one for the **OPTIMAL SUBSET** of global Delaunay edges, improving the earlier alternating-radius one-target construction, and is separate from the full-Delaunay graph price, residual-cost subtraction, arbitrary interior vertices, or approximate external-query navigation. Exact finite-n S_n remains between the stated bounds.

The upper bound is recalled from A3-Delaunay-full-length-sharp-finite-n.md: a navigating graph is connected (strict progress to a fixed target terminates there), hence costs at least diameter Delta and at least half convex-hull perimeter P_hull (double a spanning tree, shortcut into a tour, and uncross to the convex polygon rim). A Delaunay triangulation has the hull perimeter plus n−3 interior edges each length <=Delta, and itself navigates every ordered site pair by the Voronoi halfplane property. Therefore D_sub<=P_hull+(n−3)Delta<=(n−1)U and similarly for C. The substantial advance here is the matching asymptotic lower bound with an optimally selected Delaunay subset.

## 1. Sawtooth left chain and right-side target chain

Fix m,E. Set

D=K=4m+4,    G=(E+1)D,
y_0=0, h_0=0,
y_i=G+(i−1)D for 1<=i<=E+1,
h_1=KG,
theta_i=2((i−1) mod (m+1)) for 1<=i<=E,
h_{i+1}=h_i+D theta_i,
theta_0=K (the h-slope across the anchor gap),
f_i=y_i²/2−h_i,   k_i=y_i²/2+h_i.

Here y_i,h_i,f_i,k_i are coefficients independent of the small scale. For 1<=j<=m put z_j=2j−1; also z_0=0. Choose

C0=y_{E+1}+K+10,    g_j=C0 z_j−z_j²/2.

For a sufficiently small positive rational epsilon, define actual planar sites

A_i=(epsilon² f_i, epsilon y_i),    0<=i<=E+1,
B_j=(1+epsilon² g_j, epsilon z_j),   0<=j<=m.

Call a=A_0=(0,0), b=B_0=(1,0). The complete stock has E+2 left A sites and m+1 right B sites, hence n=E+m+3. All left sites approach a, all right sites approach b as epsilon→0 for fixed m,E.

The discrete slopes of f and k between consecutive y_i are respectively

(f_{i+1}−f_i)/(y_{i+1}−y_i) = (y_i+y_{i+1})/2−theta_i,
(k_{i+1}−k_i)/(y_{i+1}−y_i) = (y_i+y_{i+1})/2+theta_i.

For i>=1 successive midpoint terms differ by D. Every rise or reset of theta has absolute difference at most 2m<D. Between the anchor secant and the first sawtooth secant the midpoint difference is (G+D)/2>K=|theta_0−theta_1|. Consequently BOTH discrete slope sequences are strictly increasing. This is the geometric flexibility behind the construction: theta can cycle upward until it resets, while both the original chain and its later inversion remain strictly convex.

The B-chain x-coordinate coefficient g(z)=C0 z−z²/2 is strictly concave. Its consecutive secant slopes in z strictly decrease. All y_i and z_j after their respective anchors are strictly positive and individually increasing.

## 2. Strict convexity of the WHOLE stock

For every A vertex choose a supporting slope between its adjacent f-secants (or outside the end secant for an endpoint). The strict increase of the f-secants shows the corresponding line supporting x as a function of y at that vertex has every other A site strictly to its right, except A itself. At actual scale the slope is epsilon times the coefficient slope, so for B sites (x→1,y→0) the supporting inequality is also strict for sufficiently small epsilon; it holds for finitely many pairs. Similarly every B vertex admits a strict right-side supporting line by the strict decrease of g-secants, and all A sites, tending to (0,0), are strictly to its left. Thus all sites are strict extreme vertices of the complete hull. Consecutive A points have their chord as a hull side: the extended secant of a strictly convex discrete x(y) chain puts every other A strictly to its right, and all B are also to the right for small epsilon. Consecutive B points are hull sides by the symmetric argument. The bottom side ab is a hull side since all other y coordinates are positive. The full convex cyclic order is a,b,B_1,...,B_m,A_{E+1},...,A_1. The top joining edge closes these two boundary chains. This reasoning does not assume the absence of other B vertices when checking any left hull edge.

## 3. All fan triangles at b are strictly empty in the FULL stock

Invert about b with b mapped to infinity: w(p)=(p−b)/||p−b||² for p!=b. A circle through b maps to a line; its exterior is the side containing the inversion origin 0, since a circle through b has equation ||p−b||²−2c dot (p−b)=0, and exterior corresponds to 1−2c dot w>0.

For left A_i, using y_i²−2f_i=2h_i gives

||A_i−b||² = 1+2epsilon² h_i+epsilon^4 f_i²,

w_x(A_i) = −1+epsilon² k_i+O(epsilon^4),
w_y(A_i) = epsilon y_i+O(epsilon³).

All coefficients are fixed finite numbers for fixed m,E. Thus the inverted A sites have increasing second coordinate for sufficiently small epsilon, and their consecutive first-coordinate-as-function-of-second secant slopes are

epsilon ((y_i+y_{i+1})/2+theta_i)+O(epsilon³).

These are strictly increasing by Section 1, for sufficiently small positive epsilon. In particular the inverted A chain is strictly convex in this sense. The line through w(A_i),w(A_{i+1}) has every other inverted A site strictly to its right (greater first coordinate than the extrapolated secant at that site's second coordinate); the inversion origin 0 is also to its right because the secant at y=0 tends to −1. The two A_i,A_{i+1} with b are noncollinear for epsilon small, because their vertical gap is order epsilon and b is separated horizontally by approximately one. Therefore every circle of triangle b,A_i,A_{i+1} excludes all other A sites.

Now check **every right target B_j, not merely b or the substock**. For j>=1,

w_x(B_j) = g_j/(z_j²+epsilon² g_j²) = C0/z_j−1/2+O(epsilon²),
w_y(B_j) = z_j/[epsilon(z_j²+epsilon² g_j²)] = 1/(epsilon z_j)+O(epsilon).

The extrapolated line through w(A_i),w(A_{i+1}) at this second coordinate has first coordinate

−1 + ((y_i+y_{i+1})/2+theta_i)/z_j + O(epsilon²).

Subtracting from w_x(B_j) gives

[C0−((y_i+y_{i+1})/2+theta_i)]/z_j+1/2+O(epsilon²)>0,

since C0>max_i y_i+max_i theta_i. Thus every other B_j is strictly on the inversion-origin side, hence strictly outside the actual circle too. The entire fan

{b,A_i,A_{i+1}},  i=0,...,E

consists of strictly empty Delaunay triangles of the WHOLE stock. In generic position all of them belong to the unique full Delaunay triangulation. For interior A_i, 1<=i<=E, both A_{i−1}A_i and A_i A_{i+1} are full-stock hull sides, and the two incident fan triangles share A_i b and already fill its whole polygon interior angle. Consequently its ONLY Delaunay neighbors, including any possible edges to non-fan right-side vertices, are A_{i−1}, A_{i+1}, b. No additional edge can depart A_i through the occupied two triangle wedges without crossing a triangle side (or passing through an existing vertex, excluded in general position). This is a complete neighbor statement in the actual global Delaunay graph, not an assumption about the triangulation of a restricted cluster.

## 4. A long edge forced for nearly every left site

For fixed B_j (including j=0 if needed), the exact squared-distance difference to consecutive A sites has leading term

||A_{i+1}−B_j||²−||A_i−B_j||²
= 2 epsilon² (y_{i+1}−y_i)(theta_i−z_j) + O(epsilon^4).

This follows directly by expanding the two squared distances: the common leading 1 and constant 2g_j cancel, and the order-epsilon² coefficient equals the difference of 2(h_i−z_j y_i). If the sawtooth rises theta_{i−1}=2(j−1) to theta_i=2j, then z_j=2j−1 lies strictly between. The previous edge increment is negative, the next positive, so A_i is strictly closer to B_j than BOTH adjacent left sites. At the same time b is closer to B_j than A_i is, because B_j tends to b and A_i tends to a one unit away.

By Section 3, the only possible improving Delaunay neighbor for the specific ordered row A_i→B_j is b. Thus **every** Delaunay-restricted navigating subgraph must purchase the distinct long edge A_i b for this i. There is one such forced source for each rise of the sawtooth. Among theta_1,...,theta_E, the number of consecutive strict rises is

R = E−ceil(E/(m+1)),

because within each complete or truncated block of length at most m+1 there is one fewer rise than entries and every inter-block step resets. These are between i=2 and E, so counted sources always have both fan triangles and both adjacent hull neighbors, avoiding endpoint exceptions. Hence total D_sub >= sum of those R edge lengths, tending to R as epsilon→0.

## 5. Cheap plane baseline, strict all-ordered navigation

We now show that just one long edge suffices unrestrictedly, even plane. First verify common nearest anchors for the whole opposite clusters. For every nonanchor A_i and every B_j,

||A_i−B_j||²−||a−B_j||²
=2 epsilon²(h_i−z_j y_i)+O(epsilon^4)>0.

Indeed h_i>=K G, y_i<=G+ED<2G, 0<=z_j<=2m−1, and K=4m+4>2(2m−1), so the leading gap is strictly positive. Thus a strictly beats every other left site toward EVERY right target, including b. For every j>=1 and all A_i,

||A_i−B_j||²−||A_i−b||²
=2 epsilon² z_j(C0−y_i)+O(epsilon^4)>0,

because z_j>0 and C0>max_i y_i. Thus b strictly beats every other right site toward EVERY left target.

Buy the consecutive hull path within A, the consecutive hull path within B, all the spokes from a to other A sites and from b to other B sites, plus the single edge ab, suppressing duplicates. This graph is plane: consecutive chain edges and ab are full hull sides; each internal chord family shares its own anchor; the two families have endpoints in disjoint contiguous hull arcs and cannot cross. Every ordered row navigates strictly:
- Within A, take the next consecutive path step toward the target's y-index. The strictly decreasing squared second-coordinate difference is of order epsilon², while the first-coordinate contribution is order epsilon^4. Because y_i are distinct and increasing with fixed finite coefficients, strict improvement holds uniformly for all those finitely many rows when epsilon is small.
- Within B, the same argument uses the distinct increasing z_j.
- From any left nonanchor to any right target, the a spoke strictly improves by the proven common nearest-anchor inequalities. From a itself to any right target, b strictly improves since its distance to the target tends to zero.
- From any right nonanchor toward any left target, the b spoke strictly improves by the second nearest-anchor inequality. From b itself toward any left target, a strictly improves by the same cluster separation.

Hence the graph is a feasible plane baseline for EVERY ordered pair, not merely the forced rows. Its sole intercluster edge ab has length 1. All other finitely many edges join sites in one cluster whose diameter tends to zero. Therefore C<=1+o(1) and U<=C, while both are >=1 by connectivity and the distance between a,b. Combining with Section 4 gives S_n^C>=R and therefore also S_n^U>=R.

## 6. Arbitrary n, rational general position, and the limit

For any n>=7 choose m=floor(sqrt(n)), E=n−m−3>=1, and truncate the sawtooth after exactly E entries. All arguments allowed a truncated last block. Then

R >= E−E/(m+1)−1
  >= n−m−4−n/(m+1)
  > n−2sqrt(n)−4.

Together with n−1 upper bound this proves the stated asymptotic coefficient for every sufficiently large n, not only along a subsequence. For n=E+m+3 the exact integer lower R is retained.

For fixed n, all geometric comparisons used in Sections 2–5 are finitely many STRICT inequalities after epsilon is sufficiently small: original full-stock convexity / hull sides, all fan circumcircle exclusions against all other sites, forced row comparisons against both adjacent rays and b, the complete baseline strict progress tests, etc. Thus there is a nonempty open neighborhood of each sufficiently small rational base stock preserving them. The undesirable equal squared pair distances, collinear triples and cocircular quadruples are finite nonidentically-zero polynomial zero sets in the site coordinates. Avoid them by arbitrarily small rational perturbations, keeping a,b fixed if desired (each degeneracy still a nonzero polynomial when only those two distinct sites are fixed). The hull cyclic order and fan triangles also remain strictly certified, so the same exact full Delaunay neighbor exclusions remain valid. Plane baseline spokes remain plane in the same strict convex order. Let these perturbations tend to zero sufficiently fast along rational epsilon→0. The long and short edge limits, and hence all ratio bounds, persist. No simultaneous global precision uniform in n is required for the supremum.

## 7. Exact independent controls including full triangulation recovery

The replay constructs integer scaled rational coordinates with epsilon=2^(−p), then multiplies by an additional power of two and applies tiny integer jitter (keeping anchors fixed). It accepts a stock only after explicit checks of all strict geometry, every distinct squared distance, every increasing cyclic triple orientation (strict convexity, no collinear triples), and EVERY quadruple incircle determinant nonzero. It explicitly tests each fan triangle's circle against all other sites of the FULL stock, then independently recovers the actual full Delaunay triangulation by enumerating all triples and checking strict empty circles. Every forced source's actual recovered Delaunay neighbor set is exactly {two adjacent left sites,b}; every forced target row has b as its unique improving Delaunay neighbor. The two common-anchor inequalities are checked against all relevant opposite targets, the full baseline EVERY ordered row is checked, and every pair of nonincident baseline edges is checked for proper crossing. Exact lower ratio uses the sum of horizontal lengths of forced edges as lower bound and the sum of baseline Manhattan lengths as upper bound, with no floating point length decisions.

Eleven independent exact banks with n=8,12,20,25,36,49,64,81,120 and finer-scale n=49 at p=48, n=120 at p=64. Each recovers the full actual triangulation, including the largest banks. Totals: 736,368 cyclic triple orientations, 19,228,973 nonzero quadruple incircle determinants, 39,520 full-stock fan-circle comparisons, 9,264,891 independent Delaunay recovery incircle comparisons, 8,570 common-anchor nearest comparisons, 46,204 strict all-ordered baseline rows, 67,194 baseline noncrossing pairs and 1,272 forced-neighbor comparisons. All pass. At n=49,m=6 there are 34 rigorously forced long edges and p=48 ratio lower >33.99999999 from exact rational length bounds. At n=120,m=10 there are 97 forced long edges and p=64 ratio lower >96.99999999999. These controls verify the actual finite stocks and the approach toward the explicit R, not numerically infer the asymptotic limit.

Files: A3-Delaunay-subset-leading-constant-sharp-replay.js and compact -data-1.json, -data-2.json, -data-3.json arrays; concatenate under "cases" to match deterministic Node output. This package supersedes the earlier lower coefficient 1/2 for this specific total-price subset problem, retaining its exact finite-n construction as a simpler special case. It does not supersede the unrelated forced-edge-subtracted residual bounds.
