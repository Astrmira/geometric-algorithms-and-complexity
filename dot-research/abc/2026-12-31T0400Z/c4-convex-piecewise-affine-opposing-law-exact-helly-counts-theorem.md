# Exact enclosing Helly numbers of positive convex piecewise-affine opposing-axis laws

Let I=[a,b] be a nontrivial compact positive interval and W:I->(0,+infinity) be continuous, convex, piecewise affine with exactly k maximal affine pieces, k>=1. Suppose W strictly increases and W/r strictly decreases, so the prescribed physical semiaxes b(r)=sqrt(W(r)) and a(r)=sqrt(W(r)/r) move in strictly opposing directions. The actual queries are arbitrary translates at allowed parameters S subset I, without independent overall scaling.

**Theorem.**
1. For the full connected scale palette S=I, the exact enclosing Helly number is 4k.
2. Over all nonempty arbitrary allowed palettes S subset I, the maximum exact enclosing Helly number is 6k. It is already attained by a finite palette with exactly two chosen interior parameters from each of the k maximal affine pieces.

Both lower bounds give minimal infeasible physical stocks: every one-point deletion is strictly enclosable by an actual permitted ellipse, but the entire stock cannot fit even closed. Both statements therefore hold for the ordinary open or ordinary closed convention. For k=1 they agree with the preceding general concave opposing-law 4/6 theorem. For finite piecewise-convex slopes they complement the C² strict-curvature result, which has infinite Helly number. A nonconcave piecewise-linear convex kink is NOT by itself enough to infer infinite Helly.

We do not claim this exact factorization for arbitrary nonconvex oscillatory piecewise-linear W; the lower uses globally supporting piece lines of a convex piecewise-affine function. These are enclosing Helly numbers for one common query, not point-hitting or union costs.

## 1. Upper bounds by decomposition and the concave-law Helly theorem

Let the k maximal affine piece intervals be I_j and their affine functions be
    L_j(r)=m_j r+b_j.
The slopes m_j strictly increase with j by convexity and maximality. Every m_j,b_j is positive: positivity of m_j follows from strict increase of W on each nontrivial affine piece, while strict decrease of W/r means b_j>0 on it.

For each affine piece the restricted shape law is positive affine and opposing, thus concave as well. The earlier exact general concave-law Helly theorem applies. If a stock is infeasible over the whole full palette I, it fails over every I_j. Each connected piece can certify failure by at most four stock points, and the union of these certificates of size at most 4k certifies failure over all I. Shared endpoints of consecutive pieces cause no difficulty. For arbitrary S restrict to each S intersect I_j, skipping empty pieces; by the concave arbitrary-palette upper, at most six stock points certify failure over that piece, hence at most 6k over all S. These upper bounds apply to both ordinary conventions.

## 2. Four k lower for the whole continuous parameter interval

Each affine piece function L_j is a global supporting lower line to the convex W; it agrees with W EXACTLY on its maximal affine piece and is strictly lower at interior parameters of other pieces. Choose an interior midpoint c_j and two distinct interior targets
    r_j^-=c_j-d_j, r_j^+=c_j+d_j, d_j>0
inside each piece. There is a strictly positive finite separation margin between any piece line and W at any target belonging to another piece. Choose a common sufficiently small tilt e>0 and form the two lines
    ell_j^-(r)=L_j(r)-e(r-c_j)+delta,
    ell_j^+(r)=L_j(r)+e(r-c_j)+delta.                         (1)
For now set delta=0; it will be a tiny common positive shift at the end. By choosing e small, the slopes m_j±e and intercepts b_j∓e c_j are strictly positive. They may also be chosen with all 2k slopes distinct, since e can be less than half every adjacent slope gap. At each interior target r_j^sigma, the same-sign line stands above W by s_j=e d_j, the opposite sign line stands below W by s_j (before the delta shift), and every line from another piece is still strictly below W with a margin bounded away from zero as e tends to zero.

For each of the 2k lines ell(r)=alpha r+beta, put the two antipodal stock sites
    v=(sqrt(alpha),sqrt(beta)), -v.
Their squared normalized metric length at scale r is exactly ell(r), where ||x||_r²=r x_1²+x_2². The 4k sites are distinct since the 2k positive slopes are distinct.

