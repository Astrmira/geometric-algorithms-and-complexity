## 7. Shared-shape estimate and conditional factorial control at new patch scales

For Q,Q' in the true incident strip S_e^h of designated anchor, at t difference Delta_t>0, their common potential shifted edge necessarily satisfies

    |A^h_(e,t)(p_i)| <= C h/Delta_t,

by same subtraction of F=d_h+O(h), Q-Q'=Delta_t V_e+O(h), shift q_i to actual shifted root by O(h) (F_q inverse uniform), etc as prior proofs. The extra O(h) absorbed since Delta_t bounded above by fixed constant (indeed O(ell²)). Also A^h-A^0=O(h) uniformly from §6, and (5) gives true unshifted root residue equal to z_e^k f_e(w(p_i,t)) times a uniformly nonzero multiplier. Therefore for such common edge

    |f_e(w(p_i,t))| <= C h/(delta_n^k Delta_t),

with delta factor absent when k=0. The j-th height derivative of f_e is bounded away by (2), so its sublevel length at threshold tau is <=C tau^(1/j) (and at most O(j) interval components by Rolle), uniformly on W_ell. The p-root height map is monotone with |dw/dp| comparable ell from §4, so its preimage p-length <=C ell^-1 tau^(1/j), same bounded interval count. Counting grid centers and O(1) q-degree gives

    |E_Q^h ∩ E_Q'^h|
          <= C [1+ h^-1 ell^-1 (h/(delta_n^k Delta_t))^(1/j)].

For far threshold Delta_t>=M^-1/2, h=ell/M<=C/M, delta_n>=M^-2epsilon, so threshold <=C M^(-1/2+2epsilon k)<=C M^-1/4. Divide common-edge bound by M=ell/h to obtain

    |E_Q^h∩E_Q'^h|/M <= C [M^-1 + ell^-2 M^(-1/(4j))],

polynomially small even with ell^-2≤C L². This is true far-shape overlap fraction uniformly, not old absolute sqrt(M) count. Near pair fraction in product of S_e^h∩Omega' with itself is at most C M^-1/2/ell²: for any first shape, near t band of length O(M^-1/2) and transverse width O(h), divide by area lower (9) c h ell². This tends to zero by a power despite shrinking t interval because ell^-2 polylog and M0 exponential in log n. All these quantitative bounds are uniform over designated n-dependent anchors and patches.

Use weighted log-rank theorem's refined factorial upper with local graph-size parameter M and local load Lambda, namely for bounded deterministic graph degrees, O(M) potential edges, activity p_v comparable sqrt(Lambda/M), normalizer comparable Lambda, rank R=O(log M),

    normalized single factorial = 1+O(M^-beta),
    normalized joint <=(1+O(M^-beta)) exp(C R² |common|/(M Lambda)).

These hypotheses all verified in §§3,6. Lambda and reciprocal polylog (for scale/chord ranges, h at least h0 L^-1/20/2 and ell>=1/(2L)); Lambda<=C log M. For positive small fixed c_* choose

    R=floor(c_* sqrt(Lambda log M))

at every level where this integer >=2; other levels will be paid separately by real pair count in §10. This R<=c' log M can be made as small in its constant as required by weighted cover and all factorial near-joint parameters. Far joint upper becomes 1+O(M^-beta') with fixed beta'>0: exponent <=C c_*² log M times the just-proved polynomial small overlap fraction, ell^-2 polylog absorbed. Unrestricted near joint <=M^(1/16) for c_* small; near shape area fraction O(M^-1/2/ell²) times that is negligible by power. Single lower/upper uniform even at bounded R (and R-1>=1). The refined factorial estimates' constants may depend on degree bound and fixed polylog exponent, both uniform in these varying patches/levels.

