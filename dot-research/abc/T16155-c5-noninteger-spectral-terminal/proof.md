# Spectral-parity terminal topology for non-even powers on the Euclidean round sphere

Status: analytic theorem, independently reviewed by root. Extends harmonic terminal phase theorem from even p to all other finite p at the exact uniform-energy threshold, and gives a finite-width terminal sphere below it whenever negative spectral space finite. Includes a genuine finite-support vs completed discrepancy for CLOSED exact threshold at non-even p with finitely many negative modes. No arbitrary intermediate scales or intrinsic p-Čech asserted.

## 1. Statement

Let X=S^(k−1)⊂R^k, k≥2, with actual Euclidean chord metric; p≥1 finite, α=p/2 not an integer. Let
         E(μ)=∫∫||x−y||^p dμ(x)dμ(y),   A₀=E(ω)
where ω rotationally invariant uniform probability. Write m=floor α (integer ≥0). Exact harmonic-sign classification:
- If m odd, kernel's negative nonconstant harmonic eigenspaces consist precisely of degrees 1,3,...,m. Let N_−=binom(k+m−1,m).
- If m even, kernel has infinitely many negative modes (all sufficiently high degrees are negative).

At the exact ORIGINAL STRICT scale R^p=A₀ (energy E<A₀):
- m odd: both finite-support and all-probability metric VR_p have homotopy type S^(N_−−1).
- m even: both are contractible.

For m odd there is also a positive width Δ>0 so the entire strict interval A₀−Δ<R^p≤A₀ and closed A₀−Δ≤R^p<A₀ consists of the same S^(N_−−1) homotopy type for both variants, with scale inclusions equivalences (common direction map). At all scales STRICT R^p>A₀ both finite and completed contractible. For CLOSED convention R^p>A₀ same. At CLOSED exact R^p=A₀:
- completed all-probability contractible for every m;
- finite-support retains S^(N_−−1) if m odd, and is contractible if m even.

Thus for example S¹ or any positive-dimensional sphere, p=3, at closed R^p=A₀ the finite metric VR has original sphere homotopy type while completed one is contractible. This is an actual boundary finite/completed difference; the external printed Q2 concerns STRICT scales, where we prove equivalence within stated scope, so not a contradiction to its stronger hope.

Uniform energy explicit for k≥2:
      A₀=4^α Γ(α+(k−1)/2) Γ(k−1) /
                   [Γ((k−1)/2)Γ(α+k−1)].
For k=1 two-point sphere all probabilities finite and behavior direct: S⁰ to contractible at uniform energy 2^(p−1), endpoint convention usual, no discrepancy.

External source: Adams–Mémoli–Moy–Wang AGT24(1) 2024, arXiv:2109.15061 §9 Q5 PDF p48 asks p≠2 VR/Čech spheres all scales, Q2 finite vs complete. This gives an exact broad terminal spectral classification (for every finite p, with even-integer companion), final phase and some lower interval, not full all-radii answer or intrinsic Čech. It uses natural Euclidean chordal metric not geodesic.
Even p terminal companion:
 T16120 (even harmonic terminal phase)
Small extrinsic scales all p previously:
 T16125 (small extrinsic scales)

## 2. Exact harmonic eigenvalues and uniform summability

Use real spherical harmonics H_l on S^(k−1) with orthonormal basis Y_(l,j) for rotational probability ω. Kernel (2−2x·y)^α has Funk–Hecke eigenvalues a_l with a_0=A₀. For k≥2, set a=(k−3)/2≥−1/2. Funk–Hecke gives positive constant times
   ∫(2−2t)^α P_l^(a,a)(t)(1−t²)^a dt / P_l^(a,a)(1).
Here k=2 Jacobi P_l^(−1/2,−1/2) normalized is usual Chebyshev cos(lθ), and circle Fourier integral gives exactly same weighted formula. For k>2 standard spherical Funk–Hecke. Use Jacobi Rodrigues:
   P_l^(a,a)(t)(1−t²)^a=(−1)^l/(2^l l!) (d/dt)^l(1−t²)^(a+l).
Integrate by parts l times. Even when noninteger α and l>α, boundary terms vanish at t=1: if j derivatives hit kernel and l−1−j hit weight, product has exponent (α−j)+(a+l−(l−1−j))=α+a+1>0. At t=−1 kernel smooth, weight derivatives vanish since exponent≥a+1>0. Final integrand near t=1 exponent α−l+a+l=α+a>−1; at −1 exponent a+l≥−1/2. To justify formally integrate on trimmed interval and pass limit with these bounds. Thus derivative contributes (−1)^l α(α−1)...(α−l+1) and beta integral
   ∫(1−t)^(α−l)(1−t²)^(a+l) dt
   =2^(α+2a+l+1) B(α+a+1,a+l+1).
