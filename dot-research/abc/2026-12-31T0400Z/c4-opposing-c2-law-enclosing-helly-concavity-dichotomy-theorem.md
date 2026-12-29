# Concavity is exactly the bounded enclosing-Helly condition for C² opposing-axis one-scale laws

Let I be an interval in (0,+infinity), W:I->(0,+infinity) continuous and C² on its interior. Assume its actual two physical axis lengths have strictly opposing motion:
    b(r)^2=W(r) strictly increases, a(r)^2=W(r)/r strictly decreases.
Queries are arbitrary translations of these actual prescribed shapes, with no independent dilation. For each nonempty allowed palette S subset I consider the enclosing Helly number: how many stock points suffice to certify that no single permitted ellipse encloses the full stock.

**Theorem.** There exists a finite uniform bound on the enclosing Helly numbers over ALL nonempty allowed scale palettes S if and only if W is concave on I. In the concave case the preceding theorem gives the exact 3/4/6 classification: singleton, nontrivial connected closure, disconnected closure. If W is not concave, there is a compact nontrivial connected subinterval J of I (as small as desired near some strictly positive-curvature interior point) for which the fixed law with ALL scale parameters in J has INFINITE enclosing Helly number. There exist arbitrarily large finite centrally symmetric stocks, with rational coordinates of O(log n) bit length for a fixed such J and W, for which every (n-1)-point subset is strictly enclosed by an actual allowed ellipse while the full stock cannot be enclosed even closed by any parameter in the whole J.

In particular a single analytic, strictly opposing-axis, strictly convex quadratic W on a fixed compact interval already has infinite enclosing Helly number. This example can simultaneously satisfy the source local shape-curvature theorem guaranteeing linear primal and dual strong epsilon nets on arbitrary stock. Thus the enclosure Helly number, like the complete trace-palette size, is an entirely different structural quantity from point-hitting net complexity.

The converse “nonconcave implies infinite Helly for some subinterval” proved here uses the C² assumption. We make no such assertion for merely continuous nonconcave W with, for example, only a piecewise-linear convex kink. Likewise when W is locally nonconcave only on part of I, the unboundedness is proved on an allowed subinterval of that part, not necessarily when S is the whole larger original domain.

## 1. Concave direction

The companion theorem c4-concave-opposing-axis-palette-exact-helly-theorem.md establishes for continuous positive concave opposing W a uniform maximum six and exact 3/4/6 cases, including non-strictly concave affine pieces and dense allowed sets with missing optima. That result is stronger than the forward implication needed here.

## 2. Any strict positive-curvature interior neighborhood furnishes arbitrarily large minimally infeasible stocks

If W is C² and nonconcave, it has a point of strictly positive second derivative in the interior of I, by the standard second-derivative criterion. Take a compact nontrivial subinterval J=[l,u] within an arbitrarily small neighborhood of such a point. By continuity choose it so
    0<kappa <= W''(r) <= K,   K/kappa<4/3,  for r in J.
Strict increase of W and the positive curvature imply W'(r)>0 in this interior neighborhood: otherwise, since W' is strictly increasing there, points just to its left would have negative derivative and violate increase. Strict decrease of W/r implies W-rW'>=0, and its derivative -rW'' is strictly negative in this neighborhood, so W-rW'>0 at interior points (otherwise it would become negative just to the right and violate ratio decrease). Shrink J within that neighborhood as needed. Thus both quantities W', W-rW' are strictly positive throughout J and bounded away from zero.

For arbitrary integer m>=2 take m equally spaced parameters
    r_j=l+(j-1)Delta, j=1,...,m, Delta=(u-l)/(m-1).
Choose a common positive delta satisfying
    K Delta²/8 < delta < kappa Delta²/6.                    (1)
The interval is nonempty because K/kappa<4/3. The shifted tangent line at r_j is
    L_j(r)=W(r_j)+W'(r_j)(r-r_j)+delta.
Taylor's theorem with the curvature bounds gives
    (kappa/2)(r-r_j)² <= W(r)-[L_j(r)-delta] <= (K/2)(r-r_j)².   (2)

