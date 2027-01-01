# A universal compact smooth convex circle, and a strict analytic/finite-type obstruction

## Theorem
For every d≥3 there exists one fixed C∞ smooth embedded circle in R^d, all of whose points are strictly exposed (strictly 1-neighborly), such that every finite convex-position oriented affine order type in R^d occurs among finite subsets of this circle. Every zero determinant as well as every sign is preserved in each realization. Unlike the companion proper-line result, the imposed circular parameter ordering of an arbitrary separate list of target labels is not claimed here.

In contrast, for any compact full-affine-dimensional smooth curve with no nontrivial affine hyperplane contact to infinite order, the total number of distinct points in its intersection with any affine hyperplane has a uniform finite bound. In particular, no compact full-dimensional real-analytic curve in R^d, d≥3, can realize all convex-position order types: such types may contain arbitrarily many coplanar vertices of a facet. Thus compact smooth order-type universality requires genuinely flat higher-order contact somewhere, not merely enough geometric wiggles within an analytic curve.

This concerns the finite-order-type aspect of Kalai–Wigderson Problem 3 (2008), not classification of entire continuous face posets or the stronger classical Chebyshev convex-curve definition. The prior companion theorem for a proper line, including arbitrary ordered labels, is in T14920 companion proper-line finite order-type theorem. We use its §§1–2 exact lower-graph normalization and smooth strictly convex interpolation, which preserve all affine determinant signs and zeros via positive projective denominators and then positive affine changes. We give the additional compact accumulation proof below.

## 1. Set up every lower graph stock and sort its first coordinate

Put m=d−1≥2. The oriented finite order types of finite convex-position configurations are countable. Enumerate representative stocks, placing each by the companion §§1–2 in lower position with coordinates (u_i,z_i)∈R^m×R represented exactly on a C∞ globally Lipschitz strictly convex function g_n having everywhere positive-definite Hessian. There are no repeated horizontal coordinates. Before constructing g_n, rotate its m-dimensional horizontal coordinates with determinant +1 so the first coordinate ξ_i of every u_i is distinct (finitely many forbidden directions). Write u_i=(ξ_i,v_i) with v_i∈R^{m−1}, and rescale horizontally so ||u_i||≤1. Translate all vertical data by a constant so g_n(0)=0. All these operations preserve the original oriented order type. We do not need to preserve the original list order as increasing ξ_i; the labels will still identify the correct points and determinant signs.

For each stock choose one C∞ function P_n:R→R^{m−1}, supported in (−2,2), with P_n(ξ_i)=v_i. For example take a sum of small smooth bump functions around the distinct ξ_i, each supported in its own disjoint interval contained in (−2,2), with the appropriate vector value at the center. Its derivatives of any fixed finite order are bounded.

## 2. A radial strictly convex baseline flat at a single point
On the open ball of radius 1/4 in R^m let
   f_0(x)=exp(−1/||x||²) when x≠0,    f_0(0)=0.
This is C∞ and all jets vanish at the origin. For r=||x||>0, its radial profile φ satisfies
   φ'(r)=2r^(−3)e^(−1/r²),
   φ''(r)=(4r^(−6)−6r^(−4))e^(−1/r²).
The tangential eigenvalue of the Hessian is φ'(r)/r=2r^(−4)e^(−1/r²); the radial eigenvalue is φ''(r). Both are positive throughout 0<r<1/4. At the origin the Hessian is zero. Along every nonconstant line segment in the ball the second derivative is strictly positive except possibly at one point, proving strict convexity.

For small a>0 consider the ball B(ae_1,r_a) of radius r_a=a^4. Its points have radius between a−a^4 and a+a^4. For these radii
   1/r²−1/a²=O(a)
uniformly, by the derivative bound O(a^(−3)) times a^4. Thus the exponential e^(−1/r²) is within fixed positive multiplicative constants of e^(−1/a²) for all sufficiently small a. The Hessian eigenvalue formulas then imply, uniformly on B(ae_1,r_a), that
   λ_a I ≤ D²f_0 ≤ Λ_a I,
   λ_a=(1/8)e^(−1/a²)a^(−4),
   Λ_a=C e^(−1/a²)a^(−6),                              (1)
