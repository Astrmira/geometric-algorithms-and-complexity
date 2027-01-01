# The sharp right-hand reciprocal gap has exponent 3/2

**New sharp unrestricted leading-value gap theorem, with actual true covariance.** The arithmetic zero set of the original A5 variational geometry is now accompanied by three different asymptotic behaviors: isolated proper depth-two phases have sharp linear two-sided cusps; approaching reciprocal phases from the left gives the sharp cubic upper envelope with accumulating exact zeros; the right side of every reciprocal a0=1/n, n≥2, has the sharp pointwise 3/2 exponent.

For each fixed n≥2 and q≥1 there exist positive constants c,C,δ0 such that for ALL real δ∈(0,δ0),

    c δ^(3/2) ≤ D(q+a0+δ)−E(q+a0+δ) ≤ C δ^(3/2),
    a0=1/n.

This is a statement about the TRUE unrestricted finite-type variance-dominated transport invariant, hence about the original limiting geometry via the established exact variational bridge. Constants in the upper may depend q,n; the lower construction and its covariance slack can be taken uniform over q≥1 with n fixed. It gives the sharp exponent, not the exact leading constant. The previous fair-only sublinear theorem remains independently valid without covariance but is not used as an assumed quantitative spectral bound.

## 1. Definitions and packed-column estimate

Fix a0=1/n, a=a0+δ. Consider an arbitrary legitimate dominated-fair bank at full mean μ=q+a with common full type energy q+e. If e≤a0² no upper is needed. Otherwise the single-column cap f(M)=floor(M)+(M−floor(M))² forces every limiting full margin q+r_i to satisfy r_i≥sqrt(e)>a0. Define d_i=r_i−a0≥0 and Σπ_i d_i=δ.

Use the elementary stability estimate proved independently in reciprocal-right-sublinear-gap-envelope.md. For a column whose residual margin is r∈(0,1), sort actual entries s_j and set U=Σ_(j≤q)(1−s_j), z=s_(q+1), W=Σ_(j>q+1) s_j. Padding zero if necessary is harmless. Then z=r+U−W and

    q+r²−Σ s_j² ≥ (1−r)U+rW,                           (Packed)

by Abel summation against the packed majorizing vector (1^q,r,0,...). The full actual column need not contain any pure unit entries. We use this as a pointwise inequality in the bank.

Take a threshold t>0, call a type low for d_i≤t and high otherwise. For t small depending only n, all low margins r_i lie in a compact subset of (0,1), with min(r_i,1−r_i)≥c0>0, e.g. c0=a0/2. From actual fairness e≥a0², summing Packed gives the expected total low U+W per T,

    A_def≤ C_n δ.                                       (Defect)

Here and throughout T is total number of columns, not low count; all row sums are one. For exact finite type margin convergence the corresponding bound is C_n δ+o(1), as explained in section 5.

## 2. Good low-column energies and rows with full primary count

Choose a large fixed multiplier M0=M0(q,n), specified in section 3, and set τ=M0 t. Good low columns have U,W≤τ; all other low columns are bad. In each good column designate its first q entries as unit primaries, its next entry z as residual primary, and later entries as tails. The capped residual primary z'=min(z,r_i) satisfies

    Σ_col s²−q−a0² ≤ z'^2−a0² + τ W.                   (GoodEnergy)

If z≤r_i, this follows from top q square sum≤q and tail²≤W²; if z>r_i use the full cap q+r_i². Also

    z,z'≥a0−τ,   z≤a0+t+τ,   z'−a0≤d_i≤t.

Unit primaries have masses≥1−τ. For t sufficiently small, keeping M0 fixed, every real row with good low residual primaries contains no good unit primary, contains at most n such residuals, and if it contains between one and n−1 their total actual mass is at most 1−a0/2. These facts follow directly from

    1−τ+a0−τ>1,   (n+1)(a0−τ)>1,
    (n−1)(a0+t+τ)<1−a0/2.

First consider actual rows with exactly n good low residual primaries. Their capped masses z' have sum≤1. Write deviations x_j=z'_j−a0. Then Σ x_j≤0, each positive x_j≤d_(i(j))≤t, and every x_j≥−a0. Positive mass S=Σ_(x>0)x is no greater than total negative magnitude N. In the energy expression Σ(2a0 x_j+x_j²), we may reduce the absolute values of negative deviations until their sum is S: this only increases the expression because s² is increasing for s≥0. Its new linear part vanishes, and its squared part is at most

    Σ_(x>0)x_j² + S² ≤ (n+1)t S.

