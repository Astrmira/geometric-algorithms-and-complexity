# Gaussian–character concentration rigidity across changing compact connected Abelian groups

## Main theorem

Fix p>1, r=1/(2p−1), and write

    C_(G,p)(f) = ∫_G (f^p*f^p)^r,
    G_p = 2^[(p−1)/(2p−1)] sqrt(2p−1) / p^[p/(2p−1)].

Here G is a nontrivial compact connected Abelian group with probability Haar measure, f a probability density in L^p(G), and convolution uses that Haar measure. The exact threshold G_p for sequences with TV(f,1)→1 was proved earlier.

Let G_j be **any sequence of such groups**, without dimension, metrizability, or common-group restrictions. Suppose f_j are probability densities in L^p(G_j) and

    TV(f_j,1)→1,          C_(G_j,p)(f_j)→G_p.

Then there exist continuous surjective characters χ_j:G_j→T, phases θ_j∈T and positive scales s_j→0 such that

    || f_j − P_(s_j)(χ_j(·)−θ_j) ||_L¹(G_j) → 0,

where P_s is the normalized centered real Gaussian of standard deviation s periodized on T.

Equivalently for each fixed p>1 there exists a modulus ω_p(ε)→0, independent of G, such that TV(f,1)≥1−ε and C_(G,p)(f)≤G_p+ε imply existence of χ,θ,s with s≤ω_p(ε) and the displayed L¹-distance ≤ω_p(ε). This is the **strong** previously stated Gaussian–character concentration rigidity conjecture, including varying groups. No explicit rate is asserted.

The group theorem is analytic. Its physical C4 interpretation remains the circle p=3, whose full rigidity was already proved independently using the relative circle inverse Riesz theorem. We make no geometric higher-dimensional physical-palette claim.

We prove a new independent inverse lemma that is the bridge from the circle to arbitrary compact connected groups:

**Small-set maximal additive-energy inverse.** If A_j⊂G_j are measurable sets with α_j=μ_j(A_j)>0, α_j→0, and

    α_j^(−3) ∫_(G_j) (1_(A_j)*1_(A_j))² → 2/3,

then there exist rank-one Bohr sets B_j in G_j with μ_j(A_j Δ B_j)=o(α_j). The energy upper 2α_j³/3 holds for α_j≤1/2 by forward Riesz–Sobolev. The inverse here is uniform over the groups in the vanishing-volume regime.

## 1. Primary imported theorems and their exact roles

1. Christ–Iliopoulou, *Inequalities of Riesz-Sobolev type for compact connected Abelian groups*, arXiv:1808.08368v2, https://arxiv.org/pdf/1808.08368. Theorem 1.1 is the forward set rearrangement inequality into centered intervals of equal Haar measures on T, valid for every compact connected Abelian group. Theorem 16.1 is the **circle-only** relative small-set stability theorem (numbered 17.1 in the later edited primary version): for relatively η-strictly admissible sets with total measure ≤2−η, deficit ≤δ times the largest measure squared implies approximation by compatibly centered parallel rank-one Bohr sets with symmetric-difference error at most C_η sqrt(δ) times the largest measure. This does not require a positive absolute lower bound on the set measures.
2. Jing–Meng, *Geometric lifting and Freiman’s 3k−4 theorem in compact connected abelian groups*, arXiv:2609.27322v1 (23 September 2026), Theorem 1.1, https://arxiv.org/pdf/2609.27322. The specialization A=B, τ=1 states: there is a constant η_1>0 independent of G such that every compact Q⊂G with 0<μ(Q)≤η_1 and μ(Q+Q)<3μ(Q) is contained in a rank-one Bohr set K=χ^(−1)(I), with χ continuous surjective and compact arc I of length ≤μ(Q+Q)−μ(Q). G may be nonmetrizable. We use exactly this **actual compact sumset** theorem, not the same preprint's popular-sumset result (which has an additional lower bound on density and would not suffice). As an external recent preprint theorem this is an explicit dependency of our general-group result.
3. Sharp reverse Young on R and its one-dimensional nonzero Gaussian equality classification (Brascamp–Lieb, Barthe, Theorems 1 and 3), https://arxiv.org/pdf/math/9704210. This was already used in the scalar threshold and circle rigidity.

