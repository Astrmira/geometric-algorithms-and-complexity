# A1: quadratic-degenerate Gaussian rotation and an exact spectrum-driven transition including exponentially small symmetry breaking

## Scope

For a fixed true strict query transcript let its correct region be D={x: u_i·x<1}, x=q−q0. The u_i are nonzero normalized squared-distance comparison gradients divided by the true slack. Remove duplicate identical tests. Fix a positive covariance spectrum; rotate the covariance Σ over its compact orthogonal orbit, and use Gaussian perturbation N(0,σ²Σ). Write
f_i(Σ)=1/(u_i^T Σu_i), f=min_i f_i,
E_σ(Σ)=probability at least one row fails, c=max_Σ f(Σ).

Prior A1-covariance-entropy-balance-sharp-failure-premium.md proves the first-order conical small-noise law with an O(σ²) rotation. Present result gives a genuine second-order law, then a fully analyzed three-test physical symmetric stock with three different optimizer behaviors as the ratio of the two eigenvalues passes 2. The critical behavior lies beyond every algebraic power of σ.

## 1. General quadratic-isolation theorem

Assume c is attained at a unique covariance Σ*, with a smooth local orbit chart θ=0. Active indices I have f_i(0)=c. Assume every active first derivative vanishes and
f_i(θ)=c+q_i(θ)+O(||θ||³), i∈I,
where each q_i is a homogeneous quadratic form. Suppose the local isolation condition
min_{i∈I} q_i(θ) ≤ −η ||θ||²
holds for some η>0 in all chart directions. Then every actual minimizer θ_σ lies at O(σ), and all cluster limits of θ_σ/σ lie in the (nonempty compact) minimizer set of
F(z)=Σ_{i∈I} exp(−q_i(z)/2).
Moreover, with a_σ=(σ/√(2πc))exp(−c/(2σ²)),
E_σ(Σ_σ) ~ a_σ min_z F(z).
There is no claim that the minimizer of F is unique or nonzero; below both effects occur.

Proof. Uniform positive upper/lower bounds on the f_i and the ordinary union / largest halfspace bounds imply by Mills estimates c−f(Σ_σ)=O(σ²), exactly as in the preceding first-order packet. Uniqueness and compactness imply Σ_σ→Σ*. Quadratic isolation now implies ||θ_σ||=O(σ), since f(θ)≤c−η||θ||²+O(||θ||³). On θ=σ z for z in compact sets, active margins are c+σ² q_i(z)+O(σ³), so the normalized one-row failure tends uniformly to exp(−q_i(z)/2). Inactive rows have an exponential gap. Distinct active pair intersections are exponentially smaller than a_σ by the sum-of-standardized-normals tail argument (positive correlations strictly below 1 unless identical rows, removed; opposite rows cannot fail together). Thus E_σ(σ z)/a_σ→F(z) locally uniformly. Isolation makes F≥exp(η||z||²/2), so it is coercive; compactness of normalized minimizers and comparison with each fixed z prove the claim. If the orbit is a singleton the statement is trivial.

## 2. Physical symmetric three-test stock and exact limiting potential

Let the covariance spectrum be (κ,1), κ>1, and Σ(θ)=R_θ diag(κ,1) R_θ^T using counterclockwise rotation. The three normalized true comparisons are
u_+=(1/√κ,0), u_−=−u_+, u_0=(0,1).
They all have f_i(0)=1. In the local angle chart at the robust covariance diagonal,
A=(κ−1)/κ, B=κ−1,
f_+(θ)=f_−(θ)=1/(1−A sin²θ),   f_0(θ)=1/(1+B sin²θ).
Since f_0<1 away from θ=0 modulo π, the diagonal covariance is the unique global maximin, c=1. The active quadratic terms are Aθ²,Aθ²,−Bθ², satisfying isolation. The general potential is
F(z)=2 exp(−A z²/2)+exp(B z²/2).
As a function of z² its derivative is −A exp(−A z²/2)+(B/2)exp(B z²/2).

If 1<κ<2, B<2A, so there are exactly two minimizers ±z* where
z*² = [2/(A+B)] log(2/κ)>0.
Every true global minimizer approaches one of ±σ z* to o(σ); both branches occur because the actual objective is even in θ (reflection of the x₁ coordinate interchanges u_+ and u_− and preserves u_0). Its failure is asymptotic to a_σ F(z*) rather than a_σ F(0)=3a_σ, with F(z*)<3. Thus a genuine order-σ symmetry-breaking rotation replaces the generic order-σ² first-order law.

