# Arbitrary area-AC laws on generic C³ carriers: strong rectangular density kills the cubic focal cusp

Packets 312–313 handled fixed laws whose area density was bounded above AND below, using the compact global contact set of the entire surface. This packet removes that density premise for the generic C³ result. The key is not to pretend a limiting sphere stays outside the entire carrier when the law has holes. Its power is only nonnegative on the closed probability support. At a strong rectangular density point, however, a nonzero cubic in a simple focal kernel gives an actual negative cusp containing a fixed fraction of a sufficiently eccentric rectangle through the point. This recovers the needed ridge obstruction even with arbitrary area-absolutely-continuous laws.

## 1. Statement

Let M be a fixed compact embedded C³ surface without boundary in R³. Define the following local differential-geometric bad set:

    B(M) = {umbilics} union {parabolic points}
           union {nonumbilic points where the derivative of at least
                   one simple principal curvature in its own principal
                   direction is zero}.                              (1)

Orientation signs do not affect membership. The set is closed: the umbilic and parabolic conditions are closed; simple principal lines and their curvature derivatives are locally continuous on the nonumbilic part, and any limit at an umbilic is already included. Let mu be ANY area-absolutely-continuous probability law on M, with arbitrary integrable nonnegative density. Its density may vanish on open sets or on positive-area complicated sets, and need not be bounded.

There is a dimension-only constant C such that

    limsup_{R->infinity} tau^mu_R/[R ln(2+R)] <= C mu(B(M)),          (2)

and, for iid actual sample prefixes P_N, almost surely

    lim_{L->infinity} limsup_{N->infinity}
       max_{1<=k<=N, N/k>=L}
       tau_k(P_N)/[(N/k) ln(2+N/k)] <= C mu(B(M)).                    (3)

The measure and actual-stock net definitions are as in 313. Balls mean ordinary Euclidean balls with open or closed conventions; halfspaces can be included by the same bounded-VC bounds and compact normalization. This bound uses the possibly larger LOCAL bad set B, rather than the smaller GLOBAL contact set Z of 312–313, which may not control arbitrary supports with holes. The tradeoff is the much weaker density premise.

In particular the finite-jet perturbation argument of 312 section 4 shows that B(M) has area zero for Lebesgue-almost every sufficiently small parameter perturbation in its constructed finite smooth-jet families. A Baire-residual statement for the zero-area B locus in C³ topology is also available directly: umbilic/parabolic/ridge union has closed graph under C³ convergence (at a limiting nonumbilic point simple principal derivative conditions are continuous; umbilic limits are already included), so pulled-back area(B) is upper semicontinuous by compactness, and the dense zero-area class makes {area(B)<1/n} open dense. Thus on this residual C³ class EVERY fixed area-AC probability law has zero measure and iid full-prefix coefficient, without full support or positive density bounds. The zero-area LOCAL bad set genericity here genuinely uses C³; the C² residual GLOBAL contact theorem 313 for bounded positive density is a distinct statement.

## 2. Good compact cores and honest strong rectangular differentiation

Let mu(K)=1 where K is the closed support of mu on M. A true ball/affine normalized power q that is a globally small-mass limit will satisfy q>=0 on K, not necessarily on the rest of M.

Fix an arbitrary small epsilon>0. Select a compact subset G0 of M minus B(M) whose mu-mass is at least 1-mu(B)-epsilon/4, using inner regularity; if this target is nonpositive the final bound is trivial after choosing C sufficiently large. On the open nonumbilic locus of a C³ surface we use C¹ curvature-line charts. The principal vector fields in domain coordinates are C¹, and their flow-box first integrals are C¹. The joint principal chart need not have a full C² Taylor expansion, although its principal integral curves have Lipschitz tangent in arclength. We therefore build the local cusp argument in a way that does not assume an unproved C² principal-coordinate chart.