for a single sufficiently large constant C (fixed m) as a→0. Choose a small enough throughout to guarantee these bounds. More generally each ℓ-th derivative on the ball has norm at most C_ℓ e^(−1/a²)a^(−3ℓ), after changing constants: differentiate h(x)=−||x||^(−2), whose ℓ-th derivatives are O(||x||^(−2−ℓ)), and use the chain rule for exp(h). Each term with derivative orders summing to ℓ has a factor at most O(r^(−3ℓ)), and the exponential bound just given controls the prefactor.

Define the affine tangent T_a to f_0 at ae_1 and the positive bump size δ_a=λ_a r_a²/8. In particular δ_a=(1/64)e^(−1/a²)a^4. On this ball the normalized function
   U_a(x)=(f_0(x)−T_a(x))/δ_a
and its derivatives of every fixed finite order are bounded by constants times powers of 1/a, uniformly over the ball. For values and first derivatives use Taylor's Hessian upper bound (1) and radius r_a:
   |U_a|≤Λ_a r_a²/(2δ_a),    ||DU_a||≤Λ_a r_a/δ_a.
The higher derivatives use the derivative bound above divided by δ_a. No exponential factor remains in these ratios. This is the reason for the choice of patch radius a^4 rather than a fixed fraction of a.

## 3. Exact convex insertion with all derivatives of the modification small
For the n-th stock choose a parameter a=a_n small enough, to be specified below, and let the longitudinal scale
   s_a=a^6/100.
Choose a positive transverse scale w_n≤s_a, which may be arbitrarily smaller; its path constraints are in §4. The target horizontal coordinates in the patch are
   X_i=(a+s_a ξ_i, w_n v_i).
Their distance from ae_1 is at most s_a, since ||(ξ_i,v_i)||≤1. Define the strictly convex candidate
   h_n(x)=T_a(x)+δ_a+e_n g_n((x_1−a)/s_a, x'/w_n),
where x' consists of the remaining m−1 coordinates and e_n>0 is a further scale. At the center the perturbation e_n g_n is zero. By the finite global Lipschitz constant of g_n and the fixed positive scales, choose e_n so its Lipschitz constant after rescaling is at most δ_a/(10r_a). In addition choose e_n so all derivatives of positive order ≤n of the normalized perturbation e_n g_n((x_1−a)/s_a,x'/w_n)/δ_a have supremum norm at most 1 on the closed patch. The requisite unscaled derivatives are finitely many continuous functions on a compact set, hence bounded; an arbitrarily small positive e_n satisfies all these constraints. Shrinking e_n does not destroy the exact strict convexity of h_n.

Put V_a=(h_n−T_a)/δ_a. Its values on the ball lie in [0.9,1.1] by the Lipschitz bound and normalization, and its derivatives up to order n have the preceding uniform bounds independent of the stock. At every target X_i,
   f_0(X_i)−T_a(X_i) ≤ Λ_a s_a²/2 ≤ δ_a/4
once a is sufficiently small: the ratio is O(a²) by (1) and the explicit scales. Thus V_a−U_a≥0.65 at these targets. In the annulus 0.9r_a≤||x−ae_1||≤r_a, the Hessian lower bound yields
   U_a(x)≥ λ_a(0.9r_a)²/(2δ_a)=3.24,
so U_a−V_a≥2.14 there.

Use the fixed two-variable smooth maximum M_η from the companion theorem with η=1/16. Define on this patch
   f_n(x)=T_a(x)+δ_a M_η(U_a(x),V_a(x)).
This is equivalently the smooth maximum of f_0 and h_n with smoothing scale ηδ_a by translation equivariance and rescaling (choose the same rescaled kernel). The two inputs have positive-definite Hessians on the patch. Nonnegative partial derivative weights summing to one and the positive-semidefinite Hessian of the smooth maximum show D²f_n is positive definite there, as in the companion theorem. Its exact identity region for input gap >2η ensures:
- At every target X_i, f_n(X_i)=h_n(X_i) exactly.
- On the outer annulus of the patch, f_n=f_0 exactly and hence gluing creates no seam.

The data at these graph points are an invertible orientation-preserving affine image of the normalized stock:
   (ξ,v,z) ↦ (a+s_a ξ, w_n v, T_a(a+s_a ξ,w_n v)+δ_a+e_n z).
