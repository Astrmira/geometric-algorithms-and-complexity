# Arbitrarily slow zero-atom palette decay on one fixed C-infinity positively curved oval

## Result

There is a sharp qualitative difference between the recent quantitative theorem for fixed real-analytic nonelliptic ovals and the class of C-infinity smooth ovals. Let r(n)>0 be ANY specified function tending to zero (not required monotone). Then there exists ONE fixed C-infinity strictly positively curved closed planar oval Gamma and the fixed uniform arclength law mu on it, such that:

* Gamma has NO nondegenerate conic with a positive-arclength intersection. Thus the actual full free-SPD strict pair palette E(P_n) of iid stocks has E(P_n)/n^(6/5)→0 in probability and every fixed positive normalized moment, by the earlier complete zero-atom coefficient theorem.
* Nevertheless there is an increasing integer subsequence n_j→infinity on which

      Pr{ E(P_(n_j)) >= j r(n_j) n_j^(6/5) } -> 1.                (1)

  In particular normalized first moment is not O(r(n)), and no prescribed positive decay rate tending to zero is valid for all fixed smooth atom-free ovals.

Taking for example r(n)=1/log log(3+n) shows that a single fixed smooth atom-free oval can violate every negative power of log n as an upper rate, along a subsequence, even though its normalized coefficient actually tends to zero. The choice of that oval depends on the specified r. No statement about a full-sequence asymptotic equality to a prescribed function is made.

The mechanism uses almost-hyperbolic arcs, not almost-round elliptic arcs: the hyperbola's projective shape pencil center lies outside the trace-one PSD disk, so its scalar ratio obstruction is robust uniformly against ALL physical SPD shapes even as the curve perturbation becomes arbitrarily tiny. A nearly circular patch has a singular round shape and would not justify this argument.

## 1. Uniform physical lower strip for a C¹-small perturbation of a hyperbolic arc

Work in a fixed canonical affine coordinate system. Let an actual strictly convex lower graph over t in a fixed compact positive interval, say 1/2<t<3/2, be

    gamma(t)=(t,1/t+b(t)),

with g(t)=1/t+b(t) having first derivative uniformly bounded and second derivative uniformly bounded above and bounded below by a strictly positive constant. This is all that the local necessary-strip calculation uses. Assume that on one interval of length ell<=1/10 the C¹ norm of b is at most eta, and choose within it two compact subarcs parametrized by t (or u=log t) of lengths comparable to ell and separated by at least a fixed multiple of ell. The graph and all these scale comparabilities are uniform over the perturbation class. Consider a true selected pair p,q with one point in each subarc, having on both sides of each selected endpoint an outsider in the same subarc at arclength distance <=C h, h sufficiently small compared to ell. The four guards are actual distinct outsiders on their respective sides; they need not be merely idealized hyperbola points. We show that every SPD shape selecting this pair strictly against the true stock has normalized scalar index

    I(Q)=(1/2)log(Q22/Q11)

with

    |I(Q)-(u_p+u_q)| <= C_ell (h+eta),                          (2)

provided the right side is sufficiently small (we will take eta<=h). The constant C_ell is independent of h,eta,perturbation and of eccentricity of the shape; a polynomial bound C ell^-3 with a large uniform C suffices. The matrix coordinates Q11,Q22 in (2) are in the FIXED canonical affine coordinate plane, not moving chord coordinates.

First recall the actual equal-boundary comparator from the base physical pair theorem. Normalize Q to trace one in the canonical coordinate plane; rotation into an orthonormal chord frame preserves trace. A strictly selecting ellipse can be chosen with its selected pair exactly on its boundary and all outsiders positive by the already proved affine-term interpolation, with same Q. In chord frame p=(-L/2,0),q=(L/2,0), its necessary strict ordering is max upper outsider D_Q < min lower outsider D_Q, where

    D_Q(w)=-Q22_chord y -2 Q12_chord x
                           -Q11_chord (x²-L²/4)/y.

For a local outsider near endpoint e=(e_x,0) write R_e^0=2 e_x T_e,x/T_e,y, the same-sided limit ratio (nonzero tangent normal component). The baseline

    B_e=-2 Q12_chord e_x - Q11_chord R_e^0

