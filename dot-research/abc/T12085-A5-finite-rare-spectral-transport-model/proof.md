# Exact finite-rare spectral-transport variational law for the half-reciprocal clean-primary coefficient

This theorem converts an entire previously unresolved many-rare-scale geometry into a finite algebraic PSD-plus-capacitated-flow optimization. It is not just an upper relaxation: every strict feasible point has a real physical construction, and a constructive regularization makes strict interior points dense in the coefficient objective. It still requires the explicit clean-primary architecture and finitely many mesoscopic rare types (arbitrary differing scales). It does NOT resolve the unrestricted conjecture or an infinite hierarchy.

Fix a0=1/2, C0=1/4 and any integer q≥1. Consider actual dominated-fair banks at mean q+a0+δ with q dedicated pure rows per column, one residual primary per column, primary rows exactly two primaries summing to1, and all remaining tails in separate δT physical row-one rows. Along δ↓0 there are r fixed rare types with

    rare proportion p_i/sqrt δ→P_i>0,
    excess margin d_i/sqrt δ→h_i>0,       i=1,...,r.

All remaining low types are arbitrary in number, weights and actual grouping, with maximum excess margin o(sqrt δ). Let Λ_r be the supremal achievable positive leading normalized coefficient (e−a0²)/δ^(3/2), where one takes all such sequences and scales and, equivalently, all their positive subsequential limiting coefficients; zero is always a harmless lower baseline.

The result below gives Λ_r exactly by a finite-dimensional variational problem. Taking sup over finite r covers this whole clean-primary finite-rare architecture. For r=1 it recovers the previously proved exact single-rare coefficient. We have not determined the optimum over r≥2 in closed form.

## 1. The algebraic spectral-transport model

Variables are D≥0, P_i,h_i>0, L_i≥0, u_i≥0; a symmetric nonnegative r×r array b, and an antisymmetric flow array x with x_ii=0. Define

    m_i=P_i h_i,       D+Σ_i m_i=1,
    0≤u_i≤P_i h_i²,
    −b_ij h_j ≤ x_ij ≤ b_ij h_i       (i≠j),
    g_i=u_i+Σ_j x_ij,
    g_i≤4 L_i.

No lower bound on g_i is imposed: a rare type may absorb rather than provide ordinary low energy on its low-paired rows. Define the (r+1)×(r+1) symmetric block

    Q_00=C0 D²,
    Q_0i=Q_i0=C0 D P_i−L_i,
    Q_ij=C0 P_i P_j−m_i m_j−C0 b_ij       (i,j≥1).

Require Q≽0. The objective is

    G=Σ_i u_i=Σ_i g_i.

Then

    Λ_r = sup{G : all above constraints}.

The model contains a PSD moment condition and actual signed flow capacity. It is a variational algebraic optimization, not itself a convex SDP in all parameters P,h,D (the conditional PSD constraints on other variables are linear once these are fixed). Its objective is already bounded by sqrt(C0)=1/2, since Q_ii≥0 implies h_i≤sqrt(C0), and then Σu_i≤ΣP_i h_i²≤sqrt(C0) Σm_i. No claim about general r closed-form optimization is made.

The low-special cross variables L_i are actual weighted low-margin neighbor resources. The b diagonals represent twice the normalized high–high same-type primary row count; offdiagonal b_ij counts one physical pair row. The signed flows x_ij represent genuine energy transfer along such rare–rare pairs, with capacity limited by the maximum positive primary deviation of the recipient. This is the source of the transport term, not an invented independent network.

## 2. Necessary direction for every actual finite-rare sequence

Put ε=sqrt δ. Work along any subsequence with positive limit g=(e−a0²)/ε³. The previous global sharp upper bounds it finite. Type margin single-column cap implies all d_i≥0. The ordinary low margin budget m_L/δ converges along a subsequence to D, with mass identity D+ΣP_i h_i=1. The previously proved profile law forces D>0 at positive coefficient; alternatively the low interaction bound developed below forces g=0 if D=0.

All actual residual primaries z have deviation y=z−a0 bounded Oε in absolute value: z≤a0+d_i and exactly two primary entries sum to1. For low-only primary rows both deviations have magnitudes≤d_max=oε. Tail leftover W=d_i−y≥0.