We need fixed parameter coordinates with principal directions at each point and enough CONTROLLED change of the transverse coordinate along its own direction to order greater than t^(3/2). A C¹ principal field is locally Lipschitz, so its integral curves have uniformly Lipschitz tangent and deviate from their tangent lines by O(t²). A flow-box chart built from a C¹ field on a C¹ transverse section is C¹, with its derivative along its flow coordinate Lipschitz along each flow line. To get both principal coordinate directions, use two C¹ transverse foliations, their C¹ first integrals, and take the chart inverse. Each coordinate curve lies on its corresponding C¹ principal field integral curve. The coordinate speeds need not themselves be Lipschitz in the OTHER coordinate, but they are continuous and bounded above and below on a compact local chart. This suffices for the cusp rectangle argument in section 3: the transverse drift along the kernel coordinate curve is O(t²), and a displacement of the other coordinate of size O(t^(3/2)) has its expected tangent transverse size O(t^(3/2)) with a uniformly o(1) change of its direction. We never need a full second-order Taylor expansion of this coordinate change. For constructing convex parameter pieces later we will work in ordinary fixed C³ graph coordinates, then cover by rectangles in PRINCIPAL coordinates using only C¹ distortion near a positive-definite limit contact; details in section 5.

Choose finitely many such fixed principal coordinate charts with compact rectangular parameter domains and smaller interior subpatches covering G0. All chart maps are C¹ regular embeddings with positive bounded Jacobian on their compact domains; their coordinate changes to ordinary graphs are C¹. Their pullback laws have integrable densities f_j (possibly unbounded), because mu is area-AC.

Use the strong rectangular differentiation theorem for truncated densities, as proved and used in T8675 section 3 (iterated one-dimensional maximal operators for L²). In each of these finitely many charts choose lower/upper truncations 0<ell_j<u_j<infinity so that the mass excluded by its density bounds is arbitrarily small. Define g_j=f_j 1_{ell_j<=f_j<=u_j}. At almost every point p with ell_j<=f_j(p)<=u_j, strong axis-rectangle differentiation gives

    sup_{Q contains p, diam(Q)<=delta}
      [ integral_Q |g_j(z)-f_j(p)| dz / (f_j(p)|Q|) ] -> 0
          as delta->0,                                               (4)

where rectangles are in the fixed chart, and only positive-area Q are needed. One may extend g_j by zero outside its domain. The chart's coordinate boundary has zero mu mass. The convergence in (4) is a strong rectangular-basis differentiation statement, not a conclusion from ordinary isotropic Lebesgue density.

Using finitely many charts and the mass truncations, take a compact subset G of G0 of mass at least 1-mu(B)-epsilon such that every p in G satisfies density bounds and (4) in each relevant chart containing p, with UNIFORM convergence as delta tends to zero on these good points. For example use Egorov on the measurable sup errors in (4) at scales delta=1/n and take a compact subset of the resulting measurable set by inner regularity. The sup is measurable by rational endpoint approximation of containing rectangles and continuity of integrals under endpoint changes; an infinitesimal enlargement allows rational bounds. Remove finitely many chart boundary sets of mass zero, and if necessary restrict to the smaller interior subpatches that already cover G0 for limit-contact purposes. Because the number of charts is finite all these removals/uniformizations can have arbitrarily small total mass. Any p in G belongs to K: its positive rectangular density at p implies positive mu mass in every sufficiently small neighborhood.

Uniform convergence, rather than one fixed error tolerance, is useful below because the local geometric rectangle area ratio may be determined only after a limiting query has been chosen.

## 3. Exact local sign obstruction at a strong-density good point

Let q=a|z|²+b dot z+d be any compact normalized sphere/plane power with q>=0 on K, and suppose x=X(p) in G is a contact q(x)=0. We claim its restricted tangent Hessian is positive definite.

