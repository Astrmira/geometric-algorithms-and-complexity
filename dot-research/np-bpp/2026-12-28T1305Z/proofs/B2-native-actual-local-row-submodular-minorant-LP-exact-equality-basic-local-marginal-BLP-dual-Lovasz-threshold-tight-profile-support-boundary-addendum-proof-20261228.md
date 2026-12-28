# Exact boundary: local signed submodular minorant LP equals ordinary local-marginal BLP

2026-12-28 C7. Honest correction/clarification of the immediately preceding actual row-energy minorant proof. Its lower mechanism is useful relative to the prior net Fourier residual-drop surrogate, but the optimized SINGLETON-ROW local minorant cone is precisely ordinary basic local-marginal LP (BLP) on the chosen actual parameter chart, NOT a stronger relaxation than BLP. Its maximal tight profile pruning also equals standard zero-optimal local support. Standard LP duality and Lovász threshold rounding credited. No new BLP algorithm claim.

## 1. Actual local scope BLP and modular dual

Let independent actual chart parameter bits b∈{0,1}^d, original odd-row actual count3 indicator tables delta_r:{0,1}^{U_r}→{0,1} for each actual physical row owner, as in mother. All profile values computed from actual affine readouts; true Q3=sum_r delta_r. Gauge complements simply relabel parameter bits and every corresponding local profile, so BLP value invariant under any such gauge.

Ordinary BLP: one probability vector μ_r(q) per actual row scope U_r, common marginal p_i∈[0,1] for each parameter bit:

    minimize sum_{r,q} delta_r(q) μ_r(q),
    μ_r(q)≥0, sum_q μ_r(q)=1,
    sum_{q:q_i=1} μ_r(q)=p_i for every i∈U_r.

Always feasible (any fixed full assignment yields consistent point laws), bounded rational explicit LP for measured scope tables. This uses singleton marginals, not higher overlap consistency, and no hidden global joint law. Let L its optimum (≥0).

By ordinary LP duality (or dualize consistency constraints while leaving row simplexes and p cube), dual choose arbitrary rational slopes beta_{ri} and row constants alpha_r satisfying

    alpha_r+sum_{i∈U_r} beta_{ri} q_i ≤ delta_r(q)  all local q.

Indeed Lagrangian of consistency gives row minimum alpha_r=min_q(delta_r(q)−sum beta_{ri}q_i), and common p term min_{p_i∈[0,1]} sum_r beta_{ri} p_i = min(0,sum_r beta_{ri}). Dual optimum is

    max_{alpha,beta} [sum_r alpha_r+sum_i min(0,sum_{r∋i} beta_{ri})] = L.       (1)

The row affine tables f_r(q)=alpha_r+sum beta q are SIGNED MODULAR minorants, therefore submodular. Their global sum F(b) is modular, exact min over independent binary b precisely expression (1). Thus modular subclass of preceding submodular minorant-max LP already achieves L. The explicit mother lower bound −N on row table values does not cut off this optimum: min F=L≥0, every local profile extends to full assignment, all other row f≤1, so each f_r≥−(N−1) automatically. LP dual solutions rational of polynomial bits since explicit finite rational LP.

## 2. No larger bound from local submodularity, exact equality

Take ANY feasible signed local submodular f_r≤delta_r (not necessarily modular), any feasible BLP laws μ_r and common marginal vector p. For each r, the Lovász extension of f_r on its local cube is convex (ordinary submodular theorem, also proved by sorted greedy affine max in earlier note). By Jensen/convexity,

    Lovasz(f_r)(p|_{U_r}) ≤ E_{q∼μ_r} f_r(q) ≤ E_{q∼μ_r} delta_r(q).

Let a COMMON uniform threshold T∈[0,1], and form one actual global independent-coordinate chart assignment b_i(T)=1[p_i≥T]. For each local scope this threshold distribution is its monotone chain distribution with given marginals, and exact expectation E_T f_r(b(T)|_{U_r})=Lovasz(f_r)(p|_{U_r}) by standard consecutive sorted difference formula, including signed table constants. Summing across actual row owners,

    min_b sum_r f_r(b|_{U_r})
      ≤ E_T sum_r f_r(b(T)|_{U_r})
      = sum_r Lovasz(f_r)(p|scope)
      ≤ sum_{r,q} delta_r(q) μ_r(q).

