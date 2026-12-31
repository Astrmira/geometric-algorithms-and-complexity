# Continuity and exact asymmetric integer cusps of the unrestricted proportional A5 value

Let D(μ) be the proved exact unweighted finite singleton dominated-fair transport invariant, μ>1, and C(μ)=μ/D(μ) the unrestricted normalized proportional A5 constant for every fixed h≥1 (unrestricted-singleton-dominated-fair-variational-closure.md). Let E(μ) be the exact uniform Euclidean transport energy, f(μ)=floor μ+{μ}² the single-column cap. This supplement proves global continuity of D, extends the rational grid-program formulation to arbitrary real ratios, and obtains exact one-sided asymptotic expansions through second order at every integer.

**Theorem.**
1. D is nondecreasing and continuous on (1,∞).
2. For every real μ>1, D(μ)=sup_{ν∈Q, 1<ν<μ} D(ν), so the exact finite rational fragment-program characterization also recovers the real-ratio invariant via lower rational means.
3. For every fixed integer n≥2, as ε↓0,

       D(n+ε)=n+ε²+O(ε³),
       D(n−ε)=n−3ε+4ε²+O(ε³).

   The constants in these energy errors can be uniform in n. Consequently the actual original normalized constant has the sharp asymmetric cusp

       C(n+ε)=1+ε/n−ε²/n+O_n(ε³),
       C(n−ε)=1+2ε/n+(6/n²−4/n)ε²+O_n(ε³).

In particular its left derivative is −2/n and its right derivative is +1/n at every integer n≥2. The ratio dependence is genuinely non-differentiable there; the exact full variational formula is not a smooth interpolation of the reciprocal cases.

## 1. Monotonicity, continuity, and rational approximation

Recall a legitimate D pattern has a fixed finite number of positive type proportions and margins (or convergent real limits), row-one table banks with same fixed margins, equal limiting raw energies e, and type-centered covariance cap≤e.

### 1.1. Monotonicity by adding zero-centered rows

For any such pattern at μ0>1 and μ1>μ0, keep its T columns and append enough rows to achieve M1/T→μ1. Every new row is the original table's row mean mᵀ/M0, the SAME vector over the bank because fixed margins (also sums one). The new per-column margins are m_i M1/M0, so its overall row mean is still m/M0. Thus the added rows have exactly zero centered entries, the old centered row vectors are unchanged, and the entire centered covariance is unchanged exactly. Added raw squared energy in each column is (M1−M0)(m_i/M0)²=O(1/T) for fixed bounded margins. Type proportions and positivity persist. The limit is a legitimate same e pattern at μ1. Taking sup gives D(μ1)≥D(μ0).

### 1.2. Lower semicontinuity from the left

Fix any attainable e at μ0 with finite positive types. For μ1<μ0 close to μ0 put s=μ1/μ0∈(0,1), p=1−s. Keep M rows and expand the number of columns of every fixed type proportionally by factor 1/s, up to vanishing relative integer rounding. The exact type expansion of the unrestricted singleton proof Section 3.3 scales existing columns by s_a=T_a/T_a^+→s, fills all removed mass in each row within that type among new columns of the same scaled margin, then symmetrizes. It preserves all type row totals, produces common new margin per type, resulting per-type raw diagonal liminf≥s³ e and type-covariance upper≤s e. The finite minimum mean row type mass t_*>0 is unchanged.

