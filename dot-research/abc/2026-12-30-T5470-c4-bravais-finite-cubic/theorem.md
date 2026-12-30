# Exact finite two-metric Bravais feasibility, arithmetic cubic response near every nontrivial resonance, and a one-sided exact density branch

This refines the preceding all-aspect true Bravais interval bounds for two actual equal-area ellipse metrics. Different primitive triangles in the two metrics remain allowed throughout. Normalize Q_1 to I, let Q_2=Q have det1 and eigenvalues k²,k^{-2}, k≥1, and write rho_0=2/(3sqrt3). All densities below are divided by rho_0 (and by the common physical area scale if not normalized). This packet concerns the **Bravais** optimum; the earlier near-palette theorem supplies arbitrary-stock equality only within its stated close-shape regime.

Three conclusions:

1. For algebraic k, the exact Bravais density is the value of an explicit finite semialgebraic optimization (as a mathematical existence/decision statement, no complexity bound). It keeps all necessary distinct primitive triangles.
2. At any fixed nontrivial resonance λ>1, with Δ=|log(k/λ)| sufficiently small, the optimal density multiplier is
`1+3Δ²/4+(1/8) min_{A:,lambda(A)=lambda} C_±(A) Δ³+O_lambda(Δ⁴),`
where the sign is + on the side k>λ and − on the side k<λ. The finite coefficients are exactly arithmetic from the Eisenstein-pair numerators of the lattice automorphism A.
3. At the first nontrivial resonance λ=sqrt3, there is an exact increasing-side Bravais branch for every k∈[sqrt3,sqrt(2+sqrt7)]:
`rho_Bravais(k)=rho_0 P_-(k/sqrt3).`
For k<sqrt3 sufficiently close to sqrt3 the exact other-side branch is rho_0 P_+(sqrt3/k). The latter interval is existential, not given an explicit width. The asymmetric cubic coefficients are −1/4 and +1/4 respectively.

## 1. Shape-bubble feasibility and finite exact algebraic reduction

Fix the side-sqrt3 triangular lattice Λ and reference edge directions 0,π/3,2π/3. For a determinant-one SPD shape metric S define
 Φ(S)=S_11[(S_11+3 S_22)²−12 S_12²]/16.
This is precisely the product of the three quadratic forms along those unit edge directions. For an affine triangle of physical area A, with normalized shape metric S, its squared metric circumradius is (A/A_0) Φ(S), A_0=3sqrt3/4. If the shape eigenvalues are e^t,e^{-t}, t≥0, and high-eigenvalue axis angle α, then
 Φ(S)=(1+cos6α)/2 · P_+(e^t) + (1−cos6α)/2 · P_-(e^t),
where P_+(s)=(s²+3)²/(16s) and P_-(s)=(3s²+1)²/(16s³) as before. Both strictly increase away from t=0, so for any β≥0 the bubble
 B_β={S SPD, det S=1, Φ(S)≤1+β}
is compact and radially star-shaped about I in shape-distance coordinates. It is in particular connected; at β=0 it is {I}.

The genuine Bravais density multiplier is at most 1+β iff there exist an actual orientation-preserving lattice automorphism A of Λ and shapes S,W∈B_β with
`d(S,A^T W A)=2log k.`
To prove necessity, take two actual metric Delaunay primitive triangles of the same covering lattice, as in the preceding true-Bravais bracket proof. If F is the area-normalized affine map of the first triangle, put S=F^TF and W=(M F A^{-1})^T(M F A^{-1}) for the second, where M=Q^{1/2}. Then A^T W A=F^T Q F and the relative shape distance is that of I,Q, namely 2log k. The radius multiplier for each triangle is bounded by 1+β if density≤rho_0(1+β), so S,W∈B_β. For sufficiency, any pair S,T=A^T W A with this distance has a common determinant-one congruence realization: S^{-1/2} T S^{-1/2} has eigenvalues k²,k^{-2}, so it equals R^T Q R for some rotation R. Take F=R S^{1/2}. Then F^T F=S, F^T Q F=T, and the two actual primitive triangle bases are FΛ and F A^{-1}Λ, the same lattice. Scale their area to A_0/(1+β). The two respective actual transformed triangle tessellations have radius≤1 and cover each metric, as proved before. This realizes the claimed density.

For fixed A and β, the distance values over S,W∈B_β form a closed interval by compactness and connectedness. It contains the center distance d(I,A^T A)=2log λ(A), where λ(A) is the largest singular value of the true automorphism.

