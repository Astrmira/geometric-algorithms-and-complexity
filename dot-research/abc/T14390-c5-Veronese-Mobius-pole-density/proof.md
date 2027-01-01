# Exact ordinary-ball pair density under Möbius pole motion on the real Veronese surface

## Theorem
Consider the full real Veronese rank-one surface [u u^T], u≠0, in Sym_3(R), with Lorentz form q(M)=Tr(adj(M)). Let F be any real invertible linear map taking this Lorentz quadric to the standard conformal quadric Q(w)=w_0w_5−sum_{i=1}^4 w_i² up to positive scale. Choose its sign so positive rank-one rays map to future null rays. The physical finite chart is obtained by normalizing w_0=1, giving real points in R⁴; remove the possible projective point at infinity. Let S be any relatively open subset of this finite chart and ν an area-absolutely-continuous probability on S. For a sequence of generic stocks on S with weak limit ν,
  limit [number of distinct exact ordinary-ball pair traces]/binom(n,2)
  = Pr_{u,v~projective pushforward of ν} (n_{uv}^T M_infty n_{uv}>0).       (1)
Here u,v are parameter projective points, n_{uv} is any nonzero real vector normal to their span (when distinct), and
  M_infty=F^{-1}(0,0,0,0,0,1)
is the positive-oriented Lorentz-null preimage of physical infinity. Generic means no three chart labels projectively collinear (ordinary chart points may satisfy other generic constraints, but those are not needed for (1)). For arbitrary ambient stocks not on this surface with the same weak limit, (1) is an upper bound on the limsup.

This theorem gives the precise difference between conformal equivalence of the support and ordinary-ball density. If ν is the pushforward of the uniform rotation-invariant projective measure of RP², allowing the entire finite chart, the sharp range over all Möbius chart poles is
  sqrt(2/3) ≤ density ≤ 1.
The minimum occurs exactly when the pole M_infty has two equal positive eigenvalues and one negative eigenvalue equal to minus half either positive eigenvalue. Density equals 1 exactly when the pole itself is on the real Veronese (rank one). There is no such strict characterization for arbitrary ν supported on a proper subset; (1) is the general result.

## 1. The unique limiting pair covector
The cone tangent at u u^T is {u a^T+a u^T:a∈R³}. A real symmetric covector N acting by Tr(NM) annihilates it iff Nu=0. For two distinct projective sites u,v, the cone tangent sum annihilator is therefore the one-dimensional space spanned by nn^T, n=n_{uv}. This holds for every independent pair, not just almost every one.

The homogeneous norm-lift weak-limit contact argument in the published T14320 packet says any positive-density exact ordinary pair limits have a common coefficient-normalized generalized empty sphere/plane, nonnegative on K=supp ν, tangent to S at ν-density points of K. This is valid for arbitrary ambient stocks, including unbounded ones. Pull the coefficient covector back through F and use the pair annihilator above. It is a nonzero scalar multiple of nn^T. The scalar must be positive: a negative choice is strictly negative on all rank-one rays outside the projective line n⊥, and that line has ν-measure zero by area absolute continuity. This contradicts nonnegativity on K.

Under the future orientation a finite physical homogeneous ray [1,p,||p||²] corresponds to a positive multiple of uu^T. The ordinary quadratic coefficient of the pulled-forward covector nn^T is its evaluation at physical infinity, exactly n^T M_infty n. Since normalized ordinary witnesses have nonnegative coefficient even in the limit, every possible contact pair counted by the weak limiting pair measure thus has n^T M_infty n≥0. That limiting measure is dominated by ν^⊗2. The zero set has ν^⊗2 measure zero: use the polynomial n=u×v in local projective charts; n^T M_infty n is not the zero polynomial on all pairs because M_infty≠0 and every normal direction can arise. The product analytic zero-set theorem (or polynomial charts) applies on the projective product. Equal projective labels likewise have product measure zero.

This proves the asserted upper bound, with no finite genericity assumption required for arbitrary ambient stocks.

## 2. Matching lower bound for generic stocks
If n^T M_infty n>0, the actual homogeneous covector Tr(nn^T F^{-1}w) has strictly positive ordinary quadratic coefficient. It is nonnegative on the entire real Veronese in the physical finite chart, and vanishes at the chosen pair. Its ordinary quadratic polynomial is a positive scalar times ||p-c||²−R² with R²>0: a positive-leading-coefficient quadratic with two distinct zeros must have positive radius. For a generic finite stock, no third projective point lies on n⊥, so every other label has strictly positive power. Increase R² by a sufficiently small amount. The resulting real bounded ordinary ball contains exactly the two selected points strictly.

