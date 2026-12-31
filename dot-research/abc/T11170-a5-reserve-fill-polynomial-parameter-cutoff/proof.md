# Reserve-fill theorem: polynomial parameter cutoffs for the unrestricted A5 transport invariant

The exact unrestricted value theorem gives C(μ)=μ/D(μ). The previous effective approximation (effective-finite-sdp-approximation-of-A5.md) supplied a finite but enormous cutoff via a mass-threshold ladder and a common lcm grid. This independent supplement greatly simplifies the finite-type approximation and improves every numerical parameter bound to POLYNOMIAL in 1/ε for fixed rational μ. The actual number/dimension of fragment SDPs can still grow enormously; this is not a polynomial-time approximation scheme.

The new key operation is a real type-aware reserve fill: discard a small fraction of original score columns, keep their row mass as a reserve, optionally shrink retained scores slightly, and distribute the reserve to restored columns with precisely controlled type totals. The resulting type covariance upper and individual energy lower scale by the SAME factor. There is no need for a discarded-count / smallest-type-mass ratio or an extra type damping to repair the ratio at this stage.

## 1. Exact reserve-fill representation lemma

Take any true nonnegative row-one M×T table bank with the SAME fixed column margins m_i, centered covariance H (bank average), and group a subset of retained columns into k types I_a of counts n_a. Other columns will be dropped as score columns. Let T0=Σ n_a≤T. Choose enlarged type counts n_a^+≥n_a summing to some target total T^+ (we will use T^+=T in the main theorem). Define s_a=n_a/n_a^+ and π_a^+=n_a^+/T^+, and let mean retained margin in type a be `bar m_a=n_a^−1 Σ_{i∈I_a}m_i`. Put

    M_A = Σ retained m_i,
    L = M−α M_A >0,     0<α<1,
    target m_a^+ = α s_a bar m_a + L/T^+.

Inject the retained columns into their enlarged types, setting all other/new columns to zero. For each retained original column i∈I_a give it addition margin h_i=m_a^+−α m_i, and for each new/zero column of type a set h_i=m_a^+. Assume h_i≥0 for every label (the next section enforces this uniformly). Then

    Σ_i h_i = M−α M_A=L,
    Σ_{i∈type a} h_i=n_a^+ L/T^+=π_a^+ L.

For EVERY actual table V, form V_A^padded by retaining its actual columns and zeroing added positions. For each row j, its reserve is `l_j=1−α Σ_{i retained} V_{ji}≥1−α>0`. Define

    Y_{ji} = α (V_A^padded)_{ji} + l_j h_i/L.            (Reserve)

This is a true nonnegative row-one table: row addition sums l_j, fixed total reserve Σ_j l_j=L, every column margin exactly m_a^+ inside its assigned enlarged type. The addition weights h_i/L are fixed across the bank. No random expectation substitutes for row feasibility.

### 1.1. Exact finite type-centered covariance map

Write a_j∈R^k for old retained type row totals, centered over the SAME M rows (even if the retained subtable does not have row sum one). Let b_j=a_j−a_mean. The enlarged type total in row j is

    a_j^+ = α a_j + π^+ l_j,
    b_j^+ = α (I−π^+ 1ᵀ) b_j,

using l_j=1−α 1ᵀ a_j and the exact type reserve fraction π_a^+. Let N=diag(n_a), N^+=diag(n_a^+), v^+=√π^+, and P^+=I−v^+ (v^+)ᵀ. The old normalized type covariance K_A on k coordinates is the compression of the original H to the k orthonormal retained type indicator columns 1_{I_a}/√n_a. In particular if H≼e I then K_A≼e I; it need not annihilate a constant direction because the retained rows are not row-one. Centering is legitimate since these exact old row-type means are computed using the same full M rows.

The new normalized type row vector map is precisely

    α (N^+)^−1/2 (I−π^+1ᵀ) N^1/2
      = α P^+ diag(√s_a).

