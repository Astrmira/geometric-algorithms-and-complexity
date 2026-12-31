# All-gap-scale local nonconic palette bound, sharp log power up to loglog^(1/5)

## Result

For every fixed C³ strictly positively curved nonelliptic oval and fixed iid arclength-comparable law, choose sufficiently small separated positive-length anchor arcs I00,J00 around a generic three-rank pair of the preceding geometric results. Let K_all(P_n) be the minimum number of genuine shared SPD ellipse shapes serving **EVERY** pair of stock points with one endpoint in each anchor arc, irrespective of their guard sizes, while excluding ALL other actual points of the full stock for every request. Then

    E K_all(P_n) <= C n^(6/5) (log log n/log n)^(1/5),              (1)
    K_all(P_n) >= c n^(6/5) / (log n)^(1/5)  with probability ->1. (2)

The lower is the recent coarser critical-scale lower inside this same generic patch. Thus these full-scale local macropair demands have the now correct log-power 1/5, with only a loglog^(1/5) gap in expected upper. This is considerably different from the finer single rare-guard local family, already sharp at M0 loglog n/log n, because it includes genuine coarser requests that dominate.

The proof of the upper combines the new growing-rank weighted cover theorem with varying normalizer load lambda=n^6 h^5 and physical ONE-SIDED strip incidences. The latter avoids discarding arbitrary asymmetry of local gaps: the large gap of any critical pair permits a shape strip of width comparable to its scale on ONE side of its exact contact line, even if the opposing gaps vanish to much smaller scales. We prove the uniform marked-cell reduction, shifted-line root sweep, probability/codegree controls and all-scale sum. This result is deliberately LOCAL in macro-pair positions; it does not give the same exponent for the full oval's rank-degenerate or near-coalescent region, nor claim the conjectured optimal global analytic upper.

## 1. Physical pair scale and the asymmetric sufficient strip

Use the actual exact physical sufficient interior strip theorem on fixed small separated larger arcs I,J. For p in I, q in J and true neighbor gaps denoted by opposite-chord labels, a trace-normalized Q in a suitably chosen fixed interior shape rectangle has its moving-chord Q11 between fixed a and 2a, a>0. Such a shape strictly selects the pair against the ENTIRE true stock whenever

    -c min(a,g_(q,+)+g_(p,-)) < F_Q(p,q)
            < c min(a,g_(p,+)+g_(q,-)),                         (3)

where F_Q is the true linear shape coefficient. All constants are fixed for this patch and the labels +,- indicate the two chord sides; on small separated arcs the correspondence between these labels and forward/backward arclength is fixed. The rank-one direction construction also provides every actual pair a guaranteed direction interval of length at least c Rpair for

    Rpair = min(chord length, sum of four true adjacent arclength gaps),

and a common rank-one direction assigned to finitely many strict requests can be perturbed to one common SPD shape by finite positive margins, preserving their pair-specific affine terms. These previous exact facts test every actual outsider, not just four neighbors.

Let h be a sufficiently small positive scale, and consider a true pair in our separated anchor arcs with Rpair in [h,2h). Its chord length is bounded below by a fixed constant, so for h sufficiently small relative to the fixed pair separation, Rpair equals the sum of four true gaps in this range. Each gap <=2h, and at least one is >=h/4. That large gap contributes to precisely one of the two sums in (3). If it contributes to the right-hand (positive) sum, then any Q in the interior rectangle with

    w h <= F_Q(p,q) <= 4 w h

for a fixed sufficiently small w>0 (4w<c/4, also h small compared with a) satisfies (3): the positive upper bound is safe due to this large gap, and the negative lower bound is automatic for positive F since true gaps strictly positive. If the large gap contributes instead to the left-hand (negative) sum, use the reflected interval [-4w h,-w h]. Thus there are FOUR possible witness choices (which selected endpoint and which of its two arclength-neighbor sides is large); each determines a sign and a local marked requirement at one endpoint. The other endpoint need have no lower bound on either individual gap. No tiny-gap discard is necessary.

