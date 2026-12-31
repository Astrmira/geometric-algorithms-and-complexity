# Removing all source-radius aspect dependence by grazing-band localization

The assumptions and true external λ-sink semantics are those of proof.md (bounded convex parameter domain D⊂R^k, diameter L, supplied C² unit-direction chart u, derivative bounds M,K, arbitrary actual finite stock in R^d and arbitrary subset A⊂D of allowed parameters). Write κ=1/λ and δ=1−κ². There is no bound on the stock's radius aspect or number of occupied shells. The total stock is finite; zero available sites and empty query support are trivial.

## Theorem 2. Aspect-free chart degree

For M>0 and L>0, put

    J=floor(log₂(1/sqrtδ)),      C=sqrt(1+K/(8M²)).

There exists a set of actual original outgoing neighbors with the external λ-sink property on the entire supplied chart support, with

    degree ≤ 3 (J+1) [5 C (2+8 sqrt(k) L M)]^k δ^(−k/2).

Thus for each fixed supplied C² chart, even if every original physical radius is allowed to differ arbitrarily,

    worst degree = O_{chart,k}(δ^(−k/2) log(2/δ)).

It is independent of ambient dimension, linear span, stock cardinality, minimum original distance, and radius aspect. On a regular full-rank chart patch the unit-site construction in proof.md still gives Ω(δ^(−k/2)) when full rays are allowed, so at most a logarithmic factor remains. No claim is made that the logarithm is needed. If M=0 or L=0 the chart direction is constant and one actual maximal-support site suffices.

### 1. True geometric grazing band, not a stock aspect bucket

For an actual bad query in direction u(x) represented by an inverted actual target w, put r=||w|| and c=u(x)·w/r. The actual bad-ray inequality proved in proof.md gives c>sqrtδ, c≤1, and upper threshold

    g_w(x)≤u(x)·w−δr/(4c).

Split c into the disjoint dyadic bands [γ,2γ) for γ=2^j sqrtδ, j=0,...,J. The last interval includes c=1 if necessary, because its upper endpoint is >1 unless 1 is its lower endpoint (then it still includes 1). This also covers δ large, where there may be a single band. Every actual bad target is in exactly one such band at its actual query parameter.

This classification controls angular grazing rather than radius. The key is that for a given angular band, all eligible radii that can matter in a small parameter cell are automatically comparable.

### 2. Parameter cells and actual largest-radius domination

Fix γ. Partition R^k into axis-parallel cubes of side γ/(8 M sqrt(k)), assigning any boundary points uniquely if desired. Each intersecting cell D₀=D∩cube is convex (closed or half-open), with diameter

    ell≤min(L, γ/(8M)).

The chart is M-Lipschitz along D's convex chords by integration of Du, so any two directions from the cell have chord distance ≤γ/8. Since each coordinate extent of D is at most L, the number of cubes meeting it is bounded by

    (2+8 sqrt(k) LM/γ)^k.

Fix a cell. Let W_γ be the actual finite set of inverted stock sites with c=u(x)·w/||w|| in this band at some allowed parameter x in the cell. If empty this cell/band requires nothing. No claim that such sites already have a bad query is needed; the eligible set may be larger. For each w in W_γ, at every allowed parameter y in the same cell (and indeed every point in the cell), the chord estimate gives

    7γ/8 ≤ u(y)·w/||w|| ≤ 17γ/8.

In particular all these scores are strictly positive. Choose an actual eligible site w* with largest norm R*=||w*|| (tie arbitrary) and keep it. For each other eligible w with ||w||≤R*/3, at every allowed parameter in the cell,

    score(w*)≥7γ R*/8 > 17γ R*/24 ≥ score(w).

Thus whenever such a low-radius w makes an actual query truly bad, w* strictly improves that query. This domination holds across the entire cell, not merely at each eligible site's own parameter. No lower bound on the global smallest radius is used.

All remaining eligible sites lie in (R*/3,R*]. Group them into TWO intervals, for instance rings with R=R*/3 and R=2R*/3, intersected with that finite remaining set. Their upper edges are 2R*/3 and 4R*/3, covering R* exactly. A nonempty ring's actual bad target, at a parameter where its own c belongs to the band, has threshold slack

    score−g_w≥δ||w||/(4c)≥δR/(8γ).

It therefore suffices to preserve the ring support maximum over ALL allowed parameters in this cell to additive error η=δR/(8γ), whether or not other ring targets are themselves in the same band at that parameter. No badness requirement is imposed on the selected site itself; only original strict progress is required.

### 3. Minty approximation on the remaining comparable shell cells

Apply the general additive convex-support approximation lemma from proof.md to the cell, with domain diameter ell, gradient bound G=2R(M+K ell), and the stronger band-sensitive tolerance η=δR/(8γ). The ring then needs at most

    [1+2 sqrt(2 ell G/η)]^k
      = [1+8 sqrt(2γ ell(M+K ell)/δ)]^k
      ≤ [1+4(γ/sqrtδ) sqrt(1+Kγ/(8M²))]^k
      ≤ [5 C γ/sqrtδ]^k

