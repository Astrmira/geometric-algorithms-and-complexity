# Deterministic critical low-codegree ball incidence on a fixed parabolic cylinder

**Theorem.** For every sufficiently large N there are N distinct rational sites on the fixed real parabolic cylinder z=y^2 and a family of M distinct genuine open balls with rational centers and rational positive radii, all parameters and sites of O(log N) bit length, such that

* every ball hits exactly k=Theta(log N) labels;
* every pair of distinct labels lies in at most one of these balls (no K_{2,2});
* M=Theta(N/log log N), and the mean number of balls hitting a site is Theta(log N/log log N).

This is an unbounded-degree lower at the true critical k, **not** polynomial average degree, and **not** a strong-net lower of R log R. The same mean-degree order is optimal within the balanced layered digit tiling used here, for arbitrary stock and arbitrary subqueries of its cells under pair codegree one. It therefore supplies both a genuine C2 control and a precise obstruction to pushing this particular mechanism to the remaining C2 target.

Background: Hunter, Milojević, Sudakov and Tomon, *C4-free subgraphs of high degree with geometric applications*, arXiv:2506.23942, Claim 2.7 (https://arxiv.org/abs/2506.23942) construct C4-free 4D halfspace incidence by inscribing axis-parallel ellipses in digit tiling rectangles and randomly deleting close pairs. Below we instead give a deterministic, exact-k, logarithmic-bit realization by actual 3D balls, using a Fibonacci lattice, and independently prove a matching limitation of the layered mechanism. There is no use of an arbitrary 4D halfspace-to-ball transfer.

## 1. Fibonacci lattice: separation and rectangle discrepancy

Let F_0=0,F_1=1,F_2=1,... be Fibonacci numbers. Put n=F_s, a=F_{s-1}, with s large. Use n sites
\[
  p_i=(i/n,(ai\bmod n)/n),\quad 0\le i<n.
\]
They are distinct rational points in [0,1)^2, and all have logarithmic bit length.

Write alpha=(sqrt(5)-1)/2. The usual consecutive convergent bound |alpha-a/n|<1/n^2 follows also directly from F_s alpha-F_{s-1}=(-1)^{s-1} alpha^s and F_s alpha^s<1. For integer h>=1 and nearest integer j to h alpha, its quadratic conjugate alpha'=-1-alpha gives
\[
 (h\alpha-j)(h\alpha'-j)=j^2+hj-h^2\in\mathbb Z\setminus\{0\},
\]
and |h alpha'-j|<=sqrt(5) h+1/2<3h. Thus h||h alpha||>=1/3. For 1<=h<=n/2,
\[
 h||h a/n||\ge 1/3-h^2/n^2\ge1/12.
\]
For n/2<h<n, coprimality (a,n)=1 gives ||ha/n||>=1/n, hence h||ha/n||>=1/2. The actual second-coordinate difference of any two sites whose indices differ by h is at least this circular distance. Their first-coordinate distance is h/n. Therefore the area of their smallest axis-parallel bounding rectangle is at least
\[
                         1/(12n).                    \tag{1}
\]

The lattice additionally has uniform rectangle discrepancy O(log n) in *counts*, with an elementary proof. Any interval of x indices restricts i to one consecutive integer block of length L<=n. Decompose L greedily into Fibonacci lengths F_j (largest possible at each step); at most s pieces suffice because subtraction of F_j leaves less than F_{j-1}, or zero in the small cases. Within any consecutive block of F_j indices, the y rotations by a/n are within circular distance 2/F_j of a shifted uniform lattice of F_j points (use the coprime rotation F_{j-1}/F_j and |a/n-F_{j-1}/F_j|<=2/F_j^2, by the two golden-ratio approximations). The initial rotation phase is the same for both comparisons. A fixed interval of y-count changes only for this shifted uniform lattice's points within 2/F_j of its two endpoints. There are at most 12 such points, even with boundary equalities, and the uniform lattice interval discrepancy is at most 2. The conservative constant 16 bounds each block discrepancy. Thus any axis-parallel rectangle count differs from n times its area by at most 16s+2 (the additional 2 allows the x rank rounding and endpoint conventions). Since F_s>=2^{(s-2)/2}, this is at most 32 log_2 n+34. This derivation uses no probabilistic constructions, discrepancy conjectures, or arithmetic height estimates beyond the displayed algebra.

## 2. The deterministic exact-critical lower

Choose d a growing integer, u=2^{ceil(6 log_2(d+1))}, m=u^d, L=log_2 m (integer). Let n be the least Fibonacci number at least 1024 m L. Then
\[
 1024mL\le n\le2048mL,\quad
 d=\Theta(L/\ln L),\quad u>12n/m
\]
for all large d. The last assertion follows from u growing at least d^6 and L=Theta(d ln d). The lattice of Section 1 has all distinct pair bounding-rectangle areas >1/(um) by (1).

For each layer i=1,...,d use the exact digit tiling of the unit square into m rectangles of width u^{-i}, height u^{-(d-i)}. Use their inscribed axis-parallel ellipses. All widths, heights, centers and semiaxes are dyadic rationals of O(log n) bits. Distinct rectangles of the same layer have disjoint interiors. Two rectangles of layers i<j either have disjoint interiors or intersection area exactly 1/(m u^{j-i})<=1/(um), since the x tiling is nested refining and y tiling is nested coarsening. We only use the strict inscribed interiors and subranges. If two distinct labels were common hits of two different ellipses, their bounding rectangle area would be <=1/(um), contradiction. In particular the whole ellipse family already has pair codegree one, before any thinning.

The central rectangle with half the width and half the height of each tile lies in its inscribed ellipse at normalized Euclidean radius at most sqrt(1/2). Its area is 1/(4m). By Section 1's uniform count discrepancy it contains at least
\[
 n/(4m)-32\log_2 n-34\ge4L
\]
labels for all large d (use log_2 n<=2L). Thus **every** one of the md ellipses has many robust hits, with a fixed geometric margin in its own normalized metric. Take k=L.

We now shrink/perturb each ellipse to a genuine subellipse containing exactly k sites, preserving pair codegree. In its normalized coordinates U=((x-h)/A,(y-t)/B) where A,B are the old semiaxes, choose a small rational center shift Delta of norm <1/64 breaking every equality of squared distances to its n stock labels. For each pair of distinct labels the forbidden equality is a genuine affine line in Delta space. A square grid of L0>n^2 choices per axis in a small square, e.g. side <1/128, contains L0^2 points and each forbidden line hits at most L0; thus there is a shift off all forbidden lines. Grid coordinates can be dyadic of O(log n) bits. The robust hits still have distance <3/4 after the shift. Let the distinct squared distances in increasing order be d_1<...<d_n. Choose rational theta strictly between d_k and min(d_{k+1},(7/8)^2), e.g. the midpoint. It is positive even if d_k=0. The new ellipse |U-Delta|^2<theta contains precisely k labels and is contained in the old ellipse by the strict sum of its radius <7/8 and shift <1/64. All normalized distances, theta, and shifted center coordinates have O(log n) bit length (a bounded number of rational operations on polynomial-size integer numerators and denominators). The family retains md distinct traces: two could not be identical with k>=2 by the common-label-pair contradiction.

We obtain a deterministic module with n=Theta(m L), md=Theta(n/ln L) queries of exact size k=L=Theta(log n), and pair codegree one. Mean degree md k/n=Theta(d)=Theta(log n/log log n).

## 3. Actual 3D balls, with the same strict incidences and logarithmic bits

For each shrunken ellipse, multiply the equation by the old horizontal semiaxis squared to express its strict comparison as
\[
  D(x,y)=(x-h')^2+q(y-t')^2-w<0 ,
\]
where q=A^2/B^2, w=theta A^2>0. The old aspect ratios imply m^{-2}<=q<=m^2. Scale the second data coordinate by a common factor: Y=y/(2m), T=t'/(2m), Q=4m^2 q>=4. Then D(x,y)=(x-h')^2+Q(Y-T)^2-w. All data and test coefficients remain rational with O(log n) bits. There are finitely many strict signs, and their absolute margins are at least n^{-C} for an absolute C because each exact rational value has polynomial-size denominator.

Take a common sufficiently small positive dyadic gamma=n^{-O(1)} and map each site to
\[
 P=(\gamma x,\gamma Y,\gamma^2Y^2)
\]
on z=y^2 in spatial coordinates. For each test choose the actual ball center and squared radius
\[
 C=(\gamma h',\gamma QT,(1-Q)/2),\qquad
 r^2=||C||^2-\gamma^2(h'^2+QT^2-w).
\]
This squared radius is strictly positive: it equals (1-Q)^2/4+gamma^2[(Q^2-Q)T^2+w], with Q>=4. The exact power identity is
\[
 ||P-C||^2-r^2=\gamma^2[D(x,y)+\gamma^2 Y^4].
\]
Choose gamma so that gamma^2Y^4 is below half the minimum original absolute D margin, uniformly on this stock. All old strict labels are preserved. The actual spatial centers and squared radii are of O(log n) bit length. Radius itself may be irrational; approximate each positive sqrt(r^2) by a dyadic rational of O(log n) bits fine enough that its squared-radius error is less than half the remaining absolute ball-power margin. Polynomial size of r and polynomial lower bound on the strict power margin give this precision. The resultant actual balls have rational radii and the same traces.

This transfer works for any finite strict axis-aligned ellipse table of polynomial rational coefficients with a polynomial lower bound on aspect ratios (as here). It is explicitly a 3D parabolic-cylinder construction, not the general invalid rank-five conversion.

For every sufficiently large requested N rather than just the sequence of n modules, use the largest d with n_d<=N. The logarithms of consecutive n_d have ratio tending to one, since log m=d log u=Theta(d log d) and the rounded log u jumps at most a bounded amount at each successor. Thus log n_d=Theta(log N), and log log n_d=Theta(log log N). Take floor(N/n_d) disjoint translated copies of this module at horizontal separations exceeding all radii and center extents of module balls. Translations along x preserve the same cylinder z=y^2. Distances and coordinates stay polynomial in N (the number of copies is <=N). All balls miss other copies. Append the leftover (fewer than n_d) unused rational labels sufficiently far along the cylinder's x axis, with all old balls missing them. The copies supply >=N/2 genuine labels, all with exact same k, and all pair codegrees <=1. M=Theta(N/log log N), mean degree Theta(log N/log log N), both data and queries O(log N) bits. This proves the theorem.

## 4. A matching deterministic upper for this layer mechanism

Fix any integer u>=2, d>=1, m=u^d. In the same d-layer tiling, allow one completely arbitrary true-label subquery per cell, contained in that cell's open interior. Let arbitrary distinct stock of N labels have pair co-degree <=1 in the designated queries. No density, coordinate, or ellipse assumption is needed for the following bound. Assign at most one query layer mark per point per layer, since interiors of cells in one layer are disjoint.

For layers i<j at distance Delta, at most m u^Delta cell pairs have intersecting interiors: each earlier cell meets at most u^Delta later cells. Since two queries can have at most one common label, at most m u^Delta labels hit queries from both these layers. Fix integer B>=1. The number of pairs of layer hits of one point at layer-index distance <=B, summed over points, is at most
\[
 \sum_{\Delta=1}^{\min(B,d-1)}(d-\Delta)m u^\Delta
             \le 2md u^B .
\]
For point p, write its q_p hit layers in increasing order. At least q_p-1 consecutive gaps exist when q_p>0. At most (d-1)/(B+1) are longer than B. Thus at least q_p-1-d/(B+1) are short (possibly a negative lower bound if q_p=0, still valid). Summing and using the preceding count gives total incidence I satisfying
\[
 I/N\le1+\frac{d}{B+1}+\frac{2md u^B}{N}.               \tag{2}
\]
Set K=N/m. If K>=u^2 and floor(log_u K/2)<=d, take B=floor(log_u K/2), so u^B<=sqrt K, d/(B+1)<=2 ln m/ln K, and 2d/sqrt K=O(ln m/ln(2+K)). If K<u^2 use the trivial I/N<=d=ln m/ln u=O(ln m/ln(2+K)) (also when K is bounded or <1). If floor(log_u K/2)>d, then K>m^2; take B=d and note from (2) that I/N=O(1) since m^2d/N=md/K<=d/m. Thus, all regimes,
\[
                   I/N=O\!\left(1+
                    \frac{\ln m}{\ln(2+N/m)}\right).              \tag{3}
\]
At the critical regime N/m=Theta(log N) (ln m=Theta(ln N)) this upper is O(log N/log log N), precisely the order of Sections 1--3. The proof uses the actual assigned digit tiling layers, one query per cell, and exact pair codegree one. It is not an upper on arbitrary axis-parallel ellipses or all true balls on the cylinder, which may have many additional traces. In particular the upper does not settle the free C2 polynomial-average-degree question.

## 5. Exact controls and distinctions

The replay includes three independent rounded-random toy banks with explicit close-pair deletion, inscribed ellipses shrunk to true exact k, all designated label-pair co-degrees verified one, and near-gap layer count (2) checked. This is independent of the deterministic proof above; the banks are small and do not purport to attain the asymptotic degree.

More importantly it includes the actual Fibonacci stock F_22=17711, a=10946, u=16,d=3,m=4096. The minimum over all possible positive index differences of h*min(ah mod n,n-ah mod n) is exactly 6765, larger than n^2/(um). Thus no pair needs deletion. Exact cell and ellipse signs followed by centered strict shrink give 11,230 three-element query traces of pair codegree one, mean degree about 1.9022 (at these toy parameters, unlike the larger-C asymptotic proof, some tiles have fewer than three). It verifies 128 exact rectangle discrepancy controls, maximum error 44769/17711, and all Fibonacci convergent comparisons. Across all four banks it computes exact actual paraboloid ball powers and then dyadically rounded positive radii for sampled true queries (49,438 strict geometric membership checks each), not arbitrary truth tables. It also checks all the actual layer short-gap inequalities. The asymptotic lower uses the deterministic high-C mass and tiny-center tie-break of Section 2, and the same explicitly verified power identity.

The already-known Hunter et al. lower pertains to equal numbers of planar ellipse points and queries (then 4D lifted halfspaces), with log n/log log n mean degree. Here the genuine 3D ball transfer, exact critical log-size uniformity, logarithmic bits on **both** stock and radii, deterministic Fibonacci source, all sufficiently large total sizes, and the matching restricted-family upper are the claimed additions. Even though the mean degree diverges, simple hitting lower from M divided by maximum incidence only gives linear scale; no unsupported R log R net lower or full C2 solution follows.
