# Uniform-in-degree reciprocal coefficient upper for the original unrestricted invariant

This removes **all primary architecture, finite rare-type and bounded margin hypotheses** of the preceding flexible-primary upper. For the original fully unrestricted dominated-fair transport invariant D, the following holds for each integer n≥2 and q≥1:

    limsup_(δ↓0) [D(q+1/n+δ)−E(q+1/n+δ)]/δ^(3/2)
       ≤ (1+sqrt(5)) sqrt(1−1/n).

Combined with the real maximal-rare short-primary construction,

    sqrt[4(n−1)(n⁴+2n³+n²−n−2)/(n(n+1)^4)]
      ≤ liminf gap/δ^(3/2) ≤ limsup gap/δ^(3/2)
      ≤ (1+sqrt(5)) sqrt(1−1/n).

In particular, the sharp-order coefficient is bounded independent of reciprocal degree and integer part. The lower tends to 2 with n; the uniform upper tends to 1+sqrt(5). Neither an exact unrestricted coefficient nor equality of the two limits for fixed n is asserted.

The new argument is a cleaning-and-escape reduction on **actual physical arrays**. It allows nonpure columns, arbitrary fragmentation, actual column margins escaping all mesoscopic scales and arbitrary varying finite type counts. A few poorly packed columns are paid for by their own negative whole energy, not silently deleted from the row budget. Far-margin columns may occupy many rows; we avoid treating those rows as available short slots by using true mixed covariance. Then a second cutoff removes too-large mesoscopic heights even when their total margin budget is nonnegligible. Only at the end do the bounded virtual-slot moments from the earlier argument appear.

## 1. Framework and exact interaction

Fix n,q, write a0=1/n, C0=a0(1−a0), S=sqrt(n C0), ε=sqrt δ. We handle any sequence of legitimate physical competitors with mean q+a0+δ and common raw type energy q+e, g=e−a0²≥0. By the previously established unrestricted 3/2 upper g=O_(n,q)(ε³); the exact Euclidean baseline differs from a0² by O_n(δ²). We can restrict to positive gains and take sequences arbitrarily close to the supremum. All normalized sums in this proof are divided by T (the number of columns), and averaged over actual arrays if random mixtures are present. Row counts likewise mean expected normalized counts. Scores are functions of prescribed column type, never of random column roles.

Write full limiting column margins as q+a0+d_i. The full packed cap f(M)=floor(M)+(M−floor(M))² is strictly increasing for M≥0. Because e≥a0², each type's actual fair full raw energy q+e≤f(q+a0+d_i) implies its full margin cannot be below q+a0. This directly excludes negative d, even if a candidate full margin has smaller integer part. Its residual margin a0+d_i may instead exceed one, with arbitrarily large integer part: those types go to far set E once Lε<1−a0, and none of our low packed-column inequalities is ever applied to them. Thus all d_i≥0 and Σ p_i d_i=δ, where p_i are type proportions. Individual margins may be arbitrarily large. The exact real covariance gives, for nonnegative type score v,

    Cross(v)=Σ_rows Σ_(distinct physical columns j,k) v_j v_k s_j s_k
       ≤ M(v)^2/(q+a0+δ)−(q+e)(Σ p_i v_i)^2,
    M(v)=Σ p_i(q+a0+d_i)v_i.

This subtracts the real common raw diagonal, not a fictitious type aggregate. For disjoint nonnegative scores v,w, actual mixed row product Mix(v,w) is nonnegative and Cross(cv+w/c)≥2 Mix(v,w). Choosing c²=M(w)/M(v) gives Mix≤2M(v)M(w)/(q+a0+δ) (zero mean case immediate). If both scores are on bounded mesoscopic types d_i≤Lε for fixed L, the sharper diagonal bound reads

    Cross(v) ≤ (C0+o(1))(Σ p_i v_i)^2,

with o(1) uniform on that type set; it follows by expanding the exact displayed difference, since d_i→0 uniformly. Throughout, any subset of physical columns can be OMITTED from a nonnegative-score Cross lower bound, even if the omitted roles are not fixed types; the upper score always remains on prescribed types.

## 2. First cutoff; exact good-column geometry

Fix L≥1. Let E be far types d_i>Lε and N all other types. Then

    p_E≤ε/L, M(1_E)≤(q+a0)ε/L+δ.

If v=d on any subset of N and zero elsewhere, M(v)≤(q+a0+Lε)δ, so

    Mix(1_E,v)=O_(n,q)(ε³/L+ε⁴)                            (1)