Indeed (N^+)^−1/2 π^+ 1ᵀ (N^+)^1/2 = v^+(v^+)ᵀ. Thus the new type-centered covariance is EXACTLY

    K^+ = α² P^+ diag(√s_a) K_A diag(√s_a) P^+.          (Map)

It is PSD with correct null direction v^+, and if H≼e I,

    K^+ ≼ α² (max_a s_a)e P^+.

This is not a bound using old type covariance only after an unjustified constant projection: it uses the true principal compression of the FULL centered old H.

### 1.2. Diagonal energy

All added entries l_j h_i/L are nonnegative. Therefore the new raw energy of every retained column is at least α² times its original energy. Upon symmetrizing within each enlarged type (fixed new margins), its type-average raw diagonal is at least s_a α² times the mean original retained-column energy in that type. If all original diagonal energies uniformly tend to e, H≼(e+o(1))I, and all s_a→the SAME s>0, then

    liminf type diagonals≥α² s e,
    limiting type covariance cap≤α² s e.

Thus there is no relative spectral versus diagonal loss. With finitely many positive-density types, independent within-type row averaging brings each raw diagonal down exactly to the common limiting energy α²s e while preserving its row type masses, fixed margins and type covariance. Its minimal diagonal under complete within-type averaging is ≤M/(n_a^+)²=o(1) and the energy interpolates continuously as proved in the earlier closure. If required, use at finite T the common target min(α²s e, minimum current type diagonal), tending to α²s e. This creates a genuine dominated-fair limit.

## 2. One-stage finite-type approximation with polynomial quantitative bounds

This lemma works for ANY actual sequence of row-one banks satisfying the NearFair condition imported from the geometry-to-Perron projection theorem:

    M/T→μ>1,
    every raw diagonal energy=e+o(1) uniformly,
    full H≼(e+o(1)) I,

with fixed real column margins within each bank, e≥1/2. It also applies directly to any attainable finite-type pattern after type symmetrization, since each within-type contrast scalar is at most the raw diagonal (nonnegative raw off-diagonal) and the type block is bounded by e+o(1). Original margins need not be uniformly bounded and their empirical first moment may escape at infinity; the construction explicitly permits it. This supplies an alternative shorter finite-type reduction from NearFair and in particular strengthens the previous effective cutoff.

Fix small rational 0<ρ<1/100, and put α=1−ρ. For fixed μ choose a bounded mean upper U_μ≥μ+1 (rational if μ real); pick an upper margin cutoff U with

    U_μ/ρ ≤ U ≤ 2U_μ/ρ+2.

If using arbitrary NearFair sequences with limiting margin measure, choose U avoiding its atoms (possible within this open range). When starting from a fixed finite-type pattern simply use an integer cutoff and group by its limiting margins; finite margins converging to a boundary cause only o(1) errors and no change of assigned groups. For quantitative rational μ computations use U_μ=μ+1 and integer U=ceil(U_μ/ρ)+1.

Take bins on [1/4,U] with ratio 1+δ,

    δ=ρ/(100U),

truncating the final bin at U. For arbitrary NearFair sequences choose a geometric phase in (1/4,1/3) avoiding all atoms at internal boundaries if desired; there is no issue at lower boundary because every margin≥e−o(1)≥1/2−o(1). Use a numerical upper bound J on number of bins, e.g. 2+ceil(log(4U)/log(1+δ)), or just count geometric powers starting at 1/4. The lower-bin widths are at most δ U and all retained margins ≤U. Define

    ζ=ρ/(100 J U).

For fixed finite-type input, group its limiting margins exactly into these finitely many bins. Each bin has a definite limiting column fraction p_a and mean; actual type counters/margins converge. For general NearFair sequences, first pass to a weak empirical margin limit (tight since mean bounded), then all these bounded bins have convergent proportions and margin first moments by null boundaries. This is an ordinary compact subsequence, not an assumption of total first-moment convergence. Tail count does converge because bounded-bin complement's count is 1−their sum; tail mass itself is not required to converge separately.