We use center-strip incidence with

    |F_Q(p_i,q_j) - sigma (5w/2) h| <= (w/2) h,
    sigma in {+1,-1}.                                         (4)

It is contained in [2w h,3w h] or its reflected interval. When actual representative locations are within kappa h of their grid cell centers, choose fixed kappa sufficiently small so bounded derivatives change F by at most w h/2 in total. Then (4) implies that actual F is inside the same correct signed safe range [w h,4w h] (or reflected). For active endpoints with designated large gap at least h/4, (3) now guarantees strict whole-stock selection. All types use the same fixed constants w,kappa and local arcs.

## 2. Exact-three marked/free cells, actual guard completeness, and shifts

For each h use full cells of length b h, where a fixed b>10 suffices. Cell center z has central subinterval |s-z|<kappa h. Define two types of activity, depending on the bank's witness requirement:

* FREE: exactly three points in the full cell, with their ordered median in the central subinterval.
* MARKED LEFT or RIGHT: same exact-three median rule, and additionally the median-to-left or median-to-right in-cell neighbor gap at least h/4, respectively.

The median is the real representative. In all cases both in-cell neighbors are its actual previous and next samples in the complete stock, because the cell is an arclength interval and contains no other points. They are true outsiders for requests to the separated other arc. Thus the marked gap is exactly the required actual arclength gap. For a witness choice one bank uses the indicated marked type, the other FREE; its sign in (4) is fixed by (3). It is unnecessary to predetermine tiny positive-width subcells for the two guards: both may lie arbitrarily close to the actual median on unmarked sides. This event is still locally measurable and requires EXACTLY three points in the full cell, crucial for the probabilistic correction.

For each arc take a fixed finite number of equally spaced deterministic grid shifts in [0,bh), with combined center spacing <=kappa h/2 (e.g. K>=C b/kappa), and only whole cells inside the larger I,J. The anchor arcs I00,J00 are closures strictly inside the earlier anchor arcs I0,J0 of the local shape/root construction, so for sufficiently small h the chosen nearby centers are actual valid anchor-cell centers and their cells lie in the larger arcs.

Consider a true target pair with Rpair in [h,2h), and suppose each endpoint has no THIRD outsider within its radius-bh arclength neighborhood (two true nearest guards of distance <=2h already there). Choose one of its large-gap witnesses and independently choose a shift in each arc with center within kappa h/2 of the endpoint. Because b>10, both true nearest guards at distances <=2h lie inside that full cell, and that full cell is contained in the endpoint's radius-bh neighborhood (distance from actual endpoint to its cell boundary <=bh/2+kappa h/2<bh). Thus the cell contains exactly those three actual points, with selected point its median inside central window. Its indicated large gap at marked end is indeed >=h/4. Hence all such true pairs at this scale are among the genuine active anchor requests of one of finitely (four witness types times two fixed shift banks) many instances (4).

To handle the excluded extra outsiders, condition on the chosen two endpoint sample identities and locations. Their separated arc neighborhoods of radius bh are disjoint for sufficiently small h. If one endpoint has at least three other points within bh and the other at least two within 2h, five distinct outsider indices exist. Union bound their assigned windows, each mass O(h) by density comparison. Thus expected number of such excluded cross pairs at scale h is O(n^7 h^5) (n² endpoint choices times n^5 h^5). They can all be served individually by a true thin ellipse, and summing over the scales chosen below will make that term negligible. No independence of the excluded neighborhoods except distinct sample indices is assumed. Every good retained pair has both actual guard neighbors in its active cell; the only loss class is extra outsiders, not arbitrarily tiny individual gaps.

## 3. The shifted physical strip retains uniform local projective geometry

Recall the earlier fixed generic patch: trace-one affine coordinates (t,u) on shape rectangle Omega, with F_u uniformly bounded away from zero, F_p,F_q bounded away from zero on the pair arcs, and nonparallel helper root sweep along the shape line of each anchor pair. The original construction used the zero level F=0. Now fix d_h=sigma (5w/2)h, and in every occurrence of the root equation and anchor line replace F=0 by F=d_h. All needed bounds persist UNIFORMLY for h small; we detail why rather than assume the earlier theorem applies to an offset line.

