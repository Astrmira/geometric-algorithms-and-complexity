# Three actual ellipse groups force singular GLOBAL optimal mass strictly INSIDE SPD

## Main theorem: sharpness of higher-order interior singular rigidity

There exists ONE fixed C-infinity strictly positively curved planar oval Gamma, with exactly three positive-arclength conic atoms belonging to three DISTINCT ellipse pencil groups, and ONE fixed arclength-comparable probability law on Gamma (which can be chosen C-infinity strictly positive in arclength density), such that:

* Its exact full physical global weak-pressure LP coefficient L equals the independent pressure coefficients of the first two groups, C1=C2=C>0 (the third has C3<=C).
* EVERY optimum measure of this global LP is concentrated on a fixed compact subset of REGULAR SPD shape matrices, entirely away from rank-one PSD boundary and isolated singular matrix points.
* Nevertheless EVERY such optimum has a fixed strictly positive mass on an actual STRAIGHT LINE IN THE INTERIOR of the physical trace-one SPD shape disk. Consequently no global optimal measure is area-AC, even though a globally AC interior-matrix feasible infimum equals L, and each of the three independent group LPs separately attains its own C_i by an area-AC regular-SPD measure.

Thus three groups can genuinely require interior singular shape sharing in the exact physical coefficient. This proves the higher-order support rigidity theorem (regular interior singularities can be eliminated from one- or two-group sharing layers) is sharp in NUMBER OF GROUPS for actual C4 geometry, not merely an abstract affine projection transport example. The obstruction is not the PSD boundary forced in the earlier two-ellipse fixed-law construction.

The mechanism is an exact affine relation between THREE appropriately reparameterized actual ellipse-pencil indices near a regular SPD shape. Three collinear projective pencil centers give Z=(X+Y)/2. We construct three true conic caps with one common shape of locally inscribed osculating disks, giving universal genuine matched-origin compatibility on an interior two-index product neighborhood. Using the positive analytic convolution-root germ lemma, the first two independent scalar demand rates agree exactly on a positive prefix in X,Y and have equal full mass; the third demand is a submeasure of this common prefix and agrees exactly on a smaller prefix. A quantile coupling is globally feasible at the common mass. In ANY global optimum, exact first-two pressure marginals and domination of the third force equality in a localized Jensen inequality for (q-z)_+². Its strict convex portion forces X=Y on fixed positive marginal mass, which here is the actual interior line in shape space. No exact matching of all three nonlinear conic convolution profiles on their full support is presumed.

## 1. Choose three collinear ellipse pencil centers away from the common SPD shape

Identify trace-one symmetric matrices by anisotropy coordinates (xi,eta):

    Q(xi,eta) = (1/2) [[1+xi, eta],[eta,1-xi]].

The PSD disk is xi²+eta²<=1; its interior center is Q0=I/2, corresponding to (0,0). Fix a small positive number h, and three distinct numbers d1,d2,d3 with

    d3=(d1+d2)/2,

and all points c_i=(d_i,h) lying well inside the unit disk. For example take d1=-h,d2=h,d3=0 and sufficiently small h>0. The three centers are away from (0,0) and all lie on the horizontal line eta=h, so Q0 is off their pairwise connecting lines.

For each i let its desired physical ellipse round center C_i be the normalized SPD matrix Q(d_i,h). Its two distinct eigenvalues are (1±sqrt(d_i²+h²))/2. Choose an actual ellipse shape whose matrix A_i A_i^T is positive proportional to C_i^(-1); then the ellipse's unique trace-normalized round-shape pencil center is exactly C_i, by the earlier classification. Its major semiaxis direction is the eigenvector of C_i's smaller eigenvalue. The semiaxis ratio is

    kappa_i = sqrt[(1+sqrt(d_i²+h²))/(1-sqrt(d_i²+h²))] >1.

Choose one of its two major-tip outward normal directions n_i (angle phi_i), so the chosen three normal directions are distinct and their small neighborhoods disjoint. This is possible because the three anisotropy vectors (d_i,h) have distinct directions (same nonzero h, distinct d_i), hence their associated major-axis lines are distinct modulo pi. Choose individual major/minor lengths

    a_i = r0 kappa_i²,       b_i = r0 kappa_i

for a fixed r0>0. Then the minimum curvature radius of each ellipse equals b_i²/a_i=r0, achieved exactly at its two major tips. Indeed in the standard ellipse parameter theta its curvature radius is

    (a_i² sin² theta + b_i² cos² theta)^(3/2)/(a_i b_i),