Its determinant is s_a w_n^(m−1)e_n>0, so all signs and zeros are preserved exactly despite the very small magnitudes. The initial projective and horizontal transformations already retain the original order type.

We require quantitative control on the whole modification, not merely pointwise small heights. For the fixed two-variable M_η, its partial derivatives of each positive order are uniformly bounded. First derivatives lie between zero and one. Higher derivatives are translation invariant in the common diagonal direction and vanish outside the strip where the input difference has magnitude ≤2η; the remaining difference parameter ranges over a compact interval. Its value differs from the ordinary max by at most η. Together with the polynomial-in-1/a bounds for U_a and the uniform bounds for the first n derivatives of V_a, the multivariate chain and product rules imply constants D_n,N_n such that
   max_{0≤ℓ≤n} sup_{B(ae_1,r_a)} ||D^ℓ(f_n−f_0)|| ≤ D_n δ_a a^(−N_n).   (2)
Here D_n,N_n may depend on n and m, but not on w_n,e_n or stock, since the normalized V_a estimates were fixed. For ℓ=0 this uses the polynomial bound for the values of U_a and V_a; for ℓ≥1 it is a finite sum of products of derivatives with the just established smoothmaximum derivative bounds. Since δ_a=(1/64)e^(−1/a²)a^4, the right side is smaller than a^n for sufficiently small a. This holds for every n separately; no uniform in n constants are needed.

Now choose a_n decreasing with a_{n+1}<a_n/4, and each a_n small enough that the patch lies in the specified ball, all foregoing uniform inequalities hold, and the bound (2) is ≤a_n^n. The first a_1 can be as small as needed. These choices are possible because the exponential dominates every fixed power. The balls centered at a_n e_1 of radius a_n^4 are pairwise disjoint by their rapid separation. They accumulate only at the origin. Set f=f_n on the respective balls and f=f_0 elsewhere. On the punctured domain it is C∞ and has everywhere positive-definite Hessian. At the origin it is also C∞ with the same flat jet as f_0: for any fixed derivative order ℓ, at points in patch n≥ℓ the modification and its ℓ-th derivatives are bounded by a_n^n, whereas ||x|| is comparable to a_n there. For any fixed power N these bounds are o(||x||^N) as n→∞. The corresponding expressions vanish outside the patches. Inductively extend each derivative by zero for f−f_0 at the origin; its difference quotients there tend to zero by these estimates, and the next derivative functions are continuous there by the same estimates. All orders therefore exist and vanish. Consequently the Hessian is positive definite everywhere except the origin, and zero there. The restriction to every nonconstant line segment is strictly convex as in §2.

## 4. One regular compact circle through all finite target stocks
It remains to visit all target horizontal coordinates with a single regular curve; a sequence accumulating with arbitrary wiggles would not suffice. Use a graph path with fixed first coordinate t near zero:
   Γ(t)=(t, Y(t)),
   Y(t)=∑_n w_n P_n((t−a_n)/s_{a_n}).
The supports are disjoint intervals |t−a_n|<2s_{a_n}, because a_{n+1}<a_n/4 and the scales are much smaller than a_n. After choosing a_n, choose the positive w_n≤s_{a_n} so that for all 0≤ℓ≤n,
   sup_t ||(d/dt)^ℓ [w_n P_n((t−a_n)/s_{a_n})]||≤a_n^n,
and also its value supremum ≤s_{a_n}. The finite set of derivative suprema of P_n permits this arbitrary shrinking while retaining w_n>0. Then choose e_n as in §3. This order of choices satisfies both the graph insertion and path derivative constraints without circular dependence, because (2) was uniform over these positively scaled choices. The same flat-jet difference quotient argument as before shows Y extends smoothly across zero with all derivatives zero. The curve Γ is injective and regular since its first coordinate is t, and at t=a_n+s_{a_n}ξ_i it gives the exact target horizontal coordinate X_i. Its transverse displacements can be made as small as desired by additionally shrinking w_n.

