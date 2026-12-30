# Bit-free projected order through simplicial partitions

This extends the metric color-ball hypothesis in our previous `c2_projected_order_without_bit_depth` by arbitrary fixed convex cells. It gives a new combinatorial localization alternative without any near-neighbor scale, angular aperture, height margin, finite bit depth or curvature assumption.

## 1. Arbitrary convex cells

Let M distinct marked columns on N stock labels in R^3 satisfy the three hypotheses below. The marks of each column have size K (sampled repetitions allowed), indexed by colors g. Each color has one fixed nonempty compact convex cell C_g in the projection plane R^2.

* Each ordered pair I,J of distinct columns has at most eta K of I's marks belonging to J.
* The projection of a color-g mark is in C_g. Every affine line touches at most eta K of the cells, counting colors with multiplicity. Here "touches" includes every intersection with the closed cell.
* The exclusive point sets of every pair of columns are strictly affine separable in R^3.

For 0<eta<1/100 the previous bit-free order argument gives
\[
 \log_2 M\le
 \frac{\log_2 N+h_2(20\eta)+\log_2\lceil8/\eta\rceil}
 {1-h_2(20\eta)}.
\]
Indeed choose a representative anywhere in each C_g. Any closed halfplane through a planar centerpoint o of the K representatives has at least K/3 representatives. Remove the <=eta K cells touching the boundary line; the retained represented cells lie in that strict side, by convexity. Deleting any additional <=2eta K colors still leaves at least one on each strict side of every line through o. Thus the convex hull of each allowed remaining mark projection contains o in its interior. The vertical intervals of the mark convex hulls after <=eta K deletions have pairwise intersection (combine the two deletions), hence common intersection, yielding one common projected point (o,T_I) for each column I. The pairwise exclusive separator is nonvertical and has value strictly between the corresponding T_I,T_J. Therefore the T_I are distinctly ordered, as in the earlier proof.

For any I<J<K the difference of the two adjacent affine separator heights is strictly positive at all available exclusive marks of J except <=2eta K deleted colors. Its zero line meets at most eta K cells. On every remaining cell its sign is constant and strict, again by convexity. This supplies precisely the <=3eta K exceptions in Sections 3--4 of the old proof. The rank-balanced splitting, the four middle/end affine differences, posterior side predictor and entropy chain rule are unchanged. They depend neither on cell diameters nor on distance of the zero line from marks. Use the same numerical error bound <=20eta. This proves the assertion.

True distinct strict open ball traces satisfy the exclusive affine separation: subtract their two squared powers, cancelling the common ||p||^2 term. Closed ball traces similarly give strict separation on exclusive labels.

## 2. Sampling and cell-code bound

Let the original family consist of k-element true ball traces, with every pair of different stock labels co-occurring in at most lambda traces, and k tending to infinity (especially k asymptotic to log N). Fix a partition of the projected stock into at most r disjoint label classes, each assigned a compact triangle containing its projections. The triangles are allowed to overlap. Suppose each class has at most s labels.

Fix c,eta>0, with eta as above. Call a column dispersed if it has a subset S_I of at least ck labels such that *every* affine line touches the cells of at most eta |S_I|/4 of these labels. Count membership by the label's assigned class, not by any other triangles containing its projection.

Thin the dispersed columns into O_{c,eta}(1+lambda) color classes so that within each any two have overlap at most eta ck/4. In fact for a fixed I, every offending J accounts for at least a constant times (eta ck)^2 pairs in I, whereas summing all co-occurrences of the pairs in I costs at most lambda binom(k,2). This bounds the maximum degree in the offending-pair graph by O(lambda/(eta c)^2), provided k is large enough depending on the fixed constants. Greedy coloring suffices.

In each class, for each dispersed column choose its S_I and sample an ordered K-tuple of marks in it, repetitions allowed. A constant K=K(c,eta) suffices to guarantee simultaneously:

* for all other columns J in this class, at most eta K marks of I belong to J;
* for every affine line, at most eta K of the marked cells are touched.

To see this, the class of ball trace intersections with S_I has absolute bounded VC dimension (via the paraboloid lift). The class of line-touching-cell tests on S_I also has absolute bounded VC dimension: on m assigned triangles, the touch condition is that min and max of the affine function on their three vertices straddle zero. All these vertex signs are parametrized by the arrangement of at most 3m homogeneous hyperplanes in 3-dimensional coefficient space, with O(m^3) or better many sign patterns, including zeros. Allowing repeated class assignments only reduces this count. The union of the two classes consequently has bounded VC dimension. The standard absolute uniform-approximation theorem on a finite set gives a sample of constant size with error <=eta/4 in both classes, independent of N,M,r. The pair overlap thinning and dispersion assumptions each give original proportions <=eta/4. The sample can be chosen separately for every I, since all tests to approximate are fixed before sampling.

Partition these columns by the ordered list of K cell IDs. There are at most r^K groups. Within one group apply Section 1 using the same cells for each color. The mark stock of this group contains at most Ks labels (only its listed assigned classes). Set q_eta=1/[1-h_2(20eta)]. With the original thin-color factor, this proves the fully metric-free bound
\[
 M_{\rm dispersed}\le C_{c,\eta}(1+\lambda) r^K
            \min\{N,Ks\}^{q_\eta}.                    \tag{1}
\]
No conclusion about nondispersed columns follows from (1) alone.

## 3. A necessary arbitrary-precision localization theorem