Form the stock of 2m points as m exact antipodal pairs:
    v_j=(sqrt(W'(r_j)), sqrt(W(r_j)-r_j W'(r_j)+delta)),
    P={+v_j,-v_j: j=1,...,m}.
All square roots are positive by the opposing-axis assumptions proved above. The positive vectors are distinct since the first coordinate squared W'(r_j) strictly increases with j. Both coordinates are finite. Their squared physical normalized distance to the origin under shape r is precisely
    r (v_j)_x²+(v_j)_y² = L_j(r).                            (3)
This identity will create an almost-minimal enclosing ellipse of every separate metric, with a different single antipodal pair slightly exceeding its actual prescribed width.

## 3. FULL stock fails at every continuous scale in J, even allowing arbitrary centers

For each r in J the nearest grid parameter r_j has |r-r_j|<=Delta/2. By (1),(2),
    L_j(r) - W(r) >= delta-K Delta²/8 >0.
Consider any actual translate of the prescribed shape (r,W(r)) with center z=(h,v). If it contained both v_j and -v_j, then the mean of their squared normalized distances to z would be
    [||v_j-z||_r²+||-v_j-z||_r²]/2
        = L_j(r)+||z||_r² >= L_j(r) > W(r),
where ||x||_r² = r x_1²+x_2². This contradicts enclosure. Thus at every parameter in the ENTIRE continuous interval J some antipodal pair is impossible even for a freely translated closed ellipse of that exact prescribed width. No physical center can rescue the full stock.

The failure has a positive UNIFORM margin over all r in J, namely delta-K Delta²/8, not just pointwise infeasibility at selected metrics. This is why we can later rationally perturb the stock without accidentally making some intermediate untested parameter feasible.

## 4. Deleting ANY single site yields a strict actual feasible ellipse

Suppose one endpoint of pair j is removed; let z_j be its retained antipodal partner (one of ±v_j). Use the actual permitted shape at the exact parameter r_j. Write E=W(r_j)+delta=L_j(r_j). For every other pair l!=j, (2) and |r_l-r_j|>=Delta imply
    L_l(r_j) <= W(r_j) + delta - kappa Delta²/2
               < W(r_j)-2delta,                           (4)
using the upper inequality in (1). At the origin all these other pairs therefore have substantial strict interior slack, while the retained endpoint z_j alone has squared distance E exceeding W(r_j) by delta.

Move the actual ellipse's center from zero towards the retained endpoint by precisely
    z=t z_j, t=3delta/(4E).
Its squared normalized distance to z_j is
    (1-t)^2 E = W(r_j) - delta/2 + 9delta²/(16E).
This is strictly smaller than W(r_j) whenever delta/E<8/9, which is easily ensured by taking the fixed compact J sufficiently short or simply taking m large (delta tends to zero as m->infinity and W is uniformly positive). For any other stock site q, use Cauchy-Schwarz in the r_j metric and (4) to bound the increase in squared distance:
    ||q-t z_j||²_(r_j)
       <= ||q||²_(r_j)+2t sqrt(||q||²_(r_j) E)+t² E
       <= ||q||²_(r_j)+(3/2)delta+9delta²/(16E)
       < ||q||²_(r_j)+2delta
       < W(r_j).
Thus the same physical ellipse, with the exact prescribed axes at r_j and this translated center, contains every one of the other 2m-1 sites STRICTLY. The argument is symmetric whichever sign endpoint is removed.

Hence P is minimally unenclosable in the strongest relevant sense: every proper subset fits an actual allowed open ellipse (because it is contained in some one-deletion subset), while P itself fits no allowed closed ellipse anywhere over the entire connected allowed interval J. As m is arbitrary the Helly number of this fixed law restricted to J is infinite.

## 5. Rational stock and a logarithmic point-precision budget

All grid parameters r_j may be chosen rational by taking the endpoints l,u rational inside the strict curvature neighborhood, which is always possible after shrinking. Even if W values, derivatives, or coordinate square roots are irrational, we can round the positive vectors v_j to rational vectors of arbitrarily high dyadic precision and use their exact negatives as the partner sites. For fixed W,J all coordinates and witness centers in the construction are uniformly bounded, since W,W' are bounded on compact J and the shift t is small. Opposing-axis, positive curvature and compactness give a first-coordinate separation at least a constant times Delta between distinct v_j, by W'(r_{j+1})-W'(r_j)>=kappa Delta and the bounded square roots.

