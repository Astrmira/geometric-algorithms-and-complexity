# Arbitrarily oriented free-radius ellipse pair supports: hyperbolic Helly–Jung palette bounds

Fix a finite planar stock of distinct sites. For an actual strict pair trace, metric orientation and axis ratio may both vary, as may the ellipse center and positive radius. Normalize each positive definite metric up to scale. Let S_e be the set of metric shapes that realize precisely pair e. This note concerns a varying metric palette on a **fixed** stock, not the globally varying-coordinate eight-point optimum.

## 1. Each pair-shape support is a geodesically convex open polygon in the Klein disk

Write a trace-normalized metric as

    Q(x,y)=[[1+x,y],[y,1-x]],   x²+y²<1.

Every metric shape has a unique such representative. For distinct endpoints p_i,p_j and v=(-(p_j-p_i)_y,(p_j-p_i)_x), write the equal-power metric-center line

    z=Q(p_i+p_j)/2 + t v.

As in the fixed-coaxial pair theorem, existence of a strict pair trace is equivalent to having both endpoints on the boundary of an actual ellipse with every outsider strictly outside: homothetically shrink an enclosing strict pair ellipse about its more distant included point on the boundary until the other touches, or expand a strict boundary witness slightly. The outsider power difference is

    (p_k-p_i)^T Q(p_k-p_j) - 2t v·(p_k-p_i)>0.

Its constant and coefficients in (x,y) are affine, and the coefficient of t is metric-independent. Eliminating the single variable t compares every lower with every upper affine bound and retains any t-independent strict inequalities. Thus S_e is the disk intersected with finitely many open affine halfplanes, possibly empty, with no general-position or nondegenerate active-set assumption. In fact S_e is empty exactly if some other site lies strictly between its endpoints on their segment. Necessity is convexity; sufficiency follows by taking an ellipse with the pair as the two major-axis endpoints and arbitrarily small positive minor semiaxis. Every off-segment outsider is strictly outside for all sufficiently small minor semiaxis, by finiteness.

The metric projective disk is exactly the curvature -1 Klein model: map (x,y) to the unit hyperboloid vector X=(1,x,y)/sqrt(1-x²-y²), whose Lorentz inner product gives

    cosh d(Q,Q')=(1-xx'-yy')/sqrt((1-x²-y²)(1-x'²-y'²))
              = tr(Q_det1^{-1} Q'_det1)/2.

Here Q_det1 denotes determinant-one normalization. Indeed the trace of adj(Q)Q' is 2(1-xx'-yy'), and the hyperboloid projection sends geodesics to straight chords. The determinant-normalized relative eigenvalues are lambda,1/lambda with lambda>=1, so d=log(lambda), the logarithm of the relative axis-ratio contrast sqrt(lambda_max/lambda_min). Along the coaxial family Q=diag(1,rho) this specializes to d=|log(rho'/rho)|/2, consistently with the earlier exact span result.

Consequently every S_e is geodesically convex and open in the hyperbolic plane, with explicit affine walls determined by the actual stock.

## 2. Exact three-support Helly characterization of the minimum palette enclosing radius

Let S_1,...,S_m be any finite nonempty target subfamily of these nonempty supports. Define

    R* = inf over c in H² and q_i in S_i of max_i d(c,q_i).

This is the infimum radius of a metric ball intersecting every actual open support. A palette of at most m metrics suffices whenever such a ball exists; here cardinality is not separately constrained.

For a subset T of at most three indices denote its own infimum by R_T. Then

    R* = max_{1<=|T|<=3} R_T.                              (1)

The reverse inequality is immediate. For any r strictly larger than the displayed maximum, each triple (and smaller subfamily) has a common point in its open r-neighborhoods N_r(S_i)={c: there exists q in S_i with d(c,q)<r}. These neighborhoods are geodesically convex. A self-contained justification of this standard hyperbolic property is as follows. In polar coordinates about any O the metric is dr²+sinh²(r)dtheta². The radial contraction taking a geodesic point to its t-fraction distance from O is t-Lipschitz for 0<=t<=1: its radial factor is t and its tangential factor sinh(tr)/sinh(r)<=t by convexity of sinh. Therefore geodesics with common start or common end satisfy this contraction inequality. For arbitrary two geodesics x_t,y_t use the intermediate geodesic from x_0 to y_1 and the triangle inequality to conclude

    d(x_t,y_t)<=t d(x_1,y_1)+(1-t)d(x_0,y_0).

If two centers have witnesses in convex S_i at distance <r, their matched geodesic interpolants do also. This proves neighborhood convexity without any support closure or boundary attainment assumption. In Klein coordinates these are Euclidean convex sets, so finite planar Helly yields a point in every neighborhood. Select an actual witness in each open support. Taking r down to the maximum proves (1), even if an infimum is not attained or relevant supports approach one another only at infinity.

## 3. Diameter (contrast) bound and precise cardinality scope

Define D* as the infimum of the hyperbolic diameter of finite palettes meeting every S_i, with no additional cardinality limit (one point per support suffices). Then

    2 asinh((sqrt(3)/2) sinh R*) <= D* <= 2R*.               (2)

The upper bound follows by choosing witnesses from any common radius r>R* ball. For the lower use the hyperbolic Jung inequality, derived here directly. Any finite palette of diameter D has a minimal enclosing disk (properness of H² and a fixed palette point bound the minimizing centers). If its radius R>0, the directions toward the active farthest sites at the minimal center cannot lie in an open semicircle, since a small center displacement toward such a semicircle shortens all active distances by first variation and preserves the strictly shorter distances of the other finitely many sites. Thus either two opposite active directions exist or three active directions surround the origin in its tangent plane. In the latter case some consecutive angular gap is at least 2pi/3 and at most pi. In either case two active sites have center angle phi>=2pi/3. The hyperbolic cosine law gives

    cosh D >= cosh² R - sinh² R cos phi
           >= 1+(3/2) sinh² R,

or sinh(D/2)>=(sqrt(3)/2)sinh R. Since any enclosing radius of a feasible palette is at least R*, the lower part of (2) follows on taking infima. Equality in the underlying Jung inequality occurs for a hyperbolic equilateral triple about its center.

The relative axis-ratio palette spread is exp(D*), so (1)–(2) are a three-support certificate mechanism for a metric-spread lower bound and a factor-controlled arbitrary-cardinality upper bound. The left inequality also holds for **every restricted-cardinality palette**, in particular a two-metric clique palette. The right inequality uses at most one witness per support, and does NOT assert two metrics suffice; for a two-point palette alone its radius is exactly its diameter/2. The equilateral equality statement is about the surrounding metric geometry, not an assertion that some physical planar pair-support family attains both bounds. The one-dimensional coaxial case has the earlier stronger exact span formula. Any empty target support rules out all palettes and is handled before this theorem.

## 4. Independent exact controls

The replay regenerates actual integer stocks and rational trace-normalized SPD metric banks. Pair-support membership is tested by literal affine wall elimination and independently by finding a rational equal-power center parameter and checking every outsider's original quadratic power; the convex mixing test uses two actual strict feasible metrics within the same support. It also checks the exact determinant/Lorentz distance identity by squared rational quantities on actual rational metric pairs, and the coaxial identity. Finally the exact algebraic equilateral hyperboloid formula is checked at several rational Klein radii, with sqrt(3) eliminated algebraically. These are controls on the physical support and metric model, not a numerical estimate of R* for an unrestricted stock.
