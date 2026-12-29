# Relative-clearance strong nets via no-accumulation repair of approximate curvature chains

This gives a finite-precision analogue of the exact shape-width law. It is an upper bound under an explicit relative clearance promise. It does not assume all narrow-axis-ratio families are pseudodiscs without such clearance.

For a centered ellipse K let S be its positive support matrix (h_K(n)=sqrt(n^T S n) for unit n). Its curvature radius r_K(θ) satisfies
    r_K^{-2/3}(n)=n^T C_K n,   C_K=S/(det S)^{2/3}.
For η≥0 define an ordered approximate chain as a finite sequence of shapes K_1,...,K_m such that
    r_{K_i}(θ)≤(1+η) r_{K_j}(θ) for all i≤j and all θ.               (1)
For arbitrary rotated ellipses (1) is precisely the matrix condition
    C_{K_i} ⪰ (1+η)^(-2/3) C_{K_j}.
In the fixed-axis case it is equivalent to
    (a_j/b_j²) ≤(1+η)(a_i/b_i²),  (b_j/a_j²) ≤(1+η)(b_i/a_i²).
The relation with a tolerance alone need not be transitive; we expressly require (1) for every ordered pair, not merely consecutive shapes. Let w_η be the smallest number of such sequences covering the relevant finite shape set.

**Geometric repair lemma.** Each sequence satisfying (1) has centrally symmetric positive-curvature convex replacements K̃_j forming a true Minkowski summand chain, with
    K_j ⊆ K̃_j ⊆ (1+η)K_j                                       (2)
simultaneously, with no error accumulating with the number of shapes.

Proof: for centered symmetric bodies all radius functions are π-periodic. Put r̃_j(θ)=max_{i≤j} r_{K_i}(θ). They are continuous positive π-periodic functions, nondecreasing pointwise in j, and
    r_{K_j} ≤ r̃_j ≤ (1+η)r_{K_j}.
For any nonnegative π-periodic continuous radius function r, the centered support function associated to it is
    h(θ)=(1/4)∫_0^{2π} |sin(θ−φ)| r(φ) dφ.                      (3)
The integrand |sin(θ−φ)| is the support function of the centered tangent-direction unit segment at normal φ. Positive integration yields a convex support function (uniform limits of positive Minkowski sums). The kernel has distributional h''+h equal to twice the antipodal Dirac comb; by π-periodicity (3) satisfies h+h''=r. It is the unique π-periodic solution of this equation because the homogeneous cosθ,sinθ solutions are anti-periodic. Thus (3) recovers the original ellipse support from its radius. Moreover if r_1≤r_2 pointwise, the difference of the corresponding supports is the support function obtained from nonnegative r_2−r_1. Consequently the r̃_j bodies form an exact summand chain, and their support inequalities give (2). They have continuous positive curvature radius, so are within the chain pseudodisc arguments (finite generic center perturbations can also be made). No repeated approximation or error propagation is used.

## Net bound with relative clearance

Suppose every queried strict trace considered on a finite stock is available in some translate c+K whose outside sites obey the relative clearance condition
    p∉c+(1+δ)K  for every site outside the trace,
for a fixed δ>η. The inside sites need only be inside K (for closed convention they may touch, then use tiny enlargement). This condition follows, for instance, from a two-sided relative metric clearance. Replace each finite trace witness by the repaired body at the same center from its approximate chain. Equation (2) preserves all included sites and every outside site strictly; hence the original robust trace family is contained in the new exact-trace family of w_η Minkowski chains. By the general convex shape-width strong-net theorem, and independently the usual ellipse VC bound,
    primal robust net O(R log(2+min(w_η,R))).
For an unrestricted family take one robust witness per finite trace, so the finite argument suffices. For a dual problem with a finite set of robust incidence witnesses the analogous chain-summing bound is O(R min(w_η,1+log R)), but no such clearance promise can be imposed on every continuous-plane point including boundaries without specifying which deep points count. We claim the general robust primal bound.

Computationally for coaxial ellipses one can round log(a/b²) and log(b/a²) into bins of width log(1+η), order the rounded pairs by decreasing product order and use a chain partition. A chain of rounded pairs satisfies (1) for all ordered pairs because each coordinate can increase by at most one bin's factor within a common bin. For arbitrary rotations (1) has the stated two-by-two positive semidefinite test.

For the fixed C4 affine law over s interval of length L, the inverse curvature coordinates are exp(−c+(3−λ)s) and exp(−c−(λ+3)s). When |λ|<3, order s in the direction in which the increasing coordinate has smaller positive exponent 3−|λ|. On every subinterval of length log(1+η)/(3−|λ|) the all-pairs condition holds. Thus
    w_η ≤ 1+ceil((3−|λ|)L/log(1+η)).
In particular whenever (3−|λ|) L=O(δ), use η a fixed fraction of δ to obtain linear robust primal size O(R), even on the inner side of the exact curvature-order threshold. For |λ|≥3 the exact width is already one. The formula is a relative-clearance, spread and curvature-deficit *upper bound*, not an asserted sharp full precision classification; its linear dependence in η is conservative compared with the quadratic opening deficit for nondegenerate pairs.

## Independent rational zonotope controls

The analytic replacement (3) can be approximated by actual rational zonotopes on a shared rational stereographic direction grid, with exact nondecreasing generator weights. The companion replay takes four distinct comparable-in-tolerance (but exact-incomparable) equal-area axis ratios a∈{1,51/50,26/25,21/20}, b=1/a. All radii lie between (20/21)^3 and (21/20)^3, so pair ratios <(21/20)^6; more sharply for fixed θ, compare the two inverse curvature coefficients with endpoint ratios ≤(21/20)^3<6/5. The all-pairs sequence satisfies η=1/5.

On φ∈[−π/2,π/2] use t=tan(φ/2)∈[−1,1]. Formula (3) becomes
    h(n)=∫_{−1}^1 |n·v(t)| r(t)/(1+t²) dt,
where v(t) is the rational unit tangent. The script uses N=128 rational midpoint directions and upward rounding of the algebraic radii to a 2^-16 mesh, with exact squared comparisons. Taking running maxima of these rounded radii gives exactly nested generator weights, hence actual zonotope summand relations. Uniform approximation error is bounded by a Lipschitz midpoint bound: on this range r≤(21/20)^3<6/5 and |dr/dt|≤6(a²−b²)/b^5<2. The max of finitely many such functions is equally Lipschitz. The integrand Lipschitz bound is ≤4(6/5)+2<7, so total support error is ≤14/N plus 2/2^16. The finite control also checks the actual strict incidences of a rational stock directly, using the polygon facet support tests at every generator normal, not relying on the sampling error bound to infer membership. It reports the actual shared-grid summand relation and preserved two-sided-margin traces. This supplements but does not replace the all-angle analytic lemma.
