# Uniformly handle analytic reflection chords at every fixed positive separation

## Result

Let Gamma be any fixed real-analytic strictly positively curved nonelliptic closed planar oval, and mu an arclength-comparable iid law. Fix any positive shorter arclength separation threshold ell0. The complete true physical free-SPD pair-palette cost for ALL actual pairs with separation >=ell0, every other stock point tested, has

    E K_(>=ell0)(P_n) = O_(Gamma,mu,ell0)(n^(6/5)/(log n)^(1/5)).

If this target domain contains a nonempty open macropair rectangle then the corresponding matching-order lower holds with probability tending to one (hence mean order Theta). In particular no positive angular neighborhood of the finite affine-reflection directions need be excluded. This strengthens the preceding non-reflection local theorem, including when the oval is symmetric across multiple axes. It treats pairs with first-rank determinant zero and pairs arbitrarily close to exact reflection direction in the SAME fixed separated target domain, not just individual fixed non-reflection macropairs.

The new ingredient is an analytic angular factorization near each reflection direction. The true helper root sweep tends to zero as a power of angular distance, but its speed's relative lower/upper ratio remains uniform after normalization, so its grid visitation fraction is still positive. Far-shape commonality and true projective small-ball demand deletion likewise retain polynomial savings outside a polynomially shrinking angular band; inside that band a direct rank-one direction mesh has lower-order total cost. We explicitly use n-dependent bands, not just a fixed-parameter limit. The remaining global issue is near-coalescing pairs with separation tending to zero, not any fixed separated rank/symmetry singularity. No uniform ell0→0 estimate yet asserted.

## 1. Local analytic angular factor near a reflection direction

Fix distinct separated actual base pair with chord direction theta0 an affine-reflection direction, as characterized in c4_nonreflection_analytic_sharp_local_final. Use local coordinates (theta,y) for chords (oriented direction e and perpendicular height y), analytic equivalence to two endpoint arclengths by transverse intersections. In a small compact rectangle around (theta0,y0), s(theta,y) is analytic, and at theta0 constant in y because this is a genuine global reflection direction. Fix y_*=y0 and write

    b(theta)=s(theta,y_*),      J(theta,y)=s(theta,y)-b(theta).

On the rectangle J(theta0,y)=0. It is NOT identically zero on an open rectangle: that would make s independent of y for all theta in an open angular interval, giving there projective first determinant D=0 (because L depends on theta,s only), hence D=0 on the connected off-diagonal analytic pair manifold by identity principle, forcing an ellipse by the base nonellipse lemma. Equivalently infinitely many reflection directions of an analytic oval would force an ellipse. By analytic factorization in z=theta-theta0, choose finite least k>=1 for which the Taylor coefficient of z^k in J is not the zero function of y. Such k exists; if every coefficient vanished identically on a smaller open y interval, analyticity jointly in theta,y would make J identically zero there. Dividing its convergent local power series by z^k yields, after shrinking the coordinate rectangle if needed,

    s(theta,y)=b(theta)+z^k H(theta,y),                           (1)

with H analytic and H(theta0,.) not identically zero. Because J(theta,y_*)=0 for all theta, also H(theta0,y_*)=0; therefore H(theta0,.) is NONCONSTANT on this connected y interval. In particular at y0 there is finite j>=1 with partial_y^j H(theta0,y0)!=0, by analyticity. Shrink the rectangle further so this derivative is bounded away from zero with fixed sign throughout. All of these bounds hold for each fixed base pair; by finite cover later we need only finitely many such local integers, not uniform orders over all near-diagonal chords.

The preceding non-reflection proof established finite affine reflection directions by covariance normalization to orthogonal symmetries of a noncircle convex body. That proof also shows exactly which direction theta0 we factor around. We can choose the shape/anchor neighborhoods small enough not to encounter a different reflection direction, since finitely many and this one isolated. Use a consistent local real angle lift around theta0.

## 2. Near-normal shape rectangle and analytic root in line coordinates

At the base pair the rank-one Q0=n0 n0^T (chord normal) has F_p=2 theta_p and F_q=2 theta_q nonzero, by the exact derivative identity proved in the non-reflection theorem. ALSO in line coordinates (theta,y),

    partial_theta F_(Q0)(theta0,y0)=2,

