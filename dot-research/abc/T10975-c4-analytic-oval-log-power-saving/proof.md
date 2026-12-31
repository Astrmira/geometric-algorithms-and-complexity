# Quantitative global logarithmic saving for every fixed analytic nonelliptic oval

## Theorem

In the same **actual free SPD strict pair-palette model** as the preceding C4 positive-curvature oval power theorem and global analytic little-o theorem, let Gamma be a fixed real-analytic strictly positively curved closed planar oval that is not an ellipse. Let mu be any probability with arclength density bounded above and below by positive constants. There is a number beta>0 depending on this fixed geometry and constants, such that for fixed-size iid P_n from mu,

    E[E(P_n)] = O(n^(6/5) (log(2+n))^(-beta)).

In particular E(P_n)=O(n^(6/5) (log n)^(-beta/2)) with probability tending to one, and each fixed positive moment has a positive logarithmic-power saving relative to n^(6u/5) (exponent beta*u for 0<u<=1 and beta/2 for u>1 are valid with constants depending on u). This is a genuine quantitative improvement over the previous unquantified o(n^(6/5)) global theorem. No universal beta uniform over all analytic ovals is claimed, and we do not close the optimal log factor: our previous universal nonellipse lower Omega(n^(6/5) log log n/log n) remains valid.

The proof is a quantitative version of the already proved physical macrofamily and global truncation argument. We supply the missing quantitative ingredients rather than interchanging nested limits: analytic removability on the diagonal, polynomial geometric constants, and a high factorial moment estimate uniform with polylogarithmically varying parameters. All selectors in the upper bound remain actual strict ellipses versus the full original stock.

## 1. Analytic coefficient form extends across the whole pair torus

Use local oriented arclength gamma(p) and tangent T_p. For p!=q the actual necessary strip coefficient form of the base theorem is

    L(p,q)=s(p,q) ee^T + e n_c^T + n_c e^T,
    s=T_p.e/(T_p.n_c)+T_q.e/(T_q.n_c),

where e is the unit chord direction and n_c=J e its 90-degree rotation. This matrix is unchanged if e,n_c both change sign. Away from the pair diagonal all coefficients are analytic: strict convexity gives transverse endpoint tangent denominators.

Near the diagonal put q=p+d in one signed local arclength lift. Analyticity of arclength parametrization follows from regular analytic curve parameter, positive analytic speed and analytic inverse of arclength. The analytic vector

    v(p,d)=(gamma(p+d)-gamma(p))/d

extends to v(p,0)=T_p by the local convergent Taylor series. Its norm is analytic and nonzero near d=0, so choose there e=v/|v| and n_c=J e; for negative d this may reverse the original chord orientation but L,s are unchanged by that reversal. The Frenet expansion and positive curvature kappa(p) give

    e=T_p+(kappa(p)/2)d N_p+O(d²),
    n_c=N_p-(kappa(p)/2)d T_p+O(d²),
    T_p.n_c=-(kappa(p)/2)d+O(d²),
    T_(p+d).n_c=+(kappa(p)/2)d+O(d²),
    T_p.e=1+O(d²),   T_(p+d).e=1+O(d²).

In particular each tangent denominator has exactly a simple analytic factor d, with coefficient at d=0 nonzero. The sum of the two ratios has at most simple pole, whose principal coefficients are -2/kappa(p) and +2/kappa(p), exactly canceling. Equivalently multiply s by d, extend the analytic numerator through d=0, observe it vanishes there for all local p, and divide its convergent Taylor series by d. Thus s, and hence L, extend real-analytically across the diagonal. Local extensions agree by continuity where charts overlap. They define analytic L on the compact ordered arclength pair torus. In particular s, L and all fixed finitely many spatial derivatives used below are uniformly bounded; local e,n_c likewise have uniformly bounded derivatives when used with consistent chart signs. Let

    D(p,q)=det(L,L_p,L_q)

in fixed orthonormal symmetric-matrix coordinates. This is analytic on the compact pair torus. It is not identically zero for our nonellipse by the first-rank lemma of the base theorem. That lemma is global and uses only C³: D≡0 would make every chord midpoint affine in its height, giving affine involutions in every direction, and covariance normalization then makes the body a disk.

