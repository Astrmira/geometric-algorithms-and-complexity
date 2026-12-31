## 5. Apply to all-gap-scale physical local macropair arcs: varying-load rank

Retain EXACTLY the local target geometry of c4_all_scale_local_log_fifth_upper_final: fixed separated smaller anchor arcs I00,J00 within the generic full-rank rectangle, and all actual selected pairs between them, with every outside stock point tested. In that earlier proof §§1–3 we already established the actual strict one-sided sufficient bands, four large-gap witness choices (one marked neighbor gap >=h/4, other endpoint FREE), exact-three median/free/marked cells with fixed finite deterministic shift grids, and all shifted-line physical strip geometry. We invoke those results in full, with fixed constants not depending on h. In particular:

* For a true pair with four-gap total Rpair in [h,2h) (small h, fixed chord separation), at least one gap >=h/4 belongs to one of the opposite sign sums. This selects a witness type and a one-sided affine F level d_h=±const h. Any actual pair of active median representatives of the chosen marked/free type whose center graph has |F_Q(p_i,q_j)-d_h|<=w0 h can be strictly selected against ALL stock points by that same actual SPD Q, since the large gap gives the relevant side of the exact physical comparison and the opposite small gaps pose no obstruction on this sign.
* Every true pair in that scale with no extra (third) nearby outsider at either endpoint belongs to one such finite-grid-type instance, by the nearby center and true guard argument; the expected cost to separately pay all excluded extra-outsider pairs at scale h is O(n^7 h^5), as already proved by five distinct sample witness union bound. This holds without any tiny-gap discard, even if several of the gaps are arbitrarily small.
* Deterministic incidence graphs of the shifted band have O(M) edges and bounded degree on both sides, M=1/h (constant cell mesh b h). For each target anchor e there is an actual incident shape strip S_e of area comparable to h, and a subset of area >=c h where deterministic edge count >=c M, by the shifted nonparallel root sweep. Along S_e any two shape points at t-separation >=M^-1/2 have only O(sqrt M) common potential edges; the near-separation pair measure fraction is O(M^-1/2). These statements hold uniformly for either fixed sign level d_h and all deterministic grid shifts.
* After discarding target demands whose active cells on one side are within M^-3/4 of another active cell (on that side), any distinct surviving target anchors have their entire common incidence region in Omega of area <=C h M^-1/4, by the earlier projective local bi-Lipschitz slope/intercept argument for shifted lines. Its small O(h) offset does not degrade the M^-3/4 separation.
* The original patch had the full three-rank necessary-strip lower as well. It yields the coarser scale Omega(n^(6/5)/log^(1/5)n) actual all-PSD lower on these same fixed target arcs by the earlier theorem. We need only improve the upper.

For complete all-gap-scale covering now use the cutoffs

    M0=n^(6/5), h0=1/M0, L=log n,
    h_min=h0 L^(-1/20),       h_max=h0 L^(1/5),

instead of the old log/loglog choices. Every needed intermediate dyadic level h will lie in [h_min/2,h_max]. Thus M=1/h=M0 times a polylog factor, and reference load lambda=n^6 h^5 between a constant multiple of L^-1/4 and L. Equivalently between c (log M)^-1/4 and C log M because log M comparable to L. Reference independent Poisson exact-three marked/free activity probabilities p_v comparable to (nh)^3=sqrt(lambda/M) uniformly: same explicit positive subcell event with two separated guards supplies the lower, and full-cell count three supplies the upper. Define lambda_Q as the sum of edge activation probabilities of deterministic E_Q^h. It is <=C lambda everywhere, and >=c' lambda on a shape strip subset of area >=c h for every anchor by the above deterministic edge-count lower. Let Omega'={Q: lambda_Q>=c' lambda}, so on it c' lambda<=lambda_Q<=C lambda. All constants fixed across the whole level band.

Set

    r=r_h=floor(c_* sqrt(lambda log M))

with c_* small fixed. Section 4 verifies all factorial single and far/near joint estimates uniformly at these variable ranks; choose c_* also small enough to ensure r<=c_(1/6) log M for the improved weighted covering lemma. Since lambda>=c L^-1/4, r tends to infinity at least as fast as c' L^(3/8); floor is harmless, r>=2 and r comparable to sqrt(lambda log M) with fixed constants. Conditional on the two anchor cells active, remove their incident edges (boundedly many, reference mass O(lambda/M)); use the exact fixed-n correction of §4. Define anchor Z_e as before,

    Z_e = |S_e∩Omega'|^-1 ∫_(S_e∩Omega')
                            (D_(Q,e))_(r-1)/lambda_Q^(r-1) dQ.