Because F_q bounded away from zero and the old root g_Q^0(p) stayed a fixed margin inside J for all Q in Omega and p in I, the unique root g_Q^h(p) of F_Q(p,q)=d_h exists in the same enlarged interval, differs from old root by O(h) uniformly, and has derivative -F_p/F_q in p and -linear_shape_direction.L/F_q along shape variation. Signs/degree bounds fixed. For anchor e=(p_i,q_j), its offset line in shape plane is

    Q_e^h(t)=(t, ell_e^h(t)),   ell_e^h(t)=ell_e^0(t)+d_h/F_u(e).

Thus shifted shape line differs by O(h) in u from its original one uniformly, its t-direction V_e is unchanged (F affine in shape), and common t interval T remains within Omega margins. Its anchor root equals q_j at p_i exactly.

Define A^h_(e,t)(p)=V_e.L(p,g_(Q_e^h(t))^h(p)). Its zero at p_i is exact since V_e tangent to the affine level line there. Its p derivative is

    [(V_e.L_p)(Q_e^h.L_q) - (V_e.L_q)(Q_e^h.L_p)]/(Q_e^h.L_q)

at the shifted root. This is the same continuous rational expression as in the unshifted proof, with denominator bounded away from zero and all arguments changed by O(h). Since the old root/line arguments had its magnitude uniformly bounded below and same sign across I for all anchor e,t, it remains so (at least half the previous lower) for small h. More directly both Q and root coordinates stay uniformly close by the derivative bounds and original root margin. The fixed helper subarc I1 separated from all anchors therefore gives |A^h|>=c>0 and -A^h/F_q (t-root speed) bounded away from zero and infinity. Its shifted q-root sweeps monotonically an interval of fixed positive length inside J as t runs T, just as before. This argument does not incorrectly assume Q_e^h itself orthogonal to L when the level is nonzero; it uses continuity from the unshifted rank argument and the exact zero of V_e.L.

Set S_e^h={t in T, |u-ell_e^h(t)|<=eta_s h} for fixed eta_s tiny. It is inside Omega and satisfies (4) for e, by the F_u upper bound. The previous helper-integral proof (root coordinate now F=d_h) applies unchanged with fixed margins: for each helper cell a positive fraction of t visits q-centers within c h of the root, and then all u in S_e^h cross-section give the deterministic (4) incidence; summing helpers yields

    integral_(S_e^h) |E_Q^h| dQ >= c M_h h,
    |S_e^h| comparable to h,

where M_h=1/h and E_Q^h is the graph of (4) on cell centers (spacing b h instead of h; b fixed). Uniform both-side graph degrees O(1), total edges O(M_h), by q and p derivative lower bounds. Consequently there is subset of shape strip area >=c h where graph edges >=c' M_h. The same argument gives only O(1+1/Delta_t) shared potential edges on any two shapes of S_e^h separated by Delta_t in t: subtract their equations F=d_h+O(h), so the offsets cancel; Q-Q'=Delta_t V_e+O(h), giving |V_e.L(p,q)|<=C h/Delta_t; move q to the shifted root by O(h); use |(A^h)'|>=c and its anchor zero to force |p-p_i|<=C h/Delta_t, then count grid centers and bounded q degree. This reproduces the earlier conditional-factorial overlap geometry at every h here.

Finally the projective slope-intercept map of the unshifted anchor line is locally bi-Lipschitz in its two anchor coordinates by first rank D≠0, as proved in the growing-rank local theorem. The shifted intercept addition d_h/F_u is O(h) uniformly and the slope unchanged. For any two anchors with at least one cell-center coordinate differing by >=M_h^(-3/4), their shifted slope/intercept distance remains >=c M_h^(-3/4) (subtract O(h), negligible). Thus if their whole incidence strips (4) overlap inside bounded Omega, their slope difference >=c' M_h^(-3/4) exactly as in that earlier theorem, and intersection area

    <= C h² M_h^(3/4) = C h M_h^(-1/4).                         (5)