In particular use optimal BLP laws to bound every local submodular minorant's minimum by L. Combined with modular dual lower (1), optimized singleton-row submodular minorant bound EXACTLY L. This also proves optimizing over gauges cannot improve the lower value because BLP invariant to bit complements. The same argument holds if rows pregrouped into disjoint owned factors with explicit summed tables and each factor individually minorant-submodular; it equals BLP for THOSE factor scopes, which may be a different (stronger) relaxation. No higher-consistency guarantee from singleton proof.

Thus prior strictly positive modular certificate for K=5 frustrated pair triangle source indeed is a genuine actual BLP/row-energy lower certificate and succeeds where ALL fixed-gauge net Fourier residual-dropping lower bounds fail. It is NOT evidence this local submodular cone beats ordinary BLP. The strict native proof and allword legal fixedgap lower remain valid; only method-class comparison clarified. A globally submodular SUM arising through cancellation of individually non-submodular local terms need not obey the per-factor Lovász inequality and is outside this local cone; no blanket equality claim for it.

## 3. Tight support pruning is exactly BLP zero-optimum support

Suppose L=0 (otherwise BLP already proves chart NO). Let O be the zero-cost optimal face of BLP. Every μ in O supports only delta_r(q)=0 profiles because cost nonnegative. Let f_r be any signed local submodular minorants with F(b)=sum f_r(b|scope)≥0 for every global b, as in tight m=0 cone. Let G_r(q)=delta_r(q)−f_r(q)≥0.

First, every profile with μ_r(q)>0 in ANY μ∈O has G_r(q)=0 for EVERY such minorant family. Indeed common threshold argument above gives

    0 ≤ E_T F(b(T)) ≤ sum_r E_{μ_r} f_r ≤ sum_r E_{μ_r} delta_r=0.

Hence sum_r E_{μ_r} G_r=0. All gaps nonnegative so each positive-mass profile has zero gap. Therefore no profile occurring in any BLP zero-optimal law can ever be excluded by this local cone's positive-gap test.

Conversely suppose a local profile p=(r,q) has μ_p=0 in every optimum μ∈O. The bounded finite BLP polytope has finitely many vertices. Any vertex v with μ_p(v)>0 must have strictly positive original objective g(v)>0. Choose rational ε>0 smaller than min_{v:μ_p(v)>0} g(v)/μ_p(v), if such vertices none choose arbitrary positive ε. This number exists finite positive (not necessary to enumerate vertices; ordinary LP/bit bounds or optimize support on cost=0 face). Perturb only that profile's cost to delta'_p=delta_p−ε, leaving others. Then every BLP vertex still has nonnegative perturbed objective g(v)−ε μ_p(v), and existing zero-optimal vertices unchanged. Thus perturbed BLP optimum exactly0. Its exact modular dual (1), now using delta', produces modular tables f'_r≤delta'_r with min_global sum f'=0. They are also feasible original minorants f'≤delta, original global F'≥0, and at profile p,

    G'_p = delta_p−f'_p ≥ ε >0.

Even if delta'_p negative, LP and signed modular dual valid; original pointwise bounds still hold, and lower table bounds from global F'≥0 and original other row upper≤1 safe. Therefore every profile absent from BLP zero-optimal support IS excludable by a signed modular (hence local submodular) gap witness.

Combined: maximal local profile pruning obtained by optimizing positive gaps over the previous m=0 feasible cone is EXACTLY exclusion of profiles with zero variable in all zero-cost BLP optimum solutions. Can obtain mechanically by for each profile maximizing μ_p over BLP face cost=0 (one explicit rational LP per profile); positive optimum retains, zero excludes. The prior average of positive-gap witnesses produces one cone family realizing these same exclusions. No stronger local projection or actual global solution count follows: BLP surviving profiles may be spurious. Additional verified affine/bijunctive factor menu structure, exact global minimizer lattice/linear parity may still permit solving a restricted class, but not generic.

## 4. Scope and strict control retained

All actual physical row-table correspondences and original target coverage from mother remain necessary. The K=5 source lower certificate m≥9t/2 on canonical actual odd chart is a signed modular dual witness, so BLP detects NO there. Every gauge earlier Fourier residual-drop lower fails (surrogate min≤N/3−t) as proved. The separate disjoint physical module-owner argument ensures actual unrestricted legal D≥2t/3, N=525t−21, fixedgap at short/uncontrolled girth; no BLP-specific highgirth or arbitrary native solver inference.

This addendum records exact method equivalence and tight support boundary, correcting any implication of a stronger local cone. Standard BLP dual and Lovász extension results explicitly credited. No new raw stock.