For κ≥2 the potential has its unique minimizer at zero, so all actual optimizing angles are o(σ). This alone cannot distinguish zero exactly from a smaller nonzero angle. We resolve that below.

All three tests are actual nearest-distance comparisons, not merely abstract linear functionals. Choose incumbent w=0 and q0=(0,1/100). For u_i take p_i=t_i u_i, t_i=(2+2 q0·u_i)/||u_i||². Thus p_±=(±2√κ,0), p_0=(0,101/50), all distinct, and ||p_i−q0||²−||q0||²=2t_i>0. Consequently the actual normalized comparison for perturbation x is u_i·x<1. Starting at w, a fixed greedy policy compares each neighbor against the incumbent; on the prescribed transcript all lose and w remains. This realizes exactly D (zero-measure tie boundaries immaterial). For rational κ these coordinates are rational or explicit algebraic numbers; comparisons under rotations with rational tan θ are exact rational squared quantities.

## 3. Derivative control of exponentially small intersections

Let φ_σ=φ(1/σ), p_σ=Φbar(1/σ), where φ is the standard normal density, Φbar its upper tail. In this stock let S(θ)=2Φbar(√f_+(θ)/σ)+Φbar(√f_0(θ)/σ), the sum of marginal failures. Let J(θ) be the sum of the two intersections of the respective ±x₁ failures with the x₂ upper failure. The opposite x₁ failures cannot coincide, so E=S−J exactly, and each function is even.

We will use the following explicit derivative gap. For any fixed small neighborhood of θ=0 and derivatives of order r≤4, the Gaussian density derivative wrt θ is the density times a polynomial in x/σ of degree at most 2r, with bounded coefficients. This follows by repeated differentiation of the positive-definite Gaussian density (the inverse covariance and its derivatives are bounded and smooth, as is the determinant). Differentiation can pass under the fixed-region integral by Gaussian domination. Absorb the polynomial into C exp(δ||Σ^{-1/2}x||²/(2σ²)) for any fixed δ>0. What remains is a broadened Gaussian density with variance factor 1/(1−δ), multiplied by a fixed constant. For a pair of distinct halfspaces, the same two-standardized-normal sum bound gives
|J^{(r)}(θ)|≤C_r exp(−c_J/σ²).
At θ=0 the correlations between either ±x₁ normal and x₂ are zero and margins are 1. Taking the neighborhood and δ sufficiently small, any fixed c_J<1 (in particular c_J>3/4) is valid. More generally, for correlation ρ_*<1 at active equal-margin point 1, the exponent can be any fixed number below 1/(1+ρ_*), using a sufficiently small neighborhood. This argument controls derivatives of intersections too, not just their probabilities.

## 4. Exact transition at κ=2

Set y=sin²θ; write S as a function of y. At y=0 let P(f)=Φbar(√f/σ). Direct differentiation gives
P'(1)=−φ_σ/(2σ),
P''(1)=φ_σ(1+σ^{-2})/(4σ).
Hence
S_y(0)=(B−2A) φ_σ/(2σ),
S_{yy}(0)=(2A²+B²) φ_σ (σ^{-2}−3)/(4σ).
For y=o(σ²) we have f_i−1=O(y), all derivatives of f_i bounded, and successive derivatives of P up to order three bounded by O(φ_σ/σ), O(φ_σ/σ³), O(φ_σ/σ⁵), respectively, uniformly on such shrinking ranges (the exponent relative to φ_σ is bounded). Taylor's theorem therefore controls S_y and S−S(0) uniformly at any θ=o(σ).

**κ>2.** The first derivative S_y(0)>0. For every nonzero θ=o(σ),
S'(θ)/θ ~ (B−2A)φ_σ/σ>0.
Evenness gives J'(θ)=O(θ exp(−c_J/σ²)), negligible relative to this. Thus for positive localized θ the actual derivative is positive, and for negative θ negative. All global minimizers have θ=o(σ) by section 2; a nonzero one could not be stationary. Therefore for every fixed κ>2 and all sufficiently small σ the unique optimal covariance is EXACTLY the maximin diagonal.

**κ=2.** Here A=1/2,B=1 and S''(0)=0 EXACTLY for all σ. We show that intersections still force a nonzero optimum, but at an exponential scale.