### A. Once delta>0, full stock cannot fit anywhere along the entire interval

At every r in the j-th piece, W(r)=L_j(r). Hence by (1)
    max(ell_j^-(r),ell_j^+(r))=W(r)+e|r-c_j|+delta>W(r).
That antipodal pair alone is impossible to enclose with any physical center at this prescribed width: the average squared distances of the two endpoints to any center z equals ell(r)+||z||_r²>W(r). Thus the full stock is infeasible even closed at EVERY r in the whole I when delta>0, including piece endpoints and midpoint values. This is a uniform margin delta, not just selected-scale checks.

### B. At delta=0, deletion of one endpoint has a strict witness at its line's associated target

Consider one desired pair from ell_j^sigma, remove either endpoint and let v denote the retained partner. At its target r_j^sigma, set W_*=W(r_j^sigma)>0 and s=s_j>0. Its squared metric norm is E_+=W_*+s. Its same-piece opponent line pair has squared norm E_-=W_*-s>0. All other-piece pairs have squared norm separated strictly below W_* for small e by the chosen finite target margins.

Move the actual ellipse's center along the retained vector by the factor
    t_0=1-sqrt(W_*/E_+).
Then the retained endpoint lies exactly on the boundary with metric distance sqrt(W_*). The maximum metric distance from this center to either endpoint of the same-piece opposite pair is at most
    sqrt(W_*-s) + t_0 sqrt(W_*+s)
       = sqrt(W_*-s)+sqrt(W_*+s)-sqrt(W_*) < sqrt(W_*),
the STRICT inequality following from strict concavity of the square-root function for s>0. This does not require angles between the two vectors to differ substantially. It is precisely why comparing only first-order squared margin values would be insufficient: the second-order concavity yields a positive actual margin even when both line vectors are almost parallel.

The center displacement t_0 sqrt(E_+) tends to zero as e->0. Since the other-piece sites have fixed strict slack at this target, choose e sufficiently small uniformly over the finitely many targets that these sites also remain strictly inside after the displacement. We may then increase t_0 slightly, by a separately chosen positive amount for each target, to move the retained endpoint strictly inside while preserving all other strict margins by continuity. This gives a strict actual ellipse at every one-endpoint deletion, with exactly the target shape and an explicit center displacement. Reflect the center for deleting the opposite endpoint. All such witnesses are finite and can be fixed after the common positive e has been chosen.

### C. Now use one common small positive delta

The stock coordinates in (1) depend continuously on delta near zero while all slopes and intercepts remain positive. Keep each target shape and all its fixed deletion center witnesses from part B. Their strict inclusions persist for sufficiently small common delta>0, by finiteness. At this same positive delta the full stock fails uniformly throughout all of I by part A. Thus every one-point deletion fits a true permitted open ellipse, while the full 4k stock cannot fit closed at ANY parameter in the connected interval. This proves the sharp lower 4k. It also works for k=1 and recovers the exact connected-affine enclosing number.

If the original breakpoints and affine coefficients are rational, choose e,delta rational satisfying the above positive margin conditions, then rationally round the positive vectors and keep their exact negatives as the partner sites. Their uniform full-infeasibility margin delta and the finite strict deletion margins persist by sufficiently fine rounding. No claim of uniform efficient bit length over arbitrarily tiny piece separations is needed for this exact cardinality result.

## 3. Six k lower for some finite allowed palette of the same fixed convex law

Use the same two strict interior targets r_j^-,r_j^+ from each piece, and take S to consist of all these 2k distinct actual parameters. Define this time the near-supporting tilted lines
    f_j^-(r)=L_j(r)+e(r_j^- -r),
    f_j^+(r)=L_j(r)+e(r-r_j^+).
At its own designated target each line agrees EXACTLY with W. At the other target in the same piece it lies strictly below W (the difference is the negative tilt times the distance between targets). At every target in another piece the original supporting line has a positive slack, so a small common e ensures the tilted line remains strictly below W there as well. Take e sufficiently small that all 2k line slopes and intercepts remain positive and all slopes are distinct.

For each of these 2k lines f(r)=alpha r+beta let v=(sqrt(alpha),sqrt(beta)). At its designated target r_* its antipodal pair ±v lies on the boundary of the exact origin-centered physical ellipse W(r_*), whereas it is strictly inside every OTHER target ellipse. We will replace each such pair by a tiny minimally infeasible three-point triangle concentrated around those same two locations at its own target shape.

