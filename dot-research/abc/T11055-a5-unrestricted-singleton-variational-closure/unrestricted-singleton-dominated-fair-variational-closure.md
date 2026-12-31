# Unrestricted proportional A5 value: reduction to finite singleton dominated-fair transport

This proves the value form of the replacement variational conjecture in dominated-fair-replacement-conjecture.md, with a stronger simplification: no real cluster weights, no regular-simplex cluster variations, and no irregular positive kernel alignment are needed for the optimum. It does NOT give a closed elementary formula for the resulting transport invariant at all ratios. The old conjecture C=μ/E(μ) remains false.

## 0. Natural invariant and precise statement

Fix any real μ>1. Define D(μ) as the supremum of e>0 attainable by the following genuine **unweighted finite-type dominated-fair** transport limits:
- finitely many types a with limiting proportions π_a>0, sum π=1, limiting margins m_a>0, sum π_a m_a=μ;
- a sequence of actual nonnegative M×T row-one table banks/mixtures, T→∞, M/T→μ, each bank with the SAME fixed column margins m_{a,T} within type a; type counts T_a/T→π_a and m_{a,T}→m_a;
- type-symmetrize each bank, and write H for its centered covariance, χ_a=1_a/√T_a, v=(√π_a)_a. The per-column squared energies tend to the SAME e in every type, and the compressed k×k matrix (χ_aᵀHχ_b) tends to K with 0≼K≼e(I−vvᵀ).

This is exactly the singleton dominated-fair invariant of dominated-fair-physical-type-variational.md in a convenient real-limit formulation allowing any μ, not requiring μT integral at every T. Section 5 justifies both that formulation for the physical construction and equivalence with the fixed rational-type supremum when μ is rational. D(μ)≥E(μ)>0 by uniform transport.

**Theorem.** For every fixed integer h≥1 and every integer sequence r/K→1/μ,

    lim c_min(K,h,r) h²/(4Kr) = μ/D(μ).

In particular this value is independent of sequence and h. The original unrestricted geometry admits a finite singleton type-center family arbitrarily close to its optimum. It is a complete variational characterization of the leading proportional value, not an evaluated formula for D at every μ.

## 1. Strengthen actual spectral transport to a uniform upper after discarding o(K) columns

Use the genuine unrestricted repaired transport bank and quantities in unrestricted-spectral-transport-arithmetic-bound.md. On any actual bounded-cost sequence pass to a subsequence C_K→C, height ratio θ→θ0>0, normalized threshold e_K=b/(cS²)→e=μ/(C θ0²)≥μ/C. There are c=Θ(K²) old parts, M=K+h rows, all column margins fixed m_i=M s_i/S, sum M. Let U denote the original normalized nonnegative row tables, and V their actual row-one repair, with unchanged column margins. Write H0=G_old/(cS²) for their original centered Gram, and H for the repaired centered covariance.

The earlier spectral theorem has already proved

    Σ_{j≤r}(e_K−λ_j(H))_+=o(K),   Σ_j(λ_j(H)−e_K)_+=o(K).
    P_K H0 P_K ≼ e_K P_K−P_K E P_K/(cS²),

where P_K=I−11ᵀ/K and actual within-pair slack E is entrywise nonnegative with total sum O(1); omitted terms PSD. Also ||Σ W_i||²=O(1) and cS² bounded positive.

We now need an ENTRYWISE norm estimate stronger than the previous nuclear one. On an overfull normalized row of sum R=1+Δ>1, proportional shrink to row sum 1 decreases every Gram entry of its rank-one outer product, hence its total absolute-entry Gram change is EXACTLY R²−1=2Δ+Δ². All subsequent row additions increase every rank-one outer product entry; filling a remaining row deficit t∈[0,1] to full sum1 changes its entry sum by 1−(1−t)²≤2t. The total fill mass equals total overfull shrink mass ΣΔ (within each table, since original total row and column mass M). The full-bank normalized row-deviation square sum is O(K²), and number of rows cM=Θ(K³). Thus Cauchy gives ΣΔ=O(K^(5/2)). The true averaged Gram difference, with unchanged center term, obeys

    Σ_{ij}|(H−H0)_ij| ≤ (4ΣΔ+ΣΔ²)/c = O(√K)=o(K).     (EntryRepair)

