# Direct signed twist decay without an absolute partition sign ratio: cavity log-derivatives and actual GF2 domination

2026-12-27. This strengthens the prior parity-mixing/linear-matroid-packing variance certificate in a direction genuinely beyond unsigned sampling. Combine true signed matching partition cavity positivity (complex/real statistical mechanics), exact log-derivative bounds (analytic), actual GF2 character domination by verified column representations (coding algebra), and weighted information-base packing (matroid optimization). A connected proper mixed-sign high-rank uniform-witness carrier has actual negative edges on **nonzero syndrome coordinates** and exponentially large ordinary absolute/H sign ratio, yet the mechanical signed certificate proves bounded Walsh/Pfaffian estimator variance. The source is easy, no hard-core or generic gap solver. Mathematical proof, no new raw run.

Prerequisites: C3 actual pair/Pfaffian/Walsh partition identity; C7 exact radical-class participation ratio and fractional information-base packing. This direct theorem applies when the desired local pairing sum is an actual ordinary signed matching partition (e.g. actual original root occurrence≤3 so local pairing signs are all +, or a separately verified true local contraction to such a signed matching law). It must NOT be applied to raw root degree≥4 local fermionic signs without that extra verification. The earlier absolute-weight inequality remains available in that general case.

## 1. True uniform box positivity and log-derivative control

Let G be an actual finite row multigraph (parallel matching choices retain actual edge IDs), with ordinary signed matching partition

  H_G(w)=Σ_{actual matchings M} Π_(e in M) w_e,

where the base real weights w_e are the actual signed pair weights. Let s_e=|w_e|>0 (discard zeros), and consider all complex edge activities z_e with |z_e|≤s_e simultaneously, not just scalar interpolation. For every actual row vertex v and every actual neighbor r (there is at least one edge joining them), choose rational messages 0<a_(v|r)≤1 satisfying

  a_(v|r) + Σ_(e joining v to y, y≠r) s_e / a_(y|v) ≤1,

and for every v the strict full bound

  β_v = Σ_(e joining v to y) s_e / a_(y|v) <1.

Parallel actual edges counted individually, excluding a missing neighbor excludes all its edge IDs. Isolated vertices full sum0. This is the ordinary pair special case of C3's actual induced hypermatching cavity messages, but state the needed box property explicitly. All inequalities mechanically rational, no hidden sign independence.

For an actual vertex subset U, H_U sums matchings whose endpoints entirely in U, never shortens a removed edge. The exact deletion recursion is

  H_U = H_(U−v) + Σ_(e=v y⊂U) z_e H_(U−{v,y}).

Define R_U(v)=H_U/H_(U−v). By induction on smaller induced actual subsets (empty H=1), the denominator ratios R_(U−v)(y) are nonzero and have modulus at least a_(y|v), since v is actually absent. Thus

  |R_U(v)−1| ≤ Σ_(e=v y⊂U) s_e/a_(y|v) ≤β_v<1.

This gives all R nonzero and H_U nonzero. If an original neighbor r is absent from U, the corresponding sum excludes its incidences, yielding |R_U(v)|≥a_(v|r) by the conditioned inequality. This completes the simultaneous induction for the whole complex box. In particular for ANY real choice z_e∈[−s_e,+s_e], ratios are real and strictly positive, hence every H_U positive starting from empty. Define rational

  a0=min_v(1−β_v)>0,       b0=max_v(1+β_v).

All real ratios on all actual induced subsets lie in [a0,b0] (empty cases trivial). These constants do not require positivity of the individual signed weights.

For an actual edge e={u,v}, differentiating the matching polynomial with respect to its genuine activity z_e gives H_(G−{u,v}): every matching containing e corresponds bijectively to an arbitrary matching of those remaining vertices. This is true for distinct parallel edge IDs as well. Thus throughout the real box,

  ∂_(z_e) log H_G = H_(G−{u,v})/H_G
                  = 1 / [R_G(u) R_(G−u)(v)]
                  ∈ [1/b0², 1/a0²].                                   (1)

This is a **uniform actual positive log-derivative** statement under a verified signed cavity certificate. It directly controls destructive vs constructive sign twists, rather than passing to absolute matching law.

## 2. Actual codeword twists and signed coordinate domination

Use the actual crossing polar completion B (fixed global/local root order and allowed shared-endpoint entries), code C=im_GF2 B of dimension r. In the exact estimator variance Parseval formula for ordinary signed matching,

  V = Σ_{ell∈C} (H_G(w·(−1)^ell)/H_G(w))².

