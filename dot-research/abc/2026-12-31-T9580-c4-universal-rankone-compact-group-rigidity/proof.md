# Universal rank-one Gaussian threshold, rigidity, and strict torus-free gap for compact connected groups

## Theorem

Let p>1, r=1/(2p−1), and for a nontrivial compact connected group G (not necessarily Abelian or Lie), normalized Haar measure, ordered convolution

    (u*v)(s)=∫_G u(x)v(x^(-1)s)dμ(x),

and probability density f∈L^p(G), define

    C_(G,p)(f)=∫_G (f^p*f^p)^r,     δ(f)=TV(f,1),
    G_p=2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)].

Then the following statements hold uniformly over such groups.

1. The universal concentration lower remains valid without commutativity:

       C_(G,p)(f) ≥ G_p [(1+δ(f))/2]^[2p/(2p−1)].

   In any G admitting a continuous surjective homomorphism χ:G→T, this gives the exact sharp concentration threshold G_p (localized Gaussian pullback examples attain the limit).
2. **Complete rank-one rigidity even across changing nonabelian groups.** If G_j is any sequence of compact connected nontrivial groups and probabilities f_j∈L^p(G_j) satisfy δ(f_j)→1 and C_(G_j,p)(f_j)→G_p, then for sufficiently large j there exist continuous surjective homomorphisms χ_j:G_j→T, phases θ_j∈T and scales s_j→0 with

       || f_j − P_(s_j)(χ_j(·)−θ_j) ||_L¹(G_j) →0,

   where P_s is the normalized centered real Gaussian periodized on T. Thus the qualitative near-threshold modulus is uniform over **all compact connected groups**, not just Abelian ones. In particular such a sequence forces existence of a circle quotient on every sufficiently late group.
3. **Strict uniform gap for groups without circle quotient.** For every fixed p>1 there exist positive constants ε_p,γ_p (not explicitly computed here), independent of G, such that on any compact connected group with no continuous surjective homomorphism to T,

       δ(f)≥1−ε_p  implies  C_(G,p)(f)≥G_p+γ_p.

   In particular the rank-one threshold is impossible on compact connected semisimple Lie groups.

This fully proves the scalar and inverse rank-one case of the non-Abelian Lie-subgroup concentration conjecture, i.e. all fixed compact connected Lie groups whose smallest positive codimension of a proper closed subgroup is one. It does not prove the predicted higher-codimension value G_p^[k(G)] when k(G)≥2; the strict gap in part 3 is only a positive gap above G_p, not its conjectural exact magnitude.

## 1. Imported sources and the precise non-Abelian replacement

We use the prior proved circle and compact-Abelian rigidity analyses for the rearranged profile, level extraction and cross-character phase arguments. Two inputs let them work on all compact connected groups.

- Terence Tao, *A variant of Kemperman's theorem* (26 December 2011), Theorem 2 and submodularity proof, https://terrytao.wordpress.com/2011/12/26/a-variant-of-kempermans-theorem/. The theorem is for compact connected **groups**, not only Abelian groups: for compact A,B with a=μ(A),b=μ(B), and 0≤t≤min(a,b), ∫ min(1_A*1_B,t) ≥ t min(a+b−t,1). We give the proof with measurable A,B and the resulting forward Riesz comparison below.
- Y. Jing and C.-M. Tran, *Measure growth in compact semisimple Lie groups and the Kemperman Inverse Problem*, arXiv:2303.15628 (v1, 2023), Theorem 1.2, https://arxiv.org/pdf/2303.15628. Specialization to equal compact sets Q⊂G: there is absolute η>0 (K=1 in their theorem) such that if 0<μ(Q), μ(Q²)<1 and μ(Q²)<2μ(Q)+η μ(Q)(1−2μ(Q)), then there is a continuous surjective homomorphism χ:G→T whose kernel is contained in QQ^(-1). The theorem is for every compact connected group, including non-Abelian groups, without absolute lower bound on μ(Q).
- Christ–Iliopoulou arXiv:1808.08368v2 Theorem 16.1 (relative circle Riesz–Sobolev inverse) and Barthe arXiv:math/9704210 sharp reverse Young and Gaussian equality, as in the prior packets.

