# A4 sharp retention: physical vertical-column equality bridge and a genuine nonuniform strict gap

## Scope and results

The previous A4-coarse-carving-retention-quantitative theorem established an exact upper bound α≤α*=(r−1)/(2(r−2)) on old-signature mass for a smooth r-clone cluster of the coarse pentagon when the extreme fan slope intervals are sufficiently short. This packet identifies a new **vertical-column feasibility problem** controlling sharpness. It proves:

1. For any specified increasing local coordinates, a strictly feasible weighted vertical-column model suffices for a complete actual rational/real A4 carving attaining α*, with explicit local and nonlocal points, for sufficiently small cluster scale and short-extreme slopes.
2. If each column has distinct internal chord-height thresholds, this vertical model is also necessary for attaining α*. A near-equality quantitative comparison is proved.
3. An explicit nonuniform parabolic eight-clone chain gives a strict rational Farkas obstruction to that vertical model. Even with arbitrarily narrow extreme slopes, every actual fine A4 carving must satisfy α≤α*−1/3180 for this chain and sufficiently small positive scale. This is not an unrestricted A4 infeasibility result. A literal fine 12-gon in that family is globally feasible, with exact α_max=11/19<7/12 (gap 1/228), independently certified.
4. The strictly feasible uniform arithmetic-progression vertical model is exactly constructed in native rational certificates for r=4,…,16 (and trivial r=3); the resulting full physical witness uses this analytic construction rather than an unrestricted fine-stock LP. Universal r for the arithmetic progression remains **open**. A separate computational search reached larger sizes but is not used as a theorem.

## 1. General nonuniform local coordinates and the short-extreme dual

Fix r≥3 and strictly increasing finite real x₀=0<x₁<…<x_{r−1}. Write g=min_t(x_{t+1}−x_t)>0, W=x_{r−1}. Let the coarse pentagon have v₀=(0,0), v₁=(2,1), v₂=(4−2d,2), v₃=(−4+2d,2), v₄=(−2,1) where 0<d<1. Its four fan slopes are s₁=2, s₂=2−d, s₃=−2+d, s₄=−2, and put η=d/(2−d).

The fine stock is the local parabolic chain
               a_t=(εx_t, ε²x_t²)
followed by v₁,…,v₄, for sufficiently small ε>0. It is strictly convex by the same leading orientation argument as in the earlier packet: triples within the increasing parabolic chain are strict, triples with distinct coarse parents retain old strict orientation, and pairs of distinct local points have positive first-order orientation with every other coarse vertex. Assume
                         η W < 2g.                       (1)
This replaces η(r−1)<2 for the equally spaced chain.

Use the previous notation C_tj for forward caps, h_j for their initial included threshold counts, G=(h₂−h₁)+(h₄−h₃), M=h₃−h₂, A=[a₀,a_{r−1}] full local cap, B_L=1_{h₂=0}, B_R=1_{h₃=r}, and S for the old-signature region (both bad events). The full cap loads depend only on cyclic label counts, still giving
   N₁(t)=max(0,r−t−2), N₂(t)=r−t−1,
   N₃(t)=r−t,          N₄(t)=min(r−t+1,r).
Consequently all the exact mass identities from the preceding proof hold, including ρ(total)=r, ρ(A)=r−3, ∫G=2(r−1), ∫M=r, ∫B_L=∫B_R=1.

The pointwise dual remains valid. Indeed at a good point (neither B event), the same strict actual line inequality gives X,Y=O(ε), normalized projections Z_j=(X−s_jY)/ε, and cap threshold x_t+O(ε). Good Z₂ and Z₃ differ by at most W+O(ε). Each of the two extreme-slope projection-switch intervals has length at most ηW/2+O(ε)<g, so contains at most one distinct x_t. Thus G≤2, with each one-sided contribution at most one. On the actual thin A cap every Y=O(ε²), so the full switch interval has length O(ε)<g, hence G+M≤1. The earlier integer dual computation applies verbatim:
             L=2−G−1_A+(r−3)(B_L+B_R) ≥ 2(r−2)1_S.       (2)
Integrating gives the exact α≤α* bound, α=ρ(S). This uses actual strict line signs at small positive ε, not a tie-sensitive limiting configuration.