as ε→0 for fixed L, with the stated constant independent of L (take ε sufficiently small that Lε≤1). More generally for H={ζε<d_i≤Lε}, fixed ζ>0,

    p_H≤ε/ζ,
    Mix(1_E,1_H)=O_(n,q)(ε²/(ζ L)+ε³/ζ).                 (2)

For actual columns of type N, sort entries, designate top q as near-unit entries, let U be their total deficits from one, designate next z=a0+x as residual primary, and let W be total entries after it. Then

    x=d+U−W.
    q+(a0+d)^2−Σ_col s²≥(1−a0−d)U+(a0+d)W.

This is the previously proved packed Abel bound. Since summing over type N gives nonnegative fair gain p_N g relative baseline q+a0², it implies

    Σ_(N columns)(U+W)≤K_n δ                               (3)

for ε small enough (N margins eventually lie away from residual endpoints; constant independent of L). In detail r²−a0²≤(2a0+Lε)d and min(r,1−r)≥a0/2, so the stated uniform bound follows.

Fix a small τ>0 depending n, but not ε. A column of type N is good if U,W≤τ, bad otherwise; write b for normalized actual count of bad N columns. There may be different such columns in different physical arrays. Each good unit entry is ≥1−τ, each good residual primary is ≥a0−τ and ≤a0+Lε+τ. Choose τ so small (e.g. initially τ<a0/(100n), further reduce as needed below) and then ε small, ensuring:

- at most one good unit entry in any row; no good residual primary in that row;
- every other row has at most n good residual primaries;
- if fewer than n good residual primaries occur in a nonunit row, their mass ≤1−a0/2.

These are strict from 2(1−τ)>1, 1−τ+a0−τ>1, (n+1)(a0−τ)>1, (n−1)(a0+Lε+τ)<1−a0/2. Call nonunit rows with exactly n good primaries full, those with fewer (including zero) short. In a full row put B_row=−Σ_good primary x≥0, exactly its remaining physical mass (good tails, far and bad entries), and let B_F be its total over all full rows. Let P_sh,N_sh be aggregate positive and negative deviation magnitudes among good short-row primaries. Then

    X=Σ_good x=P_sh−N_sh−B_F.                              (4)

A good unit row contains no good residual primary, and its nonunit remaining physical mass is exactly that good unit entry's deficit. Hence total such remaining mass is U_G=Σ_good U.

## 3. Cleaning lemma: actual near-unit loss, full-row extra mass and bad columns

We claim, with constants independent of τ for all sufficiently small fixed τ,

    U_G + B_F + N_sh + τ b = O_(n,q,L)(ε³),
    P_sh=O_(n,q,L)(ε³), X=O_(n,q,L)(ε³),
    Σ_good W≤δ+O_(n,q,L)(ε³).                             (5)

The proof keeps the true negative energy of poorly packed N columns.

On every short row containing good primaries, at least a0/2 mass is from classes E, bad N, or good tails. Assign the row to a class having mass≥a0/6. Its sum of d over good primary cells is bounded as follows.

- E class: score d on all N types, 1_E on E. Actual good primary mass≥a0/2, and row E mass≥a0/6, so its d sum ≤12/a0² times the actual mixed product. Summing and applying (1) gives O_(n,q)(ε³/L+ε⁴).
- Bad N class: actual bad column total mass≤(q+1)b. Its assigned row count≤6(q+1)b/a0. Each row has at most n good primaries with d≤Lε, hence d sum O_(n,q)(Lε b).
- Good-tail class: row count≤6 Σ_good W/a0=O_n(δ) by (3). Its d sum O_(n)(Lε δ).

Rows with no good primary have zero such sum. Thus their positive primary shifts x_+≤d+U imply

    P_sh≤U_G + O_(n,q,L)(ε³)+O_(n,q)(Lε b).                (6)

We next bound actual square terms, keeping all negative linear charges. For any good x, x_+≤d+U, x_-≤τ, so Σ x_+²≤2 Lε δ+2τ U_G. In a full row, total positive deviation A_row≤n Lε+sum of U among its good primary columns; total negative magnitude is A_row+B_row. Each negative magnitude ≤this same number. Furthermore A_row+B_row≤nτ, as each negative≤τ. Hence summing negative squares on full rows gives

    Σ_full x_-²≤nLε(δ+U_G+B_F)+nτ(U_G+B_F).

