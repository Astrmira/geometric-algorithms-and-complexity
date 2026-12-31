## 4. Exact angular root factor and normalized residue: t_e shrinking cancels

For an anchored unshifted Q_e(t) consider its F=0 level in tangent-height coordinates (theta,w), for w in a fixed scaled interval W_ell=[c_1 ell²,C_1 ell²] containing all current patch p/q-root heights, every pair in the slightly enlarged anchor/root rectangles, and anchor height w_e (uniform comparability r~ell makes this possible). Such constants c1,C1 uniform since all chords remain comparable ell. The angular factor chart §1 is valid for these heights and nearby angles if ell small. At theta=theta_e, comparing F at w versus anchor w_e gives exactly

    F_(Q_e(t))(theta_e,w)
        = t_e(t) z_e^k [H(theta_e,w)-H(theta_e,w_e)]
        = t_e z_e^k f_e(w),

where z_e=theta_e-theta0 in reflection chart, z_e^k=1 otherwise; define f_e(w) by bracket. Here b(theta_e) cancels. Uniform bound |f_e(w)|<=C ell² by bounded H_w and scaled interval; t_e comparable ell², so magnitude O(ell^4) (z bounded). Since partial_theta F_Q bounded away from zero uniformly at fixed heights in these small angular ranges by §3, for each w∈W_ell the unique angular root theta=psi(e,t,w) exists within O(ell^4) of theta_e, for ell small (use fixed constant times ell angular margin and monotone IFT). It coincides with actual p-root pair's angle at that pair's own height, by uniqueness and small angular neighborhood. It satisfies exact divided difference formula

    psi-theta_e = - t_e z_e^k f_e(w) / B_theta(e,t,w),

where B_theta is integral of partial_theta F along segment between theta_e and psi at fixed w, with magnitude uniformly bounded above/below and constant sign. This follows directly from subtracting F zero, valid even if angle difference vanishes, no division by z or f. Also by differentiating F at root,

    partial_w psi = - Q_(ee at psi) s_w / F_theta = O(ell²),

since t~ell² and root angle shift small, moving Q_ee comparable ell² and s_w bounded on fixed tangent atlas.

Now let A_(e,t)^0(p)=V_e.L(p,g_(Q_e(t))(p)) be the actual unshifted root-motion residue. In the ANCHOR chord frame, equation (4) and F=0 on current root give exactly

    0=Q0_e.L + t_e V_c,e.L,
    A^0 = t_e' V_c,e.L = - t_e' L_(n_e,n_e)/t_e.

For current chord angle psi and height w, its matrix entry in that anchor frame is

    L_(n_e,n_e) =
         s(psi,w) sin²(psi-theta_e)
                    + 2 sin(psi-theta_e) cos(psi-theta_e)
       = (psi-theta_e) C_theta(e,t,w),

where C_theta has continuous analytic extension at zero equal to 2, so magnitude bounded above and away from zero uniformly since psi-theta_e=O(ell^4), s bounded. Inserting the angular-root formula yields the **exact cancellation**

    A_(e,t)^0(p) = z_e^k f_e(w(p,t)) · t_e' C_theta/B_theta.   (5)

The last multiplier is bounded above/below by fixed positive magnitude constants independent of ell. That is crucial: although physical t_e itself tends to zero like ell², it canceled in (5). We did not divide a uniform analytic derivative estimate by a vanishing eigenvalue without accounting for it. Formula holds exactly on whole unshifted root for every allowed anchor/t, including z=0 gives A=0. We will exclude only polynomially tiny reflection angular distances for the actual weighted cover, as in previous reflection-band theorem.

We also need the speed of height w(p,t) along p on this root. Use the actual analytic chord parameterization p_-(theta,r) from §1 with r>0 comparable ell. For the angular root theta=psi(e,t,r²),

    d/dr p_-(psi(e,t,r²),r)
      = partial_r p_- + partial_theta p_- · (partial_w psi) 2r.

The first term is bounded away from zero with fixed sign uniformly near r=0; the second is O(ell³) by partial_w psi=O(ell²) and bounded p-coordinate derivatives. Thus this map is strictly monotone with derivative magnitude bounded above/below. It parametrizes local p-root graph by uniqueness of q=g_Q(p) and angular root. Therefore on I, for fixed anchor and t,

    |partial_p w(p,t)| comparable ell,

with fixed sign, since w=r² and dr/dp bounded away from zero. Over any p subarc of length >=c ell, its height image is an interval length >=c' ell². This fact ensures helper arcs sample nontrivial height variation even at extremely short chords; using original height y without tangency-normalizing r would miss its shrinking Jacobian.

## 5. Uniform relative helper variation by finite-degree norm comparison