Take rational rounding displacement O(Delta²) with sufficiently small fixed constant. The uniform full-stock failure margin delta-K Delta²/8 is a positive constant times Delta² by choosing delta, for example, the midpoint of the interval (1). Thus the change in each L_j as a function of r throughout compact J can be made smaller than half this uniform margin. Since antipodality is maintained exactly, the arbitrary-center full-infeasibility proof still holds. For deletion witnesses, choose the same center directions but along the rounded retained partner, or simply keep the previous center. The positive margins in §4 are also bounded below by a fixed constant times Delta² for large m (indeed the small ratio delta/E tends uniformly to zero). Uniform Lipschitz continuity of the finite squared-distance expressions on the fixed bounded spatial and parameter ranges preserves all strict signs under this rounding. The coordinate separation proportional to Delta preserves distinctness. Grid denominator bit length O(log m) is sufficient, and bounded magnitude gives the same numerator bit bound. Therefore these are genuine logarithmic-bit rational point-stock obstructions, with no numerical-margin qualification concerning the continuous allowed scale interval.

## 6. Explicit fixed analytic linear-net class with infinite enclosing Helly

Take the fixed law
    W(r)=2+r+r²/4, r in J=[3/4,1].
It is positive, strictly convex W''=1/2, strictly increasing W'>0, and W-rW'=2-r²/4>0, so its axes are strictly opposing. It meets the strict curvature-budget hypotheses above uniformly on this WHOLE fixed interval, with kappa=K=1/2. Thus the full connected palette S=[3/4,1] has infinite enclosing Helly number by the explicit stock construction, not just some subpalette.

Moreover this is a local shape-regular class in the monograph's s-coordinate law:
    r=e^(-4s), g(s)=s+(1/2)ln W(e^(-4s)).
Write eta=rW'/W. On [3/4,1] we have 0.3<eta<0.53 by direct component bounds, so |g'|=|1-2eta|<1/2. Also
    g''=8[eta(1-eta)+r² W''/W],
which is positive and bounded by 8[1/4+0.5/2.8]<4. The s interval length is ln(4/3)/4<1. The source local shape-curvature theorem in paper/geometric-transversals/chapters/05-shape-law.tex gives both primal and dual O(R) strong nets for the smooth law with slope budget 3/4 and curvature budget 4, since the permitted curvature threshold there is 45/8=5.625. A fixed-shape separated-copy construction supplies the linear lower. Thus this same analytic shape law has infinite enclosing Helly number, cubic complete palettes by the fixed-analytic theorem, yet linear strong-net cost for all input stocks. These three structural quantities are rigorously distinct.

## 7. Exact rational replay

The companion pure Python Fraction replay tests the fixed quadratic law above and a separate nonquadratic analytic law W(r)=2+r+r³/8 on a compact positive-curvature neighborhood [9/10,1]. For each finite m the replay calculates every tangent-line margin exactly, chooses rational rounded approximations to the stock square roots via integer square-root bounds, and checks a UNIFORM bound on the coordinate-induced affine L_j error throughout the allowed parameter interval, smaller than half the full-stock failure margin. Antipodality of the rounded stock is exact. Thus the full-stock arbitrary-center impossibility is certified continuously by the analytic nearest-grid argument with exact rounding error control, not sampled at finitely many scales. Then for EVERY possible single deletion the replay uses the actual prescribed shape at that deletion's parameter and the rational translated center towards its retained rounded antipode, checking all remaining stock points strictly inside.

Replay exit 0: eight independent stock controls up to 64 sites, 1,553 exact tangent margin comparisons and 6,046 strict physical one-deletion enclosure signs. Maximum stock-coordinate bit length 26. The continuous full-stock impossible margin after exact rational rounding is separately checked for every control.

This completes the stated C² opposing-law enclosing-Helly dichotomy. The infinite Helly case is not a statement that strong hitting nets become superlinear, and the explicit quadratic example certifies the opposite.