By refined single bound conditional mean 1+O(M^-beta), by joint bound over far shapes conditional normalized joint <=1+O(M^-beta'), while near fraction O(M^-1/2) times unrestricted M^(1/16) is negligible. Thus conditional variance O(M^-alpha) for some fixed alpha>0 (depending on degree/patch, not h or n). Chebyshev gives conditional failure Pr(Z_e<1/2 | e active)<=C M^-alpha. There are O(M²) possible anchor pairs, each active probability O(lambda/M), so expected factorial-bad active demand count O(M^(1-alpha) lambda); pay them singly. As before define total integrated weight W_tot=∫_(Omega') (D_Q)_r/lambda_Q^r; its expectation <=C by (6) and exact fixed-n transfer.

We need an improved maximum trace bound and controlled large rank integrands. Every Q in Omega's incidence graph is contained in one of O(M²) deterministic h-net graphs at a constant enlarged band |F-d_h|<=C h, still both degrees bounded. Partition such graph into fixed bounded number of matchings (greedy edge colors). Within a matching edge actives independent in reference Poisson, total expected count <=C lambda<=C' log M. The factorial/union bound at threshold B=C_J log M gives failure <=M^(-J-3) for any fixed J when C_J sufficiently large, since (e expected/B)^B <= exp(-C log M) with arbitrarily large constant. Exact fixed-n ratio for O(log M) cells changes by a uniform 1+o(1). Union-bound net and matchings to obtain

    max_(Q in Omega) D_Q <= C_J log M                            (7)

except O(M^-J) failure. This proof works also at small lambda, without requiring sharp local extreme order.

On this event the high-rank integrands are controlled despite r now reaching logarithmic order because r adapts to lambda. Their logarithms, e.g. log of (D_Q)_r/lambda_Q^r when nonzero, are at most

    r log(C log M/lambda)
       <= c_* log M · sqrt(x) log(C/x),   x=lambda/log M.

Choose C large enough that log(C/x)>=0 for all 0<x<=C' (our loads upper). The function sqrt(x)log(C/x) is bounded above on this whole interval, extending continuously by 0 at x=0. Hence integrand <=M^(C_1 c_*). The pair-degree integrand r(r-1)(D_Q-2)_(r-2)/lambda_Q^r has at most additional factor r² (using D_Q>=r>=2 when nonzero, bound all falling products by D_Q^r), absorb 2 log r=o(log M) into another C_1 c_* for fixed positive c_* and large M. Thus both are <=M^(C_2 c_*) uniformly over loads. This is strictly better than the crude polylog-to-r bound, which would fail for r proportional to log M at lambda≈log M.

## 6. Actual weighted codegree rounding at the improved ranks

For a fixed level/witness/grid instance, carry out the earlier close-cell deletion on each side and factorial-bad anchor deletion. The close-deletion expected demand cost is O(M^(3/4) lambda^(3/2)), again by O(M^(5/4)) possible close same-side pairs, O(M) opposite choices and three-cell joint activity O((lambda/M)^(3/2)), using exact fixed-n correction. The new alpha from refined factorial moments may be smaller than the earlier alpha=1/5 but remains a strictly positive patch-dependent constant. All these dropped demand costs are thus lower-order M^(1-epsilon) polylog for some fixed epsilon>0. Pay all with one physical shape per actual pair.

On a realized stock construct the same weighted actual r-subset hypergraph: each r-subset of actual active incidence edges of a shape Q in Omega' contributes weight r! lambda_Q^-r dQ. Finite grouping by subsets gives total W_tot, and every positive-weight edge has an actual SPD shape serving all its pairs (signed physical incidence). For each factorial-good designated target anchor its weighted degree is at least c h r/lambda by integral over S_e∩Omega' and Z_e>=1/2 with lambda_Q<=C lambda. Normalize by 2lambda/(c h r) to obtain W', E W'<=C M lambda/r, each designated real degree>=2. Undesignated/helper vertices need not be served by the rounded family, as before.

For any two distinct remaining designated anchors, common shape incidence area <=C h M^-1/4 (because of close deletion), and their pair-degree integral density bounded by M^(C_2 c_*) from (7). Thus after scaling the weighted real-real codegree <=

    C lambda/(h r) · M^(C_2 c_*) · C h M^-1/4
       <= M^-1/5

by choosing c_* sufficiently small and large M (lambda polylog). This is deterministic on the maximum event. Also W_tot<=C M^(C_2 c_*) because Omega bounded, so r W'<=C M lambda M^(C_2 c_*)<=M²-1. If expected good family realized size <M^(9/10), cover those designated demands individually. Otherwise V>=M^(.9)>r, apply prior exact dummy degree normalization with N_dummy=ceil(rW'-V)>=V and total N<=rW'+1<=M². It gives real degrees exactly1, dummy degrees in [1-1/N_dummy,1], all real-real codegrees <=M^-1/5 and mixed/dummy pairs <=C r/N_dummy (hence <=M^-1/5 for large M). Thus hypotheses of the logarithmic-rank weighted cover theorem (§2, a=1/6) hold with c_* suitably small. It yields actual cover on N vertices of cost O(N/r)<=C(W'+1/r). Dummy vertices impose no real demand; every chosen derived subedge can use a real parent SPD shape (including further rank-halving ancestors, which remain subsets of that same physical original support). All real singleton fallbacks can be served individually. No shape is obtained by changing another edge's physical coefficients; only selecting an ancestor shape that already served the assigned requests.

