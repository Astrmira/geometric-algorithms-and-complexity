# Conjugation symmetry selects the full ambient dimension: global singular convolution on compact simple Lie groups

## Theorem

Let G be any fixed nontrivial compact connected Lie group with simple Lie algebra, dimension d and finite center Z(G). Haar measure is normalized. Assume one of the nonnegative independent input profiles f_j,g_j is conjugation invariant; for definiteness below it is f_j. The other profile is completely arbitrary. No a priori localization, tubular support, regularity, or profile assumption is made.

1. For fixed 1<p,q,r<∞ with 1/p+1/q=1+1/r, if the central input itself is singular, ||f_j||_1/||f_j||_p→0, then

       limsup ||f_j*g_j||_r/(||f_j||_p||g_j||_q) ≤ Y^d,

   where Y is the exact one-dimensional real sharp Young constant. In fact the same upper holds if **either** of the two inputs is singular in its respective effective-norm ratio, provided the other specified input is central. The constant Y^d is sharp by central radial Gaussian normal profiles near identity.

2. For independent probability densities of finite Shannon differential Haar entropy, if min{h(f_j),h(g_j)}→−∞ then

       liminf exp(2h(f_j*g_j)/d) /
                   [exp(2h(f_j)/d)+exp(2h(g_j)/d)] ≥ 1.

   The constant is sharp by the same central radial Gaussian normal mechanism. Neither input was assumed to concentrate near the center. We prove that if the entropy gain stays bounded at comparable divergent entropy scales, the central input's mass must concentrate near Z(G).

3. For fixed reverse interior 0<p,q,r<1, put a=1/p−1,b=1/q−1,c=a+b=1/r−1, λ=a/c. If at least one of the effective ratios ||f_j||_p/||f_j||_1, ||g_j||_q/||g_j||_1 tends to zero, then

       liminf ||f_j*g_j||_r/(||f_j||_p||g_j||_q)
          ≥ exp[(d c/2) H_binary(λ)].

   It suffices for the min of the ratios to tend to zero. This all-profile full-d lower is nonsharp in general (combine with the sharp universal rank-one bound when stronger). The proof establishes that along any bounded-output subsequence the central input's p-power escort mass must concentrate near Z(G). The exact reverse Gaussian constant is not proved globally or on arbitrary local profiles.

For a fixed simple group whose smallest proper subgroup codimension k<d, these symmetry-restricted sharp forward and EPI constants are strictly stronger than the conjectured unrestricted k-dimensional constants. The new mechanism is the absence of poor smoothing on any noncentral conjugacy class, combined with the one-sided uniform operator norm/entropy law near the finite center. This theorem does not cover a compact group with arbitrary nontrivial product factors or the unrestricted nonsymmetric case.

## 1. Uniform character bound away from the center

We give a short self-contained coarse estimate sufficient for the analysis. It is in the classical tradition of compact Lie character estimates, e.g. K. Hare, *The size of characters of compact Lie groups*, Studia Math. 129 (1998), 1–18, and Hare–Wilson–Yee, *Pointwise estimates of the size of characters of compact Lie groups*, J. Austral. Math. Soc. 69 (2000), DOI:10.1017/S1446788700001841 (their sharper pointwise bounds and orbital Lp-improving theorems are prior art). No claim of novelty is made for pointwise character theory. The needed conclusion here is a uniform estimate over any fixed closed region disjoint from the center, and we include the details.

Pass if necessary to the finite simply connected cover: irreducible characters of G lift to a subset of the covering group's irreducibles, with the same dimensions. The inverse image of Z(G) is the center of the cover: if the projection of x is central, its commutator map with connected cover takes values in the finite kernel and hence is constantly identity. Thus a compact region away from the center lifts to one away from the center. It suffices to use simply connected root data.

Write Φ for the irreducible reduced root system, positive set Φ+, rank l, and N=|Φ+|. A dominant highest weight λ has nonnegative integer Dynkin labels n_i; put M=max_i(n_i+1). With ρ the half-sum of positive roots, Weyl's dimension formula gives

    d_λ = ∏_(α∈Φ+) ⟨λ+ρ,α∨⟩/⟨ρ,α∨⟩ ≤ C_G M^N.

The number of labels with given M is at most C_l M^(l−1). We claim for each η>0 there is C_(G,η) such that on dist(g,Z(G))≥η,

    |χ_λ(g)|/d_λ ≤ C_(G,η) / M.                             (1)