The kernel containment in Jing–Tran is all that our autocorrelation-ball argument needs: it is even more directly suited to it than the full Bohr containment theorem used in the Abelian proof. Hence this rank-one result is also an independent route to the varying-Abelian-group result **without** the 2026 Jing–Meng preprint.

## 2. Tao's min inequality implies forward circle rearrangement for all connected compact groups

We reproduce the short submodular argument, working with measurable sets. Compact-group Haar probability is atomless on a nontrivial connected compact group: such a group is infinite and points have zero mass; a positive atom of a finite regular Haar measure would yield a positive point mass (its normalized restriction has an atom support consisting of one point, by regularity and Hausdorff separation). Thus measurable sets can be adjusted to any intermediate measure. Translation is continuous on L¹, by regular Haar approximation with continuous functions.

Fix B of measure b and 0<t≤b. For measurable A define

    c(A)=∫ min(1_A*1_B,t)−t(μ(A)+b−t).

It is submodular in A: for A_1,A_2 the sum of their indicator convolutions equals the sum for intersection and union, and the former two values lie between the latter more extreme values, pointwise. Concavity of x↦min(x,t) gives c(A_1)+c(A_2)≥c(A_1∩A_2)+c(A_1∪A_2), with measure terms cancelling by inclusion-exclusion. The quantity c is invariant under *left* translation of A, since product convolution left-translates correspondingly and Haar is invariant. This needs no commutativity.

For a∈[t,1−b+t] put F(a)=inf_{μ(A)=a} c(A). At a=t, 1_A*1_B≤t and its integral is tb, so c(A)=0. At a=1−b+t, 1_A*1_B(x)≥μ(A)+b−1=t by inclusion-exclusion for the fiber intersection; hence c(A)=0. Thus F has zero endpoints. It is Lipschitz: adjust the measure of a competitor by adding/removing a subset of the appropriate size, and bound the change of the convolution integral by b times the set symmetric difference (L¹ convolution bound), with extra linear cost t times the change of measure. Atomlessness is used here.

For any 0<a<1 of a measurable A, the function μ(A∩gA) is continuous in g, takes value a at identity and averaged value a² over G. Connectedness implies it takes every value a−h with 0<h<a−a². Consequently for every such sufficiently small h with a±h in the F-domain, submodularity and translate invariance give

    c(A) ≥ [F(a−h)+F(a+h)]/2.

Taking the infimum in A is legitimate because the allowed h bound depends only on a. Thus F is locally midpoint concave. If F had a negative minimum, attained in the interior by continuity, the set of its minimizers would be nonempty, closed in the interior, and open there by the local midpoint inequality (both neighbors of every minimizing point must also be minimizing for all small h). Connectedness of this interval would force F constant negative in the interior, contradicting the zero endpoints. Degenerate singleton intervals are immediate. Thus c(A)≥0 for the indicated measure interval. If μ(A)>1−b+t, the same inclusion-exclusion gives convolution≥t everywhere, so its min integral is t. Together these prove Tao's inequality for all measurable A,B and t≤min(a,b) (if t=0 trivial). For t≥min(a,b) the min integral is simply ab since convolution is bounded by min(a,b).

For centered circle intervals A^*,B^* of lengths a,b, this min integral is exactly t min(a+b−t,1) in the range t≤min(a,b). If a+b≤1 their convolution is the usual overlap trapezoid; integrating its min with t gives t(a+b−t). If a+b>1, write the convolution as (a+b−1)+1_(A^c)*1_(B^c) on T, with the complements' lengths summing to <1; their trapezoid yields t below the floor a+b−1 and the same t(a+b−t) above it. This verifies the circle comparison for all t. Both convolution totals equal ab, so

    ∫_G (1_A*1_B−t)_+ ≤ ∫_T (1_(A^*)*1_(B^*)−t)_+.

