# Fixed-stock first nonconic specialization extends to every strict trace, not only pairs

## Addendum theorem

Under the same arbitrary real-analytic nonelliptic oval germ and generic fixed finite iid AC angular stock as c4_analytic_germ_fixed_stock_tangent_final, the one-sided exact tangent specialization holds for the ENTIRE family of strict traces of a common quadratic shape: EVERY finite group of requested subsets S⊂[n] (not restricted to size two) is simultaneously realizable by one actual SPD shape with request-specific affine terms iff it is simultaneously realizable by one tangent B vector for

    h(θ)+B1cos2θ+B2sin2θ+a·u(θ)+d,

for all sufficiently small positive e (stock-dependent threshold common to all groups). Thus all finite set-cover costs for any target trace subfamily, not just pair palette, eventually equal their tangent version. No claim about non-strict boundary labels or n-uniform threshold. This follows from same generic four-node line arrangement and its exact sign feasibility, replacing pair-specific equal-boundary argument by signed affine feasibility.

## Proof

For finite stock at e, with normalized effective shape B and W_e(B;θ) as in original theorem (scaled residual + x_e^T Bhat x_e), choose label σ_i=−1 for an inside point, +1 for outside. A subset realized strictly iff there exists real affine coefficient v=(d,a1,a2) with

    σ_i [W_e(B;θ_i)+v·X_i]>0 for all i,
    X_i=(1,x_e1(θ_i),x_e2(θ_i)).

Set matrix A with rows σ_i X_i, c_i=σ_i W_e(B;θ_i). The affine image c+range(A) intersects the open positive orthant iff for every nonzero λ≥0 with λ^T A=0, one has λ·c>0. Necessity direct from positive vector. Sufficiency by separation of the affine subspace disjoint from open convex orthant: if no intersection, a nonzero separating functional λ has finite inf over positive orthant, hence λ≥0 with inf=0, and finite sup over affine subspace forces λ^T A=0, λ·c≤0, contradiction. This is ordinary finite-dimensional separating hyperplane theorem with one set open; affine subspace closed and unbounded causes no issue since orthogonality necessary. Normalize any relevant λ by Σλ_i=1; compact feasible polytope of λ, possibly empty. If nonempty, the minimum of linear functional λ·c attained at an extreme point. Every extreme λ has support at most4 because equalities A^T λ=0 plus Σλ=1 have rank at most4: if support size>4, a nonzero vector supported there annihilates all four equalities, so ± sufficiently small perturbations of λ remain nonnegative and feasible, contradict extremality. No affine dependency on ≤3 distinct convex stock vertices, because any three not collinear and two distinct, sign multiplication doesn't affect independence. Thus all such extreme supports exactly4.

On a four-set I, vector w_i=λ_i σ_i is a nonzero affine null row, proportional to canonical alternating minor row w_e,I of prior theorem (every component nonzero). Positive λ possible iff σ_i matches signs of w_e,I on I or of its negative. Each such signed four-set indeed yields a feasible normalized λ supported there, whether or not separately shown extreme (in fact extreme by one-dimensional dependency). Therefore entire trace feasibility is EXACTLY list of inequalities

    sign_orientation · L_e,I·(B1,B2,1)>0

for all four-sets I whose affine circuit sign aligned with labels, where L_e,I projects canonical affine null row against effective shape functions h_e,x_e1²−x_e2²,2x_e1x_e2. Orientation sign fixed in e for each I and label set since all affine minors nonzero continuous for convex stock near circle. This is precisely the same four-node affine line arrangement (4) of original tangent theorem, no additional shapes or coefficient rows. If no relevant dependency, subset always feasible at any B. This includes full and empty labels; even if algebraic empty negative set gives no real ellipse, any SPD shape can choose a sufficiently small genuine ellipse away from stock, so empty trace always possible; full trace by sufficiently large ellipse. For nonempty inside set strict inequality at selected point guarantees level ellipse nondegenerate.

For a group of requested subsets, each has its own affine terms, same B; conjunction simply union of its finite signed halfplane lists. Original theorem proves all generic zero triple determinants iff union of three quadruples size5 (structural), all distinct normals nonparallel, orientation stable; triple feasibility by affine normal relation and finite Helly gives all-plane signed-list feasibility exact for small e. Finite B witnesses at e=0 remain feasible and actual Q_e+e^k Bhat SPD eventually. Conversely actual shapes even B→∞ cannot realize tangent-infeasible signed list. Finitely many groups of subsets on fixed n, so choose common threshold. This proves full extension without assuming pair labels or selecting equal-boundary values.

Two-sided duality: for negative e, if analytic conic residual first order k odd, divide actual restriction by positive |e|^k. Its tangent profile is −h, with same B free after Q=Q_e+|e|^k Bhat. All proofs apply independently. At limiting tangent level, negating B,a,d and entire restriction gives exact bijection between trace S for h and complementary trace [n]\S for −h, preserving common B groups. Thus generic finite stock positive- and negative-side repertoire families are complement-dual for odd first nonconic order, for any list of requested subsets. (For even k both sides have same h specialization.) This is exact finite-stock geometry not leading coefficient equality for pair versus complement palette, nor global uniform stochastic rate for all subset families.

## Immediate stochastic tangent corollary (pair repertoire only)

If the uniform global analytic-germ all-fixed-moments theorem is independently accepted, its sharp order transfers to the circle tangent model T_h(n) for EVERY analytic h∉L_2. Construct x_e=(1+e h/2)u, positively curved small e; its first nonconic jet class is [h] (circle residual divided by e tends h, five-anchor fit only changes Fourier≤2). For each fixed n generic finite stock theorem gives E_e(P_n)=T_h(n) eventually as e→0+, a.s.; bounded by n choose2 for actual pair repertoires and hence also tangent pair repertoire eventually. Dominated convergence for fixed n gives E[T_h(n)^u]=lim_e→0 E[E_e(P_n)^u]. Uniform e sharp moment bounds transfer exactly, so Θ((M0/log^.2)^u) for all fixed u. This is only order, not proof of conjectured limiting leading coefficient or coupled same-jet convergence.

This addendum depends on existing generic fixed-stock line arrangement proof; it adds oriented signed affine dependence separation but no new genericity assumption. All main trace claim independent of stochastic moment corollary.
