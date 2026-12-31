# Empty degeneration set gives polynomial singular decay/blowup: outer versus inner conjugation

## Theorem

Let G be a fixed compact connected Lie group and S a fixed connected closed left-right symmetry subgroup as in compact_symmetry_orbit_smoothing_localization_final/proof.md. Assume there is **no** proper subgroup coset invariant under S, equivalently Σ=empty. Let one nonzero input f be S-invariant and the other g arbitrary. Normalize their indicated input norms to one.

1. At every fixed interior forward triple p,q,r>1, there are constants C<∞,δ>0 depending only on the fixed group, symmetry and exponents, such that

       ||f*g||_r ≤ C min{||f||_1,||g||_1}^δ.

   Thus in this symmetry class the normalized forward ratio vanishes at least polynomially in the smaller singular effective-support parameter.

2. At every fixed interior reverse triple 0<p,q,r<1, there are C>0,η>0 such that for A=max{||f||_1,||g||_1} sufficiently large,

       ||f*g||_r ≥ C A^η.

   Thus normalized reverse convolution ratio diverges at least polynomially if either input becomes singular. No finite singular Gaussian dimension constant is appropriate in this case.

3. For probability densities with finite entropy there are t<1, K finite such that h(f*g)≥t h(g)−K uniformly for invariant f; in particular when both input entropies tend to −∞ at bounded difference, the entropy gain over their maximum diverges at least linearly in the negative entropies.

As a concrete nontrivial example, take SU(n) with n≥3 and twisted conjugation x↦g x g^T. It has no invariant proper subgroup coset, but is **not** transitive and does admit invariant singular stocks. Hence for ordinary conjugation one has the previously proved exact finite full-dimensional singular constants, while for this outer-automorphism twisted conjugation all forward ratios vanish and reverse ratios diverge as above. This witnesses that orbit dimension alone cannot be the governing analytic invariant.

## 1. Quantifying the forward suppression theorem

By the general orbit-smoothing theorem and compactness (Σ=empty), every nonnegative S-invariant F satisfies the uniform base estimate ||F*D||_2≤C_0 ||F||_1||D||_(q_0) for some fixed q_0<2. The small-support positive interpolation argument of that theorem then yields for every fixed target interior triple constants C_1,b_1,b_2>0: its trilinear norm ratio is at most C_1 m^b_1 if F is supported in Haar measure m, and at most C_1 m^b_2 if instead D is so supported. The other inputs remain arbitrary. These constants are independent of the support sets. This follows from the explicit base measure powers and positive Hölder interpolation, whose convex coefficient depends only on the target triple.

Suppose ||f||_p=1 and ρ=||f||_1 small. Split at t=ρ^(−1/(2(p−1))). Its low-valued part has p-norm at most (t^(p−1)ρ)^(1/p)=ρ^(1/(2p)) and is controlled by ordinary Young. Its high-valued part is supported in measure≤ρ/t and has p-norm≤1, so the support improvement bounds its convolution with norm-one g by C_1(ρ/t)^b_1. Positivity of the truncations preserves S invariance. Combining gives a positive power improvement in ρ. The same reasoning for small ||g||_1 uses exponent b_2 and no invariance required of g. Combining the two estimates (and adjusting constants for larger ratios) proves claim 1 with some δ>0.

## 2. Quantitative reverse blowup from a rearranged tail estimate and positive transfer

Normalize ||f||_p=||g||_q=1. Set A=max{||f||_1,||g||_1}, R=||f*g||_r. Suppose first that A=||f||_1; if instead g has the larger mass the symmetric circle argument below applies with p,q exchanged, without changing which original function is invariant.

Use the established nonabelian ordered rearrangement comparison to the circle T: concavity gives that the rearranged convolution r quasi-norm is ≤R. The rearranged f,g are symmetric decreasing with the same input quasi-norms. If R≥A^(1/4), this already gives a positive polynomial lower, so assume R<A^(1/4). Take a=A^(−r/2). For A sufficiently large, a<1/4 and the rearranged f is bounded outside |x|≤a/2 by a^(−1/p) from its p-power mass one. Since r<p, a^(−1/p)≤A^(1/2), so the central L1 mass is at least A/2. Write d_g=∫_(|x|>a) g(x)^q for the rearranged g tail. Monotonicity implies g≥d_g^(1/q) a.e. on |x|≤a. Their circle convolution is consequently at least d_g^(1/q)A/2 uniformly a.e. on |z|≤a/2; hence

    R ≥ a^(1/r) d_g^(1/q) A/2 = (A^(1/2)/2) d_g^(1/q).

Thus d_g≤(2R)^q A^(−q/2)≤2^q A^(−q/4). Fix any θ∈(0,r), v=(q−θ)/(1−θ)∈(0,q). By concavity, equimeasurability and splitting the small circle interval and its complement,

    ∫ g^v ≤ (2a)^(1−v/q) + d_g^(v/q)
          ≤ C [A^(−r(1−v/q)/2)+A^(−v/4)]
          ≤ C' A^(−γ)

