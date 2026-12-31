# Distribution-free self-bounding of actual circular ellipse pair palettes

## Theorem

Let P_n be n iid points drawn from **any fixed nonatomic probability measure on the circle** (no density, Frostman, smoothness, regular variation or support assumptions). Let E_n be the minimum repertoire of strict SPD shapes selecting every pair on P_n in the ordinary physical circular model. Let ν_n be the maximum number of pairwise disjoint actual nonadjacent-pair doubled-axis arcs.

There are absolute constants, for n large enough, such that

    ν_n ≤ E_n ≤ ν_n+1,   ν_n≥c n,
    Var(ν_n) ≤ C n E ν_n.

More strongly for every fixed real q>0, with constants depending only on q (not on μ or n),

    E[E_n^q] ≍_q (E E_n)^q.

If E E_n/n→∞, then E_n/(E E_n)→1 in probability. In complete generality (even if the logarithmic expected exponent does not converge),

    [log E_n − log E E_n]/log n → 0 in probability.

Thus whenever an expected power exponent exists for any nonatomic circle law, its typical exponent exists and agrees, and all fixed positive moments have corresponding linear power. Conversely if the typical power exponent exists deterministically then the expected one must agree, by the last relation. This is a **distribution-free absence of rare-event power gaps** for the actual physical circle model. It is fully consistent with the fixed-free semialgebraic noncircle C-R1 mean/typical counterexample: the present result comes from a special local-deletion geometry of circular Voronoi pair arcs, not a general property of arbitrary monotone repertoire costs with n² envelope.

No claim of universal expected exponent existence is made: pathological nonatomic laws can still have changing geometric scale spectra. The conclusion is that their first moment, all fixed higher moments, and typical logarithmic scale are tied together.

## 1. Physical arcs and exact cover–packing comparison

For any finite distinct circular stock P in cyclic order, use the physical C4 criterion: each distinct nonadjacent pair {i,j} is selectable exactly for doubled-axis directions lying in the proper open arc A_ij=V_i+V_j mod1, where V_i are the open circular one-dimensional Voronoi intervals. Adjacent pairs are selectable for every direction and impose no additional restriction on a nonempty palette. One fixed nonround aspect ratio is sufficient, so choosing a shared shape for each direction realizes any directional transversal; conversely every actual ellipse shape capable of selecting a nonadjacent pair has its doubled-axis direction in that actual arc. Round shapes do not help nonadjacent requests. Thus E is exactly the minimum number of directions hitting all these true nonadjacent-pair arcs, with E=1 if there are no such requests (small stocks). Let ν be their maximum disjoint-open-arc packing size, ν=0 if none.

The lower inequality ν≤E is immediate because pairwise disjoint open windows cannot share a hitting direction. For upper, choose any direction θ_0, include it in the palette, and remove all arcs containing it strictly. The remaining arcs do not contain θ_0 (they may have an open endpoint there). Cut the circle at θ_0; these remaining actual arcs become open intervals in a line of length one, including intervals with one endpoint at a boundary. For a finite line family of open intervals the minimum transversal size equals maximum disjoint packing: greedily choose an interval of smallest remaining right endpoint b, choose a point just before b (strictly, within all remaining intervals whose left endpoint<b, possible since there are finitely many and their right endpoints≥b); remove those hit. Every remaining interval then has left endpoint≥b, so the next witness interval is disjoint from the preceding selected witnesses. Iterate. This gives a strict transversal with one point per disjoint witness. The packing size of these remaining arcs is at most ν, as their lifted disjointness is the same physical disjointness (the removed seam is in none). Together with θ_0 this gives E≤ν+1, including endpoint equalities. No closed-interval approximation is used.

A deterministic lower: at any fixed direction θ, the ordered cell pairs (i,j) for which θ∈V_i+V_j are exactly those with V_i∩(θ−V_j) nonempty. Both families are circular partitions into n open cells with their boundary points omitted. The union of their boundary points has size at most 2n, so its complement has at most 2n connected open pieces, each with a unique ordered intersection label. Every nonempty open intersection contains at least one such piece (and distinct ordered pairs have disjoint pieces). Hence there are at most 2n ordered pairs, and at most n distinct unordered nonadjacent pairs, selectable at that direction. With n(n−3)/2 nonadjacent unordered pairs for n≥4,

    E(P) ≥ (n−3)/2,   ν(P)≥E(P)−1≥(n−5)/2.