then differs from D_Q(w) by O(h/ell) for our local guards. To check uniformity without using any remote geometry, the chord horizontal span and Euclidean length are comparable to ell by bounded graph slope and two-subarc separation. The tangent-to-normal component at both endpoints has magnitude >=c ell: strict lower curvature of the graph bounds the difference between each endpoint derivative and the chord secant slope below by c times the horizontal span, and derivative/vector normalizations bounded. In a sufficiently small h neighborhood this remains true for y/s, where s is arclength displacement from e, by the uniform second-derivative bound and Taylor expansion. With Delta x=a s+O(s²), y=b s+O(s²), |b| and |y/s|>=c ell, the quotient difference Delta x/y-a/b is O(s/ell²). Thus (x²-L²/4)/y-R_e^0=2 e_x(Delta x/y-a/b)+(Delta x)²/y=O(s/ell), since |e_x|=L/2=O(ell). Other terms D_Q-B_e bounded by O(s) since all trace-normalized Q entries bounded. This proves the stated O(h/ell) uniformly from the true local graph's C² comparison alone.

The two guards at either endpoint lie on opposite sides of the chord: for strictly convex graph the points with t BETWEEN the selected endpoints lie below the secant, those with t outside lie above; each cell is separated from the other selected cell. Necessary ordering of D_Q thus implies the two cross-endpoint inequalities, and

    |B_p-B_q|<=C h/ell.

Exactly as in the physical coefficient form derivation, set e=(q-p)/L, n_c=J e and

    L_actual=s_actual e e^T + e n_c^T+n_c e^T,
    s_actual=T_p.e/(T_p.n_c)+T_q.e/(T_q.n_c).

The baseline difference equals L times tr(Q L_actual). Therefore for any such selecting SPD shape,

    |tr(Q L_actual)|<=C h/ell².                                 (3)

Here Q and L_actual are expressed in the same canonical fixed axes. No lower bound on any individual eigenvalue or anisotropy is used.

Now evaluate the exact corresponding coefficient for two unperturbed hyperbola points (t,1/t),(u,1/u), with t,u>0, A=t u. The chord frame can be taken

    e0=(A,-1)/sqrt(A²+1),    n0=(1,A)/sqrt(A²+1).

Endpoint tangent ratios are (A t²+1)/(t²-A) and (A u²+1)/(u²-A). Their sum simplifies to A-1/A. On inserting in the coefficient form one obtains the EXACT fixed-coordinate matrix

    L_H = diag(A, -1/A).                                         (4)

This identity can be checked by the three matrix entries: the offdiagonal is [-(A-1/A)A + A²-1]/(A²+1)=0, the two diagonal numerators give A and -1/A respectively. The two signs of e0,n0 are immaterial.

The true chord direction differs from e0 by O(eta/ell), since endpoints coordinate errors <=eta and both chord lengths >=c ell. True unit tangents differ from their unperturbed ones by O(eta) from the C¹ bound. Both actual and unperturbed tangent-to-normal denominators have magnitudes >=c ell by the uniform strict convex graph estimate above. Therefore subtracting the two ratios gives O(eta/ell³) errors: each numerator and denominator changes by O(eta/ell), numerator bounded, and denominator product >=c ell². It follows

    ||L_actual-L_H||<=C eta/ell³,

by expanding its three rank-one terms and using |s_H| bounded on the compact positive t,u range (or the separate O(ell^-1) ratio bounds). Thus (3),(4) and trace normalization imply

    |A Q11 - Q22/A| <= C ell^-3 (h+eta).                          (5)

Since Q11+Q22=1 exactly, (5) says Q11 differs by O(ell^-3(h+eta)) from 1/(1+A²), which is bounded away from 0 and 1 uniformly for our compact product interval. For h+eta sufficiently small at this ell, both canonical diagonal entries lie in a fixed compact positive interval. The function z↦(1/2)log((1-z)/z) is Lipschitz there and its value at 1/(1+A²) is log A=log t+log u. This proves (2). Notice why near-round eccentricity cannot bypass the hyperbolic constraint: even the whole trace-one PSD closure has Q11+Q22=1, so the two diagonal coefficients in (4) cannot simultaneously vanish. Conversely this argument does NOT use a root restriction of the perturbed curve to an actual quartic, which would be unjustified.

