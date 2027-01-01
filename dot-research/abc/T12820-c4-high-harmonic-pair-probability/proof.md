# High-harmonic tangent pair-compatibility asymptotic: π_N ~ universal κ/N

## Scope and main result

For integer N≥3, normalized nonconformal TANGENT model on unit circle with base g_N(θ)=2 cos(Nθ), effective affine anisotropic shape B∈R² (all finite B), true strictly positive (off exact two contacts) nondegenerate quadratic-support restriction. Not the physical circle or positive-e fixed radial family. Define π_N as probability two independent unordered uniform angular pairs have exact transverse compatibility line intersection which is a STRICT common shape (each own affine terms). This is the scalar controlling uniform-density rare hierarchy when preceding regular-germ conditions apply. We do not require N-uniform regular chart constants for this standalone tangent probability.

Then
 π_N ∼ κ/N   as N→∞ through integers,    0<κ<∞.             (A)
Parity even/odd does not change κ. Explicit phase integral:
 - h_1,h_2 independent uniform(0,π/2);
 - α,β_1,β_2 independent uniform[0,2π], independent h's;
 - λ∈R integrated Lebesgue;
 - α_1=α, α_2=α+λ (mod2π);
 - T(φ)=sup_{v∈R} F(φ,v), with
      F(φ,v)=2[cosφ−cos(φ+v)−v sinφ]/v²  (v≠0),
      F(φ,0)=cosφ, and zero allowed as |v|→∞;
 - V_i=max(T(α_i−β_i),T(α_i+β_i));
 - Y_i=−sinα_i cosβ_i/sin²h_i,   τ_i= V_i/(2sin²h_i).
Then
 κ = (1/π) ∫_R P{ (Y_1−Y_2)/(2λ) > max(τ_1,τ_2) } dλ.   (B)
λ=0 arbitrary null. Integrand vanishes outside fixed bounded λ interval, so finite; positive by phase region below. Thus oscillation frequency drives pair-compatibility probability to zero at precise inverse order, no universal positive lower across harmonic tangent family. This differs from exact conic discontinuity: all these are nonconformal tangent germs despite π_N→0. No numerical κ claim or positive-e high-N transfer without quantitative germ control.

## 1. Exact line/ray parametrization for pure Nth tangent harmonic

Unordered pair choose short-arc midpoint m uniform circle, half gap h uniform(0,π/2), independent (uniform smaller angular gap and rotation symmetry). Endpoints m±h. Local coordinate u=θ−m. Write B=e^{2im}(s+i y) complex, base anisotropic term s cos2u+y sin2u. Exact compatibility formula from tangent deck theorem:
 y=[g'_N(p)+g'_N(q)−cot h(g_N(q)−g_N(p))]/(4 sin²h)
   =−sin(Nm)[N cos(Nh)−cot h sin(Nh)]/sin²h.                (1)
Let α=Nm, β=Nh, φ_±=α±β. Affine coefficients for zero at ±h and derivative constraints:
 a_g=(g'_q−g'_p)/(2 sin h)=−2N cosα sinβ/sin h,
 b_g=−(g_q−g_p)/(2 sin h)=2 sinα sinβ/sin h,
 c_g=−(g_p+g_q)/2−a_g cos h.
Anisotropic coefficients contribute −4s cos h to cos u, −2y cos h to sin u, and constant to fit values. Thus exact pzero compatible restriction
 W_s(u)=W_0(u)+(s/2)K_h(u),
 K_h(u)=D_p²D_q²=4(cos u−cos h)²,
 W_0(u)=2y sin u(cos u−cos h)+a_g(cos u−cos h)
                   +g_N(m+u)−(g_p+g_q)/2+b_g sin u.       (2)
Each has double zeros at ±h, shape line longitudinal parameter s. Since K_h>0 off endpoints, strong ray exactly s>s_min where
 s_min=2 sup_{u≠±h} [−W_0(u)/K_h(u)],