For short rows negative squares≤τ N_sh. Taking Lε≤τ, overall

    Σ_good x² ≤ K_n Lε δ + K_n τ(U_G+B_F+N_sh).

Also each good column tail raw square sum≤W²≤3(d²+U²+x_-²), so total raw good tail squares obey the same form with possibly different K_n. Finally near-unit raw squares sum q per good column minus 2U plus sum of squares of individual deficits (at most τ U). The actual full good energy above baseline therefore satisfies, by (4) and (6),

    G_G≤−[2−2a0−K_n τ] U_G −[2a0−K_n τ](B_F+N_sh)
           +O_(n,q,L)(ε³)+O_(n,q)(Lε b).

Choose τ below a fixed positive bound depending n so both coefficients ≥a0. A bad N column has U+W>τ; its whole raw energy excess ≤(2a0+Lε)d−(a0/2)(U+W)≤−a0 τ/4 for ε sufficiently small at fixed L,τ. Thus sum of all N energies, equal p_N g≥0 by actual fairness, gives

    0≤−a0(U_G+B_F+N_sh)−a0 τ b/4
          +O_(n,q,L)(ε³)+O_(n,q)(Lε b).

Absorb the last term into half of bad negative charge by ε→0 at fixed τ,L. This proves the first line of (5) with constants independent τ. Equations (6),(4) prove P_sh,X, and W=d+U−x gives the last estimate. In particular b=O_(n,q,L)(ε³/τ)=o(δ) at fixed τ, even though the initial packed-defect estimate alone would only give O(δ/τ). All actual good tails on good-unit or full rows have total ≤U_G+B_F=O(ε³).

## 4. Second cutoff: low square errors and medium primary shifts

Fix ζ in (0,1), with ζ<L. Partition N into low types d_i≤ζ ε and H as above. Their good/bad roles still determined per actual column, not by type. We establish, with constants independent τ as τ↓0 at fixed n,q,L,ζ:

    total good low primary squares + raw good low tail squares
        ≤ K_n ζ ε³+O_(n,q,L,ζ)(τ ε³)+o(ε³),              (7)
    Σ_(good H primaries) |x| = O_(n,q,L,ζ)(ε³),            (8)
    total good H primary squares = O_(n,q,L,ζ)(τ ε³)+o(ε³).

The o terms refer ε→0 with all cutoffs fixed. Any restriction to a subset of H types then satisfies

    Σ_(good tail cells of subset) s² ≤ Σ_(subset types) p_i d_i²
                           + O_(n,q,L,ζ)(τ ε³)+o(ε³),    (9)
    Σ_(good subset columns) W = Σ_(subset types) p_i d_i
                              +O_(n,q,L,ζ)(ε³)+o(ε²).    (10)

These are uniform over the subset; the last o includes omitted bad margin budget ≤Lε b=o(ε²).

To see these claims, on full rows whose good residual primaries are all low, use section 3's square proof with positive d≤ζ ε instead of Lε. The sum of marginal d is still≤δ, and other mass there ≤B_F. Consequently low-only full primary squares, and raw tail squares of their low columns via W²≤3(d²+U²+x_-²), are at most K_n ζ ε³+O_(n,q,L)(τ ε³)+o(ε³). On full rows containing a good H primary and a good low primary, apply disjoint Mix(1_H,d_L): M(1_H)=O_(n,q)(ε/ζ), M(d_L)=O_(n,q)(δ). Both primary masses≥a0/2, so total low d on these rows O_(n,q)(ε³/ζ). On all short rows the d sum was already O_(n,q,L)(ε³)+O(Lε b)=O_(n,q,L)(ε³)+o(ε³) by (5) and (6). Thus for remaining good low primaries sum of d and positive x is O_(n,q,L,ζ)(ε³), with positive U already bounded. If their negative magnitude is N', their square errors are at most O_(n,q,L,ζ)(τ ε³)+K_n τ N' plus o(ε³) (x_-²≤τ x_-, W² as before).

