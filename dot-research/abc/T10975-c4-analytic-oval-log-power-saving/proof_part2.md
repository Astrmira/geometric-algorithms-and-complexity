## 5. High factorial moments with polynomially varying margins

Now specify delta=(log M)^(-b), for any fixed 0<b<=1. All the preceding polynomially controlled upper constants are <=C(log M)^C and lower margins >=c(log M)^(-C), with exponents that can be taken uniform for b<=1. We use the same falling-factorial expansion as the earlier local macro theorem, but verify this quantitative uniformity, because simply substituting varying constants into its fixed-patch conclusion would not be valid.

Let G,H be any of the graphs E_Q under consideration, including endpoint-deleted subgraphs, with degree <=C(log M)^C, edge count <=M C(log M)^C and normalizers lambda_G,lambda_H between c(log M)^(-C) and C(log M)^C. Each cell's p_v is between M^(-1/2) times those lower/upper polylog bounds. Let D_G count edges with both endpoints active, and

    k=floor(c_* log M/log log M),

where c_*>0 is sufficiently small fixed depending on the finite preceding exponents but may be chosen uniform for b<=1. For r=k or k-1, under independent Bernoulli activity, we have

    E[(D_G)_r]/lambda_G^r = 1+O(M^(-1/4)),                        (7)
    E[(D_G)_r (D_H)_r]/(lambda_G^r lambda_H^r)
                <= 1+O(M^(-1/4))
           if |G∩H|<=C sqrt(M)(log M)^C.                         (8)

Without the last overlap condition the joint normalized expectation is at most M^(1/16) (after reducing c_*). Constants and exponents such as 1/4 may be reduced harmlessly; the exact powers below have ample slack.