ratio extends continuously through endpoints by double-zero division (K exact quadratic zeros). Finite supremum. For s>s_min, strict nonnegative off contacts, positive contact second derivatives since W_s≥positive constant K. Conversely s<s_min fails nonnegative, and s=s_min (ratio attained somewhere on compact circle) gives extra contact if in complement or degenerate contact if endpoint, so not strict strong. Thus no approximation in ray model for any N.

For two pairs relative midpoint d=m2−m1 (mod2π), δ=2d, normal offsets y1,y2. Nonparallel sinδ≠0 a.s. Exact infinite-line intersection longitudinal coordinates:
 x1=(y1 cosδ−y2)/sinδ, x2=(y1−y2 cosδ)/sinδ.             (3)
Strong common shape iff x_i>s_min,i. Also x1+x2=(y1−y2)cot d.

## 2. Uniform near-parallel necessity down to h of order 1/N

Let phase size M0=max{|sinφ_-|,|sinφ_+|,1+cosφ_-,1+cosφ_+}. M0≥0 bounded, zero only both endpoints exactly minima (null). From g derivatives and values, for h≥C0/N (C0 fixed sufficiently large), since sin h≥c h, cot h≲1/h:
 |y|≤ C N M0/sin² h, |a_g|≤ C N M0/sin h, |b_g|≤C M0/sin h. (4)
Here sum/difference of sin phases bounded M0, difference cos values bounded M0; division by sin h from (1) gives first bound when N sin h≥constant. Constants universal.

Choose endpoint whose phase realizes M0. Select displacement v/N with |v|≤2π such that high-frequency tangent Taylor residual
 g_N(p+v/N)−g_N(p)−g'_N(p)v/N =2[cos(φ+v)−cosφ+v sinφ] ≤−2 M0.
If M0=|sinφ|, take v=−2π sign sinφ (same cosine, negative linear). If M0=1+cosφ, choose nearest minimum in direction with v sinφ≤0 (distance≤2π), high residual≤−2(1+cosφ). 
At u within 2π/N of either contact u=±h, low-frequency part of W0 has second derivative size ≤C(|y| sin h+|a_g|+|b_g|)≤C N M0/sin h. Crucial factor sin h: second derivative of sin u(cos u−cos h) is sin u(cos h−4 cos u), and |sin u|≤C sin h when h≥C0/N. Thus low Taylor remainder at chosen displacement ≤C M0/(N sin h)≤M0 by taking C0 sufficiently large and fixed. W0(p)=W0'(p)=0, so W0(p+v/N)≤−M0. Kernel there K_h≤C sin²h/N² (distance to own contact≤2π/N, to other ≤2 sin h+2π/N). Therefore strict supporting s entails
 s≥ c N² M0/sin²h ≥ c' N |y|, with positive s if M0>0.     (5)
This uniform bound holds h≥C0/N, no need h≥1/sqrtN. If chosen displacement equals other endpoint, W0 would be0 contradiction to negative, so at large C0 not possible (contact separation≫2π/N).
 
If both pairs h_i≥C0/N and strong common shape, (3),(5) imply
 c' N (|y1|+|y2|) ≤ x1+x2=(y1−y2)cot d ≤ (|y1|+|y2|)|cot d|.
If both offsets zero, generic transverse intersection B=0 cannot meet positive starts at M0>0, so no event except null. Cancel otherwise: |tan d|≤C/N, i.e. d lies O(1/N) of 0 or π mod2π. This uniform localization will provide compact λ support. No independence assertion about phases used here.

## 3. Both ultra-short pair regions contribute o(1/N), not merely O(1/N)

Need control h≤C0/N to get exact first asymptotic constant. Write h=x/N, x∈(0,C0] fixed; α=Nm uniform independent of gap. From (1)
 y/N³ → Y0(x,α)=−sinα (cos x−sin x/x)/x².
For a.e. (x,α), Y0≠0 (nonidentically-zero analytic cos x−sin x/x has isolated zeros; sinα zeros). Also a_g/N²→−2 cosα sin x/x, b_g/N→2 sinα sin x/x. Evaluate W0 at u=v/N for FIXED v:
 cos(v/N)−cos(x/N)∼(x²−v²)/(2N²), sin(v/N)∼v/N.
