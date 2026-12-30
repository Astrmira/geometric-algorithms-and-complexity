# A3/A1: sharp Hessian-ratio transition for convex-hull navigation and external ANN

## 1. Main results

Let f be C² on an open convex neighborhood of the convex hull of a finite set P⊂R^d of distinct sites, with all sites on one level f(x)=c. Suppose
    μ I ≼ ∇²f ≼ L I,       0<μ≤L,    κ=L/μ.
The comparisons and lengths below are Euclidean. Let G be the straight-line 1-skeleton of conv(P), with both directions of each edge. For d=2 this is the boundary cycle of a strictly convex sample (or the single edge for two sites). Allow P of lower affine dimension, using the relative polytope skeleton.

1. **Site-to-site:** If κ≤2, G is strictly navigable for every ordered distinct pair. More quantitatively, for κ<2, for every x,p∈P, x≠p, some incident neighbor y of x satisfies
       ||x−p||²−||y−p||² ≥ (2/κ−1)||x−y||².                (1)
   At κ=2 the strict progress conclusion still holds, although no positive universally uniform coefficient remains.
2. **External queries:** If 1≤κ<2, for any actual Euclidean query q∈R^d and ANY strict greedy sink x of G (no incident neighbor strictly closer to q), its true Euclidean nearest station p satisfies
       ||x−q|| ≤ [κ/(2−κ)] ||p−q||.                         (2)
   This is an exact sharp worst-case factor, even in the planar ellipse subclass. At κ=2 this external approximation factor is unbounded, despite strict site-to-site navigation.
3. **Exact near-site guarantee:** Put h=min_{distinct x,p}||x−p||. For κ<2, whenever arbitrary actual q satisfies ||q−p||<h(2−κ)/2 for some p∈P, every exact strict greedy run reaches p, the unique global nearest station. More quantitatively at any x≠p within this regime some incident neighbor y satisfies
       ||x−q||²−||y−q||²
       ≥ [(2−κ−2||q−p||/h)/κ] ||x−y||².                  (3)
4. All thresholds and factors (1),(2) above are sharp in the indicated universal classes. For every κ>2 an ellipse of semiaxis squared ratio κ gives a true four-site strictly convex counterexample to site-to-site boundary navigation. In arbitrary dimension d≥2 there are full-dimensional general-position ellipsoid examples with the same failed ordered row. The sharp external factor and zero endpoint can likewise be witnessed by full-dimensional generic ellipsoid samples in any d≥2.

These are new geometric conditions guaranteeing a particular natural graph navigates, not the previously abstract result deriving external factors from an already available local progress condition. In particular the ellipse axis ratio transition is exactly sqrt(2). This is not an approximation result for arbitrary perturbed off-level stocks, nor an assertion about the general A3 optimal residual-length coefficient.

## 2. Elementary polytope cone and Bregman identity

Every site is an exposed convex-hull vertex. Indeed by strict strong convexity, for y≠x on the same level, Taylor's integral inequality gives
    f(y)−f(x)−∇f(x)·(y−x) ≥ (μ/2)||y−x||² >0,
so ∇f(x)·(y−x)<0 for all other sites. Thus x uniquely maximizes the linear functional ∇f(x)·v over P. All points are vertices even if the affine hull is lower dimensional.

At any x, every vector p−x to another site is a nonnegative linear combination of directions of incident convex-hull edges:
    p−x = Σ_y α_y(y−x),      α_y≥0,
with at least one α_y>0 if p≠x. Here is a direct proof avoiding any assumption of a triangulation. Normalize other site directions by the positive functional H(v)=−∇f(x)·v. Their convex hull in H=1 is a compact section of the pointed tangent cone. Every vertex of this section is one of the normalized directions, and is exposed by a linear functional on the section. Extending that functional homogeneously with H exposes exactly the ray at x in the original hull. There cannot be two other sites on this same ray from x: a strongly convex function restricted to a line cannot have three distinct points on one level. Thus the ray contains exactly one other site and corresponds to the actual edge from x to it. Writing the normalized direction of p as a convex combination of section vertices and undoing H gives the desired positive combination. The trivial one/two-site cases are immediate.

For any such chord write the Bregman quantity
    B_x(v)=f(v)−f(x)−∇f(x)·(v−x)=−∇f(x)·(v−x)
(the second equality holds because all sites share f=c). It satisfies the integral formula
    B_x(v)=∫_0^1 (1−t)(v−x)^T ∇²f(x+t(v−x))(v−x) dt,
so μ||v−x||²/2 ≤ B_x(v) ≤ L||v−x||²/2.
The positive edge representation at x therefore obeys the EXACT additive identity
    Σ_y α_y B_x(y) = B_x(p).
Consequently with a=p−x, a_y=y−x,
    S:=Σ_y α_y||a_y||² ≤ (2/μ)B_x(p) ≤ κ||a||².          (4)
This is the central transfer from the common level surface to actual adjacent hull directions.

## 3. Strict site navigation and the endpoint

For target p, the squared progress of incident y is
    Δ_p(y)=||x−p||²−||y−p||² = 2a·a_y−||a_y||².
