# Hausmann-type exact deformation for all finite p-metric thickenings of compact Euclidean C² submanifolds

Status: analytic theorem, internal independent audit passed. A dimension-free quantitative small-scale result for p≥2, including p>2 outside negative type. It answers the natural extrinsic-manifold scope of Adams–Mémoli–Moy–Wang's explicit 2024 question about a Hausmann analogue for p>2. The bound is nonoptimal; no arbitrary Hadamard-space assertion or arbitrary large scale claim.

## 1. The theorem and scale

Let M⊂R^D be a nonempty compact C² embedded submanifold without boundary, with ordinary EXTRINSIC Euclidean metric and positive reach τ>0. Fix finite 1≤p<∞. Define
    D_p(μ)^p=∫∫||x−y||^p dμ(x)dμ(y),
    r_p(μ)^p=min_(y∈M)∫||x−y||^p dμ(x),
for probability measures on M. Consider strict VR_p(D_p<R) and intrinsic Čech_p(r_p<R), or CLOSED conventions ≤R. For EVERY p≥2, if
               0<R≤τ/800,                                  (1)
both thickenings (all-probability and finite-support versions) admit an actual strong deformation retraction onto the Dirac copy of M. Its final retraction is the canonical nearest-manifold projection of the ambient barycenter:
               μ ↦ δ_(π_M(b(μ))).
At every such scale, natural inclusions of Diracs, finite→completed, VR_p→Čech_p are homotopy equivalences, and initial-phase filtration maps identify with identity of M. Closed R=0 only Diracs, strict zero empty. The constant 1/800 is conservative and not a claimed sharp bound.

For 1≤p<2 the same proof gives a positive explicit radius depending on τ, diameter D₀=diam M and p: with δ=τ/100, η=1/16, require R≤δ/8 and D₀^(2−p)R^p≤ηδ²/4. A singleton is immediate, and compact zero-dimensional manifolds may be handled by the same tail argument (local chart singleton) or directly as finite separated stock. If τ=∞ and M positive dimensional compact impossible except degenerate affine point-type situations; take any finite positive lower reach bound in formulas. Compact disconnected M allowed; reach handles separated components.

External source: H. Adams, F. Mémoli, M. Moy, Q. Wang, The persistent topology of optimal transport based metric thickenings, Algebraic & Geometric Topology 24(1) (2024), arXiv:2109.15061, https://arxiv.org/pdf/2109.15061, §9 Q3 (PDF p48) asks for a Hausmann-type analogue to their Theorem C for p∈(2,∞), notes p=∞ tackled previously, and suggests more general Hadamard ambient spaces. Their definitions §§3.1–3.2 use the exact above p-diameter/p-radius and strict radius. This theorem supplies a quantitative genuine p>2 analogue for every compact C² embedded Euclidean submanifold (finite and all-probability) and both functionals. It does not reproduce the stronger p=2 sharp-scale bound, and does not settle the suggested general Hadamard extension. All radii here actual scale R in their definitions, no factor conversion. Previous negative-type theorem already gives stronger all-scale offsets for p≤2 extrinsic compact stocks; p>2 here genuinely new geometric mechanism.

## 2. Reach-only local tangent graph with exact radial nonexpansiveness

We first give a self-contained quantitative graph lemma sufficient for proof. Use the classical Federer rolling-normal inequality for C² submanifold of reach≥τ:
         |<n,q−p>| ≤ ||q−p||²/(2τ)
for p,q∈M and any unit normal n at p. It follows by disjoint open balls of radius t<τ tangent at p along ±n and t→τ (normal tubular projection); equivalently standard reach inequality. One reference for reach geometry is Boissonnat–Lieutier–Wintraecken, J. Applied and Computational Topology 3 (2019) 29–58, https://link.springer.com/article/10.1007/s41468-019-00029-8; we give the needed tangent and graph bounds directly instead of relying on their constants.

The inequality limits second fundamental form: for a unit tangent v and any C² path γ through p with derivative v, divide normal displacement by t²/2 and send t→0, obtaining ||II_p(v,v)||≤1/τ. Polarization gives bilinear bound ||II_p(v,w)||≤||v||||w||/τ (first for unit vectors using sum/difference norms, then scale). Unit-speed geodesic γ (there exists one with any initial tangent and globally extendible on compact manifold) has ambient acceleration II(γ',γ'), bounded by1/τ, hence
          ||γ(t)−γ(0)−t γ'(0)||≤t²/(2τ).