The projective inverse map from the physical chart is continuous. Weak convergence of the empirical measures on the chart gives weak convergence after this pushforward. The positive-sign pair event has null boundary under ν^⊗2, by the argument above. Its empirical-pair proportion converges to the probability in (1); diagonal ordered pairs contribute o(1). Every such sign-positive pair has a strict ordinary ball witness, proving the matching limit. Finite negative-sign pairs may still have finite-stock ball witnesses; the proof does not assert they are individually impossible. They cannot contribute positive extra density in the AC limit.

## 3. Classification of the pole and exact uniform density formula
The form q(M)=Tr(adj(M)) is one-half of ((Tr M)²−Tr(M²)). The positive null sheet is Tr M>0 (equivalently under F_0 of the earlier rigidity proof, future null w_0+w_5>0). If a nonzero null M on that sheet has a zero eigenvalue, the product of the other two is zero, so it is a positive rank-one matrix. Otherwise either all eigenvalues have the same sign (impossible since q=0), or signs are mixed. With two negative magnitudes A,B and one positive value C, q=0 forces C=AB/(A+B), making trace C−A−B negative, impossible. Thus the eigenvalues of any off-surface pole are
  α,β,−γ, with α,β>0, γ=αβ/(α+β)>0.

For a rotation-invariant uniform projective distribution of u,v, their normal [n] is also rotation-invariant uniform (the map sending pair to normal is equivariant; almost sure pairs are independent). Take n uniform on the unit two-sphere. In the rank-one pole case n^T M_infty n>0 except on a great circle, so density=1.

Otherwise rotate to the above diagonal. Write n_3=z, n_1=sqrt(1−z²)cos θ, n_2=sqrt(1−z²)sin θ. For uniform spherical area, z is uniform in [−1,1] and θ independent uniform in [0,2π). Define t(θ)=α cos²θ+β sin²θ. The sign test is
  z²<t/(t+γ).
So the exact uniform density is
  P(α,β)=(1/(2π)) integral_0^{2π} sqrt(t(θ)/(t(θ)+γ)) dθ.       (2)
This is strictly less than one off the rank-one pole, since the indefinite form has an open negative region on the sphere.

## 4. Sharp minimum over every possible pole
Set r=α/β≥1 without loss of generality and
  u(θ)=t/γ=1+r cos²θ+r^{-1}sin²θ,
  f(u)=sqrt(u/(1+u)).
The function f is strictly concave and increasing on u>0; f'(u)=1/(2 sqrt(u)(1+u)^{3/2}) is decreasing. Pair θ with θ+π/2. The two arguments have fixed sum 2+r+r^{-1}, each in [1+r^{-1},1+r]. By concavity their paired sum is minimized at the two extreme arguments. Thus
  P≥(f(1+r)+f(1+r^{-1}))/2.
Write g(r)=f(1+r)+f(1+r^{-1}). Direct differentiation gives
  r² f'(1+r) / f'(1+r^{-1}) = ((2r+1)/(r+2))^{3/2}≥1,
strict for r>1. Hence g is increasing on [1,∞) and its minimum is 2 f(2). Therefore P≥sqrt(2/3), strictly if α≠β. When α=β the integrand in (2) is constantly f(2), so equality is attained.

Such pole positions are actually possible, not just abstract eigenvalue patterns. Starting with F_0 of the earlier real Veronese chart, the positive null diagonal matrix diag(α,β,−αβ/(α+β)) corresponds to the finite point ((α−β)/(2(α+β)),0,0,0). Euclidean inversion centered at this point moves it to infinity and is a genuine Möbius transformation. For α=β take inversion about the origin, which is disjoint from the real Veronese surface. For rank-one poles move an actual point of the Veronese to infinity. Letting α/β→∞ in (2) gives limit one by dominated convergence (the integrand tends to one except at a finite set of θ). The formula varies continuously along these positive ratios; thus all density values in [sqrt(2/3),1] occur. These are conformal-chart ordinary-ball densities, not a general upper/lower bound for arbitrary finite R4 stocks.

## 5. Exact finite physical controls
control.py verifies real rational 30-site projectively generic stocks in four actual conformal charts obtained by inverting about (h,0,0,0), h=0,1/6,1/3,1/2. It computes the pulled-back infinity diag(1/2+h,1/2−h,h²−1/4), verifies ordinary quadratic coefficient equals the indicated pair-normal quadratic form, and evaluates every support-covector value at every stock point against the exact squared projective dot product divided by the new homogeneous normalization. Every positive-coefficient pair additionally gets a true ordinary Euclidean center/radius and strict inflation; all powers are direct Fraction distances. Negative-coefficient pairs are counted by sign only, not declared physically impossible for these finite stocks. The h=1/2 pole is rank-one; the others are off-surface. The sharp asymptotic density formula and minimization above are proofs, not inferred from finite empirical proportions.