By conjugation invariance and compactness, work in finitely many torus patches about points t_0 outside the center. Express torus points locally as exp(i(t_0+X)), suppressing the usual identification of the real Cartan space. Let Ψ={α∈Φ: exp(i⟨α,t_0⟩)=1}. This is a closed root subsystem (if two of its roots sum to a root it is also in Ψ, and reflection closure follows similarly). It is proper: triviality of all root characters makes the adjoint action on the Lie algebra trivial, hence the group element central by connectedness. Choose a patch about t_0 on which every Weyl denominator factor from Φ\Ψ is uniformly bounded away from zero.

In Weyl's character alternant for μ=λ+ρ, group terms into left cosets W_Ψ w. For v∈W_Ψ, v(wμ)−wμ is an integral combination of Ψ roots: each generating reflection has this property because μ is integral. The phase at t_0 of those terms is therefore constant. Up to that unit phase and a Weyl sign, the grouped alternant equals

    Σ_(v∈W_Ψ) det(v) exp(i⟨v wμ, X⟩).

Project wμ to the real span of Ψ; its orthogonal complement contributes only a unit phase. The projection is integral on Ψ coroots and regular (all root pairings of wμ are nonzero). A Weyl transformation in W_Ψ sends it to a regular dominant integral weight ν, so ν−ρ_Ψ is dominant integral for the abstract subsystem. The subsystem Weyl character formula divided by its denominator has magnitude at most the corresponding representation dimension, since its representation can be chosen unitary. That dimension is a fixed subsystem constant times

    ∏_(α∈Ψ+) |⟨wμ,α∨⟩|.

The Ψ denominator factors at t_0+X in absolute value are precisely those at X, because each Ψ phase at t_0 is one. All other denominator factors are bounded away from zero in the patch. The above argument on regular torus points, extended to the singular ones by continuity, yields

    |χ_λ(t)|/d_λ
       ≤ C_(G,t_0) Σ_(w∈W)
            ∏_(α∈Φ+ outside |w^(-1)Ψ+|) ⟨λ+ρ,α∨⟩^(-1),      (2)

where absolute bars on a root set mean replace negatives by their positive opposites. Empty Ψ is included, with trivial subsystem alternant.

For each term there is at least one missing positive root with nonzero coefficient in the simple-root direction i attaining M. Indeed if a proper closed subsystem contained all positive roots involving α_i, it would contain all simple roots: take a simple path in the connected Dynkin diagram from i to any j. The sums along successive nonempty path prefixes are roots, by the root-string property (when adding the next simple root, its inner product with the preceding sum is strictly negative). All these roots involve α_i and hence would be in the subsystem. The differences of consecutive prefixes are the remaining simple roots, themselves roots and therefore in the closed subsystem. Reflection closure now gives all Φ, a contradiction. This argument applies to w^(-1)Ψ as well. In the missing root's coroot expansion the coefficient in simple coroot direction i is a positive integer (same support as the root), so its pairing with λ+ρ is at least M. All other factors in (2) are at least one in the denominator. The finite Weyl sum is therefore O(1/M) throughout the patch. A finite cover of the specified compact torus region proves (1). This includes all simple Lie types without needing optimal character exponents.

## 2. Fourier smoothing with a uniform away-center kernel constant

For a conjugation-invariant nonnegative integrable kernel F supported on dist(g,Z(G))≥η, Schur's lemma gives its Fourier transform scalar at each irreducible representation:

    Fhat(λ)=c_λ I_(d_λ),  c_λ=d_λ^(-1)∫ F(g) overline{χ_λ(g)} dg.

By (1), |c_λ|≤C_(G,η)||F||_1/M. Choose once and for all a real S>max(2,2N+l), so summing over highest weights with the estimates in §1 gives

    (Σ_λ d_λ² |c_λ|^S)^(1/S) ≤ C_(G,η,S)||F||_1.

