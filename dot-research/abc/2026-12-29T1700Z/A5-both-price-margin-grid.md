# A5: Margin-sensitive finite-dimensional bound for two-sided prescribed radii

## Context and statement
This extends A5-both-side-price-dimension.md (the exact OU cross-kernel construction with an upper bound in the number of distinct radii). We work on designated first-step candidate-target incidences, not a global graph or fixed target-target distances.

For a finite strict binary improvement table with unconstrained incidence dimension d0, prescribe candidate lengths r_i>0 and target lengths s_j>0. Put a_i=r_i/2, b_j=s_j. A candidate improves from origin toward a target precisely when their unit directions satisfy u_i dot w_j > a_i/b_j.

Suppose every positive entry has a uniform logarithmic radial slack
  log(b_j/a_i) >= Delta > 0.
No slack is required of negative entries; they may have any radius ratio, including equality or ratios arbitrarily close to a positive threshold. Let
  L = min(log(max_i a_i/min_i a_i), log(max_j b_j/min_j b_j)).
There is a realization in real dimension
  d <= d0 + floor(2L/Delta) + 4,                       (1)
and for L=0 we have d<=d0+3.
In particular, fixed multiplicative radius spread and fixed positive slack give an additive dimension independent of the number of candidate and target labels, regardless of near-threshold negatives. The true count may be much lower; this is an upper bound, not a sharp characterization.

More explicitly, for any grid ratio t>1 and norm-slack ratio c>1 with (ct)^2<=exp(Delta), define x_i as the smallest grid level t^k >= c a_i and y_j as the largest t^k <= b_j/c. Set p=#distinct x-levels, q=#distinct y-levels. Then
  d <= d0 + min(p,q) + 2
    <= d0 + ceil(L/log t) + 3.                        (2)
A scaled geometric grid works identically. When radii are rational, rational strict realizations exist in this dimension (or at least dimension 4 for rational *squared* prices rather than rational lengths). The statement requires neither a given lower bound on incidence witness margin nor a polynomial-coordinate guarantee.

## 1. Rounding and kernel
Define unit level vectors G(z) for all occupied grid levels such that
  G(x) dot G(y) = min(x,y)/max(x,y).
This positive kernel has an elementary finite realization: sort the distinct levels z_1<...<z_H, let G(z_1)=e_1, recursively add independent orthogonal e_h and take
  G(z_h)=(z_(h-1)/z_h)G(z_(h-1))+
      sqrt(1-(z_(h-1)/z_h)^2)e_h.
The norms stay one and cross products telescope.

Use partial vectors
  U_i=(a_i/x_i)G(x_i), W_j=(y_j/b_j)G(y_j).
Each norm is <=1/c<1. Their cross product K_ij satisfies
  K_ij=(a_i/b_j) if x_i<=y_j,
  K_ij=(a_i/b_j)(y_j/x_i)^2 if x_i>y_j.
Consequently K_ij<=theta_ij=a_i/b_j for all pairs.

For every positive pair, upward and downward rounding give the strict inequalities
  x_i < ct a_i <= b_j/(ct) < y_j.
The middle relation is the positive radial slack hypothesis. Hence K_ij=theta_ij at all positive entries, even at the equality endpoint b_j/a_i=(ct)^2. No behavior of the original incidence witness is needed to establish this baseline.

## 2. Restore the exact original signs
Take any unconstrained incidence witness v_i,t_j in R^d0, under inversion of candidate position, with positives v_i dot t_j>1 and negatives v_i dot t_j<1. If the original convention permits equal negatives, a common sufficiently small contraction of t_j makes them strict while preserving all finitely many positives. Witnesses may be chosen with distinct nonzero candidate positions and distinct target positions. If distinctness is not part of incidence-only definition, an independent sufficiently small perturbation of finite strict witnesses provides it.

Choose delta>0 sufficiently small to define partial vectors
  u'_i=(sqrt(1-delta) U_i, sqrt(delta) a_i v_i),
  w'_j=(sqrt(1-delta) W_j, sqrt(delta) t_j/b_j).
