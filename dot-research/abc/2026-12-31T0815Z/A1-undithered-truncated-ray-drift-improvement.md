# A1: a genuine three-site nearest-terminal counterexample to coherent-phase optimality under truncated rays

## 1. Statement and precise scope

The preceding full-line isotropic Gaussian theorem shows that an O(σ) rotation drift cannot beat the best coherent phase of its limiting rational frame when each active comparison line is active along its entire length. This statement fails for actual truncated nearest-terminal facets, even with a centered isotropic Gaussian and just three sites. We give a literal strictly navigable complete graph and an elementary, strict leading-coefficient improvement. This addresses a fixed limiting rational frame; it does not assert that this example's drifting frame also beats every other possible fixed rotation globally.

Use grid spacing σ, ordinary deterministic nearest-cell quantization with a freely chosen torus phase τ, and a physical Gaussian query X~N(0,I₂). Let the limiting grid frame be the identity. Let the moving frame be Rot(γσ), with γ=1/50. The actual nearest-terminal disagreement coefficient under this rotation and a fixed explicit phase τ has limsup, after normalization by the common positive ray surface weight, strictly less than the limiting coefficient of every fixed-frame phase (including arbitrary σ-dependent phase sequences). No stochastic dither is added.

## 2. Actual geometry

Take P₀=(1,−7), P₁=(7,1), P₂=(−1,7). All have squared norm 50, and the complete graph strictly serves every ordered database-target row directly. For every generic query, greedy strict descent from any start terminates at the unique Euclidean nearest site. Ties between nearest sites are resolved by any ordinary deterministic choice, so every codimension-one terminal tie label equals an adjacent chamber label.

Since all norms match, the nearest site maximizes p·x. The three adjacent pair comparisons have primitive normals and active ray directions

| pair | primitive normal mᵢ | ray dᵢ |
| --- | --- | --- |
| 0,1 | (3,4) | (4,−3) |
| 1,2 | (−4,3) | (3,4) |
| 0,2 | (−1,7) | (−7,−1) |

For each pair the point difference is exactly 2mᵢ; dᵢ is orthogonal to mᵢ. At d₁ the first two dot scores are 25 and the third −25; at d₂ the last two scores are 25 and the first −25; at d₃ the 0,2 pair scores 0 and the remaining 1 score −50. The opposite ray of each comparison line is inactive. Hence precisely these three open rays are the active facets, from the origin outward. All other decision lines/fragments have either ordinary zero kernel or occur on codimension two, giving no leading contribution.

Write J for +90° rotation, nᵢ=mᵢ/||mᵢ||. The active ray parametrizations are p=−tJn₁, −tJn₂, and +tJn₃, respectively, t>0. All three Gaussian surface weights are equal to w=1/(2√(2π)). Conditional on each ray t is half-normal |Z|, Z~N(0,1). Every intercept is zero.

## 3. Exact best coherent phase of the identity frame

For nonaxis primitive m in the plane the earlier rational phase formula is

 A_m(ρ)=E|n·U| + B₂(ρ)/(a ||m||),    a=max_j |m_j|,

where U is uniform on the unit square, and B₂ is the periodic continuous second Bernoulli polynomial. Equivalently, write

 A_m(ρ)=A_m(1/2)+c_m dist(ρ, 1/2+Z)²,    c_m=1/(a ||m||).

In the present example c₁=c₂=1/20, c₃=1/(35√2). Let C₀=∑ᵢ A_{mᵢ}(1/2), the ideal sum of individually optimized coefficients, and normalize by w. For a coherent phase τ, choose eᵢ in [−1/2,1/2] representing mᵢ·τ−1/2 mod1. The normalized coherent objective is exactly C₀+∑ᵢ cᵢeᵢ².

The odd primitive integer relation m₁+m₂−m₃=0 implies e₁+e₂−e₃ belongs to Z+1/2. Consequently weighted Cauchy–Schwarz gives

 ∑ᵢ cᵢ eᵢ² ≥ (e₁+e₂−e₃)² / S ≥ 1/(4S),
 S=1/c₁+1/c₂+1/c₃=40+35√2.

Equality is attained by
 e₁=e₂=10/S, e₃=−35√2/(2S);
 all three belong strictly to the required interval, and e₁+e₂−e₃=1/2. A literal phase can be chosen as the unique real solution of m₁·τ=m₂·τ=1/2+10/S; the two normals are independent. Then m₃·τ=1+20/S, whose representative mod1 is 20/S=1/2+e₃. Thus the minimum over all coherent phases is exactly C₀+1/(4S). Uniform fixed-frame phase law means any spacing-dependent phase sequence also has limiting inferior coefficient at least w times this value.

## 4. Rotation drift strictly improves the coherent minimum

Keep the just constructed real phase (mod the integer torus) fixed as σ→0. Rotate the grid by θ=γσ, γ=1/50. The earlier near-rational rotation crossover gives normalized leading coefficient

 C_drift(γ)=∑ᵢ E[A_{mᵢ}(mᵢ·τ−γ Hᵢ)],