Use P_l(1)=Γ(l+a+1)/(Γ(a+1)Γ(l+1)) and simplifying (all constants independent of l) to get exact ratio
          a_l/A₀ = (-α)_l/(α+k−1)_l,                        (1)
where (-α)_l is rising factorial (nonzero since α noninteger). Because (-α)_l has l negative factors for l≤m+1, and exactly m+1 negative factors for l>m+1, sign alternates initially and tail sign constant (−1)^(m+1). This is the stated negative spectrum classification. In particular for m odd negative degrees exactly odd≤m; harmonic dimension telescopes to N_− as in even companion.

Gamma expression
    a_l= A₀ Γ(l−α) Γ(α+k−1) /[Γ(−α) Γ(l+α+k−1)]
for large l implies |a_l|=O(l^(−2α−k+1)) by elementary gamma ratio asymptotics. Harmonic dimensions d_l=O(l^(k−2)) (for k=2 exactly2 for l≥1), so Σ_l |a_l| d_l converges since α>0. Addition theorem bound |Σ_jY_(l,j)(x)Y_(l,j)(y)|≤d_l by orthonormal basis/rotational invariance (ΣY² constant d_l). Thus harmonic kernel expansion converges absolutely and uniformly in x,y; it has these coefficients and agrees with original continuous kernel since polynomials/harmonics dense on sphere. No exchange of nonabsolutely convergent series.

Introduce weighted real Hilbert feature vector
        Ψ(x)=( sqrt(|a_l|) Y_(l,j)(x) )_(l≥1,j).
Its squared norm M²=Σ_l |a_l|d_l finite and constant; continuous as uniform sum of finite coordinate truncations (uniform square tail bound). Moment z(μ)=∫Ψ(x)dμ is continuous into Hilbert by compactness and uniform feature approximations. It decomposes orthogonally into negative coordinate Hilbert space H_- and positive H_+. Exact energy identity
           E(μ)=A₀ + Q(z),   Q(z)=−||z_-||²+||z_+||².       (2)
Uniform ω moment zero; conversely if z=0 then all nonconstant harmonic moments zero because all a_l≠0, and sphere polynomial restrictions (finite harmonic sums) uniformly dense in continuous functions by Stone–Weierstrass. Hence μ must equal ω. In particular no finite-support μ has z=0 for k≥2 (ω nonatomic).

A₀ beta expression follows as in even companion using t=x·y and u=(1−t)/2 beta((k−1)/2,(k−1)/2).

## 3. Continuous finite-support approximation of ANY moment measure, with adjustable accuracy

For each positive integer n, choose a fixed finite cover of sphere by sets on which Ψ varies in Hilbert norm less than 2^(-n), possible by continuity compactness. Pick representative x_i for each and continuous partition φ_i subordinate. Fixed operator
       T_n(μ)=Σ_i (∫φ_i dμ) δ_(x_i)
is continuous probability map, finite support, with ||z(T_nμ)−z(μ)||≤2^(-n) uniformly over all μ (integrate feature deviations). For an arbitrary positive continuous tolerance ε≤1 depending on other parameters, define real r=max(1,log₂(1/ε)+2), n=floor r, θ=r−n, and operator
          A_ε(μ)=(1−θ)T_n(μ)+θT_(n+1)(μ).
It is jointly continuous in μ,ε>0 (at integer r adjacent formulas match), finite support, error≤2^(-n)≤ε. Thus adaptive accuracy is continuous even as ε approaches0 at excluded boundary (at each positive ε locally only finitely many n). It gives approximate finite support preserving Hilbert moment to any chosen positive tolerance; never claim exact infinite moment representation by finitely many atoms.

## 4. Finite negative spectral case (m odd): target measure and full terminal interval

Here H_- finite dimensional N_−. For unit v∈S(H_-), define finite harmonic polynomial
           g_v(x)=Σ_(negative l,j) v_(l,j)/sqrt(|a_l|) Y_(l,j)(x).
