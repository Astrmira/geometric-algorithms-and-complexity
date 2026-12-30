# A1: mixed-order Gaussian covariance optimum with a sharp Lambert-W logarithmic rotation

## Statement

Use the exact strict true-query transcript model and positive Gaussian covariance orbit of A1-covariance-entropy-balance-sharp-failure-premium.md. The preceding A1-covariance-quadratic-critical.md handles all-active-zero gradients and quadratic isolation. Present result treats a one-dimensional *mixed* active-order robust optimum.

For exactly two true comparison tests, assume a one-angle positive covariance orbit, unique robust covariance at θ=0, c=1, with distinct nonidentical test normals and local squared margins
f_0(θ)=1−B θ²+O(θ³),     f_1(θ)=1+g θ+O(θ²),  B,g>0,
with corresponding differentiated Taylor expansions. The functions are smooth (in the physical covariance orbit analytic). Then every actual global minimizer for σ→0 has θ_σ>0 and
θ_σ = (2σ²/g) [ log(1/σ²) − log log(1/σ²) + log(g²/(4B)) + o(1) ].
Equivalently, putting x_σ=g θ_σ/(2σ²), the exact leading balance is
x_σ exp(x_σ)=(g²/(4Bσ²))(1+o(1)).
Thus this is a different scale from both the ordinary conical σ² and all-zero-gradient quadratic σ laws; the logarithmic and loglog terms, including the finite constant, follow from actual Gaussian optimization.

With a_σ=(σ/√(2π))exp(−1/(2σ²)), the optimal failure probability obeys
min E_σ / a_σ = 1 + (2B/g²) σ² [log(1/σ²)]² (1+o(1)).
The robust covariance itself has E_σ(0)/a_σ→2. This compares probabilities on the fixed transcript, not just the exponential margin rate. The result applies to the explicit two-test rational stock below.

## 1. Localization and the derivative balance

The largest halfspace / union bounds and Mills estimates from the earlier covariance packet yield 1−f(θ_σ)=O(σ²). Uniqueness of the global robust covariance and compactness localize θ_σ→0. Since f≤f_0, the quadratic loss of f_0 implies |θ_σ|=O(σ).

Let P_i(θ)=Φbar(√f_i(θ)/σ), and J(θ) be the joint failure probability. Then E=P_0+P_1−J. The two active standardized normals at the diagonal have correlation strictly below 1: positive proportional normals with equal variance must coincide and would have been deduplicated (as in the prior packet); negative proportional normals cannot fail simultaneously. The smooth Gaussian density derivative bound from A1-covariance-quadratic-critical.md applies, and yields uniformly near the diagonal
|J'(θ)|=O(exp(−c_J/σ²)), c_J>1/2.
For clarity, differentiate the positive-definite Gaussian density at fixed region; its derivative is the density times a polynomial in x/σ with bounded coefficients. Absorb this into a small Gaussian variance broadening. Simultaneous failure implies the sum of the two standardized normals exceeds 2√(min f_i)/σ, and their variance sum is at most 2(1+ρ) with ρ<1 fixed in a neighborhood. Choose broadening sufficiently small to retain a strict exponent gap above 1/2. The same argument bounds J itself. This makes derivative effects of the intersection exponentially negligible at the polynomial-log scale.

By exact one-dimensional Gaussian differentiation,
P_i'(θ)= − f_i'(θ)/(2σ√(2π f_i(θ))) exp(−f_i(θ)/(2σ²)).
Divide the stationarity equation by a_σ/(2σ²). If θ≤0 sufficiently near zero, f_0'≥0 and f_1'>0, and f_1≤1; the marginal derivative sum is negative, bounded away from zero in this normalization, whereas the joint derivative is exponentially small. Thus a localized stationary minimizer cannot have θ≤0. All actual global minimizers are interior for small noise by localization, so θ_σ>0.

For positive θ define
L(θ)=−f_0'(θ)/√f_0(θ) · exp(−(f_0(θ)−1)/(2σ²)),
R(θ)= f_1'(θ)/√f_1(θ) · exp(−(f_1(θ)−1)/(2σ²)).
At a minimizer L−R=O(σ exp(−(c_J−1/2)/σ²)).
As θ→0+, L≥Cθ since f_0≤1 and −f_0'~2Bθ, while R≤C' exp(−gθ/(4σ²)) because f_1−1≥gθ/2. It follows
θ≤C'' exp(−gθ/(4σ²))+O(σ exp(−(c_J−1/2)/σ²)).
If θ is itself no larger than twice the exponential error it is already O(σ² log(1/σ)); otherwise absorb the error into θ/2 and multiply by exp(gθ/(4σ²)). This shows θ=O(σ² log(1/σ)) for either case.

Now θ²/σ²=o(1). Put x=gθ/(2σ²). The Taylor expansions give
L=2Bθ(1+o(1)),
R=g exp(−x)(1+o(1)).
Because x=O(log(1/σ)), exp(−x) is only polynomially small and dominates the exponential intersection error; hence
2Bθ=g exp(−x)(1+o(1)).
Since θ→0, we have x→∞. Substituting θ=2σ²x/g produces the claimed Lambert balance, or
x+log x=log(1/σ²)+log(g²/(4B))+o(1).
First x/log(1/σ²)→1, then substitution into log x gives the full logarithm, loglog, and finite constant expansion. This holds for every global minimizer; uniqueness of the finite-noise optimizer is not asserted.

