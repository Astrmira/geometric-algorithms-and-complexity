# All ellipsoids on sufficiently lacunary radial combs: at most d−1 angular exceptions

This extends the ordered-hemisphere radial-comb analysis from ordinary balls to arbitrary positive-definite ellipsoids, including freely varying orientation and unbounded condition number. In particular, the planar model gives a genuine linear strong-net class for **all** ellipses, rather than just a fixed metric or restricted aspect palette. It is a special sufficiently lacunary stock family, not the unresolved arbitrary planar C4 primal problem.

## 1. Forward transfer for all actual ellipsoids

Fix finitely many nonzero directions d_i in R^d, every d-tuple linearly independent (handle fewer than d labels trivially). Let M=max ||d_i||. The stock is

    P={0} union {rho_i d_i : rho_i=lambda^i, 1<=i<=n}.

Choose lambda>0 sufficiently small depending only on this finite direction stock. An open ellipsoid avoiding anchor zero has power function F(x)=D+B dot x+x^T Q x, where Q is positive definite, D>=0. Normalize the power function by dividing by the maximum eigenvalue of Q, so lambda_max(Q)=1. If B=0 there are no hits. Otherwise g=B/||B||.

There is a uniform eta>0 such that for every unit vector u, at most d-1 directions have |u dot d_i|<eta: for every d-tuple invertibility gives a positive minimum over the unit sphere of the maximum absolute dot product, and there are finitely many tuples. Take u a unit maximum-eigenvalue vector of the normalized Q, and let E be the exceptional indices. For every i outside E,

    eta² <= d_i^T Q d_i <= M²,

and |E|<=d-1, uniformly over all ellipsoid shapes and orientations.

Let H be the actual hit set of nonanchor labels, H0=H minus E. If H0 is nonempty, let a,b be its first and last indices and I=[a,b]. At every hit g dot d_i<0. The two nonexceptional hit endpoints imply

    D/(rho_b ||B||)<M,
    rho_a/||B||<M/eta².

For a<i<b, rho_i>=rho_b/lambda and rho_i<=lambda rho_a. Therefore for a missed nonexceptional interior index,

    g dot d_i >= - C lambda,             C=M+M³/eta²,

by dividing its weak nonnegative actual power by rho_i||B||. In the signed direction bank on I minus E, use d_i for i in H0 and -d_i for the remaining indices. Then every dot product with g is at most C lambda: true hits are strictly negative, misses have the preceding small upper bound after sign reversal. Both endpoints are hits.

For any finite signed subbank of the generic directions, weak feasibility by a nonzero vector is equivalent to strict feasibility: all zero-dot vectors lie among at most d-1 independent directions, and a perturbation vector can have strictly negative dot product with them while a sufficiently small step preserves the previous strict negative signs. If a mask has no strict representative on its interval minus E, then on the compact unit sphere the maximum dot product of its signed bank is strictly positive everywhere; its minimum is a positive delta. There are finitely many I, exceptional sets of size at most d-1, and masks, so take their minimum positive delta. Choose lambda so that C lambda is smaller. The preceding actual signed bank estimate rules out every nonrepresentable mask. If no such masks exist, the choice is unnecessary.

Consequently H0 is exactly the strict origin-hemisphere trace on I minus E, for some actual direction vector g' (not necessarily the original ellipsoid's g). Apply that hemisphere on the whole interval I. The resulting ordered hemisphere mask T differs from H only on E, even if an exceptional hit lies outside I. Thus

    |H symmetric_difference T| <= d-1.

If H0 is empty, H has at most d-1 labels and the same assertion follows by choosing the empty interval. The singleton interval case is immediate. This proves a uniform transfer for every ellipsoid, with no lower bound on its smallest eigenvalue, no fixed witness family and no general-position assumption on the ellipse itself. For open or closed membership conventions one may respectively decrease or increase the radius slightly to make the finite trace strict, preserving nonanchor misses/hits; a boundary anchor under open membership has D=0 and is already included in the proof.

## 2. Fixed axes: exact trace identity, no exceptions

If all Q are diagonal in one fixed coordinate frame and every d_i has every coordinate nonzero in that frame, then normalization lambda_max(Q)=1 gives the stronger uniform bound

    d_i^T Q d_i >= min_j (d_i)_j² >0

over the entire diagonal metric family. Thus the preceding proof works with E empty (replace eta² by the finite positive minimum). Every actual ellipsoid trace avoiding the anchor is exactly an interval intersected with a strict origin hemisphere on the angular directions. More generally the same is true for any metric family with a uniform positive lower bound on all these normalized direction quadratic forms.

