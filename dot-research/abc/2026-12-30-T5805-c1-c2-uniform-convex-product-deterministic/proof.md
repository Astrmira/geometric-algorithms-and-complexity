# C1/C2/C4 addendum. Uniformly strongly convex smooth sublevels and one deterministic porous product stock

This note extends the preceding gap-margin recursion beyond quadratic functions, and strengthens its net transfer in two ways: the stochastic result does not require a VC bound for the query family itself, and a deterministic CRT stock has one nested purchase order across *all* thresholds.

## 1. Uniform smooth strong convexity is sufficient for the entire gap recursion

Let f be C¹ on R^d and suppose for every x,u,
       ||u||² ≤ f(x+u)−f(x)−∇f(x)·u ≤ κ||u||².              (1)
Allow f to vary from query to query, with fixed κ. These inequalities are the uniform strong-convexity and gradient-smoothness bounds in the normalization of the preceding quadratic packet. Additive constants and positive common scaling of f and its threshold do not change its sublevel sets. We treat any strict sublevel E={f<H}, not just one specified translate of one function.

By the lower tangent bound f is coercive; it has a unique unconstrained minimizer c with ∇f(c)=0. Subtract its minimum, so f(c)=0. Then f≥0, f(x)≥||x−c||², and, writing v(x)=∇f(x)/2, we have
       √f(x)≤||v(x)||≤√(κ f(x)).                            (2)
For the lower gradient inequality in (2), minimize the lower tangent quadratic (1) over all trial displacements; at c it yields 0≥f(x)−||∇f(x)||²/4. For the upper inequality, take the displacement −∇f(x)/(2κ) in the upper tangent bound; nonnegativity of f yields 0≤f(x)−||∇f(x)||²/(4κ). Thus no second derivatives are needed.

Apply the recursive proof of `c1_c2_spd_product_gap_margin_recursion` to this f. The same stronger assertion holds: at most J_d(κ) pairs of closed axis boxes (O_j,I_j) and local positive t_j≤H, every actual support hit in an outer box with its own surplus ≤t_j, each whole inner real box with surplus ≥2^{-d}t_j, and ν(I_j)≥b_d ν(O_j) for the same polynomial-in-κ constant type on a compact product of doubling marginals.

Here are the exact substitutions for every use of the original quadratic geometry:

* Let M=H−min_S f, choose the same dyadic R with H≤R²<4H and a=1/(4d), c₀=a²/(4κ). If M≥c₀H, take the real minimizing support point p. All actual hits satisfy ||x−c||≤R. At the proposed inner box around p, the upper tangent inequality gives f(p+u)−f(p)≤2√κ R||u||+κ||u||² by (2), exactly the inequality used in the quadratic deep case. The same α=c₀/(64κd) gives the needed margin reserve.
* If M<c₀H, each true hit has f(x)>(1−c₀)H. The lower gradient estimate in (2) gives some |v_i|≥aR. A move by t in its descending coordinate direction yields
       f(x)−f(x+σ t e_i) ≥ 2|v_i|t−κt² ≥ aRt
  for t≤aR/κ. Consequently the forbidden support interval (M/(aR),aR/κ] and the finite true gap endpoints are unchanged. Moving to the selected face coordinate p_i again proves the actual face-margin inequalities for its hits.
* Restrict f to the face x_i=p_i. Its restriction in the remaining coordinates satisfies (1) with the same constants. Subtract its own unconstrained minimum (which exists by coercivity) and subtract that nonnegative value from H. The child surplus matches the true parent face surplus; its threshold H' is positive because that face has a real hit. This replaces completing a quadratic square. It removes one actual independent product coordinate, so termination is unchanged.
* To extend a child inner box in coordinate i, (2) at every real child inner point (p_i,y) gives |v_i|≤√κR because f(p_i,y)≤H. The upper tangent inequality bounds the added loss for displacement u by 2√κR|u|+κu². Take exactly the previous inner halfwidth 2^{-(d-1)}t_j/(8κR); the child surplus is lost by at most half. The outer halfwidth t_j/(aR) follows from true descent, and all mass comparisons are still centered at genuine marginal support points.

All other steps of that recursion use only the product structure, compactness and doubling. They do not change. The dimension drop and the finite large-gap candidate bound are crucial; this is not a claim that arbitrary nonconvex, merely locally smooth or nonsmooth level sets admit the same proof.