Normalize that target shape by its axes to the unit disk, and orient the first coordinate direction along its unit-vector image of v. Let T(h) be the flat three-site obstruction
    (-L,0), (L,0), (L-d,h),
    L=1-h²/64, d=h²/(4L), 0<h<1/16.
As in the preceding concave Helly proof, all its pair distances are <2, its positive-barycentric circumcircle radius exceeds 1, and deleting any one point gives a strict unit disk fit with center norm at most h. Rotate this triangle in the normalized coordinates so its base aligns with the unit-vector direction of v, then apply the inverse normalization to obtain an actual physical stock triangle near the original antipodal points ±v. As h tends to zero, its first vertex tends to -v and its other two tend to +v. Its own target ellipse shape cannot enclose the full triangle by ANY center, while each two-point deletion fits strictly at that target shape with center tending to zero as h->0.

Do this for all 2k tilted lines with one sufficiently tiny common positive h. All original signed antipodal sites are distinct (slopes distinct), and each flat triangle has distinct points, so the resulting 6k stock is distinct for small enough h. The strict cross-target inclusion of every original pair into every other target ellipse persists for its substitute triangle, since the stock changes continuously. The small center move needed for a particular two-point deletion from one triangle also tends to zero and thus preserves EVERY other triangle's strict fit at that same target. All of these conditions are finite and simultaneous.

At each allowed target r_* in S the corresponding full three-point triangle is not enclosable even closed at that target scale, hence the entire 6k stock fails at every allowed scale. Removing any one stock point leaves two members of its original triangle, which fit strictly at that triangle's own target scale with a sufficiently small center move; all the other 2k-1 triangles also fit strictly at that same physical shape. Every one-point deletion is therefore feasible. This is the sharp lower 6k for an allowed palette of just 2k fixed physical shapes from the original W law.

For rational law and targets, rational stock controls can be obtained by sufficiently fine rounding after the rotations. For the full-triangle non-enclosure at its target, use its original positive circumcircle barycentric weights: the weighted squared metric variance of the stock about its weighted mean is strictly above the prescribed squared radius. Such an inequality is continuous in the stock coordinates and certifies non-enclosure for arbitrary centers, so sufficiently fine rationalization preserves it. All strict deletion and cross-target inclusion signs likewise persist. These are explicit physical geometric certificates, not just an abstract Helly-type construction.

Combining these lower arguments with §1 proves both exact cardinalities. The constructions for 4k and 6k need not use the same stock; they are sharp worst statements for their respective allowed-palette classes.

## 4. Independent exact rational controls

The companion standard-library Fraction replay constructs fixed positive opposing convex piecewise-affine laws on [1,2] with k=1,2,3,5,8 maximal pieces. For the 4k full-interval stock it verifies rational rounding changes each pair's width line by less than half the chosen uniform positive shift delta, so full infeasibility is established throughout the ENTIRE continuous interval by the supporting-line envelope argument, independent of any sample. It computes rational actual center displacements using exact rational square-root lower bounds and directly verifies every remaining stock residual strictly after each single-site deletion.

For the finite 2k palette and 6k stock it constructs the exact opposing-tilted line bank at all designated interior scales. It substitutes rational approximations of rotated flat triangles around the corresponding diameter endpoints, verifies a strictly positive weighted variance excess at each triangle's own physical scale using the normalized flat triangle's explicit barycentric weights, and independently checks every strict one-deletion fit at its designated actual target shape and rational center. The variance bound certifies failure for any possible enclosing center, not only the particular deletion centers. These checks directly verify physical containment/exclusion and do not presume geometric incidence from the line construction after rounding.

Replay exit 0: full continuous palettes give exact 4,8,12,20,32-site minimal infeasibility controls with 1,572 strict deletion signs; the corresponding finite 2k palettes give 6,12,18,30,48-site minimal infeasibility controls with 3,594 strict deletion signs plus all normalized weighted-variance infeasibility certificates. The largest rounded full-palette coordinate bit length was 82; the largest finite-palette triangle coordinate bit length 223. The analytic proofs hold for arbitrary positive real piece parameters, beyond these rational controls.