We use the physical bilinear bound of reciprocal-near-optimal-margin-spectrum-structure.md. With nonnegative score d_i on lows and high-indicator score on ALL rare types, the mean masses are Oδ and Oε, hence the total physical low–high mixed row product Oε³. Each low primary on a low–high pair row and each high primary there have masses≥a0/2. Thus the sum of d_i over low primaries on these rows is Oε³ (all normalized by T). Positive low shifts on them are bounded by this same sum. The low-only primary squared deviations and raw tails are oε³ by the same exact argument in the single-rare theorem: each low-only pair deviation sum zero, squared term≤C d_max times the margin budget, and each leftover W≤2d_max. For mixed rows negative low shifts cannot have mass more than Oε³, because low type energy is nonnegative above baseline, the quadratic and tail-error terms are at most Oε times their absolute shift and margin budget. Explicitly if X_+,X_- are positive/negative low shift sums on mixed rows, their contribution to common low excess is at most (1+Oε)X_+−(1−Oε)X_-+oε³. Hence X_-=Oε³. It follows

    total low primary squared deviations and low tail raw squares = oε³,
    (1−Σ p_i)(e−a0²) = Σ_(mixed low primaries) y + oε³.

Here 2a0=1. No fixed low type count is needed.

For the all-rare indicator, true physical Cross ≤Oε². A rare–rare primary pair has both masses≥a0/2 and contributes a fixed positive ordered interaction. Thus its normalized count Oε². Their total rare squared deviations Oε⁴. On rare–low rows total absolute rare deviations equals total absolute opposite low deviations, Oε³; their squared sum Oε⁴ as well. In particular, for each rare type its absolute primary deviation sum Oε³ and its primary square deviations Oε⁴.

For i≠j extract the limit b_ij of its actual rare–rare pair normalized row count divided by ε², and x_ij of the sum of the primary deviations of type i on these rows divided by ε³. For i=j define b_ii as twice the same-type pair count in that scaling. All are bounded by the previous estimates; b symmetric nonnegative and x antisymmetric by pair sum1, and

    −b_ij h_j≤x_ij≤b_ij h_i.

For each i let g_i be the scaled signed sum of low deviations on its rare-i–low rows; let u_i be its scaled actual total high-tail raw square energy. These are bounded and extract finite-dimensional limits. Since physical high leftover W=d_i−y,

    Σ_(rare i) W²=p_i d_i²−2d_i Σ_(rare i)y+Σ_(rare i)y²
                           =P_i h_i² ε³+oε³.

So 0≤u_i≤P_i h_i². Exact type fairness yields

    p_i(e−a0²)= Σ_(rare i)y +Σ_(rare i)y² + raw tail energy.

Its left side is Oε⁴. On rare-i–low rows the rare deviation is minus the low deviation, while rare–rare rows contribute x_ij, and same-type pair deviations cancel. Dividing by ε³ thus gives

    g_i=u_i+Σ_j x_ij,   g=Σ_i g_i=Σ_i u_i.

This proves the flow and energy balance from actual arrays.

## 3. Necessary PSD block and the ordinary margin neighbor cap

For each rare type use indicator score w_i, and for low types v=d_i/δ (zero on all rare). This low score may grow as actual type count changes; its mean tends to D and weighted first mass is

    M(v)=(q+a0) m_L/δ+Σ_low π d_i²/δ →(q+a0)D,

since the second term≤d_max m_L/δ=o(1). The true covariance deficit F has

    0≤vᵀFv=M(v)²/μ−(q+e)(Σπ v)²−Cross(v) ≤ C0 D²+o(1)

by exact diagonal subtraction. Extract its finite limit as needed.

The actual low-to-rare-i mixed row product B_vi divided by ε is bounded (e.g. PSD Cauchy applies to F_vi and its two known diagonal scales, or the disjoint-score bound). Let its limit L_i≥0. On the primary rare-i–low rows actual two masses equal a0+Oε, so the contribution to B_vi/ε is at least C0 times the scaled sum of low margins on those rows. The low deviation there is at most its own margin. Omitted products including tails nonnegative. Hence

    g_i≤ L_i/C0 = 4 L_i.

In fact the low-tail portion of B_vi is oε: each v-weighted low row mass on a tail row is at most d_max/δ, and there are δT such rows. This will also identify the constructed limit below.

The off-diagonal deficit, since supports disjoint, is

    vᵀFw_i=M(v)M(w_i)/μ−(q+e)(Σπ v)p_i−B_vi.

