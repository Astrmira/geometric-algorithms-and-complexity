# An exact ordinary-ball offset model for arbitrary finite p-Vietoris–Rips metric spaces via indefinite distance geometry

Status: analytic theorem, root reviewed. Gives a common finite-dimensional geometric model even outside negative type. It does NOT settle the full external question of existence of a same-label simplicial complex for arbitrary finite p-VR, but supplies a direct route from every such metric topology to ordinary variable-radius Euclidean ball geometry.

## Statement

Let X={1,...,n} be any finite metric space, 1≤p<∞, D_ij=d(i,j)^p. Let P=I−11ᵀ/n and symmetric centered Gram
                G=−(1/2)PDP.
Split its positive/negative spectral modes into coordinates u_i∈R^a, v_i∈R^b, meaning G_ij=<u_i,u_j>−<v_i,v_j>, a,b its positive/negative inertia. Then exact pseudo-square identity is
                d(i,j)^p=||u_i−u_j||²−||v_i−v_j||².       (1)
In particular u_i are distinct and i↦v_i is 1-Lipschitz as a map on the embedded u_i stock.

For threshold h=R^p/2>0 define ordinary variable-radius intersection
  Z_h= ⋂_(v∈conv{v_i}) ⋃_(i=1)^n B(u_i, sqrt(h+||v−v_i||²)),
where balls all STRICT open for original strict VR_p definition, or all CLOSED for closed version. Then the canonical u-coordinate mean map
               w ↦ U(w)=Σ w_i u_i
is a homotopy equivalence from VR_p(X;R) to Z_h, for both conventions, at every scale. It commutes exactly with all scale inclusions. The model lives in Euclidean dimension a (number of positive centered Gram eigenvalues), not original label simplex dimension n−1. When b=0 (negative-type D), the intersection index is singleton and this is precisely ordinary offset radius sqrt(h) known from previous theorem. In general it is an intersection over a compact convex parameter set of real Euclidean ball unions with explicit radii; not an abstract nerve substitution.

The strict Z_h is an open bounded semialgebraic subset of R^a. In particular when a=1 all components are contractible and number ≤n (proof below), giving an affirmative exact subcomplex-existence answer for that inertia subcase of Adams–Mémoli–Moy–Wang 2024 §9 Question8, though arbitrary higher a remains open. Closed case a=1 similarly finite union intervals/points.

## 1. Indefinite embedding

Symmetric double-centering reconstructs distances whose diagonal zero by D_ij=G_ii+G_jj−2G_ij (expand row/column means; their cancellation is elementary). Spectral theorem for G yields decomposition into positive eigenvalues times rank-one coordinate matrices minus negative ones times rank-one coordinate matrices. This is (1). Since D_ij>0 for i≠j, u_i≠u_j and ||v_i−v_j||≤||u_i−u_j||. The map extends 1-Lipschitz to ambient Euclidean if desired by Kirszbraun, but no extension theorem needed below. Let weights w∈Δ^{n−1}. Define corresponding means U=Σw_i u_i and V=Σw_i v_i, variances Var_u=Σw_i||u_i−U||² and Var_v similarly. Then
       Q(w)=Σ_(ij) w_i w_j d(i,j)^p=2(Var_u(w)−Var_v(w)).
Nonnegative by original distances; this is the actual p-diameter power.

## 2. Two-sided incidence

For z∈R^a put
       F(w,z)=Q(w)/2+||z−U(w)||²
             =Σ_i w_i ||z−u_i||² − Var_v(w).
Fix h and consider T_h={(w,z): F(w,z)<h} (closed ≤h analogous). Projection to w has image exactly VR_p threshold, and straight deformation of z→U(w) in each fiber preserves F≤/<h and gives explicit graph retract.

For fixed z, F is convex continuous in w: first term affine, minus Var_v=||V||²−Σ w||v_i||² convex. Thus projection to z has nonempty convex fiber on its image W_h={z:min_w F(w,z)<h}, or ≤h. The map f_min(z) continuous (compact weight simplex, continuous F), image open or closed; bounded because F=Q/2+||z−U||²≥||z−U||² and U in compact conv u_i. Also semialgebraic by existential polynomial elimination (even p real, D entries fixed real constants).

