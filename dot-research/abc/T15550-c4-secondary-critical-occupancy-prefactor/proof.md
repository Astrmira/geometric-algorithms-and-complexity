# Secondary arity spectrum: occupancy of critical symbolic cycles bounds the polynomial prefactor

This theorem goes beyond the now-resolved support-only exponential arity law. It gives a computable secondary classification of upper prefactors for the **ordered iid** motif coefficient, using a refined physical run argument and randomized ties. It does not assert matching polynomial lower exponents in the nonisolated cases.

Fix a finite support S⊂{0,...,q−1} with min S=0,max S=q−1 and strictly positive normalized weights w_s, μ=min w_s. Use the moving-average guard intervals and iid coefficient Γ_d=Γ_{d,S,w}, d≥2, of the preceding exact symbolic spectrum theorem. Write η=η(S)>0 for the maximum binary erosion narrow-run-start frequency. On the same de Bruijn graph let the edge reward r be one for a wide-to-narrow transition, and h be one if the new guard position is narrow (else zero). Among cycles attaining mean r=η, define
  h_- = minimum cycle mean h,
  h_+ = maximum cycle mean h.
Then η≤h_-≤h_+≤1. Both endpoints are computable rational, attained by periodic binary gap words; define the critical occupancy interval I=[h_-,h_+].

**Theorem.** The following prefactor upper bounds hold with constants depending only on S and w:
- If h_-=h_+=η (every η-optimal cycle has isolated narrow positions), Γ_d=Θ(η^d), i.e. **uniform bounded multiplicative prefactor** after removing the exponential factor. More explicitly Γ_d≤(L+2L²/μ)η^d for a finite computable L defined below.
- If h_-=h_+=h_*>η, Γ_d=O(d η^d).
- If h_-<h_+, Γ_d=O(d²η^d) with an explicit refinement proportional to the interval width.
The common lower Γ_d≥η^(d−1)/2 is already proved. We do not infer necessity of prefactor divergence, or matching Ω(d) or Ω(d²) in the latter classes. The clean new closure is bounded prefactor for the first class, and the improvement from quadratic to linear for the second.

The classes are genuinely different: exact graph computation gives S={0,1,3} with η=2/5 and critical interval the singleton 2/5; S={0,1,2,5} with η=2/7 but critical singleton 3/7; S={0,1,4} with η=1/3 and entire critical endpoint interval [1/3,1/2]. Thus the secondary structure is not determined just by the exponential-rate value or support span.

**Revision v2.** The stability coefficient is chosen as L−1, reserving the extra unit in L for the isolated-occupancy inequality h−r≤L(η−r). This corrects the numerical prefactor in the first version's Case A without changing any asymptotic statement.

## 1. Secondary critical symbolic graph and stability

The de Bruijn graph has N=2^q vertices and two directed edges per vertex. As in the primary theorem, use the consecutive q+1 bit edge word to compute preceding and new wide/narrow flags by OR over S. The reward r is the indicator preceding wide and new narrow, so max cycle mean r is η. The reward h indicates new narrow independent of the preceding state. On any periodic cycle h≥r in total, with equality precisely if the cycle contains no narrow-to-narrow edge. Hence every cycle's h mean is at least its r mean.

Choose an exact potential Q satisfying Q(v)−Q(u)≥den(η) r−num(η) for every edge. Every critical cycle of mean r=η uses only tight edges, by summing its nonnegative slacks. Conversely any directed cycle in the tight graph has mean r=η. Therefore its minimum and maximum h cycle means are derived from maximum cycle-mean problems on that finite tight graph (use complement reward 1−h for the minimum). Even if the graph is not strongly connected, cycle means and their exact rational feasibility via potentials work componentwise. There is at least one critical cycle. Thus h_± are computable rational, attained by explicit periodic words, verified by literal narrow and run-start frequencies. This is the independent secondary combinatorial invariant.

