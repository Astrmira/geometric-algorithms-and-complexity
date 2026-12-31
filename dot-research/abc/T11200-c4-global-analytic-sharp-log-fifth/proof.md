# Sharp GLOBAL analytic nonellipse pair palette: uniform short-chord scaling

## Result and scope

Let Gamma be any ONE FIXED real-analytic strictly positively curved nonelliptic compact planar oval and mu any fixed arclength-comparable iid probability. Let E(P_n) denote the original full free-SPD ellipse pair palette, serving every distinct stock pair strictly against ALL other actual stock points, unrestricted common shape matrices and separate affine terms per request. Then

    E[E(P_n)] = Theta_(Gamma,mu)( n^(6/5)/(log n)^(1/5) ).

The matching-order lower holds with probability tending to one by the previously proved coarser-scale all-SPD lower. The mean upper implies bounded in probability at this order, not a fixed deterministic leading constant or an upper with probability tending to one at one universal multiplier. No uniform constants over analytic ovals or law comparisons are asserted. Ellipses retain the different full Theta(n^(6/5)) order; this theorem cannot extend to arbitrary C-infinity atom-free ovals, by the fixed smooth arbitrary-slow example.

The fixed-positive-separation global analytic upper, including reflection directions, was already proved in c4_reflection_bands_fixed_separation_sharp_final. Here we prove the remaining shrinking near-diagonal short-chord bounds. The key is to scale the physical interior shape rectangle at chord size ell: Q_ee comparable to a ell² (small fixed a), shape area O(ell³), incident anchor-strip area comparable to h ell², cell count M=ell/h and reference incidence load Lambda=ell n^6 h^5. The shrinking physical thickness cancels exactly in the root-motion residue, and uniform polynomial norm comparison over the scaled analytic chord-height interval gives relative helper sweep control. The resulting local cover costs are summable over dyadic chord sizes, rather than multiplying a fixed-separation estimate by an uncontrolled growing patch count.

We give all physical small-chord scaling, true outer-point comparisons, analytic coordinates, shape-area and conditional moment controls, variable-load/dummy rounding and global dyadic summation. The earlier rigorous weighted cover and bounded-degree refined factorial lemmas are reused exactly; this proof does not invoke any unproved global analytic rank condition or assume random pair strips independent.

## 1. Analytic chord coordinates through tangencies

Orient Gamma counterclockwise and parameterize by periodic arclength p. For any unordered sufficiently close pair, choose ordering p then q along the shorter positively oriented arc; its oriented unit chord e=(q-p)/L_chord tends to the positively oriented tangent at their common limit. Write local angle theta of e, n(theta)=J e as the left normal. Strict positive curvature makes the tangent-angle map a locally analytic diffeomorphism with derivative curvature bounded below, and globally gives one tangency point T(theta) with positively oriented tangent e(theta), analytic in theta around the angular circle. Its inward support halfplane is n.theta increasing from T. Write local chord coordinates relative to this point,

    X=e(theta).(x-T(theta)),   Y=n(theta).(x-T(theta)).

Near T the curve is a jointly analytic graph Y=f(theta,X) by analytic IFT (tangent has unit X derivative), with f(theta,0)=f_X(theta,0)=0, f_XX(theta,0)=kappa(theta)>0. Thus

    f(theta,X)=X² a(theta,X),

with a analytic and bounded above/below by positive constants in a fixed uniform small neighborhood (compact theta circle). Introduce signed local variable r=X sqrt(a(theta,X)); positive analytic square root, its X derivative at 0 positive. Inverse X=chi(theta,r) analytic for sufficiently small r, uniform by compactness, and Y=r² exactly. For a chord at inward height deficit w=Y>0 small, let r=sqrt(w)>0. Its two actual endpoints are

    x_-=T(theta)+chi(theta,-r)e(theta)+r² n(theta),
    x_+=T(theta)+chi(theta,+r)e(theta)+r² n(theta).