For C² M the induced metric C¹, classical geodesic ODE has continuous coefficients and existence, constant speed under equation, compactness gives extension; uniqueness is not used.

Fix p and q with d=||p−q||>0, unit v∈T_qM, unit normal n∈N_pM. Travel length t=d geodesic from q in direction v. By triangle inequality and rolling-normal inequality at p,
   t|<n,v>| ≤ |<n,γ(t)−p>|+|<n,q−p>| + t²/(2τ)
             ≤ [(d+t)²+d²+t²]/(2τ).
At t=d this yields |<n,v>|≤3d/τ. Therefore
           ||P_(N_p)|_(T_q)||≤3||p−q||/τ.                  (2)
For d=0 clear. Adjoint gives same bound for ||P_(T_q)|_(N_p)||.

Let ρ=τ/12. For every q within distance≤ρ of p, tangent angle bound sin≤1/4 gives derivative of projection P_(T_p) on T_q invertible with minimum singular at least √15/4. Thus tangent-coordinate projection is local diffeomorphism. It is also injective on M∩closed B(p,ρ): if q₁,q₂ there have identical tangent projection, w=q₂−q₁ lies in N_p. By (2), ||P_(T_q₁)w||≤||w||/4, so its normal component at q₁ has norm≥(√15/4)||w||. Rolling-normal inequality at q₁ bounds that component by ||w||²/(2τ), hence if w≠0, ||w||≥(√15/2)τ, impossible since ||w||≤2ρ=τ/6. This also excludes distinct nearby components mapping to same tangent projection.

At any boundary point ||q−p||=ρ, projection norm ≥ρ sqrt(1−(ρ/(2τ))²)>ρ/2 by rolling-normal inequality at p. Therefore image of M∩closed B(p,ρ) under tangent projection contains entire open disk of radius ρ/2 centered0 in T_p: intersect image with disk; subset is closed relative to disk by compactness and open by local diffeomorphism since any preimage in this disk is strictly inside B(p,ρ). It contains0 and disk connected, so equals disk. Every point there has unique lift, a C² graph
              q=p+v+g_p(v),  v∈T_p, ||v||<ρ/2,
where g_p(v)∈N_p, g_p(0)=0, Dg_p(0)=0. The graph may cover less than all B(p,ρ), but EVERY q within distance<ρ/2 of p lies in it, by uniqueness of projection and norm bound.

Estimate slopes: tangent of graph has vertical component ≤1/4 of length by (2), so ||Dg_p||≤1/√15. Hessian: graph map derivative dx(a)=a+Dg(a), norm≤sqrt(1+1/15)||a||. Ambient graph second derivative (vertical) D²g(a,b) has projection onto N_q equal II_q(dx a,dx b). For vertical vector in N_p its N_q projection has norm≥√15/4 of original by adjoint tangent bound. Thus
     ||D²g_p(a,b)||≤(4/√15)(1+1/15)||a||||b||/τ <2 ||a||||b||/τ.
Uniform Hessian bound K=2/τ. Also graph depends continuously on p,v over tangent bundle on any smaller closed disk: if p_i→p and tangent v_i→v, lift q_i∈M∩B(p_i,ρ); compactness and projection continuity give limit q∈closed B(p,ρ) with projected v, which cannot be boundary when ||v||<ρ/2; uniqueness forces whole convergence. This avoids arbitrary chart choices and holds globally.

Choose δ=τ/100. For all q with ||q−p||≤2δ<ρ/2, tangent vector v of norm≤2δ is in this graph disk. Define radial tangent contraction
            F_t(p,q)=p+t v+g_p(t v), 0≤t≤1.
It fixes p, equals q at t=1 and p at t=0, continuous jointly on specified compact support pairs. For v,w norms≤2δ, squared ambient distance of contracted points is
   D(t)= t²||v−w||² + ||g_p(tv)−g_p(tw)||².
