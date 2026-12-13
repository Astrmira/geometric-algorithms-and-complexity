# Hyperbolic A4: generic quadratic shell response and a linear resonant horizon

In H³ the dense radial-shell LP has an **actual resonance**: at the source horizon whose spherical cap threshold is s*=√(3/7), a small signed degree-four deformation reduces the fractional optimum by at least (3/20)|ε|−O(ε²+δ) for **both** signs. At almost every noncritical radius, smooth mean-zero perturbations instead have an exact quadratic expansion. This is about finite dense radial shell instances, allowing exterior points, not the general extremal A4 gap.

## Physical navigation and integer plateaus

At curvature −κ² and source distance ρ write t=tanh(κρ/2). The hyperbolic cosine rule gives strict candidate-to-demand coverage from v to u iff

    u·v > t(v)(1/t(u)+t(u))/2.

Set the inner graph t(u)=t₀(1+ε f(u)) with smooth real f and t₀∈(0,1), and sample it at a chordal δ-net. Other points at or outside this graph in their directions are arbitrary. Their larger radii make them weaker as candidates, easier as demands. Equal radius gives threshold s=(1+t₀²)/2∈(1/2,1), γ=1−s, and cap Haar mass c₀=γ/2.

Let σ_k be the optimal closed spherical covering support of k unit centers: max over centers of min over unit demands of max directional inner product. If s−C_f|ε|−δ>σ_(k−1) and s+C_f|ε|+δ<σ_k, finite strict integer optimum is k. A hypothetical smaller cover transports to a spherical cover by the nearest-demand property; conversely sample near the k optimal centers. This localizes the finite uncertainty around the critical κρ=2 artanh√(2σ_k−1) without claiming an integer at exact equality. The resonant s* lies strictly between the seven and eight thresholds by [Schütte](https://doi.org/10.1007/BF01362364) and the [Wimmer/Schütte eight-cap solution](https://doi.org/10.1007/S00454-017-9891-x), hence K=8 near resonance for sufficiently small |ε|,δ.

## Cap algebra, small divisors and generic quadratic term

Take μ Haar probability and the cap operator C=K₀, where Kε integrates candidate density over points covering u by the displayed physical rule. The cap multiplier on degree l is c_l=(1/2)∫_s^1 P_l(x)dx; S_s denotes latitude averaging with multiplier p_l=P_l(s). For l≥1, c_l=(P_(l−1)(s)−P_(l+1)(s))/(2(2l+1)). Write Kε=C+εL+ε²M+… and use the adjoint with respect to μ. For fixed smooth densities the expansion is uniform, with smooth coefficient functions, by the implicit latitude boundary near s; its score has positive slope close to 1 in the latitude coordinate. The first-order operators are

    Lg=(γ f S_s g−s S_s(fg))/2,
    L*g=(γ S_s(fg)−s f S_s g)/2.

For almost every s, C⁻¹ preserves smoothness. On every compact interior s-interval set θ=arccos s. [Darboux](https://dlmf.nist.gov/18.15.E4_5) and the difference identity give c_l=l^(−3/2) A(s) sin((l+1/2)θ−π/4)+O(l^(−5/2)), with A(s)=√(2 sinθ/π)/2 bounded below. For |c_l|<l^(−5/2−η), η>0, the phase must be within O(1/l) of a multiple of π. There are O(l) such windows; on each c_l' = −P_l/2 has fixed sign and magnitude ≥c l^(−1/2) by the cosine form of Darboux. Its sublevel measure is therefore O(l^(−2−η)) per window, O(l^(−1−η)) total. Excluding countably many exact roots, Borel–Cantelli gives the inverse polynomial bound almost everywhere. Smooth harmonic coefficients tolerate this loss.

For such s and mean-zero f, put W₀=1/c₀, a_l=(γ−s p_l)/2, b_l=(γ p_l−s)/2 and m_l=(sγ/2)P'_l(s)−1/4+(γ/2)p_l. The finite LP has expansion

    W= W₀ + ε² W₀² Σ_(l≥1) (a_l b_l/c_l−m_l) ||f_l||² + O_f,s(|ε|³+δ).

Indeed use primal corrections h=−W₀ C⁻¹L1 and k=−C⁻¹(Lh+W₀ M1) with the adjoint formulas for the dual. First-order means are zero; second-order means match by adjointness, since <1,Lh>=−W₀Σ a_l b_l ||f_l||²/c_l. To compute <1,M1>, put F(t)=f(v(t)) at a fixed azimuth, with t now the latitude u·v rather than the radial coordinate. Boundary coefficients are A=s F(s)−γ f(u), D=s A F'(s)+(1/2) f(u)²−γ f(u)F(s), and M1=−(1/2) E_azimuth D. Integrated over u, E[F(s)F'(s)]=0 because its marginal is Haar at every latitude; the cross terms are <f,S_s'f> and <f,S_s f>. This gives <1,M1>=Σ m_l||f_l||². At s=1/2 these coefficients recover the Euclidean formula. Mean zero is essential because uniform radius variation already changes W₀.

For finite transport, push each positive smooth density to nearest inner-shell sample directions. Perturbing either argument by δ changes the score by O(δ) and the indicators can differ only in a strip of Haar mass O(δ) by uniform latitude transversality. Outer demands are easier for the primal and outer candidates weaker for the dual. Scale the densities up/down by the respective uniform remainder to produce finite feasible weights. No assumption on distribution or number of exterior points is used.

## A two-sided linear descent at the exact resonance

At s*=√(3/7), P₄′(s*)=0, p₄=−3/7 and f=P₄(u_z) is a genuine cap null mode. The quadratic-field checker verifies there are no other null multipliers through degree 60. Each strictly positive g₀=W₀+τ f is an unperturbed optimum. Lg₀ has mean τ b₄/9 and degree-four coefficient W₀ a₄+τ d, with d=(γ−s)p₄(162/1001)/2 because 162/1001 is the degree-four coefficient of P₄². Set e=|ε| and sign q=sgn ε.

Choose a nonnegative zonal polynomial R(t) with mean R̄ and ratio ρ=<f,R>/R̄. To match the degree-four component of q Lg₀, set R̄=q(W₀a₄+τd)/(9ρ). Solve Cg₁=R−q Lg₀ over all other finite degrees. Then g₀+e g₁ is positive for small e and has coverage 1+eR+O(e²). Scaling yields a feasible finite primal with an O(e²+δ) mass correction.

* q=+1: τ=−(99/100)W₀, take R proportional to z^60. Then ρ=232/273.
* q=−1: τ=(23/10)W₀, take R proportional to z^18(1−z²)^12. Under this weight z² is beta-distributed with parameters 19/2,13, giving ρ=−18/47.

The baselines are positive since −3/7≤P₄≤1. Both give R̄>0 and exact first-order total correction (R̄−qτ b₄/9)/c₀<−3/20. Therefore

    W ≤ W₀ − (3/20)|ε| + O(ε²+δ).

The uniform transported dual gives W≥W₀−O(|ε|+δ), hence W₀−W=Θ(|ε|) for δ=o(|ε|). This proves a local maximum with linear decrease on both sides, not the exact one-sided slopes. The eight-neighbor plateau is unaffected, so the local ratio increases at linear order. The proof uses the actual hyperbolic geometry and feasible positive weights, not a formal substitution into the Euclidean formula.

Run python -B check.py for the finite exact quadratic-field resonance, two slack certificates and Euclidean coefficient controls.