DISCARD all tail columns m>U and all low-frequency bounded bins with limiting column fraction p_a<ζ. (For fixed-type input group by limiting margins, so any finite threshold discrepancy is o(1).) The retained types are the remaining bins, all with limiting proportions p_a≥ζ. Let p_tail, p_low be the limiting discarded fractions, p=p_tail+p_low, s=1−p. Then

    p_tail≤μ/U≤ρ,
    p_low≤J ζ=ρ/(100U),
    p≤2ρ,   s≥1−2ρ.                                  (Count)

No tiny-mass threshold ladder. Even if the far columns contain substantial mass, their actual total discarded margin is at least U times their count. Crucially we do not throw away that mass: it is the row reserve L in the lemma.

### 2.1. Choose enlarged type counts and prove EVERY h_i is nonnegative

Set target total T^+=T (original ratio preserved exactly at each finite table count). If T0 retained columns, expand type counts proportionally to fill all T−T0 available positions, by rounding in integers. Explicitly choose n_a^+≥n_a with sum T, additional counts within O(1) of `(T−T0)n_a/T0` (round down and distribute remainder). Since k≤J fixed for any prescribed tolerance, and each n_a≥(ζ−o(1))T, all s_a=n_a/n_a^+→s, π_a^+→p_a/s≥ζ. If discarded count vanishes p=0, these same proportions have s_a→1; no exceptional division by a small type.

Apply reserve lemma with these counts, using exact retained mean margin `bar m_a`. Let M_D=M−M_A be the true discarded margin total. Then

    L/T = M_D/T + ρ M_A/T
         ≥ U p_tail + ρ M_A/T − o(1).

The bound allows *mass escape*: actual discarded far mass is at least U times actual far count, and any low-bin discarded mass only helps. Also M_A/T≥(1−p)(1/2−o(1))≥1/3 for large T by Count, since all original margins≥raw energy≥e−o(1).

For any retained i of type a, using exact h_i=m_a^+−αm_i,

    h_i = L/T−α[(1−s_a)bar m_a+(m_i−bar m_a)].

Here bar m_a≤U+o(1), (1−s_a)=p+o(1), and m_i−bar m_a≤δ U+o(1) (bounded-bin width; sign may be negative, which only helps). Therefore

    h_i ≥ U p_tail + ρ/3 − (p_tail+p_low) U − δ U − o(1)
         ≥ ρ/3 − ρ/100 − ρ/100 − o(1)
         > ρ/4                                             (Positivity)

for all sufficiently large T. The o(1) is uniform over retained columns because finitely many fixed bins, bounded margins, and common s_a convergence. Added/new columns of any type have h_i=m_a^+>0 directly. The use of α≤1 in the negative term is legitimate even if m_i−bar m_a is negative: upper bound its entire bracket by pU+δU+o(1), a nonnegative quantity, so α times that bracket cannot exceed the same upper bound.

This is the key uniform reserve estimate: discarded tail mass compensates the count expansion loss associated with the tail, and only the tiny bounded-bin count loss and bin width require the chosen common score shrink. No minimum type *mass* penalty appears.

### 2.2. Obtain a true finite dominated-fair pattern with polynomial data bounds

By the exact Reserve transform and Map, enlarged type covariance cap≤α² s e in limit and every type diagonal liminf≥α²s e. Independently smooth within type to obtain the same common limiting energy

    e1=α²s e ≥ e−4 μρ.                                (Energy)

Indeed (1−ρ)^2(1−p)≥1−2ρ−p≥1−4ρ and e≤μ. The exact fixed margins in the resulting tables equal m_a^+=α s_a bar m_a+L/T, which converge along a further subsequence: retained counts/means converge, M/T→μ, and M_A/T converges because retained bins are bounded finite. All enlarged type proportions converge positive. Their limit margins are ≥α s e's column mass lower ≥α s/2≥1/4 (or simply original retained mean≥1/2), and ≤U+μ+1 for dimensions sufficiently large, with exact mean μ. Within-type smoothing preserves them. Thus this is a legitimate finite-type dominated-fair limit at the SAME μ.