The new reduction from *near additive energy* to nearly minimal **actual** doubling of autocorrelation metric balls is supplied below, avoiding any assumed relative popular-sumset inverse theorem on arbitrary groups.

## 2. Near-maximal additive energy forces nearly linear popular autocorrelation law

Work first with arbitrary A_j as in the independent small-set lemma. Write α=α_j and suppress sequence indices in formulas. Set

    U=1_A*1_A,            V=1_A*1_{−A}.

Both have values between 0 and α and mass α². For each b≥0 define the scaled call curves

    T_U(b)=α^(−2)∫(U−bα)_+,
    T_V(b)=α^(−2)∫(V−bα)_+.

By forward Riesz–Sobolev into a circle centered interval of length α, when α<1/2 both curves are bounded above pointwise by the ideal unit triangle call

    T(b)=(1−b)_+².

This follows from the variational identity ∫(u−τ)_+=sup_E[∫_E u−τ μ(E)] exactly as in the global threshold theorem. The rearranged convolution of two intervals of length α≤1/2 is (α−|s|)_+ in its local lift, so its normalized call is exactly T(b). This argument applies to U and V because A and −A rearrange to the same interval.

Their additive energies agree:

    ∫ U² = ∫ V².

For example expand the squared convolution by Haar Fubini into triples, relabel differences; equivalently their Fourier multiplier moduli are both |widehat(1_A)(k)|², and compact Abelian Parseval gives equality. These standard Haar identities hold for each compact connected Abelian group, including nonmetrizable groups (Haar regularity and continuous functions/characters are dense in L²). The real bounded continuous convolution representatives or their a.e. versions give the same energies.

The exact one-dimensional layer identity ∫z²=2∫_0^∞ ∫(z−b)_+ db for z≥0, with scaling α, gives

    α^(−3)∫ U² = 2∫_0^1 T_U(b)db,
    α^(−3)∫ V² = 2∫_0^1 T_V(b)db.

The upper 2∫ T=2/3 proves the claimed maximal energy bound; our hypothesis therefore means ∫[T−T_V]→0. On every compact b-interval inside (0,1), these call functions are equi-Lipschitz: the scaled level measures μ(V>bα)/α≤1/b, by its total mass α², and call slopes are bounded by such level measures or their one-sided variants. Thus the nonnegative deficits converge uniformly on every compact subinterval of (0,1) (otherwise a fixed-height deficit has fixed-width integral by equicontinuity). In particular T_V(b)→(1−b)² at each b∈(0,1).

By convex difference quotients and differentiability of the limiting call, for every fixed b∈(0,1),

    μ({V>bα})/α → 2(1−b),
    μ({V≥bα})/α → 2(1−b).

Indeed the normalized measures are the negatives of the right and left derivatives (or can be bounded between negative secants directly via min/max of the level sets); squeeze by secants at b±h and let h→0. This also holds for b_j→b by monotonicity and continuity of the limiting derivative. No assumption about exact level-set boundaries or atoms of the autocorrelation distribution is needed.

## 3. Genuine compact metric balls of doubling ≈2

For each A use the continuous nonnegative translation pseudometric

    d_A(t)=||1_A−1_A(·−t)||_1 = 2(α−V(t)).

Continuity follows from continuity of translations in L² (or L¹) on the compact group; the autocorrelation is represented by the L² inner product of translates. Haar measures are regular and continuous functions are dense in L², sufficient for this standard fact on nonmetrizable groups. Translation invariance of the norm and the triangle inequality give

    d_A(t+u) ≤ d_A(t)+d_A(u).