For clarity, a thin point p∈A cannot switch at either end threshold t=0 or r−1. In the local cap X>0 and 0≤Y≤ε W X, because every local vertex is below the closing chord of slope εW. Thus X−s_jY>0 for every j for small ε, so C_0j is always true. Similarly put D=εW−X>0. Convex combinations of local vertices give 0≤ε²W²−Y≤2εWD; the exact chord predicate at the last clone has
   X−εW−σ_{r−1,j}(Y−ε²W²)≤−D+2εW|σ_{r−1,j}|D<0
for small ε, so every C_{r−1,j} is false. The strict inequalities hold off the finite chord lines and local vertices; all carvings are line-null. Hence a thin point's possible lone switch is at an interior clone index t=1,…,r−2.

## 2. Equality classes and a uniform vertical marginal forced by the absolute cap loads

Set
              α*=(r−1)/(2(r−2)),  β*=1−α*=(r−3)/(2(r−2)),
              γ=1/(r−2),        w*=2β*=1−γ.
Suppose a fine carving attains α*. Since (2) is pointwise nonnegative and its integrated slack is zero, every positive support chamber is an equality chamber. Here are their exact h=(h₁,h₂,h₃,h₄) patterns.

- S has h=(0,0,r,r), outside A, mass α*.
- A single-bad exterior point must have G=r−1 and M=1. Thus it has h=(0,r−1,r,r) (right event B_R), or h=(0,0,1,r) (left event B_L). Their total masses are each β* because ∫B_R=∫B_L=1 and S already supplies α*. No single-bad interior equality point exists for r>3: G≤1 there gives strict slack. For r=3 A mass is zero.
- A good exterior equality point has G=2, with exactly one left and one right switch. It is precisely of the form h=(a,a+1,b,b+1) for 0≤a<b≤r−1. Think of it as an oriented interval [a,b]. Let P_t be its total mass with start a=t and Q_t its mass with end b=t.
- A good A-interior equality point has G=1 and M=0 by thinness. It switches at a single interior index t. The two possible types are h=(t,t+1,t+1,t+1) (left type) or h=(t,t,t,t+1) (right type). Denote its column's left/right masses l_t,r_t respectively.

The full **absolute** cap counts force the column masses, not merely the pairwise fan differences. For every interior index t=1,…,r−2,
    N₂(t)−N₁(t)=1 = β*+l_t+P_t,
    N₁(t−1)−N₁(t)=1 = l_t+r_t+P_t.
The second equation counts points with exactly h₁=t. Other equality types have h₁=0 or other known counts; the listed rows exhaust it. Subtract to get r_t=β*. Likewise
    N₄(t)−N₃(t)=1 = β*+r_t+Q_t,
    N₄(t)−N₄(t+1)=1 = l_t+r_t+Q_t,
so l_t=β*. Thus **each inner column has the same total w*=2β***. This uniformity is not an extra ansatz. It is forced by the global cap identities whenever the dual upper is attained. (Using only differences between the four fan counts without the absolute h-layer equations would miss this necessity.)

## 3. The strict vertical-column problem and sufficiency

For each interior t define the finite positive thresholds
        H_{uv}(t)=(x_t−x_u)(x_v−x_t),   u<t<v.
These are the heights above the parabola at the vertical line x=x_t and the chord from (x_u,x_u²) to (x_v,x_v²). The smallest threshold is H_{t−1,t+1}(t), the largest H_{0,r−1}(t).

A strict vertical-column solution is a finite nonnegative measure on each column at offsets c strictly between consecutive distinct threshold values, with total w* per column, such that every internal chain chord has cap mass
      Σ_{u<t<v} ν_t({c<H_{uv}(t)}) = max(0,v−u−2)       (3)
for all 0≤u<v≤r−1. In particular there is no exact chord threshold atom; all c>0. For r=3 all column masses are zero and (3) is trivial.

**Sufficiency construction.** Given (3), choose any sufficiently small ε. We explicitly provide an actual fine A4 carving of mass r attaining α*.