The exact fixed-n multinomial correction for j' distinct exact-three marked/free cells remains identical: ratio (n)_(3j')/n^(3j') (1-v)^(n-3j') exp(nv), total full-cell mass v=O(j' h)<=C j'/M since h=ell/M and ell bounded. For j'=O(log M) as all factorial expansions and anchor condition, its log is O(j'^2/n+j'^2 h+n j'^2 h²)=O(M^-1/2). Here M=M0 polylog and n~M^(5/6) polylog, so uniform. Conditional on two designated anchor cells active include their ratio and divide to preserve remaining reference product. Thus all single/joint/far/near estimates just stated transfer to actual fixed sample size, with no false independence of overlapping cell demands. Endpoint-deleted anchor graphs lose reference mass O(Lambda/M) since bounded degree and p_v products O(Lambda/M); ratios in R-th moments change only 1+O(R/M).

For a shape Q in Omega' define D_Q as number of actual active incidence edges (not geometric determinant). Set total integrated weight

    W_tot=∫_(Omega') (D_Q)_R/lambda_Q^R dQ.

By uniform single factorial and actual fixed-n ratio, E W_tot<=C|Omega|<=C ell³. This precise area factor is retained. Conditional on any designated anchor e active, remove edges meeting its individual cells, and define Z_e as previous packet, average of (D_(Q,e))_(R-1)/lambda_Q^(R-1) over S_e^h∩Omega' with division by actual area. Its conditional mean near1 by single bound. Its conditional second moment at far t pairs at most1+O(M^-beta'), near contribution O(M^-1/2/ell²) times M^(1/16) tiny; thus conditional variance O(M^-alpha) for some fixed alpha>0 depending on finite orders and degree, not on ell,h,n. Chebyshev conditional bad Z_e<1/2 probability O(M^-alpha). There are O(M²) possible anchor cell pairs (each root arc length Oell, mesh bh), each two-cell active probability O(Lambda/M). Hence expected factorial-bad designated demands <=C M^(1-alpha) Lambda, power-smaller than main global target even after summing all O(polylog) patches/levels. Pay each by actual one-pair strict ellipse. This reproduces the high-factorial conditional integration rigorously with the needed shrinking shape areas.

## 8. Uniform projective small-ball demand deletion and pair-codegree intersections

We need true weighted codegrees between distinct anchor demands small uniformly. In shape coordinates §3, line parameters alpha,beta for F=0 are ratios of affine coefficients, and furnish a projective chart of L as F_u bounded away. They are uniformly bi-Lipschitz as coordinates on (theta,s) near the base (theta_ref,s0) with bounded s0: in reference moving frame

    F = 2 l12 u + (l11-s0 l12-l22) t + l22,
    alpha=-(l11-s0 l12-l22)/(2 l12),  beta=-l22/(2 l12).

At base L=[[s0,1],[1,0]], these both zero; derivatives in s give alpha_s=-1/2,beta_s=0; derivatives in theta (rotation commutator [[-2,s0],[s0,2]]) give beta_theta=-1 and alpha_theta=(4+s0²)/2. Jacobian determinant nonzero with uniform inverse bounds since s0 bounded. Thus shrinking ell uniform so (theta,s) variations O(ell), derivative continuity/integration in these local charts gives uniform bi-Lipschitz comparison in (theta,s). The line parameter map remains Lipschitz in full pair coordinates p,q (L Lipschitz through diagonal); do NOT assume that inverse is Lipschitz on pairs.

For fixed designated anchor e whose angle outside delta_n in its reflection chart, if another pair line parameters distance <=rho from e, then |theta'-theta_e|, |s'-s_e|<=C rho. Set

    sigma=1-1/[2(j+1)],    rho=M^-sigma,
    eps0=1-sigma>0.

Since M=M0 polylog and epsilon small (<1/(8k) for k>=1, choose also <1/8), rho<<delta_n and h<<rho (h=ell/M). Thus in reflection chart theta' also at least delta_n/2 from axis. For fixed theta' in angular interval length O(rho), factorization (1) turns s-sublevel into H(theta',w') sublevel length in height w' at most C (rho delta_n^-k)^(1/j) by (2) and divided differences, with k=0 convention for nonreflection. The pair coordinate area element in (theta,w) has bound C/ell when r'~ell from §1. Therefore small line-parameter ball preimage in these same macro patch domains has area

    <= C ell^-1 rho^(1+1/j) delta_n^(-k/j).                    (10)