For 0<ε<1/2, define the closed compact actual set

    Q_ε={t: V(t)≥(1−ε)α}={t: d_A(t)≤2εα}.

It is nonempty (contains zero), symmetric, and

    Q_ε+Q_ε ⊂ Q_(2ε)

as a set identity for the continuous representative, not merely a containment of a popular sumset or an almost-everywhere assertion. By §2, for every fixed ε∈(0,1/2),

    μ(Q_ε)/α → 2ε,       μ(Q_(2ε))/α →4ε.

Therefore for that fixed ε and large j the compact set Q_ε has positive vanishing measure and doubling≤(2+o(1)). Take ε_j↓0 sufficiently slowly by diagonal selection: choose fixed ε_l↓0 with ε_l<1/4, for each l choose j_l so that the two ratios at ε_l are within relative 1/l for all j≥j_l; for j between successive j_l use ε_l. Also make μ(Q_(ε_j))≤η_1 and doubling<3, which follows for large j from these ratios. Thus

    0<μ(Q_(ε_j))→0,     μ(Q_(ε_j)+Q_(ε_j))≤(2+o(1)) μ(Q_(ε_j)).

Apply Jing–Meng's actual compact small doubling theorem to this set. Obtain a rank-one Bohr set

    K_j=χ_j^(-1)(I_j) ⊇ Q_(ε_j),
    μ(K_j) ≤ μ(Q_(ε_j)+Q_(ε_j))−μ(Q_(ε_j))
           ≤ (1+o(1)) μ(Q_(ε_j)).

In particular μ(K_j\Q_(ε_j))/μ(K_j)=o(1) and μ(K_j)>0. This is a near-filling **genuine rank-one Bohr interval**, obtained without passing to an arbitrary-group relative Riesz inverse theorem. The construction of Q_ε from the pseudometric is what meets the new small-sumset result's no-density-lower-bound hypothesis.

## 4. Recover A from its nearly invariant Bohr translations

Let χ=χ_j, K=K_j. On Q_(ε_j) we have d_A(t)≤2ε_j α. Everywhere d_A(t)≤2α. Since the L² squared difference of two indicators is exactly their L¹ difference, the average translation energy over K obeys

    (1/μ(K))∫_K ||1_A−T_t1_A||_2² dμ(t)
          ≤ 2ε_j α + o(α) = o(α).

Here T_t w(x)=w(x−t). Let P be the orthogonal projection/conditional expectation onto the functions depending only on χ(x), equivalently average over the closed subgroup H=ker χ. This description is valid by compact Haar quotient integration; explicitly Haar pushforward is uniform on T, and invariance along H identifies the resulting probability conditional averages. For the indicator u=1_A write q=u−Pu, Pq=0. P commutes with translations. Orthogonality gives

    ||u−T_tu||₂² = ||Pu−T_t Pu||₂² + ||q−T_t q||₂².

Moreover, K is invariant under translations by H. Averaging t over K therefore annihilates q-translations: ∫_K T_t q dt=0 as an L² function. One direct verification averages this integral after replacing t by t+k for k∈H, and uses Fubini and the kernel average Pq=0. This avoids any assumption of a continuous section of χ. Consequently

    (1/μ(K)) ∫_K ||q−T_t q||₂² dt = 2||q||₂².

It follows that ||u−Pu||₂²=o(α). Represent Pu(x)=F(χ(x)) with 0≤F≤1. Round at F≥1/2 to get the pullback D=χ^(−1)(S), S={y:F(y)≥1/2} measurable on T. Conditional expectation computes the two quantities

    μ(A Δ D)=∫_T min(F,1−F),
    ||u−Pu||₂²=∫_T F(1−F).

Since min(F,1−F)≤2F(1−F), we obtain μ(A Δ D)=o(α). The measure β=|S|=μ(D)=α+o(α), so β→0. This step shows a near-maximal-energy small set is already concentrated on just one angular coordinate; the original set itself did not need compactness (only its autocorrelation ball did).