Every twist H positive on the above box. For a fixed codeword ell change each selected edge activity linearly from w_e to −w_e by w_e(τ)=(1−2τ)w_e, τ∈[0,1], leaving others fixed. This entire path stays in the certified box. Integrate (1); positive base edges give decreases, negative base edges increases. Write E_+={e:w_e>0} and E_-={e:w_e<0}. Then

  log[H(w·(−1)^ell)/H(w)]
   ≤ −Σ_(j∈E_+) c_j^+ ell_j + Σ_(e∈E_-) c_e^- ell_e,                 (2)
  
  c_j^+=2s_j/b0²,    c_e^-=2s_e/a0².

All coefficients explicit rational. This is a *signed* weighted codeword bound, not replacing the true H by Z_abs.

Compute an actual r×p binary generator matrix G_C of the code; let g_e be its column vector. Every ell∈C is ell_e=g_e·b for some free parameter b. For a negative edge e, suppose an actual verified representation as sum of positive coordinate columns,

  g_e = Σ_(j in R) g_j over GF2,    R⊆E_+.

Then for every codeword its 0/1 values obey the ordinary integer inequality ell_e≤Σ_(j in R) ell_j, because ell_e is their XOR. If g_e=0 the empty representation is valid, and that negative edge never twisted. For each e one may provide several verified representations R and choose rational convex multipliers θ_(e,R)≥0 summing to1. The same inequality remains valid for the averaged upper cost.

Define residual positive-coordinate capacities

  b_j = c_j^+ − Σ_(e∈E_-) c_e^- Σ_(R contains j) θ_(e,R).

Require every b_j≥0. For negative coordinates define b_e=0. Each representation is checked by actual binary column sum; no assumption about unknown target, linear independence of source literals, or sign ratio. Then (2) yields the direct actual signed twist decay

  0 < H(w·(−1)^ell)/H(w) ≤ exp(−Σ_(j∈E_+) b_j ell_j)
  for every ell∈C.                                                      (3)

In particular this can succeed even if the ordinary absolute sum Z_abs/H is exponentially large. It exploits actual sign cancellations already guaranteed by cavity positivity, not a false claim that all local h_c are termwise nonnegative.

Representation acquisition scope: Gaussian elimination gives one arbitrary actual representation whenever a negative column lies in positive span; duplicates give singletons, zero column gives empty. One may enumerate subsets of bounded size k, or use supplied structural representations, retaining only verified ones. Finding all short binary representations or an optimal one is not claimed polynomial generally. With explicit finite representation banks (polynomial size, or a stated parameter), the remaining continuous choice is efficiently solvable below.

## 3. Coupled signed capacities and weighted information-base packing

An actual information basis J of the code is a size-r independent column set of G_C, equivalently ell→ell_J is a bijection onto GF2^r. Use bases entirely on E_+ (negative residual capacities zero). If no such basis exists, this sufficient certificate cannot reach full collision exponent; report UNKNOWN. Choose fractional basis multipliers γ_J≥0 such that for every actual positive edge j,

  Σ_(J contains j) γ_J ≤ b_j,
  T0=Σ_J γ_J.

By the prior Hölder/info-set proof, summing (3) squared over the actual code gives

  V ≤ Σ_(ell∈C) exp(−2Σ_j b_j ell_j) ≤ (1+exp(−2 T0))^r.             (4)

Explicitly for T0>0 apply Hölder with reciprocal exponents γ_J/T0 to the factors exp(−2 γ_J wt(ell_J)); each resulting inner sum is exactly (1+exp(−2T0))^r by the bijective information projection. This is a **direct signed** variance certificate, no prefactor Z_abs²/H². A verified T0≥.5 ln(r+1)+constant gives bounded relative second moment even r grows; the prior independent-character sampling/median amplification then estimates the actual partition. For positive t at a source gap threshold, such uniform certified bounds would yield the corresponding randomized gap algorithm, not asserted on all sources.

One can mechanically optimize representation allocation and basis packing jointly, with an exact rational LP for a finite verified representation bank. Variables θ for each negative edge's convex representation mixture, and nonnegative γ_J for information bases. Objective max Σγ_J. Require Σ_R θ_(e,R)=1 for every negative e and, at every positive j,

  Σ_(J contains j) γ_J
   + Σ_(e negative) c_e^- Σ_(R contains j) θ_(e,R) ≤ c_j^+.

All data actual rational. For exponentially many basis columns, the dual separation for their constraints is minimum-weight independent size-r column basis on E_+, solved by linear matroid greedy (nonnegative weights dual of capacity inequalities). Other representation constraints in dual explicitly finite and checked directly. Standard exact rational separation/optimization (or finite-column formulation when feasible) obtains optimum and a sparse certificate with polynomial bit bounds for explicit representation-bank size. A concrete exhibited feasible mixture/packing suffices and can be checked by elementary actual column sums/independence/capacities without invoking any numerical optimizer. No universal feasibility or high T0 promise; representation banks offered may be inadequate even if some other signs allow good variance.