For any target E⊂G, ∫_E U≤ t μ(E)+∫(U−t)_+. Minimize this bound using the compared centered-interval convolution U^*=1_(A^*)*1_(B^*); its centered interval of length μ(E) contains highest values, so the optimal t gives exactly its integral over that interval E^*. Thus

    ∫_E 1_A*1_B ≤ ∫_(E^*) 1_(A^*)*1_(B^*).

Layer cake in the two nonnegative inputs yields the forward rearrangement into T for arbitrary nonnegative functions in L¹(G), with indicator target E. This is the same forward comparison used in the compact-Abelian scalar threshold, now proved for the ordered non-Abelian convolution. We do not claim a full relative inverse Riesz theorem in the non-Abelian group.

## 3. Universal threshold lower

The proved global concentration threshold argument uses exactly the forward comparison just obtained. To recall it briefly in general p: write v=f^p and v^*=(f^*)^p, where f^* is the symmetric decreasing circle rearrangement. Equal convolution masses and the call comparison imply ∫ min(v*v,τ)≥∫ min(v^**v^*,τ) for every τ>0. Integrate against the positive weight r(1−r)τ^(r−2) using the elementary concave-power representation. Thus C_(G,p)(f)≥C_(T,p)(f^*).

The centered half-circle contains M≥(1+δ(f))/2 of the rearranged density (same simple top-mass argument of the earlier theorem). Truncate to it and lift by zero to the real line; convolution no-wrap and monotonicity, followed by the sharp real reverse Young exponents 1/p,1/p,r, give G_p M^(2pr). Hence the displayed lower. For any surjective homomorphism χ, Haar pushes forward to the circle and convolution of functions pulled back through χ is exactly the pullback convolution; TV likewise preserved. Taking localized Gaussian circle probabilities provides sharpness whenever such χ exists.

## 4. Small-set additive-energy inverse for all compact connected groups at the rank-one ceiling

**Lemma.** Let G_j be compact connected nontrivial groups; A_j measurable with α_j=μ_j(A_j)>0 and α_j→0. If

    α_j^(−3)∫(1_(A_j)*1_(A_j))² → 2/3,

then for all sufficiently large j there is a continuous surjective homomorphism χ_j:G_j→T and rank-one character interval B_j=χ_j^(-1)(I_j) such that μ_j(A_j Δ B_j)=o(α_j). No commutativity is assumed.

The proof parallels the prior Abelian energy inverse except for two specific replacements: unequal sum/difference convolution energies, and the direct kernel containment theorem rather than exact Bohr containment. We provide both in detail.

### 4a. Sum near-maximal energy forces difference near-maximal energy

In one group let u=1_A, ũ(x)=u(x^(-1)), U=u*u, V=u*ũ, and Z=ũ*u. Ordered convolution now matters. Generally one must NOT assume U and V have identical energy in a nonabelian group. Instead

    ||U||₂² ≤ ||V||₂² = ||Z||₂².

To prove this, for bounded integrable nonnegative functions convolution is associative, and evaluation of a convolution product at the identity is cyclically invariant: (a*b)(e)=∫a(x)b(x^(-1))dμ(x)=(b*a)(e) by inversion preserving Haar, hence rotate any factor past the other factors. The convolutions here have bounded continuous representatives at the needed grouped products; the formula also follows directly by Haar Fubini. Since (u*u)̃=ũ*ũ, and V,Z both self-inverse,

    ||U||₂²=(u*u*ũ*ũ)(e)=(u*ũ*ũ*u)(e)
            =(V*Z)(e)=∫ V Z
            ≤ ||V||₂||Z||₂.

Also ||V||₂²=(u*ũ*u*ũ)(e)=(ũ*u*ũ*u)(e)=||Z||₂² by the same rotation. This proves the desired inequality.

Forward rearrangement from §2 bounds **both** U and V call curves by the ideal interval triangle of mass α when α≤1/2 (since A and A^(-1) rearrange to the same interval). As in the earlier energy lemma it yields ||V||₂²≤(2/3)α³. Thus near maximal U energy forces near maximal V energy. This is the essential corrected replacement for the Abelian sum/difference equality.