It has uniform mean0 and uniformly bounded sup norm G over unit v and sphere, by finite sum and Cauchy–Schwarz. Choose fixed c>0 with cG≤1/2 (e.g. c=1/[2(1+G)]). Then actual probability μ_v=(1+c g_v)ω is continuous in v, positive density, and has EXACT weighted moment z(μ_v)=c v (pure negative, positive coordinates zero) by orthonormality. Choose Δ=c²/4. Since actual moment realizable, automatically c≤M.

Consider scale h=R^p=A₀−δ with 0<δ≤Δ (strict allow δ=0 separately). For admissible μ write z_- = a v with a=||z_-||>0, b=||z_+||; energy satisfies a²−b²>δ or ≥δ accordingly. Mix to ideal μ_v. The moment negative length a_t=(1−t)a+t c, pos b_t=(1−t)b. The squared difference is
       a_t²−b_t²=(1−t)²(a²−b²)+2t(1−t)ac+t²c².
Since a≥√δ and c>√δ, it remains >δ in strict or ≥δ closed; for t>0 gap over δ at least
       t κ, κ=min{2√δ(c−√δ), c²−δ}>0
from subtracting δ[(1−t)²+2t(1−t)+t²] and combining coefficients. Thus for completed all-probability spaces ideal map to μ_v gives a strong deformation retraction onto pure-negative density sphere v↦μ_v, injective recovered by direction map, exact.

For finite-support space replace ideal μ_v by ~ μ_v=A_ε(μ_v) with a single fixed positive ε so small that ε<c/4 and (2M+1)ε<κ/2, ε≤1. Then ideal mixture and actual finite mixture moments differ by tε; quadratic-form difference in (2) has absolute value at most 2M tε+t²ε²≤(2M+1)tε (ideal weighted moment norm≤M as moment of probability). Therefore actual mixture stays under same strict/closed threshold (t>0 margin, t=0 original). Its endpoint finite target family ~ μ_v admitted and continuous. This gives homotopy id of finite space to ~ μ composed with direction map v=z_-/||z_-||. Direction of target differs from v by <1 (since target negative moment within epsilon<c/4 of c v), so normalized straight interpolation gives homotopy back to id on unit sphere. Thus mutual homotopy equivalence (not claiming exact strong retraction in approximate finite case). Since direction map is same at every scale in terminal phase and commutes with all inclusions, those inclusions and finite-completed equivalences follow. Bounds include closed δ=Δ and strict δ<Δ as stated (strict δ=Δ also would work, but not needed).

At exact uniform scale δ=0, original strict admits Q<0, hence a>0 but arbitrarily small; uniform approximation margin not available. In completed case ideal construction works directly. For finite case define positive continuous tolerance
       ε(a)=min{a c,c²}/[8(M+1)]  further capped by c/4 and 1/2.
Use adaptive approximated target A_ε(a)(μ_v). The ideal gap for t>0 at δ=0 is at least
     2t(1−t)ac+t²c² ≥ t min(2ac,c²)≥ t min(ac,c²).
The same quadratic error bound (2M+1)tε(a) is strictly less than half gap, so finite mixture remains strictly admitted for t>0 (at t=0 original strict). Now homotope adaptive endpoint to fixed finite ~ μ_v with error≤c/4 from ideal, by linear mixing these two approximations: their moments stay within c/4 of pure negative c v, so negative norm≥3c/4, positive≤c/4, Q<0. Thus finite space at exact strict threshold still homotopy equivalent to sphere via direction map and fixed target family, same natural inclusion conclusion.

For CLOSED exact threshold and FINITE-support measures only, Q≤0. If a=0 then b=0 too, forcing μ=ω which is not finite, impossible. Thus a>0 and the same adaptive argument works: at t=0 original may have Q=0 (closed allowed); all t>0 gap strictly positive, so output and later homotopies within strict region. This proves finite closed sphere homotopy at exact equality. For completed closed, ω exists and directly contracts the space (see §6), so finite→completed at this exact endpoint is NOT a homotopy equivalence (sphere positive-dimensional since k≥2 and N_-≥k).

## 5. Infinite negative spectral case (m even): exact critical strict and finite-closed contraction

Now H_- separable infinite-dimensional Hilbert space. We need pure-negative realizable targets for arbitrary direction v∈S(H_-), not generally exact arbitrary infinite-dimensional v due rapidly decaying weights. Use continuous approximation by finite-coordinate directions.