The same reasoning applies after any one fixed nonsingular affine change of the entire oval, since the palette cost is exactly invariant under congruence of quadratic forms and corresponding affine/constant adjustments. We may thus build the smooth oval in another coordinate system and then perform this fixed canonical transform for its chosen common hyperbolic patch.

## 2. Random physical rare-pair lower on such a near-hyperbolic patch

Fix ell and the two chosen subarcs. Their u=log t intervals have lengths >=c ell and separation >=c ell, with density in u bounded above and below by positive constants uniform across the allowed perturbations of the final oval (we verify this in the construction). Take iid stock of size n, or initially Poisson intensity n mu/2, and put M=ceil(n^(6/5)), h=1/M. Assume eta<=h in this particular patch, with n large enough at this ell for (2), also for true cell guard lengths and separation. Partition both u subarcs into full consecutive cells of global mesh h on one common line grid with cell centers (i+1/2)h. Retain equal-size consecutive blocks of m cells in the two arcs, with m>=c ell M and m<=C ell M for large M. The two index blocks are disjoint and geographically separated.

In the Poissonized stock, call a cell active when it has at least three actual points. Independent across all cells, these probabilities p_i satisfy

    c M^-1/2 <= p_i <= C M^-1/2,

uniformly since their means are comparable to n h and (nh)^3 comparable to M^-1/2. In each active cell choose the middle of three ordered actual points as representative (any deterministic choice, e.g. first three); it has an outsider before and after inside the cell, and both adjacent true full-stock neighbors within O(h) arclength. Distinct cells in the two blocks give genuine requests. If a shape serves their two representatives in the original full stock it must exclude the four in-cell guards. The latter are distinct and on correct sides of the chord, so the full physical necessity (2) holds. Thus for any active cell index pair (i,j), its representative pair is constrained to the real scalar interval

    |I(Q)-(i+j+1)h| <= (C'_ell+1) h,                             (6)

where the cell-coordinate midpoints differ from actual representative u by <=h/2. The same scalar I(Q) is used by every request served by that common physical shape. The constant C'_ell may be taken uniform polynomial in ell^-1 independent of perturbation amplitude if eta<=h. We do not need any restriction on the feasible set beyond (6).

Consider the central interval of integer index sums i+j for two equal-length blocks. There are >=c m such sums and each has >=c m representations (the usual triangular profile). For one fixed such sum, all its representations use distinct indices in both blocks, so their events of two-cell activity are independent. The probability at least one representation is active is >=1-(1-c/M)^(c m)>=c' ell when ell<=1/10. Hence if U counts the occupied central sums,

    E U>=c ell² M,

with constants uniform for this class of perturbations. Concentrate U by Efron–Stein on the independent cell indicators: resampling one such indicator can change U only through sums of pairs using this cell, at most |B_i-B_i'| times K_other, the number of active cells in the opposite block. K_other is independent of the two copies and has E K_other² <= C(ell² M + ell sqrt M). The change-squared expectation for this cell is thus <=C M^-1/2(ell² M+ell sqrt M), since E|B_i-B_i'|²<=C M^-1/2. Sum over O(ell M) cells to obtain

    Var U <= C(ell³ M^(3/2)+ell² M).

Consequently with failure O((ell sqrt M)^-1+(ell² M)^-1), U>=c ell² M. This bound is quantitative at fixed ell and uniform over the perturbation family. No independence of different sums has been presumed.

Greedily select occupied integer sums separated by more than 2(C'_ell+1), e.g. integer threshold J_ell=ceil(2(C'_ell+1))+1. Each choice rules out at most 2J_ell+1 occupied sums, so at least U/(2J_ell+1) chosen. From each sum take one active representative pair. Their real necessary index intervals (6) are pairwise disjoint, so no actual SPD shape can serve two of them. Thus for the Poisson stock the full palette E is at least

    c_ell M,    c_ell = c ell²/(2J_ell+1)>0,                      (7)