This explicitly includes the near-diagonal height Jacobian, not a fixed separation bound. Surround every candidate second pair center by disjoint small squares of side c h in actual p,q coordinates; all remain in slightly enlarged root/anchor domains r~ell, same angular chart and above derivative estimates since h≪ell. Line params change O(h) uniform, so their union lies in a ball of fixed larger multiple rho, still rho≪delta_n mask margin for designated first anchor. Divide (10) area by c h², to get at most

    C h^-2 ell^-1 rho^(1+1/j) delta_n^(-k/j)
       = C M² ell^-3 rho^(1+1/j) delta_n^(-k/j)

candidate second anchors per fixed one. For shared-cell count, monotone chord angle at fixed endpoint has derivative magnitude bounded away from zero uniformly by tangent-normal >=c L_chord and angle formula (or tangent limit); hence number of possible other endpoint centers O(1+rho/h)=O(1+M rho/ell). This keeps the different three-versus-four actual-cell dependence explicit.

Mark both actual active designated demands whenever their distinct line parameters within rho, and pay them individually. For four distinct endpoint cell indices, O(M²) candidate first anchors times above second count and joint activity probability O((Lambda/M)²) by exact four-cell count gives expected removed count <=

    C M² ell^-3 rho^(1+1/j) delta_n^(-k/j) Lambda²
       <= C M^(1-1/(4j)) ell^-3 Lambda².

Here sigma(1+1/j)=1+1/(2j), delta_n>=M^-2epsilon, 2epsilon k<=1/4. For shared one endpoint, count O(M² (1+M rho/ell)) and actual three-cell active probability O((Lambda/M)^(3/2)), gives <=C [M^(1/2)+M^(3/2-sigma)ell^-1] Lambda^(3/2), exponent <=3/4 apart from polylogs. No independence across collisions/removed demand sets assumed. Both costs lower-power even including ell^-C factors since ell>=1/(2L). This deletes actual coincident projective lines even at folds or near-reflection/diagonal singularities, rather than relying on pair-to-line injectivity.

For surviving distinct designated anchors, unshifted line slope/intercept separation >rho; shifted anchor lines differ by O(h) in intercept only, so still >rho/2. If their full signed sufficient incidence strips inside Omega overlap, some t bounded by fixed constant (actually Oell²) satisfies |delta alpha t+delta beta|<=C h, forcing slope difference >=c rho. Thus common t range length <=C h/rho, common u section O(h), yielding actual common shape area

    <= C h²/rho = C h ell M^(-eps0).

Keep the factor ell=h M. This is uniform over shape rectangles even though t width shrinks, since we used an upper bound (overlap cannot increase if t range truncated). If no overlap trivial. This is the pair-codegree support bound used next.

## 9. Weighted cover with shrinking areas gives summable ell² cost per patch

For one level/witness/shift/macro patch with R>=2, retain designated factorial-good, line-coincidence-clean demands outside angular mask using §§7–8. We have reference total weight W_tot and E W_tot<=C ell³, good Z_e>=1/2. Construct the finite true r-subset hypergraph of previous theorem (here rank R): weight each R-subset of actual active E_Q edges by R! lambda_Q^-R dQ integrated over Q in Omega' realizing them. Every positive-weight subset has one actual physical SPD shape realizing all those pairs by signed full-outside sufficiency §2 and exact marked guards. Total weight W_tot. For any surviving good designated real anchor its degree at least c h ell² R/Lambda by integration over S_e^h∩Omega' area lower (9), Z_e>=1/2, lambda_Q<=C Lambda. This follows exactly from D_Q-1>=D_(Q,e) and the falling factorial derivative factor R. Scale the weighted hypergraph by

    2 Lambda/(c h ell² R)