Divide by ε; its limit is C0 D P_i−L_i.

For the rare block, let A_ij be the limiting average product of aggregate type-i and type-j HIGH TAIL MASSES across the δT tail rows. Extract a subsequence; all per-row masses in [0,1], so compact. Its mean vector tends to m_i=P_i h_i, since actual total tail mass for rare i is p_i d_i−Σ_iy=P_i h_i ε²+oε². Therefore A≽m mᵀ by the usual true row moment Jensen inequality. No assumption of uniform tail row masses.

For distinct rare types, the only primary cross contribution is their pair rows, whose product masses a0²+Oε have count b_ij ε²; same-type diagonal cross similarly gives C0 b_ii ε² by the doubled convention. The diagonal high raw tail square energies are Oε³ and disappear after dividing Gram by ε². Using the exact fair diagonal subtraction, or expanding the full high deficit with q pure rows, for all i,j

    w_iᵀF w_j / ε² → C0 P_i P_j−C0 b_ij−A_ij.

Here the exact margin comparator uses

    (q+r_i)(q+r_j)/(q+a)−q−e
       =r_i+r_j−a−e+(r_i−a)(r_j−a)/(q+a)→C0.

The rescaled F block on v and w_i/ε is PSD for every physical bank. Pass to its finite limit, increase the low diagonal to C0 D² and replace rare matrix A by its Jensen lower mmᵀ. These are positive semidefinite additions, so the resulting Q remains PSD. This proves all model constraints and hence the necessary upper direction.

It is worth emphasizing why arbitrary pair flows appear at this exact order: rare–rare primary rows are only Oε² of all rows, but their positive/negative deviation transfers may have size ε. They therefore move ε³ energy, the same order as the entire reciprocal gap. Ignoring them would incorrectly reduce the multi-rare problem to independent single-rare bounds.

## 4. Sufficient direction for strict rational model points: actual primary rows

First assume a model point is rational and strictly feasible in the following sense: D>0, Q positive definite, L_i>0, 0<u_i<P_i h_i², g_i<4 L_i, b_ii=0, and for every off-diagonal positive b_ij its transfer satisfies strict interior −b_ij h_j<x_ij<b_ij h_i. We may assume b_ij>0 for all i≠j if r≥2, although the construction can omit zero edges. The density proof later handles every boundary feasible point.

Choose a small fixed rational low special-type proportion s∈(0,1/2) so that

    λ_i=s L_i/(C0 D P_i) ∈(0,1)   for all i.

Set ε=1/k, δ=1/k², k through a sufficiently divisible integer sequence. Fixed physical rare proportions p_i=P_i/k, fixed residual margins r_i=a0+h_i/k. Low special S has proportion s; low ordinary O proportion o=1−s−Σp_i>0. Choose a constant d_O^0>0 later and let

    d_O=d_O^0/k³,
    d_S=(D/k²−o d_O)/s,
    r_S=a0+d_S, r_O=a0+d_O.

Thus d_S=(D/s)k^-2+O(k^-3)>0 and the full mean is exactly q+a0+δ via the mass identity.

Append q actual pure rows per column. For rare–rare i,j, i<j, construct b_ij/k² normalized primary rows, each with one rare i and one rare j, actual fragments

    a0+x_ij/(b_ij k),   a0−x_ij/(b_ij k).

These are positive and within their respective margins by the capacity bounds (strict interior by assumption). Such rows consume Σ_j b_ij/k² columns of type i, leaving p_iL=p_i−Σ_j b_ij/k²>0 rare columns for rare–low primary rows. Of these choose a fraction λ_i paired with S, rest with O. Each high/low row contains one distinct rare and one distinct low column; their deviations are opposite.

Choose the following fixed small low primary deviations on these high-low rows:

- If g_i≥0, on i–S rows take low deviation a_i/k² with a_i=g_i/(λ_i P_i) (zero if g_i=0), and on i–O rows take zero. The strict bound g_i<4 L_i=λ_i P_i D/s ensures a_i<D/s, so these actual low positive deviations do not exceed d_S for large k.
- If g_i<0, use low deviation a_i/k² with a_i=g_i/P_i<0 on BOTH row kinds. These are feasible; opposite rare positive deviations O(k^-2) are much smaller than h_i/k, and low negative deviations are small.