To turn this arc into a compact smooth embedded circle in the horizontal domain, start with a sufficiently small smooth planar circle in the (x_1,x_2)-plane passing through the origin and lying entirely in the domain ||x||<1/4. For an explicit straight arc modification take radius R and center (0,R), with the lower arc y=R−sqrt(R²−t²). On |t|<R/2 multiply this lower function by 1−χ(t), where χ is smooth, equals one for |t|≤R/4 and is zero near |t|=R/2. Outside that lower arc leave the circle unchanged. This gives a regular smooth simple closed curve with a straight arc through the origin. The modified lower arc remains disjoint from the original upper arc at those x_1-coordinates (their y ranges are separated), and is a graph, so the curve remains embedded. Use a_1<R/16 and transverse wiggles with absolute values much less than R; replace the straight arc by Γ. The perturbations have support well inside that straight arc, and can be made small enough in norm that the new portion is disjoint from the upper arc and any non-neighboring parts; the rest of the lower arc outside the straight interval has different first coordinates. This yields a smooth regular embedded horizontal circle, using the other transverse directions as well when m>2.

Lift this circle through the graph of f into R^d. The lift is a smooth embedded circle because horizontal projection recovers the original circle. It contains every constructed target stock exactly. For every point on the lift, the tangent affine functional of the differentiable strictly convex f supports its entire graph over the convex domain and vanishes only at that point: strict convexity on segments implies the strict tangent inequality at distinct points. Therefore every point on the resulting circle is strictly exposed in the convex hull of the circle. Its affine hull is R^d because at least one enumerated stock is full-dimensional. This proves the compact universality assertion.

## 5. A necessary infinite-order flat hyperplane contact; analytic impossibility
Let γ:S¹→R^d be any smooth embedded compact curve whose full affine hull is R^d. Suppose there is no uniform bound on the number of distinct points belonging to intersections with affine hyperplanes. For a sequence of affine forms ℓ_N with arbitrarily many distinct zeros on the curve normalize coefficients (constant included) to unit Euclidean norm. We may pick forms with at least N² distinct zeros. A partition of the parameter circle into O(N) arcs of diameter O(1/N) yields one arc containing at least cN of these zeros, after accounting for endpoints by assigning each parameter to a single arc. Pass to a subsequence along which the arc centers converge to some parameter t_0, and the normalized coefficient vectors converge to a unit nonzero coefficient vector of ℓ.

For every fixed k≥0, once enough zeros lie in a chosen arc, repeated Rolle's theorem applied in a local angular parameter interval yields a zero of the k-th derivative of ℓ_N∘γ between them. The interval shrinks toward t_0; after a choice of one local circle chart around t_0 all sufficiently late arcs lie in that chart. The normalized coefficients converge, so by smoothness every fixed derivative of ℓ_N∘γ converges uniformly to that of ℓ∘γ on a compact subinterval of the chart. The obtained derivative zero positions tend to t_0. Thus
   (d/dt)^k (ℓ∘γ)(t_0)=0 for every k≥0.
The affine form is nonzero, and its composition is not globally identically zero because the curve's affine hull is full.

If γ is real analytic, all vanishing jets force ℓ∘γ to vanish identically on the connected parameter circle, contradiction. More generally the same contradiction holds whenever the curve has the stated finite-type condition of no nontrivial infinite-order hyperplane contact. The incidence bound therefore follows. No complexification or degree bound is needed for this regularity conclusion.

In d≥3 one can choose arbitrarily many vertices in a (d−1)-dimensional supporting facet (for example a large polygon in a two-dimensional subspace of that facet plus other vertices to span the facet), and add an apex to form a full-dimensional pyramid, all vertices in convex position. The order type requires the arbitrary coplanar vertices to remain in one hyperplane: the facet spans its (d−1)-flat and the corresponding determinant zeros with an affine basis of these facet points force every other listed facet vertex to be in that flat. Every nonzero needed full-dimensional determinant with the apex is retained. Hence an order-type-universal curve would have unbounded finite hyperplane intersections. The analytic and finite-type obstructions rule this out. This necessity is consistent with the smooth universal construction, whose graph and path have flat jets at the accumulation point.

## Scope and consequence
The two companion theorems give precise broad answers to the finite order-type aspect of the Kalai–Wigderson R/S¹ problem: in the strict exposed-position sense, there is no finite combinatorial restriction beyond convex position itself in d≥3, even for one smooth compact circle. Parameter order universality is established on the proper line, not on the compact circle. Compact real-analytic (or finite-type) curves are rigorously different. This does not classify entire continuous face spaces or resolve the separate isometric maximum-volume Problem 5.
