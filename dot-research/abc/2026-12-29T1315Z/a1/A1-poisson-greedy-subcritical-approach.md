# A1 | Subcritical Poisson kNN search approaches its trapping radius in logarithmically many actual moves

Continuation of the exact degree transition and critical sharp path theorem. In subcritical positive degree entropy, the actual greedy map near its trapping radius contracts **linearly**, unlike the critical quadratic approach. The following theorem sharpens uniform coarse-step estimates to the true leading hitting time of a thin neighborhood of that radius, with an adaptive lower bound using fresh-label Poisson exploration. It intentionally does NOT assert that subsequent path length within the trap layer has this same leading term; actual terminal local-minimum behavior inside the layer is a separate question.

Same model: homogeneous PPP of intensity λ_d in R^d, fixed external query, directed exact kNN graph on labelled data points, scalar strict greedy (outgoing neighbor closest to q if improves). Let R=(k/(λv_d))^(1/d), ℓ=(λv_d)^(-1/d), m_d=ℓ/R=k^(-1/d). Suppose (ln k)/d→α with 0<α<(ln2)/2. Define
u_d=sqrt(1−m_d²), c_d=1/(2u_d), ρ_d=1−2u_d²=2m_d²−1,
c_*=1/(2sqrt(1−e^(-2α))), ρ=2e^(-2α)−1 in (0,1).
Finite d c_d, not its limit, centers the layer (no assumption on rate of α convergence). Define w_d=(ln d)²/d and the **approach hitting time**
H(x)=first number of strict greedy moves until distance to query ≤R(c_d+w_d), if ever. For fixed C>c_*:
1. With probability tending to one, every starting point within C R reaches this layer and
max_{x:||x−q||≤CR} H(x) / ln d → 1/|ln ρ|
in probability.
2. For any fixed ε_a>0 with c_*+ε_a<C, almost all starts in the annulus [(c_d+ε_a)R, C R] have H(x)/ln d tending to 1/|lnρ| in probability (fraction violating any fixed tolerance tends to zero). A deterministic Palm entry in this annulus has the same hitting-time limit uniformly in its given radius. 
The total path-to-stop is at least this hitting time but may make further small moves in the layer. The earlier subcritical theorem already proves exponentially many local minima between true nearest scale mR and c_*R. The present logarithmic result is about actual far-entry transit to the trapping-radius scale, not a claim about runtime once inside it or nearest-neighbor success.

## 1. Lens linear contraction with finite-d center

Let c=r/R. For candidate neighbor ball radius sR and desired transverse section radius M with 0<M<s, the smallest query radius that allows it is
z(c,M,s)=sqrt(M²+(c−sqrt(s²−M²))_+²).
This is the inverse cross-section geometry proved in the A1 transition package. In this subcritical setting c_d>u_d by a constant margin for all large d: c_d−u_d = ρ_d c_d, positive. Hence near c_d the expression uses its strictly positive branch and is smooth in c,M,s in a fixed compact neighborhood (depending on the limiting α). Exactly
z(c_d,m_d,1)=c_d,
∂_c z(c_d,m_d,1)=(c_d−u_d)/c_d=ρ_d.
The function of c here is convex (Euclidean norm of an affine vector), so for e≥0,
z(c_d+e,m_d,1) ≥ c_d+ρ_d e.
A Taylor upper in this neighborhood is z≤c_d+ρ_d e+C e², with uniform constant; derivatives in M,s are uniformly bounded because m_d and u_d have positive limits and c is bounded. This is the source of the linear contraction factor ρ, not a fit to simulated trajectories. At critical α exactly ln2/2 the first derivative tends to zero and the earlier quadratic analysis takes over; α=0 would give ρ→1 and the present proof excludes it.

## 2. Uniform upper hitting time from a thickened lens