Choose countable dense unit vectors w_i of finite coordinate support in H_-. Cover S(H_-) by open balls of radius1/4 about them (metric paracompact). Choose locally finite continuous partition of unity subordinate to this cover/refinement, assigning each φ_i its finite vector w_i. Let w(v)=Σφ_i(v) w_i. Locally only finitely terms and finite coordinates, with ||w(v)−v||<1/4. Normalize v~(v)=w(v)/||w(v)||, well-defined continuous, locally finite-coordinate, and ||v~−v||<1/2 hence <v,v~>>1/2. Define finite polynomial
      g_v(x)=Σ_(negative l,j) v~_(l,j)/sqrt(|a_l|) Y_(l,j)(x),
which depends continuously on (v,x), locally finite sum so its sup norm continuous. Set
      c(v)=1/[2(1+||g_v||_∞)]>0.
Then μ_v=(1+c(v)g_v)ω actual probability with pure negative moment c(v)v~ and no positive component. This is continuous in v; positivity uniform within each v neighborhood, c need not bounded below globally.

At exact critical h=A₀ strict any μ has z_- =a v with a>0 and Q<0; for CLOSED finite support same a>0 reasoning as §4. Mix to ideal μ_v. Negative part along v and v~ may not collinear, but exact quadratic gap
    -Q(z_t)=(1−t)²(-Q(z))+2t(1−t)a c(v)<v,v~>+t²c(v)²
           ≥ t min{a c(v), c(v)²}>0   for t>0,
using -Q(z)≥0 and alignment>1/2. So completed strict homotopy to direction-target exists, and all further μ_v have strictly negative energy. For finite version approximate μ_v with adaptive ε(a,v)=min{a c(v), c(v)²}/[8(M+1)], capped by c(v)/4 and1/2. The same quadratic error bound as §4, ≤(2M+1)tε(a,v), leaves positive gap. Then mix adaptive target to fixed v-dependent finite approximation of ideal μ_v with error ≤c(v)/4 (continuous tolerance in v, using §3). This interpolation stays in pure-negative neighborhood (negative norm≥3c/4,error pos≤c/4), hence strictly admitted. Thus finite critical space homotopic from identity to continuous target map of its negative direction v; completed directly ideal map. All constructions also preserve closed finite initial points with Q=0 and move them to strict for t>0.

The unit sphere of infinite-dimensional separable real Hilbert is contractible, with explicit homotopy: identify H_- with ℓ², unilateral shift S e_i=e_(i+1) has no nonzero eigenvector, so (1−t)v+t S v never zero for unit v, normalize to pass to S v orthogonal e₁. Then cos(πt/2) S v+sin(πt/2)e₁ contracts it to e₁ in unit sphere. Compose this path with continuous ideal target map v→μ_v (completed) or fixed v-dependent finite approximation (finite), all of strictly admissible energy. Concatenation contracts entire strict completed and strict finite spaces at h=A₀, and also closed finite space there. Closed completed contractible by uniform mixing. This proves all asserted critical homotopy types for infinite negative spectrum. No uniform terminal width below A₀ asserted in this infinite case.

## 6. Above-uniform final phase for every non-even p

For completed all probabilities, μ→ω linearly scales weighted moment z by (1−t). Then E(μ_t)=A₀+(1−t)²(E(μ)−A₀), so when h>A₀ strict or h≥A₀ closed, uniform contraction stays admitted.

For finite-support spaces when h>A₀ (either convention), choose one fixed finite approximation ν=A_ε(ω) with moment norm≤ε small. Then E(ν)≤A₀+ε²<h, and cross kernel energy between any μ and ν is, by uniform harmonic expansion, A₀ plus signed inner product z(μ),z(ν), ≤A₀+Mε<h. Choose ε accordingly. Linear mix to ν has energy convex weighted combination of E(μ), cross energy, E(ν), so remains under same threshold for all t, contracts entire finite sublevel. This completes final-phase proof without impossible exact noninteger finite spherical design.

## 7. Scope and naturality

At strict original h=A₀ and in finite-negative terminal interval, equivalence between finite and completed follows via same direction map (finite case) or because both contractible (infinite case). Closed equality genuinely differs only when finite negative dimension, not a contradiction to printed strict finite/completed question. For all positive p the final phase above uniform energy is contractible; for non-even finite-negative intervals α bracket odd floor, uniform lower interval sphere dimension as above; infinite-negative case exact critical contractible but topology below not determined here. Even p companion handles all finite harmonic terminal phases. No assertion of all intermediate scales, intrinsic geodesic metrics, or Čech_p outside earlier results.