Consequently any family of sublevel sets satisfying (1) uniformly has an inner box of a fixed positive fraction of its true mass on these laws, and the full finite outer-cover-plus-inner-margin assertion. This includes bounded-condition quadratic ellipsoids as before, and also the homothets of a fixed norm ball or asymmetric gauge ball whose squared gauge is C¹ and has uniform positive lower and finite upper Hessian bounds off the origin. For the latter, those bounds imply (1) by integration along line segments (continuity of its gradient at the origin follows from degree-two homogeneity and bounded first derivatives on the sphere). This is a sufficient smooth uniformly convex body condition, not an assumption about every convex body.

## 2. Do not assume the family of queried losses has a finite VC dimension

For arbitrary f varying with a uniform (1), it would not be legitimate to import a relative VC estimate for the whole query family without a separate bound on that family. The geometry proved above eliminates that need.

Let N sample observations be iid from ν, and consider any true query E satisfying (1) with ≥k actual surviving stock labels. The stronger result above supplies at most J_d fixed-count outer boxes covering every true support hit. At least one of the outer boxes O_j contains ≥k/J_d sample labels (of the original sample as well, if deletions occurred). Axis-parallel boxes have the standard finite VC dimension (or directly at most (2N+1)^{2d} traces on N real points), and the relative ghost-sample argument in section 3 of the preceding capped-digital packet applies to **boxes**. Uniformly for k≥C ln N, every such heavy box obeys
       ν(O_j)≥c k/N.
Thus the paired actual inner box I_j⊂E has ν(I_j)≥b_d ν(O_j)≥c' k/N. Its latent quantile box contains an elementary prefix box of total depth m=ceil(log_b(CN/k)) as before.

Now apply the identical capped-profile construction and the union of actual sample representatives of the previous packet. Its probabilities depend only on latent box occupancies and the finite set of required cap cells, not on the query family. We obtain simultaneous actual O_{a,d,κ,ν}(N/k) strong nets for **all** f satisfying (1) and all positive thresholds at k≥N^a, with the same polynomial offsets and erasure guarantees. The logarithmic-threshold low-overlap count and the quantitative cap-profile bound of that packet likewise follow from the uniform elementary-box occupancy, without a VC hypothesis on the query family. For ideal support points, the proportion inner-box result directly gives O(1/ε) via the digital net.

A fixed finite mixture of such product laws or of fixed affine images has the same transfer: partition the actual heavy observations by their true generating components, one of which contributes ≥k/q labels. Work in that component's product coordinates and use the finite outer box cover, with the appropriate uniformly conditioned pullback. The box concentration on augmented component/filter labels is still finite dimensional. For a law comparable to a product, use the outer boxes in the product support, coordinate-box concentration for the actual law and the upper comparison to transfer ν(O) mass, and the lower comparison for product cap occupancy as before.

The countable-mixture sublog conclusion from the earlier bounded-condition ellipsoid packet also transfers **when the query family separately has a finite VC upper bound** (as ordinary ball/ellipsoid families do), because the countable tail-repair argument uses a general strong net on its tail sample. It is not claimed for an arbitrary infinite-complexity family of uniformly smooth losses by the present argument. The finite mixture and pure product statement above do not need such a condition.

## 3. One explicit deterministic product stock and one prefix order serve every threshold

