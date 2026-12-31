## 5. Finite-order projective small-ball count at a rank-singular pair

Write local line coordinates (theta,y) near the base chord: e(theta) is its oriented direction, n(theta)=J e, y its perpendicular offset n.p=n.q. For separated transverse endpoints these are local analytic coordinates equivalent to the two arclength coordinates p,q. Indeed the inverse sends a nearby line to its two unique nearby transverse intersections with the analytic oval, individually analytic by IFT; choose their order by the base arcs. Hence the coordinate Jacobian and inverse are uniformly bounded on a sufficiently small compact neighborhood of the given separated pair. The chord slope sum s(theta,y)=x'_-(y)+x'_+(y) is analytic locally (from these intersections/tangent ratios). Since the base chord direction theta0 is not a reflection direction, this function in y at theta0 is not constant on any open interval by §1. Thus at base height y0 there is some finite k>=1 with partial_y^k s(theta0,y0)!=0; otherwise analyticity in y from zero Taylor derivatives implies local constancy and then global reflection. Shrink a small (theta,y)-coordinate rectangle containing all our narrowed anchor arcs and their small closures so this k-th derivative stays of fixed sign and magnitude >=c>0 throughout.

The coefficient map from (theta,s) to the projective vector L has locally invertible two-dimensional derivative, regardless of any pair rank. In moving chord frame

    L=[[s,1],[1,0]],    L_s=[[1,0],[0,0]],
    L_theta=[[-2,s],[s,2]]

(the last at fixed s, by rotation commutator). These three symmetric matrices are linearly independent: bottom-right nonzero only in the last, offdiagonal in the first after removing last, first diagonal in L_s. Hence projective derivatives in (theta,s) independent. The unshifted shape line u=alpha_e t+beta_e is itself an affine projective chart for L where F_u nonzero (ratios of its other affine coefficients to F_u), with fixed trace-one basis. The two-coordinate map (theta,s)->(alpha,beta) therefore has local smooth inverse with derivative bounded; by shrinking its image/domain neighborhood further use quantitative local bi-Lipschitz comparison, as in earlier projective chart proof. Important: this is NOT a claim that (p,q)->(alpha,beta) is locally one-to-one or bi-Lipschitz; s(theta,y) may have a high-order critical y.

Fix any anchor cell-coordinate pair e and its unshifted line parameters (alpha_e,beta_e). For another pair coordinate whose line parameters within distance rho of it, the local inverse chart implies

    |theta-theta_e|<=C rho,     |s(theta,y)-s(theta_e,y_e)|<=C rho.

For each theta in this interval, the y-sublevel of the second condition has length <=C rho^(1/k) by the same divided-difference bound, using the uniform k-th y derivative lower of s. Fubini and local Jacobian comparison give

    area of pair-coordinate preimage of this line ball
                          <= C rho^(1+1/k).                    (9)

This holds uniformly over anchors, including a singular point with k>1. It does not need finite injective multiplicity or separation of disconnected preimage branches.

For anchor grid centers with mesh b h, M=1/h, and rho>>h, (9) gives at most C M² rho^(1+1/k) other candidate cell pairs in the line-parameter ball. To justify passage from area to a finite grid count, around each full anchor pair center take a disjoint small arclength-coordinate square of side fixed multiple of h; all lie within the slightly larger derivative/chart neighborhoods (target anchors compactly smaller). Their line parameters stay within O(h) of their centers by bounded first derivatives of (p,q)->(alpha,beta). Thus their union lies in the enlarged O(rho) line ball preimage and each square has area c h². Apply (9). This argument is valid even if the sublevel preimage is not a simple rectangle or has several folds. No sampling assumption is used for this deterministic count.

For candidate pairs sharing one cell index with the fixed anchor, a stronger direct count is useful. At fixed p the derivative of chord angle in q arclength is T_q.n/|q-p|, nonzero by strict convexity, uniformly away from zero and fixed sign on separated small arcs. Thus theta coordinate is monotone with derivative lower bound, so |theta-theta_e|<=C rho permits only O(M rho+1) q centers for the shared-p case. Similarly fixed q and derivative in p for shared-q case. This separately controls the three-actual-cell probability structure instead of mistakenly treating all pair identities independently.

## 6. Discard close actual demand lines with negligible expected cost; pair-codegree small

Use mesoscopic scale M=1/h and load lambda=n^6 h^5 of the previous exact all-scale local theorem, with lambda between c log^-1/4 M and C log M. Active marked/free cell probability comparable to sqrt(lambda/M). The exact fixed-n joint probability of j fixed distinct active cells is comparable to product at j=3,4 by the earlier exact-three multinomial comparison, uniformly. Set

    sigma = 1-1/[2(k+1)]   in (1/2,1),
    rho = M^(-sigma) >> h.

Mark BOTH actual active anchor demands whenever their distinct cell-pair identities have unshifted projective line parameters at distance <=rho. We will cover all touched/removed demands individually. This deletion uses actual active demand line parameters (deterministic from cells) and targets pair coincidences, not merely close individual cells; it is designed for folds of the projective map.

