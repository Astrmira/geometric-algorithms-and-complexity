# A unified integral law for the critical circular density singularity and iterated logarithms

## Theorem

Let P_n be iid points on the unit circle in turns x∈[0,1). Fix a positive measurable regularly varying function g(s) at infinity, of any real index β, bounded above and away from zero on every compact subinterval of its domain [s_0,∞), s_0>0. Suppose for all sufficiently small x>0 the angular density satisfies

    f(x) ≍ x^(−1/3) g(log(1/x)),

and elsewhere it is bounded above and below by positive constants. (The same conclusion holds if the opposite seam side has a comparable singularity; one side suffices for the lower.) Regular variation here means g(cs)/g(s)→c^β for each c>0. Such a density is integrable near seam since g admits polynomial bounds. Constants may depend on the fixed law.

Define

    A_n = 1+∫_(s_0)^(log n) g(s)^3 ds,
    M_n = n^(6/5) A_n^(1/5)

for n sufficiently large. For the actual strict SPD circular pair repertoire,

    E[E(P_n)^u]=Θ_(f,g,u)(M_n^u)   for every fixed real u>0,

and E(P_n)≥c M_n with probability tending to one. Thus the typical and all positive moment powers remain 6/5 per unit moment, but the full slowly varying/geometric scale is prescribed by the integral of the cubic modulation. This generalizes the previous critical γ=1/3 density law (g constant gives A_n≈log n). It does not assume g is semialgebraic, nor claim a formula for arbitrary nonregular angular measures.

For example:

- g(s)=s^β with β>−1/3 gives M_n=Θ(n^6/5 (log n)^((3β+1)/5)).
- β=−1/3 gives M_n=Θ(n^6/5 (log log n)^1/5).
- β<−1/3 gives M_n=Θ(n^6/5).
- g(s)=s^(−1/3)(log s)^τ: when τ>−1/3 the factor is (log log n)^((3τ+1)/5); when τ=−1/3 it is (log log log n)^1/5; when τ<−1/3 it stays bounded.
- The same iterated integral rule generates longer critical nested-log cascades.

The factor is sharp in expectation and in every fixed moment, not just a candidate from local intensities.

## 1. Elementary regular-variation estimates actually needed