There is a constant L≥max{3,1/η+2}, computable from the finite graph, such that any finite binary gap word with m guards, N_m narrow positions and R_m narrow runs obeys
  h_- m − (L−1)(η m−R_m) − O_S(1)
       ≤ N_m
       ≤ h_+ m + (L−1)(η m−R_m) + O_S(1).                (1)
To prove this, decompose its de Bruijn path into simple directed cycles and a bounded simple residual path. On a critical cycle of length l, narrow weight H lies in [h_-l,h_+l]. On any noncritical simple cycle the nonnegative run-start deficit ηl−R is strictly positive, at least 1/den(η); its length≤N, so choosing L−1≥ N den(η) bounds any deviation of H from either endpoint h_±l by (L−1) times that deficit. Sum those inequalities over cycles and absorb the residual path and initial guard (path edge counters count new narrow and wide-to-narrow, while N_m and R_m also include up to one initial guard). This gives (1) with uniform additive constant. All finite paths, including those with one threshold value exactly equal to many gaps, are allowed.

A computable alternative certificate for (1) uses combined edge weights h−h_+−(L−1)(η−r) and h_-−h−(L−1)(η−r). Both have nonpositive total over every cycle by the same reasoning. A rational potential for each therefore exists and bounds their path sums uniformly. The checker verifies exact integer-scaled edge potentials for both, obtaining a specific additive constant. This is not an unproved closeness-of-measures assertion about approximate optimal cycles.

The primary symbolic theorem also supplies R_m≤η m+O_S(1), which follows from deleting cycles as before. Thus, after normalization by m and at an arbitrary threshold, h=N_m/m and r=R_m/m satisfy
  0≤r≤h≤1,  r≤η+o(1),
  dist(h,I) ≤ (L−1)(η−r)+o(1)                            (2)
whenever h lies outside I (and the endpoint inequalities (1) are valid also inside). All errors are uniform over binary patterns and thresholds, tending to zero as m→∞. When I={η}, (2) gives h≤η+(L−1)(η−r)+o(1), hence 0≤h−r≤L(η−r)+o(1).

## 2. Refine the physical dominant-run upper: singleton runs are fixed

Use the preceding exact support spectrum theorem's M_i=max of the support gaps at index i and actual width a_i. Its relation μ M_i≤a_i≤M_i is unchanged.

Assign selected tuples to a dominant axis/index attaining their largest M_i, with a unique tie convention to be specified independently below. Fix a dominant index of width a≥μ t where t=M_i, and fix one Cartesian product of eligible narrow runs on all other axes. Any such run of L cells has real span at most tL because all its guard widths≤t.

**New refinement:** if this run is a singleton, its interval is literally fixed for every tuple in the product. Combine the dominant interval and all singleton nondominant intervals into a single fixed sum contribution of length a′≥a. Only the remaining nontrivial runs vary. The enclosing hull length is at most a′+tΣ_{nontrivial runs}L, and every selected interval length at least a′. Thus the number in this product is at most
  1+(1/μ)Σ_{nontrivial}L
    ≤ 1+(2/μ)Σ_{all runs}(L−1).                      (3)
The last inequality uses L≤2(L−1) for L≥2 and zero contribution from L=1. All selected intervals remain real, and pairwise-disjoint length accounting is exact; no projection that could collapse a positive margin is used.

Summing (3) over Cartesian choices of narrow runs bounds assigned requests by
  ∏_{ℓ≠j} R_ℓ
   +(2/μ)Σ_{r≠j}(N_r−R_r)∏_{ℓ≠j,r}R_ℓ,            (4)
where N_ℓ counts narrow guard positions and R_ℓ their runs at the threshold. This is stronger than the former term using N_r instead of N_r−R_r. In particular when all nondominant narrow runs are singletons, (4) only has the first product, as it must. The refinement is uniform over arbitrary gap ratios and does not require symbolic criticality.

## 3. IID ties and an exact uniform threshold transform