The squared norms are strictly below 1 since both baseline sides have uniform slack 1-1/c² and the table is finite. One explicit choice, for M=max(max_i ||a_i v_i||²,max_j ||t_j/b_j||²), is
  delta=(1-1/c²)/(2(1+M)).
Complete each partial vector to unit norm using one private coordinate for all candidate vectors and a second, orthogonal private coordinate for all targets. Their cross product is
  (1-delta)K_ij+delta theta_ij (v_i dot t_j).
On positives, K_ij=theta_ij so the dot exceeds theta_ij. On negatives, K_ij<=theta_ij and v_i dot t_j<1 so the dot is strictly less than theta_ij. This also handles exact radius equality (theta=1). Multiplying directions by r_i and s_j restores prescribed physical radii. Distinctness is automatic for different physical lengths, for opposite sides (exclusive nonzero private axes), and for coincident physical lengths on the same side through the distinct incidence features.

The shared kernel need not keep H ambient coordinates. K has rank at most min(p,q), because all rows for the same rounded candidate level are scalar multiples, and all columns for the same rounded target level are scalar multiples. The standard two-stage orthogonal projection preserves every cross product while never increasing norms: project W onto span of U, then U onto the span of projected W. The final space dimension is rank(K) by injectivity of the map of inner products against the spanning U vectors. Thus the shared coordinates use at most min(p,q), proving the first part of (2).

## 3. Counting dimensions and rationality
Since x-level exponents are ceil(log_t(c a_i)), at most ceil(log_t(max a/min a))+1 distinct integers occur. Likewise y-levels are floor(log_t(b_j/c)). This proves the second part of (2).

We may choose log t arbitrarily close to Delta/2 from below and then choose c>1 with log c <=Delta/2-log t. If L>0, choose log t close enough that
  ceil(L/log t)<=floor(2L/Delta)+1.
If L=0 the corresponding side uses exactly one rounded level. Substitution into (2) gives (1) and the stated refinement.

All signs after lifting are strict. For positive rational prescribed lengths, each direction can be approximated by rational unit vectors by rational sphere retraction; the strict inequalities and distinctness survive sufficiently close approximations. If only squared lengths are rational, in ambient dimension >=4 every such sphere has a rational point by the four-square theorem, and rational points are dense by the same retraction. No bit complexity of realizing arbitrary input margins is implied.

## 4. Independent exact checks
The companion -replay.js uses exact rational powers for multiplicative grid rounding, verifies every norm slack and kernel identity by BigInt rationals, and independently checks the added incidence lift. There are 33 banks: 20 small heterogeneous random banks, 8 larger diverse banks, and 5 structured radial-threshold banks including exact (ct)^2 endpoint positives. Total results:
- 135,585 exact kernel-plus-lift sign checks: 17,943 positives, 117,642 negatives.
- 65 positives at precisely the promised radial-slack endpoint; 634 pairs with theta=1.
- 61,276 baseline comparisons equal the threshold; 74,309 strictly below it.
- 2,731 squared norm-slack checks and exact occupied-grid count bounds in each bank.
- 5,465 physical candidate-target sign checks with *literal* rational coordinates. For this smaller-bank control, numerically construct the full occupied-grid OU embedding, rationalize each completed direction using an independent rational sphere retraction, and verify exact squared norms, physical dot comparisons and 10,619 distinct-label pairs. Floating arithmetic only proposes vectors; it never decides a geometric sign. This control uses the full grid feature space, not an implemented rank compression.

The counts and exact analytic construction prove an upper bound dependent only on one side's logarithmic spread and the positive radial slack. If the latter vanishes as m grows, (1) grows too. The prior bounded-spread identity family already forces dimension at least 4 even when unconstrained dimension 2; we do not resolve whether a dimension bound depending solely on spread and d0, entirely independent of slack, exists. Neither this result nor the earlier wide-spread orthoplex example concerns global routing or full graph realization.