## 5. Transfer the energy to the circle and recover an interval

By Haar pushforward, 1_D*1_D is exactly (1_S*1_S)∘χ. Young's elementary L¹ bound, or direct nonnegative Fubini, gives

    ||1_A*1_A−1_D*1_D||₁
        ≤ (μ(A)+μ(D)) μ(A Δ D) = o(α²).

Both convolutions are bounded by max(α,β)=O(α). Consequently the difference of their squared integrals is o(α³), and

    β^(−3)∫_T (1_S*1_S)² → 2/3.

For the circle S_j write U_S=1_S*1_S and use the same forward call upper T(b)=(1−b)_+² with β scaling. Its call deficits integrate to o(1) by near-maximal energy, and the same secant argument of §2 yields at b=1/2:

    |E|/β→1,      β^(−2)∫_E U_S→3/4,
    E={s:U_S(s)>β/2}.

Indeed the normalized call at b=1/2 tends to 1/4, and the additional level-set term b|E|/β tends to 1/2. The rearranged ideal triangle integrated over the centered arc of length |E|, normalized by β², also tends to 3/4. Thus the actual Riesz deficit of (S,S,E) is o(β²). The three size ratios approach (1,1,1), relative strict admissibility holds, and their total measure tends to zero. Apply the circle relative stability theorem to this triple: S is within o(β) of a circle rank-one Bohr set. Its pullback under χ is a rank-one Bohr set in G (composition of a nonzero integer-circle character with the surjective χ), approximating A within o(α).

This completes the independent **small-set maximal additive-energy inverse** with constants uniform over changing groups. The only small-doubling theorem imported in this reduction is for actual compact Q_ε; the original measurable indicator set and convolution need no exact sumset condition. In particular the proof applies even if A has sparse outlying pieces that dramatically enlarge its actual A+A.

## 6. Near-threshold density sequences give the necessary energy extremal layers

Now consider the main density sequence on changing groups G_j. We use the earlier circle-rigidity proof's §§2–4 analytic/profile steps, which did not use circle topology of the original density: all rearrangement profiles lie on T, the original group is used only through its Haar integrals and the forward rearrangement inequality into T. We make the cross-group reduction explicit.

Take circle symmetric rearrangements f_j^*. Equimeasurability preserves TV, and forward Riesz plus the concave call representation gives C_(G_j,p)(f_j)≥C_(T,p)(f_j^*). The proved global threshold then squeezes the latter to G_p, so the energy difference tends to zero. Truncate f_j^* to top half-circle, whose mass tends to one, lift and normalize. The sharp line reverse Young problem is asymptotically extremal. Let σ_j→0 be its median radius; by the elementary median-normalized L¹ and L^p compactness proved in the circle rigidity theorem (§2 there: concavity cross-tail bound, Helly, Fatou, exclusion of residual Lp mass at zero), the whole scaled zero-lift rearranged density F̃_j=σ_j f_j^*(σ_j·) tends in L¹ and L^p to the fixed centered Gaussian φ of median radius one. This statement about the rearranged functions on T is identical for all G_j and does not presuppose a group-inverse theorem.

As before define actual level sets on G_j

    A_j(t)={x∈G_j:σ_j f_j(x)>t},    t>0,
    a(t)=|{x∈R:φ(x)>t}|.

Equimeasurability gives μ_j(A_j(t))/σ_j→a(t) for each t>0; a(t)>0 and strictly continuously decreases from infinity to zero for 0<t<φ(0). The scaled rearranged circular convolution W̃_j converges in L¹ on its expanding line lift to W=φ^p*φ^p. Write W_j=(f_j^*)^p*(f_j^*)^p on T and w_j=f_j^p*f_j^p on G_j. Their total integrals are equal and their call difference

    D_j(τ)=∫_T(W_j−τ)_+−∫_(G_j)(w_j−τ)_+