## 2. Failure probability to the first meaningful correction

At the optimum the ordinary uniform Mills expansion gives
P_0/a_σ = f_0^{-1/2} exp(−(f_0−1)/(2σ²))(1+O(σ²)).
Here f_0−1=−B θ²+O(θ³), and using x above,
P_0/a_σ = 1 + (2B/g²) σ² x² (1+o(1)).
The prefactor correction O(θ²) and the Mills error O(σ²) are smaller than σ²x². Likewise
P_1/a_σ ~ exp(−x) = (4B/g²) σ² x(1+o(1))
by the derivative balance; this is lower order than the preceding correction. Joint failure remains exponentially negligible. Substitute x~log(1/σ²) to obtain the claimed expansion for min E_σ/a_σ. At the robust angle both active tails have the same asymptotic a_σ and the intersection is negligible; its ratio is 2.

## 3. Explicit real two-test stock

Use the covariance orbit Σ(θ)=R_θ diag(4,1) R_θ^T, with counterclockwise rotation, and physical normalized comparison normals
u_0=(0,1), u_1=(-2/5,3/5).
Both squared margins are 1 at the diagonal. Write t=tan θ. Directly
v_0=u_0^TΣu_0=(1+4t²)/(1+t²),
v_1=u_1^TΣu_1=(1−(36/25)t+(8/5)t²)/(1+t²),
f_i=1/v_i.
The unique robust optimum is diagonal because f_0<1 at every other covariance. Here B=3 and g=36/25, so the exact constant inside log is g²/(4B)=108/625. The correlation at the diagonal is 3/5, giving a strict joint derivative gap.

To realize the comparisons, choose the incumbent w=0 and q0=(1/100,1/200). For each nonzero u_i put t_i=(2+2q0·u_i)/||u_i||², p_i=t_i u_i. Then the actual squared slack is 2t_i and the actual normalized squared-distance gradient is u_i. In detail p_0=(0,201/100), p_1=(-999/650,2997/1300), with squared slacks 201/50 and 999/130. The fixed policy starts at w, tests both stations, and on this transcript retains w after two losses. This has exactly the two comparison halfspaces, with strict inequalities except null Gaussian tie sets. No synthetic comparison oracle is used.

## 4. Rigorous finite-noise actual derivative sign controls

For this physical stock, finite rational controls need not evaluate the bivariate Gaussian integral. We bound its derivative explicitly, so signs of the ACTUAL failure derivative are certified.

For 0<t≤1/100 the formulas give f_0≥99/100 and f_1≥1. The covariance of the two normalized rows is
u_0^TΣu_1 = (3/5−(6/5)t+(12/5)t²)/(1+t²).
In this range its absolute value is ≤601/1000; v_0≥1 and v_1≥98/100. Thus correlation is ≤5/8 by squaring these rational bounds. Also ||Σ'||≤3 and eigenvalues lie in [1,4] with determinant constant. The absolute score function derivative of the Gaussian density is at most (3/(2σ²))||x||² ≤6||Σ^{-1/2}x/σ||². Absorb it into broadening by factor 10/9: since 6 r² exp(−r²/20)≤120, differentiation under the integral yields
|J'|≤134 exp(−(9/10)(99/100)/(1+5/8) ·σ^{-2})
     ≤134 exp(−27/(50σ²)).
In the derivative normalization a_σ/(2σ²), using √(2π)<3, this bounds the joint term by 804σ exp(−1/(25σ²)).

For rational t≤1/100, both f_i and their angular derivatives are rational. Compute the squared ratio of the two positive marginal derivative contributions:
(L/R)²=(f_0'^2 f_1)/(f_1'^2 f_0) exp((f_1−f_0)/σ²).
If this is <81/100, then R−L>L/9; if >121/100, then L−R>L/11. Also −f'_0=6t(1+t²)/(1+4t²)²>5t throughout the range, so L>5t. Consequently either ratio sign gives a main derivative margin >t/3 in absolute value. If the certified normalized joint derivative upper bound is <t/4, the actual derivative has that strict sign.

A1-covariance-mixed-log-replay.js uses floating point only to locate candidate rational t-brackets; it then verifies every asserted sign with exact BigInt rational arithmetic and outward-rounded Taylor bounds on positive exponentials. The exponential tail bound uses the first omitted term divided by 1−x/(N+2), with N=140, and all series operations round outward at 60 decimal digits. For the joint derivative bound it uses e^X≥X^12/12! with X=1/(25σ²). This gives 11 certified finite-noise brackets (σ=2^{-5},...,2^{-15}), each with one negative and one positive derivative of the actual failure. The data in A1-covariance-mixed-log-data.json includes the rational endpoints, exact ratio enclosures, 102 local algebraic derivative controls, and the actual station/slack identities. These signs guarantee a stationary minimum opportunity between each pair; the universal optimizer asymptotic follows from the analytical localization, not a finite-grid uniqueness assumption.

Scope: fixed true transcript, fixed spectrum, and σ→0. No claim of uniform-in-g/B behavior, general flat-family minimization, or finite-noise global uniqueness is made.