outside the just-given failure probability. The constant can be reduced uniformly to depend only on ell and the fixed derivative/density comparisons, not on the particular perturbation, eta,h or n. If desired C'_ell<=C ell^-3 gives c_ell>=c' ell^5 after adjusting constants. We only need its positivity before choosing n.

Transfer (7) to fixed n using the full physical palette's actual inclusion monotonicity: couple a Poisson n/2 initial stock to the first N points of an iid sequence, N~Poisson(n/2) independent; with probability 1-O(exp(-c n)) it is a subset of the fixed-n stock. A shape selecting a pair in the larger stock necessarily selects it against all smaller-stock outsiders, so the palette of the larger stock has at least the smaller stock's cost. This monotonic transfer is for the genuine palette, not for the auxiliary active-cell event itself (we never need its monotonicity). Thus the same uniform physical lower bound holds at fixed n, with failure going to zero for fixed ell as n becomes large. This proof uses only actual guard samples and all-SPD necessary inequalities, not a relaxed covering problem or a model with artificially bounded eccentricity.

## 3. One fixed smooth oval with countably many ultraflat nearly hyperbolic patches and no conic atoms

We construct it explicitly by a lower-graph replacement.

Start from the fixed analytic symmetric oval

    gamma_0(theta)=(2 cos theta, sin theta + eps sin³ theta),    eps=1/100.

It is embedded, regular, strictly positively curved (for example its oriented curvature determinant is 2(1+3 eps sin² theta-6 eps sin² theta cos² theta)>0; regularity from its derivatives), with lower graph

    g0(x)=-sqrt(1-x²/4)-eps(1-x²/4)^(3/2)

near x=0. The whole oval is NOT a conic: its two axis reflections would force any enclosing nondegenerate ellipse to be centered and axes-aligned, and its intercepts then specify x²/4+y²/(1+eps)²=1, which fails substitution for any 0<|sin theta|<1. A nonzero quadratic vanishing on any positive-length subset would vanish on the entire analytic oval by the analytic identity theorem. A compact regular convex closed curve contained in a nonzero conic must coincide with a nondegenerate ellipse (line/pair/hyperbola/parabola cannot contain such a loop). Hence there are no conic atoms on this original oval. This also follows from the earlier analytic symmetric nonconic example; the explicit curvature check here fixes a concrete base.

Let A0=g0''(0)/2>0; choose constants d0=g0'(0)+A0 and c0=g0(0)-A0, and define the analytic graph

    gH(x)=c0+d0 x + A0/(1+x).

It has exactly the same value, first and second derivatives as g0 at x=0. For a sufficiently small fixed r>0 with 2r<1/10, both graphs are defined there, lower-graph second derivatives are bounded and uniformly positive, and gH-g0 has derivative bounds O(r^(3-k)) for k=0,1,2 throughout |x|<=2r. Choose a smooth cutoff chi=1 on |x|<=r and 0 on |x|>=2r, real analytic on each of the two open transition intervals and flat to all orders at their endpoints. One explicit transition comes from the normalized smooth step e^(-1/s)/(e^(-1/s)+e^(-1/(1-s))) on 0<s<1, extended by 0/1 outside and affine rescaled. Its k-th derivative bounds for k<=2 are O(r^-k). Replace the lower graph on this patch by g_* = g0+chi(gH-g0). The C² difference from g0 is O(r), so for small enough fixed r its second derivative remains positive with a uniform margin. It lies strictly below the untouched upper graph by the positive compact distance on this small patch. Outside it nothing changes. The entire new base oval is still embedded, convex (the lower graph remains strictly convex, the upper strictly concave), smooth and strictly positively curved; it is identical near the two x-axis extreme tips to the original regular oval. The replacement is C-infinity across all cutoff junctions by flatness.

On either open transition interval no conic can vanish on a positive-length subset: composition of a nonzero quadratic with this analytic graph would then vanish throughout the interval. At its outer endpoint the graph has exactly the full infinite jet of original analytic g0, so this composed function's vanishing derivatives imply the original composition q(x,g0(x)) has all derivatives zero there. Analyticity of g0 makes it vanish locally, whence the original whole analytic oval would be a conic, contradiction. The unchanged pieces of the original oval likewise contain no conic atom. Thus only the inner hyperbola core |x|<r still needs perturbing.