Inner points: for each column t and atom c with weight w, take two actual points each at weight w/2:
   p_L=(εx_t+ε² ξ_L, ε²(x_t²+c)),   s₂c<ξ_L<s₁c,
   p_R=(εx_t+ε² ξ_R, ε²(x_t²+c)),   s₄c<ξ_R<s₃c.
For example choose midpoint ξ values. For the external fan at threshold t the exact cap condition reduces to ξ>σ_tj c, and σ_tj→s_j; other clone thresholds have fixed nonzero leading x gaps. Thus these points have precisely the two inner patterns in Section 2. On local internal chords the normalized x-coordinate is x_t+O(ε) and height x_t²+c; strict threshold choices give exactly the vertical signs in (3) for small ε. If t is an endpoint of a chord, c>0 places the point strictly outside its cap; if t is not in the closed interval, its horizontal coordinate is outside the cap's span for small ε. The full local cap includes all these points, and two-step local ears exclude them. Thus they are legal physical inner mass of total r−3 and precise l_t=r_t=β*.

Good exterior interval [a,b]: choose θ=η(x_b−x_a)/(4(1+η))>0, put
   Y'=(x_b−x_a−2θ)/(s₂−s₃)>0,
   X'=x_a+θ+s₂Y',
and take p=(εX',εY'). Then Z₂=x_a+θ, Z₃=x_b−θ, and dY'=(η/2)(x_b−x_a−2θ)>θ. By (1), dY'<g, and θ<g/2. So the other projections satisfy
  x_a−g<Z₁<x_a, x_a<Z₂<x_a+g,
  x_b−g<Z₃<x_b, x_b<Z₄<x_b+g.
Together with g as a lower gap bound, these yield precisely h=(a,a+1,b,b+1) for small ε (including the extreme first/last thresholds). The point has height of order ε with strictly positive coefficient Y', hence outside every local chain cap of thickness O(ε²). Use interval [0,r−1] with weight β* and each adjacent interval [a,a+1] with weight γ. These are actual strict points and give starts P₀=α*, P_t=γ for t≥1 up to r−2, ends Q_{r−1}=α*, Q_t=γ for internal t. Their total is 1+α*.

Macro redistribution: put α* at q=(0,6/5), with signature S for sufficiently small ε. For the right single-bad point choose y_R=1/2 and
   p=(s₂ y_R+ε ζ_R,y_R),
   ζ_R=(1−y_R/2)(x_{r−2}+x_{r−1})/2.
On the fan to v₂ the limiting normalized threshold is (1−y_R/2)x_t, so this includes exactly t≤r−2. All other fan slopes are separated from s₂ by fixed nonzero quantities, giving h=(0,r−1,r,r). Assign β*.

For the left single-bad point choose y_L=1+d/20 and
   p=(s₃ y_L+ε ζ_L,y_L),
   ζ_L=(1−y_L/2)(x₀+x₁)/2.
It includes exactly t=0 for the v₃ fan and has h=(0,0,1,r). Assign β*. These two points lie close to the coarse diagonal segments, are outside all local caps, and their distinct heights (one below y=1, one above) are essential. All far macro points are strictly inside the coarse hull and outside the two far singleton ears [v₁,v₃],[v₂,v₄] in the ε→0 limit. For the left point at height 1+d/20 on ray x=s₃y, the strict inequality at [v₂,v₄] follows from (8−3d)(d/20)<d; the other far ear is even farther. The right point has y=1/2<1, hence below both far ear chords, and q lies strictly below both upper diagonals (their height at x=0 exceeds 4/3 for d>0). All these strict far signs persist.

Verify physical legality and every cap type. Among far vertices only the forward cap [v₁,v₄] spanning three far edges has required mass one; it is exactly y>1 in the fine hull. It receives α* at q plus β* at the left macro point, total one. All other far forward caps have one or two edges and receive zero by the far hull/ear signs just proved. Every local chain cap has exactly (3), as only inner points lie in A. Chords between local vertices and far vertices are accounted by the four fan counts. For all constructed points the far and local hull edges/ear signs are strict: the h-patterns give 0 for [a_{r−1},v₁] and [a_{r−1},v₂], 1 for reversed hull/ear [a₀,v₄],[a₁,v₄],[a₀,v₃], and the analogous required positions; the remaining edges and ears are either local or among the far group. In particular no point lies outside the actual fine hull or in a singleton ear; all internal and external chord signs are strict for small ε.

