# A1: uniform finite-noise bifurcation and the full crossover near the critical covariance spectrum

## Result

Use exactly the real symmetric three-test stock of A1-covariance-quadratic-critical.md:
Σ(θ)=R_θ diag(κ,1)R_θ^T, κ>1;
u_±=±(1/√κ,0), u_0=(0,1).
The actual query stock is w=0, q0=(0,1/100), p_±=(±2√κ,0), p_0=(0,101/50), with true squared-distance comparison normals as before. We optimize the actual Gaussian failure probability E_σ at covariance noise scale σ. The robust diagonal θ=0 is unique for every κ.

Put φ_σ=φ(1/σ), p_σ=Φbar(1/σ), and
h_σ = p_σ + φ_σ/σ.
For every σ>0, 0<h_σ<1/2. Define the exact shifted critical ratio
κ_c(σ)=2 (1−h_σ)/(1−2h_σ)=2+2 h_σ/(1−2h_σ).
Then for every fixed compact interval of spectra 1<κ_min≤κ≤κ_max<∞, **uniformly for all sufficiently small σ and all κ in that interval**, the following is a global optimum classification:

* If κ≥κ_c(σ), the unique optimizing covariance is exactly the robust diagonal, including equality.
* If κ<κ_c(σ), there are exactly two opposite optimizing covariances, determined by a unique y_σ=sin²θ_σ>0. (The representation θ modulo π is used, so these are distinct covariance matrices.) No other global optimizer exists.

Moreover let κ=κ_σ→2, and suppose δ_σ=κ_c(σ)−κ_σ>0, with no lower restriction on the positive gap (it may be smaller than any exponential). Then
sin²θ_σ ~ θ_σ² ~ (2/3)δ_σ σ²,
E_σ(0)−min E_σ ~ δ_σ² σ φ_σ/12.
If δ_σ≤0 instead, the exact zero-angle optimizer above applies. These equivalents hold relative to the actual δ_σ, not merely its leading approximation. In particular κ_c−2~2φ_σ/σ. At the fixed old critical κ=2 the formulas recover θ²~(4/3)σ φ_σ and E(0)−min E~φ_σ³/(3σ). For κ_σ−2∼τ φ_σ/σ with τ<2 the leading magnitude is θ²~(2/3)(2−τ)σ φ_σ; τ>2 gives the exact diagonal. The full δ formula also resolves τ=2, which requires using the shifted cutoff rather than a leading-order condition.

This is a spectrum-dependent, physical finite-noise global classification in the stated fixed compact spectrum and sufficiently small σ range. The local curvature threshold is exact for all σ>0, but that alone is not asserted to classify global optima at large noise.

## 1. Exact local threshold

Write A=(κ−1)/κ, B=κ−1. The squared margins are f_1=1/(1−A sin²θ) for the two opposite x-axis tests and f_0=1/(1+B sin²θ) for the y-axis test. Let
S(θ)=2Φbar(√f_1/σ)+Φbar(√f_0/σ),
J(θ)=sum of the two possible joint failures,
E(θ)=S(θ)−J(θ).
Opposite x-axis failures are disjoint, so this is exact. At θ=0, S''(0)=(B−2A) φ_σ/σ. The bivariate derivative identity from the previous packet gives
J''(0) = 2p_σ(B−A)φ_σ/σ + 2[(κ−1)²/κ] φ_σ²/σ².
In detail, the standardized correlations are ±ρ(θ), zero at the diagonal with derivative ρ'(0)²=(κ−1)²/κ; thresholds have zero first-angle derivative; the correlation second derivative of the bivariate upper tail at ρ=0 is ab φ(a)φ(b) with a=b=1/σ. These are precisely the previous critical calculation without specializing κ.

Since B−A=(κ−1)²/κ=A B and B−2A=A(κ−2), subtraction gives
E''(0) = (A φ_σ/σ)[ (κ−2)−2(κ−1)h_σ ]
       = (A φ_σ/σ)(1−2h_σ)(κ−κ_c(σ)).
For z=1/σ>0, h(z)=Φbar(z)+zφ(z) has h'(z)=−z²φ(z)<0 and h(0)=1/2. Thus h_σ∈(0,1/2) and κ_c is well defined. Ordinary Mills estimates imply h_σ∼φ_σ/σ, so κ_c−2∼2φ_σ/σ. This identity gives the exact local curvature sign at all σ; next we prove a uniform global result for small noise.

## 2. Uniform localization and strict convexity in y=sin²θ

The angular failure function is even and π-periodic, and in fact depends only on y: the marginal thresholds depend on y and the two joint terms interchange under change of sign of the offdiagonal covariance. We regard it as E_σ(y) on [0,1]. In this section primes in y are indicated by subscripts.

**Uniform localization.** At any optimum, E≤3Φbar(1/σ) (compare diagonal). On the other hand E≥Φbar(√f_0/σ) since that individual failure is included. For κ in a fixed compact subinterval of (1,∞), f_0≥1/κ_max. Mills' ratio sandwich yields
exp((1−f_0)/(2σ²)) ≤ 3 (f_0+σ²)/√f_0,
with right side uniformly bounded. Thus 1−f_0=O(σ²) uniformly. Since f_0=1/(1+B y) with B bounded away from zero and infinity, all optimizing y lie in [0,Cσ²] for a constant depending only on the fixed compact interval.

**Exact positive marginal second derivative.** For P(f)=Φbar(√f/σ) and f(y)=(1± m y)^{-1} (m>0) we have f_y=∓m f², f_{yy}=2m² f³. Direct differentiation gives
d²/dy² P(f(y))
= [m² φ(√f/σ) f^{5/2}/(4σ)] [ f/σ²−3 ].
This formula follows from P'=-φ(√f/σ)/(2σ√f) and P''=φ(√f/σ)(1+f/σ²)/(4σ f^{3/2}). On y≤Cσ² and κ in the compact interval, the two m=A,B are uniformly positive, f=1+O(σ²), and the density factor is comparable from above and below to φ_σ. Hence
S_{yy}(y)≥c φ_σ/σ³
uniformly there for sufficiently small σ.