holding y fixed: F=s(theta,y)(e(theta).n0)^2+2(e(theta).n0)(n(theta).n0), so the s-derivative and squared term vanish at theta0, e-angle derivative contributes 2. Choose an actual interior SPD Q_* on the base F=0 line, sufficiently close to this rank-one as allowed by true interior sufficient strip theorem (Q11 in [a,2a] with a fixed small >0, chord separation fixed), to retain all three nonzero derivatives F_p,F_q,partial_theta F. Then choose fixed local shape rectangle Omega, p and q root arcs I,J, smaller anchor arcs I0,J0, fixed t interval T and unit shape coordinates (t,u), as in the preceding non-reflection theorem. All Q here interior physically safe Q11 range in moving frame, F_p,F_q,F_u bounded away from zero, and p-root q=g_Q(p) stays a fixed margin within J. Also in the chord (theta,y) rectangles just considered, partial_theta F_Q bounded away from zero with constant sign for Q near Q_* (including all anchor line points); shrink fixed neighborhoods as needed. In particular near such chords Q_ee bounded below by a fixed positive constant (actual SPD fixed interior compact).

For every anchor e=(theta_e,y_e) (corresponding to its ordered p_i,q_j) and t in T, write Q_e(t)=(t,ell_e(t)) for its unshifted F=0 shape line, with derivative direction V_e=(1,ell'_e), trace-zero independent of Q_e. These depend analytically on e,t, stay near Q_* by fixed margins. We may regard anchor e by either line or endpoint coords (analytic diffeomorphism) and shrink all target arcs to fit. For each such Q_e(t), at fixed height y near y0 solve F_(Q_e(t))(theta,y)=0 for theta=psi(e,t,y). This is an analytic local root by nonzero theta derivative and implicit function, uniformly near theta0. To ensure a whole fixed height neighborhood, at reflection e0, F_Q(theta0,y)=0 for all nearby y for any Q on its anchored line because s constant in y; choose compact y interval and uniform theta margin small, then for e,t near base these roots persist uniquely by monotonicity and compact IFT. They agree with the line coordinates of endpoint-root pairs (p,g_(Q_e(t))(p)), by uniqueness of theta root for their actual y after shrinking arcs and rectangles. At y=y_e, psi=theta_e by anchor equality.

Now at theta=theta_e but different y, the only term of F that changes with y is s Q_ee. Using (1) and F_(Q_e)(theta_e,y_e)=0,

    F_(Q_e(t))(theta_e,y)
       = z_e^k Q_e(t)_(ee at theta_e)
                          [H(theta_e,y)-H(theta_e,y_e)],
    z_e=theta_e-theta0.                                       (2)

From zero at psi and the fundamental theorem of calculus in theta,

    0=F_(Q_e)(theta_e,y) + (psi-theta_e) B(e,t,y),
    B=∫_0^1 partial_theta F_(Q_e)(theta_e+u(psi-theta_e),y) du.

The function B analytic (integral of analytic expression on a fixed compact interval, or analytic divided difference filled in by its convergent Taylor expansion), with magnitude uniformly bounded away from zero due constant-sign derivative on fixed local rectangle. Therefore

    psi(e,t,y)-theta_e = z_e^k U(e,t,y),                        (3)
    U = - Q_e_(ee at theta_e) [H(theta_e,y)-H(theta_e,y_e)] / B.

This is an exact analytic factorization, including z_e=0. At base e0,t0 reflection, the function U(e0,t0,.) is a nonidentically-zero analytic function of y, vanishing at y=y0: H(theta0,.) nonconstant, Q_ee>0, B nonzero. At reflection root indeed psi=theta0 for every y, not a presumed nonzero motion.

## 3. Exact factor of the helper root-motion residue

For fixed unshifted Q_e(t), since Q_ee(theta)>0 throughout our small chord-angle rectangle, along its F=0 level relation between s and theta is the analytic

    s_Q(theta)=-2 Q_(en at theta)/Q_(ee at theta).

Consider G_e,t(theta)=V_e.L(theta,s_Q(theta)). This vanishes at theta_e because the shape-line direction V_e is exactly orthogonal to L at the anchor. Its theta derivative at the base angle is nonzero: the unnormalized projective coefficient map (theta,s)->[L] is an immersion, proved earlier using the independent matrices L,L_s,L_theta. Thus the derivative of L(theta,s_Q(theta)) is not proportional to L at that point (its theta component along projective tangent is nonzero). It is orthogonal to Q_e because Q_e.L(theta,s_Q(theta))≡0. If also orthogonal to V_e (i.e. this derivative of G zero), it lies in the common perpendicular one-dimensional span of L(anchor) (Q_e trace one, V_e trace zero independent), contradiction. So derivative nonzero at base and remains bounded away for nearby e,t,theta by continuity and shrinking. Again the analytic divided difference gives

    G_e,t(psi) = (psi-theta_e) C(e,t,y)

with analytic C bounded away from zero. Hence using (3)

    V_e.L(psi(e,t,y), s(psi(e,t,y),y))
          = z_e^k U(e,t,y) C(e,t,y).                           (4)

For actual p-root curves q=g_(Q_e(t))(p), their line height y(e,t,p)=n(theta).p is analytic in e,t,p and stays within the fixed y rectangle (shrink I accordingly). At reflection e0,t0, theta=theta0 constant on that root, so derivative of y(p)=n0.p is n0.T_p, nonzero at base by fixed chord transversality. Thus composition of U(e0,t0,y)C(e0,t0,y) with y(p) is a nonidentically-zero analytic function of p vanishing at p0. At some finite order m>=1 its p derivative nonzero there. In fact from (4) we have for ALL nearby unshifted anchor/root inputs

    A^0_(e,t)(p) := V_e.L(p,g_(Q_e(t))(p))
                 = z_e^k widetilde A(e,t,p),                 (5)

where the tilde function is analytic jointly in e,t,p, and at reflection base has finite-order zero in p just proved. It is not divided by zero at z_e=0: the explicit analytic product U C composed with root height defines tilde there.

Choose a fixed p interval I small enough so the m-th derivative in p of tilde at e0,t0 is bounded away from zero with fixed sign on I; choose helper subarc I1 inside I away from p0 with |tilde A| bounded below c>0. By uniform continuity on compact rectangle shrink anchor arcs I0,J0 around base and t interval T around t0 (all still fixed positive lengths), so for every e,t the m-th derivative magnitude >=c throughout I, and on helper both lower and upper

    c <= |tilde A(e,t,p)| <= C

hold with fixed nonzero sign (choose connected helper and t/anchor neighborhoods). This is a RELATIVE root-motion control that remains uniform even as angle distance z_e→0. It differs from earlier non-reflection proof's direct derivative margin of A itself, which would vanish here.

## 4. Polynomially shrinking angular band and shifted one-sided levels

Let M0=n^(6/5). Fix a small constant epsilon>0 chosen later from the finite orders k,j,m in local patches; define delta_n=M0^-epsilon. We will target true separated macropairs outside angular bands around all reflection directions of widths a constant times delta_n. In a given reflection patch, require designated anchor centers to have |z_e|>=delta_n. For the mesoscopic scales of exact all-gap-scale local theorem,

    h0(log n)^(-1/20)/2 <= h <= h0(log n)^(1/5), h0=1/M0,
    M=1/h,

so M=M0 polylog factor and delta_n>=M^(-2epsilon) for all sufficiently large n, since log M/log M0→1. Angle distance lower yields |z_e|^k>=delta_n^k. Choose epsilon so 2epsilon k<1/4, for instance epsilon<1/(8k). Then h/delta_n^k tends to zero by a fixed inverse power of M, and delta_n^k>>h. These choices are uniform across all the indicated levels.

For actual one-sided large-gap witness incidence the center shape equation is shifted F_Q=d_h with d_h=±const h. Its anchor line Q_e^h(t) shifts in u by d_h/F_u(e)=O(h), same V_e. The p-root q=g^h_(Q_e^h(t))(p) differs from unshifted one by O(h) not only uniformly but in C^m over the fixed I, because the local implicit q-root is jointly analytic in shape parameters, level d and p with all finite needed derivatives bounded on compact neighborhood by fixed F_q lower and root margin. Taking derivative in h/level and fixed m p-derivatives, mean-value bound gives it. Hence

    A^h_(e,t)(p) = A^0_(e,t)(p) + O_(C^m)(h).

For |z_e|>=delta_n, the normalized A^h/z_e^k therefore differs in C^m from tilde A by O(h/delta_n^k)=o(1), uniformly. Thus throughout I its m-th derivative in p bounded away from zero, and on helper I1

    c |z_e|^k <= |A^h_(e,t)(p)| <= C |z_e|^k,                  (6)

with nonvanishing continuous sign over t. The sign may depend on e (z sign if k odd), but for a fixed helper anchor/t sweep it is constant, sufficient. Actual t-root derivative equals -A^h/F_q exactly for shifted anchor shape line since derivative of F=d_h along t cancels level. F_q bounded upper/lower, so speed is between c|z_e|^k and C|z_e|^k on helper. It sweeps q interval length comparable to |z_e|^k over common fixed length T, entirely within fixed root margin.

Even though that swept interval can tend to zero, it contains >>1 full q-grid cells since |z_e|^k>=delta_n^k>>h. The portion within c h of deterministic q-centers has length >=c' |z_e|^k, uniformly in grid shift (mesh b h fixed b, width fraction fixed). Divide this length by the speed upper C|z_e|^k to get a UNIFORM positive t-time measure near q-centers. This is the essential use of relative lower and upper speeds, not just a lower bound tending to zero. In that time the whole transverse strip |u-ell_e^h(t)|<=eta_s h gives an edge at appropriate q-center by fixed derivative margins (choose eta_s/w small). Summing over the fixed positive-length helper I1's Theta(M) centers again yields

    integral over S_e^h |E_Q^h| dQ >=c M h,
    S_e^h incident strip area comparable to h.

Deterministic both-side degree O(1), edges O(M), unchanged first partials, so within S_e^h a subset area >=c h has graph edge count >=c M. Consequently its reference normalizer lambda_Q at variable lambda=n^6 h^5 is >=c lambda there, upper <=C lambda. All these constants independent of angle distance outside delta_n, even for n-dependent anchors and h. We do not simply apply the previous fixed non-reflection patch with shrinking derivative constants.

## 5. Shared shapes on one anchor strip still have polynomially small overlap fraction

For two shape points Q,Q' in S_e^h at t difference Delta_t, a common potential edge implies |A^h_(e,t)(p_i)|<=C h/Delta_t by subtracting their signed-level equations (levels cancel) and moving q_j to the shifted anchor-line root by O(h), as already proved in the previous non-reflection theorem. Divide by |z_e|^k>=delta_n^k. The normalized function A^h/z_e^k has finite m-th derivative lower on I from §4. Its sublevel at threshold tau has length O(tau^(1/m)) with O(m) interval components, by divided differences and Rolle. Count p grid centers (mesh b h), each O(1) q degree, to get

    |E_Q^h∩E_Q'^h| <= C (1+M (h/(delta_n^k Delta_t))^(1/m)).

For far t differences Delta_t>=M^-1/2, threshold h/(delta_n^k Delta_t) <=M^(-1/2+2epsilon k)<=M^-1/4 by our choice of epsilon. Thus far shared edge count is <=C M^(1-1/(4m)), uniformly over n-dependent anchors outside delta_n. Near t-pair area fraction O(M^-1/2) unchanged because actual strip subset area >=c h and width O(h). The refined high-factorial joint theorem at r=c_*sqrt(lambda log M) has far normalized upper

    (1+O(M^-beta)) exp(C r² |G∩H|/(M lambda))
              <=1+O(M^-beta')

for fixed beta'>0 (exponent O(log M * M^-1/(4m)) vanishes by power). Unrestricted near joint <=M^(1/16) for c_* small as before. Thus conditional Z_e variance uniformly O(M^-alpha) for fixed alpha>0 across these patches and angle exclusions. Anchor normalizer area lower and bounded-degree graph hypotheses have just been proved; exact-three fixed-size correction unchanged. This establishes all high-factorial integrated weights/good anchor degree lower uniformly outside the shrinking reflection bands, not only at fixed angle.
