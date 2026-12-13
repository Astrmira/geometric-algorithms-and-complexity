# A4: exact quadratic LP response near a dense spherical navigation shell

Let f:S²→R be smooth and let r(u)=1+ε f(u)>0. A finite self-induced instance contains r(u)u for directions forming a chordal δ-net U, and can contain arbitrarily many **outer** points s u with s≥r(u). Candidate and demand remain the same finite set. Write K for the minimum integer outdegree and W for the unit-cost fractional optimum of strict Euclidean navigation from 0. For ε,δ sufficiently small,

    K = 6,
    W = 4 + ε² Σ_(l≥1) B_l ||f_l||²_(L²(μ)) + O_f(|ε|³+δ),

where μ is Haar probability on S², f_l its degree-l spherical harmonic part, s=1/2, c_l=(1/2)∫_s^1 P_l(t)dt, and

    B_l = − (1−P_l(s))²/c_l − 2P'_l(s) + 4(1−P_l(s)).

In particular B₁=−4/3 and B₂=−12. For the zonal quadrupole f(u)=P₂(u·e), ||f₂||²=1/5. Along any finite δ=o(ε²) sampling, the ratio is 3/2+(9/10)ε²+o(ε²). This is a scoped exact expansion of the A4 ratio, not an improvement of its global worst-case lower or upper record. No change in first order does not mean that the shell LP is constant.

## Discrete integer threshold

An outer candidate r_v v covers target r_u u iff v·u>r_v/(2r_u). Put a=|ε| ||f||∞. If five candidates could cover all inner-shell demands, their directional caps of support threshold (1−a)/(2(1+a))−δ would cover S² by the δ-net property. This is impossible when the threshold exceeds 1/√5, using the exact [Schütte five-cap covering radius](https://doi.org/10.1007/BF01362364). Six sampled candidates within δ of the octahedron's signed axis directions cover all points, including outer demands, if (1+a)/(2(1−a))+δ<1/√3. Both inequalities hold in a neighborhood of zero.

For ε=0 the pushforward of Haar measure to nearest sample directions gives the explicit stronger finite bracket 4/(1+2δ)≤W≤4/(1−2δ): for every candidate or demand the discrepancy from the uniform 60° cap is supported in a strip of half-width δ in the spherical inner product; μ is uniform in that scalar with density 1/2. Outer points do not change either bound.

## Cap inversion, including exact nonresonance

On the continuous shell define K_ε g(u)=∫1{u·v>r(v)/(2r(u))}g(v)dμ(v), with K_ε* its μ-adjoint and P=K₀=P*. The cap and latitude Funk–Hecke multipliers at s are c_l and P_l(s), respectively. c₀=1/4. For l≥1 the Legendre differential equation gives c_l=(1−s²)P'_l(s)/(2l(l+1))=(P_(l−1)(s)−P_(l+1)(s))/(2(2l+1)).

There are **no missing degrees** at s=1/2. Expand P_l by Rodrigues' formula and multiply P'_l(1/2) by 2^(2l−1), so its j=0 term is l binom(2l,l). For 1≤j≤floor((l−1)/2), the signed ratio of the j-th term to the leading one is exactly

    (−1)^j 2^j (l−1)_(2j, falling) / [ j! ∏_(k=0)^(j−1)(2l−2k−1) ].

The odd product is harmless and v₂(2^j/j!) equals the number of 1 bits of j, hence ≥1. Every later term has strictly larger 2-adic valuation. The sum cannot vanish.

Moreover the [Darboux expansion with fixed θ and O(l^(−3/2)) remainder](https://dlmf.nist.gov/18.15.E4_5), with θ=π/3, yields

    c_l = (√(2 sinθ/π)/2) l^(−3/2) sin(lπ/3−π/12) + O(l^(−5/2)).

The absolute sine among the six residue classes is bounded below by sin(π/12)>0. Nonvanishing for the finite exceptional initial segment was just proved exactly. Thus P⁻¹ loses only polynomial powers of frequency and maps smooth real functions to smooth real functions (their harmonic expansions decay faster than every power in smooth norms).

## Matched primal and dual through second order

For fixed smooth g, use local latitude coordinates relative to u, t=u·v and azimuth φ. Haar is (dt/2) times the uniform azimuth measure. The boundary t*(ε,u,φ) lies in a fixed interior strip about s and varies smoothly by the implicit function theorem, with the derivative of the score in t close to 1. Away from the strip its predicate cannot change for small ε. Consequently K_ε g=Pg+εLg+ε²Mg+O_g(|ε|³) uniformly, with smooth Taylor coefficients, and the same applies to the adjoint by interchanging the two roles. L is antiself-adjoint because the first boundary displacement s(f(v)−f(u)) is antisymmetric while the unperturbed boundary measure is symmetric. If S_s is latitude averaging, L1=(I−S_s)f/4.

Set h=−4 P⁻¹ L1, k=−P⁻¹(Lh+4M1), and j=−P⁻¹(Lh+4M*1). Then the positive densities 4+εh+ε²k and 4−εh+ε²j satisfy their primal and dual covering tests through second order. They can be scaled up or down, respectively, by 1+O_f(|ε|³) to make the inequalities exact. Indeed the residuals are uniform and all unscaled densities stay positive. The linear means are zero, and the quadratic means agree by adjointness: both are −4(<1,Lh>+4<1,M1>).

To compute the second mean, write F(t)=f(v(u,t,φ)). The boundary expansion is t*=s+εA+ε²D+O_f(|ε|³), where A=s(F(s)−f(u)) and D=A(s F'(s)−f(u)). Thus M1=−(1/2) E_φ D. Integration over u yields E[F(s)F'(s)]=0 (Haar marginal of v(t) for every t), E[f(u) F'(s)]=<f,S'_s f>, and E[f(u)F(s)]=<f,S_s f>. Hence <1,M1>=<f,S'_s f>/8−<f,(I−S_s)f>/4. Also <1,Lh>=−<L1,h>=Σ_l(1−P_l(s))² ||f_l||²/(4c_l). This gives B_l above. Constants have zero coefficient as required by uniform rescaling. All series here converge absolutely for smooth f.

## Transfer to finite self-induced instances, without assuming uniform sampling

Push each density through a measurable nearest-direction choice on U. For primal feasibility, transporting a shell candidate v by at most δ changes u·v−r(v)/(2r(u)) by O_f(δ), uniformly in u. The boundary strip where the indicator can change has area O_f(δ) by the same lower bound on t-slope; increasing a target radius can only improve coverage. For dual feasibility place transported mass only on the inner-shell demands, use the adjoint strip (nearest-target movement), and note that increasing a candidate radius can only reduce its incidence. Thus scaling primal and dual by an additional 1+O_f(δ) preserves feasibility, and their total masses sandwich the actual finite LP. This holds for any distribution or cardinality of outer points. The atomic LP need not converge to a particular uniform sample; the transport argument is a deterministic guarantee.

The standard-library checker reproduces exact Legendre values, derivative nonresonance/valuations and low-degree B_l, verifies a rational finite shell integer/LP interval, and is only a finite control of the analytic proof.