There are constants c_D>0,C_D such that, for 0<zeta<1,

    meas{(p,q): |D(p,q)|<=zeta} <= C_D zeta^(c_D).       (1)

Here is a short direct analytic proof, avoiding any unquantified truncation. At every point some finite derivative of D is nonzero, or else its analytic Taylor series vanishes locally and analytic continuation on the connected torus makes it identically zero. A nonzero derivative of finite order k means some k-th directional derivative is nonzero (the corresponding homogeneous polynomial in a direction cannot vanish everywhere). Thus a small coordinate rectangle with axes in that direction and perpendicular to it has |partial_v^k D|>=c>0 throughout. If k=0 it is sublevel-free for small zeta. For k>=1 each line in that direction satisfies the standard elementary derivative sublevel bound O_k,c(zeta^(1/k)): if the one-dimensional sublevel set has measure l>0, one can greedily choose k+1 distinct points in it mutually separated by at least l/(4(k+1)) (the deleted intervals around k points have total length <l). The mean-value formula for k-th divided differences gives at an intermediate point |f^(k)|/k! <= (k+1) zeta (4(k+1)/l)^k, a contradiction when l exceeds the stated bound. This formula follows from repeated Rolle applied to the degree-k interpolation polynomial. Fubini gives the same power estimate on each rectangle. A finite subcover of the compact torus gives (1), with c_D the minimum of the finitely many positive exponents (reduce it to <=1 if necessary). The pair torus measure of shorter arclength separation <=zeta is also O(zeta).

## 2. Scale parameters and quantitative physical strip

Put M=ceil(n^(6/5)), h=1/M. Introduce one small parameter delta in (0,1/10); eventually delta=(log M)^(-b) with b>0 sufficiently small. Let

    A=delta^(-1),   epsilon=delta^6,   zeta=delta^K,

where K is one fixed integer large enough that K c_D>=6. Define the good deterministic macroregion

    K_zeta = { pair separation >=zeta,  |D|>=zeta }.

Its complement has area O(delta^6) by (1). All symbols in inequalities below are arclength-based, except the Euclidean chord length L0(p,q) used explicitly as such. On K_zeta chord length is >=c zeta by uniform chord/arclength comparability.

We use quantitative notation throughout §§2–6: a constant is polynomially controlled if its magnitude is bounded by C delta^(-C), and a required positive lower margin is >=c delta^C; the finite exponents and constants can depend on the fixed curve, density comparisons and K, but are INDEPENDENT of n, delta and the anchor point in K_zeta. Powers of zeta, delta and finite sums/products/inverses of such bounds retain that property. Every construction below is uniform for all sufficiently large M when delta=(log M)^(-b), 0<b<=1. No claim about arbitrary much smaller delta at fixed M is used.

The base exact equal-boundary geometry provides, for each physical outsider w assigned to a selected endpoint e on its own arc side, arclength distance ell from that endpoint,

    |y|>=c0 L0 ell,   |x-e_x|<=ell,
    |R(w)-R_e^0|<=C0 ell/L0,

in chord coordinates p=(-L0/2,0),q=(L0/2,0). Those constants are GLOBAL for the fixed oval. The exact interior strip proof therefore becomes quantitative on macro pairs separated by zeta/2 as follows. Choose

    a=c_a zeta²

with c_a>0 sufficiently small fixed. Take trace-one Q, t11=Q_11 in [a,2a], with Q_12=(F_Q-s t11)/2, Q_22=1-t11. The globally bounded s of §1 gives |Q_12|<=C a when |F_Q|<=a, and determinant >=a/2 after reducing c_a. The error in the exact D_Q(w) comparator is bounded by 2|Q_12|ell + C0 t11 ell/L0 <= C a ell/zeta <= |y|/4 for this choice of c_a. Thus the entire earlier physical comparison proof applies with the same fixed positive coefficient c_s independent of zeta:

    -c_s min(a,g_(q,+)+g_(p,-)) < F_Q
              < c_s min(a,g_(p,+)+g_(q,-)),           (2)
    t11 in [a,2a].

All four g are true nearest arclength gaps in the complete stock; the condition is sufficient against every actual outsider, not just the guard neighbors. This repeats the preceding sufficient-strip proof with an explicit a. In particular if all gaps >=epsilon h, both sides are met for |F_Q|<=w h with a fixed multiple w=c_w epsilon sufficiently small, since epsilon h << a (polynomial margin vs h). We will design deterministic center incidence slightly narrower than w h and allow actual-center perturbations.