is nonnegative by forward Riesz. By the concave-power identity, σ_j^(2p−2)D_j(σ_j^(−(2p−1))λ) tends to zero for a.e. λ>0 after a summable-integral subsequence; the scale cancellation is (2p−1)r=1, as proved fully in the circle proof. Choose countable dense good thresholds Λ⊂(0,W(0)), so corresponding normalized target sizes c(λ)=|{W>λ}| are dense in (0,∞).

For E_j(λ)={w_j>σ_j^(−(2p−1))λ}, the variational call identity and convergence W̃_j imply

    μ_j(E_j(λ))/σ_j → c(λ),
    σ_j^(2p−2) [∫_(E_j(λ)^*) W_j−∫_(E_j(λ)) w_j] →0,

exactly as in circle proof §4. Note this proof just maximizes the centered-interval restriction of W̃_j at its unique Gaussian call size; the potentially complicated original E_j is arbitrary measurable on G_j. Expanding the two powers by layer cake gives

    ∫∫ p² t^(p−1)u^(p−1)
      [Δ_j(A_j(t),A_j(u),E_j(λ))/σ_j²] dt du →0,

where Δ_j is the forward Riesz set deficit with circle rearrangements. By a further countable diagonal subsequence, for all λ∈Λ it tends to zero in the bracket for almost every pair (t,u). This is precisely the same relative level-pair extraction as the circle argument, valid for changing original groups because it involved only nonnegative layer integrals and forward Riesz.

We now need diagonal layers. For almost every fixed t∈(0,φ(0)), Fubini gives almost every u with all these pair limits. Choose a sequence of such u→t within (0,φ(0)). The actual level sets are nested, so

    μ_j(A_j(t) Δ A_j(u))/σ_j → |a(t)−a(u)|.

For fixed λ, replacing the second input of a Riesz set deficit from A_j(u) to A_j(t) changes it by at most

    2 μ_j(A_j(t)) μ_j(A_j(t) Δ A_j(u)),

by the L¹ convolution difference bound on the original group and the same bound on its rearranged centered arcs, whose symmetric difference is exactly the absolute measure difference. Divide by σ_j² and let j→∞ then u→t, using continuity of a. Nonnegative diagonal deficits therefore obey

    Δ_j(A_j(t),A_j(t),E_j(λ)) / σ_j² →0

for all λ∈Λ and almost every fixed t. This step avoids erroneously extracting a diagonal from a two-variable almost-everywhere convergence statement.

Fix such a t, put A=A_j(t), a=a(t)>0, and U_j=1_A*1_A. The normalized actual measure is μ_j(A)/σ_j→a. For every b>0 define the call

    Q_j(b)=σ_j^(−2)∫_(G_j)(U_j−bσ_j)_+.

Forward Riesz bounds it by the call of the triangle s↦(μ_j(A)/σ_j−|s|)_+ on the line for large j, giving limsup ≤(a−b)_+². Conversely choose any λ∈Λ, and lower-bound this call by

    σ_j^(−2)∫_(E_j(λ)) U_j − b μ_j(E_j(λ))/σ_j.

Our diagonal deficit convergence and the ideal circle interval triangle give its limit

    ∫_(−c(λ)/2)^(c(λ)/2)(a−|s|)_+ ds − b c(λ).

The supremum over dense c(λ)>0 equals exactly the full triangle call (also for b≥a by taking c↓0). Consequently Q_j(b)→(a−b)_+² pointwise for b>0. Their uniform bound by (μ_j(A)/σ_j)^2 and support b≤μ_j(A)/σ_j allow integrating in b by dominated convergence; hence

    σ_j^(−3)∫_(G_j) U_j² = 2 ∫_0^∞ Q_j(b)db → 2a³/3.