Let T(a,b;ρ) be the upper bivariate normal tail, and let a(θ)=√f_+(θ)/σ, b(θ)=√f_0(θ)/σ, ρ(θ) their normalized correlation. Then J=T(a,b;ρ)+T(a,b;−ρ). At θ=0, a=b=1/σ, a'=b'=0, ρ=0 and ρ'(0)²=(κ−1)²/κ=1/2. The identity
∂_ρ T(a,b;ρ)=φ₂(a,b;ρ)
follows by differentiating the bivariate Gaussian density, for which ∂_ρ φ₂=∂_x∂_y φ₂, and integrating both derivatives over the upper quadrant. Its second derivative at ρ=0 is ab φ(a)φ(b), by the derivative of that density. The threshold derivative terms of T at ρ=0 are the product terms because T(a,b;0)=Φbar(a)Φbar(b). Using marginal second angle derivatives −Aφ_σ/σ and Bφ_σ/σ gives
J''(0)=2p_σ(B−A)φ_σ/σ+2 ρ'(0)² σ^{-2} φ_σ²
      =p_σ φ_σ/σ+φ_σ²/σ² > 0.
Thus E''(0)=−J''(0)<0 for every σ>0: the exact diagonal is a strict local maximum, despite its maximin robustness. Since all global minimizers have θ=o(σ), for small σ they are nonzero interior stationary points, occurring in opposite signs.

For any such nonzero θ=o(σ), the exact S_y(0)=0 and the Taylor estimate give
S'(θ) ~ (3/4) φ_σ θ³/σ³
(with signed θ). Indeed S_{yy}(0)=(3/8)φ_σ(σ^{-2}−3)/σ and y~θ². At a minimizer S'=J'. By evenness and the derivative gap in section 3, |J'(θ)|≤C|θ|exp(−c_J/σ²), so
θ² ≤ C' σ³ exp(−(c_J−1/2)/σ²).
This is already exponentially small. Next Taylor expand the even J:
J'(θ)=J''(0)θ+O(θ³ exp(−c_J/σ²)),
using its vanishing third derivative at zero and the fourth derivative bound. Relative to J''(0)θ, the remainder is bounded by a constant times σ^5 exp((3/2−2c_J)/σ²)→0 because c_J>3/4 and J''(0)≥φ_σ²/σ². Mills' estimate gives J''(0)~φ_σ²/σ². Equating the two derivative expansions yields the exact optimizer scale
θ_σ² ~ (4/3) σ φ_σ,
or θ_σ = ± sqrt((4/3) σ φ(1/σ)) (1+o(1)).
In ordinary powers this is (sqrt(4/(3√(2π)))) σ^{1/2} exp(−1/(4σ²)), beyond every positive power of σ. All global minimizers have this magnitude; reflection supplies both signs. No unproved assertion of exactly two global minimizers is needed.

There is also a sharp improvement in the actual probability:
E_σ(0)−min E_σ ~ φ_σ³/(3σ).
Indeed S(θ)−S(0) ~ (3/16)φ_σ θ⁴/σ³ by the same y-Taylor expansion, while J(θ)−J(0)~J''(0)θ²/2. At θ²~(4/3)σ φ_σ these give respectively (1/3)φ_σ³/σ and (2/3)φ_σ³/σ. Their difference has the claimed nonzero coefficient.

This resolves all three asymptotic regimes on the SAME true three-test model: order σ nonzero optimum for κ<2, exponentially small optimum for κ=2, precisely zero for sufficiently small σ when κ>2. The critical distinction cannot be read from the leading Gaussian union exponent or the quadratic potential alone.

## 5. Independent exact controls and limits

A1-covariance-quadratic-critical-replay.js evaluates eight rational spectra, including two extremely close on opposite sides of 2 and exact equality. It constructs the actual squared-distance slacks (explicit algebraic x-coordinates allowed at κ=2), verifies 576 exact rational rotation/coefficient controls and 24 physical comparisons, and certifies four strict F(z)<F(0) improvements at rational z² by exact Taylor bounds on the exponential. It also checks 15 exact critical finite-σ coefficient identities for S_{yy} and the two terms of J''. A1-covariance-quadratic-critical-data.json records these values. These are independent algebraic and variable-sign controls; the symbolic Gaussian derivative proof, not a finite integral approximation, establishes the exponentially small scale.

The theorem concerns fixed spectrum and fixed true transcript stock, with σ→0 after choosing κ. It does not assert uniform convergence as κ→2, which is precisely the next possible crossover question. It does not optimize a union of distinct retrieval transcripts or claim a general finite-noise eigenframe solution.