For potential pairs of distinct anchor demands with FOUR distinct cell endpoints, the count is at most C M² times the (9) grid count C M² rho^(1+1/k), since there are O(M²) possible first anchors. Their joint four-cell activity probability is O((lambda/M)²). Thus expected number of such close-demand coincidences is

    <= C M² rho^(1+1/k) lambda²
     = C M^(1-1/(2k)) lambda²,                                 (10)

because sigma(1+1/k)=1+1/(2k). For those sharing exactly one cell, potential count <=C M² (M rho+1) (two shared-side choices) by previous monotone theta count. Three-cell activity probability O((lambda/M)^(3/2)) gives expectation

    <= C M^(3/2) rho lambda^(3/2)
      = C M^(3/2-sigma) lambda^(3/2),                           (11)

since M rho≫1. Here 3/2-sigma=1/2+1/[2(k+1)]<=3/4<1. No two distinct demands share both cells. Marking both members means total removed real demands bounded by twice the total coincident pairs; the preceding expectations thus give O(M^(1-eps) polylog M) for some eps>0 fixed, even if many demand lines coincide exactly or have same joint neighborhoods. All removed demands are individually serveable by true thin ellipse; their cost is lower-power negligible at the logarithmic accuracy sought.

For remaining distinct target anchors their unshifted slope/intercept parameters have distance >=rho. At a fixed one-sided witness type the shifted line adds O(h) to intercept (d_h/F_u), slope unchanged, so still separated >=rho/2 for large M. Their entire common incidence strips inside shape rectangle Omega have area <=C h²/rho. To see this directly, write the two central lines u=alpha t+beta and u=alpha' t+beta', the strip widths along u at most C h by F_u lower. If overlap nonempty, some bounded t obeys |delta alpha t+delta beta|<=C h; parameter distance >=rho/2 implies |delta alpha|>=c rho (else delta beta bounded by C|delta alpha|+C h also small). Thus common t range length <=C h/rho and each common u section length <=C h. If no overlap, bound trivial. Consequently

    common shape area <= C h M^(-eps0),
    eps0=1-sigma=1/[2(k+1)]>0.                                 (12)

This replaces the earlier O(h M^-1/4) guarantee from pair bi-Lipschitz and close-cell deletion. It is uniformly valid for shared endpoints, for fold-related anchors and for arbitrary active supports after the specified sparse demand deletion. The exponent eps0 may be small depending on the local analytic derivative order.

## 7. Weighted shape cover with refined factorial intersection estimates

At each scale h in [h0(log n)^(-1/20)/2,h0(log n)^(1/5)], M=1/h, lambda=n^6 h^5, retain all actual one-sided marked/free shift instances of the prior all-gap-scale physical theorem. We have established all their shape-root geometry and bounded deterministic graph degrees at this new non-reflection (potentially D=0) base: §2 first partials, §3 anchor strip normalizer lower via helper sweep, §4 polynomially small FAR shared-edge FRACTION, §6 sparse demand deletion and all-strip pair-intersection area. The original exact physical sufficiency for each active signed incidence and all true outsider/local guard conditions remain unchanged, since they used only separated actual convex geometry and interior shape margins, not first rank.