Summing using the positive combination,
    Σ α_y Δ_p(y)=2||a||²−S ≥ (2/κ−1) S.                 (5)
Since S>0, some incident y with α_y>0 has Δ_p(y)≥(2/κ−1)||a_y||². For κ<2 this proves strict progress at every wrong site and gives (1).

At κ=2 suppose all incident squared progresses are nonpositive. Equation (5) and (4) force S=2||a||² and every inequality in (4) equality. Thus B_x(p)=L||a||²/2, and for every positive α_y, B_x(y)=μ||a_y||²/2. Because the Hessian is continuous and satisfies its bounds, equality in the integral along edge x−y forces a_y^T(∇²f(x)−μI)a_y=0, hence ∇²f(x)a_y=μ a_y by positive semidefiniteness. Likewise equality on x−p yields ∇²f(x)a=L a. But a=Σα_y a_y also gives ∇²f(x)a=μa. Since L=2μ>μ and a≠0 this is impossible. Thus some neighbor strictly improves. Every exact greedy descent terminates in finitely many strictly decreasing steps, so navigation reaches the target.

The endpoint uses the stated continuity at the source and common Hessian; one cannot infer strict endpoint behavior from a generic numerical condition-number bound by itself.

## 4. Arbitrary external query and exact ratio

For an external q and strict greedy sink x, no incident neighbor reduces distance. Thus
    2(q−x)·a_y ≤ ||a_y||²
for every incident edge. Let p be a true nearest station to q. If p=x the assertion is trivial. Otherwise summing and using (4) gives the global sink inequality
    2(q−x)·(p−x) ≤ κ||p−x||².
Expanding the squared distances,
    ||x−q||²−||p−q||² ≤ (κ−1)||p−x||².               (6)
Write X=||x−q||, Y=||p−q||, with X≥Y. If Y=0 and κ<2, (6) forces X=0. Otherwise let X+Y>0; triangle inequality and (6) yield
    (X−Y)(X+Y) ≤ (κ−1)(X+Y)²,
so (2−κ)X≤κ Y. This proves (2), also covering κ=1 exact external nearest answers (ties between equally nearest sites are allowed; the exact geometric nearest distance is returned). No distributional or average-case query assumption enters.

For the near-site guarantee, let q satisfy ||q−p||<h(2−κ)/2. It is automatically inside the strict h/2 ball of p and hence p is uniquely nearest. If any x≠p were a sink, then the same inequality with a=p−x gives
    2||a||²+2(q−p)·a ≤ κ||a||²
which implies ||q−p||≥(2−κ)||a||/2≥(2−κ)h/2, contradiction. For quantitative (3), even at a non-sink, summing true q progress gives
    Σα Δ_q(y) = 2||a||²+2(q−p)·a−S
       ≥ (2−κ−2||q−p||/||a||)||a||².
The right side is positive in the stated regime; divide via S≤κ||a||² and ||a||≥h as in (5) to obtain (3). Thus an exact greedy algorithm selecting the best-distance neighbor makes at least the displayed progress times h²; this supplies a finite step bound if desired, but not a claimed time improvement over actual index implementations.

In d=2 the hull cycle gives a legal noncrossing navigation graph of length its perimeter. Every navigable graph is connected (follow rows to each target), hence its length is at least the Euclidean MST length. For any planar strictly convex stock, perimeter≤2 MST (double the tree and shortcut to a Hamiltonian tour, then uncross to the convex boundary). Therefore on this Hessian-ratio subclass, C/U≤2 for total lengths when κ≤2. This is a total-price bound only, not a corresponding residual-price comparison or sharpness assertion.

## 5. Exact sharp ellipse bank

Take the true ellipse x_1²/a²+x_2²/b²=1 with a≥b>0 and κ=a²/b². It is a level of f=x_1²/a²+x_2²/b², whose Hessian condition ratio is exactly κ. Set source x=(0,−b), target p=(0,b), and its two cyclic neighbors
    y_± = (±a sin θ, −b cos θ),
where 0<θ is small. The four sites are strictly convex, so x's only boundary neighbors are y± and p is the opposite diagonal. Put c=cos θ. Then for either neighbor
    ||x−p||²−||y−p||²
      = b²(1−c)[c+3−κ(1+c)],
    ||x−y||² = b²(1−c)[κ(1+c)+(1−c)].
Their ratio tends to (2−κ)/κ as θ→0, proving (1)'s coefficient sharp for κ<2. At κ=2 its strict positive value tends to zero. For κ>2, choose c sufficiently close to 1 so c+3−κ(1+c)<0; then p is unreachable by any greedy first step from x, since both neighbors are strictly farther than x from p. This is an actual finite counterexample and proves the condition-number/axis-ratio universal threshold cannot move upward.

For external sharpness let 1<κ≤2 and q=(0,β b) with
    β = (κ−1)(1+c)/2.
A direct expansion gives ||x−q||²=||y_±−q||². Thus x is a strict-descent greedy sink (ties do not improve). Since 0<β<1, p is uniquely nearest and
    ||x−q||/||p−q|| = (1+β)/(1−β).