to give every designated degree>=2. Its total W' expectation is consequently bounded by

    E W' <= C ell³ Lambda/(h ell² R)
           = C ell Lambda/(h R)
           = C ell² lambda/(h R).                             (11)

This retains the ell² per patch factor. It comes from smaller shape area and larger incident-strip normalization, not multiplying a fixed macro theorem by growing patch count.

For codegree need uniform max D_Q. Cover Omega by O(h^-2)=O(M² ell^-2) deterministic h-net points (overbound, ell^-2 merely polylog). Each Q graph contained in nearest net graph with enlarged constant shifted band |F-d_h|<=C h by bounded coefficients, still degrees O(1), edges O(M) because same q/p root arcs length Oell. Greedy matching decomposition fixed bounded number; under reference expected active edges per matching <=C Lambda<=C log M, independent products, exact ratio for O(log M) cells transfers to fixed-n. Factorial union bound at C_J log M for any sufficiently large fixed C_J gives tail M^-J-4, union over net and matchings including polylog factor yields all shapes D_Q<=C_J log M except O(M^-J) for arbitrarily chosen fixed J. On this event the high-rank integrands and pair-degree densities bounded by M^(C c_*), just as earlier: with x=Lambda/log M, R<=c_*sqrt(Lambda log M), ratio bound log <= c_* log M sqrt(x) log(C/x) uniformly bounded by fixed multiple of c_* log M for x in (0,C'], plus R² prefactors negligible. This proof uses the local load Lambda and reference normalizer comparable Lambda, not original whole-oval lambda. Good.

For two clean designated real demands the scaled weighted codegree then at most

    C Lambda/(h ell² R) * M^(C c_*) * h ell M^(-eps0)
       = C Lambda/(ell R) M^(-eps0+C c_*)
       <= M^(-eps0/2)

for sufficiently small fixed c_* and large M, since Lambda/(ell R)=lambda/R polylog. This works with ell down to inverse log. Also total capacity on maximum event satisfies

    R W' <= C |Omega| M^(C c_*) Lambda/(h ell²)
          <= C M Lambda M^(C c_*) <= M²-1,

using |Omega|<=C ell³, M=ell/h. If realized designated family V<M^.9 pay individually (lower-power). Otherwise apply exact dummy normalization (previous weighted cover theorem): N_dummy=ceil(R W'-V)>=V>=M^.9, all near-unit degree errors <=1/N_dummy, real pair max <=M^-eps0/2, dummy pairs/mixed <=C R/N_dummy, total N<=R W'+1<=M². Thus hypotheses of logarithmic-rank weighted cover lemma with a=min(eps0/4,1/10)>0 and R<=c_a log M hold choosing c_* small enough. It yields actual parent shape/singleton cover cost O(W'+1/R). Dummy demands ignored; original physical real subset served by parent Q and all rank-halving subedge descendants inherit that shape. Maximum bad event fall back to one actual shape per designated demand O(M²), negligible in expectation O(M^(2-J)). All previously removed genuine demands paid singly. Combining gives uniformly at each such local chord-scale patch, guard level, witness type and shifts,

    E K_patch,h <= C ell² lambda/(h R)
                        + O(M^(1-eta) polylog M),             (12)

with fixed eta>0 from finite orders j,k and graph/factorial margins, uniform over ell>=1/(2L), h in indicated regime. Errors include line collisions and factorial-bad counts etc; all lower-power despite ell^-C polylog. R bounded below comparable sqrt(Lambda log M) whenever R>=2 (floor loses constant), log M comparable L. Thus main term in (12) bounded by

    C ell^(3/2) sqrt(lambda)/(h sqrt L)
       = C ell^(3/2) n³ h^(3/2)/sqrt L.                        (13)

At this point the full shrinking short-chord geometry and weighted cover are established. Section 10 assembles global scale bands and small-load fallback, ensuring no true pair classes omitted.