As in logarithmic-rank theorem choose lambda_Q=sum edge p_i p_j and cutoff Omega' where >= c lambda; upper <=C lambda (fixed degree graph O(M) edges, all p_i comparable sqrt(lambda/M)). Every anchor strip S_e has subset area >=c h in Omega' from helper sweep. Reference total weight W_tot=∫_(Omega') (D_Q)_r/lambda_Q^r dQ with r=floor(c_* sqrt(lambda log M)). By the refined single factorial estimate E W_tot<=C; exact fixed-n ratio for O(log M) cells, including conditioned anchor, holds unchanged for this marked/free law. Conditional anchor variable Z_e deleting incident edges again has mean near one, variance O(M^-alpha) for some fixed alpha>0 by §4 far shared fraction and near-strip unrestricted bound times O(M^-1/2) near measure. Thus factorial-bad anchor expected count O(M^(1-alpha) lambda), lower-power negligible, and every remaining factorial-good real demand has integrated weighted degree >=c h r/lambda for the true finite r-subset hypergraph. All of these estimates follow exactly from the preceding refined factorial theorem, using now its full formula exp(C r² |G∩H|/(M lambda)) rather than restricting |common|<=sqrt M.

The uniform maximum D_Q over Omega is still O(log M) with failure O(M^-J) arbitrarily fixed J, by the same h-net, enlarged strip, bounded-degree matching union bound and variable load lambda<=C log M proof. On that event both high r-integrand weights (D_Q)_r/lambda_Q^r and pair-degree densities r(r-1)(D_Q-2)_(r-2)/lambda_Q^r bounded by M^(C c_*) uniformly, using r=c_*sqrt(lambda log M) and bounded sqrt(x)log(C'/x), x=lambda/log M. This proof did not rely on D ne 0, only bounded graph degree and normalizer lower/upper. 

Scale all r-subset weights by 2lambda/(c h r) for designated factorial-good demands not removed by §6. Then total W' has expectation O(M lambda/r), every designated degree>=2, and N capacity rW'<=C M lambda M^(C c_*)<=M²-1. Pair-codegree bound via (12) is

    <= C lambda/(h r) * M^(C c_*) * C h M^(-eps0)
          <= M^(-eps0/2)

for sufficiently small fixed c_* depending on this patch eps0, and large M since lambda/r polylog. This replaces the previous fixed M^-1/5 bound; any fixed positive exponent suffices by the weighted logarithmic-rank cover with a small enough c_a. If realized designated family size <M^(9/10), pay it all singly. Otherwise apply exact dummy normalization with enough N_dummy>=V>=M^.9. Unit degree error <=1/N_dummy, real pair-codegree <=M^-eps0/2, dummy/mixed <=C r/N_dummy; hence choose fixed a=min(eps0/4,1/10)>0 and c_* small enough for rank r<=c_a log M to meet that lemma. This yields actual cover cost O(W'+1/r) by parent physical shapes on their real demands and singleton fallbacks. Exceptional maximum event handled by one shape per demand O(M²), negligible. Expected cost at this scale/type/shift is again

    O(M lambda/r) + O(M^(1-eps') polylog M),

with fixed eps'>0 depending on finite orders m,k and bounded graph degree. All sparse demand deletions (10),(11) and factorial-bad anchors included; no assumption of pairwise sampling independence when common endpoint beyond the exact three/four-cell count.

The previous all-gap-scale summation now applies without change at this new fixed macro patch: coarse true Rpair>=h0(log n)^1/5 via rank-one direction mesh O(n^6/5/log^1/5), fine Rpair<h0(log n)^-1/20 via four-real-guard individual expected count same order, extra nearby outsiders at each intermediate scale O(n^7 h^5) summed O(n log n) negligible. Remaining scale h type instances finite, rank r~sqrt(lambda log M), main total dyadic

    sum_h M lambda/r <= C n³/sqrt(log n) sum_h h^(3/2)
                       <= C n^(6/5)/(log n)^(1/5).

All lower-power errors negligible after O(loglog n) levels, even when analytic orders m,k large but finite fixed. Tiny individual gaps still handled by one-sided marked rule and every used shape tested all true outsiders. This proves desired upper at ANY fixed non-reflection separated pair, with no need for D at base nonzero.

For a matching lower within these narrowed arcs, the nonellipse analytic first determinant D cannot vanish identically on an open pair rectangle (analytic on connected off-diagonal torus, nonzero somewhere by rank lemma). Thus choose smaller subrectangle within the target arcs where D≠0; prior second-rank lemma guarantees a pair there with both other rank determinants nonzero too, and retain their separated small arcs. The previously proved coarser scale true lower using h=n^-6/5(log n)^1/5 applies within these smaller arcs, and all its pairs are part of present complete target family. This gives Omega(n^6/5/log^1/5) with probability tending to one and mean lower. Hence exact order as in main statement.

For the restricted union of all separated macropairs outside fixed reflection neighborhoods, compactness yields finite cover by the above local open target rectangles (choose each around its own actual pair). Sum their mean upper costs, a fixed finite constant. If no global reflection directions, this holds for all pairs with fixed positive separation. The lower is guaranteed in any such restricted region containing a generic open pair patch; for degenerate restrictions with no such patch we claim only the upper. We did not shrink separation or reflection exclusions with n; no uniformity of shape-strip or analytic derivative constants is established on that approaching bad set. This is the precise remaining issue for the full analytic global conjecture, rather than a generic first-determinant-zero locus.

## Dependencies

* c4_log_rank_epoch_sharp_all_scale_local_final: refined bounded-degree high-factorial formula actually used for shared-edge counts that are o(M) by a positive power, not necessarily sqrt M; logarithmic-rank weighted cover and load-adaptive rank.
* c4_all_scale_local_log_fifth_upper_final: true one-sided signed physical sufficiency, exact-three marked/free grids, fixed-size count ratios, all-gap-scale decomposition, shifted incidence shapes.
* c4_growing_rank_cover_sharp_local_final: finite dummy normalization and earlier projective strip intersection method, now replaced pair-to-line bi-Lipschitz by small-ball count.
* c4_positive_curvature_oval_power_final / c4_physical_interior_strips_and_conic_patch_final: actual exact coefficient geometry, strict comparator, nonellipse rank lemmas and true direction mesh.
* c4_global_coarser_scale_log_fifth_lower_final: true all-PSD matching-order coarser-scale lower.
* Newly derived §§1–6: affine reflection directions finite, exact local root nonidentity except genuine reflection, finite-order analytic sublevel commonality and projective line-ball preimage/demand-deletion controls. No global n-dependent shrinking exceptional-set claim is made.