The last bound follows S≤nt. It includes S=0. This is better than treating all negative deviations by their maximum τ. Summing over full-primary rows, each good low column appears only once as residual primary, so Σ S≤Σ_low d_i T (in expectation and at exact margins). Thus these rows' total primary-energy excess per T is O_n(tδ).

The sum of the GoodEnergy tail errors per T is τ A_def=O_(q,n)(t δ) by Defect. No assumption about actual tail placements is needed for this part.

## 3. Short primary rows and charging the bad columns

For an actual row with k good low residual primaries, 1≤k<n, its total positive primary-energy excess obeys

    P_row=Σ_(good residuals)(z'^2−a0²)
         ≤ 3 Σ_(good residuals) d_i
         ≤ 3 n t,                                         (ShortGain)

taking t<1 and a0≤1/2. The other mass in that row, at least a0/2, comes entirely from HIGH types, BAD low columns, or TAILS of good low columns, because no good unit primary can coexist. At least one of these three classes has row mass≥a0/6. Assign the row to one such class, for example use a deterministic priority order. This gives disjoint row sets.

**Good-tail class.** Its row number per T is at most (6/a0) times total good-tail mass per T, which is bounded by Defect. By ShortGain total positive primary energy over these rows per T is O_n(tδ).

**Bad-low class.** For each bad low column U+W>τ and Packed gives its whole full energy excess above q+a0² at most

    r_i²−a0²−c0(U+W) ≤ 3t−c0 τ.

All such column masses are≤q+a0+t≤q+1 if t small. The number of short rows assigned to bad-low class is at most (6/a0)(q+1) times the number of bad low columns, since each assigned row has bad-low mass≥a0/6. Their total positive gain is therefore at most B t times the bad-low column count, with

    B=(18 n/a0)(q+1).

Choose M0>(B+3)/c0, for example M0=(B+4)/c0. Then 3t−c0 τ≤−(B+1)t, so the ENTIRE negative excess of bad low columns in the low-type energy sum pays for every positive contribution on these short rows, with leftover nonpositive. This is why discarding those bad columns as mere error would lose the sharper exponent. The estimates apply pointwise to every actual table; the expected normalization does not change the charge.

It remains to bound the high-type class, where the true covariance enters.

## 4. True covariance controls the low–high mixed-row product

Set a nonnegative type score

    v_i=min(d_i,t),

so on low types v_i=d_i, on high types v_i=t. For any actual row, define Y=Σ_cells v_(type(j)) s_j. Because every full type's average raw column-square energy is q+e, its diagonal contribution in Σ Y²/T is exactly (q+e)Σπ_i v_i². The true dominated covariance inequality is

    E Σ_rows Y²/T ≤ (q+e)[Σπ_i v_i²−(Σπ_i v_i)²]
                       + (Σπ_i (q+r_i) v_i)²/μ.

Subtract the actual diagonal (identical physical column, not merely identical type), to get the nonnegative ordered distinct-column interaction sum

    Cross(v)=E Σ_rows Σ_(j≠k) v_(type(j)) v_(type(k)) s_j s_k / T
       ≤ (Σπ_i (q+r_i) v_i)²/μ − (q+e)(Σπ_i v_i)²
       ≤ C_q δ².                                       (Interaction)

For the last inequality, Σπ_i v_i≤δ and Σπ_i d_i v_i≤tδ, giving Σπ_i(q+r_i)v_i≤(q+a0+t)δ. This remains valid for arbitrary oversized high margins and any finite type count.

In a short row assigned to high class, high-type mass≥a0/6, and each low good residual primary has actual mass z≥a0−τ≥a0/2. These low primaries occupy cells different from every high cell. The ordered interaction sum in that row is at least

    t (Σ_high cells s)(Σ_good residuals d_i z)
       ≥ (a0²/12)t Σ_good residuals d_i.

All omitted interaction terms are nonnegative. ShortGain and Interaction together bound the total positive gain on high-class short rows per T by C_(q,n) δ²/t.

Combine sections 2–4 with GoodEnergy and the bad-column charge. The sum of all low-column full energy excess equals Pr(low)(e−a0²) because every positive-density actual type is fair in the exact limiting bank. Thus

    Pr(d_i≤t)(e−a0²) ≤ C_(q,n) [tδ+δ²/t].              (PowerUpper)

Choose t=√δ. Markov gives Pr(d_i≤t)≥1−√δ≥1/2 for δ small enough, and all previous smallness conditions on τ=M0 t then hold. Take the supremum over competitors to conclude

    D(q+a0+δ)−q−a0² ≤ C'_(q,n) δ^(3/2).

This implies the claimed upper for D−E by monotonicity E(a)≥a0². It is crucial that the subtracted diagonal in Interaction uses true column fairness, not row scores assumed to be centered by type or any approximation of physical readout.

## 5. Exact limiting conventions in the upper

All preceding estimates are first applied to actual finite banks with fixed finite type set and actual row/column arrays. If column margins converge uniformly to the limiting type margins q+r_i, classify high/low and define scores v_i by these LIMITING margins. For fixed δ,t,τ, all low margins eventually remain in (0,1) away from the endpoints, with packed deficit and positive shifts modified by vanishing o(1) errors per column. The strict inequalities defining possible row slot counts can be enforced with extra slack by taking δ small. Actual bad low column energies are at most 3t−c0 τ+o(1); the extra t margin in M0 absorbs the o(1) uniformly. The aggregate Defect, GoodEnergy, and short-row charge estimates change by o(1) after dividing by T, since actual total row and column count ratios are bounded. Full covariance and the diagonal subtraction pass to the limit with fixed finite scores, exactly as in the defining invariant. If the competitor uses random mixtures over actual arrays, take their expected normalized inequalities first. Thus PowerUpper is valid for all legal limiting competitors, and all constants are independent of the number of types, their detailed support or high margins. No compactness assumption about actual column entry count is required.

## 6. Matching construction: rare large-margin tail reservoirs with exact fairness

Fix n≥2 and choose once and for all an integer K≥4 n². For large integer L put

    H=1/L,  p=K H,
    κ=3/[8 a0(n−1)]=3n/[8(n−1)],
    M=nearest integer to L²/κ,     d=1/M.

Either rounding at a half is fine, and M positive for large L. Then d=κ H²+O_n(H⁴), p<1/n, and

    2a0(n−1)d=(3/4)H²+O_n(H⁴).

Use two types Lw and Hi of exact proportions 1−p and p. All low full column margins are q+r_L with r_L=a0+d; all high full margins are q+r_H with

    z_H=a0−(n−1)d>0,     r_H=z_H+H.

These are indeed high relative to low for large L. Choose total column count T sufficiently divisible so all counts below are integers; repeat the finite rational bank as necessary. Each column has q actual unit rows reserved only for that column. Residual rows are as follows:

- There are pT mixed primary rows. Each contains one distinct high column with fragment z_H and n−1 distinct low columns with fragment a0+d. Every high column occurs once, and these low columns are all distinct. The row sum is exactly n a0=1.
- The remaining low columns number (1−np)T. Partition them into groups of n, each providing one all-low primary row with n pieces a0. All columns now have exactly one residual primary.
- Each low column in a mixed row needs no tail. Each low column in an all-low row has leftover d=1/M; group these distinct low columns into rows of M equal pieces d, filling rows exactly.
- Every high column has leftover H. Make two actual variants with identical margins. In variant U, each high column contributes one H fragment, in rows of L distinct high columns. In variant S, each high column instead contributes TWO H/2 fragments in separate rows: two passes over the high set, in each pass partition into groups of 2L distinct columns. Both variants have exactly pH T pure-high-type tail rows. Distinct columns within each row and separate rows in the two passes ensure these are actual row-one matrices, never repeated entries in one cell.

Choose T divisible, for instance, so pT divisible by 2L and (1−np)T divisible by both n and M. Such T exists since p rational. The number of residual rows in both variants is

    a0 T + pH T +(1−np)d T.

Thus their full mean μ=q+a0+δ_L has exactly

    δ_L=pH+(1−np)d=(K+κ)H²+O_(K,n)(H³)>0.

All entries are nonnegative and all physical rows sum to one. No arbitrary covariance matrix is substituted for a real bank.

Randomly permute column labels independently within each of the two types in both variants. This ensures type-average fairness uses only their mean column energies. The low type mean residual energy, the same in both variants, equals

    e_L=a0²+g_L,
    g_L=d²+[2a0(n−1)p/(1−p)] d.

Indeed its mixed-row columns have energy (a0+d)², and its all-low columns have energy a0²+d². In particular

    g_L=(2a0(n−1) K κ+o(1))H³ = Θ_(K,n)(H³).

The high type residual energy in variant U is z_H²+H², and in S is z_H²+H²/2. Subtracting a0²,

    e_H,U−a0²=−2a0(n−1)d+(n−1)²d²+H²
             =(1/4+o(1))H²,
    e_H,S−a0²=−2a0(n−1)d+(n−1)²d²+H²/2
             =(−1/4+o(1))H².

For all sufficiently large L, e_H,S<e_L<e_H,U, strictly. Choose the exact rational mixture weight λ=(e_L−e_H,S)/(e_H,U−e_H,S) on U and 1−λ on S. The common true residual type energy then equals e=e_L exactly in the expectation, with both actual variants feasible and same full margins. This is legitimate finite-type fairness; rational proportions can also be implemented by repetition.

## 7. Exact true covariance for the rare-tail construction

For the indicator score of the high type, its full actual row mass is one on its q pT pure unit rows, z_H on pT mixed primary rows, one on pH T pure-high-type tail rows, and zero on all other rows. This is exactly the same in variants U and S. Its normalized full Gram entry is

    B_HH=q p+p z_H²+pH.

The covariance deficit at this coordinate is

    F_HH = (p(q+r_H))²/μ+(q+e)p(1−p)−B_HH
         = p(e−z_H²−H)+p² C,
    C=(q+r_H)²/μ−(q+e).

Because exact high fairness yields e−z_H² equal to its mixed tail-square energy, this is nonnegative provided p C≥H. To verify it uniformly for all integer q≥1, use the exact expansion

    (q+r_H)²/(q+a)
       =q+2r_H−a+(r_H−a)²/(q+a),

so C≥2r_H−a−e. Here r_H→a0, a→a0, e→a0², hence for all L large (depending n,K but not q),

    C≥a0(1−a0)/2.

Our choice K≥4 n² guarantees p C≥(K a0(1−a0)/2) H>H. Therefore F_HH>0. Both actual and comparator type covariance matrices annihilate the constant vector after centering (actual row sums one and margins are correct). In two types, a symmetric 2×2 matrix annihilating constants is a scalar Laplacian. Thus the entire true covariance domination follows from this single strict check. The argument uses actual full row Gram, including the dense high-only tail rows. No fair-only substitution is involved.

Consequently D(q+a0+δ_L)≥q+a0²+g_L on this genuine feasible bank. The mechanism is that a fraction p=Θ(H) of rare columns stores a tail of size H, packed into separate high-only rows; their square energy H² per high column pays for their lower main fragment. Meanwhile each such high primary row provides a small positive increment of order d=Θ(H²) to n−1 ordinary low columns. The Gram cap permits the rare tail interaction precisely because its total row mass pH is of order p².

## 8. Compare with the uniform Euclidean baseline and extend to all real δ

For all a=a0+δ sufficiently close on the right, the first Euclidean quotient is n−1 and the residual b=1−(n−1)a=a0−(n−1)δ. Put c=a−b=nδ>0. Then b/a∈(1/2,1), so the exact Euclidean recursion is

    E(a)=(n−1)a³+b³+b³ E(c/b).

Use 0≤E(c/b)≤(c/b)² (the single-column cap). The first two cubic terms have sum a0² at δ=0 and zero linear coefficient there, while b³ E(c/b)≤b c²=O_n(δ²). Monotonicity gives

    0≤E(a)−a0²≤C_n δ².                                 (Baseline)

Thus along δ_L we have G_q(a0+δ_L)≥g_L−C_n δ_L²≥c_n δ_L^(3/2).

For an arbitrary sufficiently small real δ>0 choose a large integer L with δ_L≤δ and δ_L≥c' δ for a fixed c'>0; this is immediate from δ_L∼(K+κ)/L² (e.g. take L near 2 sqrt((K+κ)/δ)). The monotonic D and Baseline at the actual δ give

    D(q+a0+δ)−E(q+a0+δ)
      ≥g_L−C_n δ² ≥c''_n δ^(3/2)

after shrinking δ0. Together with PowerUpper this proves the pointwise sharp law for every sufficiently small real δ, not just the rational bank sequence. All geometry transfer uses the already established exact unrestricted invariant proof.

## 9. Scope and significance

The true arithmetic strict-gain function has distinctly different scaling at the two sides of a reciprocal phase. On the left, infinitely many exact zeros force a limsup envelope of cubic order. On the right, there is a genuine 3/2 power law at every sufficiently small nonzero distance, with an entirely physical sharp construction. The source of the fractional exponent is the spectral rare-rarity bound: cross rows that let lower-margin primaries gain energy are limited by a product of actual weighted type masses, while rare high margins can collect tail energy on O(p²) high-only rows. The upper balances tδ and δ²/t, and the lower realizes the balance H≈√δ.

This is a sharp asymptotic ORDER theorem, not the exact coefficient of δ^(3/2), not an explicit full D formula in the strict-gain phase, and not a claim about arbitrary fair-only competitors attaining this same upper without covariance. It uses no vertex or ambient-space assumptions beyond the previously proved A5 variational equivalence.
