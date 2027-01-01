# Quantitative global separation from the arithmetic equality set

This gives a rigorous, deliberately conservative power-law lower estimate throughout the strict-gain region, complementing the sharp local cusp/envelope results. It shows the complete arithmetic equality set is not merely qualitative: the true unrestricted gap cannot be flat beyond all algebraic orders as a function of distance to that set.

Let

    Z={0,1} ∪ {1/n:n≥2}
       ∪ {m/(nm+1):n≥1,m≥2}

be the already proved closed equality set of fractional parts, including both endpoints. For every fixed integer q≥1 there exists c_q>0 such that for all a∈(0,1),

    D(q+a)−E(q+a) ≥ c_q dist(a,Z)^122.                (GlobalPower)

At an equality point both sides zero. The exponent 122 is not asserted sharp; at proper isolated phases we already know the sharp local exponent one, and at reciprocal-left accumulation the sharp limsup exponent three. This theorem supplies a uniform explicit polynomial separation at arbitrary real fractional parts with only a coarse universal exponent. Its proof sharpens the irrational local-gadget mechanism by using only three or four Euclidean stages, cell-label EVENT transfers instead of single assignments, and quantitative component counts.

## 1. Arithmetic distance controls all first three remainders

Fix a∉Z and put d=dist(a,Z)>0. The set Z is closed: proper depth-two fractions with unbounded first quotient tend to zero, with fixed first quotient and unbounded second quotient tend to a reciprocal, and bounded quotients give finitely many points. Include endpoints.

Write n=floor(1/a), b=1−n a, m=floor(a/b), c=a−m b>0, ℓ=floor(b/c) (strict depth≥3, rational or irrational). Then a,b,c,b−c are all at least d:

    a≥d (zero endpoint),
    b=n(1/n−a)≥d (reciprocal endpoint, including n=1),
    c=(nm+1)[a−m/(nm+1)]≥d,
    b−c=[n(m+1)+1][(m+1)/(n(m+1)+1)−a]≥d.

For m=1 the lower endpoint m/(nm+1) is a reciprocal, still in Z. Each bracketed distance is to a known equality point. In particular ℓ≤1/d.

The Euclidean tree's first three attachment masses are a,b,c. After cutting the remaining core after THREE stages, its two possible rooted attachment shapes have original-column counts

    L_col=1+n m,
    L_row=n+ℓ(1+n m).

The normalized number of row-root components is c: after the second Euclidean stage, original rows remaining per original T are a−m b=c; stage three only attaches core columns to them. Thus L_row c≤1 (all these column sets disjoint), so L_row≤1/c≤1/d. Also nm≤1/b because m b≤a and n a≤1, hence L_col≤1+1/b≤2/d. Every original row in any component has all its n stage-one leaf columns attached internally, so the number of original rows per component is at most L, and total vertices≤2L.

Every row-root component after stage three contains the internal b-vs-c gadget: two leaf columns of identical energy a² with potential difference 2(b−c)≥2d. It also contains a core column with raw energy≤m b²+c², so leaf/core energy gap at least (m²−m)b²+2mbc≥2d². We use row-root components only as active bias/repair sites, of normalized density f=c≥d. Their geometry and positive edge weights are uniform in close rational approximants with the same quotient prefix.

The sole troublesome size case is n=m=1, where L_col=2. We handle it separately in section 3. The other cases need no further Euclidean remainder bound.

## 2. Balanced labels with positive strict covariance using only three-stage components

The exact quota mechanism is the same as in the irrational converse proof, but the label proportion p may be 1/4 or 1/3. For each component size L, choose K=floor(pL) or ceil(pL) with exact fixed shape-population quota so that E K=pL. Repeating the whole block 12 times suffices for denominators 3 and 4. Uniform conditional label assignments have K plus, K minus, L−2K zero. Global exact proportions are π=(p,p,1−2p), each component balanced, every column marginal π. Cross-component centered-score covariances are nonpositive as before (same-shape hypergeometric quota covariance≤0, different shapes independent).

For any π-centered score d_i, V=Σπ_i d_i², set A_d=d_++d_−−2d_0. Same-component distinct-column covariance is exactly (Var(K) A_d²−L V)/(L(L−1)).

- If nm≥3, take p=1/4. Then L_col≥4 and L_row≥5. A_d²≤16V, VarK≤1/4, hence strict negative at L≥5 with magnitude≥V/(4L), and L=4 Kfixed gives strict negative V/3. All components strict.
- If nm=2, take p=1/3. Then L_col=3, L_row≥4. Here A_d=−3d_0 and V≥d_0²/2, so A_d²≤18V; VarK≤2/9. Thus covariance≤(4−L)V/[L(L−1)], strict at L≥5; at L=3 Kfixed strictly negative. L=4 may be zero. The ONLY such L_row=4 is n=1,m=2,ℓ=1. In that case surviving column-root L=3 components have normalized density b−c≥d; each contains m stage-two b edges to original rows with a leaves, so the strict-component row overlap density is at least m a b(b−c)≥d³. Hence strict global covariance still holds.
- Otherwise every component is strict and the stage-two overlap argument gives aggregate per-T overlap at least m a b²≥d³.