If no overlap the bound trivial. All these constants are fixed over h, witness sign and shifts; only the finite number of types/shifts changes the final constant. The one-sided actual sufficiency of (4) is preserved on every counted active edge by §1.

## 4. Uniform varying-load high factorial weights and actual codegree cover

Put M0=n^(6/5), h0=1/M0, and L_n=log n/log log n for all sufficiently large n. We consider the mesoscopic scale band

    h0 L_n^(-1/20)/2 <= h <= h0 L_n^(1/5).

Within it M_h=1/h differs from M0 only by polylog factors, so log M_h comparable to log n. Define the reference dimensionless load

    lambda = n^6 h^5,

which lies between a fixed multiple of L_n^(-1/4) and L_n. Thus both lambda and lambda^-1 remain polylogarithmically bounded. On any one of the fixed-grid-type banks of §2, reference Poisson n mu activity probabilities satisfy

    p_v comparable to (n h)^3 = sqrt(lambda/M_h),

with fixed constants independent of h. Upper follows from exactly-three count in full cell. For a uniform positive lower restrict to the event of one point each in fixed left/right subintervals near offsets +/-h and in the central window, no others in the full cell; these subinterval lengths fixed positive multiples of h, and their gaps >h/4. Therefore this event implies ANY of the required FREE/large-left/large-right activity types and has probability >=c (n h)^3 (the whole-cell mean O(n h)=o(1)). This holds even for varying bounded arclength density. Under Poisson all cells disjoint within and across these two arcs, hence independent. Under the actual fixed-n law, the joint probability for any j distinct exact-three marked/free cell activity events is their independent Poisson product times

    (n)_(3j)/n^(3j) · (1-v)^(n-3j) exp(nv),                     (6)

with v total full-cell mass. This is still exact for our median-and-gap events: conditional on each full cell's count exactly three, the point locations within that cell have the same iid normalized density under both binomial and Poisson models, independently across cells; integrate its local activity condition in that conditional distribution. Multiply by the count multinomial/Poisson ratio. There is no approximation of within-cell gap independence. Here v=O(jh) because b fixed. For any polylog j, log of (6) is O(j²/n+j²h+n j²h²)=o(1), uniformly in the scale band; for j=O(log M_h/loglog M_h) it is O(M_h^-1/2) for large n. Conditioning on two active anchor cells includes and divides their versions of (6), preserving these multiplicative bounds for remaining cells.

For the deterministic graph E_Q^h let lambda_Q=sum p_v p_w over its edges. Its upper <=C lambda everywhere (edge count O(M_h)). By §3 each anchor strip has a subset area >=c h where graph edge count >=c M_h, so lambda_Q>=c' lambda there. Define Omega' at cutoff c' lambda. On it lower as asserted and upper comparable to lambda uniformly. The high factorial moment proof of the quantitative analytic theorem, §§5–6, applies verbatim at parameter M_h with polylog factors controlling p_v and both bounds of lambda_Q. All assumptions are verified: deterministic degrees O(1) hence polylog; graph edges O(M_h); p_v=M_h^-1/2 times polylog; lambda bounds polylog and reciprocal; shared potential edges on same anchor strip O(sqrt M_h) for t-separation >=M_h^-1/2, with near fraction O(M_h^-1/2) by area >=c h; exact fixed-size (6). The proof there counts ordered edge lists by connected components, bounding all multiplicities and normalizers by [C r (log M_h)^C]^{C'r}; taking

    r=floor(c_* log M_h / log log M_h)

with small fixed c_* gives uniform M_h^-alpha errors (e.g. alpha=1/5). The finite polylog exponents here are uniform over the whole h-band (lambda in stated range), hence the same c_* for all scales. In particular its conditional good-anchor variable Z_e, deleting all edges incident to anchor's two cells, again satisfies Pr(Z_e<1/2 | e active)<=C M_h^-alpha. The mean total weight W_tot=∫_(Omega') (D_Q)_r/lambda_Q^r dQ is <=C uniformly, now D_Q counts actual active edges at this scale/type. There are O(M_h²) candidate anchors each active probability O(lambda/M_h) by (6), so expected factorial-bad active anchors <=C M_h^(1-alpha) lambda.