If desired choose β slightly less than this displayed value, keeping it positive; both neighbors become strictly farther than x, so the sink persists under small perturbations. As θ→0 and the downward perturb tends to zero, the ratio tends to κ/(2−κ) for κ<2, and diverges to infinity at κ=2. This establishes sharpness for any fixed κ in (1,2]; κ=1 exactness is already sharp. Rational cos/sin pairs via half-angle parameters yield exact comparisons even when a/b=√κ is algebraic: use normalized rational sphere coordinates and the rational diagonal squared-axis metric.

## 6. Full-dimensional generic hard stocks, any fixed d≥2

For a d-dimensional ellipsoid, choose one shortest axis of length b, one longest axis a, and use shortest-axis coordinate as vertical. Source/target are its opposite poles. In the (d−1)-dimensional nonvertical normalized coordinate space, choose d−1 linearly independent unit directions w_k all arbitrarily close to the longest-axis unit vector. For example take w_1=e_1 and directions in the e_1,e_j planes with small rational second component; their negatives make a centrally symmetric transverse set. For each ±w_k take the actual ellipsoid point with normalized transverse coordinate ±sinθ w_k and vertical coordinate −cosθ. Thus all these sites have the same vertical height. Their effective squared transverse axis length
    A_k² = Σ_nonvertical a_j² (w_k)_j²
is arbitrarily close to a² as all w_k approach the longest axis. Every formula of §5 for squared chord distances to x or p or q remains valid with κ replaced by A_k²/b² for this direction, while the external q vertical coordinate is common.

The convex hull has full affine dimension: the transverse differences span all nonvertical coordinates and the poles give a vertical direction. The target diagonal x−p is NOT an incident hull edge. In fact the positive cone at x generated by the other sites includes the direction p−x in its interior: its cross-section at positive vertical displacement of the near-bottom sites is the full-dimensional centrally symmetric transverse convex hull of independent ±w_k (after invertible axis scaling), with the axis through its interior. Thus p's ray is not extremal. This remains true under sufficiently small perturbations of every involved near-bottom site and either pole, as interior membership is robust. There are no other sites besides the poles and near-bottom sites.

For κ>2 choose all A_k²>2b² and θ small; every neighbor candidate is strictly farther than x from p, so failure persists under perturbation. For 1<κ≤2 and external sharpness choose q's positive β strictly below min_k [(A_k²/b²−1)(1+c)/2]; all near-bottom sites are strictly farther from q than x, p is uniquely nearest, and the ratio tends to the same sharp limit by taking directions closer to longest axis and θ smaller and then β approaching the bound. For κ=2 choose a sequence of such choices, ratio unbounded. For quantitative site progress sharpness the progress/edge-square ratios of all near-bottom sites tend to 2/κ−1 as directions and θ approach these limits; the actual neighbors are some subset of these sites and at least one exists, so no larger universal coefficient works.

Strict distance and interior cone relations are open at each finite chosen stock. Arbitrarily small generic perturbations on the ellipsoid give no d+1 coplanar sites: each forbidden determinant vanishes on a proper subset of the product of ellipsoid surfaces (choose sites sequentially away from finitely many hyperplane intersections). The poles can stay fixed. Rational normalized sphere points are dense (stereographic parametrization, plus the omitted pole), so one can take true algebraic/rational-metric stocks with exact general-position checks. This establishes full-dimensional hard examples rather than relying on a degenerate planar subset in higher ambient dimension.

## 7. Independent verification

The exact replay below enumerates hull facets of rational normalized sphere stocks in dimensions 2–5, using determinant signs and checking simplicial general position. Linear axis scaling preserves the hull graph. With integer squared-axis weight ratios it computes exact physical Euclidean squared distances, all ordered target progress rows, arbitrary external-query sink inequality (2) and near-site condition (3). The sharp ellipse banks check the actual four-site adjacency and exact strict site-failure/endpoint-unbounded external sequences, and full-dimensional perturbed hard banks independently verify the target is not a hull neighbor and all real incident neighbors fail the specified strict greedy step. These are actual physical geometry controls, not a test of a tangent-cone model alone.

No proof of the general A3 noncrossing optimal residual coefficient or production ANN speed is inferred. For a desired Mahalanobis distance the same theorem holds by an invertible linear coordinate change using Hessian bounds in that metric; whitening an index does NOT automatically preserve rankings in a different original Euclidean metric.

Default exact replay: {"asserts":27862,"stocks":111,"randomStocks":48,"sharpPlanar":36,"sharpFull":27,"facets":1386,"edges":1803,"GPchecks":9882,"rows":3744,"quantProgress":2768,"externalQueries":998,"externalSinks":1038,"nearRows":780,"sharpRatio":40,"siteFailures":21,"endpointUnbounded":13,"fullGenericFailures":9}. Coordinates stored as rational normalized sphere vectors and rational integer squared-axis weights; they represent genuine Euclidean ellipsoid points by multiplying each coordinate with its axis length. Physical comparisons use the exact weighted squared distance. Random and full-sharp banks verify actual hull facets and general position.