Proof: expand falling factorials over internally distinct ordered edges. The vertex-disjoint contribution in the single expansion lies between lambda_G^r(1-O(r² M^(-1)(log M)^C)) and lambda_G^r. To see this, select independent ordered edges proportional to edge weights p_i p_j/lambda_G; each has probability <=M^(-1)(log M)^C, with only polylog many adjacent edges, and union bound the pair collisions. For the double expansion the vertex-disjoint contribution is at most lambda_G^r lambda_H^r. All other ordered edge lists of s<=2k occurrences can be classified by connected components of their union edge graph. Every component starts with one of <=M(log M)^C distinct edges of the two graphs; its remaining new edges can be ordered connectedly, each meeting at most 2s vertices with total available incident edges <=C s (log M)^C. The choices of occurrence-to-component partition, ordering, graph membership and repeated-edge assignments are bounded by (C s)^(C' s) times the analogous polylog factors from degrees, with C' fixed (one can crudely choose one of <=s labels for each occurrence's component, sequence order and its first duplicate index, and choose each next edge by a previous endpoint and an incident edge). Thus for c components with v distinct vertices the total contribution is at most

    M^(c-v/2) [C s (log M)^C]^(C' s),

including the activation weights p_v<=M^-1/2 (log M)^C. Division by the normalizers in (7),(8), even at their lower cutoffs, changes the bracket's fixed powers only. Sum over the at most (2s)^2 possible c,v and any classifications; the same bracket bound absorbs them. If any component has at least three vertices, then v>=2c+1, giving a factor M^(-1/2). If all components have exactly two vertices, then single expansion is disjoint; in the double expansion a non-disjoint list must use an identical edge in both groups, so one component's first edge lies in G∩H. In this case replace its initial O(M (log M)^C) count bound by |G∩H| and gain O(M^-1/2 (log M)^C) in (8). With no overlap restriction the exponent M^(c-v/2)<=1 still holds. Since s<=2 c_* log M/log log M, the entire bracket to its fixed powers including normalizing factors is <= M^(1/32) for c_* sufficiently small. (Take logarithms: log s and log(log M) are O(log log M), so the exponent is at most fixed C c_* log M.) Absorb finite extra polylogs and leading 1 into M^(1/16) for unrestricted double bound. The errors for overlapping components in (7),(8) are thus much smaller than M^-1/4. This proves both without assuming a bounded-in-n per-cell degree or normalizer.

Transfer these conclusions to actual fixed sample size n. For j distinct cells under exact-three activity the joint fixed-n probability is exactly the independent Poisson product multiplied by

    (n)_(3j)/n^(3j) · (1-v)^(n-3j) exp(n v),                      (9)

where v is their total full-cell mu mass. This is the exact multinomial formula; it also applies if the subcell probabilities vary. Here v<=C j bcell/M. For j<=4k+2 the logarithm of (9) is

    O(j²/n + j² bcell/M + n j² bcell²/M²)=O(M^(-1/2)),

using bcell polylog and n comparable to M^(5/6). The displayed expression follows by elementary log expansions (j/n and v both small). Thus every finite falling-factorial expansion term, including one conditioned on the two anchor cells being active, has the indicated uniform multiplicative comparison. For conditioning include and divide the two additional cells' version of (9), leaving the independent reference product of the remaining cells. Nonnegative terms preserve these relative bounds for the whole expansion. This avoids conditioning on an unlikely total after a nonmonotone exact-three event. Consequently (7),(8), the unrestricted bound, and all ensuing calculations hold in the actual iid stock, and also after deleting anchor endpoints and conditioning them active.

## 6. Fractional physical cover and integral rounding at quantitative order

For one patch and grid pair, on Omega' of (5) set

    w_Q=(D_Q)_k / lambda_Q^k,       W_tot= integral_(Omega') w_Q dQ,

zero outside Omega'. Here D_Q is now the number of its **active graph edges**, not the geometric determinant D(p,q). The potential graph E_Q is entirely deterministic given the anchors/cell centers and physical threshold; activity is from the actual sample. The step-graph integrals are measurable (finitely many linear strip tests). By (7),(9), E W_tot <= C (area of the bounded shape plane rectangle is at most constant).

For anchor e conditional on both its cells active, remove from E_Q all edges meeting either endpoint and write remaining active count D_(Q,e), reference normalizer lambda_(Q,e). The removed reference edge mass is <=M^-1 (log M)^C by degree bounds. On Omega', lambda lower polylog, so lambda_(Q,e)>=lambda_Q/2 and replacing by lambda_Q^r produces relative 1+O(r M^-1 (log M)^C). Define

    Z_e = |S_e∩Omega'|^-1 integral_(S_e∩Omega')
                           (D_(Q,e))_(k-1)/lambda_Q^(k-1) dQ.

Its conditional mean is 1+O(M^-1/4) by (7),(9). In its conditional second moment the far t-pairs of (6) have shared edge count <=sqrt(M)(log M)^C and use (8), the near t-pairs have proportion O(M^-1/2 (log M)^C) and normalized joint bound M^(1/16). Thus conditional second moment <=1+O(M^-1/4) (reduce exponent to e.g. 1/5 if desired to absorb slack), and conditional variance O(M^-1/5). Chebyshev then says conditional Pr(Z_e<1/2)<=C M^-1/5, uniformly over anchors, shifts, patches, delta as specified.

For a good active anchor, its own actual edge is present throughout S_e. Counting falling factorials containing that edge along with k-1 other distinct endpoint-deleted edges gives

    (D_Q)_k >= k (D_(Q,e))_(k-1).

Use upper polylog bound on lambda, (5) and Z_e>=1/2 to conclude

    integral_(S_e∩Omega') w_Q dQ >= c delta^C h k.                 (10)

Hence w_Q/(c delta^C h k) is a fractional **actual** shape cover of every such good active anchor, at cost <=C delta^(-C) M W_tot/k. This uses physical implication (2) per actual edge, and finite trace quotient: group shapes by their distinct incidence traces on the finite good active anchors and use one realizing shape from each positive-weight trace. No limit in physical shape validity is involved. Bad active anchors can each be covered individually by any particular strict shape on S_e. Their total expected count <=C M^(4/5) (log M)^C, since O(M²) candidate anchors, each two-cell activity probability <=M^-1 (log M)^C by (4),(9), and the preceding conditional bad estimate.

We check the maximum trace size of every Q in Omega is at most a fixed power of log M with failure smaller than any fixed inverse power of M. Take an O(h)-net within Omega with O(M²) deterministic points. The incidence graph of any Q is contained in that of its nearest net point at a level C h (larger than the threshold w0 h); derivative and root-interval estimates give polylog degree also at this level. For each such deterministic graph greedily partition edges into <=2 Delta+1 matchings, with Delta a polylog degree upper bound: already colored edges sharing an endpoint forbid <=2(Delta-1) colors. Within each matching all individual edge activity products use disjoint cells. Their reference expected sum is <=(log M)^C. If r0'=ceil((log M)^C0) for C0 sufficiently larger than this fixed exponent plus 2, union bound over r0' edges gives probability its active count reaches r0' of at most

    (C(log M)^C)^(r0') / (r0'!).

The same bound with a factor <=2 holds under the actual fixed-n law by (9) for 2r0' cells; all j polylog still have the displayed logarithm estimate o(1). Using r!>=(r/e)^r the probability is smaller than M^-J for any fixed J, uniformly. Union over the polynomially many net points and polylog matchings still gives failure O(M^-J) after increasing J. Thus there is some fixed B0 with all active traces size <=(log M)^B0 except probability O(M^-J). Its logarithm is O(log log M), independent of shrinking geometric parameters.

On this event greedy finite set cover has integral cost at most H_B times the fractional cost, with B=(log M)^B0 and H_B<=1+log B. Precisely charge each demand served at a greedy step the reciprocal of the number newly served. Charges sum to chosen sets; each possible set's total charges <=H_B because at any step greedy covers at least the remaining size of that set; multiply by fractional weights to bound the charge sum. Use (10) for good anchors; bad ones each get a single shape. On exceptional maximum event take a shape per active anchor, deterministic cost O(M²). Taking expectation and E W_tot<=C gives the uniform local estimate, for each quantitative patch and deterministic shift pair,

    E K_local <= C delta^(-C) M (log log M)^2/log M
                     + C M^(4/5) (log M)^C + O(M^(2-J)).          (11)

All constants in the first term are polynomially controlled as explicitly constructed; log exponents in the error term can be chosen uniform for b<=1. This estimate concerns the original physical pair cost of the specified active anchors, not some enlarged relaxed incidence family. The enlarged level was used only for bounding the maximum and rounding cost, while actual covering sets are exactly those from the narrower physical-sufficient E_Q. The preceding moment counting used every helper cell incidence (not just anchor pairs) to construct weights. This is allowed: extra actual helper edges can only bolster the weights and all such edges are physically sufficient, while fractional coverage is imposed only for the actual anchor demands.

## 7. Cover the complete stock: all gap scales and shifted-grid discretization

Use the base global guaranteed direction interval for arbitrary true pair, with Rpair=min(chord length,sum of four nearest arclength gaps). There is guaranteed open rank-one direction interval of length >=c Rpair, and any finite collection of strict selectors at one such rank-one Q admits one common nearby SPD shape by strict finite margins. Thus all coarse pairs with Rpair>=Ah are served by O(1+M/A) true shapes, a deterministic upper for every actual stock. All other pair cover subfamilies below can simply be unioned; no disjointness assumption across palettes is needed.

Cover individually pairs with shorter arclength distance <=2 bcell h. Expected count O(bcell n² h)=O(A n² h) by density upper bound, which is M^(2/3) times a polylog (indeed n²/M comparable to M^(2/3)). This also covers every pair whose chord is <=Ah by the chosen bcell. For remaining pairs neighborhoods of radius bcell h of both endpoints disjoint (including circle wrap); all selected true left/right neighbors are distinct outsiders whenever all their gaps <=Ah. A remaining fine pair with Rpair<=h/A must have all four gaps <=h/A, since chord>Ah. Its expected number is O(n^6(h/A)^4)=O(M/A^4): condition on any two selected sample indices and use union bound over four distinct other indices in their four guard intervals. This holds in actual fixed-size iid model without any independent-neighbor approximation.

For remaining critical pairs h/A<Rpair<Ah, four true gaps <=Ah, and both local neighborhoods disjoint. There are three further discard classes going to one-shape-per-pair, using the same conditional counting:

* The pair macro coordinates lie outside K_zeta. Their area is O(delta^6) by §1, so expected count O(n^6 (Ah)^4 delta^6)=O(M delta²). Here integrate conditioned endpoint coordinates with density upper bound and four distinct outsider interval mass bounds O(Ah), no approximation.
* At least one true gap <=epsilon h, all others <=Ah. Union bound over which of the four, giving O(n^6 (Ah)^3 epsilon h)=O(M delta³).
* Either endpoint has an extra (third) outsider within arclength radius bcell h (the other endpoint must still have two within Ah). Five distinct outsider indices exist across the disjoint neighborhoods. Union bound their placements gives O(n^7 (bcell h)^5)=O(A^5 M^(5/6)) (since n^7 h^5 comparable to n). This is an inverse-power-of-M relative error times polylog. No sample other than actual full-stock outsiders is ignored.

Thus every non-discarded critical pair belongs to K_zeta, with both endpoints having exactly two other sample points in their bcell h neighborhoods, one on each side, with true distances in [epsilon h,Ah]. This is the regular guard condition needed for exact-three cells.

The uniform anchor patch radii r0 in §3 are lower bounded by a common polynomial margin r_*>=c delta^C. Cover K_zeta by at most C r_*^-2 base-anchor rectangles with their smaller interiors of radii r0/2 (greedily choose separated centers in K_zeta, or take one representative from each fine deterministic grid cell meeting it). Each base pair lies in K_zeta and hence has the construction §§2–4, with its anchor arcs I0,J0 and larger I,J. Every remaining critical pair falls into a smaller anchor box whose closure sits within I0,J0 by polynomial margin. Since bcell h is much less than all margins, cells near that pair are whole and correctly within the larger arcs.

For each of the two arcs choose at most ceil(C bcell/kappa) equally spaced deterministic grid shifts in [0,bcell h); their combined mesh is <=kappa h/2. For each actual endpoint in the smaller anchor arc, some grid shift has a full-cell center within kappa h/2. Its actual left/right nearest neighbors, distances in [epsilon h,Ah], then lie in the two guard intervals of §4 (whose offsets were widened by 2 kappa), and no other point can be inside this full cell because that cell lies within the endpoint's bcell h neighborhood. Hence it is genuinely active. Choose the two shifts independently for both endpoints, resulting in at most C (bcell/kappa)^2 choices per patch. This overall number of patch/shift-pair applications of (11) is polynomially controlled. Arclength torus charts may wrap, but the two stock arcs in a local pair patch are truly separated, and the circular neighbor/disjoint-witness reasoning already handles wrap. Exact-three cells themselves are disjoint within each arc and between the two arcs of every fixed patch; independence between DIFFERENT shift/patch choices is not used since we simply sum costs.

Combining (11) over those finitely many, now polynomially growing, deterministic choices gives a total expected local-critical cost <=

    C delta^(-C) M (log log M)^2/log M
       + C M^(4/5) (log M)^C

(after enlarging finite exponents and using a sufficiently large fixed J in the negligible net-failure term). The finite polynomial exponents here are independent of 0<b<=1, since every delta polynomial inverse can always be bounded by the corresponding log polynomial for that range and the factorial k was chosen uniform.

Combining all actual pair subfamilies, there is a finite C_1>=1 (dependent on the fixed curve/density constants but independent of b) such that

    E E(P_n) <= C M delta
       + C delta^(-C_1) M (log log M)^2/log M
       + C M^(5/6) (log M)^(C_1).                                (12)

This absorbs the coarse 1 term, fine and tiny macro/gap terms, close pairs, extra outsiders, bad anchors, and net failures; powers of M below 5/6 are harmless. For all these inequalities constants uniform in delta=(log M)^(-b) when 0<b<=1 and n sufficiently large, because h beats all needed positive-polylog margins. In particular (12) is not an implicit fixed-A or fixed-cell-family limiting statement: its n-dependent cutoffs and family counts are fully controlled.

Finally choose any fixed

    0<b<=min(1/4, 1/(4 C_1)).

Then delta^(-C_1)<=(log M)^(1/4), and the second term in (12) is O(M (log M)^(-1/2)) for sufficiently large M (absorb loglog squared), while the third is smaller than every inverse log power times M. Thus E E(P_n)=O(M (log M)^(-b)). Replacing M by ceil(n^(6/5)) proves the theorem with beta=b.

Markov at M (log M)^(-beta/2) makes its failure O((log M)^(-beta/2)), proving the claimed high-probability upper. For u<=1 Jensen applied to (E(P_n)/M)^u gives the u beta moment exponent. For u>1 apply Hölder interpolation between the new first-moment bound and the previously proved uniform all-fixed-positive-moment bound for E(P_n)/M, taking v=2u-1>u; then u=(1/2)·1+(1/2)·v, and

    E[(E(P_n)/M)^u] <= (E[E(P_n)/M])^(1/2)
                        (E[(E(P_n)/M)^v])^(1/2)
                     = O((log M)^(-beta/2)).

This is a true order saving for each fixed analytic nonellipse, though the exponent obtained by quantifying the small-rank-region control can be very small. The prior lower Omega(M loglog M/log M) for all nonellipses still leaves a log-scale gap. The result does not treat arbitrary smooth (nonanalytic) ovals with flat-to-infinite-order near-conic patches, where the analytic determinant sublevel estimate can fail even if its zero set has area zero. Nor does it replace the exact variational-leading-coefficient theorem for true conic atoms.

## Dependencies

* c4_positive_curvature_oval_power_final: global strict physical rank-one direction interval and all-outside comparator, chord/gap geometric bounds, first-rank nonellipse lemma, all-fixed-positive-moment upper.
* c4_physical_interior_strips_and_conic_patch_final: actual interior sufficient strip proof, here made quantitative with a proportional to zeta².
* c4_generic_macro_log_saving_final: fixed local macrofamily logic and native controls, here the geometric patch sizes, guard scales, factorial/multiplicity constants and covering counts explicitly rederived uniformly.
* c4_global_analytic_little_o_final: earlier fixed-parameter full-stock truncation logic, here all cutoffs vary with n at controlled rates.
* c4_nonellipse_oval_loglog_lower_final: previous lower, unchanged.

The new contribution is specifically analytic extension through diagonal + compact quantitative sublevel rank estimate + polynomially controlled local physical geometry and high factorial moments + n-dependent uniform truncation. No extra unproved matching, independence or geometric regularity conjecture is used.