For normalized V call T_j(b)=α_j^(-2)∫(V−bα_j)_+, 0≤b≤1, we have 0≤T_j(b)≤(1−b)² and ∫[(1−b)²−T_j(b)]→0 by the squared-density layer identity. On compact intervals inside (0,1) the functions are equi-Lipschitz because normalized level measures are≤1/b by total mass. Thus they converge uniformly there to the triangle call, and by convex difference quotients

    μ_j({V≥bα_j})/α_j →2(1−b),      0<b<1,

with the same statement for strict levels. These arguments are pure probability and scaling, not Fourier assumptions about G_j.

### 4b. Actual near-minimal product metric balls imply a circle kernel

Set

    d_A(g)=||u−T_g u||₁=2(α−V(g)),    T_g u(x)=u(g^(-1)x).

This is continuous and symmetric under g↔g^(-1). It is subadditive for the ordered group product: T_(g h)=T_g T_h, isometries, so d_A(g h)≤d_A(g)+d_A(h). For 0<ε<1/2 let Q_ε={V≥(1−ε)α}. This is a compact symmetric actual subset containing identity, because V is the continuous Haar overlap. We have

    Q_ε Q_ε^(-1)=Q_ε²⊂Q_(2ε).

For each fixed ε the preceding level measure convergence gives μ(Q_ε)/α→2ε and μ(Q_(2ε))/α→4ε. Choose ε_j→0 slowly by diagonal selection, so Q=Q_(ε_j) has positive vanishing measure and μ(Q²)≤(2+o(1))μ(Q). For large j the exact hypotheses of Jing–Tran Theorem 1.2 hold for A=B=Q (K=1, μ(Q²)<1, relative excess smaller than η(1−2μ(Q))). Obtain a surjective continuous homomorphism χ:G→T with

    H=kerχ ⊂ QQ^(-1)⊂Q_(2ε_j).

If G had no such homomorphism the existence of this sequence of small autocorrelation balls would already be a contradiction. No group-specific dimension parameter enters this step.

### 4c. Recover the indicator from its kernel invariance

For every h∈H, d_A(h)≤4ε_j α. As u is an indicator, ||u−T_h u||₂²=d_A(h). Let P_H be averaging over the compact normal subgroup H, the orthogonal projection onto functions of χ(x) (left averaging equals conditional expectation on χ, by Haar quotient integration). The group need not be Abelian; H is a kernel and normal, and all maps here are measure preserving. The identity

    ∫_H ||u−T_h u||₂² dh = 2||u−P_H u||₂²

holds by expanding the norm and projection property. Hence ||u−P_H u||₂²≤2ε_j α=o(α).

Represent P_H u=F∘χ with 0≤F≤1, and round at 1/2, S={y:F(y)≥1/2}, D=χ^(-1)(S). Conditional expectation gives μ(A Δ D)=∫min(F,1−F)≤2∫F(1−F)=2||u−P_H u||₂²=o(α). Set β=μ(D)=|S|=α+o(α). Since D is pulled back via the homomorphism, 1_D*1_D=(1_S*1_S)∘χ. The noncommutative L¹ convolution difference bound still gives

    ||1_A*1_A−1_D*1_D||₁ ≤ (α+β) μ(A Δ D)=o(α²),

and both are bounded by O(α), so their energy difference is o(α³). Thus S on the circle has measure β→0 and normalized energy →2/3. Apply the relative small-set circle Riesz inverse theorem through the normalized triangle call at level 1/2 as in the earlier compact-Abelian energy lemma: the target E={1_S*1_S>β/2} has measure ∼β, its integral normalized by β² tends to 3/4, which equals the interval ideal. So S is o(β)-close to a circle rank-one Bohr interval. Its composition with χ gives the required rank-one Bohr approximation to A in G. The lemma is proved. Notice no 2026 exact Bohr containment theorem on nonabelian groups is needed.

## 5. Arbitrary-group threshold rigidity from the recovered level characters

The full compact-Abelian density rigidity proof now applies to changing compact connected groups with the modifications already verified, not by assuming a nonexistent full nonabelian Riesz inverse theorem. For clarity we list every remaining ingredient and its validity:

1. Rearrangement into T is now valid by §2. For f_j with C→G_p and TV→1, f_j^* rearranged profiles in T have the same near-threshold property and energy difference tending to zero. The median-normalized reverse-Young compactness for line symmetric decreasing profiles is entirely on R; the previous circle theorem §§2–3 proves their L¹ and L^p convergence to the centered median-one Gaussian φ, including exclusion of excess L^p mass near zero. This step is unchanged because it concerns only f_j^*, not the original groups. There are scales σ_j→0 such that normalized actual level sets A_j(t)={σ_j f_j>t} have μ_j(A_j(t))/σ_j→a(t)=|{φ>t}| for all t>0. Scaled rearranged convolutions converge in L¹ to φ^p*φ^p on the line lift.
2. The concave min / call deficit formula uses forward Riesz and equal convolution masses, both valid by §2. The scale cancellation is (2p−1)r=1 as before; from energy difference→0 extract dense countable target thresholds λ for which normalized call deficits→0, target E_j(λ)={f_j^p*f_j^p>λ σ_j^(−(2p−1))} has measure ∼σ_j c(λ) (unique strict Gaussian call maximum), and layer-cake yields relative Riesz deficits Δ(A_j(t),A_j(u),E_j(λ))/σ_j²→0 for almost every fixed pair t,u across all chosen λ. All those steps require only ordered convolution linearity, positivity and forward indicator rearrangement.
3. To obtain diagonal near equality for almost every fixed level t, choose good u→t by Fubini. Nested actual level sets have symmetric difference measure equal to their size difference; the deficit changes by at most twice this difference times the first-layer measure (noncommutative Young L¹ bound). Divide by σ_j², let j→∞ then u→t. Hence diagonal deficits tend to zero relatively (not a false diagonal extraction from a.e. pairs). As in the prior general-group energy proof, the dense target sizes and forward call bound squeeze the entire normalized diagonal call function to that of the triangle of size a(t). Integrate to get μ_j(A_j(t))^(−3)∫ (1_(A_j(t))*1_(A_j(t)))²→2/3. Our new §4 supplies individual rank-one character approximations for almost every fixed positive Gaussian level, valid even on nonabelian G_j.
4. Cross-level coherence only requires the joint pushforward under **two circle homomorphisms**, not commutativity of the input group. The image is a compact connected subgroup of T² and is either T² or a one-dimensional subtorus with primitive integer coordinates; both cases hold identically on a nonabelian domain because the codomain is Abelian. Thus for two distinct-up-to-sign characters the intersection of any two character arcs lengths a,b has measure ≤ab+max(a,b)/2. Ordered convolution of the two Bohr indicators at each output s is such an intersection, because ψ(x^(-1)s)=ψ(s)−ψ(x). The narrow-band argument of the general Abelian proof uses a ratio of level lengths ≤1.21 and target length in [0.45l,0.55l] at normalized lower length l; incompatible characters give normalized peak ≤0.605 l and hence cannot achieve the actual ideal interval average ≥0.8625 l on that target. Relative cross Riesz near equality forces equal characters up to sign.
5. If the two characters agree up to sign, after matching signs their convolution is exactly the circle interval convolution pulled back via that homomorphism. The target strict-admissibility margins put its boundary in the trapezoid sloped region. The same threshold-defect expression and slope argument show the target E_j is o(σ_j)-close to the same character interval centered at the sum of their two phases, across nonabelian groups as well. Shared reference layer and target fix all phases within each band; intersect overlapping bands to get one moving character and center for almost every fixed t. The small-Bohr intersection bound also assures uniqueness of any two such approximants to one small-measure set, even for changing characters. Thus the previous level coherence and stitching proof is literally valid.
6. Finally layer-cake L¹ integration over t, with compact level dominance by 2/t and low/high tails controlled by the L¹-convergent rearranged Gaussian, gives a single moving character-pullback normal Gaussian. The periodized normalization tail vanishes by Haar pushforward. Subsequences and contradiction give the full sequential and group-independent modulus conclusions as before.