In particular for n≥10, ν≥n/4≥1. This deterministic bound avoids invoking general Delaunay graph edge-count results.

## 2. Exact one-deletion self-bounding inequality

Throughout consider distinct stock P of size n (holds almost surely under nonatomic iid sampling). Adding a new point can only shrink the old circular Voronoi cells; any old nonadjacent pair remains nonadjacent and its arc shrinks by the sum of the smaller interval cells. Thus any disjoint packing of old actual arcs remains disjoint, and ν is monotone under every stock inclusion. The same is true of E by the selector interpretation. This monotonicity is not restricted to one particular insertion order.

Fix an optimal packing of ν(P) actual windows and delete one point x. Circular Voronoi geometry shows that only the cells of the predecessor and successor of x in the original cyclic order can change among surviving points: each such neighboring gap is enlarged across the deleted site, while every other site's two neighboring sites remain identical. The removed point's own cell is removed. An old nonadjacent pair of surviving points can become adjacent after deletion only when the deleted point was the sole intervening point on one of its circular arcs, in which case its endpoints are exactly the predecessor and successor of x. Consequently any old packed arc whose endpoints include none of {x, predecessor(x), successor(x)} is unchanged as an actual open arc and stays a nonadjacent request. In particular no extra interaction with wrap or newly adjacent pairs invalidates that retained packing.

Let a_x be the number of packed requests having at least one endpoint in that 3-point set. The remaining packed arcs give a genuine disjoint packing on P\{x}. By monotonicity,

    0≤Δ_x:=ν(P)−ν(P\{x})≤a_x.

Each packed pair {p,q} contributes to a_x only for x equal to p,q or one of their respective two circular neighbors; there are at most six such original stock sites. The potentially overlapping lists only reduce the count. Therefore

    Σ_(x∈P) Δ_x ≤ Σ_x a_x ≤ 6 ν(P).

Also a_x≤3(n−1) because its requests have at least one endpoint in a specified 3-point set; the optimal packing cannot contain duplicate pair requests. Thus

    0≤Δ_x≤3n,  Σ_x Δ_x² ≤ (3n) Σ_x Δ_x ≤18 n ν(P).

These are deterministic pointwise inequalities, for every stock and every choice of optimal packing. They use *one* optimum packing only to bound all possible deletion decreases, not any assumption that an optimum of the smaller stock restricts to the chosen larger optimum.

## 3. Efron–Stein with deletion comparators

Write Z=ν(P_n), Z_i=ν(P_n without the i-th sampled point). The latter is a function independent of the i-th sample coordinate; Z≥Z_i. Let Z^(i) be the corresponding value with the i-th point replaced by an independent iid draw. It too is≥Z_i because it contains the same (n−1)-point subset. Nonatomicity ensures distinctness for all these finite stocks a.s.

For any increasing real function φ, ordinary Efron–Stein gives

    Var(φ(Z)) ≤ (1/2) Σ_i E[(φ(Z)−φ(Z^(i)))²].

Since both φ(Z), φ(Z^(i))≥φ(Z_i), their squared difference is at most (φ(Z)−φ(Z_i))²+(φ(Z^(i))−φ(Z_i))². The two expectations agree by exchangeability of original and replacement. Hence the deletion version is

    Var(φ(Z)) ≤ Σ_i E[(φ(Z)−φ(Z_i))²].

With φ(z)=z use §2 directly:

    Var(Z) ≤18 n E Z.

For any fixed integer m≥2 use φ(z)=z^(m/2). By the mean-value theorem for 0≤Z_i≤Z and derivative monotonicity (m/2≥1),

    0≤ Z^(m/2)−Z_i^(m/2) ≤ (m/2) Z^(m/2−1) Δ_i.

Squaring, summing, and applying the pointwise sum-square bound gives

    Var(Z^(m/2)) ≤ (m/2)² E[Z^(m−2) Σ_i Δ_i²]
                  ≤ C_m n E Z^(m−1).

There is no resampling-size or degree distribution assumption in this argument.

## 4. Uniform comparison of all moments with the mean