First its tangent gradient must be zero. Otherwise in an ordinary tangent chart its leading nonzero linear term gives strict negativity on a sufficiently small fixed angular cone centered at some direction. Since the chosen principal chart is a regular C¹ diffeomorphism to the tangent graph, its first-order invertible derivative gives the corresponding cone in fixed chart coordinates. It contains an axis-aligned small rectangle at positive proportional area inside a slightly larger axis rectangle through p, both of diameters tending to zero. By (4), the negative inner rectangle has positive mass: its integral of g_j is at least f_j(p) times its area minus the o(1) relative error on the outer rectangle. This contradicts q>=0 on the closed support. The same argument for a negative tangent Hessian direction, using second-order expansion in ordinary C³ graph coordinates and only differentiable chart changes, proves the Hessian is positive semidefinite. (The first-order term is already zero, so the first-order coordinate change suffices for that quadratic sign cone.)

Suppose this positive-semidefinite tangent Hessian were singular. Since x is outside B, the surface is nonumbilic and nonparabolic. If a=0, q is either a nonzero constant (cannot have q(x)=0) or a genuine affine form. Its nonzero spatial normal is normal to the surface by stationarity. Restricted Hessian singularity then implies a zero principal curvature, contradiction. If a>0, complete the square. The radius is real because q(x)=0. Radius zero gives tangent quadratic coefficient a I, positive definite. Hence the only remaining case is a genuine finite sphere with positive radius and center on the surface normal. In a principal tangent graph at x write physical coordinates as X(u,v)=x+u e_1+v e_2+g(u,v) nu, with u-direction the kernel. The restricted physical square power (after dropping the strictly positive scalar a) has expansion

    F(u,v) = lambda v² + beta u³
              + O(u² |v| + |u| v² + |v|³) + o((|u|+|v|)^3),         (5)

where lambda>0 and beta is nonzero. Indeed the quadratic mixed/pure u terms vanish at the simple principal focal contact, and by the exact calculation in 310 section 6 the cubic coefficient along u is a nonzero signed-radius multiple of the derivative of that simple principal curvature in its own direction. The latter is nonzero because x outside B. This use of 310's local Taylor identity does not assume a global nearest contact on ALL M.

We now produce a true NEGATIVE thin rectangle in the FIXED principal coordinates through p. Let those coordinates near p be (xi,eta) with u-direction corresponding to xi; set p=(0,0) in these local parameter offsets. The coordinate curve eta=0 is the actual integral curve of the C¹ unit principal field e_1 up to positive continuous reparametrization. Its Euclidean/tangent-chart speed is bounded above and below. Because that field is locally Lipschitz in a C³ surface chart, its arclength-parametrized curve has tangent variation O(arclength), hence end displacement differs from its initial tangent times arclength by O(arclength²), by integration. Therefore in the fixed physical tangent graph coordinates, uniformly for |xi|=O(t),

    u(xi,0) = a_1 xi + o(t),       v(xi,0)=O(t²),      a_1!=0.         (6)

The first statement is just chart differentiability, whereas the second is the integral-curve bound, not an assumed C² joint chart. The C¹ coordinate change gives, uniformly over |xi|=O(t) and |eta|=O(t^(3/2)),

    u(xi,eta)-u(xi,0) = o(1) eta,
    v(xi,eta)-v(xi,0) = (a_2+o(1)) eta,      a_2!=0,                 (7)

by integrating the continuous eta derivative, whose u-component vanishes at the origin because this transverse coordinate curve is principal. These are sufficient orders: on the scale eta=O(t^(3/2)), the transverse drift O(t²) is o(t^(3/2)). In particular no C² principal-coordinate chart has been presupposed from only C³ surface regularity.

Choose the sign of xi so beta(a_1 xi)^3 is negative, and consider the actual fixed-coordinate rectangle

    signed xi in [t,2t],     |eta| <= gamma t^(3/2),                  (8)

with gamma>0 a sufficiently small fixed constant depending on the actual contact. Equations (6)–(7) give |u| bounded above and below by positive multiples of t with the required sign, and |v| <= (C gamma+o(1))t^(3/2). In (5) the negative cubic is at most -c t³, the positive transverse quadratic is at most C' gamma² t³+o(t³), and all the mixed cubic terms and remainder are o(t³). For sufficiently small gamma and then t, the entire true rectangle (8) has strictly negative F, hence negative q.