These six summarized steps refer to the full estimates in the prior proofs, whose domains are identified precisely above. The only group-specific steps they needed were forward rearrangement and the individual small-set energy inverse; both have now been supplied in §§2 and 4 without assuming G commutative. We have therefore proved the asserted rank-one rigidity across varying compact connected groups.

The uniform gap in part 3 follows by contradiction. If for a fixed p no ε_p,γ_p existed, choose groups with no circle quotient and probabilities with δ≥1−1/j and C≤G_p+1/j. The universal lower gives C→G_p. The rigidity proof (already at its kernel-ball step) then constructs a surjective homomorphism on G_j for all sufficiently large j, contradiction. This qualitative gap does not require an explicit inverse-Riesz rate or dimension estimate, and is uniform across the entire no-character class.

## 6. Consequences for the non-Abelian Lie-subgroup conjecture, k(G)=1

For compact connected Lie G, minimal positive proper-closed-subgroup codimension k(G)=1 if and only if there is a continuous surjective character to T. One direction follows from a character kernel. For the other, if a proper closed subgroup has Lie algebra h of codimension one, its orthogonal complement m for an Ad-invariant inner product is one-dimensional. The connected subgroup H^0 acts on m by continuous orthogonal transformations, hence trivially. Thus [h,m]=0 and h is an ideal of g; the connected ambient G normalizes its connected closed subgroup H^0. The one-dimensional compact connected quotient G/H^0 is a circle. This proves both directions.

Therefore our universal lower and Gaussian pullback upper give the exact predicted G_p^[k(G)] when k(G)=1. The full inverse conjecture's codimension-one form follows as well: for a character χ_j of a fixed compact connected Lie G, H_j=kerχ_j is a closed normal subgroup of codimension one, and any coset is compatible. Choose the unit normal e_j and write χ_j(exp(t e_j))=q_j t mod1 for nonzero real differential q_j (turn units). A fundamental normal tube interval |t|<1/(2|q_j|) gives unique h exp(t e_j) representation over H_j and corresponds to a phase interval of length one minus endpoints. Indeed exp((t−t')e_j)∈H_j iff q_j(t−t')∈Z, giving uniqueness in this interval; the chart has smooth local inverse by the one-dimensional smooth character quotient. It gives a normal tubular radius at least this value. Haar quotient integration makes its Jacobian in t exactly |q_j| with normalized H_j measure. The periodized Gaussian pullback thus differs by vanishing normal Gaussian tails from the normal-tube density with standard deviation s_j/|q_j|, truncated at half this radius. The relative width-to-radius ratio is 2s_j→0; the absolute width tends to zero for fixed G because any surjective smooth χ has |q_j| bounded below by a positive constant depending on G's diameter (its Lipschitz constant must reach phase distance 1/2). The normal covariance is automatically Ad_G-invariant on the one-dimensional orthogonal quotient direction. Translation to phase θ_j supplies the compatible coset.

Thus the k=1 case of both N1 and N2 is established, including nonabelian groups with a toric factor and moving finite-component kernels. When k≥2, the newly proved uniform strict gap above G_p is consistent with the predicted G_p^k but does not determine that exact value. The global higher-codimension conjecture remains open.

## Dependencies and scope

- c4_circle_global_concentration_threshold_final/proof.md: concave call, top half-mass, sharp Gaussian normalization.
- c4_circle_gaussian_character_rigidity_final/proof.md: symmetric profile compactness and relative deficit extraction.
- c4_compact_group_gaussian_character_rigidity_final/proof.md: maximal-energy-to-layer extraction, joint character uniqueness, narrow band and phase stitching, layer integration. These steps are extended here using explicitly verified nonabelian inputs.
- nonabelian_subgroup_gaussian_concentration_conjecture/conjecture.md: higher-codimension conjecture, whose k=1 case is now proved.
- Primary Tao min inequality and Jing–Tran toric kernel containment explicitly identified in §1.

The nonabelian new ingredients are the forward circle comparison, correct noncommutative energy inequality, and kernel invariance from actual autocorrelation metric balls. No exchange of convolution order is silently made. No higher-codimension exact threshold or physical geometry outside the circle is claimed.