**Joint term in y.** In the angular chart near 0, both joint intersections have correlations zero at θ=0 uniformly in κ from the compact interval; all margins there are 1. The density derivative gap lemma of the prior critical packet gives bounds
sup |J''(θ)| + sup |J^{(4)}(θ)| ≤ C' exp(−c_J/σ²)
in a fixed neighborhood of zero, uniformly in κ, with any fixed c_J strictly below 1 obtained by sufficiently reducing the neighborhood and variance broadening. Here choose c_J>1/2. (The differentiations are of fixed-halfspace Gaussian integrals; parameter-dependent polynomial coefficients stay bounded on the compact spectral and angular range.)

We must not differentiate y=sin²θ by a singular factor at zero without justifying cancellation. Because J is even, J'(0)=J'''(0)=0. For x=θ² let K(x)=J(√x). Then |K'(x)|≤sup |J''|/2 by mean value. For x>0,
K''(x)=[θ J''(θ)−J'(θ)]/(4θ³).
The numerator equals ∫_0^θ[J''(θ)−J''(t)]dt. Since |J'''(s)|≤s sup |J^{(4)}| for s≥0, integration bounds its magnitude by (θ³/3) sup |J^{(4)}|. Thus K'' is bounded by that same exponential scale, extending continuously at zero by the even Taylor series. Now x=(arcsin√y)² is smooth at y=0, with bounded first and second derivatives on a fixed small y interval. Chain rule therefore gives
|J_{yy}(y)| ≤ C'' exp(−c_J/σ²)
uniformly on y≤Cσ².

Because c_J>1/2, E_{yy}=S_{yy}−J_{yy}>0 throughout [0,Cσ²], uniformly for small σ and spectra in the compact interval. Thus the actual failure is strictly convex in its localized y coordinate, including the lower end. Its exact derivative at y=0 is E_θ''(0)/2, since y=θ²+O(θ⁴). If κ≥κ_c that derivative is nonnegative, and strict convexity makes y=0 the unique minimum in the interval. Uniform localization excludes any global optimizer beyond it. If κ<κ_c the derivative is negative at zero, so a global optimizer has y>0 and is interior in [0,1] for small σ; strict convexity on the localization interval makes it unique. Its angular lifts ±arcsin√y are distinct opposite covariances and the only global optima. This proves the global classification.

## 3. Sharp relative crossover for κ_σ→2

Consider any κ_σ→2. We first refine localization to y_σ=o(σ²) uniformly along this sequence. In the angular coordinate θ=σ z, previous quadratic-marginal calculation applies uniformly along the sequence on compact z: the normalized Gaussian union tends to F(z)=2exp(−z²/4)+exp(z²/2), the κ=2 potential, because f_i=1+σ² q_i(z)+O(σ⁴) with coefficients tending to the critical ones and correlations stay uniformly away from 1. Joint terms are exponentially negligible. Uniform O(σ) localization and comparison to z=0 now force every normalized optimizing angle z→0, since this limiting F has unique minimum 0. Hence y_σ=o(σ²).

For all y in [0,y_σ] the exact formula for S_{yy} in section 2 has f_i=1+o(σ²), φ(√f_i/σ)=(1+o(1))φ_σ uniformly, A→1/2,B→1. With the joint derivative gap,
E_{yy}(y)=(3/8+o(1)) φ_σ/σ³
uniformly on the interval. For δ_σ>0 the exact derivative at zero factors as
E_y(0)=−(A φ_σ/(2σ))(1−2h_σ)δ_σ
      =−(1/4+o(1)) δ_σ φ_σ/σ.
This is an exact relative estimate in the positive gap: no small-gap cancellation or error subtraction is used. The unique interior optimum satisfies E_y(y_σ)=0. Integrate the preceding uniform positive curvature from 0 to y_σ to obtain
y_σ=(2/3+o(1))δ_σ σ².
Finally the exact probability improvement is −∫_0^{y_σ} E_y(s) ds. The derivative grows with essentially constant curvature across this whole interval, so the integral is (1/2+o(1))|E_y(0)| y_σ, giving δ_σ² σ φ_σ/12. This argument remains valid for arbitrarily small positive δ_σ because the derivative at zero is factored exactly and all curvature errors are relative, uniform. For δ_σ≤0 the optimizer is exactly zero by section 2.

## 4. Exact independent replay

A1-covariance-critical-crossover-replay.js verifies the exact κ_c factorization symbolically with BigInt rational arguments h, κ and exact sign on either side, including h=10⁻³⁰ where threshold cancellation would be numerically delicate. It also independently bounds actual h_σ using Mills intervals and positive-exponential outward Taylor bounds for σ=1,1/2,1/4,1/8,1/16,1/32, with certified 2π square-root bounds from a rational Machin arctangent series. For each case it provides actual local derivative curvature signs strictly outside the certified critical bracket and bounds the scaled increment (κ_c−2)/(2φ_σ/σ). The replay checks the sign of the exact marginal y-second formula at 150 rational (κ,σ,y) configurations. A1-covariance-critical-crossover-data.json records full results (39 threshold identities, six critical enclosures, 150 marginal curvature controls). These are exact controls of the analytical identities and local threshold; small-noise uniform global convexity and relative crossover are proved above, not inferred from a finite set of signs.

This final crossover concerns the same normalized real three-test transcript, not a general multi-transcript retrieval success event, and assumes spectra restricted as stated for the uniform global assertion.