actual sites. The inequalities use ell≤γ/(8M) and γ≥sqrtδ. A singleton parameter cell can be handled directly with one actual maximal site, also within this bound. Including the largest-radius dominator and two rings gives ≤3[5Cγ/sqrtδ]^k per nonempty cell. Multiplying by the number of cells gives, for this band,

    ≤3 [5C(2γ+8 sqrt(k) LM)]^k δ^(−k/2)
    ≤3 [5C(2+8 sqrt(k) LM)]^k δ^(−k/2).

Summing the J+1 bands, and taking the union of selected actual sites, proves the aspect-free bound. Any actual bad query belongs to some cell and its bad target to some band; its small-radius case is covered by a dominator, and its other case by the exact ring additive approximation. Thus a strict improving physical neighbor always exists.

This proof permits a useful more localized expression before replacing γ or ell by 1 or the full cell width:

    sum over bands and nonempty cells of
      1 + 2[1+8 sqrt(2γ ell_cell (M+K ell_cell)/δ)]^k.

Actual parameter-support coverage by cells, rather than volume of a guessed distribution, can be used to restrict the number of nonempty cells. It is also legitimate to take the minimum with the bounded-radius Minty theorem, the earlier subspace-fold/arc bounds where applicable, or the 1-neighbor-per-direction finite-support bound. For a supplied finite workload, the eligible sets are exact finite score tests and the Minty separation loop is a finite scan. For a continuous black-box chart, determining all eligible sets or locating violating parameters requires an appropriate oracle; the theorem is existential in general and does not assert a generic efficient continuous solver.

## Theorem 3. Robust actual direction tube around a nonlinear chart

The actual allowed directions need not lie exactly on the supplied chart. Let Ω be any set of unit directions such that for each v∈Ω there is some x∈A⊂D with

    ||v−u(x)|| ≤ ε,          0≤ε≤δ/64.

All allowed query radii on Ω are as before; Ω may be finite, thick, or an arbitrary subset of this closed chord tube. The same exponent, with the following explicitly adjusted chart constant, holds:

    degree ≤ 3 (J+1) [5 C' (2+16 sqrt(k) LM)]^k δ^(−k/2),
    C'=sqrt(1+K/(16M²)).

This is true strict external λ-sink coverage for the actual tube, not preservation of the chart-projected query's path nor an exact nearest-neighbor rank statement.

Proof: for each band γ, use parameter cubes of side γ/(16M sqrt k), so chart diameter ≤γ/16. Associate to a cell every actual v∈Ω that lies within ε of some supplied allowed chart parameter inside the cell. Cell associations may overlap; their union covers Ω. Two such actual directions differ by at most γ/16+2ε≤γ/8, since ε≤δ/64≤γ/32. Classify the actual bad target's c=v·w/||w|| in the original band, and use W_γ defined by membership at some such ACTUAL cell-associated direction, not by the approximating chart's angle. The largest-radius domination proof from Section 2 uses only the actual direction diameter bound and remains valid verbatim on actual tube directions.

For the other two comparable rings, select actual sites by approximating their chart support envelopes over allowed parameters of that cell to η/2=δR/(16γ), in place of η. Consider an actual direction v and one chart representative u(x) with ||v−u(x)||≤ε in the cell. For any target w in its ring, the selected site w' attaining the approximate chart score obeys

    v·w' ≥ u(x)·w'−ε||w'||
         ≥ u(x)·w−η/2−ε||w'||
         ≥ v·w−η/2−ε(||w||+||w'||)
         ≥ v·w−η/2−4Rε
         ≥ v·w−η.

The last inequality uses ε≤δ/(64γ), implied by the uniform ε≤δ/64 since γ≤1. This preserves the original actual bad query's strict threshold slack, so w' really improves the physical query. The Minty support count now yields, using ell≤γ/(16M),

    [1+2 sqrt(2 ell * 2R(M+K ell)/(δR/(16γ)))]^k
      ≤ [1+4(γ/sqrtδ) sqrt(1+Kγ/(16M²))]^k
      ≤ [5 C' γ/sqrtδ]^k.

Cube counting and band summation now give the stated constants. If M=0 or L=0, the tube has direction chord diameter ≤2ε≤1−κ; the exact direction-cover lemma in query-direction-arc-law.md gives one actual site suffices (choose maximal infimum support over actual Ω; strict actual badness ensures its progress). Empty support remains trivial.

One may replace the uniform tube ε by any band-specific certified radius obeying ε_γ≤min(γ/32,δ/(64γ)) for every actual direction/target assigned to that band. This is a conditional geometric covering statement with actual assignments, not a proposal to estimate those radii from an unknown empirical query distribution.

These theorems provide an intrinsic nonlinear workload geometry path for ANN graph construction, independent of actual source-distance aspect. They do not prove generic high-dimensional HNSW behavior, exact search transcript preservation, empirical task recall, or a production performance measurement.