The rectangle with signed xi in [-t,2t], |eta|<=gamma t^(3/2) contains p in its interior and the inner rectangle (8) occupies exactly one third of its parameter area. The uniform coordinates are the originally selected principal chart. By (4) at p, for all sufficiently small t the inner rectangle has strictly positive mu mass. This contradicts q>=0 on K. It is crucial that the test rectangle is eccentric: ordinary isotropic density alone would not exclude a negative cusp whose relative area inside an isotropic disk tends to zero.

Thus a singular restricted Hessian is impossible at any x in G. This proves the claim for C³ surfaces using only C¹ regular principal charts and the integral-curve estimate. If smoother curvature charts are available the simpler second-order coordinate Taylor argument would suffice, but is not assumed.

## 4. Compact limiting powers and finite nondegenerate good contacts

Use the same measure or empirical small-global-mass purchases as 313: in measure a coarse net at threshold R^(-1/2), and in empirical the global component of 307/308 with p=ell ln R/k as needed on a hypothetical positive-gap sequence. Add a generic strong net on the submeasure or substock OUTSIDE the compact good core G at absolute threshold one fourth of the original threshold. Its leading coefficient cost is at most C[mu(B)+epsilon] (and eventual iid counts follow from the strong law on fixed G). In empirical also use the exceptional-good-label purchase of T8675 applied to this core in the finite fixed charts; details below.

Any hypothetical remaining heavy queries thus have global population mass tending to zero in the measure case, or empirical fraction tending to zero in the iid case, and have a fixed positive fraction of the heavy threshold on G (outside the purchases). Normalize actual powers compactly as in 312/313 and take a convergent subsequence q_*. In measure q_*>=0 on the CLOSED SUPPORT K: if some support point has strict negative value, a fixed open neighborhood of that point has positive mu mass and lies inside every sufficiently late query. For the iid proof the same conclusion uses the strong law on a fixed countable base of positive-mass neighborhoods of K; no full-density support assumption is made. A nonzero limiting constant is impossible because there are actual good hits (or positive good mass) and their compact limit points must have q_*=0.

The actual good hits of the varying queries lie in compact G; after subsequence any limit x in G is a contact of q_*. By section 3 every such contact has positive definite restricted Hessian. It is an isolated strict zero in a local neighborhood of the ACTUAL manifold, not only in K, by the stationary positive Hessian Taylor bound. The fixed contact set in G is compact, hence finite. All actual good hits eventually lie in chosen small neighborhoods of these finitely many contacts, whose physical neighborhoods can be disjoint and each lies inside one of the chosen principal charts.

## 5. Positive-definite contact geometry in C¹ principal coordinates

In an ordinary fixed C³ graph chart around each limiting contact, the normalized actual power has uniformly positive definite Hessian on a small fixed parameter box, and a unique stationary minimum close to the limiting contact. If negative depth D>0, the true local nonpositive sublevel is a convex region, bounded between concentric Euclidean parameter disks of radii c sqrt(D) and C sqrt(D) about its stationary minimum. It fits inside the local domain and shrinks there because the limiting sublevel has only its isolated zero. If the minimum is zero the local admitted trace has at most one actual label; if positive it has none. These are the same positive-definite geometric facts as in 313.

The fixed chosen PRINCIPAL chart in which good rectangular density and occupancy are available need not preserve convexity of this true sublevel, since its coordinate change is only C¹. We therefore give an actual finite INNER/OUTER area transfer without silently treating the mapped set as convex.

Let Psi be the C¹ coordinate change from the ordinary graph parameters to the principal coordinates near the contact. It and its inverse are uniformly Lipschitz on a sufficiently small fixed local neighborhood, with positive lower Lipschitz constants. A convex graph sublevel T_0 of diameter O(sqrt(D)) containing a graph disk of radius c sqrt(D) maps to the actual true piece T=Psi(T_0) of comparable diameter, containing an actual parameter disk of radius c' sqrt(D) (the inverse Lipschitz bound and fixed domain margin give this). Its bounding axis rectangle Q_T in principal coordinates thus has area comparable to D, and |T| comparable to D. In particular its true inner disk contains an actual axis rectangle of comparable area.