## 4. Active negative syndrome directions: strict actual connected high-rank control

Use the actual twin-chord first-endpoint path/pendant source construction of the earlier lowvariance note (proper OR3, max occurrence2, full uniform witness, t=0). Fix even r≥2 groups, each containing L=P_++1 main edges (use P_+≥50). To avoid confusion P_+ is the number of positive main edges in each group, not endpoint incidence matrix. Source rows m=2rL, vars n=4rL+1, all actual root variables are edge-root occurrence2 or private leaf occurrence1.

Each group has P_+ positive main edges (both endpoint literal signs positive) and **one negative main edge** (sign positive at its first row, negative at its second row). Choose every connector edge negative (opposite signs on its two endpoint occurrences), all unique leaves positive. Actual source remains YES: set every main root true (positive literal at all first rows), every first row then true, and set the two private leaf variables at each second row true, so also second rows. This does not supply any target to the partition estimator. All proper actual degree/count properties, connectedness, and row order are unchanged. Every actual pair-edge absolute weight at t=0 is 1/9, not a tiny discarded entry. Every root local pairing sign is + because occurrence≤2.

As previously proved, the actual polar completion has rank r, with image code consisting of one group parity-coordinate replicated on every main edge of that group, connector coordinates zero. Thus each negative main edge has a **nonzero** actual generator column equal to every positive main twin in its same group. Negative connectors have zero columns, hence never twisted. This is strictly beyond a construction where all negative edges lay in the radical.

The actual row-pair graph max degree 3, each neighbor edge activity≤1/9. Choose cavity messages a_(v|r)=1/2. Excluding any one actual neighbor leaves at most two edge incidences, so conditioned requirement ≤1/2+2(1/9)/(1/2)=17/18<1. Full β≤3(1/9)/(1/2)=2/3, hence may safely use common a0=1/3, b0=5/3. These constants are conservative for endpoint/degree1 rows. Thus for each positive edge c^+=2(1/9)/(25/9)=2/25, each negative cost c^-=2(1/9)/(1/9)=2.

For the one negative main per group, use its P_+ singleton representations by the positive twins, each convex weight1/P_+. This allocates cost2/P_+ to each positive main, leaving residual b=2/25−2/P_+≥.04 for P_+≥50. Negative connectors use empty representations, allocate zero. Choose the P_+ disjoint actual information bases each containing one positive main of every group; their actual columns are the r independent group directions. Give each packing weight b. Thus T0=P_+ b=(2/25)P_+−2. Formula (4) proves

  V ≤ [1+exp(−2((2/25)P_+−2))]^r.

Take P_+=ceil(C ln(r+1)) with a sufficiently large fixed C (e.g. C>25/4 and large-r ensuring P_+≥50). Then V→1 although rank r=Θ(n/log n), and negative edge activity exists both inside and outside the code directions. This is a precisely quantified verified signed mechanical certificate, not merely a favorable random sample of an estimator.

In fact the ordinary absolute sign ratio is still exponentially large. Cavity monotonicity (1) says that replacing the one negative main in each group by a positive main increases H, while retaining all negative connectors. The resulting H is the earlier all-positive-main/negative-connector path partition whose Z_abs/H grows exponentially in the number of first vertices (negative path transfer root .9 vs positive >1), as proved in the preceding signed-path note. The absolute matching sum is identical for the present and that modified base (same magnitudes). Thus the present Z_abs/H is at least that exponential ratio. The variance bound (4) truly bypasses this old absolute-sign obstruction, even with active negative main twists, using actual code-coordinate domination and log-derivative positivity. All source variables/clauses genuine, uniform witnesses; easy family, not arbitrary source hardness.

## 5. Honest frontier

The mechanical certificate consists of actual local cavity inequalities for a signed partition, actual GF2 column representations for negative twists, and actual weighted information-base packing. It can work even when rank grows and absolute sign cancellation severe. It admits related geometries without literal twin columns if negative coordinates have verified few-positive XOR representations. Its main limitations are exactly the signed matching/cavity scope and possible lack of positive-column spanning, capacity margin, or packing; arbitrary hard source correction can violate all of them. A high-degree source may require genuine local fermionic contraction as a separate step (as in our balanced degree5 main-star/ring work), not a false ordinary-matching derivative. No generic favorable sign dominance or polynomial/quasi-polynomial SAT solver proved.