Thus every actual primary row sums to one and respects both margins; the normalized leading signed low shift contributed by type i is g_i/k³+O(k^-4). The associated rare deviation opposite sign is fixed and independent of subsequent fairness choices.

There are remaining S columns, because s fixed and rare count O(1/k). Pair each remaining S with one distinct O (ordinary S-O rows). All remaining O columns pair with each other; counts positive for large k since s<1/2. Choose a common parameter x on ordinary S-O rows with actual deviations (S: −x, O: +x); O-O rows have both a0.

Let G_S be the leading k^-3 coefficient of total signed low-S shifts on rare-low rows:

    G_S = Σ_(g_i≥0) g_i + Σ_(g_i<0) λ_i g_i,
    G_O = Σ_(g_i<0)(1−λ_i)g_i,
    G_S+G_O=G.

Set x0=G_S/s−G (can have either sign), and use two choices x=(x0−1)/k³ or (x0+1)/k³. Choose d_O^0>|x0|+2 so these ordinary shifts are feasible for O. S has d_S≫k^-3 and also feasible. All row counts rational; choose T sufficiently divisible so every count integral and every original column appears in exactly one primary row. Their total count T/2 and each row sum one ensure exactly δT tail rows needed.

All remaining column tail masses W are nonnegative. Low tails O(k^-2) uniformly. Rare i tails on a rare-low primary are h_i/k+O(k^-2); on rare–rare primary rows they may differ by Θ(k^-1), but such columns are only O(k^-2 T) per type. This rare–rare adjustment is crucial for covariance but does not alter the leading high total raw tail-square capacity.

## 5. Actual tail rows with asymptotically uniform rare mass vector

For each rare type i choose a positive integer M_i sufficiently large that

    P_i h_i²/M_i < u_i < P_i h_i².

Construct all 2^r variants of selecting split count R_i=1 or M_i for each rare type. Every rare i column distributes its entire leftover W into R_i equal fragments. For each pass over its full rare-i column set, group columns into groups of size

    K_i=P_i R_i k,

an integer by choosing k divisible by rational denominators. There are exactly N/R_i groups in each pass, where N=δT=T/k². Choose T so all counts integral and N divisible every M_i. Use disjoint blocks of tail rows for different passes of this one type; thus no column repeats within any one actual row and every rare i tail mass allocated exactly.

Within each pass distribute the rare–rare-role columns across its groups as evenly as possible, then fill with others. There are O(k^-2 T) such role columns and N/R_i groups, so every group has only O(1) rare–rare-role columns (constant depends model and split option, independent T,k). This is possible by elementary integer round-robin allocation; group size K_i→∞. All other rare columns have h_i/k+O(k^-2) tails. Therefore each physical tail row produced by that type has total rare-i mass

    Y_i = m_i+O(k^-1)

uniformly over rows (each fragment divided by R_i, group size K_i). Match these independently produced groups of all r rare types onto the same N tail rows. Their total high mass is 1−D+O(k^-1)<1, so every remaining capacity positive for large k.

Distribute every low column's leftover proportionally to these row capacities: if row j remaining capacity is c_j>0, its contribution from a low column of leftover W is W c_j/(Σ_tail c_j). All entries nonnegative; each column's leftover allocated exactly, and each row receives sufficient low mass because total low leftover equals total tail capacity by exact full mean and primary row sums. One actual cell per row/column. Thus EVERY actual tail row sums to one, all margins as prescribed. Low raw tail squares per column bounded by W²=O(k^-4) regardless of capacity variation. Rare raw tail squares for a type exactly its sum W² divided by its chosen split count.

The rare tail row Gram, divided by δ, tends to mmᵀ uniformly in all variants, since each actual row vector is m+O(k^-1). This is genuine asymptotic Jensen optimality realized by finite physical arrays, not a covariance assumption. Arbitrary different h_i are permitted.

## 6. Exact fairness simultaneously for all types

Randomize column identities independently inside each type preserving their fixed margins. In each high split configuration, compare the two ordinary x endpoints from section 4. The low residual type energies have uniform leading terms

    E_S−a0²=[G_S/s − ξ] k^-3+O(k^-4),
    E_O−a0²=[(G_O+s ξ)/(1−s)] k^-3+O(k^-4),