The automorphisms needed to decide the exact optimum can be finitely bounded. Choose any algebraic upper U on the multiplier, e.g. the preceding P_+(e^Δ) from a known nearest or merely known resonance (even the same-triangle upper suffices). Since P_-(s)≥(9/16)s, every Φ≤U has its shape eigenvalue s≤S_0=16U/9. Using the condition-number inequality for F and M F A^{-1}, any feasible A has k/S_0≤λ(A)≤k S_0. In the standard Λ basis its matrix B is integer SL2 and has norm≤sqrt3 λ(A) (the reference basis condition number is sqrt3). Thus enumeration of integer matrices with entries |B_ij|≤ceil(2kS_0) is sufficient. With this finite list and β∈[0,U−1], the feasibility consists of det(S)=det(W)=1, symmetric positive definite conditions (first diagonal>0), the two rational cubic inequalities Φ≤1+β, and the polynomial trace identity
 `tr(S^{-1} A^T W A)=k²+k^{-2}`
where S^{-1} is its polynomial adjugate under determinant one. For algebraic k these are finite semialgebraic optimizations with algebraic coefficients. Compactness gives an attained minimum, and standard real quantifier elimination yields an exact algebraic value. This is an exact finite characterization, not an approximation or a claim that the enumeration is efficient.

## 2. Radial expansion of the covering bubble

Work locally at any fixed nontrivial resonance λ>1. By expanding the rational expressions in e^t,
 Φ(exp(t H_α))=1+(3/4)t²+(1/4)t³ cos6α+O(t⁴),
where H_α is the symmetric trace-zero matrix with eigenvalues ±1, high axis α. Use the Euclidean tangent inner product <X,Y>=tr(XY)/2 on symmetric trace-zero matrices; H_α has norm one, and tangent angle is twice physical high-axis angle. All angular derivatives of the displayed remainder to any fixed order are uniform.

Put u=sqrt β. The maximal t on the radial ray at angle α is
 t_max(α)=a u−b cos6α u²+O(u³),
 a=2/sqrt3,quad b=2/9.
This follows uniformly, also with angular derivatives, by substituting t=u v and using the smooth implicit function theorem for (Φ−1)/u²=1 around v=2/sqrt3, whose derivative is nonzero; the input expansion is analytic in t and α and radial monotonicity identifies the unique positive boundary. In particular these radial bounds are uniformly Θ(u).

Fix an automorphism A with oriented singular decomposition A=L diag(λ,λ^{-1}) R^T. Write α_L,α_R for the physical high left/right axes, H_L,H_R for the associated tangent matrices. In normal coordinates S=exp(X), W=exp(Y), the shape distance is the real-analytic function near X=Y=0
 f(X,Y)=arcosh[ tr(e^{-X} A^T e^Y A)/2 ],
since its center value d_A=2logλ>0. The first derivatives are
 df(X,Y)=−<H_R,X>+<H_L,Y>.
Indeed A^T A=cosh(d_A) I+sinh(d_A) H_R, and A A^T has the matching H_L form; differentiate trace and arcosh, noting trace-zero tangent components. For sign ε=+1 (increasing distance) the aligned unit tangent directions are −H_R,+H_L; for ε=−1 they are +H_R,−H_L. Along the entire aligned two-dimensional subspace the signed distance deviation is exactly linear: taking X=−ε t H_R, Y=ε s H_L gives ε(f−d_A)=t+s for sufficiently small t,s (indeed while the directed center separation remains positive). Thus the homogeneous quadratic part of its Taylor expansion vanishes on that subspace.

## 3. Uniform sharp distance-extremum expansion, including off-axis control

Let D_A^ε(β)=max over S,W∈B_β of ε(d(S,A^T W A)−d_A). Let n_0,m_0 be the two aligned unit directions in the preceding section, and χ_1,χ_2 their corresponding physical cos6 phases. We claim
`D_A^ε(β)=2 a u−b(χ_1+χ_2)u²+O_A(u³).`
A lower bound (even without the error) is the two aligned radial endpoints, whose distance deviation is exactly their sum by geodesic linearity.

To bound all other directions write X=t n, Y=s m with unit tangent directions n,m (choose them arbitrarily if the radius is zero), and let q=||n−n_0||, q′=||m−m_0||. The linear term in X is t(1−q²/2). If this cosine is nonnegative, maximize t on that radial ray, use uniform t_max≥c u, and use the Lipschitz dependence of the angular u² coefficient on unit tangent direction. This gives
 linear_X ≤ t_max(n_0)+C u² q−c′ u q²+O(u³).