Strict case: W_h open subset of Euclidean hence paracompact. For a valid z choose one witness w_z with F(w_z,z)<h; this same weight distribution works on an open neighborhood by continuity. Choose a locally finite continuous partition of unity subordinate to these neighborhoods, set w(z)=Σφ_j(z)w_j for their witness weights. Convexity in w ensures this remains in fiber, continuous, gives actual section projection to z. Mix every w in its fiber to w(z), convexity preserves strict constraint. This gives deformation retraction T_h≃W_h. Composition with graph of first projection is exactly mean U(w), so natural homotopy equivalence.

Closed case: T_h compact (weights compact and bounded z) and semialgebraic, W_h compact semialgebraic; projection onto W_h proper surjection with convex compact nonempty fibers, hence actual homotopy equivalence by Smale's proper mapping theorem plus CW Whitehead. Apply componentwise because all semialgebraic finitely many path components; a proper closed surjection with connected fibers maps connected-component decomposition consistently (preimage of connected base component connected; follows by separating disjoint compact pieces and images otherwise). First projection still explicit graph retract, so mean equivalence at closed threshold. At closed h=0 zero energy only vertices (positive offdiag) and W_0=image u_i; trivial. Strict zero empty. All forward mean maps independent h, so filtered natural.

## 3. Minimax turns W into intersection of real ball unions

For fixed w,z, ordinary v-variance has exact minimizer V(w) over all v∈R^b:
       Var_v(w)=min_v Σ_i w_i||v−v_i||².
The minimizer lies in compact convex Vstock=conv{v_i}. Hence
       F(w,z)=max_(v∈Vstock) Σ_i w_i( ||z−u_i||²−||v−v_i||² ).
For fixed z the displayed payoff affine in weights w, concave continuous quadratic in v. Both Δ and Vstock compact convex; elementary convex-concave minimax (Sion / von Neumann applicable) gives
      min_(w∈Δ) F(w,z)
       =max_(v∈Vstock) min_i[||z−u_i||²−||v−v_i||²].        (2)
Here minimum over weights of linear expression is exactly minimum label. Both extrema attained continuous compact. Therefore min_w F<h iff for EVERY v∈Vstock there exists i with ||z−u_i||²<h+||v−v_i||² (strict pointwise ⇔ strict maximum by compactness). Same for ≤. This is exactly stated Z_h intersection, so W_h=Z_h. All radii real positive at h>0. Formula (2) also gives equivalent condition that the system of inequalities ||v−v_i||²≤||z−u_i||²−h for all i has no solution in Vstock (strict case), with appropriate strict/closed dual endpoints. No claim of finite parameter reduction beyond compact semialgebraic description.

This provides an exact ordinary-ball interpretation even when objective quadratic on probability simplex is globally nonconcave; the earlier direct full-face radial proof required negative type and fails generally (crosspolytope example). If b=0 variance v zero and Z_h ordinary open/closed offset, recovering negative type theorem. It also identifies the correct geometry of arbitrary sign indefinite kernel without requiring the distance power itself be Euclidean.

## 4. Positive spectral dimension one consequence

If a=1, semialgebraic Z_h is a finite union of intervals/points, hence each connected component contractible. Number components ≤n: for any measure w with Q(w)<R^p (or ≤), some label i has expected cost L_i=Σ_j w_j D_ij ≤Q(w) because weighted average over i equals Q(w). Along mixture to its Dirac e_i, quadratic
       Q((1−t)w+t e_i)=(1−t)²Q(w)+2t(1−t)L_i
                         ≤(1−t²)Q(w)≤Q(w).
Thus every path component contains a vertex; components at most n. By mean equivalence Z_h components match VR. Therefore VR homotopy equivalent to a discrete subcomplex of at most n original labels (choose one from each component). This is an exact affirmative subcase of the weaker Question8. For a=2 the model is planar open/closed semialgebraic topology, suggesting further graph-type bounds, but no full exact n-vertex realization claim is made here.

External correspondence: Adams, Mémoli, Moy, Wang, The persistent topology of optimal transport based metric thickenings, AGT24(1) 2024, arXiv:2109.15061 §9 Q8 PDF p48 asks whether arbitrary finite p-VR homotopy equivalent to some simplicial subcomplex on same original n labels. This theorem supplies exact metric geometric model for all finite cases and inertia-one answer, not full arbitrary subcomplex existence. Q8 remains open here outside proven negative type and a=1 scope. Related earlier exact negative-type offset theorem and natural-model counterexample:
T16065
crosspolytope addendum (forthcoming)
No relationship to cryptographic/algorithmic complexity claims or unrestricted H(16,3).