In all these cases strict same-component covariance magnitude≥V/(4L_max), and strict-overlap density≥d³. Therefore the unbiased label law gives a uniform strictly positive raw-score slack

    Q_base(d_score) ≤ [E(a)−s] V,
    s≥d³/(2L_max).

For finite rational approximants use smaller universal constant in s to cover their remainders and energies approaching the positive target values. This does not change any powers. The statement is about the actual row-weighted covariance, since negative pair covariances multiply nonnegative entries and the diagonal label variance is exactly V.

## 3. Exceptional n=m=1 and one possible fourth-stage cutoff

Here L_col=2, so use one more Euclidean stage. Let r4=b−ℓ c. If r4=0 the ratio itself is rational depth three, and otherwise the canonical third truncation is

    a3=[0;1,1,ℓ]=(ℓ+1)/(2ℓ+1),
    |a−a3|=r4/(2ℓ+1).

If ℓ=1, a3=2/3 lies in Z, so r4≥d (and r4 cannot vanish at a strict point). If ℓ≥2, a3 is strict depth-three rational with denominator T3=2ℓ+1≤3/d. By the proved rational polynomial gap bound,

    (D−E)(q+a3)≥1/(800 T3⁸)≥c0 d⁸

with universal c0>0. On compact 1<μ≤q+1, the proved D Hölder modulus and E Lipschitz give

    |(D−E)(μ)−(D−E)(ν)|≤C_q sqrt(|μ−ν|)

for distances≤1 (increase constant as needed). Consequently if r4≤τ_q d¹⁶, with τ_q=(c0/(2C_q))² capped by 1, the gap at a is ≥(c0/2)d⁸, which is stronger than GlobalPower. This handles exact rational depth three in this exceptional case as well.

Otherwise r4>τ_q d¹⁶ (including ℓ=1 case with τ_q≤1). Cut after FOUR stages. The row-root shape has L_row=1+2ℓ≥3; the growing column-root shape has L_col=2+k L_row≥5, where k=floor(c/r4)≥1. The normalized column-root population is r4, since stage three leaves this many recursive cols per original T, and stage four only attaches row roots to them. Thus L_col≤1/r4 and L_row≤1/c as before, so

    L_max≤C_q d^(-16),
    min retained edge weight ρ≥c_q d^16.

Both shapes now have L≥3 and none L=4 (L_row odd, L_col≥5). Use p=1/3 label quotas, all components strict as above. Stage-two overlap yields s≥d³/(2L_max)≥c_q d¹⁹. Every column-root component inherits a full row-root gadget after stage four, so choose these column-root components as active sites, density f=r4≥c_q d¹⁶. Gadgets have the same positive potential gap≥2d and unequal energy gap≥2d² as before. This is the only situation requiring a small fourth remainder fallback.

For rational a if recursion terminates at precisely the cutoff stage, there is simply one remaining rooted component of the appropriate shape, with no further core edges (after repeats). All the displayed component count and label arguments hold for that nonempty shape; no second shape is required.

## 4. Quantitative local perturbation with EVENT-swaps (no exponentially small probabilities)

We give explicit polynomial dependence of the uniform local-gadget proof. Let L≥3 be an upper bound on component column counts, ρ a lower bound on internal edge weights, f a lower bound on active component density, and s a positive strict covariance slack for all π-centered unit-variance scores. All original rows in a component have their stage-one leaf columns, so internal edge count per component≤2L. Globally the number of internal edges per T≤2.

Instead of transferring probability between ONE specific pair of complete label assignments (whose probability can be exponentially small in L), transfer a total probability uniformly over the entire conditional event specifying labels at TWO chosen columns, using the swap bijection to the opposite event. This preserves all other labels on each paired assignment, exact K and all quotas. It has exactly the same expected energy/potential effects as a single assignment swap. Its total variation cost is the probability amount transferred.

For p=1/4 and allowed L≥4, K/L≥1/7 and zero fraction≥1/5. For p=1/3, L≥3, K/L≥1/5; the zero fraction≥1/7 except L=4,K=2 which has zero count zero. These are elementary floor/ceiling bounds (for L≥7, L−2 ceil(L/3)≥(L−4)/3≥L/7; check smaller L directly). Therefore whenever the relevant labels exist, the two-specified-label event probability under uniform conditional assignments is at least 1/50: for +/− it is K²/[L(L−1)], for +/0 it is K(L−2K)/[L(L−1)]. In the L4,p1/3 case omit the +/0 repair direction when K=2; K=1 has probability2/3 and supports that direction. This only reduces its fairness Jacobian by a factor at most 3/2. Bias and +/− repair always available.