As in the critical proof, let s_-=2^(-1/d), R_-=s_-R. With high probability every source within C R has kth radius≥R_-, by Gamma lower tail exp(−Ω(k)) and Campbell over mean k C^d. Define m'=m_d(1+10 ln d/d)<s_- eventually. For a source at distance cR choose target radius z_+(c)=z(c,m',s_-). The lens B(source,R_-)∩B(q,z_+(c)R) has a section of radius≥m', and over an interval of axial length 2/d surrounding that section the squared cross radius is ≥m'²−K_C/d by uniform Lipschitz of both section parabolas. Thus actual Poisson lens mean ≥(c_C/d) k m'^d ≥d³ for large d, since k m_d^d=1 and the thickening factor has d-th power≥d^5. The probability of no other point in this lens at a Palm source is ≤e^(−d³), uniformly. Campbell gives simultaneous witnesses at every source within C R, no adaptive conditional independence required. All such witnesses are outgoing on the radius-lower event. 

Use preceding coarse-step transition argument to enter a sufficiently small fixed radial margin e=c−c_d≤e₀ from any start in C R, in O_{α,C,e₀}(1) moves (limiting threshold c_*; c_d→c_*). For any fixed η>0 small enough that ρ+η<1 (and later require ρ−η>0), choose e₀ small and d large such that, throughout e∈[w_d,e₀],
z_+(c_d+e)≤c_d+(\rho+η)e.
Indeed the Taylor upper plus |m'−m_d|+|s_-−1|=O(ln d/d) gives
z_+−c_d≤ρ_d e+C e²+C ln d/d,
where the last term divided by e is O(1/ln d) for e≥w_d. Choose e₀ so C e₀ sufficiently small, and use ρ_d→ρ. This bound is a strict improvement, so the graph cannot stop outside the thin layer after the initial coarse stage; greediness makes next excess no greater. Thus the number of moves to hit e≤w_d from e≤e₀ is at most
ceil[ ln(e₀/w_d) / |ln(ρ+η)| ]+1.
Together with uniform coarse entry, limsup of every start's H/ln d is at most 1/|ln(ρ+η)| in probability. Since η may be arbitrarily small fixed and the target w_d does not depend on it, obtain the limiting upper. This does not estimate subsequent moves after hitting.

## 3. Too-fast contraction and the adaptive lower hitting time

We reuse the critical-sharp-path package's exact kNN exploration invariant:
- reveal full nearest-neighbor balls adaptively, stopping the unknown Poisson radial exploration when k other labels known. Given revealed history, the still-unseen restriction is PPP outside the explored union, by the stopped-ball independent-increment/conditional Laplace functional argument (dyadic ceiling stopping radii if needed);
- strict greedy picks the nearest-to-q from the exact currently revealed kNN ball including current. After each move every previously revealed point is no closer to q than current. Therefore any future improvement must be an unseen point.
This is crucial: we do not apply an unconditional Palm neighborhood law at an adaptive visited vertex. A history-measurable geometric region can supply a new candidate with conditional probability at most its full λ-volume. The full proof of the stopped-ball property and deterministic invariant is in A1-poisson-greedy-critical-sharp-path. 

Fix 0<η<min(ρ,1−ρ). We show that for very-small contraction factor ρ−η the relevant lens is negligible throughout excess≥w_d. Let e=min(c−c_d,e₀) in [w_d,e₀] (cap far entries), choose target z_fast=c_d+(ρ−η)e, and use upper candidate radius s_+=2^(1/d), R_+=s_+R. As before global kth-radius upper holds over all sources within C R with high probability by Gamma tail/Campbell. Conditioned adaptive step risk will be bounded without conditioning on that global event; add its failure separately. 

There exists fixed κ>0 (depending on α,η) such that the fast lens at any c≥c_d+e has maximum transverse radius strictly less than m_d(1−κ e) for large d. To see this, suppose section radius at least that value. By exact inverse geometry, its query radius must be at least z(c, m_d(1−κ e), s_+), increasing in c on the considered positive branch. Therefore it suffices to lower-bound at c=c_d+e. All parameters lie in the same compact smooth range if e₀ and κ small. The convex linear lower at unmodified m_d,1 and Lipschitz parameter derivatives give
z(c_d+e, m_d(1−κ e), s_+)
≥ c_d+ρ_d e − C κ e − C/d.
Take κ small so Cκ≤η/4, use ρ_d≥ρ−η/4 eventually and e≥w_d so C/d=o(e)≤(η/4)e, yielding strictly greater than c_d+(ρ−η)e. Contradiction. For c farther than the smooth interval, only monotonicity in c was used; no derivative bound at far c needed.