and the normal-angle parametrization is an analytic diffeomorphism around the ellipse. These scalings do not change its round-shape pencil center. Use an orientation-preserving A_i taking the canonical first axis to the chosen major outward normal, canonical second-axis orientation chosen consistently positive. All three ellipses are distinct nonhomothetic because their centers C_i differ.

We next realize short patches of precisely these translated ellipses on ONE fixed real oval with common inscribed osculating disk shape Q0 at their chosen tips. The translations may be determined by constructing that oval; they do not affect shape indices.

## 2. Build a positive-curvature-radius closed oval with three exact caps and unique inscribed disks

Work in outward normal angle phi on the oriented plane, with n(phi)=(cos phi,sin phi), t(phi)=(-sin phi,cos phi). For a positive periodic radius profile rho, the curve derivative rho(phi)t(phi) gives the normal-parameterized positively curved curve whenever its vector integral over one period vanishes. We construct an appropriate C-infinity rho≥r0.

Let rho_i(phi) be the curvature-radius function of the chosen ellipse i in the actual normal angle, so rho_i≥r0, equal r0 at its selected major-tip angle phi_i (and the antipode outside its tiny chosen neighborhood). Choose three small disjoint normal neighborhoods N_i of those chosen tips, not containing any other tip, and smooth cutoffs chi_i equal one on smaller plateaus about phi_i, zero outside N_i, strictly between zero and one on their open transitions, analytic on the transition interiors and flat to constants at endpoints. Begin with a fixed R>r0 and set

    rho_pre(phi)= R + sum_i chi_i(phi) (rho_i(phi)-R).

Because the cutoffs' supports disjoint, this is a pointwise convex combination of R and the corresponding rho_i, so >=r0, with equality ONLY at the three chosen tip angles. It equals the exact ellipse profile on each smaller plateau; off the union of neighborhoods it is the constant R. It is smooth periodic and real analytic on each piece interior. Its first vector integral ∫ rho_pre t dphi may not vanish.

We can correct closure using only three positive smooth radius bumps away from all these cap neighborhoods. Choose three equally spaced normal angles (shift the common rotation if needed) whose small neighborhoods are disjoint from the N_i; this is possible by taking the original cap neighborhoods small, since the finitely many forbidden rotation arcs for the three angles have total length less than 2pi. Make the new neighborhoods mutually disjoint too. Choose in each an identical small symmetric nonnegative bump beta_j(phi), positive and real analytic in its open support interval, flat zero at both ends. Their first vector integrals are the same positive scalar multiple of the three tangent directions at their centers, since the odd sine term integrates to zero and the cosine integral is positive on a small support. These three equally spaced tangent vectors span the plane as a POSITIVE cone (their sum zero; any real linear combination of two can be shifted by a common sufficiently large multiple of the zero-sum triple to make all coefficients nonnegative). Consequently choose finite nonnegative amplitudes b_j so that their combined vector integral is the negative of ∫rho_pre t. Define

    rho(phi)=rho_pre(phi)+sum_j b_j beta_j(phi).

It obeys ∫rho t=0 EXACTLY, remains C-infinity with rho≥r0, equal r0 only at the three chosen anchors, and preserves every ellipse plateau untouched. Its finite piecewise-analytic structure consists of the following: exact ellipse-radius pieces, constant background-radius pieces (R), analytic flat cap transitions, and analytic flat bump intervals on background. A zero-amplitude bump is simply still a constant-radius piece.

Define Gamma_0(phi) by integrating rho t from an arbitrary base point; it is closed and C-infinity, with derivative rho t nonzero and strictly positive curvature 1/rho. It is a strictly convex embedded oval: for any fixed normal n(phi0), the displacement of the curve point at a forward angular distance <=pi projected onto n(phi0) is an integral of -rho sin(phi-phi0), strictly negative; the analogous backward displacement over distance <=pi is also strictly negative. Every other point is reached by such a shorter arc, so its projection is strictly less than that of gamma(phi0). This gives a unique supporting point for every direction, implies embeddedness (two coincident points would contradict unique support), and identifies the curve as the boundary of its convex hull. On each exact rho_i plateau its derivative agrees with that of normal-angle ellipse i, so the actual curve there is a TRANSLATED exact arc of that ellipse, preserving its shape matrix/index and its chosen major tip at phi_i.

Define the inward offset curve

    c(phi)=Gamma_0(phi)-r0 n(phi).