If the cosine is negative, the linear term is ≤0 and the same inequality holds with a sufficiently small c′ because q≤2 and t_max(n_0)≥c u. The Y term obeys the same bound. The homogeneous quadratic in the Taylor expansion is zero on aligned X_0=t n_0,Y_0=s m_0; subtract that value and use bilinearity together with ||X−X_0||≤O(u)q, ||Y−Y_0||≤O(u)q′. Its absolute value is thus O_A(u²(q+q′)). The analytic Taylor remainder is uniform O_A(u³). Completing the square in each q gives C_A u² q−c′ u q²≤O_A(u³), so the total cannot exceed the two aligned radial endpoint sum by more than O_A(u³). This proves the claim with no assumption that arbitrary off-axis extrema lie exactly on the geodesic.

The phases on the increasing side are
 χ_1=cos6(α_R+π/2)=−cos6α_R,
 χ_2=cos6α_L.
On the decreasing side both signs reverse. Define C_+(A)=cos6α_L−cos6α_R, C_−=−C_+. Then the distance-extremum expansion is 2 a sqrt β−b C_ε β+O_A(β^{3/2}).

For k→λ put Δ=|log(k/λ)|. Its required signed distance change is exactly 2Δ. The compact connected distance interval contains the center value, so feasibility on each side is equivalent to D_A^ε≥2Δ. Inverting the uniformly controlled expansion gives the best multiplier excess for this A:
 β_A(Δ)=Δ²/a²+(b/a⁴) C_ε Δ³+O_A(Δ⁴)
 =3Δ²/4+C_ε Δ³/8+O_A(Δ⁴).
For example the inversion follows by setting u=Δ/a+[b C_ε/(2a³)]Δ²+O(Δ³) and squaring; upper/lower brackets from the remainder justify this without any differentiability assumption on the optimized D function. The distance interval grows continuously with β by the radial parameterization, so the infimum is the attained boundary value for nonzero Δ.

For a fixed resonance λ>1, its value is isolated in the locally finite spectrum. As k→λ, the leading Bravais bound tends to 1 via this λ. Any candidate A with a different singular value is separated in contrast, and the previous P_- lower bound then stays strictly above 1; equivalently the condition-number finite bound restricts feasible λ(A) to a shrinking interval of k. Hence for all sufficiently close k only the finitely many lattice automorphisms with singular value exactly λ can matter. Taking their minimum gives the stated global Bravais expansion with min C_ε, and uniform O_λ(Δ⁴) because this list is finite.

## 4. Exact arithmetic cubic coefficients and the first resonance's two branches

An actual determinant-one complex linear map A(z)=u z+v conjugate(z), with v≠0, has high right singular angle α_R=(arg v−arg u)/2 and high left angle α_L=(arg v+arg u)/2 (at that right ray the two complex contributions have the same phase). Thus
 C_+(A)=−2 sin(3 arg u) sin(3 arg v).
Using the prior Eisenstein numerators U=δu,V=δv, δ=2ω−1=i sqrt3, this becomes the particularly simple arithmetic expression
`C_+(A)=−2 cos(3arg U) cos(3arg V)=−2 Re(U³) Re(V³)/(Norm(U)Norm(V))^{3/2}.`
For each resonance norm N>0, U,V range over the finite exact lists of norms N+3,N satisfying U+V≡0 modδ. This gives the entire finite arithmetic set of cubic coefficients for that resonance, and C_- is the negative of each. It is unaffected by choosing unit multiples corresponding to lattice rotations of left/right frames; the actual real phase expression already defines it invariantly.

For N=1 (λ=sqrt3), U=2 times a unit and V a unit, with their unit parities equal by congruence. Thus cos3argU cos3argV=1, so C_+=−2, C_-=+2 for every such automorphism. All their high left/right axes are triangular-lattice reflection axes: the high right axes are lattice edge axes by the norm-one/norm-four analysis, while the high left axis is perpendicular to the high right axis of the inverse automorphism, hence it too is a lattice reflection axis (perpendicular to an edge axis). In particular the two aligned phases for the increasing direction are both cos6=-1, and for decreasing both +1. This also follows from C_+=−2 and each cosine lying in [−1,1].