The uniform maximum actual active edge count over Q in Omega is bounded by a fixed polylog(M_h) with failure O(M_h^-J) for any fixed J, as in the quantitative theorem: enlarge deterministic level by C h and take h-net O(M_h²) points; matching decomposition by bounded degree; each matching reference expected active count <=C lambda<=polylog; choose a sufficiently larger fixed log power for the tail count and use union bound over its tuples, with (6) for all polylog many involved cells. This requires only exact-three activity probabilities, not guard factorization. Thus on this event (D_Q)_r/lambda_Q^r and the pair-degree integrands r(r-1)(D_Q-2)_(r-2)/lambda_Q^r are <= M_h^(C_2 c_*) for some universal fixed C_2 independent of h, after increasing it slightly to absorb prefactors; take c_* small enough that C_2 c_*<1/100.

For the close-cell discard of the sharp local growing-rank theorem, mark every pair of distinct active cells on one side with distance <=M_h^-3/4, discard all anchor demands touching them. Candidate same-side pairs O(M_h^(5/4)), opposite-side choices O(M_h); three-cell joint activity O((lambda/M_h)^(3/2)) by (6); expected discarded demands O(M_h^(3/4) lambda^(3/2)). Every remaining pair of distinct designated anchors has coordinate separation on at least one side >=M_h^-3/4, so (5) applies. Pay all close-cell and factorial-bad anchors individually (actual strict shape per pair).

Now use the integrated weighted r-subset hypergraph of the earlier growing-rank cover theorem: as before give each r-subset of actual active graph weight r! times ∫ over Q that contains it of lambda_Q^-r dQ, on Omega'. Its total weight W_tot, and every positive-weight subset has one true shape realizing all these requests by (4). For each remaining factorial-good anchor its weighted degree is >=c h r / lambda, by integrating throughout its S_e^h∩Omega', using the conditional Z_e>=1/2 and upper normalizer C lambda, exactly the previous degree computation. Thus scale all weights by 2lambda/(c h r), producing W' with E W'<=C M_h lambda/r and every designated real degree>=2.

On the maximum active trace event, weighted codegree of two such designated real anchors <=

    (C lambda/(h r)) · M_h^(C_2 c_*) · (C h M_h^-1/4)
       <= M_h^-1/5

for large n, uniformly in scales (lambda polylog). This used the entire shape-region overlap (5). Moreover r W'<=C M_h lambda M_h^(C_2 c_*)<=M_h²-1. If the designated real vertex count <M_h^(9/10), just serve all those individually. Otherwise apply the dummy exact normalization (§5 of growing-rank theorem) to this finite weighted family: N_dummy=ceil(r W'-V_real)>=V_real>=M_h^(9/10); resulting rank r family on N<=rW'+1<=M_h², near-unit degrees and all real/dummy pair codegrees <=M_h^-1/5 up to constants. The earlier self-contained covering nibble with a=1/6 applies for c_* sufficiently small. Each derived edge can be served by its actual parent shape on its real vertices, and physical singletons are available. Thus the designated actual cost is O(W'+1/r). Maximum-bad event O(M_h^-J) falls back to one actual shape per anchor, cost O(M_h²). This proves uniform expectation at this one scale, one witness type and shift pair:

    E K_h <= C M_h lambda/r + O(M_h^(9/10) polylog M_h).          (7)

Here the error includes all bad factorial/close cells, small real family and max event, with a common polylog exponent over the scale band. We can absorb M_h^(1-alpha) with alpha=1/5 into 9/10. No use of greedy harmonic rounding here, and no assumption of constant normalizer load lambda=1. The auxiliary full-graph hyperedges may include helper cells outside target anchors; dummy projection removes their unrequested vertices, exactly preserving weighted degrees of remaining designated anchors. Each target request served remains physically valid for full original outsiders.