Then (2) tends explicit function
 Wlim(v)=Y0 v(x²−v²)
          −cosα sin x (x²−v²)/x
          +2 cos(α+v)−2 cosα cos x
          +2 sinα sin x ·v/x.
If Y0≠0, as signed v goes to infinity choose fixed v of suitable sign/large magnitude with Wlim(v)<0 (nonzero cubic leading −Y0 v³; remaining at most quadratic), v≠±x. Also N^4 K_h(v/N)→(v²−x²)²>0. Therefore s_min/N^4 has positive liminf c(x,α)>0. Even though y~N³, minimum ray start at least N⁴ locally at generic phases.
 
Now pair1 h1≤C0/N, h2≥ε>0 fixed lower. For fixed x,α and relative d away from finitely sin2d=0, y1=O_{x,α}(N³), y2=O_ε(N) uniformly other phases. Intersection x1 from (3)=O_{x,α,d,ε}(N³), cannot exceed s_min,1~N⁴ for a.e. x,α. This exclusion holds independently of N-dependent phase of other pair. Param measure of first h interval dh1=(1/N)dx, midpoint phase α exactly uniform, d independent uniform, remaining h2 uniform. Dominated convergence implies N times joint probability of co-serving with h1≤C0/N,h2≥ε tends0. Region h1≤C0/N,h2<ε has N times probability O(ε) by independent gaps. Let ε↓0. Symmetric other pair. Thus ultra-short cases o(1/N), enough no unexamined leading contribution from degenerate near-diagonal support.
 
Combine §2: relevant leading d near0 orπ on scale1/N. For h_i≥C0/N but some h_i<ε, probability with co-serving ≤C/N * O(ε), since angular gap choices independent of d and necessary near-parallel band width O(1/N). Thus after multiplying by N can truncate both h_i≥ε then ε↓0.

## 4. Fixed positive gap ray-start asymptotics, uniform phases

For h∈[ε,π/2], (|B_0|,|a_g|,|b_g|=O_ε(N)), so low part of W0 second derivative globally O_ε(N). Use nearest endpoint p (or q) with circular angular distance |u| from it, set v=N u. Taylor low part matched value/first derivative gives for fixed v:
 W0(p+v/N)=2[cos(φ+v)−cosφ+v sinφ]+O_ε(v²/N).
Kernel N²K_h(p+v/N)/(v²)→4 sin²h uniformly on bounded v (include v=0 by regular quadratic limit). Thus minus ratio −W0/(N² K_h) converges uniformly on bounded v, h≥ε, all phases to F(φ,v)/(4 sin²h).
Outside bounded v, use global estimate |W0|≤C(1+N|u|)+C_ε N u² (bounded high cosine and derivative at contact plus low remainder). For h≥ε and nearest endpoint, K_h≥c_ε u² on circle. So |W0|/(N² K_h)≤C_ε(v^(-2)+|v|^-1+N^-1). Sup contribution from |v|≥R small uniformly N large, R↑∞. T continuous in phase: F continuous including v=0 Taylor, tail uniformly→0, so sup approximated by compact v supremum including0 as value. T≥0 and bounded≤1 by elementary cosine second derivative. One can exactly restrict supremum to |v|≤2π: choose sign of v opposite sinφ, then F=2 cosφ(1−cos|v|)/v²+2|sinφ|(|v|−sin|v|)/v². For |v|≥2π the second coefficient ≤1/π since v²/(2π)−v+sin v nondecreasing from zero for v≥2π. If cosφ≤0, v=2π dominates; if cosφ≥0, first coefficient ≤1/π² and second≤1/π, both dominated by v=π's coefficients. Also T≥c max{|sinφ|,1+cosφ} using same v choices §2. Consequently
 s_min/N² → max(T(φ_-),T(φ_+))/(2 sin²h)                  (6)
uniform h≥ε and phases (difference from limiting phase function tends0). Meanwhile by (1)
 y/N → Y(h,α,β)=−sinα cosβ/sin²h                           (7)