On the increasing side, if λ=sqrt3 is a nearest resonance, take the two aligned geodesic endpoint shapes with radial distance Δ. Each has multiplier **exactly** P_-(e^Δ), while their relative distance is d_A+2Δ=2log k. This gives an actual feasible Bravais lattice by Section 1 and attains the global lower bracket from the earlier resonance theorem. There are no resonance norms 2 or 3 (2 is not a norm, 6 is not a norm), and the next after N=1 is N=4 with λ_4=(2+sqrt7)/sqrt3. Thus λ=sqrt3 is nearest throughout sqrt3≤k≤sqrt(λ λ_4)=sqrt(2+sqrt7), proving the full exact branch stated in the introduction.

For the decreasing side one can strengthen the expansion to an exact local branch. Fix A at this resonance and small β>0. In the maximizing problem for ε=-1 (distance decrease), the leading linear objective forces every maximal pair of tangent directions to lie within any fixed sufficiently small angular neighborhood of the two aligned directions, for all small enough u: leaving such a neighborhood loses a fixed positive multiple of u, while all other terms are O(u²) and the aligned trial has leading value 2 a u. A zero radius likewise loses a fixed amount. Within this angular neighborhood the partial derivatives of the analytic signed distance deviation with respect to the two radial lengths are the positive aligned cosines plus O(u); hence both lengths maximize on their radial boundaries.

Parameterize these boundaries by tangent angles ψ,χ from the aligned directions. The composed signed distance objective is then
 a u(cosψ+cosχ)+ an angular C² remainder O_A(u²).
The C² estimate follows from the analytic Taylor expansion together with the radial expansion and its uniform angular derivatives from Section 2. Its angular Hessian is negative definite on a fixed small product neighborhood for all sufficiently small u, since the leading Hessian has entries −a u cosψ,−a u cosχ. In addition the family has an exact reflection symmetry: let J_R,J_L be reflection in the high right/left axes of A. Then A J_R=J_L A, and S↦J_R S J_R, W↦J_L W J_L leaves the distance unchanged. Both reflections preserve Φ for this resonance because the axes are actual triangular-lattice reflection axes. The induced angular map about the aligned pair is (ψ,χ)↦(−ψ,−χ). Hence the objective gradient at (0,0) vanishes exactly. Strict concavity on the neighborhood and exclusion of every distant maximizer prove that the aligned pair is the exact global maximizer for all sufficiently small β. Its two phases are both cos6=+1, so its exact distance decrease is twice the radial length determined by P_+(e^t)=1+β. Feasibility at k<λ near λ is therefore first reached at t=Δ and β=P_+(e^Δ)−1. All A with λ have these properties, and their list is finite; other resonance values cannot compete sufficiently close. This gives the stated local exact decreasing branch, not merely the corresponding cubic expansion. No width is claimed for that local interval beyond existence.

## 5. Independent exact controls

The replay implements the actual first-resonance Λ shear matrix and SVD-aligned lattice construction, at physical contrasts k=7/4,2,43/20 (increasing exact branch) and k=17/10,173/100 (decreasing aligned upper witness; the analytic theorem alone ensures local optimality only in some neighborhood). It forms the two **different primitive triangles of exactly the same actual lattice**, independently solves their metric radius-product identities, and checks the exact shape-distance trace equation of Section 1. All ten physical radius tests equal the appropriate analytic aligned multiplier. For increasing k the true lower bracket is exactly met.

It also completely enumerates the phase-compatible U,V with represented norm pairs N,N+3 through N=500, giving 3978 exact algebraic cubic-phase numerators in 51 resonance stocks; it computes their extrema by the arithmetic expression. Six real physical shear matrices n=1,2,3,5,10,20 independently verify the SVD left/right high-axis cosine identity equals the Eisenstein expression. Example computed C_+ values are −2 at N=1, −20 sqrt7/49 at N=4, exactly 0 at N=9, and 20 sqrt7/49 at N=25; at N=49 the different automorphisms give a nontrivial min/max interval. This is actual arithmetic contrast-dependent cubic structure, not a guessed universal cubic response.

The exact finite optimization characterization and the locally sharp cubic/one-sided results hold for the true Bravais problem. The prior arbitrary-stock lattice optimality theorem still applies on its near-shape interval only; no unrestricted nonperiodic optimality at λ=sqrt3 is inferred by this calculation except the already resolved exact baseline equality at resonance itself.