Divide by μ_j(A)^3 instead of σ_j³ to obtain the hypothesis of our independent maximal-energy inverse. We conclude that for almost every fixed t∈(0,φ(0)), the actual layer A_j(t) is approximated in symmetric difference o(σ_j) by some rank-one Bohr set. Its interval length is σ_j a(t)+o(σ_j).

Unlike the circle proof, this conclusion for individual layers did not assume a missing arbitrary-group relative Riesz inverse. It used the new autocorrelation-ball argument and the exact small doubling theorem, applied only to actual compact metric balls.

## 7. Cross-level character coherence in arbitrary compact groups

We must still show that the individual near-Bohr layers use **one** moving character and phase, not a collection of changing nonhomothetic profiles. We supply the argument with no assumption of a uniform ambient dimension.

For two surjective characters χ,ψ:G→T, the simultaneous Haar pushforward is Haar on a compact connected subgroup of T². Either their joint image is T², or a one-dimensional subtorus {(m t,n t):t∈T} for a primitive integer pair (m,n) with m,n nonzero (each coordinate surjective); the standard classification of connected closed subgroups of a torus gives this. In the latter case χ=±ψ exactly if |m|=|n|=1. In the independent case simultaneous arc preimages of lengths a,b intersect in measure ab. In the subtorus case the elementary integer-fiber bound from the circle proof applies after sign changes, giving intersection ≤ab+min(a/|m|,b/|n|). If χ≠±ψ, max(|m|,|n|)≥2, so in **both** cases intersection≤ab+max(a,b)/2. In particular two Bohr sets both approximating one measurable set of measure asymptotic to σ times a positive constant in error o(σ) must have equal characters up to sign, and after matching signs their phases differ by o(σ), as in circle phase uniqueness. This does not assume the groups fixed or their dual lattices embedded into a common lattice.

Choose narrower overlapping level bands than in the circle-only proof. Let ρ=11/10, l_k=ρ^k for k∈Z, and

    U_k={t:l_k<a(t)<ρ² l_k}.

They cover (0,φ(0)) with consecutive overlaps of positive Lebesgue measure, and each band's upper a-limit is only 1.21 times its lower one. Choose λ_k∈Λ with c(λ_k)∈(0.45l_k,0.55l_k), using density. Then all pairs of level sizes within U_k and this target are uniformly relatively strictly admissible in their normalized sizes. More important here is the following gap.

For any fixed good t,u∈U_k, approximate A_j(t),A_j(u) by their individual Bohr sets, with characters χ_(j,t), χ_(j,u), interval lengths a_j,b_j satisfying a_j/σ_j→a(t), b_j/σ_j→a(u), and symmetric difference o(σ_j). The convolution difference in L¹ between the actual two indicators and the two approximants is o(σ_j²) by Fubini, since both other input measures are O(σ_j). Their actual integral over E_j=E_j(λ_k), normalized by σ_j², tends to the ideal interval Riesz integral by the pair-level deficit of §6. Two centered intervals of lengths at least l_k have convolution pointwise at least that of two centered length-l_k intervals. Therefore the ideal average per unit target length c=c(λ_k) is at least l_k−c/4≥0.8625 l_k (the integral of the length-l_k triangle over target length c≤0.55l_k).

If the two approximating characters are not equal up to sign, their convolution at any x is the measure of the intersection of their two Bohr constraints, with one center depending on x. Our uniform intersection bound gives a_j b_j+max(a_j,b_j)/2, independent of centers. Dividing by σ_j this is at most 0.605 l_k+o(1). Since E_j has measure (c+o(1))σ_j, this would yield normalized integral at most (0.605l_k+o(1))c along any subsequence of character disagreement, contradicting the strict ideal average lower 0.8625 l_k*c. Hence the two characters are equal up to sign for all sufficiently large j for almost every fixed good pair in the band. This excludes independently oriented anisotropic or nested-character levels even if their volume distribution matches Gaussian levels.