Using Dg_p(0)=0 and Hessian bound K, and paths in tangent disk,
  ||g_p(tv)−g_p(tw)|| ≤ K t² (2δ)||v−w||,
  ||(d/dt)(g_p(tv)−g_p(tw))||
      =||Dg_p(tv)v−Dg_p(tw)w||
      ≤2K t (2δ)||v−w||
by adding/subtracting Dg_p(tv)w and the derivative Lipschitz estimate. Therefore
    D'(t) ≥ [2t−4K² t³ (2δ)²]||v−w||² ≥0
because 2K²(2δ)²≤1 for δ=τ/100 and K=2/τ. Thus decreasing t from1 to0 does NOT increase any ambient pair distance among local support points. This is stronger than a small distortion estimate: exact p-energy preservation at arbitrarily tight sublevel radii follows.

## 3. Continuous global recentering and concentration

Let b(μ)=∫x dμ. Set
   B_p(R)= R²                        for p≥2,
            D₀^(2−p) R^p            for 1≤p<2
with D₀=diam M (nonzero).
When μ lies in VR_p at scale R, expected squared pair distance Q₂≤B_p(R) by Jensen for p≥2 and bound d²≤D₀^(2−p)d^p for p<2. Its Euclidean variance V=∫||x−b||²=Q₂/2. Hence dist(b,M)²≤V≤B_p(R)/2. When μ lies in Čech_p, take any actual witness y∈M attaining the strict or closed bound (minimum attained by compactness/continuity), so E||x−y||²≤B_p(R), and similarly dist(b,M)²≤||b−y||²≤B_p(R). For both spaces at prescribed radii this is strictly below τ². Thus
                  p₀=u(μ)=π_M(b(μ))
is unique continuous nearest point. This is a global continuous function of μ (mean continuous compact domain, nearest projection continuous within reach). Distinguish p₀ point from exponent p.

In VR case E||x−p₀||²=V+||b−p₀||²≤2V=Q₂≤B_p(R). In Čech case same identity and p₀ nearest to b imply E||x−p₀||²≤E||x−y||²≤B_p(R). Thus in BOTH cases Markov gives
      μ{||x−p₀||>δ/2} ≤ 4B_p(R)/δ² ≤ η=1/16
(the same bound for ≥δ/2; we may use whichever inside convention convenient). For p≥2, R≤δ/8 makes B=R²≤δ²/64=ηδ²/4. For p<2 impose stated diameter-dependent bound.

Also for Čech witness y, Jensen gives ||b−y||≤(E||x−y||^p)^(1/p)≤R since p≥1. Then ||b−p₀||≤||b−y||, so ||y−p₀||≤2R≤δ/4. We do NOT choose y continuously; the actual global homotopy uses only p₀ and preserves existence of every such feasible witness by estimates.

## 4. Tail mass removal without increasing either energy

Fix scalar continuous cutoff ψ(s)∈[0,1] equal1 for s≤δ and equal0 for s≥2δ, for instance linear in between. Write ψ(x)=ψ(||x−p₀||). Split
   α=∫(1−ψ) dμ ≤η,
   μ_N=ψ μ/(1−α),            μ_F=(1−ψ)μ/α if α>0.
The normalized near measure supported within distance≤2δ of p₀ and far measure supported at distance≥δ. The near measure has mass at least1−η on points distance≤δ/2, since original mass≥1−η and ψ=1 there and denominator≤1. Let α_t=(1−t)α and define tail removal
        μ_t=(1−α_t) μ_N + α_t μ_F,   0≤t≤1,
using α=0 identity case. This is continuous even when α=0: formula
        [(1−(1−t)α)/(1−α)] ψ μ + (1−t)(1−ψ) μ
avoids division by α, and denominator≥1−η. It is continuous jointly in original μ and t under weak/Wasserstein topology because p₀ continuous, cutoff jointly continuous on compact X, and coefficients continuous; finite support remains finite. At endpoint μ_N. All estimates below use original p₀ and original chosen split, fixed during this path.

For VR_p with α>0, write A=D_p(μ_N)^p, B=∫∫||x−y||^p dμ_N dμ_F, C=D_p(μ_F)^p. All nonnegative. From original Q nonnegative cross terms,
         A≤R^p/(1−α)²≤R^p/(1−η)².