For explicit uniform bounds take

    K0=J,
    π0=ζ/2,
    m0=1/8,
    B0=2(U+μ+1).

The output type count≤K0, proportions≥2π0, margins≥2m0 and ≤B0, energy e1≥1/4 for original e≥1/2. All depend on μ,ρ alone. For fixed μ, as ρ→0,

    U=O_μ(1/ρ),
    δ=Θ_μ(ρ²),
    J=O_μ(ρ^−2 log(2/ρ)),
    π0^−1=O_μ(ρ^−4 log(2/ρ)),
    B0=O_μ(ρ^−1).

These are POLYNOMIAL numerical bounds (logs may be absorbed into powers), much smaller than the earlier exponential threshold ladder. The argument also gives a shorter alternative proof of the unrestricted NearFair→finite-type lower with no tightness of first moments or quantitative type-mass ratio.

## 3. Polynomial parameter cutoffs for the exact SDP approximation

Now specialize to FIXED rational μ>1 and rational accuracy 0<ε<1/4. Choose ρ=ε/[100(μ+1)], numerical U/J/ζ as above, using the original fixed finite-type input rather than a weak-limit phase. Compress any attainable e≥1/2 into the polynomially bounded pattern at cost ≤4μρ by Section2.

Apply Sections2–3 of effective-finite-sdp-approximation-of-A5.md with THESE new constants K0,π0,m0,B0 (the rationalization/strict gap proof there depends only on those numerical bounds and not on the old ladder). For clarity:
- arbitrary positive bounded type proportions/margins can be rationally approximated with common proportion denominator N_π and first k−1 margin denominator P, adjusting the final margin to make mean exactly μ;
- actual type count changes/row-one mass repair have uniform diagonal and type covariance loss ≤L_stab η, with L_stab an explicit polynomial expression in K0,B0,μ,π0^−1;
- minimum new mean row-type mass t_*≥π0 m0/μ (inverse polynomial), so a small extra damping σ=ρ produces strict gap g=σ t_*/8 after choosing η≤σ t_*/(32L_stab), also inverse polynomial;
- exact margin denominators N_π, P and P n_last are polynomial in 1/ρ (fixed μ denominator); the explicit grid rounding threshold d0=ceil(max{64K0 B/(π0g),16B/g,16B,1}) is polynomial too;
- strict damping/grid adjustment loses at most 2μρ+L_stabη, so combined energy loss from the original e is ≤7(μ+1)ρ<ε/10. Conditional unit-slot alternatives preserve type-row covariance and attain the common target exactly as in the finite fragment theorem.

One further bound improvement: do NOT use a common lcm across every candidate's possible final margin denominator. For each individual candidate (π_a'=n_a/N_π, first margins multiples 1/P), the last denominator divides P n_last. Its own compatible grid can be chosen

    d_candidate = P n_last · ceil[d0/(P n_last)].

This is ≥d0, compatible with ALL that candidate's exact margins, and

    d_candidate ≤ d0 + P N_π,

also polynomial in 1/ρ. The finite family already enumerates and solves each candidate separately, so no universal common grid denominator is needed.

Consequently for every FIXED rational μ and ε there is an explicit FINITE family of rational fragment SDPs whose maximum lies in [D(μ)−ε/2,D(μ)], now with every parameter bound k, max margin, inverse min proportion, proportion denominator, margin denominator and d bounded by some polynomial in 1/ε (constants/exponents can depend on fixed μ; log factors absorbed). Exact rational real-algebraic feasibility and bisection give the same computability conclusion as before. However the number of rational type choices and fragment patterns is not polynomial in these parameters, and we make NO claim of polynomial time, a PTAS, or a practically efficient optimizer.

This polynomial statement is for fixed rational μ (its denominator enters P). The reserve transformation and bounded-type compression themselves work for ANY real μ>1. The earlier monotonicity/continuity plus rational approximation already make D computable for computable real ratios; a uniform bound in finite representations of all arbitrary reals is not asserted.