We next pin phases, without appealing to a general-group relative inverse theorem. Match the two signs so that there is one common character χ, with input circular arc centers θ_t,θ_u. Their approximating convolution is exactly the pullback under χ of the convolution of the two circle interval indicators. This is a trapezoid (possibly triangular) centered at θ_t+θ_u, with slopes of magnitude one in the nonflat region; all lengths are small, so there is no wrap aliasing of the interval-sum arc beyond using periodic coordinates. Let J be the centered arc of length e_j=μ_j(E_j) at θ_t+θ_u, and K=χ^(−1)(J). The ideal maximal integral of this convolution over Haar measure e_j is its integral over K, since it contains the top level values by symmetric monotonicity and Haar pushforward. The actual integral over E_j differs from that maximum by o(σ_j²): its original-set deficit is o(σ_j²), the actual-to-approximant convolution change is o(σ_j²), and replacing ideal rearranged lengths by a_j,b_j changes the maximal integral by o(σ_j²) via the same L¹ convolution bound on centered interval indicators. These statements use equality of lengths only up to o(σ_j), which our approximation supplies.

The target length e_j is uniformly within the strictly admissible interval between |a_j−b_j| and a_j+b_j with margins proportional to σ_j, by the choice of band and target. Thus the boundary of J lies strictly in the sloped trapezoid region, with a neighborhood of width c_0 σ_j on both sides of that boundary having slope magnitude one (c_0>0 depending on the fixed band). Let τ be its boundary convolution value. Since μ(K)=μ(E_j),

    maximum − ∫_(E_j) convolution
      = ∫_(K\E_j)(convolution−τ) + ∫_(E_j\K)(τ−convolution).

Both terms are nonnegative. For any fixed small d>0, away from a dσ_j-neighborhood of the two boundary phases of J, their integrands are at least dσ_j on the corresponding mismatch side, by the slopes and monotonicity (take d<c_0). Haar pushforward makes total boundary-strip measure at most 4dσ_j. Therefore

    μ_j(K Δ E_j) ≤ 4dσ_j + o(σ_j²)/(dσ_j).

Let j→∞ then d→0 to conclude μ_j(K Δ E_j)=o(σ_j). Thus the shared target set necessarily approximates the Bohr set in the same character at the **sum phase**, even in an arbitrary compact connected group.

## 8. Stitch bands and conclude the full density approximation

For each band k, use Fubini on the full-measure good pair set to choose a fixed reference u_0∈U_k for which almost every t∈U_k is good, also among levels individually having near-Bohr approximations. Choose one such good t_0. Fix one sequence of approximate Bohr sets for A_j(u_0), another for A_j(t_0), and use the reference character χ_(j,k) of the former. After matching signs these characters coincide eventually and the target E_j(λ_k) is approximated by a same-character Bohr set centered at θ_(j,k)+β_(j,k), where θ is t_0 phase and β is u_0 phase. For every other fixed good t in the band, its individually approximating Bohr character must equal ±χ_(j,k) eventually by §7. Match signs to χ_(j,k). Its approximation to the same target E_j has center θ_t+β_(j,k); since both approximate the same small set, their center difference in the common character is o(σ_j). Therefore θ_t−θ_(j,k)=o(σ_j). Its interval length is σ_j a(t)+o(σ_j).

Hence for almost every t in U_k,

    μ_j(A_j(t) Δ {x:χ_(j,k)(x) lies in arc centered at θ_(j,k)
                          of length σ_j a(t)}) = o(σ_j).

The countable bands overlap. For adjacent bands choose one fixed typical level in their positive-measure intersection; both common band character/phase approximations apply to that same small set, so the character uniqueness bound of §7 makes their characters equal up to sign eventually and their phases equal after that sign to o(σ_j). Every band has a finite chain of overlaps to band 0. Choose χ_j and θ_j from band 0 and for each fixed band match its sign consistently to the base character for sufficiently large j. Transitive equality and phase errors along the finite chain yield

    μ_j(A_j(t) Δ {χ_j∈centered arc θ_j of length σ_j a(t)})/σ_j→0