Write µ_n=E Z≥n/4 for n≥10. We show by induction on integers m≥1 that E Z^m≤C_m µ_n^m, with constants independent of density or stock distribution. Base m=1 equality. For m≥2,

    E Z^m = (E Z^(m/2))² + Var(Z^(m/2))
           ≤ (E Z^(m−1))^(m/(m−1)) + C_m n E Z^(m−1),

where the first upper uses Lyapunov/Hölder since m/2≤m−1. Apply the inductive bound and n≤4µ_n. Each term is bounded by a fixed constant times µ_n^m, proving the induction.

For arbitrary fixed real q>0, choose integer m≥q and use Lyapunov to bound E Z^q≤(E Z^m)^(q/m)≤C_q µ_n^q. For q≥1 Jensen supplies the lower µ_n^q. For 0<q<1 use the m=2 bound and Paley–Zygmund:

    Pr(Z≥µ_n/2)≥ (1/4) µ_n²/E Z² ≥ c>0.

Hence E Z^q≥c (µ_n/2)^q. This proves E Z^q≈µ_n^q for every fixed q>0, uniformly in μ and n large enough.

Since Z≤E_n≤Z+1≤2Z for n≥10, the mean E E_n lies between µ_n and µ_n+1 and the same moment comparisons transfer to E_n exactly up to fixed q-dependent constants. In particular for any n-sequence,

    log E[E_n^q] = q log E E_n + O_q(1).

This conclusion is considerably stronger than equality of limiting expected/typical power exponents; it remains a valid exact order comparison even when the mean exhibits oscillating scales.

## 5. Relative concentration if superlinear, and distribution-free logarithmic concentration

If µ_n/n→∞, Chebyshev with Var(Z)≤18n µ_n gives for each ε>0

    Pr(|Z−µ_n|>ε µ_n) ≤18 n/(ε² µ_n)→0.

The ±1 relation transfers relative concentration to E_n/(E E_n). No stronger condition like µ_n≫n^(3/2) is required; the local packing self-bounding was essential for replacing the naive bounded-difference variance.

For arbitrary mean sequence write m_n=E E_n. Markov gives for each ε>0

    Pr(E_n>m_n n^ε)≤n^(−ε).

For the lower tail, if m_n n^(−ε)<n/4, the event E_n<m_n n^(−ε) is impossible by the deterministic lower. Otherwise m_n≥(1/4)n^(1+ε), so µ_n≥m_n−1≥c n^(1+ε). For sufficiently large n, m_n n^(−ε)≤µ_n/2. The event E_n<m_n n^(−ε) implies Z≤µ_n/2, whose probability is O(n/µ_n)≤O(n^(−ε)) by the variance bound. Hence for all cases

    Pr(E_n<m_n n^(−ε))→0.

Together the two tails prove the stated logarithmic difference tends to zero in probability, without assuming any limiting exponent.

If log m_n/log n→α, this immediately proves the limiting typical exponent α, and the moment identity of §4 gives qα for every fixed positive q. If instead log E_n/log n converges in probability to deterministic α, the difference relation forces its deterministic mean-log sequence to approach α as well. The same conclusion applies along any subsequence. This rules out the specific mean/typical power discrepancy exhibited by the abstract semialgebraic free-parameter model, for physical circular palettes under **all** nonatomic laws.

## 6. Why this is a genuine geometry-dependent theorem

The decisive property is that one optimal disjoint packing has a constant-size dependency set per window: deleting a point can change an arc only via its selected endpoints' local two-sided Voronoi neighbors. The disjoint-packing optimum is monotone, each individual deletion decrease is O(n), and their sum is O(ν), not O(nν). Combined with the circular interval cover–packing gap of at most one and its deterministic linear envelope, this yields a full hierarchy of moment comparisons despite strong dependencies among pair sums.

Other models with global rare outsider restrictions can have the deletion-sensitive sum much larger or lack a constant-factor packing dual; therefore the result does not imply the unrestricted C-R1 equality. In the abstract counterexample a single extreme outsider can shrink the windows of almost every demand simultaneously (unbounded effect far beyond the local n bound). Here such global changes are absent. No assumption of iid Voronoi cells, independent active sum bins, comparable density, or a regular power-law measure was made.

The proof relies only on the established exact circular Voronoi-sum physical window criterion from c4_palette_circle_rotation_final/proof.md. General Efron–Stein and elementary moment inequalities are standard; all specialized geometry and deterministic deletion bookkeeping are supplied above.