Delete all original labels whose row of this absolute difference has sum >K^−1/4, and all labels whose row of E has sum >K^−1/4. Their number is O(K^(3/4))+O(K^(1/4))=o(K). Let S_good be the retained labels. On this principal subset, |xᵀ(H−H0)x|≤K^−1/4||x||² by the symmetric absolute row-sum norm estimate.

For x supported on S_good, and u=1/√K, P_Kx=x−(uᵀx)u. The E row bound gives |xᵀEx|≤K^−1/4||x||²; ||Eu||≤ΣE/√K=O(K^−1/2), and |uᵀEu|=O(1/K). Consequently

    |xᵀP_K E P_K x| = o(1)||x||²

uniformly on that restricted subspace. The discarded mean block of H0 also changes its operator by o(1): uᵀH0u=||ΣW_i||²/(KcS²)=O(1/K), ||P_KH0P_K||=O(1) by the old PSD/slack bound and cS² positive, and PSD block Cauchy gives ||P_KH0u||=O(K^−1/2). Hence ||H0−P_KH0P_K||=O(K^−1/2). Combining all inequalities,

    H[S_good,S_good] ≼ (e+o(1)) I.                    (UniformCap)

This does not assert row repair is globally operator-small without discarding labels. The true discarded fraction vanishes, and min-max preserves r−o(K) near-e covariance eigenvalues after this principal deletion.

## 2. Positive Perron projection produces actual singleton columns

Use the positive spectral pooling theorem of unrestricted-positive-transport-spectral-pooling.md on the retained actual subtable bank (discarded columns set to zero; row sums now ≤1, fixed retained margins). Its proof works verbatim: raw G is nonnegative PSD with row sums≤m, centered covariance is G−mmᵀ/M, both spectral conclusions survive deleting o(K) columns by interlacing, margin sum≤M suffices for every Frob/count estimate. In the finite-component pullback (Section 1.4 there), replace the previous strict pooled TOTAL-energy test by

    λ_max(G_I) > e−η.

This stronger selection is justified because each actual limiting finite saturated component has top eigenvalue e, and its nested finite layer matrices converge entrywise on that finite component. λ_max is continuous in these finite symmetric weights. The strict threshold λ_max(A_j|C)>e−η is a local open test exactly as before. In the real pullback, the true A_j principal entries are at most those of nonnegative G_I, so its top eigenvalue cannot decrease when reinstating weak entries (maximize the Rayleigh quotient over nonnegative vectors by |x|). Thus for every η>0 there are ≥(β−η)K actual pairwise disjoint groups I, of size bounded by some B_η, within retained labels with margin≤L_η (the chosen fixed large cutoff), and each has λ_max(G_I)≥e−η. The same growing-bound contradiction in the pooling proof gives these for every sufficiently large K. Here β=1/μ.

Choose η↓0 slowly with K, and choose T=min(r, available group count), so T/r→1. The slowdown can ensure B_η L_η=o(√K): for each fixed η the bounds are finite and we wait to use it until K is sufficiently large; this is simply diagonal extraction on a real sequence, not an assumed algorithm. Let q_I be a nonnegative real unit top eigenvector of the actual raw G_I. Such a vector exists by entrywise nonnegativity, and its entries are ≤1. Put these on disjoint groups as columns Q∈R^{K×T}, zero elsewhere. Then Q≥0, QᵀQ=I, and it is supported on S_good.

For EVERY repaired actual table V, project and fill as follows:

    X=VQ,           V'=X + (1_M−X1_T) 1_Tᵀ/T.         (ProjectFill)

Because Q columns have disjoint supports and coefficients ≤1, X≥0 and its row sums≤1. Hence V' is a genuine nonnegative row-one table. Its column margins

    m' = Qᵀm + [M−1_Tᵀ Qᵀm] 1_T/T

are exact and SAME for every table. With P_T=I−11ᵀ/T, its centered covariance is exactly

    H'=P_T Qᵀ H Q P_T,                                (PFcov)