Partition its positive half into intervals

    I_j=(ell_j,2 ell_j),  ell_j=r 2^(-j),  j=1,2,...,

and its negative half into one open interval (-r,0). Apart from countably many endpoints these cover the core. For each j choose a positive amplitude a_j (specified in §4) and replace gH on I_j by

    gH(x) + a_j phi((x-ell_j)/ell_j),
    phi(s)=exp(-1/(s(1-s))) for 0<s<1,

where phi is extended by zero at the endpoints, with all derivatives zero there. On the negative half likewise choose one fixed sufficiently small positive amplitude and the rescaled same analytic bump; match zero flat jets at both ends. Define g equal to g_* on the transition/outside, and to gH at all core interval endpoints. Each derivative of the positive bump on I_j has sup bound C_k a_j ell_j^-k. We choose all amplitudes to ensure uniform tiny C² difference (e.g. a_j<=c ell_j² with c sufficiently small and similarly for the negative half), and additionally a_j<=ell_j^(j+3). Then for any fixed derivative order k and any integer m, along sufficiently large j the derivative of the perturbation is O(ell_j^m)=O(|x|^m) on I_j. Thus the perturbation and each of its derivatives extend continuously by zero at the accumulation point x=0, and every derivative there is zero: use the quotient bound O(|x|²) successively for each derivative to differentiate the extension at zero. The negative-side bump is also flat there. At all other junctions flatness of individual bumps yields C-infinity matching. The entire resulting Gamma is C-infinity, strictly positively curved and convex for the uniform tiny C² amplitudes, just as the above base graph replacement. Its regular embedding is unchanged outside the lower patch, and strictly below upper graph there.

It has NO positive-arclength conic intersections. On each open core bump interval its graph is analytic. If a nonzero quadratic vanished on positive length inside the interval, it would vanish identically on this analytic graph. At either finite interval endpoint the graph has exactly gH's infinite jet (the bump is flat), so the composition with the analytic gH has all derivatives zero there and must vanish identically on a small gH arc. The canonical affine transform t=1+x, y'=(y-c0-d0 x)/A0 sends gH to y'=1/t. Any nonzero quadratic vanishing on such an arc is proportional to t y'-1: multiply its restriction at (t,1/t) by t² and equate the five polynomial coefficients, which annihilates all coefficients except the mixed/constant relation. Thus it is the hyperbola polynomial itself up to scale. But the perturbed bump is strictly nonzero everywhere inside that interval, and the hyperbola polynomial has value (1+x)a_j phi / A0 !=0 there, contradiction. Negative interval same. Together with transition/original arguments and the countable endpoint set of zero arclength, this excludes ANY nonzero quadratic positive-mass intersection of the full oval. In particular no conic atoms are hidden across the closures of multiple bump intervals. It is enough to apply analytic identity separately on these countably many open analytic pieces; a positive measure intersection on their union must have positive measure on one piece.

The canonical affine transform above is the same fixed nonsingular transform for all patches, independent of their amplitudes. It sends our core intervals to t=1+x>0 and true graph y'=1/t + b_j(t), where b_j(t)=a_j/A0 times the rescaled flat bump. Its derivatives up to order two are uniformly close to the unperturbed hyperbola in the prescribed class, with all constants independent of j. Choosing uniform arclength on the final original Gamma, push it to these canonical coordinates. Arclength density stays comparable to arclength by the fixed affine derivative and inverse. In u=log t on the core, the coordinate derivative of the canonical graph and t=e^u are uniformly bounded and bounded away from zero (in particular its t coordinate is strictly monotonic with dt/du bounded below), so the density is bounded above/below by constants common to every patch. Those constants can be fixed PRIOR to choosing amplitudes: all permitted perturbations lie in one uniformly tiny C² neighborhood of g_* on the fixed patch and total original perimeter stays bounded and bounded away from zero. The two equal length comparable subarcs and their separation required in §§1–2 can be chosen deterministically, e.g. in the first and last middle eighths of each I_j, with constants uniform after log t transformation. Their true local curvature and arclength bounds are all uniform in that perturbation family.