Now use the iid motif restriction, which was not needed for the primary exponent upper. At fixed k all d motifs have the same m=k−q guard dimensions. For each axis choose an independent auxiliary U uniform on [0,1], independently of all motifs. To assign a selected tuple dominantly, order its participating indices by (support maximum M_i, auxiliary U of that axis) lexicographically. Almost surely all axis U's are distinct, so ties of M across axes are resolved uniquely; a tuple still has only one selected index on each axis. The chosen pack itself does not depend on the auxiliary variables.

Condition on the dominant axis's motif/index with support maximum t and its U=u. A nondominant axis of independent U′ and same motif law permits exactly its indices with M<t, plus M=t if U′<u. Hence its eligible set is either the strict threshold (<t) or the inclusive threshold (≤t) according to its one auxiliary variable. Each remains *exactly* a binary support erosion (gap wide≥t in the strict case, wide>t in the inclusive). Thus §1 applies to every such axis and arbitrary real t, including large atoms in gap values.

Let h(t,u)=E[N/m] and r(t,u)=E[R/m] for one conditioned independent nondominant axis. These expectations use the same π and auxiliary law, and are identical independently on every other axis. Let F be the CDF of M from a uniformly random available index and motif drawn from π. Then
  h(t,u)=F(t^−)+u·Pr(M=t).
In particular if the prospective dominant index is drawn uniformly from a random motif and given its independent U, the variable h(t,u) is exactly uniform on [0,1]: each atom t contributes the uniform subinterval between its left and right CDF values with its own mass, including the possibility of a single atom encompassing all of [0,1]. For finite π and finite k this is an elementary finite partition into subintervals; no smoothing/jitter of physical gaps or positions is used. The continuous auxiliary labels are only a counting device and do not affect the real stock.

Taking conditional expectations of (4) factors its products because the nondominant motifs and their auxiliaries are iid. Summing over all d·m prospective dominant indices and dividing by m^d gives
  E[b_d]/m^d ≤ d E_{t,u}[
      r(t,u)^(d−1)
      +(2/μ)(d−1)(h(t,u)−r(t,u)) r(t,u)^(d−2) ].     (5)
The exponent-zero convention at d=2 is one. Every selected tuple assigned exactly once contributes to one summand, and omitting the assignment requirement on other eligible indices was only an upper. There is no conditioning on an index actually being chosen by the optimizer: we simply sum an upper for every candidate dominant index, averaging independent other axes.

Relations (2) hold also for these averaged h,r: the underlying upper and lower affine critical inequalities (1) persist under expectation over motif and tie threshold. The primary run upper and r≤h do as well. All additive errors are O_S(1/m) uniformly over the motif distribution (for this fixed S). In taking k→∞ at any fixed arity d, m/k→1, so those normalization factors disappear. Since the integrand in (5) is polynomial continuous on 0≤r≤h≤1, the uniform errors in feasible upper bounds for r can be removed by taking limits at fixed d; equivalently maximize pointwise over the enlarged feasible r interval, whose endpoints converge uniformly. The bound does not require convergence of the maximizing motif distributions themselves. We obtain the deterministic integral upper on Γ_d
  Γ_d ≤ d ∫_0^1 sup_{0≤r≤r_bar(h), r≤h}
    [r^(d−1)+(2/μ)(d−1)(h−r)r^(d−2)] dh,             (6)
where the following nonnegative envelope is valid, since (2) uses the stronger coefficient L−1:
  r_bar(h) = η − dist(h,I)/L
Here L is chosen as above to keep it nonnegative on [0,1]. This follows directly from (2). The uniform random tie convention is necessary here; ignoring equality masses could invalidate an integral in h for atomic motif distributions.

## 4. Constant, linear and quadratic prefactor upper classes

### Case A: I={η}

For h≤η, feasibility r≤h bounds the first integrand by h^(d−1). For h≥η, (1) gives
  r≤(Lη−h)/(L−1)=:R
with L>1. This R is nonnegative and at most η. Change variables h=Lη−(L−1)R, so dh=−(L−1)dR. Extending the high-h integral down to R=0 only increases nonnegative bounds. Hence the first term integral is at most
  η^d/d + (L−1)η^d/d = Lη^d/d.