We now choose enough helper p-cells for EACH anchor so its t-sweep has positive relative visitation fraction even if the analytic height variation becomes tiny with ell. Let

    B_e = max_(w∈W_ell) |f_e(w)|,
    f_e(w)=H(theta_e,w)-H(theta_e,w_e).

By §1 its j-th w derivative bounded away from zero with fixed sign (j finite fixed in angular chart), all derivatives through j+1 bounded. The scaled interval W_ell has length comparable ell². Choosing j+1 equally spaced points there, the elementary divided-difference mean value gives B_e>=c ell^(2j): otherwise the j-th derivative bound is contradicted by the combination of these j+1 values. Also B_e<=C ell² directly by bounded first derivative and w_e in W_ell. These constants uniform over anchors and ell.

We claim that for any subinterval W'⊂W_ell of length >=c' ell² (fixed c'>0), the following uniform relative properties hold for sufficiently small ell:

    max_W' |f_e| >= c'' B_e,
    max_W_ell |f_e'| <= C B_e/ell².                            (6)

Here is a direct finite-degree proof rather than a nonuniform analytic identity argument. Taylor expand f_e at a fixed midpoint of W_ell to degree j. Polynomial P_e remainder in sup norm <=C ell^(2(j+1)) by uniform j+1 derivative; derivative remainder <=C ell^(2j), by Taylor for f_e' to degree j-1. Since B_e>=c ell^(2j), first error is o(B_e) uniformly as ell→0. After rescaling w=ell² x the polynomial in x has degree j on a fixed compact interval [c1,C1], with sup norm comparable B_e. Its derivative sup on that fixed interval is <=C_j B_e, for instance by ordinary Lagrange interpolation at j+1 fixed separated nodes bounding coefficient derivatives by sup values. Likewise its sup on any subinterval of fixed positive length c' is >=c_j' times its full interval sup: interpolate using j+1 evenly spaced nodes on that subinterval, their denominators bounded below by fixed powers of c', and bound full interval values. These constants uniform in subinterval location. Undo scaling and add remainders (for derivative, ell^(2j)<=C B_e/ell²). For uniformly small ell the relative value lower persists. This proves (6). Finite angular charts yield finite j constants and a common sufficiently small ell ceiling. This is why even if leading Taylor coefficients of H vary dramatically between angles, the relative comparison holds: it uses some fixed nonzero derivative order and Taylor poly norm, not a claimed single leading-term expansion.

Choose one fixed t_0 in the interior of T. On a p subinterval I' compactly inside root arc I of length c ell (can take a portion away from narrow anchors), the height image at t_0 has length >=c' ell² by §4. Apply (6) to that height subinterval and its derivative bound: there is a subinterval of the image of length >=c ell² where |f_e|>=c B_e, of one sign. Indeed take point of large |f_e| and move within distance a small fixed multiple ell², one side if at an endpoint, derivative upper prevents large drop; choose length small relative to image length. Its preimage in p is an interval of length >=c ell, by |dw/dp| comparable ell. Denote it I1(e); may depend deterministically on anchor e and its t_0, need not be a common helper across all anchors. It contains at least c ell/h full-cell centers for the chosen grid when h≪ell (remove boundary cells). Anchor exclusion not needed except nonoverlap may be arranged by taking I' away from target anchor subarc.

For t varying across T (length O(ell²)) and p fixed in I1(e), the unshifted q-root derivative in t equals -A^0/F_q, so by (5) and bound |f_e|<=B_e on W_ell it has magnitude at most C |z_e|^k B_e. Thus

    |g_(Q_e(t))(p)-g_(Q_e(t_0))(p)| <= C ell² |z_e|^k B_e.

The height function w(p,q)=r(p,q)² has partial_q bounded by C ell on these separated small pair arcs, from §1 bounded inverse r derivatives and r~ell. Hence height shift for same p is <=C ell³ |z_e|^k B_e. By (6) the f_e change <= C (B_e/ell²) * ell³ |z_e|^k B_e = C ell |z_e|^k B_e². Relative to B_e this tends to zero uniformly since |z_e| bounded and B_e<=C ell². Therefore for sufficiently small fixed ell ceiling the initial large f_e interval retains |f_e(w(p,t))|>=c B_e throughout T, with same sign. Formula (5) gives

    c |z_e|^k B_e <= |A_(e,t)^0(p)| <= C |z_e|^k B_e          (7)

for all p in I1(e), t∈T. The multiplier in (5) has uniform lower/upper and nonzero continuous sign. This is exactly the needed RELATIVE sweep control. It pays no vanishing factor in helper length, only in absolute speed, which will cancel in time visitation. The t-evolution/height displacement estimate was essential; simply picking a helper that is good at one shape does not suffice.

## 6. Actual shifted-level helper sweep and reference load Lambda

Put M0=n^(6/5), h0=1/M0, L=log n. We treat mesoscopic guard scales

    h0 L^-1/20 /2 <= h <= h0 L^1/5

and dyadic short-chord scales

    1/(2 L)<=ell<=fixed sufficiently small ell_max.

Let M=ell/h be the local cell-count order, and lambda=n^6 h^5, Lambda=ell lambda the local reference load. Thus M=M0 times a polylog factor, log M comparable to L, and Lambda, Lambda^-1 bounded by fixed polylog powers uniformly. Later small rank loads may be paid separately, but the geometry below holds throughout. Choose uniform delta_n=M0^-epsilon with epsilon small enough for all finite angular k of §1 and the fixed-separation reflection patches; for every reflection chart require designated anchor |z_e|>=delta_n, while for nonreflection chart z_e^k=1. As before delta_n>=M^-2epsilon for large n. Choose 2epsilon k<1/4 for every k (strict). Since ell>=1/(2L), every fixed power of ell^-1 is polylog, so

    h/(delta_n^k ell^(2j)) ->0 by a fixed inverse power of M,
    ell² delta_n^k ell^(2j) >> h.

Use shifted one-sided incidence levels d_h=±(5 w0/2)h as in §2. For anchor Q_e^h(t) shifted u by d_h/F_u(e)=O(h) within same physical shape rectangle; V_e same, q-root g^h differs from g^0 at same t,p by O(h) uniformly by bounded F_q inverse and Q perturbation. Because L Lipschitz in actual pair coordinates uniformly through diagonal, V_e bounded, the shifted residue

    A^h=V_e.L(p,g^h_(Q_e^h(t))(p)) = A^0 + O(h)

uniformly; no derivative estimate needed at this step. Bound (7), B_e>=c ell^(2j) and h=o(delta_n^k ell^(2j)) imply for p∈I1(e), t∈T,

    c |z_e|^k B_e <= |A^h| <= C |z_e|^k B_e,

for every designated anchor outside angle mask, same sign by continuity. The derivative of actual shifted q-root in t is exactly -A^h/F_q (level fixed), F_q lower/upper uniform. Thus q-root sweeps monotonically a length comparable ell² |z_e|^k B_e (T length comparable ell²), which is >>h by above. Speed is bounded above/below by the same factor |z_e|^k B_e, independent of tiny ell, z after normalization; q-root remains in central margin c ell of J.

Therefore over its swept q interval, arbitrary deterministic mesh b h (fixed b) has full cells and fraction >=c of swept q length within c' h of a full-cell q-center. The reason holds despite shrinking sweep length because it remains >>h, so all but at most two partial interval cells complete. Divide visitation length >=c ell² |z_e|^k B_e by speed upper C |z_e|^k B_e to obtain time measure >=c ell²; uniform RELATIVE fraction of T. In those times every transverse u in anchor band S_e^h width O(h) gives a potential shifted edge to corresponding q-center by fixed F_q,F_u upper bounds (pick constants small relative band width). The root helper p interval has >=c M centers (M=ell/h), so summing yields

    integral_(S_e^h) |E_Q^h| dQ >= c M h ell²,
    |S_e^h| comparable h ell².                                (8)

Here E_Q^h is deterministic graph of signed center-band incidence on full cells of root arcs I,J at spacing b h. Both degrees O(1) uniformly by first partials lower, arcs length O(ell) so each side O(M) cells and total graph edges O(M). Thus a subset of S_e^h of area >=c h ell² has graph edge count >=c' M (choose count threshold small relative integral lower, divide excess by edge max CM). These estimates include arbitrary n-dependent designated anchors down to angular distance delta_n and dyadic ell down to 1/(2L); constants DO NOT deteriorate through those scales. This removes the shrinking derivative issue that would make a fixed-separation estimate invalid.

The exact-three median FREE/one marked large-gap activity rule of the previous all-gap-scale local theorem uses full cells of length b h and has reference Poisson(n mu) probabilities p_v comparable (n h)^3 uniformly (explicit separated guard subcell event for lower, count exactly three for upper). This equals sqrt(Lambda/M) since Lambda=ell n^6 h^5, M=ell/h. Cells inside the two disjoint root arcs independent in reference, true guard/outside property unchanged; fixed relative separation ell≫h suffices. Thus lambda_Q=sum_(E_Q) p_i p_j <=C Lambda everywhere, and >=c' Lambda on the shape-strip subset from (8). Define Omega' by lower cutoff c' Lambda. Every designated anchor then has

    |S_e^h ∩ Omega'| >= c h ell²,     lambda_Q comparable Lambda.  (9)

The local shape area |Omega|=O(ell³) and strip area lower h ell² will be preserved quantitatively in the fractional/weighted cover cost, not replaced by a globally bounded constant. This is the key dyadic chord summability.