## 4. Choose scales before amplitudes; subsequence with arbitrary slow decay

Fix the specified positive function r(n)→0. The base and interval lengths ell_j as above, all derivative/density comparisons and the uniform lower construction (7) now fix a positive number c_j=c_(ell_j) for each j, independent of all a_j and of n. We may reduce each c_j if needed to ensure the lower bound in terms of n^(6/5) rather than ceil(n^(6/5)); it is still a positive explicit constant depending on the interval and the uniform geometry/density comparisons.

Choose increasing integers n_j→infinity successively so large that:

* r(n_j) <= c_j/j;
* M_j=ceil(n_j^(6/5)), h_j=1/M_j are sufficiently fine at ell_j for the physical strip arguments (including the h_j+eta smallness in (2) when eta<=h_j), the full-cell guard blocks and the occupancy lower (7);
* the uniform failure bound O((ell_j sqrt M_j)^-1+(ell_j² M_j)^-1)+O(exp(-c n_j)) is at most 1/j (replace by 1/j² if desired).

These choices are possible for each fixed j because c_j>0, all geometric thresholds at that j are positive, h→0 and r(n)→0. No relation among rates of neighboring intervals is needed.

Then choose each a_j>0 SO SMALL that it satisfies the C² and infinite-smoothness conditions of §3 and has canonical C¹ perturbation norm <=h_j on its interval. It suffices explicitly to bound a_j by a sufficiently small fixed multiple of min(ell_j², ell_j^(j+3), A0 h_j ell_j), using the fixed bounds on phi,phi'. Every a_j remains nonzero. All previously fixed uniform constants were valid over the entire permitted small C² perturbation class, so this amplitude choice poses no circular dependence on the final law or physical strip coefficients. We obtain the one fixed smooth Gamma and its uniform arclength mu of §3; they do not subsequently depend on n. At the specific sample size n_j, condition eta<=h_j on that j-th patch is true by construction. Apply §§1–2 to that patch as a subset of the entire actual fixed stock, obtaining

    Pr{E(P_(n_j)) >= c_j n_j^(6/5)} >= 1-1/j.

By r(n_j)<=c_j/j this is exactly (1). Taking means gives E[E(P_(n_j))]/(n_j^(6/5) r(n_j)) >= j(1-1/j)→infinity. The full physical zero-leading coefficient theorem applies to this one fixed smooth comparable-density strictly positively curved oval with no atoms, so normalized E still tends to zero in all its proved senses. This highlights actual arbitrarily slow approach to the zero leading coefficient, not a varying-curve pathology or the existence of a missed positive atom.

The simple special choice r(n)=1/log log(3+n) yields a single atom-free smooth oval for which any putative E[E(P_n)] = O(n^(6/5)(log n)^(-beta)) with any fixed beta>0 is contradicted by this subsequence (log^beta n/log log n→infinity), and the corresponding high-probability rate at that subsequence likewise fails. In contrast every fixed analytic nonellipse has some such logarithmic-power upper by the companion quantitative theorem. The underlying obstruction is the accumulation of arbitrarily flat perturbation amplitudes at a point, which analytic continuation and finite-order determinant sublevel control do not allow.

## Dependencies and scope

We use the physical exact equal-boundary criterion and trace-normalized chord coefficient form of c4_positive_curvature_oval_power_final; the local comparator bounds were explicitly rederived for this perturbation class to keep constants independent of the chosen amplitudes. We use the zero-atom part of the completed finite/countable conic pressure coefficient theorem c4_full_physical_weak_pressure_transport_final (and its actual cross-atom decomposition) solely to conclude the global normalized coefficient tends to zero. The quantitative analytic log-saving theorem is the contrasting scope, not a dependency of the lower construction. The random block-sum lower is proved for the actual perturbed fixed oval and all SPD shapes. No exact conic with positive mass or actual conic four-root polynomial restriction is used in that lower.

We do not claim a full-sequence decay profile or optimal arbitrary moduli, nor any analogous uniform obstruction from almost-round elliptic patches. Arbitrarily slow subsequence decay for ONE fixed C-infinity atom-free oval is the substantive result, with shape index robustness coming from hyperbola rather than ellipse.