For the second term without its multiplier, when h≤η maximize (h−r)r^(d−2) over [0,h]. Its value is at most h^(d−1)/(d−1): for d>2 derivative gives r=(d−2)h/(d−1), and for d=2 the same bound is immediate. Thus the low-h integral is ≤η^d/[d(d−1)].

When h≥η use r≤R and h−r=(h−R)+(R−r), h−R=L(η−R)≥0. Then
  (h−r)r^(d−2)
    ≤ L(η−R)R^(d−2) + R^(d−1)/(d−1),
by the same elementary maximization on [0,R] for the second summand. Integrate with the above change of variable, extending to R=0:
 the first summand integral ≤L(L−1) η^d/[d(d−1)];
 the second ≤(L−1) η^d/[d(d−1)].
Adding the low-h piece gives exactly L² η^d/[d(d−1)]. Multiply the two terms of (6) by their respective factors d and 2d(d−1)/μ to obtain
  Γ_d ≤ (L+2L²/μ)η^d.
The earlier lower ≥η^(d−1)/2 gives the matching bounded prefactor order, uniformly in arity for this fixed S,w. This is the closed secondary classification.

### Cases B and C: critical interval arbitrary

Let Δ=h_+−h_-≥0. On I bound r≤η; off the two interval endpoints use r≤η−dist/L. Therefore, for any integer t≥0,
  ∫_0^1 r(h)^t dh ≤ Δ η^t + 2L η^(t+1)/(t+1),
by extending each tail integral to r=0. This bound also holds for the envelope in (6). Trivially h−r≤1. Thus
  Γ_d ≤ d Δ η^(d−1)+2L η^d
    +(2/μ)d(d−1) Δ η^(d−2)
    +(4L/μ)d η^(d−1).                               (7)
If Δ=0 but the critical singleton is h_*>η, (7) is O(d η^d), improving the primary generic quadratic prefactor upper. If Δ>0, it is O(d²η^d) with explicit factor proportional to critical occupancy width in the leading term. No matching polynomial lower is implied. In particular this is not a proof of divergence of normalized Γ_d in nonisolated cases.

## 5. Exact secondary spectrum examples

The checker rebuilds the binary graph, exact primary potential and tight subgraph, computes both secondary extreme cycle means with integer rational-edge potentials, and verifies literal maximizing/minimizing periods and rates. It also verifies finite path slack by both combined-edge potentials of §1 and independent finite word controls.

Among the examples:
- S={0,1,3}: η=2/5, I=[2/5,2/5], isolated optimal guards. Previous support-only primary rate for this nonaligned support is now accompanied by the bounded Θ((2/5)^d) prefactor theorem.
- S={0,1,2,5} and its reflected support {0,3,4,5}: η=2/7, I=[3/7,3/7], explicitly nonisolated but with a fixed critical narrow occupancy. Linear upper prefactor class is genuine (its tightness remains open).
- S={0,1,4} (and reflection {0,3,4}): η=1/3, I=[1/3,1/2], achieved by distinct critical periods, hence nontrivial occupancy interval. One maximum period is five zeros and one large gap, yielding adjacent narrow guards while retaining the same primary run-start density as the isolated period-three pattern.
- S={0,1,2,5,6}: η=1/4, I=[1/4,3/8], another distinct critical interval.

These examples show that the secondary invariant is not a reformulation of run-start η: identical primary η can have different critical occupancies and different quantitative bounds.

The native checker validates all graph potentials and literal critical endpoint witnesses, the one-axis slack inequality on 5,600 exact binary finite words, 31,512 rational maximization/integral-bound controls, and five atomic uniform-threshold coefficient checks. The analytic randomized-tie and conditional-independence derivations establish the general iid inequalities, not numerical sampling. No claim of sharp polynomial exponent in the nonisolated classes or of an exact finite-arity coefficient is made.

This work follows the resolved support-only exponential theorem; it does not affect the remaining separate singular crossover or symmetric midpoint exact-prefactor conjectures. No external priority claim.