**Theorem.** Fix constants D>0 and 0<c<1, and let the low pair codegree satisfy lambda=N^{o(1)}. For any family of k-element genuine ball traces with k asymptotic to log N and M>=N^{1+D}, there is a constant delta>0 depending only on D,c such that the following holds, independent of all coordinate and query magnitude. Fix any projection plane and construct a balanced planar simplicial partition with r asymptotic to N^delta classes of size O(N/r), as below. Except at most N^{1+D/2} of the columns (for all sufficiently large N), at least (1-c)k of the marks of each column lie in the union of a **constant** number of zones of affine lines in the projected partition. Each such zone comprises O(sqrt(r)) assigned classes, total stock at most O(N/sqrt(r))=O(N^{1-delta/2}). The line zones and their lines can vary with the column. The stock partition is common to all columns.

Use the planar simplicial partition theorem (J. Matoušek, *Efficient partition trees*, Discrete Comput. Geom. 8, 315--334 (1992), Partition Theorem, https://doi.org/10.1007/BF02293051). For a projected stock of N distinct points in general position it supplies classes of sizes s0..2s0, s0=floor(N/r0) with r0 asymptotic to N^delta, each covered by a closed triangle, and every line crosses O(sqrt(r0)) of the triangles. In the paper crossing means meeting a simplex not contained in the line. Since every class has at least 3 points and the projections are in general position, no triangle is contained in a line, so the bound is also on all touches. Number of classes r is O(r0), upper size s=2s0. The resulting assigned line zone therefore has O(N/sqrt(r0)) stock labels.

For degenerate stock and projection, all the finitely many given true ball traces can first be made strict by individual small radius threshold changes on their witnesses. Then perturb original coordinates arbitrarily little to obtain generic projections, preserving every strict label incidence simultaneously. Work with that perturbed geometry; the theorem's zones are assigned label groups of this perturbation. This step does not assert that the original degenerate stock has a nondegenerate geometric partition; the label sets and all their incidences remain exactly original.

Choose eta tiny enough that q_eta<1+D/8 (and less than 1+D/8 if D is large also possible). Then choose delta>0 small enough that delta K<D/8 and delta<1/4. Equation (1) bounds the dispersed columns by N^{1+D/2} for all large N, absorbing constants and lambda=N^{o(1)}. Now any remaining column has **no** subset of >=ck labels satisfying dispersion. Start with all k labels. For as long as >=ck remain, find a line whose zone contains >eta/4 of the remaining marks and remove all these marks. At every step this is possible precisely because the current subset is not dispersed. After at most
\[
 1+\left\lceil\frac{\ln(1/c)}{-\ln(1-\eta/4)}\right\rceil
\]
steps the remaining mass is <ck. This supplies the union of the claimed constant number of line zones, each with the common low stock occupancy. Taking any finite list of projection partitions gives the same conclusion simultaneously for all except the sum of their exceptional counts; the count is uniform for arbitrary chosen partitions meeting the hypotheses. Even polynomially many choices of exponent <D/4 are permissible by this sum bound.

Thus a polynomial-average-degree low-codegree counterexample, if one exists, must repeatedly concentrate its hits into projection zones containing a polynomially vanishing fraction of stock. This is not the metric angular concentration of main 11-concentration (which assumes bits), nor the earlier *scale-comparable* centered-disk theorem: it uses no distances or cutoffs at all. It still does not preclude concentration in these zones. In particular, the union of simplicial cells touched by a line need not itself be a thin Euclidean strip, and the collections for different lines can overlap heavily. No claim of an unrestricted C2 resolution is made. The remaining challenge is to combine these label-localization zones with true ball geometry, e.g. by independent projections, adaptive cells or a new multiplicity charge.

## 4. Exact controls

The companion replay uses actual 3D balls, with 256 projected triangle cells whose centers have exponentially different scales. At x_i=16^(i+1), y_i=x_i^2, each triangle lies in [15x_i/16,17x_i/16] x [15y_i/16,17y_i/16], and contains its center. Between any point in earlier cell i and any point in later cell j the slope lies strictly in (x_j/2,2x_j), as follows from the endpoint box bounds and x_j>=16x_i. Thus any three cells have no collinear transversal (the consecutive slopes are strictly increasing). The replay also independently checks these inequalities on all vertex pairs, which imply them on all cell pairs by bilinearity. Every line touches at most two cells.

Take a common radius R=64 y_max, centers on the vertical z-axis with separation 3R/2, and private marks at the centers' heights, one per projected cell except for distinct shared-neighbor colors. Shared marks are halfway in height between two neighboring centers; their projection is a cell center, so they belong to exactly those two balls. Private projections cycle among the three vertices of their assigned triangle. R dominates all projection norms. All marks in each column have distinct colors, pair overlap is at most one. The exact replay checks all 146,904 ball-power signs, all 276 column-pair overlaps, and 293,760 vertex-pair slope inequalities.

This physical stock meets Section 1's cell-touch condition with eta=1/128, yet cannot meet the earlier uniform metric-ball condition on the same colors: the last color has actual marks separated vertically in projection by y_max/8, forcing common epsilon>=y_max/16. All marks in the first 255 colors have |y|<=17y_max/(16*256). Any possible metric centers within epsilon of these marks lie within distance <4epsilon of the horizontal axis, so any rho>4epsilon captures at least those 255 centers in its strip, violating the <=eta K condition. This is a control for the strict enlargement of the order lemma, not a high-degree counterexample or evidence that every family is dispersed.