Take ρ≥p/[p+(1−p)t_*/2], e.g. slightly larger positive ρ with ρ→0 as p→0; let ρ'=ρ(1−t_*/2). The same exact Damp transform multiplies type covariance by (1−ρ)² and keeps raw diagonal at least (1−ρ')² previous. Since (1−ρ)/(1−ρ')≤s, the type cap is at most (1−ρ')² s³ e. Equalize per-type raw energy to this limit by independent within-type row averaging, which preserves all type sums and covariance, exactly as in Section3.4 there. We have a legitimate finite type pattern at μ1 with energy ≥(1−ρ')² s³ e→e as μ1↑μ0. Taking e arbitrarily close to D(μ0) gives liminf_{μ1→μ0 left} D(μ1)≥D(μ0). Right lower semicontinuity already follows from monotonicity.

### 1.3. Upper semicontinuity from the unrestricted finite-type approximation

Suppose μ_j→μ0 and choose attainable pattern energies e_j≥D(μ_j)−1/j. Along a subsequence e_j→L=limsup D(μ_j), bounded by μ_j. Each j has its own finite type data and table sequence; choose ONE sufficiently large actual type-symmetrized table BANK from it so T_j→∞, M_j/T_j−μ_j→0, every diagonal raw energy within 1/j of e_j, and type-covariance block upper ≤e_j+1/j. This diagonal choice is possible because for each fixed j all type energies converge uniformly after exact within-type symmetry and finite type covariance converges. The full centered covariance on these T_j labels is also ≤(e_j+1/j) I: after permutation symmetry it decomposes into the type-constant block and the within-type contrast blocks; every within-type scalar eigenvalue is `raw diagonal−raw same-type off-diagonal`, at most the raw diagonal because all raw entries nonnegative. Thus there is no hidden uncontrolled block even if the number of types grows along j.

This sequence obeys exactly (NearFair) of Section 3 of the unrestricted singleton closure, with limiting energy L and ratio μ0, no uniform bound on margins or types needed. That analytic finite-type approximation proved from these conditions alone that L≤D(μ0), explicitly allowing mean-mass escape via relative geometric bins and tiny discarded count / retained mass ratio. (If L=0 the inequality is trivial.) Therefore D is upper semicontinuous. Together with previous sections it is continuous and nondecreasing. The sup over rational μ'<μ follows immediately by monotonicity and left continuity. The finite rational fragment SDP characterization of finite-fragment-sdp-for-dominated-fair-value.md now covers every real ratio in this precise sense; it still gives no uniform effective rate for the countable supremum.

## 2. Right-hand integer asymptotics

For every μ, E(μ)≤D(μ)≤f(μ). The first is uniform construction; the second follows directly for any finite singleton fair pattern because at least one limiting column margin m_a≤μ and its fair energy≤f(m_a) by the elementary column cap. The exact uniform energy satisfies the Euclidean identity

    E(q+a)=q+a³ E(1/a),    0<a<1, q integer≥1,

by dividing the original uniform recursion by column count cubed, and continuity. For μ=n+ε this gives

    n+ε²−ε³ ≤ n+ε³ floor(1/ε) ≤ E(n+ε)
           ≤D(n+ε)≤n+ε².

Here E(x)≥floor x by placing that many pure rows per column in Euclidean uniform construction. Thus right expansion as claimed.

## 3. Left-hand integer asymptotics: exact second coefficient 4

For μ=n−ε, let a=1−ε and b=ε/(1−ε), so 1/a=1+b. For small ε, the same Euclidean identity and its right-hand expansion from Section2 (for E itself, with integer q=1) yield

    E(n−ε)=n−1+a³ E(1+b),
    1+b²−b³≤E(1+b)≤1+b².

Therefore

    n−3ε+4ε²−3ε³ ≤ E(n−ε) ≤ n−3ε+4ε²−2ε³.            (Lower)

We prove that every genuine fair finite-type pattern, even ignoring the type spectral cap, has energy at most n−3ε+4ε²+O(ε³). This uses the compatibility between almost-unit entries and shared row deficits, rather than any assumption of pure-row templates.

Fix a fair limiting energy e at μ=n−ε. If e<n−3ε, the desired upper is automatic. Otherwise write

    u=n−e,       ε≤u≤3ε,

using the global mass bound e≤μ. Fix 0<ε≤1/32 in the proof. For every type with limiting margin m_a<n put δ_a=n−m_a∈(0,u], since e≤m_a by the individual square≤mass bound. Types with m_a≥n, including arbitrarily high margins, are not assumed concentration-controlled. Define

    d_-=Σ_{m_a<n} π_a δ_a ≥ ε,
    d_2=Σ_{m_a<n} π_a δ_a² ≥ d_-² ≥ ε².                (Mean)

The first follows from exact weighted mean μ (positive margin excess only increases d_-), and the second by Jensen with zero deficits on all other types. All table-bank calculations below are at fixed ε, e, and finite types, followed by T→∞. For exact margins m_{a,T}→m_a, use δ_{a,T}=n−m_{a,T} on these finitely many limiting below-n types for sufficiently large T, with δ_{a,T}→δ_a. Their margins stay positive and δ_{a,T}≤u+o(1); types with limiting margin exactly n need not enter the lower estimates.

### 3.1. Large fragments, good columns and the crude deficit estimate

In EACH actual row-one table call an entry x LARGE if x>1/2; every row then has at most one large entry. All other entries are small. In a column i let L_i be the number of large entries, D_i the sum of their deficits d=1−x∈[0,1/2), and S_i the total small mass. There is the exact identity

    m_i=L_i−D_i+S_i.

A column of a limiting below-n type is called good when L_i≥n, bad otherwise. For a good column D_i≥n−m_i=its δ. For a bad column, since large mass≤n−1, small mass≥1−δ. Each small entry has impurity x−x²≥x/2, so bad-column total impurity≥(1−δ)/2. Denote by p_a a subsequential limit of the bank-averaged fraction of bad columns within below-n type a (pass to a further subsequence for the finitely many types when necessary). Fairness gives that type's limiting mean column impurity m_a−e=u−δ_a. Hence

    p_a ≤ 2(u−δ_a)/(1−δ_a) ≤ 2u/(1−u).                (Bad0)

This is a bound on actual column-pattern events in the true table bank, NOT a claim every individual column has energy e.

### 3.2. Truncated deficit and all small squared energy are sharply controlled

For every good below-n column, choose numbers 0≤d'≤d on its actual large entries so their sum is EXACTLY its δ. This is possible because D_i≥δ (use e.g. a fixed order and truncate the last required amount). On every other large entry put d'=0. Each selected d'≤δ≤u+o(1). In a row containing a large entry 1−d, the remaining total mass is d, so the actual row impurity 1−Σ_entries x² is at least 2d(1−d).

Define the base row impairment contribution 2d'(1−d') on each large row (zero if d'=0), and call its sum B0. For a good column the sum of these base contributions ≥2δ(1−δ), since Σd'=δ and Σ(d')²≤δ². A large row cannot be counted by two columns. Combining Bad0 gives, in the limit of bank averages divided by T,

    B0/T ≥ 2Σ_{below types} π_a δ_a(1−δ_a)(1−p_a)
          ≥2(1−u)[1−2u/(1−u)] d_-
          =2(1−3u)d_-
          ≥2ε−18ε².                                   (Base0)

The last uses u≤3ε and positive 1−3u. The same inequalities with o_T(1) errors hold before the limit. The whole table's average impurity I=M−Σ_entries x² satisfies I/T→μ−e=u−ε≤2ε. Thus the average SURPLUS I−B0, normalized by T, has limsup≤18ε².

Let R be the sum of all uncompensated large-row deficits d−d' in a table (including large rows whose d'=0), and let N0 count rows without any large entry. The difference between actual large-row impurity lower and its base is

    2[d(1−d)−d'(1−d')]=2(d−d')(1−d−d')
                       ≥ (1−2u−o(1))(d−d'),

since d<1/2 and d'≤u+o(1). A row without any large entry has all entries≤1/2, so squared energy≤1/2 and impurity≥1/2. Consequently

    I−B0 ≥ (1−2u−o(1)) R + N0/2.

Taking limits, ε≤1/32 and u≤3ε give

    limsup E_bank[R]/T ≤ 18ε²/(1−2u) ≤23ε²,
    limsup E_bank[N0]/T ≤36ε².

Here and below E_bank denotes only averaging over the actual table mixture, not the Euclidean extremal E(μ).

Now consider the TOTAL squared energy S2 of every small entry in the actual table, including columns of arbitrarily high margins. On a large row small entries have sum d so their square sum≤d²; and

    d²=(d')²+(d−d')(d+d') ≤ (d')²+(1/2+u+o(1))(d−d').

The summed truncated deficit Σ d' is at most (u+o(1))T, because each good below-n column contributes exactly δ≤u+o(1) and all others zero. Thus Σ(d')²≤(u+o(1))²T. On rows without a large entry small square sum≤1 (using this looser bound suffices). We obtain the important quadratic bound

    limsup E_bank[S2]/T
      ≤u²+(1/2+u)·23ε²+36ε²
      ≤64ε².                                          (Small2)

This step explains why it would be too weak to use only independent per-column marginal caps. Most small mass is forced into tiny leftovers of almost-unit entries; rows carrying large leftovers or no large entry have total surplus O(ε²T). We made no concentration assumption on the margins of other types.

### 3.3. Refined bad-event bound uses good columns' own impurity

For each below-n type a, let s_a be a subsequential limit of its average sum of SMALL squared entries in BAD columns, PER TYPE COLUMN (assign zero to good columns for this definition). These nonnegative quantities can be taken along the same subsequence; Small2 gives Σ_below π_a s_a≤64ε².

In a good column, its own large-entry impurity Σ d(1−d) is at least δ(1−δ), since d'≤d≤1/2 and t(1−t) increases on [0,1/2], and Σd'=δ. This column-wise lower is half the base row contribution, not a separate addition to global row impurity. In a bad column, its own small mass≥1−δ, so its small impurity≥1−δ minus its own small squared energy. These two type events are disjoint. Its actual fair average column impurity u−δ_a therefore satisfies

    u−δ_a ≥ (1−p_a) δ_a(1−δ_a)+p_a(1−δ_a)−s_a,
    p_a(1−δ_a)² ≤ u−2δ_a+δ_a²+s_a.                   (Bad1)

The refined factor is crucial: it subtracts impurity already necessarily spent on good columns, and accounts for actual squared energy of bad-column fragments through Small2.

Let L=Σ_below π_a δ_a p_a be the expected below-n deficit lost to bad column patterns. For 0≤δ≤u≤3/32, the elementary estimates

    (1−δ)^−2≤2,  |(1−δ)^−2−1|≤3δ,  |u−2δ|≤u

give

    δ(u−2δ+δ²)/(1−δ)²
      ≤ δ(u−2δ) +3δ²u+2δ³
      ≤ δ(u−2δ)+5u³.

Multiply Bad1 by δ_a/(1−δ_a)² and average over types. Since Σ π≤1 on the subset, and Σπ_a s_a≤64ε²,

    L ≤ u d_-−2d_2 +5u³+2u·64ε²
      ≤ u d_-−2d_2+600ε³.                            (Lost)

No uniform bound on number of types or above-n margins enters these constants. The weighted error bound only uses u=Oε and actual global Small2.

Finally the base row impurity again gives

    u−ε ≥ 2Σ_below π_a δ_a(1−δ_a)(1−p_a)
         ≥2(d_-−L−d_2)
         ≥2[(1−u)d_-+d_2−600ε³]
         ≥2[(1−u)ε+ε²−600ε³],

using Mean and positive 1−u. Rearranging,

    u(1+2ε) ≥ 3ε+2ε²−1200ε³,
    u ≥ 3ε−4ε²−1200ε³,

where (3ε+2ε²)/(1+2ε)=3ε−4ε²+8ε³/(1+2ε). Thus every attainable e satisfies

    e≤n−3ε+4ε²+1200ε³.

The case e<n−3ε is automatic, and the argument above applies to all other candidates. All limiting inequalities were for arbitrary fixed finite type banks with the actual fixed-marginal fair energy; the constants are independent of types and n, so taking the supremum is valid. Combining with (Lower) proves D(n−ε)=n−3ε+4ε²+O(ε³).

The uniform Euclidean formula is thus sharp through quadratic order on BOTH sides of every integer, even though it has genuine nonuniform counterexamples at interior fractional ratios. Indeed 0≤D−E=O(ε³) on both sides. It is a new natural structural law, not a full equality D=E between integers.

## 4. Actual geometric cusp

The exact unrestricted proportional value C(μ)=μ/D(μ) is valid for each real ratio and every fixed h. At μ=n integer, D(n)=n. Substitute the two expansions:

    C(n+ε)= (n+ε)/(n+ε²+O(ε³))
           =1+ε/n−ε²/n+O_n(ε³),
    C(n−ε)= (n−ε)/(n−3ε+4ε²+O(ε³))
           =1+2ε/n+(6/n²−4/n)ε²+O_n(ε³).

Thus the left slope of C as a function of μ is −2/n, right slope +1/n, with exact asymmetric quadratic corrections as well. This is the proportional limit K→∞ FIRST at fixed μ, followed by μ→n; no joint K,ε convergence rate or cubic coefficient is asserted.