since V' P_T=VQ P_T and a row-one centered covariance annihilates 1_T. By UniformCap and QᵀQ=I, H'≼(e+o(1))I.

Moreover the expected RAW squared energy of each V' column is at least its projected energy q_IᵀG_I q_I≥e−η; uniform filling only adds nonnegative entries. All m'_i≤B_η L_η+M/T=o(√M), so the rank-one center subtracts m_i'^2/M=o(1) on every diagonal uniformly. Thus

    max_i | E Σ_j (V'_{ji})² − e | →0,
    H'≼(e+o(1))I,     sum m'_i=M,     M/T→μ.          (NearFair)

This is a genuine unrestricted compression to singleton score columns, although their margins need not be uniformly bounded or finitely typed. It is stronger than merely finding groups with high summed Gram energy. We now remove the remaining type/large-margin issue without any uniform-integrability assumption.

## 3. Finite positive-density types at the same μ, arbitrarily small loss

We prove from (NearFair) alone that e≤D(μ). This is the key finite-type approximation. The possibility of arbitrarily large margins and mass escaping to a vanishing fraction of labels is explicitly permitted.

### 3.1. Relative bins with tiny discarded count / retained type mass ratio

Each actual raw diagonal ≤ its column margin (entries≤1), so m'_i≥e−o(1) uniformly. The empirical margin laws are tight on [e/2,∞) by finite mean M/T→μ. Pass to a weak limit ν with total probability 1; its first moment may drop due to mass escape, which will not be assumed absent.

Fix an arbitrarily small δ∈(0,1/4), and geometric bin lower boundaries ℓ_a=ℓ_0(1+δ)^a (a≥0), with ℓ_0∈(e/4,e/2). Choose the initial phase avoiding atoms at all boundaries: a probability measure has countably many atoms and hence countably many bad phases. All actual margins eventually lie in the union. For each fixed bin define

    p_a = ν([ℓ_a,ℓ_{a+1})),
    t_a = (1/μ)∫_{bin a} m dν.

These are the limits of actual bin column proportion and bin total margin divided by M respectively (finite bounded bin, boundaries null). Thus Σp_a=1 and Σt_a≤1; t_a>0 iff p_a>0.

Fix a second arbitrarily small ρ∈(0,1/4), and choose U large enough that

    μ Σ_{a: ℓ_a≥U} (1/ℓ_a) ≤ ρ/8.

This is possible by the geometric-series tail ≤μ(1+δ)/(δ U), up to the arbitrary starting grid. Choose a fixed τ>0 smaller than every positive t_a of the finitely many bins with ℓ_a<U and with at least one bin retained. Keep precisely the finite set of bins with t_a≥τ (at most 1/τ). All discarded bins have t_a<τ; those below U have t_a=p_a=0. The limiting discarded COLUMN fraction p satisfies

    p = Σ_discarded p_a
      ≤ μ Σ_discarded t_a/ℓ_a
      ≤ μ τ Σ_{ℓ_a≥U}1/ℓ_a
      ≤ ρ τ/8.                                       (Tail)

The retained type row-mass fractions t_a are all ≥τ. Notice that this controls p relative to the smallest retained type MASS, not just absolute p. It works even with missing first moment in ν; arbitrarily huge discarded margin mass will be spread uniformly, while discarded count stays tiny. Finite kept bins have positive limiting column proportions.

### 3.2. Discard and homogenize retained margins without changing the centered spectral cap except a chosen common shrink

Keep only the columns in these finitely many fixed bins. Write T0 for count, T0/T→s=1−p>0. In every table, distribute each row's discarded mass uniformly among the kept T0 columns. This exactly repeats the fill part of ProjectFill. The new fixed margins are `m_i''=m'_i+d_K`, with the same added constant d_K=(M−Σ_kept m'_i)/T0≥0, bounded by M/T0. Its centered covariance equals the compression of the previous centered covariance projected to 1_T0^⊥, so upper cap remains e+o(1). Raw diagonal energies remain at least e−o(1) by nonnegative fill; the kept margins are uniformly bounded (finitely many bounded bins plus d_K), so raw diag upper is e+o(1). The type mean margins and d_K converge (subsequence if needed, though bounded-bin convergence already gives it).

Now make margins EXACTLY equal within every type an elementary way. For each retained bin a, let `bar m_{a,K}` be the average of m_i'' there, and let W be a current row-one table with column margins m_i''. Replace

    W_eq = (1−ρ0)(W−1_M (m'')ᵀ/M)
                 + 1_M (bar m_type)ᵀ/M,               (EqualMargin)

with ρ0=2δ<1. Entries are nonnegative: margins within bin have ratio at most 1+δ even after adding d_K≥0, so bar m_a ≥ (1−ρ0) m_i''. Each row sums1 since mean margins still sum M; column margins become exactly bar m_{a,K}, same in each bank table. The centered covariance is multiplied by (1−ρ0)^2 EXACTLY. Raw diagonals therefore converge uniformly to

    e0=(1−ρ0)^2 e,

the bounded centering terms being o(1). The type-compressed covariance has upper e0+o(1) and kernel the type vector of square-root proportions. Within-type symmetrization of this genuine bank leaves the compressed moments unchanged. At this point the count ratio may be μ0=μ/s>μ because a fraction p of columns was dropped. We restore μ next. The mean total row mass of each kept type is at least original t_a≥τ, since uniform filling only increases it, and EqualMargin preserves type margin totals.

### 3.3. Expand columns to restore the exact limiting ratio with controlled energy loss

Choose desired total T1≥T0 with T1/T→1 and M/T1→μ, e.g. max(T0, nearest integer to M/μ); if p=0 we can use T1=T0. Expand each of these finitely many types to integer counts T_a^+≥T_a with sum T1 and T_a^+/T_a→1/s, by rounding proportional allocation of extra columns. For p=0 the factor 1 is already enough. Set s_a=T_a/T_a^+→s. For each table inject its old type-a columns into the expanded T_a^+ positions, scale each active column by s_a. Their new column margin equals s_a bar m_{a,K}. Redistribute the removed mass of each row WITHIN that type among the added columns, all with the same target margin s_a bar m_{a,K}. This is possible by greedy nonnegative filling: removed total (1−s_a)T_a bar m_a equals (T_a^+−T_a)s_a bar m_a exactly. If no added columns, nothing is removed. Every row retains exactly its previous total mass of each type. Now symmetrize within the enlarged type.

The resulting type-a average raw diagonal D_a is at least s_a³ times previous diagonal (fraction s_a of active columns, square scaling s_a², the added columns contribute nonnegative energy). Thus

    liminf D_a ≥ s³ e0.

The type-compressed centered covariance K^+ is the previous type compression scaled on each side by diag(√s_a), because row type totals stayed the same while the normalized type indicators have denominators √T_a^+ instead of √T_a, and the corresponding center means scale the same way. Its limiting upper on the new type quotient is at most s e0 (all s_a→s and type proportions converge). Its null direction always equals the new square-root type proportions. Every type's average row mass t_{a,K}^+ is unchanged, so liminf t_{a,K}^+≥τ.

### 3.4. Exact extra damping of type modes with less damping of within-type energy

There is a simple correction that is essential when a type covariance upper is slightly higher than the lowest type diagonal. For any true row-one table with fixed identical margins inside type, let a_{ja}∈[0,1] be row j's total mass in type a, and t_{a,K}=Σ_j a_{ja}/M its mean. Given 0≤ρ'≤ρ<1 define, for i in type a,

    Y_{ji} = (1−ρ') V_{ji}
           + [(ρ'−ρ)a_{ja}+ρ t_{a,K}]/T_a.            (Damp)

If ρ'=ρ(1−t_*) and all t_{a,K}≥t_*>0, the additive term is nonnegative, since ρ'−ρ=−ρ t_*, a_{ja}≤1. Its full row sum is (1−ρ')+(ρ'−ρ)Σ_a a_{ja}+ρ Σ_a t_{a,K}=1, and every column's sum stays exactly m_a because Σ_j a_{ja}=M t_a=T_a m_a. The within-type contrast entries are scaled by 1−ρ', while type row totals become (1−ρ)a_{ja}+ρ t_{a,K}; thus the compressed CENTERED type covariance is multiplied by (1−ρ)^2. Raw individual diagonal energies are at least (1−ρ')² times their previous value because the uniform addition is nonnegative.

Apply this with the already fixed arbitrarily small ρ, choose t_* =τ/2 (valid for all sufficiently large K), and ρ'=ρ(1−τ/2). Let

    e_*=(1−ρ')² s³ e0.

The limit type upper becomes (1−ρ)^2 s e0. By (Tail),

    p≤ρτ/8 < ρ[p+t_*−p t_*],

for p>0 (non-strict suffices when p=0). This rearranges to (1−ρ)/(1−ρ')≤s=1−p. Hence the type upper is ≤e_*, while the liminf of actual per-type diagonals is ≥e_*.

Finally equalize the actual expected individual energies exactly to a common limiting e_* by adjusting only within-type contrasts. For each type with current raw average diagonal D_a, average each row evenly inside that type to give minimal type-average energy D_a^mean≤M/(T_a^+)²=o(1) (row-type masses≤1, fixed positive type proportions). The deterministic convex blend with this row-type mean, parameter t_a∈[0,1], preserves each row's type mass AND every fixed column margin; the squared-energy average is D_a^mean+(1−t_a)^2(D_a−D_a^mean), by row-wise orthogonal decomposition. Thus choose each parameter so all energies equal min(e_*, min_a D_a) for large K, which tends to e_* by the preceding lower bounds. The type covariance is untouched. These are genuine same-margin table banks with fixed finite positive-density types, limiting positive margins, ratio M/T1→μ, exact fair limiting energy e_*, and type domination ≤e_*. The type block converges along a further subsequence (fixed finite dimension and bounded norm).

As δ,ρ→0, the factor (1−ρ')² s³(1−2δ)² tends to 1, since p≤ρ τ/8≤ρ/8 and ρ'≤ρ. We may choose U,τ and the finite set separately for each target tolerance. Consequently e≤D(μ). No uniform bound on the number of needed types as tolerance shrinks is claimed.

Combining with e≥μ/C from Section1 proves the unrestricted lower C≥μ/D(μ) along every actual liminf subsequence.

## 4. Cluster weights are redundant even in the old weighted invariant

Independently of the unrestricted reduction above, suppose a legitimate weighted dominated-fair pattern has finite types with real weights ω_a≥1 (integer cluster sizes included), diagonal energies ω_a e, and normalized type covariance K_w≤e(I−vvᵀ) with kernel corresponding to w_i=√ω_i. Scale each actual column by 1/√ω_i≤1 and fill each row deficit uniformly across all T columns:

    V'=V D_ω^−1/2 +(1_M−V D_ω^−1/2 1_T)1_Tᵀ/T.

Exactly as in ProjectFill this is genuine same-fixed-margin row-one, with new positive limiting margins

    m'_a = m_a/√ω_a + μ−Σ_b π_b m_b/√ω_b.

Their mean is μ. New centered covariance is P_T D_ω^−1/2 H D_ω^−1/2 P_T. The weighted full type compression is ≤eI (including its known zero direction w); compression by P_T therefore satisfies the ordinary singleton type cap ≤e(I−vvᵀ) in type coordinates. New raw diagonal limit is exactly e: scaling gives e before fill, the added row entry lies in [0,1/T] so the cross energy increase is O(m_a/T)+O(M/T²)=o(1) for the fixed bounded margins. Type symmetry remains. Thus D(μ) is at least every attainable weighted energy, including continuous effective weights. Conversely all singleton patterns are weighted with ω=1. The suprema are equal; weighted or irregular physical clusters are not needed to optimize the leading value.

## 5. All-sequence physical upper and rational-type formulation

The forward physical theorem of dominated-fair-physical-type-variational.md applies to any fixed finite positive type limits in Section0. Its hypotheses/estimates need only:
- actual T_a/T→π_a>0 and margins m_{a,T}→m_a>0, bounded, with exact ΣT_a m_{a,T}=M and M/T→μ;
- within-type population diagonal eigs e0+o(1) after symmetrization (same-type averaged raw off-diagonals O(1/T) by nonnegativity and bounded fixed margins); type block bounded above e0+o(1), with a fixed lower eig after the reference mixture;
- uniform positive margin floor of order 1/T, type size Θ(T), c=Θ(T²), and s_i=S m_{a,T}/M of size O(T^−2).

All these hold with convergent real margins/proportions. Its physical formulas are exact in actual M,T, actual margins, h, and r=T−k, so rationality itself is not used in the score nonnegativity, Gram Schur completion, analytic mixed-entry correction, or dimension count. In particular the same reference q0 can be chosen smaller than the limiting minimum margin divided by μ. The extra type free Gram stays rank k−1 and constant within actual types; positive θ<1 provides a strict exact physical slack. The full proof in that package then constructs every fixed C>μ/e0.

To ensure the abstract bank on ANY prescribed large M,T with M/T→μ, use block repetition and small exact row/column repair. Select from an attainable sequence a base block size T_b→∞ with T_b=o(T), slowly enough (and M_b/T_b→μ). Repeat L=floor(T/T_b) independent actual block tables on disjoint columns AND rows, using like type labels across blocks. The repeated block banks have identical per-type diagonal energies and type-compressed centered covariance to the base (raw compression average over blocks, center term same after both M,T_a scale by L). Append T−L T_b=o(T) zero columns, assign any types so total counts still converge to π (e.g. distribute proportionally). Add zero rows or delete arbitrary rows to get M rows; count difference |M−L M_b|=o(T). Choose target positive margins inside each type to be the base m_{a,b} scaled by a common factor M/(Σ T_a m_{a,b})→1. The original retained columns and rows now have row sums≤1. Trim excess above target margins, then fill matching row and column deficits nonnegatively. Removed mass from deleted rows, mass to appended columns and target total margin changes are all o(T), uniformly in each block-table choice; total added/trimmed mass o(T). Raw squared energies change by at most twice changed mass as entries≤1. The same holds for each raw type aggregate moment summed over rows, since every row's type masses lie in [0,1] and aggregate ℓ1 changes ≤entry ℓ1 changes. Normalization by T or √(T_aT_b)=Θ(T) makes these changes o(1); the centered terms are continuous in proportions and margins. Thus the actual repaired, type-symmetrized bank at the desired dimensions has exactly the same limiting finite-type moments. All steps preserve true table realizability.

For the original sequence r/K→1/μ choose T=r+k and M=K+h. The preceding padding builds the requisite bank, and the genuine physical bridge gives saving r and normalized C as close to μ/e0 as desired. Taking the supremum e0→D(μ) and then C down proves limsup C_min≤μ/D(μ). The unrestricted lower in Section3 proves the stated equality.

For rational μ, the invariant can equivalently restrict to fixed rational positive type proportions and margins, as in the historical candidate. Indeed take any finite real type limit as above, choose rational positive proportions and margins arbitrarily close with exact weighted mean μ (adjust one rational margin, all remain positive). On admissible T,M=μT, begin with the preceding padding bank. Delete/add the requisite columns within each type (the count changes are O(εT)), assign exact new type margins, trim and fill deficits. Bounded fixed types give O(εT)+o(T) moved mass; the raw per-type diagonal energy and compressed centered type covariance change by O(ε)+o(1), with constants depending only on these fixed types. The upper type norm and lowest type diagonal now differ by O(ε). Their type mean row-mass minimum stays bounded positive. Apply the same Damp transform of Section3.4 with ρ→0 but sufficiently larger than this O(ε) difference relative to that fixed positive mass (e.g. ρ=√ε times a fixed constant succeeds as ε↓0), then equalize within-type energies by the same row-type mean blend. This produces legitimate finite fixed rational-type limits with fair energy tending to the original real one, exact domination, and normalized μ unchanged. This proves equivalence of the suprema. For arbitrary irrational μ the real-limit definition avoids an empty rational exact-mean convention.

The theorem is therefore a value-resolution of the replacement finite-type variational conjecture, and even reduces it to singleton active labels. It leaves evaluation of D(μ) as a separate nontrivial transportation problem; the true nonuniform counterexamples at 8/5 and 11/7 still refute the historical uniform Euclidean closed formula. No assertion that every actual optimum itself has aligned point clusters is made; the reduction produces a potentially different approximating finite-type geometry.