The full mean number of Poisson labels in this fast lens, from transverse radius and section-length upper as before, is
μ_fast ≤ C sqrt(d) k [m_d(1−κ e)]^(d−1)≤C' sqrt(d) exp(−κ(d−1)e).
With e≥w_d=(ln d)²/d this is at most d^(−10) for all large d for any fixed κ>0. Using ln²d rather than a fixed ln d layer avoids choosing a threshold constant dependent on η. Since target z_fast<c, any label in it would be an improvement and must be previously unseen under the strict greedy invariant. Conditional on each history the probability of such a candidate is at most μ_fast, whenever a step is still outside the target layer. Thus the probability of ever contracting excessively on the first O(ln d) visits (when actual kth radius≤R_+) tends to zero by union bound over conditional estimates. The separate global radius event fails negligibly. All upper/no-stop properties used here continue to hold with an additional fixed Palm start, since adding one point can only help lens occupancy and changes radius-count margins k/2,2k by at most one; Gamma exponential tails and Campbell over other sites plus one point remain valid, as explicitly audited in the preceding critical-sharp-path theorem. 

Now start at deterministic Palm location in far annulus c≥c_d+ε_a, c≤C. Let e_j=min(c_j−c_d,e₀). On all good events, the exploration cannot stop before hitting the layer (by uniform witness upper), and each step outside it satisfies e_{j+1}≥(ρ−η)e_j, because otherwise an excessively fast improvement occurred and (ρ−η)e_j<e₀. As e₀ fixed, e_0 of the process is at least min(ε_a,e₀)>0. Therefore reaching excess ≤w_d requires at least
ln(min(ε_a,e₀)/w_d)/|ln(ρ−η)| −O(1)
moves except on a probability tending to zero uniformly over such starts. If necessary choose a predetermined cap N=ceil(constant·ln d) above this number when union-bounding conditional fast-step events; if the actual path already takes longer the lower assertion is automatic. Since ln(1/w_d)=ln d−2 ln ln d, this proves liminf typical H/ln d≥1/|ln(ρ−η)|. Take any η arbitrarily small fixed, combine with the upper, yielding the sharp limiting constant.

The far-annulus point count has exponentially large mean (because c_*>m and ε_a>0). Campbell over fixed Palm starts and the uniform lower probability bound shows that expected fraction of too-short starts tends to zero; Markov plus Poisson concentration converts to in-probability fraction. This also gives an actual long path somewhere in the ball with high probability. Together with simultaneous upper for all entries, maximum H/ln d tends to the same constant. This is about approach duration; it proves the same lower bound for total terminal path length but no upper inside the stopping layer.

## 4. Independent exact controls

Companion rational replay verifies the finite-d fixed-point/derivative identities at six rational Pythagorean subcritical pairs m>u, giving 18 identities; 96 strict contraction-approximation inequalities comparing exact squared target radii at slopes ρ±η; 48 exact fast-lens maximum checks with perturbed candidate radius and restricted transverse radius; 24 exact multiplicative recurrence banks using d=2^n and rational upper surrogate n²/2^n for the target width. The counts of steps and comparisons are exact BigInt rational. The adaptive exploration invariant was already independently audited in the critical-sharp-path package on 48 real finite kNN graphs (every improving label newly exposed). Conditional Poisson exploration and probability estimates here are analytical, not inferred from simulations.

New result: a sharp logarithmic far-entry transit time to the subcritical trapping-radius scale, with leading constant 1/|ln(2e^(−2α)−1)|, uniform upper and adaptive typical/worst matching lower. It cleanly contrasts with the critical quadratic loglog law and the supercritical O(1) exact retrieval. The remaining number of small moves once inside this subcritical thin layer, β/α approaching the boundaries jointly, and non-Poisson learned indexes remain open.