There are no other intersections by strict convexity, and these are precisely every sufficiently short positively ordered chord's representation: as endpoints converge, chord direction converges to tangent and they lie in this unique small graph, with equal height; support chord on its interior side is near T. Uniformity follows by compactness of the diagonal/curve.

Let p_-(theta,r),p_+(theta,r) be their local analytic arclength coordinates. At r=0 both equal arclength of T(theta), their partial_theta derivative there is the inverse tangent-angle derivative 1/kappa(theta) bounded above/below, and their partial_r derivatives equal respectively -chi_r(theta,0) and +chi_r(theta,0) (unit speed tangent), nonzero with fixed signs. Thus the 2x2 Jacobian determinant of (theta,r)->(p_-,p_+) at r=0 is nonzero uniformly. For a fixed sufficiently small r0>0 this correspondence is locally analytic invertible with Jacobian and inverse uniformly bounded on all 0<=r<=r0 (finite angular charts, with consistent wrap). This is also a globally unique representation for each short ordered pair by its chord direction and height. In particular

    chord length, shorter arclength separation, r   comparable,

uniformly, and the derivatives of inverse theta,r in each local p,q coordinate bounded. The partial_q (or p) of w=r² is O(r). The pair-measure Jacobian in (theta,w) is at most C/r via dr=dw/(2r), while in (theta,r) it is uniformly bounded. We will use this distinction, not assume uniformly nonsingular height coordinate at coalescence.

The physical chord coefficient remains

    L=s(theta,w) e e^T + e n^T+n e^T,

where s is sum of two endpoint tangential x-over-y ratios, equivalently derivative in chord height of its two x-coordinates with fixed theta. Here absolute x-sum is 2 e.T(theta)+chi(theta,r)+chi(theta,-r), so

    s(theta,w)=partial_w [chi(theta,sqrt w)+chi(theta,-sqrt w)].

Even analytic power series in r make this analytic jointly in theta,w THROUGH w=0, with all fixed needed derivative bounds on compact small neighborhoods. Positive square-root singularity of each individual branch cancels in the sum. This is stronger than merely knowing L analytic in p,q; both descriptions agree away from the diagonal, and the earlier diagonal-removability proof gave bounded L first derivatives in p,q globally. Here we also get analytic dependence on theta and height w at tangency, needed for uniformly scaled root motion.

As before if s(theta,.) is constant on any nonempty open height interval for a fixed theta, then analytic continuation along the connected interior chord-height range and chord midpoint sum imply global affine reflection of that direction (body chord endpoints transverse inside range), proved in earlier nonreflection theorem. Conversely reflection direction gives constant s in height. These directions are finitely many for nonellipse by covariance normalization to noncircle body and its finite reflection symmetries. Thus for ANY theta which is not a reflection direction, s(theta,.) nonconstant near w=0 analytic; at w=0 some finite derivative of positive order j in w is nonzero (else constant Taylor series). At a reflection direction theta0, exactly as in earlier angular-flatness factor theorem, write

    s(theta,w)=b(theta)+ (theta-theta0)^k H(theta,w),             (1)

b(theta)=s(theta,0), least finite k>=1 for which the Taylor coefficient in theta of s(theta,w)-s(theta,0) is not identically zero in w. It exists: if all vanished in a theta,w neighborhood then projective rank D identically zero on open off-diagonal pair domain, by (theta,w) coordinates, analytic continuation makes ellipse. H analytic through theta0, w=0 by local power division, H(theta0,0)=0, H(theta0,.) nonconstant. Hence some finite j>=1 with partial_w^j H(theta0,0)!=0.

Cover the compact theta circle by finitely many fixed smaller angular neighborhoods (each compactly inside a slightly larger one), each either a nonreflection chart where set k=0, b=0, H=s, angular factor defined identically one, or a reflection chart (1) with one of the isolated reflection angles theta0. In each there is fixed j>=1 such that

    |partial_w^j H(theta,w)| >= c>0                           (2)