Far points distance≥δ, near-majority points distance≤δ/2, so B≥(1−η)(δ/2)^p by triangle inequality. For R≤δ/8, p≥1, (R/(δ/2))^p≤1/4. To ensure strict convenient A≤B/4 uniformly, note for p≥2 ratio≤1/16, definitely ≤(1−η)^3/4 (~0.206). For p<2 the stated extra B_p(R) bound also gives sufficiently small R: since D₀≥2δ is not necessarily automatic for arbitrary lower reach bound, handle as follows. If D₀<δ, tail never occurs, α=0. If D₀≥δ and α>0, then indeed D₀≥δ. Then D₀^(2−p)R^p≤ηδ²/4 implies R^p≤ηδ^p/4=(δ/2)^p *η 2^p/4≤η(δ/2)^p≤(1−η)^3(δ/2)^p/4. Thus A≤B/4 also for p<2 whenever relevant. At α=0 tail step trivial. For variable tail fraction β∈[0,α],
       Q(β)=(1−β)² A+2β(1−β)B+β² C,
       Q'(β)=2[(1−2β)B−(1−β)A+β C]
             ≥2[(1−2η)B−A]>0.
Therefore reducing β from α to0 cannot increase p-diameter power. It preserves strict or closed VR threshold.

For Čech_p keep the original feasible witness y during tail step. Its distance to p₀≤δ/4, so every far point has distance at least3δ/4≥δ/2 to y. Its near average center-cost B_N≤R^p/(1−η), while far average B_F≥(δ/2)^p. With R≤δ/8 and p≥1,
       R^p/(1−η) ≤ (1/4)^p (δ/2)^p/(1−η) < (δ/2)^p.
Hence B_N<B_F and the witness-cost of μ_t=(1−α_t)μ_N+α_t μ_F decreases as tail fraction decreases. So all Čech measures remain feasible with same witness y, in strict or closed convention. No continuous selection of y was required.

## 5. Local contraction completes the strong deformation retraction

After tail removal, all points of μ_N lie within2δ of p₀. Push the measure along local graph map F_t(p₀,x) from §2 with t decreasing 1→0. Its ambient pair distances all nonincreasing, hence VR energy nonincreasing for every p≥1. For Čech, original y lies withinδ/4 of p₀, so apply SAME graph contraction to y; this gives actual M witness y_t for the transformed measure, with every distance ||F_t(p₀,x)−F_t(p₀,y)|| nonincreasing as t decreases. Thus p-radius bound preserved. At final t=0 measure δ_p₀. Both homotopies continuous jointly in μ by continuity of p₀, split weights, and graph contraction on compact moving support domain. For example pushforward continuity follows from uniform continuity on that compact domain and weak convergence of probability measures; all measures at this stage supported on required domain and p₀ varying continuously. Finite supports stay finite.

If original μ=δ_x, mean=p₀=x, cutoff=1, local tangent displacement0 and every operation fixes it. Therefore concatenated two stages is actual STRONG deformation retraction onto Dirac M, finite+completed, in both strict and closed conventions. Same canonical inverse nearest-mean projection for both and all these small scales. This proves theorem (1).

## 6. Consequence for even-p sphere phase and scope

For unit S^(k−1) with k≥2, reach1. This theorem supplies true small-scale S^(k−1) phase for all p, even p≥6, without assuming negative type. Combined with the already proved exact higher-dimensional near-uniform phase
 T16120 (all even p terminal phase)
it follows that for every even p=2s≥6 the chordal Euclidean sphere p-VR filtration undergoes at least one nontrivial earlier topology change to a strictly higher-dimensional sphere, and then final contraction. This consequence is exact; no full intermediate phase characterization or monotone connectivity claim. For p=4 the independent moment theorem covered all scales with only original sphere then contraction.

The result is a quantitative Hausmann analogue for p>2, not a proof that τ/800 is optimal or that the p=2 exact reach bound carries over. It uses compact C² Euclidean embedded manifold without boundary (shape at reach graph scale); no arbitrary geodesic distance metric, metric manifolds in general Hadamard ambient, nonmanifold compacta, or positive reach nonsmooth extension asserted here. It does not solve unrestricted H(16,3).