where Hᵢ=mᵢ·Jp with p sampled according to the normalized Gaussian surface measure on the corresponding *active* ray. As above, H₁=5|Z|, H₂=5|Z|, H₃=−5√2|Z| in marginal distribution. No common actual query or coupling across rays is asserted: each expectation is separate, and only these one-dimensional laws matter.

A periodic square is at most any fixed representative square, so for every t,

 dist(mᵢ·τ−γt,1/2+Z)² ≤ (eᵢ−γt)².

Therefore, writing k=E|Z|=√(2/π) and E Z²=1,

 C_drift(γ)−C₀
 ≤∑ᵢ cᵢ E(eᵢ−γ Hᵢ)²
 = 1/(4S) − γ A + γ² D,

 A= 5(2+√2) k / S,
 D=5/2+5√2/7.

The linear term follows equivalently from 2 cᵢ eᵢ=rᵢ/S with r=(1,1,−1): ∑ 2cᵢeᵢ E Hᵢ = (5+5+5√2)k/S. The quadratic coefficient follows from ∑ cᵢ||mᵢ||².

The improvement is strict with the explicit rational drift γ=1/50. An elementary rational proof uses 7/5<√2<3/2, π<22/7 so k>3/4, and therefore A>51/370, while D<25/7. Hence

 γA−γ²D > 51/(370·50)−25/(7·2500) > 0.

This proves the promised strict improvement. Exact intervals using the standalone rational replay further yield
- coherent excess 1/(4S) in [0.002793374906, 0.002793374907];
- A in [0.152191349440, 0.152191349441];
- D in [3.510152544552, 3.510152544553];
- improvement lower bound γA−γ²D in [0.001639765970, 0.001639765971];
- resulting drift excess upper bound about 0.001153608935.

The true drift excess could be still smaller because replacing the periodic square by the unwrapped one is an upper bound; no equality in that estimate is asserted. In actual unnormalized physical risk the improvement is at least w times the strict positive gap in the leading σ coefficient.

## 5. Why the full-line proof breaks, and a broader structural corollary

For a centered isotropic Gaussian conditioned on each whole line, the tangential variable is a centered untruncated Gaussian. This let every phase shift marginal be represented by one common planar Gaussian torus translation regardless of line. Here the active half-rays are one-sided: their tangential means have incompatible signs with the integer phase relation. Indeed any common random phase translation V would satisfy E[m₁·V]+E[m₂·V]−E[m₃·V]=0 whenever integrable, whereas the required real scalar shifts before mod reduction have nonzero sum (10+5√2)k. More decisively the strict improvement itself rules out any common torus-translation averaging representation of this objective at its minimizer. Thus truncated physical facets cannot generally be treated like full active lines merely because their supporting planes and Gaussian covariance are the same.

More generally, consider a fixed planar rational frame whose active normals are all nonaxis, ordinary tie labels, and any coherent phase optimum τ where every centered representative e_F lies strictly in (−1/2,1/2). Let w_F be each facet surface weight and H_F=m_F·Jp for its normalized conditional Gaussian surface position. Phase optimality implies ∑ w_F c_F e_F m_F=0. Define B=2∑ w_F c_F e_F E H_F and V=∑ w_F c_F E H_F², finite by Gaussian density. The same periodic-square inequality gives a drift objective at most the coherent optimum minus γB plus γ²V. If B≠0, then V>0 and choosing γ of the appropriate sign sufficiently small strictly improves the best coherent value. In the full-line isotropic case E H_F=m_F·Jμ, hence B=0 by stationarity; truncation alters this mean condition. This is a sufficient condition, not a characterization when B=0 or when axis-cusps or anomalous ties are present.

## 6. Independent exact replay and limitations

The standalone JS checks six ordered direct strict-navigation rows, all nine literal nearest-ray dot-score comparisons, primitive normal relation, perpendicular ray signs, equal norm, and the actual normal projection phase kernel by independent rational clipping of the unit square: 453 primitive/phase banks, 7,701 physical tail polygons. It checks all 10,000 rational phases on a 100×100 torus grid have excess strictly above the derived interior algebraic minimum (the analytic weighted Cauchy bound, not this finite bank, establishes the global optimum). Independent exact Machin π and dyadic square-root intervals verify the endpoint phase arithmetic, derivative coefficient, quadratic bound and strict drift advantage. All geometric comparisons are exact rational, and interval decisions are rigorously enclosed. This control does not numerically simulate the full physical Gaussian lattice at arbitrary tiny σ: its asymptotic bridge is the earlier proved crossover law, whose hypotheses are satisfied by the ordinary three-ray terminal arrangement.

Files: A1-undithered-truncated-ray-drift-improvement-replay.js and -data.json. Relevant predecessor proof notes: A1-undithered-grid-phase-law.md; A1-undithered-grid-diophantine-rate.md; A1-undithered-near-rational-rotation-crossover.md; A1-undithered-full-line-rotation-phase-opt.md. This is ordinary physical-query numerical robustness and no claim about unrelated algorithmic problems.