with fixed sign throughout the larger angular interval and 0<=w<=w0, for a common sufficiently small w0>0 after finite minimization. All derivatives up to j+1 uniformly bounded. Nonreflection charts may be chosen away from exact reflection angles by initially taking small reflection neighborhoods and covering compact remainder. For every theta choose one chart with a fixed positive angular margin (finite open-cover Lebesgue number). Hence for sufficiently small near-diagonal chord scale ell, all its local macro arcs and nearby chord directions will fit in one of the larger angular graphs. We use k=0 convention z^k=1 in charts without a reflection factor. Constants/exponents below may depend on this fixed finite collection, not ell,h or n.

## 2. Uniform short-chord physical sufficient strip, testing all actual outsiders

We justify physical interior shape scaling rigorously because fixed-separated shape thickness is not valid at near coalescence.

Recall the earlier actual full-oval endpoint comparison for ANY chord: in its moving orthonormal coordinates p=(-L_chord/2,0),q=(L_chord/2,0), assign each actual outsider w to nearer endpoint e along its own chord arc, at arclength displacement a_w. Fixed positive curvature and compactness (Menger and chord/arclength comparison) give

    |y(w)| >= c_0 L_chord a_w,
    |x(w)-e_x| <= a_w,
    |R(w)-R_e^0| <= C_0 a_w/L_chord,
    R(w)=(x²-L_chord²/4)/y,

with constants uniform including arbitrarily short chords, same limit R_e^0 from both arc sides. The proof in the base theorem uses bounded second derivatives and tangent-normal lower c L_chord, and full far-outsider Menger lower, so these are true for all curve outsiders, not just nearby ones. The exact strict pair equal-boundary comparator for trace-one Q is

    D_Q(w)=-Q_nn y-2Q_en x - Q_ee R(w),
    B_e=-2Q_en e_x - Q_ee R_e^0.

The pair can be selected strictly by a shape Q if max upper outsider D < min lower outsider D. This is exact because every strict original ellipse with unequal selected depths can be equal-boundary adjusted with same Q as in the base theorem. Baseline difference is B_p-B_q=L_chord F_Q, with F_Q=2Q_en+s Q_ee. Thus

    |D_Q(w)-B_e+Q_nn y| <= 2|Q_en| a_w + C_0 Q_ee a_w/L_chord.

Now fix a dyadic short-chord macro scale ell with actual chords L_chord between c_L ell and C_L ell, and shape moving coefficients satisfying

    a ell² <= Q_ee <= 2a ell²,      |F_Q| <= a ell²,

where a>0 is a fixed sufficiently small constant independent of ell. Since s uniformly bounded by §1 (or previous analytic chord removal), Q_en=(F_Q-s Q_ee)/2 has magnitude <=C a ell². Q_nn=1-Q_ee>=1/2 for small ell. Then det Q>=a ell²(1-2a ell²)-C² a² ell⁴>0 uniformly when ell small, so such algebraic forms are actual SPD. For the endpoint error above,

    2|Q_en| a_w + C_0 Q_ee a_w/L_chord
       <= C a ell² a_w + C' a ell a_w
       <= |y(w)|/4