Let p_0=S/(S−1), q_0=2S/(S+2). Then 1<p_0,q_0<2 and 1/p_0+1/q_0=3/2. Plancherel for G and scalar Fourier convolution yield

    ||F*D||_2 ≤ (Σλ d_λ² |c_λ|^S)^(1/S)
                     (Σλ d_λ ||Dhat(λ)||_(Schatten q_0')^(q_0'))^(1/q_0')
              ≤ C_(G,η,S)||F||_1 ||D||_(q_0).              (3)

The first inequality is ordinary Hölder across singular values of the representation matrices with their Peter–Weyl multiplicity weights, since 1/2=1/S+1/q_0'; the second is compact-group Hausdorff–Young (interpolate the L1 to operator-norm supremum and L2 Plancherel identities). The statement extends by truncation/continuity to the indicated integrable kernels. Thus any central probability kernel on a fixed away-center region uniformly improves L^{q_0} to L². Earlier orbital Lp-improving results concern related pointwise measures; (3) uses the compact-away-center uniform estimate. All the constants here may depend on the fixed group and η but not on the kernel.

## 3. Suppression at all forward exponents if either factor is singular and one is central away-center

Fix any interior reciprocal trilinear exponents α,β,γ∈(0,1), α+β+γ=2. For F central supported away-center, write T(F,D,W)=∫ F(x)D(y)W(xy). We show two small-support estimates with a strictly positive power of the support measure, uniform over all other profiles.

First suppose F is supported in a measurable set of Haar measure m (its away-center and central conditions remain). The bound (3) gives for base exponents (α_0,β_0,γ_0)=(1/p_0,1/q_0,1/2),

    T ≤ C m^(1−α_0) ||F||_(p_0)||D||_(q_0)||W||_2.

Second, instead suppose D is supported on a set of measure m. Choose α_0' strictly between α_0 and 1, β_0'=β_0−(α_0'−α_0)>0, γ_0'=1/2; they still sum to two and are interior. Since probability Haar gives ||F||_1≤||F||_(1/α_0') and support Hölder gives ||D||_(q_0)≤m^(β_0−β_0')||D||_(1/β_0'), (3) gives a base bound with positive power m^(β_0−β_0').

Each base estimate interpolates to any target interior triple: choose ζ>0 small so the residual reciprocal exponent triple obtained by subtracting ζ times the base and dividing by 1−ζ is interior; its sum is automatically two. At the residual triple ordinary global Young/Hölder has constant one. Apply the elementary positive trilinear interpolation identity: write F as the product of its base power α_base/α raised to ζ and its residual power α_residual/α raised to 1−ζ (similarly D,W). Hölder on G×G bounds T by the ζ and 1−ζ powers of the two trilinear integrals. These powered functions preserve the same supports and centrality of F, and their weighted norm factors recombine exactly to the required norms. Thus the target trilinear estimate acquires a constant C^ζ m^b for some b>0, in either of the two support cases.

For a singular effective-norm ratio, normalize that input in its indicated Lp (or Lq). Write that factor as lower-valued part ≤t_j and higher-valued part >t_j, where t_j→∞ sufficiently slowly that t_j^(p−1)||f_j||_1→0. The lower-valued part has Lp norm o(1) and is negligible by ordinary Young; the high-valued part is supported in measure≤||f_j||_1/t_j→0 and is negligible by the corresponding support improvement just proved. For a central F both truncations preserve centrality and the away-center support. Consequently, with F central away-center, forward convolution ratio tends to zero whenever **either** input normalized effective ratio tends to zero. This is also uniform in the other input and in dual tests. If min ratio tends to zero rather than a fixed side, pass to a subsequence with one selected side.

## 4. Global forward theorem and exact full dimension

Normalize f,g in their forward norms. For fixed η>0 split the central f into its part in the center tube T_η(Z(G)) and its away-center complement. Both stay central; the away-center convolution contribution in L^r is o(1) whenever either singularity condition holds, by §3 (if the away part norm tends to zero, ordinary Young suffices; otherwise normalize it along a subsequence). On the inner part invoke the one-sided tube theorem nonabelian_one_sided_tube_young_final/proof.md for H=Z(G), with the other arbitrary g. It gives an upper C_η tending to Y^d as η→0 because the center is finite. First let j→∞ at fixed η and then η→0. The norm triangle inequality proves claim 1. It also covers min singularity ratio→0 by subsequence selection.

Sharpness follows by radial Gaussian normal cutoffs around identity. The inner products are Ad_G invariant, so each such profile is central; the known fixed-profile normal contraction reduces to Euclidean d-dimensional Gaussian Young equality, approximated by continuous compactly supported profiles. Thus the exact sharp constant for this symmetry class is Y^d.

## 5. Global central entropy and actual center localization

A consequence of (3) for a central **probability** F supported away-center is a uniform entropy gain:
 
    h(F*g) ≥ t h(g) − K_(G,η),      t=2/q_0' = 2/p_0−1 ∈ (0,1).

Precisely, the convolution operator is Markov, with L1→L1 norm at most one, and has L^{q_0}→L² norm at most C≥1 from (3). Riesz–Thorin gives the operator bound at exponents q_θ,r_θ with 1/q_θ=1−θ(1−1/q_0), 1/r_θ=1−θ/2 and norm≤C^θ. For a bounded probability g (output also bounded), differentiate log norms as θ↓0: the derivative of log||g||_{1/(1−θ a)} is a∫g log g=−a h(g). This gives

    −(1/2)h(F*g) ≤ −(1−1/q_0) h(g)+log C.

Here 2(1−1/q_0)=2/p_0−1, so K=2log C. Extend to any probability g of finite entropy by normalizing bounded truncations g_n→g in L1; their entropies converge by integrability of g log g, the convolutions converge in L1 by ordinary Young, and relative entropy to Haar is lower semicontinuous in L1. The inequality persists. Alternatively the lower semicontinuity follows by Fatou on t log t+1/e applied along an a.e. convergent subsequence.

Consider a subsequence violating claim 2. Entropy monotonicity implies that the input entropy differences must remain bounded (otherwise the ratio tends to at least one); hence both entropies tend to −∞. The entropy increment h(f*g)−h(g) is bounded above as well, by the bounded ratio and bounded difference. Decompose f into its inner center-tube part and the normalized central away-center part of mass b_j. For every fixed η>0, using the ordinary monotonicity on the inner pair and the just-proved uniform entropy smoothing on the outer pair, concavity yields

    h(f*g) ≥ h(g) + b_j[(1−t)(−h(g))−K_(G,η)].

If b_j stays bounded away from zero, the right hand increment diverges, a contradiction. Thus for each fixed η>0 central f mass outside T_η(Z(G)) vanishes. Choose a sequence η_j→0 sufficiently slowly with inner mass tending to one via a diagonal argument. The approximate support one-sided entropy theorem now applies, with H the finite center and codimension d, and gives the full-d EPI on this subsequence. This contradiction proves claim 2. The Gaussian radial normal center profiles give sharpness by the same fixed-profile entropy contraction proved earlier. No original probability concentration assumption was made.

## 6. Reverse bound via central escort localization

Normalize reverse input quasi-norms to one and consider subsequences along which the output ratio is bounded; if none, the claim is trivial. At least one normalized L1 grows without bound. By the previous global rank-one one-singular-input reverse proof (global_rankone_single_singular_input_addendum/proof.md, backed by circle rearrangement), bounded output forces both rearranged escort densities f^p,g^q to concentrate in every fixed central interval of the circle. In particular for every fixed 0<v<q, we have ∫ g^v→0: this integral equals its rearranged value, and on a central interval of length 2δ it is ≤(2δ)^(1−v/q) by concavity; outside it the q-power mass tends to zero, so the v-power integral tends to zero there too. First j→∞, then δ→0. This uses only equimeasurability, not orientation of the arbitrary g.

Suppose now that for some fixed η>0 the p-power mass of f outside T_η(Z(G)) is bounded below on a subsequence. Let F be this away-center portion normalized in Lp. It is central, and the original norm of that portion is bounded below. Take fixed 0<θ<r and negative s=r/(r−1). As in positive Hölder transfer, for any positive test w with negative L^s quasi-norm one,

    1 ≤ [∫ F(x)g(y)w(xy)]^θ
         [∫ F(x)^((p−θ)/(1−θ)) g(y)^((q−θ)/(1−θ))
                    w(xy)^(−θ/(1−θ))]^(1−θ).

The bracket is an interior forward trilinear form with reciprocals α=(p−θ)/(p(1−θ)), β=(q−θ)/(q(1−θ)), γ=−θ/(s(1−θ)), summing to 2. All three tested norms equal one. The first powered function is central away-center; the second is singular because its L1 equals ∫g^v for v=(q−θ)/(1−θ)<q, just proved to vanish. The suppression theorem §3 thus bounds the bracket by o(1) uniformly in w. Taking the infimum over positive normalized negative-dual w shows ||F*g||_r→∞ by the same negative-duality argument in the previous tube reverse packet. This contradicts the assumed bounded original output since the away-center component had Lp quasi-norm bounded below and convolution/quasi-norm are monotone.

Therefore the p-escort mass of the central f concentrates in successively shrinking center tubes along each bounded-output subsequence. Apply the one-sided approximate-support reverse lower, codimension d, to f,g on this subsequence. This proves claim 3 and its structural conclusion. No sharp reverse theorem has been assumed, and the nonsharp Gaussian constant gap remains.

## Scope and attribution

The novel transfer is from uniform character-based Lp-improvement away from center, through positive interpolation or entropy and reverse duality, to exact global full-dimensional forward/EPI constants in the particular symmetry class, using the proved one-sided tube geometry where the mass must localize. Classical Schur, Weyl, Peter–Weyl, orbital smoothing and Hausdorff–Young machinery is not claimed novel. Fixed-profile normal Gaussian sharpness is attributed to the prior contraction technique (Wu–Yang arXiv:2612.03250v2 Lemma 5.1 and our attribution note). Unrestricted compact singular minimal-subgroup-codimension conjecture and central product-factor extension remain distinct.