For a threshold u, the total first-fan load is
    (2β*+γ)(r−u−2)_+ = (r−u−2)_+,
because both inner types at t>u contribute 2β*, adjacent intervals starting a>u contribute γ, and the S/macro/long-interval points have h₁=0. The left fan difference is one at u=0,…,r−2 and zero at r−1: it receives β* from the right macro, β* from the long interval at u=0 or from the inner left type at internal u, and γ from the matching adjacent interval. The middle fan difference is one at every u: S contributes α*, the left/right macro contributes β* at first/last threshold respectively, and the long interval contributes β* at every internal u. The right difference is symmetric to the left. Thus the four absolute loads are exactly N_j. The sum of all masses is (r−3)+(1+α*)+(α*+2β*)=r. Reverse caps follow by complementation. Every actual fine cap equation and hence the A4 triangle equations hold. The construction gives α* mass to S and no other point has its signature. This proves sufficiency.

No general theorem about existence of (3) for arbitrary local x is presumed. In particular the construction is affirmative for any strict model certified by exact finite data.

## 4. Necessity when the chord-height order is simple along each column

Assume for each t all T_t={H_{uv}(t):u<t<v} are pairwise distinct. For sufficiently small positive ε, every equality A-interior point from Section 2 has normalized x close to its assigned x_t:
     X/ε=x_t+O(ε).
Indeed a switch at t within A implies the x-threshold lies within the common O(ε) projection range around X/ε, by thinness. Its normalized y is bounded on A. The local internal chord thresholds at actual normalized x differ by O(ε) from their values at x_t. The fixed finite height order of T_t therefore stays the same for sufficiently small ε, uniformly over all equality points assigned to t. The point is above the minimum (its two-step ear chord) and below the maximum (the full local cap). Hence its strict internal chord sign vector is exactly that of some vertical height c in one of the open gaps between consecutive values of T_t, when t lies strictly between the chord endpoints.

If the chord has t as endpoint, its normalized line height at x_t is only x_t², strictly below the positive minimum threshold; the point is still above that chord for sufficiently small ε. If t is outside the interval, its horizontal coordinate is outside the cap's span by a fixed leading gap. Thus all internal signs agree with the selected strict vertical height. This works even if a sequence of actual points approaches a chord threshold: distinct ordering and actual strict sides select one adjacent gap. No weak limit is necessary.

Replace each equality A-cell mass by its selected vertical atom in that column, preserving its entire vector of internal cap memberships. Section 2 gives exactly w* per column. Every non-A point is outside all smaller local caps (nested subpolygon geometry), so these masses satisfy (3). This proves the necessary direction in simple height order. Repeated heights may create additional infinitesimal slope distinctions; no claim of necessity for the stricter height-away model is made in that case. The affirmative construction in Section 3, however, works whether or not heights repeat.

## 5. Exact nonuniform vertical counterexample

Take r=8 and
                x=(0,2,102,105,1105,1110,1210,1230).
Every column's product thresholds are distinct; altogether there are 50 open allowed height gaps. The target column mass is w*=5/6. Define the following sparse linear functional: column coefficients c₁=3,c₂=2,c₃=2 (all others zero), and interval-cap coefficients λ
  (0,3):−1, (0,4):+1, (0,5):−1, (0,6):−2,
  (1,4):+1, (1,5):−1, (1,6):+1, (2,6):−1,
  (3,6):+2, (3,7):+2, (4,7):−2,
all other cap coefficients zero. For a unit vertical point in column t and allowed gap c, its value is
      c_t + Σ_{u<t<v} λ_{uv} 1_{c<H_{uv}(t)}.
Direct exact integer product enumeration over the 50 allowed gaps gives histogram value0:30, value1:12, value2:7, value3:1. Thus it is nonnegative on every allowed actual strict vertical atom. However its value on the desired vector in (3) is
       7·(5/6) + Σ λ_{uv}(v−u−2) = 35/6−6 = −1/6.