For arbitrary fixed desired accuracy zeta>0 there is also a uniformly finite outer-error axis rectangle cover of the portion omitted by true inner rectangles of T. Here is a general geometric proof, avoiding any smoothness beyond C¹ bi-Lipschitz. The convex graph closure has Euclidean boundary length O(sqrt(D)), uniformly, since it is contained in a disk or axis square of that radius; for example split its boundary into the four coordinate-monotone arcs, each of total variation in both coordinates O(sqrt(D)), hence length O(sqrt(D)). The Lipschitz coordinate map gives the actual principal-coordinate boundary rectifiable length O(sqrt(D)); a homeomorphism maps the boundary to the boundary inside the domain. Use a principal-coordinate grid of side h0=c_zeta sqrt(D), with c_zeta a sufficiently small fixed constant. Buy as true inner rectangles the open grid cells whose closures lie entirely inside the open true negative trace T. Any omitted actual label of the nonpositive trace must lie either in a grid cell whose closure meets the boundary of T (including cells entirely outside but touching T on their closure) or on a grid line within the bounding region. All such grid lines can be included as zero-area rows in the cover; their number is O(D^(1/2)/h0)=O(1/c_zeta). The rectifiable closed boundary can be covered by O(1+length/h0)=O(1/c_zeta) balls of radius O(h0), by its continuous arclength parametrization; each such ball meets only O(1) grid cells. Hence the boundary-intersecting grid cells have total area O(c_zeta D). The total number of all inner cells and outer rows/cells is finite, O(1/c_zeta²), independent of varying D. Since |T|>=cD, choose c_zeta so outer error area is <=zeta |T|. This covers actual omitted labels including true closed boundaries, rather than only an almost-everywhere area estimate. It does not assert that any C¹ nonlinear image is convex; it uses its controlled actual boundary length only. Isolated zero-depth contacts are again covered by a degenerate point rectangle.

Thus each nondegenerate limiting contact yields finitely many true pieces (one per local box here) with actual inner axis rectangles and outer error cover of arbitrarily small relative area in ONE of the fixed principal charts. The limiting contact number is finite, and charts/neighborhoods may be chosen physically disjoint or have bounded overlap.

## 6. Mass and actual label comparison on these good pieces

Because the compact good core G has uniform strong differentiation convergence (4), and each actual piece's bounding rectangle Q_T shrinks to its limiting contact, for any piece containing some good point p' in G we eventually have

    mu(T) >= integral_T g_j
       >= f_j(p') |T| - o(1) f_j(p') |Q_T|
       >= (ell_j/2)|T|.                                              (9)

The fixed lower area ratio |T|/|Q_T|>c is supplied by section 5, and the uniform o(1) can be made small relative to this contact-specific constant even though it was unknown before the limiting query was selected. We apply (4) to the actual bounding rectangle containing p'. The chart density bound on G also implies mu(G intersect T)<=u_j |T|. The total number of contact pieces is finite and their overlap bounded; therefore the sum of |T| over pieces relevant to good hits is <=C mu(actual Q).

For the measure argument, suppose a remaining heavy ball has >=3/(4R) good core mass. Some one component has at least c/R good mass. Its true inner parameter disk contains an axis rectangle of comparable area to its bounding Q_T. Applying (4) as in (9) to this actual inner rectangle gives mu(inner)>=c' f_j(p') |Q_T|, hence comparable below to that good mass (use mu(G intersect T)<=u_j|T| and ell_j>0). Thus the inner rectangle has >=c''/R mass. Buy in advance the usual fixed chart axis-rectangle measure net at threshold 1/(R sqrt(ln(2+R))), of o(R ln R) size, plus the coarse global mass net and bad-core net from section 4. That rectangle net must hit the original true ball, contradiction to a persistent positive gap above C[mu(B)+epsilon] in the coefficient. Let epsilon decrease to zero. This proves (2).