It is closed, with derivative (rho-r0)t. For every pair of distinct angular parameters, the same shorter-arc support integral as above is strictly negative off the own normal, now because rho-r0≥0 and vanishes only at three isolated angles; any nonempty shorter open arc has strictly positive integrand factor on a nonempty subinterval. Thus c(phi) itself has the strict support uniqueness property, even though its derivative may vanish at the three anchors. For any outward normal n(psi),

    c(phi)·n(psi)+r0
         <= c(psi)·n(psi)+r0
         = Gamma_0(psi)·n(psi),

with equality only when phi=psi. The disk centered at c(phi) of radius r0 is therefore contained in the convex body of Gamma_0 (all its supporting values satisfy the body's support inequalities), and it has exactly one Gamma_0 boundary contact, at Gamma_0(phi). Indeed if a common boundary point occurs, use its actual support normal psi; disk containment and its equality at that supporting line force phi=psi, and the disk's unique support point there is c(phi)+r0 n(phi). This proves unique inscribed disk contacts, in particular at all three chosen tip anchors, without assuming that local osculation implies global containment.

At a major ellipse tip of semiaxes a_i,b_i with r0=b_i²/a_i, the osculating disk center is (a_i-r0,0) in its own translated/rotated principal coordinates. Directly,

    |(a_i cos theta,b_i sin theta)-(a_i-r0,0)|²-r0²
                      = (a_i²-b_i²)(cos theta-1)².

Thus its normalized quadratic of shape Q0=I/2 agrees with the exact coalescent double-contact polynomial at the major-tip origin pair p=q (in canonical angular turns p_i0 at that tip), by equality of this restriction and the unique affine-adjusted ellipse root formula. Since this is the actual disk just shown inscribed with unique contact, that limiting selector is strictly positive on the entire other actual Gamma_0 boundary. These positive far margins will guarantee genuine compatibility on a common nearby SPD shape region.

## 3. Actual local three-index affine relation and a common universal strong region

For each chosen ellipse's scalar index I_i(Q) in canonical doubled angle turns, the own projective level line is its ray from shape center c_i (up to the oriented angular branch). Around Q0=(xi,eta)=(0,0), use the projective scalar coordinate

    u_i(Q) = (xi-d_i)/(eta-h),

which is well-defined and smooth because eta-h is near -h≠0. It is constant on precisely the local ray lines from c_i. The actual I_i is a smooth analytic coordinate of these directions: in the trace plane its anisotropy linear forms are independent and both vanish exactly at c_i, so the angle is that of an invertible real linear image of the vector (xi-d_i,eta-h). Thus u_i is a locally real-analytic reparameterization of I_i with nonzero derivative (use fixed angle/ratio lifts near Q0, away from their centers and from coordinate poles). Denote its base u_i(Q0)=d_i/h.

Define the three RElative scalar coordinates

    X = u_1(Q)-d1/h,      Y = u_2(Q)-d2/h,
    Z = u_3(Q)-d3/h.

By d3=(d1+d2)/2 we have the EXACT physical relation on this shape neighborhood,

    Z = (X+Y)/2.                                           (1)

Also X=Y exactly when eta=0, since d1≠d2:

    u_1-u_2=(d2-d1)/(eta-h),    and equality of relative coords
    requires u_1-u_2=(d1-d2)/h,

which gives eta=0. This is a straight line THROUGH Q0 inside the SPD disk, not its rank-one boundary.

Joint map (X,Y) is a local diffeomorphism near Q0 (pairwise distinct projective centers' connecting line eta=h does not pass Q0; or solve explicitly using nonzero u1-u2:
    eta=h+(d2-d1)/(u1-u2),
    xi=d1+u1(eta-h)).
In particular all (X,Y) in a sufficiently small fixed product neighborhood of (0,0) give a unique physical shape Q(X,Y) close to Q0 and SPD, all three indices regular. The two underlying actual angular pencil equations are linear in the trace-plane matrix coordinates and independent at Q0. For every pair of nearby exact angular levels their coefficients stay independent, so they have a UNIQUE affine trace-one solution globally. ANY compact joint graph point with these two supported angular index coordinates satisfies their continuous linear equations (pass from regular SPD approximants in the closure), hence MUST be this same local inverse. There are no hidden distant PSD boundary or round lifts sharing the two specified coordinates. This will force ALL globally optimal supplies considered later into the compact SPD image of the two short supports.

At each anchor choose a fixed small open neighborhood V_i contained in its exact Gamma_0 conic plateau. The coalescent Q0 disk polynomial from §2 is strictly positive on compact Gamma_0 complement of V_i, so has positive minimum there. The double-contact ellipse affine adjustment/root formula is continuous in Q and both origin contacts INCLUDING their coalescing anchor (canonical eigen-axis gap simple near Q0). Consequently choose a sufficiently small fixed common shape neighborhood of Q0 and origin neighborhoods near each anchor such that every exactly matched double-contact polynomial of those shapes and origins stays strictly positive in the actual curve region outside V_i, robust to sufficiently small curve-point perturbations. These choices can all be fixed before the kept arc widths below. Within V_i the original Gamma_0 is exactly its translated ellipse cap. Later all altered points in these local neighborhoods will be radially OUTWARD from their own ellipse or unchanged.

We will retain one short canonical parameter arc near each selected anchor and erase all other exact conic portions of Gamma_0. This is done exactly as in the fixed-law two-ellipse theorem: in each remaining open exact conic piece use a small positive radial analytic bump flat at endpoints from that piece's own ellipse/circle center, preserving C∞ embeddedness and positive curvature by compact C²-smallness, and the fixed far-region strict margins by C0-smallness. All constant-radius pieces of Gamma_0 are open arcs of some radius-R circle (with locally constant center) because its derivative is Rt; remove all such pieces, as well as all unused parts of the exact three ellipse plateaus. There are finitely many such pieces. Leave the analytic flat transitions and normal-radius bump intervals of §2 unchanged. The final actual Gamma then has EXACTLY the three chosen positive-arclength conic arcs (different ellipses, up to null coincidences). To check there are no additional conic atoms, on any radial-erased open piece, analyticity and flat jets at an endpoint force any identically vanishing quadratic to define its original analytic conic, which is impossible at its outward bumped interior. On the original open normal-radius transitions (between exact ellipse and constant R) or strictly positive added bump intervals on constant-radius pieces, their analytic curve parameterizations flat-match a local radius-R circle at some endpoint. If a nonzero degree-two polynomial vanished on a positive-measure subset, analytic uniqueness extends to entire open interval, jets at that endpoint force this polynomial to define that original circle, so the interval would have constant normal curvature radius R. But on a transition the ellipse's nonconstant analytic radius differs from R on an open set and its mixing cutoff is positive, and on a genuine added bump the positive term changes R. Thus no such interval is a circle and none contributes another conic. Any unmodified constant-radius intervals were already radially erased; zero-amplitude bumps count as constant pieces. On each kept exact ellipse arc an unrelated conic cannot coincide in positive measure by polynomial analytic uniqueness. The finite piece decomposition covers Gamma except finitely many endpoints of zero arclength. This proves the conic classification. Positive outward bumps can be arbitrarily small at *all* endpoints; no difficulty preserving the open-conic origin neighborhoods by selecting their kept subarcs inside the original plateaus.

For any matched distinct retained origin pair p,q and actual shape Q in our fixed small neighborhood of Q0, the genuine ellipse double-contact polynomial in its canonical chart is

    Delta (n·z-d)^2 + mu(|z|²-1),                           (2)

with Delta>0, mu>0 (actual shape SPD near Q0) and chord projection d, as previously proved. In the local V_i around its chosen anchor, actual points of final Gamma either remain on their exact cap or are radially outward from their own ellipse. At outward-bumped points (2) is strictly positive; on the exact ellipse it vanishes exactly at the two selected roots and has positive second derivative at both distinct roots. Outside V_i its strict positivity follows from the fixed far-margin continuity and C0-small erasure. Thus EVERY correctly matched retained origin mark of this group has genuine geometrically strict full-Gamma compatibility with EVERY shape in the chosen small common SPD neighborhood, at its own exact scalar level, including pairs arbitrarily close within the short arc. No lower bound on their pair separation or derivative as p→q is claimed, only the exact strict formula for distinct selected contacts; coalescent origins have conditional null mass. This universal compatibility in an interior shape product-neighborhood is the key to exact weighted pressure feasibility below, not merely equality of scalar marginal counts.

All our subsequent retained arcs are chosen sufficiently short and within the stated origin neighborhoods, and their first two scalar support intervals sufficiently near the base so that their entire (X,Y) product rectangle lies in this common SPD neighborhood. This is possible since all coordinate maps continuous, and their inverse near (0,0) regular, with Q0 interior. The actual Gamma is finalized after arc widths are fixed in §4, so erasure preserves exactly those arcs.

## 4. Match analytic prefix profiles in the actual reparameterized scalar coordinates

In each group i, let s_i0 be the actual doubled larger-axis index of Q0 in local canonical circle turns. At its chosen major-tip origin p_i0, 2p_i0=s_i0 modulo the fixed period offset (since at Q0 anisotropy axis in canonical ellipse chart is its longer principal axis). Let eps_i∈{+1,-1} choose the canonical angular direction from that tip so that the reparameterized relative index increases with the signed offset. More precisely, set

    F_i(v) = u_i( s_i0+eps_i v ) - u_i(Q0),

where u_i as an analytic function of the actual local index was established in §3. Its derivative at zero is nonzero; choose eps_i making it positive, and shrink the parameter range so F_i is real analytic strictly increasing, F_i(0)=0,F_i'(0)>0. Here i=1's relative index is X, i=2's Y, and i=3's Z. Origin coordinates on each retained short arc will be p=p_i0+eps_i tau with nonnegative offset tau. Pair origin sums in this lift then have actual scalar offset v=tau_1+tau_2>=0 in the chosen direction; arclength/canonical measure uses the positive absolute dtau, regardless orientation. Their scalar offset intervals are small proper arcs with no multiple wrap. Thus the same ordinary convolution formulas apply in v and the new relative coordinate is x_i=F_i(v).

We need the actual scalar pressure profiles not merely arbitrary density marginals. Let g_i denote the CUBE of the unnormalized origin density in its own tau parameter. The true sign-one ellipse unweighted local pressure density relative dv is c_* (g_i*g_i)(v)^(1/5); its transformed density relative dx_i is

    c_* (g_i*g_i)(v)^(1/5) / F_i'(v),       v=F_i^(-1)(x_i).

To obtain a common prefix density

    r(x)=c_* x^(1/5)       for x>=0 near zero,

we require the convolution germ

    H_i(v)=F_i(v) [F_i'(v)]^5.                             (3)

This is real analytic near zero, H_i(0)=0 and H_i'(0)=F_i'(0)^6>0. By the analytic positive convolution-square ROOT lemma of the fixed-law forced-singularity theorem, there exists an analytic function v_i(tau)>0 on a sufficiently small nonnegative interval with

    ∫_0^v v_i(tau)v_i(v-tau) d tau=H_i(v).

That lemma rigorously proved convergence by the reciprocal-binomial coefficient recurrence and geometric coefficient bounds, not merely formal inversion. We use it separately for EACH of the three actual analytic F_i; no equality of their angular profiles was assumed in advance.

Choose R_prefix>0 sufficiently small that the following parameter intervals fit all these analytic positivity/root scopes and the previously fixed common geometry neighborhoods. For i=1,2 choose support widths a_i>F_i^(-1)(R_prefix), for example a_i=2 F_i^(-1)(R_prefix) with R_prefix small enough. Their entire scalar supports v∈[0,2a_i] map to tiny relative intervals in X,Y; choose R_prefix sufficiently small so their product rectangle's exact inverse is in the common regular SPD neighborhood of §3. Also ensure their origin arcs tau∈[0,a_i] lie in the original exact caps near their selected tip and within positive analytic v_i germ. For group3 choose a fixed b3>0 small enough that v_3 is analytic and positive through 2b3 and

    F_3(2 b3) < R_prefix,

with its origin arc in its own cap. These are the three actual kept conic arcs used in final erasure of §3. All chosen constants small but FIXED, no law variation or sample-size limits enter their construction. Their exact scalar index support lifts are s_i0+eps_i[0,2a_i] for i=1,2 (and [0,2b3] for i=3), possibly read with reversed angular orientation; in the relative coordinates they are nonnegative intervals from zero.

### First and second group: exact same LOWER PREFIX but freely equalized full masses

Define g_i on its arc [0,a_i] by starting at v_i(tau) and multiplying a smooth positive tail boost, for i=1,2:

    g_i(tau)=v_i(tau) [1+(M_i-1) chi_i(tau)],      M_i>=1,

where chi_i is zero up to a fixed P_i strictly between F_i^(-1)(R_prefix) and a_i, equals one on a nonempty near-right-endpoint subinterval, is smooth 0<=chi_i<=1, and may be extended smoothly through endpoints. Off its kept arc g_i has no retained density (the physical probability on nonconic complement will be separate). For convolution sums v<=F_i^(-1)(R_prefix), every involved parameter tau and v-tau lies inside the unboosted original germ portion, so g_i*g_i(v)=H_i(v) EXACTLY. Thus each of the first two transformed pressure densities equals r(x)=c_* x^(1/5) on the ENTIRE prefix [0,R_prefix], regardless of future boost amplitudes.

Their full pressure masses C_i(M_i) are continuous in each finite amplitude, finite and positive at baseline, and grow unbounded as M_i->infinity because the positive boosted-origin subinterval has a nonzero same-subinterval convolution interval with amplitudes of order M_i², yielding pressure order M_i^(2/5) there. Continuity follows by pointwise polynomial dependence of bounded compact convolutions and fifth-root continuity/dominated integration on bounded M ranges. Choose any common finite C at least both baseline totals and use the intermediate value theorem separately to select finite M_1,M_2 with

    C1=C2=C,

preserving the initial prefix exactly. Both totals strictly exceed the common prefix mass C_R=∫_0^R_prefix r(x) dx: their supports extend strictly beyond the prefix with positive densities (their positive g_i on full origin arcs and thus positive convolution interior). We do NOT impose stochastic order or exact profile equality beyond the prefix; those tails may differ arbitrarily.

### Third group: a FULL demand submeasure of the common prefix, exactly equal on a smaller prefix

Set its cube profile g3(tau)=v_3(tau) for 0<=tau<=b3, and zero outside its retained arc. By positivity of the full analytic root germ on [0,2b3], the truncated convolution on sums 0<=v<=2b3 satisfies

    (g3*g3)(v) <= H_3(v),

with EXACT equality on [0,b3] because both convolution input variables there are automatically <=b3. Thus in its modified relative Z coordinate its transformed pressure demand density r3(z) is supported within [0,F_3(2b3)] ⊂[0,R_prefix), and

    0<=r3(z)<=r(z)       everywhere on the common prefix,
    r3(z)=r(z)            for 0<=z<=q0:=F_3(b3)>0.          (4)

Outside this supported interval its density is zero. This use of truncation of a positive analytic convolution root is crucial: we do NOT try to make its complete profile match the distribution of a nonlinear function of arbitrary long-tailed first and second sums. It is strictly dominated by their common prefix and agrees exactly on a smaller positive interval, which will be enough for the localized convex equality forcing.

All three g_i positive and bounded on their fixed kept origin arcs, and smooth there including extensions past both endpoints (the root germs analytic and the first two tail boost cutoffs smooth). Their scalar origin support and pressure formulas are exact under their chosen signed canonical parameter offsets; reflection of a scalar interval coordinate has unit absolute Jacobian and the reparameterization derivative factors above account for all subsequent coordinate scaling. None of these operations is a mere transport of an arbitrary target density not necessarily a convolution square.

## 5. Fix ONE positive arclength-comparable law (smooth if desired) and normalize

Take initial retained origin densities f_i=g_i^(1/3) in their kept canonical parameter coordinates. They are strictly positive smooth on the closed short arcs, extending through endpoints since the analytic root germs and smooth boost cutoffs do. In the final actual oval of §3, near each kept arc endpoint the actual curve uses the same canonical parameter tau on the adjacent flat outward radial bump of its own ellipse, so the smooth nonzero curve speed continues across the endpoint. Thus the desired arclength density f_i/|dGamma/dtau| extends smoothly and positively through both endpoints in a small actual curve neighborhood. As in the previous smooth law addendum, take disjoint cutoff neighborhoods equal one on each closed kept arc, blend these positive smooth densities with any positive constant background on the nonconic remainder using nonnegative smooth weights with sum one. This yields one globally C-infinity strictly positive arclength density rho on the fixed final Gamma, with prescribed canonical densities on the three arcs. Its total mass is finite positive. Normalize by its reciprocal lambda; the normalized density is still strictly positive smooth, hence comparable to arclength on compact Gamma. Background outside the kept arcs lies on nonconic pieces (no other positive-mass conics by §3). Therefore it introduces no other conic-origin density. Each true retained density f_i is multiplied by lambda, so g_i scales by lambda³, its convolution by lambda^6 and every pressure density/mass by the SAME lambda^(6/5).

All exact prefix identities, the first two full mass equality, and third prefix domination are preserved. Redefine r,C,C_R,r_i with this common positive normalization. This is a single fixed probability law on a single fixed curve. No parameter is subsequently sent to zero; the small supports and all boost amplitudes have already been fixed.

## 6. Exact feasible shared supply of mass C, with all original shape-price tests

Take the two scalar pressure measures of the first two groups in their modified X and Y coordinates. They have identical total mass C and exactly identical initial densities r on [0,R_prefix], with positive tail masses after it. Use the common increasing quantile coupling with mass dv on (0,C). For v in the common prefix mass (0,C_R), their cumulative inverse quantiles agree EXACTLY, so X(v)=Y(v) in [0,R_prefix]. For v>C_R, both X,Y>R_prefix because their cumulative measures up to that cutoff are exactly C_R and each density positive on subsequent nonempty portions. Push this coupling through the exact local physical inverse Q(X,Y) to the fixed joint graph X_graph of all three groups, obtaining measure nu_common of mass C (distinguish this graph X_graph from scalar coordinate X).

All its shapes are SPD in the common local product neighborhood of §3; all three actual scalar indices are the ones there. In particular the third relative index is exactly Z=(X+Y)/2 by (1). On the prefix, Z=X=Y and its marginal restricted to [0,R_prefix] is exactly r(z)dz; after the prefix it is greater than R_prefix. By (4) its third scalar marginal therefore DOMINATES the actual third-group pressure demand measure everywhere, with equality on [0,q0]. This is the reason for using a truncated analytic root for the third profile instead of arbitrary matching of its whole marginal to the average of two unequal tails. The first two scalar marginals of nu_common are EXACTLY their own pressure demand measures by the chosen quantile coupling.

We show feasibility for every original continuous nonnegative shape-price test, not merely these scalar inequalities. In each group i, disintegrate nu_common under its true original scalar index s_i, using its actual marginal measure and a corresponding conditional probability of shapes. Pushforward dominance in modified relative coordinate is equivalent to dominance of the true own scalar pressure rate, by the analytic monotone coordinate bijections on this supported index neighborhood. Thus at almost every macro s with positive own demand rate we have an available conditional shape law supported at that EXACT s. EVERY shape sampled from it is weak compatible (indeed strong at distinct contacts) with every possible own origin mark of that scalar, because all matrices are in the common near-Q0 region and every selected origin lies in its short retained arc; §3 verified full actual Gamma geometry for each matched pair. If the third marginal has surplus mass at indices beyond its actual sum support, no third demand is present there and this excess only helps.

For a homogeneous local record of group i at this macro s take an ordinary minimum-count scalar interval cover and decorate every hit by an independent draw from the above conditional actual shape law. All marks are served regardless of draw, so its expected weighted cost per local length tends to the ordinary pressure rate r_i(s) times the conditional expectation of psi. The true weighted local weak pressure is at most this. Integrating ds with the demanded rate and using that the actual scalar supply marginal dominates it gives

    ∫ P_(i,s)(psi) ds <= ∫ psi d nu_common.

Thus ALL original continuous nonnegative shape-price inequalities are satisfied for all three groups. This is a common physical feasible supply of total mass C. The first or second unit-weight constraint gives L>=C, hence L=C. By the earlier exact general physical coefficient theorem this is the true full actual palette leading coefficient (all actual outsiders, all origin marks, cross/nonconic residuals already included), and not just a marginal transport heuristic.

## 7. Localized Jensen saturation forces a positive singular mass on the INTERNAL straight line

Let nu be ANY optimal full weak-pressure measure, so nu(X_graph)=L=C. For each group the continuous scalar-only weights psi(x_graph)=a(s_i(x_graph)) imply its own scalar projection dominates the ordinary pressure demand measure r_i(s_i)ds_i, because every local weak hit at macro s_i has that exact scalar coordinate and the unit count local pressure is ordinary for this single ellipse. Continuous nonnegative tests characterize finite measure domination.

For first two groups the scalar demand mass is C. Since each entire scalar projection of nu also has mass C, both scalar marginals are EXACTLY those two pressure demand laws. No excess mass at any other index value is possible. Therefore nu is concentrated on the intersection of their two tiny supported index arcs. The GLOBAL uniqueness of their two exact pencil equations (§3) forces EVERY such shape to be the same unique local inverse Q(X,Y) in our chosen compact SPD neighborhood, not some distant or rank-one shape with the same angles. Hence nu itself is concentrated on these regular strictly positive definite matrices; all three actual scalar maps are then regular and the true reparameterizations X,Y,Z satisfy (1) pointwise. In particular X,Y>=0 on this support, Z=(X+Y)/2>=0. Its first-two transformed scalar marginals are the exact full pressure laws, each having density r on the entire common prefix [0,R_prefix]. Its third transformed marginal dominates the third true demand r3(z)dz. The latter comparison is legitimate under the monotone analytic local scalar coordinate change, since both relevant supported measures lie in that scalar chart (or simply apply the dominance to its pullback Borel tests); no unknown global Möbius identification is used.

Fix any q with 0<q<q0 of (4), and define the nonnegative convex function

    Phi(x)=(q-x)_+².

On the nonnegative coordinate supports its value vanishes for x>=q, and it is strictly convex on x<q with increasing derivative up to zero at q. By the EXACT common lower prefix density and the third exact match on [0,q0],

    ∫ Phi(X) d nu = ∫ Phi(Y) d nu
                  = ∫_0^q (q-x)² r(x) dx := c_phi ,
    ∫ Phi(Z) d nu >= ∫ Phi(z) r3(z) dz = c_phi.             (5)

Here the first two equalities use their EXACT marginals, not approximate pressure bounds; third is only domination, enough. On the other hand from the exact physical affine relation (1), Jensen inequality holds for every such shape,

    Phi(Z) <= [Phi(X)+Phi(Y)]/2.

Integrating and using (5) shows equality of these two integrals, hence their nonnegative pointwise Jensen deficit is zero nu-almost surely. For any X!=Y with min(X,Y)<q, the convex function Phi is not affine on the intervening interval (it contains a nonempty portion of strict convexity below q), so its midpoint Jensen inequality is STRICT. Thus

    X=Y     for nu-almost every shape with X<q.

The exact first marginal assigns positive mass to this event:

    nu{X<q} = ∫_0^q r(x) dx >0.

But by §3's actual index relation, X=Y is precisely eta=0 in the PHYSICAL trace anisotropy plane, a straight line through Q0. Every shape of the optimum already lies in the fixed compact regular SPD neighborhood; hence this line mass is genuinely INSIDE SPD, not merely another rank-one boundary concentration. It has zero two-dimensional physical area. EVERY global optimum has at least the displayed positive mass on that interior line. In particular no global optimum is area-AC, despite the individual-group exact AC attainment theorem and the general AC-infimum equality for the shared physical coefficient. The triple-sharing rigidity assertion that one/two-group interior singular layers can be regularized is therefore sharp in number of groups: here a true three-group optimal sharing constraint forces interior singularity, through an exact Jensen saturation on a nonzero measure region.

We do not claim that every shape in the optimum lies on this line, or an explicit total value C in elementary constants beyond the constructed finite equal pressure masses. The fixed forced interior mass is precisely at least ∫_0^q r. The result is stronger than an approximate concentration argument: it is a fixed curve, fixed smooth comparable law, exact cumulative prefix and mass equalities, exact local scalar affine relation, and exact integrated convex saturation.

## Dependencies and scope

- c4_global_interior_singular_triple_rigidity_final: general upper rigidity (the present physical construction provides a sharp triple-overlap example);
- c4_fixed_law_forced_singular_global_optimum_final: convergent positive analytic convolution-square ROOT germ lemma (used on three genuine nonlinear index reparameterizations), exact pressure profile design and outward radial conic erasure techniques; its smooth density addendum for physical parameter endpoint extension;
- c4_two_atom_exact_max_sharing_final and prior exact ellipse double-contact formulas: continuous coalescent polynomial, actual radial positivity; here three inscribed osculating disks follow independently from a closed positive curvature-radius construction and strict interior offset-support inequalities;
- c4_projective_pencil_transversality_final: correct distinct pencil grouping, finite local index submersions and global linear-line inverse uniqueness;
- c4_continuous_weak_pressure_lower_final and c4_full_physical_weak_pressure_transport_final: exact original weak continuous pressure feasibility and actual n^(6/5) coefficient;
- c4_irreducible_record_ac_group_attainment_final and c4_optimal_supply_support_ac_approximation_final: individual AC exact attainment and global AC infimum equality, now contrasted with a forced SPD-interior singular optimum.

The novel features are the three collinear-shape-center physical cap construction with one common SPD strict contact-shape neighborhood, exact affine relation of their local projective index coordinates, prefix pressure matching using positive analytic convolution squares plus tail gains/truncation, and localized Jensen saturation forcing an interior line in every globally optimal measure.

## Exact native controls

Standard-library Fraction checker verifies 1,681 exact physical projective coordinate identities Z=(X+Y)/2, inverse recovery and X=Y iff eta=0 for collinear distinct centers; 1,000 positive first-moment closure corrections in a rational three-direction positive spanning model (the actual equally spaced smooth radius construction is proved analytically); 4,550 exact positive-root convolution recurrence identities for the F(v)F'(v)^5 rational projective target; 3,100 exact prefix-tail/truncated convolution comparisons; 10,201 pointwise exact convex Jensen/equality-line tests and 500 rational common-prefix matched-mass saturation controls with third-prefix domination. Replay python check.py -> MATCH 1681 1000 4550 3100 500 10201 500. These are finite exact arithmetic controls of the new mechanisms; the smooth physical cap construction, actual strict-outside selectors, exact analytic germ convergence and continuous pressure/Jensen all-optimizer forcing are proved analytically above.
