# Exact leading coefficient in the two-type primary architecture; mixed-tail transport lower for unrestricted D

The sharp 3/2 gap theorem at every right-hand reciprocal a0=1/n is already proved in reciprocal-right-sharp-three-halves-gap.md. The present independent refinement gives an explicit optimal coefficient within a natural two-type primary architecture, allowing ANY physical tail fragmentation and arrangement, and a new quantitative lower constant for the unrestricted invariant. It does NOT assert this coefficient is unrestricted; extra types can potentially improve it.

Let q≥1, n≥2, a0=1/n. Define

    c=2a0(n−1), C0=a0(1−a0),
    L_n=(1−1/(2n)) sqrt(n−1)/n.

Then for the unrestricted true invariant,

    liminf_(δ↓0) [D(q+a0+δ)−E(q+a0+δ)]/δ^(3/2) ≥ L_n.

The same number is the EXACT SUPREME asymptotic coefficient for the two-type architecture below, including arbitrary real tail rows and row fragmentation. The constants involved in the lower can be taken uniform over q≥1 with fixed n.

## 1. Architecture to which the coefficient upper applies

For a fixed small δ, take two types of proportions 1−p and p, 0<p<1/n. Every low column has residual margin r_L=a0+d with d≥0. Every high column has residual margin r_H=z+H, where z=a0−(n−1)d≥0 and H≥0.

Every column has q actual pure unit rows and one residual primary. There are pT mixed primary rows each with one distinct high primary z and n−1 distinct low primaries a0+d. All remaining low columns, count (1−np)T, have primary a0, in all-low rows of n equal entries. Thus every primary row sums to one. Residual mass after primaries is H per high column, d per low column in an all-low primary row, and zero per low column in a mixed primary row. Allocate ALL these tails in separate actual row-one tail rows, with arbitrary mixtures of low and high and arbitrary fragmentation into nonnegative entries. There are δT tail rows, necessarily

    δ=pH+(1−np)d.

We allow any mixtures over such actual tables with the same margins, role assignment randomized within types, and common type-average full raw energy q+e. Require the same true spectral covariance cap as the original invariant. No claim that arbitrary real competitors must have this architecture is made.

## 2. Upper on exact asymptotic coefficient in this architecture

A low column has residual energy (a0+d)² in a mixed primary row, or at most a0²+d² in an all-low primary row plus its tail. Hence

    g:=e−a0² ≤ c p d/(1−p)+d².                           (Low)

If e<a0² the desired upper on D−E contribution is immediate; otherwise the high-column average tail squares S obeys

    e=z²+S,    S≤H²,
    H²≥e−z² ≥2a0(n−1)d−(n−1)²d² ≥ a0(n−1)d,

using z≥0, i.e. (n−1)d≤a0. In particular d≤H²/[a0(n−1)].

Consider any sequence δ→0 where g/δ^(3/2) has a strictly positive limsup. We may take a subsequence realizing that limsup (finite by the global sharp upper). Then the following scaling is forced.

- If p stays bounded away from zero, H≤δ/p=O(δ), so d=O(δ²), and (Low) gives g=O(δ²), since p<1/n≤1/2. Thus p→0 along every nonvanishing subsequence, and d≤δ/(1−np)=O(δ).
- If H/√δ→∞, p≤δ/H and d=O(δ) give g=O(δ²/H+δ²)=o(δ^(3/2)).
- If H/√δ→0, d≤C H² gives g≤C(p H²+H⁴)≤C(δ H+H⁴)=o(δ^(3/2)).
- Thus H=Θ(√δ). Upper p≤δ/H gives p=O(√δ); if p/√δ→0 or d/δ→0 then (Low) makes g=o(δ^(3/2)). We can therefore pass to a further subsequence with

    p/√δ→P>0, H/√δ→h>0, d/δ→D0>0,
    P h+D0=1.

The high energy inequality gives h²≥c D0, since d²=o(δ).

Now use actual high-type row mass Y_H. Its squares over full pure and primary rows contribute exactly qp+p z² per T. On the δT tail rows the total actual high mass is pH T. By Cauchy–Schwarz, even allowing arbitrary tail arrangements and table mixing,

    B_HH ≥ q p+p z²+(pH)²/δ.

The covariance comparator for the high indicator gives

    0≤F_HH=(p(q+r_H))²/(q+a)+(q+e)p(1−p)−B_HH,

therefore

    (pH)²/δ ≤ p(e−z²)+p²[(q+r_H)²/(q+a)−q−e].

On the nonvanishing subsequence, p(e−z²)≤pH²=O(δ^(3/2)); the bracket tends to C0 uniformly over q≥1, by the exact identity (q+r_H)²/(q+a)=q+2r_H−a+(r_H−a)²/(q+a). Divide by p²=Θ(δ) to obtain h²≤C0. Consequently

    0<D0≤C0/c=1/(2n),
    limsup g/δ^(3/2)≤c P D0
                     =c (1−D0)D0/h
                     ≤sqrt(c)(1−D0)sqrt(D0).

The last function is increasing for D0<1/3, and 1/(2n)≤1/4. Its maximum on this interval is exactly L_n. This proves the sharp architecture upper, since E(q+a)≥q+a0². The scaling proof covers arbitrary zero/vanishing subsequences, not only assumed p~√δ.