The reverse inclusion is attained even by ordinary balls, so applies to both fixed-axis and freely rotating ellipsoids. Write lambda=s². For any contiguous index interval [a,b] and any strict hemisphere direction g, choose the actual ball with B=s^(2a-1) g, D=s^(2a+2b), Q=I. Its squared radius ||B||²/4-D is positive for small s. At a<=i<=b, dividing F(s^(2i)d_i) by s^(2a-1+2i) gives

    g dot d_i+s^(2i-2a+1)||d_i||²+s^(2b+1-2i),

whose latter terms are O(s), preserving every strict hemisphere sign. Before a the positive quadratic term dominates the linear term; after b the positive constant dominates. The anchor is strictly missed. The angular stock has finitely many strict hemisphere masks (any boundary mask is strictifiable by the genericity argument above); taking a finite representative bank and all intervals gives one sufficiently small ratio for all. Therefore for fixed axes the actual nonanchor-avoiding trace family is exactly the ordered hemisphere family. For freely rotating shapes the forward transfer is within d-1 labels, and the exact reverse still holds.

## 3. Strong-net consequences and required scopes

Write R=n/r for an absolute hit threshold r. Use the previously proved ordered-hemisphere net bounds in dimensions two/three (centrally project each generic origin-side into an affine line/plane). Ordered scalar ray traces have linear O(R) strong nets by taking minima/maxima of consecutive rank blocks; ordered planar halfplanes have O(R loglog(2+R)) strong nets by the independent anchored-prefix cell sampling/repair theorem. Since the direction order is preserved, these results also apply after deletion of already selected labels.

Let C=d-1. For any true ellipsoid avoiding the anchor with at least r hits, its approximating ordered hemisphere mask has at least r-C labels. For r>=4C, take C+1 successive ordered-family nets at absolute threshold r-2C on the remaining labels, plus the anchor. Until C+1 members of an approximating mask have been selected, at most C were removed, so each next net hits it. At most C of these members can be false positives, hence the true ellipsoid is hit. Small thresholds use all labels. For fixed axes no repetitions are needed. Accordingly:
- d=2: all ellipses, arbitrary rotations/condition numbers, have O(R) strong nets on this sufficiently lacunary generic radial comb; the worst order is linear (ordinary ball interval traces already give disjoint-block lower examples).
- d=3: all ellipsoids have O(R loglog(2+R)) strong nets on this class; the sharp superlinear lower examples for ordinary balls already transfer from the ordered planar halfplane construction.
- In higher dimensions the same constant-error transfer is valid; use the corresponding ordered-hemisphere bounds. No unsupported higher-dimensional sharpening is asserted.

The lacunarity depends on the finite direction stock and genericity; this is not a log-bit construction nor a proof for arbitrary point stocks with only a combinatorial comb decomposition.

## 4. One exceptional planar label can be necessary

For the concrete rational directions d1=(1,1), d2=(1,2), d3=(1,3), choose rational s>0 tiny, lambda=s². Let the normalized Q have maximum eigenvector (1,-1) and minimum eigenvalue epsilon=s^8 along (1,1):

    Q=(1/2)[[1+epsilon,-1+epsilon],[-1+epsilon,1+epsilon]],
    B=(-s^5,0), D=0.

This is a genuine open ellipsoid (Q positive, nonzero B, positive squared radius after completion of the square), avoiding anchor zero. Its actual hits are exactly {1,3}: at d1 the normalized quadratic coefficient is 2 epsilon, so rho_1*2epsilon<s^5; at d2 the coefficient is (1+9epsilon)/2, so rho_2 times it>s^5; at d3 it is 2+8epsilon, so rho_3 times it<s^5. These inequalities hold, e.g., for s=1/1000. No ordered hemisphere interval contains the two endpoints and excludes the middle direction d2=(d1+d3)/2. Thus at least one discrepancy is genuinely necessary in the unrestricted rotating ellipsoid family, already in the plane. This does not contradict the fixed-axis exact theorem, since in these principal axes d1 has a zero coordinate, and the shape orientation is allowed to align with an exceptional direction.

The replay independently enumerates all strict origin-hemisphere masks in actual small rational generic direction stocks using the vertices of the central arrangement and strictifying incident signs, and checks true rational ellipsoid powers under fixed diagonal and rotated metrics with very small eigenvalues. It includes the explicit necessary-exception stock.