where x=ξ/k³. The quadratic primary and low tail errors are O(k^-4) since all their shifts O(k^-2). At ξ=x0 the leading common value is G, and at x0±1 the sign of their difference is strictly opposite. Thus an exact rational two-way mix per high configuration makes the two low types exactly fair; denote their common residual energy E_low(config)=a0²+G/k³+O(k^-4).

For rare i the normalized summed primary linear deviations have leading coefficient −g_i+Σ_j x_ij=−u_i in k^-3. Its primary squared deviations are O(k^-4) (only rare–rare rows have shift Θ(k^-1)). Its unsplit high tail square capacity total is P_i h_i²/k³+O(k^-4), by the actual leftover calculation, so the rare-i per-column raw residual energy under split R_i satisfies

    E_i(R_i)−a0²=[−u_i+P_i h_i²/R_i]/(P_i k²)+O(k^-3).

Crucially E_i depends only on its own split count, not on x or on other types' split counts: its primary rows and actual leftover masses fixed, and dividing each tail into R_i equal cells determines its raw squares independently of grouping. The two values E_i(1), E_i(M_i) therefore strictly straddle EVERY E_low(config) for large k.

Let E_-=min_config E_low and E_+=max_config E_low. For either endpoint E define θ_i(E)=(E−E_i(M_i))/(E_i(1)−E_i(M_i))∈(0,1). Use product probabilities θ_i(E) over all 2^r configurations; their expected rare-i energy is EXACTLY E, independently for all i. Their common low energy is the weighted average F(E) of E_low(config), hence F(E_-)≥E_- and F(E_+)≤E_+. All these endpoint probabilities and energies are rational. Mix the TWO resulting endpoint distributions affinely, with the exact rational coefficient cancelling the low-minus-rare energy difference. Every rare type already has the SAME energy at each endpoint, so this final two-way mix preserves their mutual equality and now makes low energy identical as well. If a difference zero or the interval constant, one endpoint suffices. This gives an explicit rational simultaneous fairness repair (no need for irrational fixed points or a general LP). Its common residual energy is

    e=a0²+G/k³+O(k^-4)

for all types. All tables share identical fixed margins; each of the preceding exact low-mixture probabilities is rational. Width can be increased by repetition, all positivity and error estimates uniform.

This is a legitimate construction rather than a formal energy balance: every physical table has exact row-one entries, exact common prescribed type margins, and all actual type-average energy identities hold after the explicit two-stage mixture.

## 7. True full spectral covariance of the constructed model

Let F be the actual type covariance deficit after the exact fairness mixture. Its constant vector is null. It suffices to check the principal block on S and all rare types (subtract the O component from any test score).

For S the lack of same-type S-S primary rows gives F_SS→C0 s²; low tail raw square contribution O(k^-4), tail row Gram Oδ. For rare i, the actual root rare-i–S primary incidence count is λ_i p_iL = λ_i P_i/k+O(k^-2), and each product a0²+O(k^-2). Tails contribute only Oδ. Hence

    F_iS · k→C0 P_i(s−λ_i).

For the rare block, actual rare–rare primary pair row counts are b_ij/k² with product C0+O(k^-2); no same-type rare pairs by construction. The actual high-tail row vector converges uniformly to m across all variants. Its raw diagonal tail squares O(k^-3) negligible. Use exact common fair energy and the margin comparator limit to get

    F_ij · k²→C0 P_i P_j−C0 b_ij−m_i m_j.

All errors vanish for fixed finite model, uniformly over T and q≥1 by the rational comparator identity from section 3. Thus rescaling S coordinate by D/s and all rare coordinates by k gives exactly the limiting matrix Q in section 1, since

    (D/s) C0 P_i(s−λ_i)=C0 D P_i−L_i.

Q positive definite by strict feasibility; hence the actual rescaled principal block is strictly PSD for all large k. The full F, constant-null, is therefore PSD. This realizes the true unrestricted covariance within the chosen architecture. We did not simply impose a desired limiting Gram without exhibiting actual high tail rows and primary pair transfers.

Since δ=1/k², the normalized gain tends to G. The Euclidean baseline difference Oδ² is smaller order. Along the arithmetic progression of k needed for integrality, adjacent δ ratios tend to one; monotonic D transfers lower coefficient to all real δ at the unrestricted level, although the architecture statement on coefficients only needs such a sequence.

## 8. Boundary regularization: strict feasible points dense in objective