For iid prefixes use the exceptional-label lemma T8675 section 1 in each of the fixed charts, on good labels G where f_j<=u_j. The proof applies to a restricted subprobability density even if the law outside the chart is unbounded: only the event of another label in G intersect chart envelope is counted. For any fixed b>2, eventually the union exceptional set E_N has size O(N/(ln N)^b) and for every chart rectangle containing at least one nonexceptional good label the ACTUAL count of all good labels in it is <=C u_j N |A|+C_b ln ln(4+N). Buy a generic actual net on E_N at threshold ceil(k/4), of o(R) cost. The bad-core purchase outside G and this exception purchase remove at most k/2+O(1) hits from any missed heavy query, so at least n_Q/2-O(1) are good and nonexceptional.

For k>=kappa ln N use the original true-range VC inequality mu(Q)<=A_kappa n_Q/N from T8675 section 3, which holds for arbitrary fixed law and does not involve the adaptive proxy family. Choose the relative error area zeta of section 5 so small (after the finite limiting contact/chart geometry has been selected) that C A_kappa zeta n_Q<=n_Q/8. The error cover rectangles containing any omitted nonexceptional good label are each controlled by the local occupancy bound. Equation (9), bounded overlap, and area <=zeta sum |T| give the total omitted count at most

    C N zeta mu(Q) + C' J_zeta ln ln(4+N) <= n_Q/4

for large N, with J_zeta a fixed finite count along this query subsequence. Isolated degenerate rows/points cost only the additive local term; labels at adaptive grid edges were covered explicitly. Thus some true inner rectangle contains >=c k actual labels. The fixed chart actual rectangle nets at threshold ceil(k/sqrt(ln(2+R))) cost o(R ln R), and hit it eventually, contradiction. As in 313 take kappa from a countable sequence decreasing to zero and use the trivial tau_k<=N bound below kappa ln N. This proves (3) by the same subsequence contradiction and letting epsilon decrease to zero. The compactification of actual balls and the small-query-mass guard are exactly those of section 4; true powers are only globally nonnegative on K.

## 7. Generic consequence and scope

The finite smooth-jet perturbation/Fubini proof in 312 for the LOCAL union of umbilic, parabolic and simple ridge-zero conditions is independent of any law or global empty-contact qualification. Its image-area-zero conclusion for B persists as a Baire-residual statement in C³ topology by the closed-graph argument stated at the beginning. Therefore (2),(3) imply that on a residual C³ embedded surface class, EVERY fixed area-absolutely-continuous law has vanishing full-log coefficient, including laws concentrated on arbitrary irregular measurable positive-area subsets and laws with unbounded density. The almost-sure sample-prefix assertion is for each chosen law.

The strengthening over 313 is meaningful: a density with holes can allow supporting spheres that cross the rest of M, so the small-global-contact set Z of the full surface does not by itself control it. The cubic negative cusp occupies a vanishing fraction of an isotropic neighborhood, so ordinary density one is insufficient to recover the ridge obstruction. Strong RECTANGULAR differentiation in genuine principal coordinates provides the necessary eccentric-density test, and the later C¹ chart error-rectangle cover prevents silently treating nonlinear chart images of convex sets as convex. No free C1/C2/C3 original closure is claimed, and the generic C² theorem of 313 remains separate.

## 8. Independent controls

The exact rational controls check true sphere power on eccentric axis rectangles with the t-to-t^(3/2) cusp scaling, including explicit perturbations of coordinate curves of order t² smaller than the transverse scale, and exact fixed relative area through the contact. They also test label-level outer-error square covers on nonlinear bi-Lipschitz images of actual disk sublevels and their actual contained inner cells. The native coordinates are finite graph/coordinate-change controls of the sign and coverage mechanism, not a claim that arbitrary example coordinate maps are principal charts. The actual principal-chart differentiability and integral-curve estimates used above are proved analytically.