by choosing a sufficiently small fixed depending only on chord-comparability c_L and the uniform physical constants (ell≤fixed upper). Since |y|>=c_0 c_L ell a_w, both terms relative to it can be made <=1/4. This inequality is against every assigned outsider including far ones; no small-chord Taylor approximation of their coordinates is needed. Hence upper-side assigned points have D_Q<=B_e-|y|/4, lower-side D_Q>=B_e+|y|/4. Bound |y| from below further by c_0 L_chord times the corresponding true neighbor gap on its side (an assigned outsider's arc displacement at least that of nearest true neighbor; absent constraints only help). The same-endpoint comparisons are automatically strict. The two cross-endpoint comparisons are satisfied if

    -c_s min(a ell²,g_(q,+)+g_(p,-)) < F_Q
                < c_s min(a ell²,g_(p,+)+g_(q,-)),             (3)

for a sufficiently small FIXED c_s>0 independent of ell, e.g. below c_0/4 and below one. Divide baseline difference L_chord F by L_chord, so the gap coefficient does not deteriorate at small chord. This is the required actual one-sided strict interior strip with thickness cap proportional to ell²; it is valid for the full true stock and any Q with stated moving Q_ee range. The cap ensures all previous |F| and SPD conditions. Once the exact equal-boundary inequality holds, shift the common constant slightly to put both selected points strictly inside, as before.

In the intermediate guard scales of the proof we will have ell>=1/(2 log n) while h<=n^-6/5(log n)^1/5, so h<<a ell². A true separated macro pair with four-gap sum Rpair in [h,2h) (chord ≳ell≫h) has all gaps<=2h and one >=h/4. Thus (3) admits the same signed band as the previous all-scale local theorem: F_Q in [w0 h,4w0 h] or its reflection according to the side containing that large gap, with a fixed w0>0 small so 4w0<c_s/4. Opposing arbitrarily small gaps cause no constraint because sign is correct and gaps strictly positive. Center band |F_Q(p_i,q_j)-sigma(5w0/2)h|<=(w0/2)h and actual representative displacement<=kappa h preserve it: F partial derivatives uniformly bounded in p,q across diag by analytic L or §1, so choose a fixed sufficiently small kappa. All used shapes at that signed incidence are physically strict SPD selectors against every actual outsider. This is uniform in shrinking ell. We will maintain moving Q_ee in the allowed [a ell²,2a ell²] in the entire shape/root rectangle. The other shapes used only for estimating graph potential counts also remain SPD but need not satisfy any particular pair band unless used for that pair.

## 3. Quantitative macro patches and shape-area scalings

At dyadic chord coordinate r in [ell,2ell), ell small, by §1 chord lengths and separation comparable ell. Cover the pair macro band by O(1/ell) neighborhoods around actual base pairs with coordinate radii c_a' ell in p,q, all larger p/q arcs still separated by comparable ell. To see count, p runs entire fixed circle, q-p in interval [c ell,C ell]; a deterministic pair lattice mesh small fixed multiple of ell has O(ell^-1) p positions and O(1) possible offset positions, take one base pair in each nonempty grid square and its sufficiently larger target rectangle. All fixed multiples below can be accommodated by making that mesh smaller. At any base pair p0,q0 choose angular factor chart of §1 with fixed margin; for sufficiently small ell all root/shape-related pair positions in those bigger arcs remain in the chart, because theta in p,q Lipschitz uniformly by analytic near-diagonal coordinates. All constants here uniform over these O(1/ell) varying base pairs and ell, not arbitrary fixed-patch constants.

Use the base chord frame theta_ref, and let s0 be its s value (uniform bounded). Use shape affine coordinates (t,u) with matrix

    Q(t,u)=[[t, u-s0 t/2],[u-s0 t/2,1-t]].

Then base F_Q(p0,q0)=2u. Let t_c=(3/2)a ell² and choose a fixed t interval around it of length a ell²/4, well interior to [a ell²,2a ell²]. Let u interval [-eta_shape ell,eta_shape ell] with sufficiently small fixed eta_shape>0. This yields shape rectangle Omega of area comparable ell³, contained in physical SPD shape disk: t>=ca ell², Q12≤eta_shape ell+C a ell², determinant positive if eta_shape²<<a and ell small, with positive comparable ell² margin. The affine basis from (t,u) to physical trace plane is uniformly bounded with constant nonsingular Jacobian (rotation and bounded shear s0), so these area estimates may be used for the integration weights directly. In fact we integrate in these affine coordinates throughout.

For any chord whose angle differs by dtheta from theta_ref, its moving Q_ee differs from t by at most C |u-s0t/2| |dtheta|+C dtheta², directly expand rotation formula Q_ee=t cos² dtheta+2Q12 sin dtheta cos dtheta+(1-t)sin² dtheta. For larger root p/q arcs I,J of widths eta_I ell,eta_J ell near base pair, dtheta=O((eta_I+eta_J)ell) by uniform theta derivative. Choose eta_J sufficiently small then eta_I,eta_shape small enough, plus ell fixed upper small, to make the Q_ee difference <<a ell² uniformly on all Omega×I×J. Thus moving Q_ee in [a ell²,2a ell²]. Also every such true chord length remains comparable ell (arcs relatively small), so the physical sufficiency §2 applies to all actual incidences.

The partials F_p,F_q are uniformly bounded away from zero in this rectangle. At base rank-one normal Q0 diag(0,1) they equal 2 theta_p,2 theta_q as earlier; these are uniformly nonzero for all sufficiently short chords, since theta_p=-T_p.n/L_chord and theta_q=T_q.n/L_chord with tangent-normal magnitude >=c L_chord by base geometry (also limit curvature/2). L derivatives uniformly continuous across the pair diagonal by analytic removal, and Q throughout Omega differs in norm from that base normal rank-one by O(ell). Hence both partials stay bounded away with fixed signs on each patch for sufficiently small uniform ell. F_u=2 at base independent of t,u, remains uniformly nonzero by L continuity and small chord-angle change. In the tangent-height line coordinate (theta,w), at Q0 and theta_ref its partial_theta F=2 (same formula as prior reflection proof holding height fixed, s-w derivatives term zero). Thus also partial_theta F_Q uniformly bounded below, fixed sign near reference angle and w comparable ell², using analytic s(theta,w) from §1 and Q nearby. All relevant upper derivative bounds uniform on these compactly parameterized domains. These first-partial conclusions need no rank determinant nonzero.

Choose constants to guarantee p-root graph for all Q in Omega and p in root arc I: take q-root arc radius eta_J ell first, small satisfying physical/angular constraints; at q=q0 |F_Q(p,q0)|<=2 eta_shape ell+C eta_I ell by base equality and p derivative upper. Choose eta_shape,eta_I sufficiently small relative to fixed F_q lower times eta_J. Then monotonicity F_q ensures for all p in I the unique zero q=g_Q(p) lies within the central half of J, by intermediate value, and similarly shifted F_Q=d_h (d_h=±const h, h<<ell) for n sufficiently large. Every such root has r comparable ell and lies in same common analytic angular chart. Root derivatives in p,t,u bounded as previously using F_q lower. 
For target anchor arcs I0,J0 (and smaller true target rectangle) of radii eta_anchor ell choose eta_anchor even smaller: F=0 line of e=(p_i,q_j) is u=ell_e(t) with |ell_e(t)|<=C eta_anchor ell by F_(Q(t,0))(base)=0 and F_u lower, and bounded slope from bounded F_t/F_u. Thus for a common subinterval T of t about t_c of length comparable ell², its unshifted and shifted (by d_h/F_u=O(h)) anchor line lies strictly inside Omega with u margin c ell. Because h<<ell, the incident strip

    S_e^h={t in T, |u-ell_e^h(t)|<=eta_s h}

lies in Omega, area comparable h ell², subset actual signed center incidence for e (eta_s fixed small by F_u upper). The t-direction derivative matrix V_e is independent of t and same shifted/unshifted, trace zero, norm bounded above/below uniformly. All target arcs/root arc margins are constant multiples of ell, far greater than h in mesoscopic regimes. This constructs genuine O(ell³) shape patches and O(h ell²) incident strips, with uniform physical and first-partial margins—not the old fixed-size shape rectangle.

Define for unshifted anchor line its moving coefficient t_e(t)=Q_e(t)_(ee at theta_e). From rotation above and u_line affine with bounded slope,

    dt_e/dt=cos² dtheta-sin² dtheta+
                    2 (u'_line-s0/2) sin dtheta cos dtheta
            =1+O(ell),

uniformly. In particular t_e'(t) bounded away from zero and t_e comparable ell². Since F(anchor)=0, in anchor chord frame the exact line decomposes as

    Q_e(t)=Q0_e + t_e(t) V_c,e,
    Q0_e=n_e n_e^T,
    V_c,e=[[1,-s_e/2],[-s_e/2,-1]],
    V_e=t_e' V_c,e.                                           (4)

This formula will remove the small t_e factor in the root motion exactly. No small-eccentricity approximation of shape incidence is required.