for almost every t∈(0,φ(0)). This argument works even when each j has a different group, and requires no a priori compatibility between the individually recovered level characters.

Now define q_j(x)=σ_j^(−1) φ(z/σ_j), where z is the representative in [−1/2,1/2) of χ_j(x)−θ_j. For every fixed t∈(0,φ(0)), its superlevel {σ_j q_j>t} is exactly the preceding pullback arc for sufficiently large j. The exact layer identity gives

    ||f_j−q_j||₁ = σ_j^(−1)∫_0^∞
           μ_j({σ_j f_j>t} Δ {σ_j q_j>t}) dt.

On compact level intervals within (0,φ(0)), a.e. convergence and the uniform integrand bound 2/t (both densities have mass≤1) imply convergence to zero. At the two tails, the normalized f_j layer integrals equal ∫min(F̃_j,a) and ∫(F̃_j−b)_+ respectively, by equimeasurability and scaling. Their limits are those for φ by L¹ convergence of the rearranged profile. Let a↓0 and b↑φ(0) to make them arbitrarily small. The same bounds hold for q_j by Haar pushforward and its Gaussian truncation. Thus ||f_j−q_j||₁→0 along the selected subsequence.

If φ has fixed standard deviation s_φ, put s_j=σ_j s_φ→0. Periodizing its line density adds a nonnegative tail of L¹-mass tending to zero on its fundamental circle domain. Haar pushforward preserves that L¹ difference, so q_j is L¹-close to P_(s_j)(χ_j−θ_j). This delivers the desired conclusion along the further subsequence.

Finally the argument started from an arbitrary subsequence, and extracted further subsequences for summable call/level deficits. If the required Gaussian-character approximation failed for the full original sequence, take a subsequence with its infimum over characters and phases at the predetermined scales s_j bounded away from zero; the construction gives a further subsequence with infimum→0, contradiction. Approximate minimizers suffice to choose the sequence of characters/phases, so no compactness of the full character family is assumed. The same sequential contradiction proves a uniform modulus independent of groups: otherwise some fixed tolerance would fail along a sequence of potentially changing groups with ε→0, contradicting the just-proved statement and the scalar threshold lower.

## 9. Meaning and scope

This proves the full previously proposed changing-compact-Abelian-group conjecture, *using* the 2026 Jing–Meng theorem explicitly stated in §1 as an external input. It does not claim the stronger arbitrary-group relative Riesz inverse theorem itself for every triple; instead a restricted energy inverse is sufficient for these densities. The key step is exact compact doubling from the triangle distribution of an autocorrelation pseudometric, circumventing the unavailable relative popular-sumset inverse and any unproved compact-group limit argument. Once each layer has rank-one shape independently, cross-layer coherence is forced by the gap between nonparallel character intersections and the ideal triangle, plus the same-character trapezoid boundary-slope stability. This resolves the dangerous independently oriented or nested-level arrangement possibility within the stated hypotheses, rather than assuming all layers choose the same frequency.

Dependencies:
- c4_circle_global_concentration_threshold_final/proof.md: scalar threshold, forward majorization and general analytic functional.
- c4_circle_gaussian_character_rigidity_final/proof.md: self-contained median-normalized line profile rigidity, power-L1 control, layer extraction, circle relative inverse transfer.
- c4_conjecture_gaussian_character_rigidity/conjecture.md: historical strong conjecture now proved under the explicitly imported small-doubling theorem.
- primary sources precisely specified in §1, especially Jing–Meng arXiv:2609.27322v1.

No result is asserted for disconnected compact groups, non-Abelian groups, arbitrary concentration away from the extremal energy threshold, or a physical-palette model outside the circle. No numerical modulus or rate is claimed.