A total transfer ε changes each participating assignment probability relative to its original uniform value by at most 50|ε|. Thus the sum of three transfer magnitudes below 1/200 gives positive conditional laws uniformly, independent of component size.

Choose a small rational bias β of order s (e.g. between s/C and 2s/C for a sufficiently large universal C) for the equal-energy leaf orientation swap on active components. This preserves base fairness and produces first-order total energy derivative

    g1 ≥ 4 β (b−c) f ≥ c β d f.

Assign deviations ±x,0 per component and solve internal tree flows exactly as in the irrational proof. Each derivative≤L, internal edges≥ρ so x≤ρ/(2L) preserves positivity. External edges never touched. For each assignment, total normalized absolute energy change and each type-energy sum change are ≤C L x when x≤1/L, since

    (1/T)Σ_edges |2 s_e x d_e+x²d_e²|
        ≤2a L x+2 L²x².

The same bound, with a constant factor, holds for differences of two conditional event assignments integrated by the swap transfer, even summed over all active components. Thus the 2-vector fairness residual before repair is O(L x); the exact 2×2 Jacobian varies from its base value by O(L x) (all universal constants).

The two different-energy repair directions (+/− swap and +/0 swap) have base Jacobian columns of form (D1,−D1) and (D2,0), where D1≥2d² f and D2≥(2/3)D1, by the uniform energy gap at active components and the sole omitted zero-count case. Hence the inverse base matrix norm is O(1/(d² f)). For x≤c d² f/L, the perturbed matrix remains invertible and exact fairness repair parameters obey

    |θ_1|+|θ_2| ≤ C L x/(d² f).

The final label probabilities are positive as soon as this is sufficiently small. True raw score covariance after perturbation differs from unbiased by O(β+|θ|+L x): the pairwise TV bound summed against each row's entry products uses row mass one; the aggregate actual transport L1 change per T is at most2L x. Thus strict PSD slack survives if that error is at most s/2. Appended pure q rows preserve the centered-score inequality exactly for all q.

The total energy repair cost is at most C |θ| L x≤C L²x²/(d² f). The uncorrected quadratic coefficient is nonnegative, as it comes from averaging actual squared entries. Therefore choosing a rational x of order

    min { ρ/L, β d³ f²/L² }

with sufficiently small universal factor satisfies ALL constraints above: positivity, x≤a/2, x≤1/L, invertible fairness repair, probability positivity and PSD (since β~s and β d³ f²/L²≤s d² f/L). It also ensures the repair consumes at most half the positive linear gain. The resulting true dominated-fair gap is at least

    G ≥ c β d f · min{ρ/L, β d³ f²/L²},              (QuantGain)
    with β≥c d³/L.

All constants here universal given the stated lower bounds on d,ρ,f and L (aside from the cutoff fallback's q-dependent constants). For arbitrary irrational a and fixed d, choose rational β,x within the indicated order intervals independent of approximant denominator; the counts/quota/bias/repair and covariance estimates apply uniformly to sufficiently close rational approximants with stable used quotient prefix. Their legitimate finite-type limit yields the same positive lower bound as in the previous irrational proof. For rational a use the actual finite table directly. This addresses exactly the prior exponential assignment-probability concern.

## 5. Assemble the polynomial exponent

In the three-stage cases of section 2, L≤2/d, ρ≥d, f≥d, so β≥c d⁴, derivative lower ≥c d⁶. The step lower bound in QuantGain is at least c min(d²,d¹¹)=c d¹¹, since d≤1. Therefore G≥c d¹⁷. The case of a tiny fourth remainder at n=m=1 has the rational-bound fallback G≥c d⁸.

In remaining n=m=1 cases after stage four,

    L≤C_q d^(-16),  ρ,f≥c_q d^16,
    β≥c_q d^19,   β d f ≥c_q d^36.

The two step terms are at least c_q d³² and c_q d^(19+3+32+32)=c_q d⁸⁶ respectively. Thus QuantGain yields G≥c_q d^(36+86)=c_q d^122. Decreasing the positive constant handles all three cases uniformly, since 0<d≤1.

This establishes GlobalPower. It gives a rigorous polynomial separation from the complete arithmetic equality set and uses much shorter prefix gadgets than the existential five-stage proof. Its coarse worst exponent comes solely from one exceptional small-component prefix and a Hölder fallback near a depth-three rational, not from the actual sharp local cusp geometry. No claim that 122 is optimal; the sharp proper and accumulation phase local estimates show it is not intended as a local asymptotic law.