This is a genuine exact Farkas contradiction, not numerical LP infeasibility. It rules out uniform column totals in this natural nonuniform parabola stock. The result is about the stricter equality model; it does not imply the unrestricted fine carving is infeasible.

Choose d=1/1000, so η=1/1999 and ηW=1230/1999<4=2g. Sections 1, 2 and 4 imply that despite the pointwise upper dual remaining valid, its formula cannot be attained for all sufficiently small ε on this nonuniform chain. We strengthen this to an explicit uniform gap.

## 6. Quantitative gap from the Farkas functional

For this fixed chain let any global fine carving have α≤α*, and set Δ=α*−α. The pointwise slack
                s=L−2(r−2)1_S
is a nonnegative integer on actual strict core points. Its integral is 2(r−2)Δ. Hence the total mass b of non-equality points satisfies b≤2(r−2)Δ. Remove these points, leaving the equality-supported part. All old-signature mass α survives (S has zero slack); let β=1−α. Its right and left single-bad masses m_R,m_L lie in [β−b,β], since the original two B event loads are 1 and removed mass is b.

On the retained equality part use the same pattern types. For each internal t, the left difference load gives l_t+P_t=1−m_R−e for some removed load e∈[0,b], hence |l_t+P_t−α|≤b. The absolute first-fan h₁=t layer load gives l_t+r_t+P_t=1−e' with e'∈[0,b], so |r_t−β|≤2b. The corresponding h₄=t+1 and right-difference loads give |l_t−β|≤2b. Therefore the actual retained inner column total satisfies
             |l_t+r_t−w*| ≤4b+2Δ.
Every internal chain cap mass on the retained part differs from its target in (3) by at most b (no exterior point can be in a smaller local cap). Its retained equality inner points map to strict vertical atoms by the exact height order argument in Section 4, irrespective of whether the full carving is optimal.

Apply the Farkas functional of Section 5 to this actual retained vertical measure. Its value is nonnegative, while the target value is −1/6. The sum of absolute column coefficients is 7 and the sum of absolute interval coefficients is 15. Thus
     1/6 ≤ 7(4b+2Δ)+15b =43b+14Δ
         ≤ [43·2(r−2)+14]Δ =530Δ   for r=8.
This gives
                        α ≤ 7/12−1/3180.                 (4)
This gap holds for every actual positive global carving at sufficiently small ε, not merely any particular LP solution. Its proof is robust to global redistribution and exact threshold limits; no assumption of equality or of finite atom counts is imposed on the full line-null measure. The bound is necessary and not claimed sharp.

## 7. Literal controls, arithmetic progression and actual nonuniform optimum

The certificate has two parts. In the arithmetic progression x_t=t, for every r=4,…,16 it specifies exact nonnegative rational weights in strict column height gaps satisfying (3), obtained by numerical exploration followed by exact rational equality reconstruction. The verifier first checks all per-column and every local cap equation exactly, then uses solely the analytic physical construction in Section 3 (d=1/10, adaptive dyadic small ε) to produce actual fine stocks and strict support points; it directly checks ALL actual fine chord cap loads, convex triples, strict hull/ear/chord signs and vertex triangle masses. The produced α is exactly α*. No unrestricted fine-stock LP is used in this construction. These are finite affirmative controls, not proof of uniform progressions for all r.

For the nonuniform x of Section 5, d=1/1000, ε=10^−8, the certificate additionally gives a true globally feasible fine 12-gon with exact optimal α=11/19. The verifier enumerates all 442 actual strict core cells, checks the pointwise short-extreme dual and maps all 100 equality inner cells to literal strict vertical signatures. It independently replays both a 36-term nonnegative rational full carving and the 39-term rational LP dual over all actual cells. Their objective values agree exactly. Thus the actual gap to 7/12 is 1/228, strictly larger than the universal analytic bound (4) in this particular stock. This demonstrates the nonuniform counterexample is genuinely a strict extremal phase, not an empty feasible family.

The proof suggests a natural independent open question: whether every equally spaced finite parabolic chain admits the strict equal-marginal vertical carving (3). It is not the general A4 existence problem, because it constrains exact support locations and column marginals; even arbitrary nonuniform parabolic chains are now ruled out. Neither the finite controls nor the exact reduction settle that arithmetic-progression question.