This step removes the potentially important gap between a PSD relaxation and its strictly realizable domain. Consider ANY feasible real model point with positive G. First b_ii may be replaced by zero: it improves Q along a nonnegative diagonal addition, and these entries carry no antisymmetric flow. If D=0, PSD forces L_i=0 by the zero upper diagonal and then g_i≤0, yielding G≤0. Thus D>0 for the case considered. Let

    β_ij=b_ij/(P_i P_j),   t_i=L_i/(C0 D P_i)−1≥−1.
 
Normalize block Q by positive scales D,P_i; its upper-left is C0, scaled off vector −C0 t. Schur complement is

    R=C0 11ᵀ−h hᵀ−C0 β−C0 t tᵀ ≽0.

For any ρ∈(0,1), set

    h'=ρ h,    P_i'=P_i/ρ,    D'=D,    t'=ρ t,
    β'=ρ² β+(1−ρ²)(11ᵀ−I).
 
This preserves the total resource m_i'=P_i'h_i'=m_i exactly. All β' off entries positive (if r>1), diagonal zero, and t_i'>−1. The new Schur complement is

    R'=ρ² R+(1−ρ²) C0 I ≻0.

Thus Q' with these parameters is strictly positive definite.

Define b_ij'=P_i'P_j'β_ij'; then b_ij'≥b_ij, strictly for i≠j. Scale old flows x_ij by ρ(1−η), and u_i by ρ(1−η), for a small η∈(0,1). Flow capacities strict because h'=ρ h, b'≥b and all positive off entries. New tail cap is P_i' h_i'^2=ρ P_i h_i²; hence strict upper if old u_i>0 and after scaling. For any zero u_i, add an arbitrarily small positive amount below its strictly positive cap.

The neighbor bound becomes

    4 L_i'=D P_i'(1+t_i') = D P_i(1/ρ+t_i).

Compare to scaling the old upper ρ D P_i(1+t_i): their difference is

    D P_i [(1/ρ−ρ)+(1−ρ)t_i] >0

since t_i≥−1 and ρ<1. Thus all new g_i'=u_i'+Σ x_ij' are strictly below new cap for sufficiently small η and the small positive changes on old zero u_i. More directly when old g_i≥0, its scaled value ≤ρ times its old upper; when old g_i<0, its scaled value remains negative while new cap is positive. All strict inequalities now hold. The scaled mass relation unchanged.

Let ρ→1,η→0 and positive refinements to zero tails tend to zero. The resulting objective Σu_i' approaches original G. Finally approximate the strictly feasible real parameters by rationals, preserving the mass identity by defining D'=1−ΣP_i'h_i' after approximation, preserving g identities by definition, and antisymmetry/symmetry by coordinated rounding. Positive definiteness and all strict inequalities persist under sufficiently small perturbations. The rational physical construction above therefore approaches any originally feasible model objective.

This regularization is exact algebra, not an assumption that strict realizable banks are dense. It proves necessity and sufficiency in the variational supremal sense and closes the finite-rare model.

## 9. Scope, simple consequences, and next hard optimization

For r=1 the flow vanishes, b can be zero, and the block determinant gives the earlier one-rare exact coefficient (3+t)√(1−t²)/8. With several rare types, the genuine signed flow can move leading energy from one to another, constrained by the same PSD block as the ordinary neighbor resources. This is a natural coupled spectral transport problem, not a list of independent one-type moment inequalities.

The full algebraic coefficient remains to be optimized over arbitrary finite r. It is bounded by 1/2 and has the earlier exact lower ≈0.39360016. All rare scales coincident reduce to the one-rare aggregate bound since the tail raw capacity becomes P_total h² and the aggregate score Jensen/cross argument applies. Distinct rare scales with nonzero transfer edges are the actual remaining finite-model mechanism. The exact characterization makes a true counterexample to a universal single-rare coefficient concrete: a feasible finite model with G greater than the single-rare optimum would, by the density and physical construction, give an actual unrestricted counterexample.

This theorem is still confined to n=2 clean primaries, finitely many mesoscopic rare types with positive finite limiting scales and low maximum o(sqrt δ). It does not assert all unrestricted near-optimal competitors fall in this class, does not settle possible infinite margin hierarchies, and does not resolve the exact coefficient conjecture globally. The constructive regularization nevertheless removes a large hidden covariance-realizability gap from this meaningful structural subproblem.