For each integer n≥1 set N=b^n for a fixed prime b≥d. Use the full CRT digital stock of degree <n polynomials of the companion packet (the construction also appears in main's 10-jitter chapter), and take its coordinatewise quantile images in S. If ν is atomless, at least one marginal is atomless. The full n-digit Taylor word in any one coordinate determines a polynomial uniquely, so in that atomless marginal different latent coordinates map to distinct physical coordinates. Thus the full image stock has exactly N distinct real sites.

For any axis box O in the product, each inverse quantile coordinate interval has length equal to its ν_i mass, with endpoint conventions causing no change in length. Every nonzero-length interval of length u is covered by at most three elementary b-adic intervals of common depth whose lengths lie between u and bu (including clipping to the unit interval). Their product gives at most 3^d elementary boxes. If such a covering box has total depth l≤n, the CRT rule gives exactly b^{n-l}=N b^{-l} points in it; if l>n, it is contained in an elementary box of total depth n, so has at most one. If an inverse interval has zero length, it contains at most a singleton latent value, and the full Taylor-word uniqueness gives at most one actual image label satisfying it. Consequently every actual axis box satisfies
       |P_n∩O| ≤ C_{b,d}(1+N ν(O)).                          (3)
This is a deterministic upper count, valid even for boxes whose sides cross arbitrary gaps. It is not an assertion of ambient geometric density.

Given ≥k actual query hits, a finite outer box O_j covers at least k/J_d of them. By (3), for k≥K₀ a fixed sufficiently large constant,
       ν(O_j)≥c k/N,  ν(I_j)≥c' k/N.
As in section 2, choose an elementary latent box of total depth
       m=ceil(log_b(CN/k))
inside the actual query preimage. Increase K₀ if necessary so that m≤n. The **substock of actual labels with polynomials of degree <m** hits every such elementary box exactly once in its first m coordinate digits: the first m Taylor coefficients of these labels are the degree-<m CRT table, even though the full labels have n digits and a tail appended at depth n. Thus these real labels form a strong net of b^m=O(N/k) points. For the finitely bounded smaller k<K₀ simply take all N labels, costing ≤K₀ N/k.

As k decreases, the chosen degree bounds increase monotonically. Order the full polynomial stock by increasing degree (arbitrary order within one degree). The prefixes of sizes b^m are exactly the degree-<m substock. Therefore one explicit deterministic real sample **and one nested purchase order** gives O(N/k) for all 1≤k≤N, uniformly for every query f satisfying (1). No random occupancy step is needed. The bound is an existence/architecture result for these deterministic stocks and not for arbitrary same-size free samples.

The same construction may be used after any fixed invertible affine map of the product: pull back a true Euclidean ball to a uniformly conditioned quadratic form. If using a family of uniformly conditioned ellipsoids on that image, the pullback constants remain bounded. It also gives the analogous deterministic low-overlap box-count incidence bound at all sufficiently large k by using exact occupancy of each total-depth m elementary box.

## 4. Exact nonquadratic and actual deterministic Cantor controls

The independent exact replay uses Huber functions
       ψ(t)=t² for |t|≤1, and 2|t|−1 otherwise.
Their derivatives agree at the seams, ψ is convex and its derivative is 2-Lipschitz. Hence a positive quadratic with lower eigenvalue ≥1 plus nonnegative multiples of ψ(l·x−b) satisfies (1), with upper κ given by the quadratic's upper bound plus the sum of w||l||². These are genuine nonquadratic C¹ sublevel sets. The replay computes exact stationary minimizers of every face by enumerating the finitely many Huber regimes, solving the corresponding rational positive quadratic stationary systems, and testing the actual regime conditions and the zero gradient. This is valid even at a regime boundary, since the derivatives agree and the global minimum is unique.

There are 17 independent root nonquadratic losses with rational support gaps and margins down to 2^-147 or smaller; true shallow/deep face descent and normalization are exercised. The exact replay records 43 recursive calls (25 shallow/10 deep/8 zero faces), 252 stationary systems, 1,594 support function values, 644 exact double tangent inequalities across Huber regimes, 116 true gap tests, 26 actual nonlinear descent comparisons, 26 exact face normalizations, 188 entire-box corner margin checks, 42 actual hit-to-patch covers, 36 paired mass checks, and one call with genuinely distinct local margins. Many tested points lie in the affine Huber regimes rather than the central quadratic pieces (1,157 outer-regime and 771 inner-regime incidences).

A separate explicit N=3^5=243 deterministic CRT stock is mapped by the **actual continuous middle-third Cantor quantile**. Every rational latent coordinate's binary expansion is converted into ternary digits 0,2; an eventually periodic expansion gives an exact rational support point. The terminating binary convention gives one valid monotone Cantor quantile variant at its jump values, which is harmless and is used consistently. All 243 real tuples are distinct. Within this same stock, all degree prefixes are checked against every depth-vector box (6,652 actual substock prefix incidences). In addition 18,225 comparisons for actual physical Cantor boxes and their latent quantile intervals match exactly, including 20 zero-mass interval-box controls. These checks test the nesting and physical box count independently of the earlier pseudorandom cap occupancy control. The theoretical strong-net conclusion for every f follows from the exact recursive covering and deterministic count, not from an enumeration of all possible query losses.

The general unrestricted free-ball C1 all-scale and precision-free C2 problems are unchanged: the new results rely on the Cartesian product law/stock and uniform strong-convexity condition. They show, in particular, that broad classes of porous fractals and fixed smooth uniformly convex query shapes do not yield the desired full-log empirical or deterministic-profile examples on these structured stocks.