## 3. True mixed-tail construction approaching the coefficient

Fix rational parameters β∈(0,1), ℓ0>0 with

    0<1−β<1/(2n),
    c(1−β)<ℓ0 β²<min{2c(1−β), C0}.

The strict interval is nonempty because c(1−β)<C0. For each large integer k choose positive integer ℓ nearest ℓ0 k² and define

    p=k/(ℓ+n k),    H=β/k,    d=(1−β)/ℓ,
    z=a0−(n−1)d,    δ=p/k=1/(ℓ+n k).

All these quantities rational; p<1/n and z>0. Note the exact mass balance

    (1−np)/ℓ=p/k=δ,
    pH+(1−np)d=δ [kH+ℓ d]=δ.

Build exactly the primary rows of section 1 with width T sufficiently divisible to ensure pT divisible by 2k and (1−np)T divisible by ℓ and n. Each low tail column in an all-low primary row contributes exactly one piece d. Each tail row contains ℓ such low fragments; hence its total low mass is ℓ d=1−β, and there are exactly δT such rows.

Build two variants for the high tails, then combine their rows with the previously constructed low tail rows by one-to-one matching:

- Variant U: partition all high columns into groups of k. Each group contributes k unsplit high tails H, with total mass kH=β. Number of groups pT/k=δT.
- Variant S: do two separate passes over all high columns, each pass partitioning into groups of 2k. In each group contribute H/2 from each distinct column, again total mass β. Total number of groups is pT/k=δT.

The two passes occupy different actual rows. Match either bank of high-tail groups with the fixed low-tail groups to form actual row-one tail rows. No repeated column cells, all margins and row counts exactly correct. Every tail row in BOTH variants has high-type total mass exactly β, in contrast to the pure-high-type tail rows of the earlier theorem.

Low residual energy in both variants is exactly

    e_L=a0²+d²+c p d/(1−p).

The high residual energies are z²+H² and z²+H²/2. Since

    k² d→(1−β)/ℓ0,   k² H²→β²,
    k²(e_L−a0²)→0,

the strict parameter inequalities imply the high unsplit energy exceeds e_L and the split energy is below e_L for every sufficiently large k. Choose their exact rational mixing weight giving high energy equality, randomizing within each column type as usual. All low/high type raw energies are now q+e with e=e_L, all actual bank margins and row sums identical across variants.

## 4. True PSD and limiting coefficient

The high-indicator full Gram is

    B_HH=q p+p z²+δ β²,

exact and identical in both variants. Thus the covariance deficit is

    F_HH=p(e−z²)+p² C−δ β²,
    C=(q+r_H)²/(q+a)−q−e → C0.

As before p(e−z²)≥0; and p²/δ=p k→1/ℓ0. Hence F_HH>0 for all large k by ℓ0 β²<C0. This is uniform over q≥1, because the exact rational expression for C has a uniform limit. The full 2×2 covariance deficit annihilates constants and is therefore PSD. These are actual mixed-row physical banks, not hypothetical covariance arrays.

Furthermore

    δ∼1/(ℓ0 k²),    p/√δ→1/sqrt(ℓ0),    d/δ→1−β,

so their energy gain satisfies

    (e−a0²)/δ^(3/2) → c(1−β)/sqrt(ℓ0).

The original Euclidean baseline has E(a0+δ)−a0²=O_n(δ²) by the exact two-step Euclidean recursion (previous sharp theorem). Thus the same limit is the normalized gap lower on these true banks.

The δ sequence need not be strictly monotone by arbitrary rounding, but ℓ nearest ℓ0 k² makes δ=1/(ℓ+n k) eventually strictly decreasing, with adjacent ratio→1. For an arbitrary real sufficiently small δ choose k with δ_k≤δ<δ_(k−1). Then δ_k/δ→1 uniformly as δ→0, and monotonic D plus the Euclidean baseline Oδ² transfers the same coefficient lower to the full real liminf. Finally let rational β approach 1−1/(2n) from above and ℓ0 approach c(1−β)/β² from above, within the strict interval. The coefficient tends to

    c(1−β)β/sqrt(c(1−β))
      → (1−1/(2n))sqrt(c/(2n)) = L_n.

No exchange of equality-boundary parameters with k is needed: each fixed strict choice has a legitimate all-k sequence and lower liminf, then take the supremum of their limit constants. Combining this construction with section 2 shows the two-type primary architecture's exact leading coefficient, with supremum reached in the asymptotic boundary of these parameter choices.

## 5. Interpretation and limitation

The upper exploits a true second-moment Jensen bound across the entire tail reservoir, not simply a count of high-only rows. A uniform high mass β per tail row attains Jensen's lower exact Gram entry while retaining maximal high-tail square energy. The resulting optimum coefficient differs from that of an architecture forced to put all high tails in separate high-only rows. The full unrestricted optimum may exploit nonuniform low types and allocate spectral slack between rare high tail concentration and preferential low-neighbor coupling; no unrestricted constant equality is claimed here. The rigorous conclusion is the exact coefficient of this precisely stated two-type architecture and the unrestricted full-real lower bound L_n.