We use the standard uniform convergence theorem and the polynomial comparison (Potter bound) for positive measurable regularly varying functions, as recorded for example by N.H. Bingham, C.M. Goldie and J.L. Teugels, *Regular Variation*, §§1.2–1.5 (Cambridge, 1987; publisher preview https://api.pageplace.de/preview/DT0400.9781107107939_A23693114/preview-9781107107939_A23693114.pdf). No detailed second-order asymptotic theorem is needed.

For convenience write G(s)=g(s)^3. Uniform convergence on compact ranges of multipliers and Potter's bound give constants P,C such that

- G(s)≤C(1+s)^P for s≥s_0, and G(s) bounded above/below on fixed compacts;
- for s large and any bounded additive increment v with s+v≥s_0, G(s+v)≈G(s) uniformly, likewise g itself;
- on fixed-ratio intervals s'∈[c s,C' s] with c>0, G(s')≈G(s) uniformly for large s;
- for s large and v≥0, g(s+v)/g(s) ≤C(1+v/s)^P (enlarge P), and similarly for G.

Put A(T)=1+∫_(s_0)^T G(s)ds. It is positive, increasing and polynomially bounded. For each fixed c>0,

    A(cT) ≍_c A(T)   as T→∞.

Indeed when c<1, the integral over [cT,T] is at most C T G(T), while that over [cT/2,cT] is at least c' T G(T) by uniform ratio comparison. Thus A(T)≤C' A(cT), with reverse trivial. The case c>1 follows by swapping roles. This works whether the integral converges or diverges, including the index −1 boundary. Also the sum of G at an arithmetic grid in s of any fixed positive step over [s_0,T] is comparable to the corresponding integral plus a constant, by bounded-shift comparison on each large unit interval and compact bounds on initial ones. In particular A_n=A(log n) is at most a fixed power of log n and A(D log n)≈A_n for any fixed D>0.

Near seam the mass of an interval of size h including x=0 obeys the sharper bound

    ∫_0^(C_0 h) x^(−1/3) g(log(1/x))dx ≤ C h^(2/3) g(log(1/h)).

To see it substitute x=h u, s=log(1/h), and use the bounded-shift and Potter ratio estimates. For u∈(0,1), g(s+log(1/u))/g(s)≤C(1+log(1/u))^P; this factor times u^−1/3 is integrable. For 1≤u≤C_0 the logarithm is bounded and comparison is uniform. Thus a local h-block near seam has the stated sharper mass. A cruder uniform mass bound for every circular interval of length h is O(h^1/2), since the polynomial log bound implies x^-1/3 g(log1/x)≤C x^−1/2 near zero, and an integral of this upper density has uniformly bounded h^1/2 order. This latter estimate suffices for the rare tiny-gap cutoff.

## 2. Physical cumulative shells and moments

Use exactly the real physical Voronoi-sum arc characterization and cumulative angular grid occupancy of the previous power-singularity theorem: for dyadic h, small Voronoi width sites require a genuine local triple, and aggregating pair anchors by their **largest distance shell** gives

    E(P)≤1+C Σ_h Q_h,
    Q_h≤C Σ_z min(z/h,B_z Σ_(w≤z) B_w),

where B_z is the number of h-cells at distance comparable to z from seam containing a small Voronoi site. The near seam h-shell includes all a fixed few neighboring cells. Shells z are dyadic multiples of h up to 1, so write z≈2^-i; the angular log parameter log(1/z) differs from a constant times i by only a bounded shift. For far shells adjust its initial value into [s_0,∞), using a bounded positive constant weight.

At Poisson intensity 2n, every local triple block in shell z has mean at most

    C n h z^(−1/3) g(log(1/z)).

For z≫h this follows from comparability of the density in a bounded-factor block and bounded shifts of g's argument; for z≈h use the near-seam integral bound of §1. Thus its triple probability is at most C min(1,n³ h³ z^−1 G(log(1/z))). There are O(z/h) cells in the shell. Define b=n³h² and A_i≈G(c_0(1+i)) as fixed positive shell weights, absorbing the finitely many far shells into bounded constants. Then the total expected indicators in shell z≈2^-i are at most C b A_i. As in the prior exact theorem, color the local block overlap graph by a bounded number of colors; independent Bernoulli moment expansion within each gives

    ||B_z||_m ≤ C_m [b A_i+(b A_i)^(1/m)]
             ≤ C_m(1+b A_i)

for every fixed integer m≥1, including unsaturated small means. The true eligible indicators are bounded by these local block events. Hölder and Minkowski give the analogous product norm for shell aggregation; no pair-window independence is assumed.

Choose for a fixed moment u≥1 a width cutoff h≥n^-D sufficiently fine, independently of the Poisson upper coupling, so the fixed n stock's bad tiny-gap event has expected contribution O(n^-2) after multiplying by the deterministic n^(2u) envelope. This is possible by the crude uniform h^1/2 interval mass bound and n² union bound. Couple iid sequence to Poisson2n exactly as in the earlier density theorem; on N≥n and good fixed-n cutoff the cumulative counts for old sites are dominated by those in the larger Poisson stock, while the contrary Poisson event has exponential small probability. Thus it is enough to bound the finite shell-scale sum at h≥n^-D in the Poisson model. There are O(log n) scale/shell indices and all i≤C_D log n. By the arithmetic-grid integral comparison and A(D log n)≈A(log n),

    Σ_i A_i ≤ C A_n,    A_i≤C(1+i)^P≤C L_n^P,
    A_n≤C L_n^(P+1),    L_n=1+log n.

For any integer m≥2u, ||B_z Σ_(w≤z)B_w||_u
 is therefore at most

    C (1+b A_i)(L_n+b A_n)
       = C [b² A_n A_i + b A_i L_n + b A_n + L_n].

We now sum its minimum with the deterministic z/h support and prove the exact universal factor M_n.

## 3. Sharp upper summation

Set

    h_*=(n^6 A_n)^(-1/5),   M_n=h_*^-1.

Coarse h≥h_* use Q_h≤h^-1 directly and sum geometrically to O(M_n). On fine h<h_*, b=n³h²≤n^(3/5) A_n^(-2/5)≤n^(3/5). All the three mixed/additive terms (b A_i L_n+b A_n+L_n) across O(L_n²) truncated shell-scale terms contribute o(M_n), because A_n and A_i have only fixed logarithmic-power growth whereas n^(3/5)=o(n^(6/5)/polylog). It remains the sharp geometric sum of

    min(z/h,b² A_n A_i).

Write h≈h_*2^-j with j≥0 and z≈2^-i, i≥0 (bounded offsets harmless). Since n^6 h_*^4 A_n=M_n, the term is bounded by

    C M_n min(2^(j−i), 2^(−4j)(1+i)^P).

Sum first over i. For i≤6(1+j) use the second branch; these O(1+j) terms sum to≤C M_n 2^-4j (1+j)^(P+1). For i>6(1+j) use the first branch, whose geometric tail is O(M_n 2^-5j). Sum over j≥0: both series converge with constants depending only on the chosen polynomial bound P. Thus the upper L^u norm is O(M_n) without additional logarithmic factors. The fixed-n coupling and exceptional events were addressed in §2. For 0<u<1 apply Jensen to the established u=1 bound.

This proof also handles oscillating slowly varying modulations within regular variation; it uses the accumulated integral A_n rather than assuming a monotone growth of each shell intensity.

## 4. Matching mixed-shell lower and accumulation of the integral

Poissonize at intensity n f/2 and use M=ceil(M_n) equal angular cells of width h=1/M. Choose a fixed far interval (e.g. in turns [1/4,1/2]) and a small initial near interval (0,ε] within the stated singular regime. Density on the far interval is bounded above/below by fixed constants, so each far cell is active (at least three points) with probability

    p_far ≍ (n h)^3.

Use near cells **entirely** in [n^(-1/2), ε]. Because A_n is polylogarithmic, h≪n^-1/2. The largest near-cell Poisson mean is at most C n h n^(1/6) L_n^P = O(n^(-1/30) L_n^P)→0, using the polynomial g upper and h≤n^-6/5. Thus on all these near cells the active probability is comparable to the cube of its mean, with uniform constants.

For index j of such a near cell, x≈j h and local multiplicative comparison of f gives the cell mass ≍ h (jh)^(-1/3)g(log(1/(jh))). Therefore

    p_j ≍ n³ h³ (jh)^(-1) G(log(1/(jh))).

The cell sum is comparable to the integral, explicitly: over each cell [jh,(j+1)h], its left/right x ratio tends uniformly to 1 (because jh≥n^-1/2≫h), and the log arguments have bounded increments; comparability of density cubed holds uniformly. Consequently the expected active near count is

    µ_2 ≍ n³ h² ∫_(n^(-1/2))^ε x^(-1) G(log(1/x))dx
         ≍ n³ h² ∫_(log(1/ε))^((1/2)log n) G(s)ds
         ≍ n³ h² A_n.

For the last comparison, §1 gives A((1/2)log n)≈A_n. If the integral diverges, subtracting the finite initial segment is negligible; if it converges the integral of the fixed positive function on [log(1/ε),∞) is finite positive, comparable to the finite limiting A_n. Excluding at most two boundary cells also changes only fixed comparison constants (or negligible integral by the same per-cell local estimate). Thus the statement is valid irrespective of the sign of β and slow variation.

We have

    µ_2≈n^(3/5) A_n^(3/5)→∞,
    µ_2/M≈n^(−3/5) A_n^(2/5)→0,
    p_far µ_2≈n^6 h^5 A_n≈1.

The active events across all cells are independent Poisson Bernoulli. In each active cell choose an actual median of three points. Every such center has both nearest neighbors nearby, Voronoi width≤h/2; medians of distinct cells yield genuine nonadjacent pair requests with width≤h, actual anchor within 2h of the integer cell-sum residue, and window inside a radius-3h angular neighborhood of that residue.

Choose Θ(M) target sum residues central to the far interval so that subtracting every near index lands in the far interval. At a fixed target sum, the pairs indexed by distinct near cells form a matching with distinct far cells. Their probabilities are independent products with expected successes ≍p_far µ_2≈1. Thus target occupancy has probability bounded below uniformly, and the total occupied target residues U has E U≥c M.

Use the exact same nonidentical Bernoulli Efron–Stein argument as the preceding power-singularity theorem: varying one far active indicator can change U only through its pairs with active near cells, with second moment of their total count ≤µ_2²+µ_2; summing the far activation probabilities gives O(M p_far). Varying one near indicator changes U through active far cells, whose expected count ≍M p_far and second moment≤C[(M p_far)²+M p_far]; summing near activation probabilities is µ_2. Hence

    Var(U) ≤ C(Mµ_2+M²/µ_2+M)=o(M²).

By Chebyshev U≥c M with probability tending to one. Select a constant fraction of these occupied nominal residues at cyclic index distance>6, then take one physical median pair for each. Their actual open windows lie in disjoint radius-3h angular neighborhoods, yielding true packing lower E≥c M. Inclusion-monotone Poisson n/2 to fixed n coupling transfers the same lower with probability tending to one. Every positive fixed moment thus has the matching expected lower. This completes the integral law.

## 5. Interpretation and scope

At critical density power x^−1/3, the local triple intensity per fixed logarithmic angular shell is proportional to g(s)^3. The dominant far/singular sum motif aggregates their *total* over logarithmic depth ~log n, yielding A_n and hence the exponent 1/5 of its accumulation. This exact integral mechanism explains why one extra log at constant modulation, loglog at the next critical modulation, and arbitrarily deep iterated-log transitions arise without introducing a fractal support. The balanced singularity exponent itself remains critical; changing its power moves to the different regimes in the preceding theorem.

For g(s)=s^β, the examples follow by integrating s^(3β). For g(s)=s^(−1/3)(log s)^τ integrate s^−1(log s)^(3τ) by ordinary substitution. More generally arbitrary positive regularly varying g is covered by the proof, even with nontrivial slowly varying factors. No theorem is claimed for wildly nonregular modulation lacking fixed-ratio comparison of A or bounded-shift control of the densities; those could have scale oscillations beyond this result.

Dependencies: c4_circle_power_singularity_phase_final/proof.md (physical shell aggregation, eligible Poisson blocks, tiny-gap cutoff coupling and mixed physical sum concentration); c4_uniform_circle_all_moments_final/proof.md (physical circle arc criterion and actual local triple/median packing). The new result is the cubic-log-depth integral law and exact all-moment balanced order.