for a fixed γ>0. This conclusion is about the original g's low-power integral because rearrangement preserves it. If A is instead ||g||_1, one similarly obtains ∫ f^u≤C' A^(−γ') for u=(p−θ)/(1−θ).

Now apply the positive Hölder reverse transfer with a fixed θ and negative dual exponent s=r/(r−1). For every positive normalized w (||w||_s=1),

    1 ≤ [∫ f(x)g(y)w(xy)]^θ
         [∫ f(x)^((p−θ)/(1−θ)) g(y)^((q−θ)/(1−θ))
                   w(xy)^(−θ/(1−θ))]^(1−θ).

The three bracket exponents define an interior forward trilinear triple, with raised input norms all one. The first input stays S-invariant, and one raised input has L1≤C A^(−min(γ,γ')) by the previous argument (choose the appropriate γ for the larger mass side). The quantified forward estimate from §1 bounds their convolution norm by C_2 A^(−ζ) for some ζ>0. Pairing with the positive dual test of the appropriate norm one yields the same bracket bound, uniformly in w. Hence

    ∫ f(x)g(y)w(xy) ≥ C_2^(-(1−θ)/θ) A^[ζ(1−θ)/θ].

Taking the infimum of normalized negative-dual tests is exactly the original reverse quasi-norm, as proved previously by reverse Hölder and the tests proportional to (f*g+ε)^(r−1). Combine the two alternatives R≥A^(1/4) or the displayed lower to prove claim 2 with η=min{1/4,ζ(1−θ)/θ}>0.

## 3. Entropy statement

The normalized S-invariant probability kernel f has uniform L^{q_0}→L² operator bound and L¹ Markov norm at most one. Interpolate and differentiate at one, with truncation for finite unbounded entropy, exactly as in the general orbit-smoothing theorem. This gives h(f*g)≥t h(g)−K where t=2(1−1/q_0)<1. If both entropies tend to −∞ with bounded difference, subtract their maximum and obtain divergent gain. This is a gain statement in the comparable regime; with an unbounded entropy difference one has the ordinary entropy-power monotonicity alternative rather than necessarily divergent gain.

## 4. Ordinary versus outer twisted conjugation on SU(n)

Let n≥3 and G=SU(n), whose Lie algebra is simple. For the connected graph symmetry S={(g,σ(g)):g∈G}, σ(g)=overline{g}, action is x↦g x σ(g)^(-1)=g x g^T. Suppose a proper subgroup coset aH were invariant. The image g a H σ(g)^(-1) is a left coset of σ(g)Hσ(g)^(-1). Equality of the coset sets forces those subgroups equal to H (for any left coset C, C^(-1)C is its subgroup). Since σ maps G onto G, H is normal. A proper closed normal subgroup of this simple connected group has zero-dimensional Lie algebra, hence is finite and central (connected conjugation of each of its elements cannot move it within a finite set). Therefore aH is finite. The connected symmetry acts on a finite coset continuously, so fixes a, and g a σ(g)^(-1)=a for all g forces σ(g)=a^(-1) g a, an inner automorphism.

This is false for complex conjugation on SU(n),n≥3: inner automorphisms preserve the trace in the defining representation, whereas complex conjugation changes it. For instance diag(e^(it),e^(it),e^(-2it),1,...,1) at t=π/3 has nonreal trace. Thus Σ=empty for this symmetry.

The action is not transitive: x' = g x g^T has x' overline{x'} = g x overline{x} g^(-1) by unitarity, so trace(x overline{x}) is invariant. It equals n at identity but not at a real SO(n) plane rotation with generic nonzero angle (then x overline{x}=x²). The identity twisted orbit is contained in the proper level set of the real-analytic nonconstant function Re tr(x overline{x}); that level set has Haar measure zero on the connected group (the analytic nonzero zero-set fact also follows from the finite-jet sublevel argument). The radial metric tubes of this compact orbit are S-invariant by isometric action, and their Haar measures tend to zero. Uniform probability densities on these tubes give genuine singular invariant stocks for every fixed p≠1 and entropy log tube measure tending to −∞. Pair them if desired with copies to obtain comparable negative entropy scales.

Thus the proven divergence/vanishing applies to actual nontrivial invariant concentration, not merely to the vacuous case of a transitive action. In contrast, for graph of an inner automorphism, translate the invariant density to ordinary central symmetry; the central simple-group theorem gives exact finite ambient-dimensional forward and entropy constants, and both-central exact reverse by wrapping. This contrast motivates the invariant-coset symmetry-index conjecture and rules out any naive rule assigning a finite Euclidean concentration constant merely from generic orbit dimension or orbit codimension.

Dependencies: compact_symmetry_orbit_smoothing_localization_final/proof.md, global nonabelian ordered circle rearrangement in nonabelian_rankone_threshold_and_rigidity_final/proof.md, one-sided singular entropy and reverse transfer packets. The rates here are not claimed optimal; their novelty is uniform positive polynomial exponents in the empty-degeneration regime.