## 3. Uniform polynomial anchor patches and transverse sweep

Fix any base pair (p0,q0) in K_zeta. Work in trace-one affine matrix plane with orthonormal traceless directions. The affine F_Q(p0,q0)=0 line has Q-gradient norm bounded below by a fixed positive constant: in chord frame L=[[s,1],[1,0]], so its traceless part has norm at least sqrt(2). Its physical segment with t11 in [a,2a] has length comparable to a with fixed constants since s bounded. Both L_p,L_q have restrictions to the linear plane L^perp with norm >=c zeta: their projected area is |D|/|L|>=c zeta and each has bounded norm. Parameterize the physical segment by t11 using Q_base the t11=0 rank-one trace-one point and V_base its fixed traceless direction. They form a uniformly well-conditioned basis of L^perp, since Q_base has trace 1 and V_base trace 0, |V_base| between fixed positive bounds and both norms bounded. Thus the two affine derivative functions

    F_p(Q_base+t11 V_base)=alpha_p+beta_p t11,
    F_q(Q_base+t11 V_base)=alpha_q+beta_q t11

have |alpha_i|+|beta_i|>=c zeta. For each either |beta_i|>=c' zeta, so the length of parameter t11 where its magnitude <m is at most 2m/(c' zeta), or else |alpha_i|>=c'' zeta and its magnitude throughout [a,2a] >=c''' zeta after shrinking c_a and the fixed slope threshold if needed. Choose

    m=c_m zeta a

with tiny fixed c_m. The union of the two bad t11 intervals occupies less than a small fixed fraction of the middle half of [a,2a]. Therefore choose Q_* in that middle half with both |F_p|,|F_q|>=m at the base pair. Its t11 is a fixed multiple of a away from both endpoints, smallest eigenvalue >=a/2, and physical chord separation >=zeta.

Use affine coordinates Q(t,u)=Q_*+t V+u W with V the unit tangent to that F=0 line, W its unit normal in the trace-one plane. At the base pair |F_u|>=c>0 and F_V=0. All derivatives of F needed below are uniformly bounded when Q in a fixed small bounded plane neighborhood; L derivatives globally bounded. Also the chord-frame t11(Q,p,q) is Lipschitz uniformly locally, by the bounded direction derivatives of §1. Thus we can choose a small radius R with polynomially controlled positive lower bound (e.g. a sufficiently small fixed multiple of zeta m^3), so throughout the ranges |p-p0|,|q-q0|,|t|,|u|<=R:

* the endpoint arcs remain separated >=zeta/2, D magnitude >=zeta/2, and t11(Q,p,q) in (a,2a); every Q in the shape neighborhood is SPD;
* |F_p|,|F_q|>=m/2 and |F_u|>=c/2, with signs fixed;
* the derivative variation bound explained next holds.

For anchors e=(p_i,q_j) in a still smaller rectangle, its F=0 line is Q_e(t)=Q_*+tV+ell_e(t)W, with ell_e an affine function of t and V_e=V+ell_e' W, because F_u bounded below. If |p_i-p0|,|q_j-q0|<=r0, then by F_base(Q_*)=F_base(V)=0 and derivative bounds,

    |ell_e(t)|<=C r0(1+|t|),   |ell_e'|<=C r0.

Consequently V_e bounded and norm >=1. The pair Q_e(t),V_e spans L(p_i,q_j)^perp with uniform condition: trace one versus zero, bounded norms and V_e norm>=1. When q=g_Q(p) is the unique nearby root F_Q(p,q)=0, the function

    A_(e,t)(p)=V_e.L(p,g_(Q_e(t))(p))

has A_(e,t)(p_i)=0 and derivative

    A' = [(V_e.L_p)(Q_e.L_q)-(V_e.L_q)(Q_e.L_p)]/(Q_e.L_q).          (3)

At the anchor this numerator is (up to fixed choice of matrix-coordinate orientation) the projected determinant of L_p,L_q times the determinant of the basis Q_e,V_e on their plane. Its magnitude is >=c zeta by |D(anchor)|>=zeta/2 and the uniform basis condition. More explicitly both projected forms have area >=c zeta and the area of Q_e,V_e >=c from their traces and bounds. As denominator magnitude <=C, |A'(p_i)|>=c zeta. Away from the anchor at fixed Q_e,V_e, the rational right side (3) is Lipschitz in the pair coordinates with bound C m^(-2), since the numerator and first derivatives are bounded and denominator nonzero >=m/2 throughout the rectangle. Shrinking R chosen above by a fixed factor thus ensures variation <c zeta/2 across that small pair rectangle. In particular A' never vanishes and |A'|>=c zeta for all p in the root arc, uniformly in anchor and t. This verifies the promised third margin quantitatively; it does not presume a global IFT radius.

Here are explicit root and patch ranges that ensure every use of (3) is valid. Set r=c_r m R small enough that for |p-p0|<=r and |t|,|u|<=r, one has |F_Q(p,q0)|<=m R/16 by the bounded first derivatives and F_(Q_*)(p0,q0)=0. On q0±R/2 the q derivative has fixed sign and magnitude >=m/2, so signs at the two endpoints bracket the root and it actually lies within q0±R/4 by the mean-value bound. The root is unique in J=(q0-R/2,q0+R/2), and C¹ by IFT with |g'_Q|<=C/m and derivative also bounded below polynomially by |F_p|/|F_q|. Set I=(p0-r,p0+r), shape rectangle Omega={|t|,|u|<=r}. Choose r0=c_0 r tiny enough that for anchors in I0={|p_i-p0|<=r0}, J0={|q_j-q0|<=r0}, the entire line Q_e(t) for t in T=[-r/2,r/2] has |ell_e(t)|<=r/8 (also r0<r/16). Then I0,J0 are strictly within I,J and T lines strictly within Omega. All radii are >=c delta^C and their inverses are polynomially controlled.

Choose helper subarc I1 between p0+r/2 and p0+3r/4. It has length r/4, is a positive distance >=r/4 from all anchors on I0 and remains interior to I. For each helper p,

    d/dt g_(Q_e(t))(p)=-A_(e,t)(p)/F_q.

By |A'|>=c zeta, the zero A(p_i)=0 and |p-p_i|>=r/4, its magnitude is >=c zeta r; it is continuous nonzero, hence has constant sign across T. It is also <=C/m from the root derivative formula. Thus as t sweeps T the q root traverses monotonically an interval of length >=c zeta r², with q margin from the boundary of J >=R/4. These are all polynomially controlled bounds. We have obtained a true physical interior shape rectangle, anchor strips and nonparallel root sweep with explicit polynomial margins, uniformly over all K_zeta base pairs. In particular the rank determinant entering this upper construction is only D, not either of the second-derivative rank determinants.

## 4. Actual rare guard cell families with uniform quantitative constants

Let bcell be a sufficiently large fixed multiple of A (at least 4A+4), chosen also to make shorter separation>2 bcell h imply chord length>Ah by chord comparability. Increase by a fixed curve-dependent multiple if needed. Cells in I,J have length bcell h, arbitrary deterministic grid shifts, and only whole cells in the arcs are used. Take central width 2 kappa h with kappa=c_k epsilon tiny fixed multiple of epsilon. In each cell put its left guard subinterval at offsets [-(A+2 kappa)h,-(epsilon-2 kappa)h] from center, and its right guard the reflection. They lie within the cell, and the guard-to-center separation >=epsilon h/2. Take kappa sufficiently small compared with epsilon to guarantee the following: if cell (i,j) is a candidate incidence at center coordinates

    |F_Q(p_i,q_j)|<=w_0 h,   w_0=c'_w epsilon,

then any two actual central points in its two kappa h windows whose cells are active satisfy the physical strip (2), because the bounded coordinate derivatives add at most 2 C kappa h to |F_Q| while their true neighbor gaps >=epsilon h/2. Choose c'_w,c_k small fixed suitable constants. A cell is active precisely when it has one point in each of the three designated subintervals and no others anywhere in the cell. Exact activity makes the two guards the true previous/next samples of the central point; every outsider of the full stock is tested by (2). The smaller width condition also allows all true good gap placements in §7. For h sufficiently small compared to the polynomial margins, no shape or cell truncation can force t11 outside (a,2a) or alter the bound.

Let E_Q be the deterministic graph on these complete cell centers from I,J of incidences |F_Q|<=w_0 h. There are O(M) cells per side, and both maximum degrees are <=C delta^(-C): for a fixed p the eligible q values lie in one interval length <=C w_0 h/m by the derivative lower bound, and conversely, with spacing bcell h. The total edge count <=M times a polynomially controlled constant. These same bounds hold for a constant times h enlarged incidence level, as needed for the shape net.

Under reference Poisson intensity n mu, active indicators of disjoint cells are independent, with probabilities p_v satisfying

    c delta^C M^(-1/2) <= p_v <= C delta^(-C) M^(-1/2).            (4)

Indeed the three subcell means have lengths between fixed polynomial margins times h and polynomially controlled upper times h, density comparable, and the total full cell mean O(bcell n h)=o(1). Product of the three means times the Poisson no-others factor gives (4), since (n h)^3 comparable to M^(-1/2). The reference edge normalizer

    lambda_Q=sum_(ij in E_Q) p_i p_j

is always <=C delta^(-C).

For anchor cells wholly in I0,J0 (or their centers in fixed smaller subanchors in §7), define narrow shape strip

    S_e={t in T, |u-ell_e(t)|<=eta_s h},

where eta_s=c_eta w_0 with c_eta small fixed. It is within Omega and incident to e for every Q therein by F_u upper bound. It has area <=C h and a polynomial positive multiple of h. We show the uniform normalizer lower subset estimate

    |S_e ∩ Omega'| >= c delta^C h,
    Omega'={Q in Omega: lambda_Q>= c' delta^(C')}.                 (5)

For each helper cell center p in I1 (at least c delta^C M such centers, since helper positive polynomial length and mesh bcell h), its root sweep from §3 has length >=c delta^C, speed <=C delta^(-C), remains interior of J. For each of the arbitrary grid shifts, the portion of this swept q interval within c w_0 h of any full-cell q center is at least c delta^C of its length: the interval has >>1 whole q-grid cells, each such window length c w_0 h, spacing bcell h. This is uniform in shift and holds even when w_0 tends to zero as a logarithmic power, since h is smaller than every such margin. Therefore a set of t measure >=c delta^C makes this helper incident to a q cell for all u within eta_s h of the anchor line. This follows by the fixed F_q,F_u upper bounds, taking the root-window and eta_s constants small enough. Sum over helpers and integrate t,u: ∫_(S_e)|E_Q| dQ >=c delta^C M h. The total area |S_e|<=C h and edge maximum <=C delta^(-C) M. Thus a subset of area >=c delta^C h has |E_Q|>=c delta^C M (choose the edge threshold small enough relative to the integral lower bound; constants/exponents may increase). On that subset (4) gives lambda_Q>=c' delta^(C') uniformly. Choose that single lower cutoff for every anchor in the present patch, or a uniform smaller one guaranteed by the above bounds for every patch. This proves (5).

We also need few common potential edges for two shape points on S_e. For Q,Q' in S_e at t-separation Delta_t>0,

    Q-Q'=(t-t') V_e+O(h).

Any common center incidence implies |V_e.L(p,q)|<=C h/Delta_t by linearity and uniform L bound. Its q center is within C h/m of g_(Q_e(t))(p), since F_(Q_e(t)) differs by O(h). Thus |A_(e,t)(p)|<=C delta^(-C) h/Delta_t (Delta_t bounded above, absorb all polynomial errors). By |A'|>=c zeta and its anchor zero, |p-p_i|<=C delta^(-C) h/Delta_t. Counting p grid centers and then q degree gives

    |E_Q ∩ E_Q'| <= C delta^(-C)(1+1/Delta_t).                    (6)

Among two uniform parameter points on S_e∩Omega', the proportion with Delta_t<M^(-1/2) is O(delta^(-C) M^(-1/2)): for each first point, a strip band of t-length 2 M^(-1/2) and transverse width <=C h divided by area lower (5). Therefore far pairs have only O(delta^(-C) sqrt M) common candidate edges, and near pairs occupy an inverse-polynomial measure fraction. Deleting edges incident to either anchor cell preserves these graph bounds, and removes only polynomially controlled degree many edges.