uniform h≥ε. This ray-start limit is intrinsic local supporting parabolic envelope, not assumed smooth positivity for all high-frequency offsets.

## 5. Phase averaging and exact asymptotic constant

Use d uniform mod2π. Near-parallel bands d=d0+λ/N, d0∈{0,π}, wrap at0, signed |λ|≤C by §2. density dd/(2π)=dλ/(2π N) each branch. α=Nm1 uniform circle independent d, h1,h2; set β_i=Nh_i mod2π, α1=α, α2=α+N d0+λ. For λ≠0 fixed, cos2d→1, N sin2d→2λ, so from (3),(7)
 x1/N²,x2/N² → (Y1−Y2)/(2λ).
With (6), limiting strict ray event indicator as in (B).

**Averaging**: for continuous test on h∈[ε,π/2] and phase β∈circle, integrated h uniform with β=Nh mod2π converges to product measure uniform h and uniform β. Partition h into intervals length2π/N, uniform continuity in slowly varying h, average phase exactly one period, partial endpoint intervals negligible. Independent h1,h2 gives product convergence; α,λ independent continuous. On d0=π branch if N odd, α2 shifted π; absorb by replacing uniform β2→β2+π, since sin(α+π)cos(β+π)=sinα cosβ, phases (α+π)±(β+π) equal α±β mod2π. Thus parity no difference. 
Indicator boundary null under limiting product measure: λ=0 null; Yhat_i=−sinα_i cosβ_i nonzero a.e.; τ_i=V_i/(2sin²h_i). Equality (Y1−Y2)/(2λ)=τ1 implies
 (Yhat1−λ V1)/sin²h1=Yhat2/sin²h2.
For fixed phases,λ,h1, Yhat2≠0; strictly monotone sin² h2 on(0,π/2) gives at most one h2 solution. Equality τ2 similarly with Yhat1. Fubini. Thus weak convergence of product phases and uniform convergence (6),(7) on h≥ε, |λ|≥ε' gives indicator integral limit (boundary negligible by continuous tests/neighborhood). Drop λ near0 measure≤2ε', let ε'↓0. Then ε↓0 for gap cut using §3 and uniform band width §2. Both branches equally contribute factor1/π, yielding (A),(B).
 
Finiteness of κ: explicitly T≥|sinφ|/π by v=opposite-sign 2π. Hence |Y_i|≤2π τ_i because sinα cosβ=(sinφ_++sinφ_-)/2; hence condition in (B) requires |λ|<2π when maxτ>0 (a.e.). So compact λ support, integrand≤1. Positivity: choose h_i in fixed interior bands, α with sinα≥3/4, cosβ1≤−1/2, cosβ2≥1/2 (positive probability neighborhoods), small positive λ uniform in a fixed sufficiently short interval keeps sin(α+λ)≥1/2. Then Y1−Y2≥c>0, τ_i bounded uniformly by positive gap away0 and T≤1, so inequality true for sufficiently small λ. Thus 0<κ<∞. All convergence proofs are deterministic averaging of explicitly defined ray compatibility, no unknown stochastic clustering assumption.

Consequence for uniform-density rare hierarchy whenever applicable pure N tangent: shape scalar π_N decays exactly inverse N, hence leading rare coefficients proportionally decay (remaining d_a,R0 shape independent). Analytic nonconic does not enforce universal positive compatibility probability; oscillation frequency controls rare sharing. High-order tangent is normalized effective model; actual positive-e near-round curve may require e chosen dependent N, and no uniform e,N transfer claimed here.

Optional noncertified phase Monte Carlo sanity (NOT part of proof): 5,000,000 iid phase/gap/uniform λ∈[−2π,2π] tests, T tabulated on 8192 phase grid and 4097 v-grid;235071 accepted, κ estimate 4*(235071/5000000)=0.1880568, sampling SE≈0.000379 excluding deterministic discretization error. Do not report this as numerical certificate. The native replay exact Fourier/ray decomposition on 1620 rational positions plus 12 numerical fixed-gap threshold sanity comparisons; coefficient theorem analytic.