Low-only full rows have total x≤0. All good low unit losses are nonpositive; bad low columns have strictly negative whole energy as in section 3. The entire low type aggregate has nonnegative fair gain. Therefore

    0≤2a0[O_(n,q,L,ζ)(ε³)−N']+K_n ζ ε³
          +O_(n,q,L,ζ)(τ ε³)+K_n τ N'+o(ε³),

so N'=O_(n,q,L,ζ)(ε³) for sufficiently small τ, uniformly in τ. This proves (7).

Rows with at least two good H primaries occur with count O_(n,q)(ε²/ζ²), by the real Cross bound on 1_H and each distinct primary pair contributing ≥2(a0/2)². In full such rows positive x total≤nLε times count+U_G, and negative total≤positive+B_F. The absolute shifts on all short rows are O(ε³) by cleaning. In each remaining full row with just one good H primary, its absolute shift is at most the sum of low absolute primary shifts there plus B_row. These are exactly low primaries outside low-only full rows, already bounded above. This proves (8), and since |x|≤Lε+τ proves the H square bound. For a good H column, W²=(d+U−x)²; use d≤Lε, total U and |x|=O(ε³), and |U−x|≤Lε+2τ. This gives (9). Summing W=d+U−x and adding the omitted bad margin budget yields (10). No fixed number of H types is needed.

## 5. Real short-row capacity after discarding far-rich rows

Fix κ∈(0,1/2). Call a short row regular if its total actual mass from far E and bad N columns together is at most κ a0. Every other short row is irregular. For regular row k good primaries and ℓ=n−k≥1, the exact residual good-tail mass is

    W_row = a0 ℓ − Σ_good primary x − mass_(E+bad).

Let R be regular row count/T, and M_slots=Σ_regular ℓ/ε² the scaled missing-slot count. Summing and using R≤Σ ℓ, Σ_short|x|=O(ε³), and Σ_good W≤δ+O(ε³), yields

    (1−κ)a0 Σ_regular ℓ ≤ δ+O_(n,q,L)(ε³),
    M_slots ≤ n/(1−κ)+o(1).                               (11)

This is not the original exact count nδ: excluded columns can occupy arbitrarily many actual rows. The proof only counts the regular short rows whose capacity is supplied predominantly by actual good tails.

Any good H tail mass on irregular rows with bad mass≥κ a0/2 is at most their number, O_(n,q,κ)(b)=o(ε²) at fixed τ. Otherwise such irregular rows have E mass≥κa0/2, so total actual H tail mass there is at most (2/(κa0)) Mix(1_E,1_H). By (2) this is ≤ρ ε²+o(ε²), where we may choose

    ρ = K_(n,q)/(κ ζ L),                                  (12)

with K independent of L,κ,ζ,τ. (All masses of good H are included in the actual type score 1_H, so no unverified conditional covariance is used.) Tails on good-unit and full rows have total O(ε³) by (5). Therefore for EVERY subset of H types, the total actual good tail mass on regular short rows satisfies

    Y_reg ≥ Σ_(subset types) p_i d_i −ρ ε²−o(ε²).          (13)

Use (10), and all errors are uniform over the subset. The same holds with any fixed-per-type weights between zero and one on a subset, since all lost tail mass is bounded as above and total U+|x| is O(ε³). This is where arbitrary far margins and escaping scales are explicitly handled.

## 6. Oversized mesoscopic heights are sparse and may be removed

Put S_κ=S/sqrt(1−κ), fix η>0, and A=S_κ+η. Within H exclude the set J={d_i>A ε}, with proportion p_J≤ε/ζ. Even if this set contains nonnegligible excess budget, its proportion obeys

    limsup p_J/ε≤ρ/η.                                    (14)

Indeed on regular short rows the actual aggregate tail mass y from good J columns satisfies Σ y≥A ε p_J−ρ ε²−o(ε²) by (13). The number of such rows is at most [n/(1−κ)+o(1)]ε² by (11). Cauchy gives Σ y²≥(Σ y)²/[n/(1−κ)+o(1)]ε²; for zero rows the same positive-part bound follows trivially. Their actual same-column raw tail square subtraction is O_(n,q,L,ζ)(ε³), by (9), since Σ p_i d_i²≤Lε δ. All distinct-column interactions between these good tails are part of the original nonnegative Cross(1_J), so

    [(A p_J/ε−ρ−o(1))_+]²/[n/(1−κ)+o(1)]
       ≤ (C0+o(1))(p_J/ε)^2+o(1).

Taking subsequences (p_J/ε bounded by 1/ζ) proves A P−ρ≤S_κ P, hence (14). No per-type lower bound on their probability, no weak law of rare scales, and no assumption that their total excess mass vanishes.

Now retain only types N minus J; all their good columns and their bad negative energies will be used. Both excluded E and J have total prescribed excess at most δ. We prove their influence on the retained primary linear gain is small, not that all their physical rows or raw tail contributions are small.

## 7. Upper energy of retained types

Let K=H minus J, the retained medium group, with score a_i=d_i/(A ε)∈(0,1]. Define

    m_ε = ε^-2 Σ_(i∈K) p_i d_i ≤1,
    μ_ε = ε^-2 Σ_(i∈K) p_i a_i d_i ∈[0,m_ε],
    θ_ε = (n ε²)^-1 Σ_(regular short good K primaries) a_i.

These quantities are bounded as ε→0 at all cutoffs fixed by (11) and at most n primaries per row. We show

    g/ε³ ≤ A(μ_ε+2θ_ε)
             +K_n ζ/(1−κ)
             +O_(n,q)(1/(κ L))
             +O_(n,q)(p_J/ε)
             +O_(n,q,L,ζ)(τ)+o(1).                       (15)

Constants in the p_J term independent L,τ. For this purpose the entire retained-type energy equals (1−p_E−p_J)g, which differs from g by o(ε³) because g=O(ε³), and both excluded proportions O(ε). Bad retained columns are negative; omit them for an upper. Remaining true good retained energy equals negative unit loss plus 2a0 X_ret plus their primary and raw tail squares.

To bound linear X_ret:

- On a full good row containing no excluded good J primary, all its n good primaries are retained, so their x sum =−B_row≤0, regardless of other physical mass.
- On a full row containing an excluded good J primary, retained positive x≤d+U. Each retained good primary mass and the excluded good J primary mass ≥a0/2. With disjoint type scores 1_J,d_ret, actual Mix is O_(n,q)(p_J δ) for Lε≤1; hence d sum on these rows O_(n,q)(p_J δ).
- On irregular short rows with E mass≥κa0/2, the same argument combining d_ret,1_E and (1) bounds their d sum by O_(n,q)(ε³/(κ L)+ε⁴/κ). On irregular short rows instead with bad mass≥κa0/2, actual count O_(n,q,κ)(b), so d sum O_(n,q,κ)(Lε b)=o(ε³) at fixed τ.
- On regular short rows, good low primaries have d≤ζε and there are at most n times the regular row count; (11) bounds their d sum by O_n(ζ ε³/(1−κ)). The retained medium good primary d sum is exactly A n θ_ε ε³.

Across these disjoint positively bounded regions, all extra U contributions total at most U_ret. Hence multiply by 2a0, and cancel 2a0 U_ret against negative unit energy −2U_ret+Σ deficit²≤−(2−τ)U_ret. It remains nonpositive because n≥2 and τ small. There is no hidden positive contribution of nonpure top entries.

Now (7) bounds retained low squares, (8) bounds retained medium primary squares, and (9) bounds their raw tail squares by Σ_(i∈K) p_i d_i² = A μ_ε ε³ plus O_(n,q,L,ζ)(τ ε³)+o(ε³). Combining proves (15). In particular exclusion of a high-budget J type does not erase its compensating energy invisibly: we use exact fairness of the entire retained type set, count all their real columns, and directly charge any retained positive shifts on a row containing an excluded J primary by true mixed interaction.

## 8. Short-row moment with weighted type score and padding

On regular short rows retain only good K primaries and good K tail cells. For row with ℓ missing slots, let j_i count these primary cells and y_i be their type's aggregate tail mass. Total j≤n−ℓ≤ℓ(n−1). Actual good tails satisfy Σ_i y_i≤a0 ℓ−Σ x, so if necessary truncate aggregate tails to a0ℓ: lost total≤Σ_short |x|=O(ε³). Then split the row into ℓ virtual slots, assigning primary counts with ≤n−1 per slot and distributing tail mass with ≤a0 per slot. This is just an analytic inequality, not a changed array. Write ρ_i for slot tail mass in units of a0. For the nonnegative score a, the sum of squared slot scores is bounded by the original squared row score; the sum of subtracted primary diagonals is unchanged.

More precisely, real Cross(a) on the original full arrays is at least the total on the chosen good K cells of regular rows. Replacing actual primaries a0+x by a0 and dropping raw good tail squares makes an error o(ε²): total absolute short deviations O(ε³) by (5), row scores≤1 before replacement and are uniformly bounded after; total raw tail squares O_(n,q,L,ζ)(ε³) by (9). Tail truncation can only decrease the nonnegative row square. The real same-type primary/tail cross term always remains in the row square (primary and tail entries are distinct physical cells/columns on that row). Thus

    Cross(a) ≥ a0² ε² × (sum over slots normalized by ε²)
                    [(a·(j+ρ))²−Σ_i a_i² j_i] − o(ε²).

Let M*=max(n/(1−κ),M_slots), pad with zero slots to measure M*, and normalize to probability. By (11), M*→n/(1−κ). Write ρ_cut for the scalar ρ in (12), and keep ρ_i for virtual slot tail coordinates. The expectations satisfy

    E[a·j]=n θ_ε/M*,
    E[a·ρ]≥n (μ_ε−ρ_cut−o(1))_+/M*,
    E[Σ_i a_i²j_i]≤n θ_ε/M*,

where (13) gives the tail bound and truncation loses only o(ε²). On the other side the exact covariance upper of section 1 gives

    Cross(a)/ε² ≤ (C0+o(1))(Σ_(K types) p_i a_i/ε)^2
                   = (C0+o(1))(m_ε/A)^2.

Apply Jensen to virtual slot score square and multiply by (M*/n)^2, using n a0=1. It follows that

    [θ_ε+(μ_ε−ρ_cut−o(1))_+]² − (M*/n) θ_ε
       ≤ (C0+o(1)) M* (m_ε/A)^2 + o(1).

In the limit C0 M*=S_κ²<A², m_ε≤1. Therefore every subsequential limit θ,μ satisfies

    (θ+(μ−ρ)_+)² − θ/(1−κ) ≤ 1.                        (16)

With (15) this reproduces the broad earlier flexible-primary weighted moment without assuming any bounded margin spectrum, exact q pure rows, or designated primary outside the good set.

## 9. Ordered limits and final unrestricted constant

Here are the precise quantifiers. Fix n,q,κ,η,ζ, and then L>max(1,A,ζ). For each sufficiently small fixed τ, first take ε→0 along any candidate sequence realizing its limsup coefficient, and take a further subsequence for θ,μ as needed; the bounds above hold uniformly. By (14) and (15),

    G ≤ A(μ+2θ)+K_n ζ/(1−κ)
               +O_(n,q)(1/(κ L)+ρ/η)+O_(n,q,L,ζ)(τ),

with θ,μ in a fixed compact nonnegative set (μ≤1, θ bounded by n/(1−κ)) and satisfying (16). Let τ↓0 for fixed L, using compactness or simply maximizing over this same closed inequality. The cleaning constants were independent τ in all terms where required. Then let L→∞ at fixed κ,η,ζ: ρ→0 and ρ/η→0. Allowing another compact limit gives (θ+μ)²−θ/(1−κ)≤1. Let ζ↓0 (the explicitly retained K_n ζ/(1−κ) error vanishes). Then let κ↓0, so A→S+η and the moment constraint becomes

    (θ+μ)²−θ≤1.

Finally let η↓0; S>0 for n≥2. Setting v=μ+2θ≥0, multiply the last inequality by4 to obtain (v+μ)²−2v+2μ≤4, hence v²−2v≤4 and v≤1+sqrt(5). Thus G≤S(1+sqrt(5)), as claimed for any original physical competitor sequence. Taking supremal sequences gives the unrestricted invariant upper; the Euclidean baseline O(δ²) disappears after division by ε³.

The argument has been formulated using exact normalized arrays and common margins. If the defining competitor is given as a limiting bank with uniformly convergent actual margins and fair energies for each fixed finite type set, first use the fixed limiting type classifications and scores. At each fixed δ and cutoffs, sorted packed bounds and mass identities acquire vanishing normalized errors; strict slot inequalities and negative-charge inequalities have slack. Take the bank limit before taking ε→0. The degree and integer part are fixed; all bounds are independent of array widths, number of types and unbounded far margins (the latter enter only through M(1_E)≤(q+a0)p_E+δ). This is the same rigorous limit convention as the established unrestricted 3/2 theorem; no interchange of δ limits with a finite-type approximation is needed.

## 10. Significance and remaining question

The previously known upper allowed a rapidly growing n-dependent coefficient. We now find a universal numerical leading upper, while the actual lower tends to 2. This is the correct shared scale for original unrestricted geometry, not just a clean primary model. The two cutoff arguments are also structural: a mesoscopic large-height group can retain a large margin budget yet have too small a physical proportion to influence the kept columns' leading gains; removing it must be based on whole-type fairness and mixed interactions rather than treating its tail budget as zero.

The residual factor gap 2 versus 1+sqrt(5) is genuine. The last moment step uses a single nonnegative score a and the coarse inequality a_i²≤a_i. Further spectral score choices or a real multi-scale counterexample may determine the sharp high-degree constant. This theorem does not assert the one-rare sharper coefficient 2 for unrestricted arrays.