On exceptional maximum event (7), serve every anchor demand individually O(M²), with probability O(M^-J) for arbitrary fixed J. Taking expectations gives uniformly per level/witness/shift instance

    E K_h <= C M lambda/r + O(M^(1-epsilon) polylog M),           (8)

where epsilon>0 fixed can be e.g. min(alpha,1/10) reduced, all constants uniform in level band. This is the same structural load-dependent cost as the previous all-scale proof but now r comparable to sqrt(lambda log M), not log M/loglog M. The improved high rank theorem used exactly this power-polynomial tiny codegree regime; there is no application of a fixed-uniformity matching result.

## 7. Complete local all-gap-scale upper at log-fifth rate

Cover target macropairs with Rpair>=h_max by deterministic true rank-one direction mesh O(1/h_max)=O(M0 L^-1/5), then common strictly feasible SPD perturbation. For Rpair<h_min chord lower ensures all four true adjacent gaps below h_min, distinct guards in disjoint endpoint neighborhoods; conditional four distinct witness argument gives expected fine cost O(n^6 h_min^4)=O(M0 L^-1/5) paid individually. These are the same physical coarse/fine arguments of prior local theorem, with L=log n.

For the intermediate true pairs choose dyadic h=h_max 2^-j with Rpair in [h,2h), h>=h_min/2. The extra-outsider expected cost at that scale O(n^7 h^5) from earlier one-sided cell reduction, summed geometrically <=C n^7 h_max^5=C n L=o(M0 L^-1/5). Remaining genuine pairs fall into finitely many one-sided marked/free shift types for that level, fixed count independent of h and n. Apply (8) and sum its improved main terms. Because r_h>=c sqrt(lambda_h log M_h), log M_h comparable to L, and M_h=1/h,

    M_h lambda_h/r_h <= C sqrt(lambda_h)/(h sqrt L)
                      = C n³ h^(3/2)/sqrt L.

Dyadic geometric decay now gives

    sum_h M_h lambda_h/r_h <= C n³ h_max^(3/2)/sqrt L
                           = C n^(6/5) L^(-1/5).

All per-level error terms M_h^(1-epsilon) polylog summed over O(loglog n) levels and fixed types are negligible. As before simply union all actual shape palettes, without any cross-scale or cross-type independence assumption. This yields the exact stated mean upper. The pre-existing coarser-scale lower on the SAME generic macropair arcs is Omega(M0 L^-1/5) with probability tending to one, hence expectation lower too. Together gives the claimed Theta expectation and lower high probability / upper O_p.

This proof does not bound the leading constant or high-probability fixed upper factor; it proves exact asymptotic order in expected sense with corresponding probability tightness. It is a full-gap-scale, fixed well-conditioned macropair theorem only. The same global all-oval analytic rate remains a rigorous open problem; the geometric rank-small regions and near-coalescent endpoints would require additional arguments. The earlier global coarser-scale lower and arbitrary slow smooth counterexample both remain valid.

## Dependencies and scope

* c4_growing_rank_cover_sharp_local_final: one-round exact conditional degree expectation/concentration and dummy normalization (here extended by rigorous rank-halving schedule).
* c4_all_scale_local_log_fifth_upper_final: actual one-sided large-gap witness cells, shifted-pencil full physical sufficiency, overlap geometry and fixed macropair all-scale decomposition; here rank/load choices strengthened.
* c4_positive_curvature_oval_power_final, c4_physical_interior_strips_and_conic_patch_final, c4_generic_macro_log_saving_final: actual all-outsider pair geometry, fixed generic macro patch and helper/root transversality.
* c4_global_coarser_scale_log_fifth_lower_final: exact true all-SPD global and same-macropair lower, unchanged.
* The refined factorial component counting §§3–4 is proved here and is independent of physical geometry except its hypotheses. It requires fixed bounded graph degree, activity comparable to sqrt(lambda/M), normalizer comparable to lambda, and r=O(log M), with the specified far/near consequence for r=c sqrt(lambda log M). It is not a statement for unbounded-polynomial deterministic degrees without extra work.

The two abstract results can be considered independently of ellipse palettes. The physical exact local order is obtained entirely from actual SPD shapes and true stock demands; no abstract hitting relaxation remains.
