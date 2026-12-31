# A physical circular palette phase transition from a power-law angular singularity

## Theorem

Let P_n be iid points on the unit circle, parametrized by turns x∈[0,1). Suppose their density f has a single one-sided power singularity at the seam: for fixed γ∈(0,1) and some x_0>0,

    c x^(−γ) ≤ f(x) ≤ C x^(−γ)    for 0<x<x_0,

and on [x_0,1) the density is bounded above and below by positive constants. Constants depend on the fixed law. (A two-sided singularity of this same power also works; one side suffices for lower and the same distance-based upper.) Let E_n be the actual minimum strict SPD pair palette for this circular stock, with its ordinary free doubled-axis windows (fixed common nonround ratio suffices). Then for every fixed real u>0,

    E[E_n^u] = Θ_(γ,f,u)(M_n^u),

and E_n≥c M_n with probability tending to one, where

    M_n =
      n^(6/5)                              if 0<γ<1/3;
      n^(6/5) (log n)^(1/5)                if γ=1/3;
      n^((1+3γ)/(1+2γ))                    if 1/3<γ<1.

Thus the physical typical and all fixed positive moment power exponents equal

    max(6/5, (1+3γ)/(1+2γ)),

with a sharp logarithmic enhancement at exactly γ=1/3. The result is not a free-Θ rationality counterexample under smooth comparable-density hypotheses: the measure here is not comparable to ordinary smooth uniform arclength when γ>0. Irrational γ in the upper branch gives an irrational exponent outside those hypotheses. On this model the mean and typical power agree despite the singularity.

The proof uses actual open Voronoi-sum arcs, true near-triple sites and additive occupancy of a far angular arc with singular-shell active cells. No independence of actual Voronoi intervals or pair-sum bins is assumed.

## 1. Deterministic shell-aggregated occupancy upper

For the physical circular model, a point x has open Voronoi interval V_x of length v_x=(gap_left+gap_right)/2. A distinct nonadjacent pair has actual feasible doubled-axis arc V_x+V_y mod1 of width v_x+v_y<1, containing anchor x+y mod1; adjacent pairs are free. This is the exact established physical criterion. The palette cost is inclusion-monotone because deletion of outsiders enlarges old actual feasible windows and can only remove requests (or make an old nonadjacent pair adjacent).

For dyadic h use circular cells of length h. Let Q_h count cells containing pair anchors with window width<2h. As in the uniform circle proof, an assigned-scale mesh of constant many directions per occupied cell hits every actual width in [h,2h), even if its anchor is asymmetric, giving

    E(P)≤1+C Σ_(dyadic h) Q_h(P).

For a point in a small Voronoi cell v_x<2h, both its nearest gaps are <4h, so its h-cell and a fixed local block (e.g. five cells on either side) together contain at least three stock points. Call an angular cell eligible if it contains such a site; we only need its Boolean occupancy, not the number of sites.

Group the h-grid cells into dyadic distance shells relative to seam 0: the innermost shell has distance O(h), represented by z≈h; others have distance comparable to z for z a dyadic multiple of h up to 1. Use the cell center's shortest circular distance to seam, absorbing a fixed number of near-seam cells into the inner shell. Each shell z contains O(z/h) grid cells, every point in its cells has distance≤C z to seam. Let B_z count eligible cells in that shell (h is implicit).

Any actual pair with width<2h uses two small Voronoi sites, hence two eligible cells. If these lie in shells z,w with z≥w, their circular sum is within O(z) of seam (choose signed shortest-turn representatives), so it has O(z/h) possible anchor cells, also when z is O(1) by the whole-circle bound. Each two endpoint cells generate at most three possible anchor cells because their sum arc has length 2h. Aggregate **all** pairs with largest shell z (rather than summing their overlap separately over w). Then

    Q_h ≤ C Σ_z min(z/h, B_z Σ_(w≤z) B_w).

The O(z/h) support applies to this entire aggregated family. This aggregation is essential at the critical singularity; a separate min for every shell pair would introduce a spurious extra logarithm.

## 2. Poisson moments of eligible shell cells

Use Poisson intensity 2n f on the circle. For cells of a shell z, the local block of fixed size around the cell has probability mass ≤C h z^(−γ). Away from seam this follows from the density upper and fixed-factor distance comparison; for z≈h integrate x^(−γ) to get O(h^(1−γ)), the same expression. On the opposite seam side the bounded density also satisfies this upper. The Poisson count in that block thus has mean at most C n h z^(−γ). Consequently the probability of at least three points is at most

    C min(1,(n h z^(−γ))³).

The eligibility indicator of the cell is bounded by this block triple-event indicator. Color the block-overlap graph by a fixed bounded number of colors (bounded degree on the circular grid), so within each color class the local blocks are disjoint and these auxiliary indicators independent. If

    b(z)=(z/h) min(1, (n h z^(−γ))³),

then the sum of their expected indicator values in a shell is O(b(z)). A standard exact expansion by distinct indices of the m-th moment (fixed integer m≥1) of independent Bernoulli sums gives O_m(b(z)^m+b(z)): terms with ℓ distinct indices have total ≤C_m b(z)^ℓ, without requiring identical cell probabilities. By Minkowski across the fixed colors, uniformly in shells and scales,

    ||B_z||_m ≤ C_m [b(z)+b(z)^(1/m)].

In particular for every real u≥1 and integer m≥2u, Hölder and the shell aggregation upper give

    ||min(z/h,B_z Σ_(w≤z)B_w)||_u
       ≤ C_u min(z/h,(1+b(z)) Σ_(w≤z)(1+b(w))).

No correlation across overlapping shells or pair selections is ignored; Hölder is the only product-moment step.

## 3. Width cutoff and fixed-n transfer for the upper

All circle intervals of sufficiently small length δ have μ-mass≤C δ^(1−γ), by integrating the singular density (or bounded density elsewhere). Thus for the original fixed n stock,

    Pr(some two points have circular distance<2n^(−D)) ≤ C n² n^(−D(1−γ)).

Choose fixed D large enough, depending on γ and the chosen moment u, that multiplying this probability by the trivial envelope n^(2u) gives a negligible expected contribution (e.g. O(n^-2)). On the complementary event every circular adjacent gap is≥2n^-D, every Voronoi width at least that, and every assigned pair window's dyadic floor scale h≥n^-D. Hence only O(log n) dyadic scales and O(log n) shells per scale are needed.

Couple the fixed n iid stock to the Poisson2n stock by a common iid sequence and independent Poisson count N. On N≥n, every eligible cell indicator and hence every B_z can only grow, since old Voronoi cells shrink when points are added. Therefore the truncated deterministic upper for the fixed n good-width stock is bounded by the same truncated shell expression on the Poisson2n stock. On N<n use E_n≤1+n², whose moment contribution is exponentially small. On the bad-width fixed-n event use the same envelope and the chosen D. This permits all remaining moment calculations on the independent-block Poisson model with a finite cutoff [n^-D,1]. In particular the number of shell terms at any scale is at most C_D L_n, L_n=1+log n.

We prove a bound O(M_n) for the L^u norm of the truncated cost for u≥1, and then use Jensen for u∈(0,1). Coarse h above the relevant h_* can always be bounded without shells by Q_h≤1/h; their dyadic sum is O(1/h_*)=O(M_n). It remains to estimate fine h.

## 4. Upper in the three regimes

### A. 0<γ<1/3

Let η=1−3γ>0, h_*=n^(-6/5). For any h,z,

    b(z) ≤ n³ h² z^η =: b_bar(z),
    Σ_(w≤z) b(w) ≤ C_γ b_bar(z)

by geometric decay in the dyadic shells. For fine h<h_*, b_bar(z)≤n³h²≤n^(3/5). The shell moment-product bound is at most a constant times

    b_bar(z)² + L_n b_bar(z)+L_n.

Summing its main term over z gives O(n^6h^4), because η>0; then summing over h<h_* gives O(n^6 h_*^4)=O(n^6/5). The two additive mixed terms over at most O(L_n²) shell-scale pairs are ≤C n^(3/5)L_n³+C L_n³=o(n^6/5). Along with the coarse-scale deterministic sum this proves ||E_n||_u=O(n^6/5).

### B. γ=1/3

Now b(z)≤b=n³ h² at every shell, and Σ_(w≤z)(1+b(w))≤C L_n(1+b). Thus for each shell the norm bound is

    C min(z/h, L_n b² + L_n),

using (1+b)²≤2(1+b²). Split the minimum over these two terms; the L_n part across all truncated scales and shells is O(L_n³), negligible. Put

    h_* = (n^6 L_n)^(-1/5),  M_* = h_*^-1.

For fine h<h_* write h≈h_* 2^(-j), j≥0, with a bounded multiplicative dyadic offset; z=2^-i up to fixed-factor shell conventions. Then

    z/h ≍ M_* 2^(j−i),
    L_n b² ≍ M_* 2^(−4j).

Therefore summing the main min over shells gives

    Σ_(i≥0) min(M_* 2^(j−i), M_* 2^(−4j))
         ≤ C M_* (1+j) 2^(−4j).

Indeed the plateau where the second term is smaller has i≤5j up to a constant, and the remaining first-term tail is geometric. Summing over j gives O(M_*), and the coarse scales contribute O(M_*). Thus the fixed-n L^u upper is O(n^6/5 (log n)^1/5).

### C. 1/3<γ<1

Let η=3γ−1>0 and

    a_γ=(1+3γ)/(1+2γ), h_*=n^(−a_γ), M_*=n^(a_γ).

Here a_γ>6/5>1. For fine h<h_* set z_0=(n h)^(1/γ)≤1, the saturation distance. If z_0<h then all b(z)≤C (indeed the largest innermost unsaturated value is n³ h^(3(1−γ))≤1), and all such truncated shell-scale contributions are O(L_n³), negligible.

Otherwise z_0≥h. Write b_max=z_0/h. On z≤z_0, b(z)=z/h, and on z≥z_0,

    b(z)=n³ h² z^(−η)=b_max (z/z_0)^(−η).

The dyadic shell sum Σ_w b(w)≤C b_max by geometric decay on both sides of z_0. Moreover b_max=n^(1/γ) h^(1/γ−1)≤n because h≤1/n and γ<1. Thus the shell norm-product bound is at most C[b(z)b_max+n L_n+L_n] (absorbing both b(z),b_max≤n). The mixed/additive terms over all truncated scale-shell pairs are O(n L_n³)=o(M_*). For z≤z_0 the support bound summed over those z is O(z_0/h)≤O(n), so even its sum over all scales is negligible O(n L_n). For z≥z_0 use the main product

    b(z)b_max = n^(3+1/γ) h^(1+1/γ) z^(−η).

At h=h_* and z≈1 this is M_*, by the defining equation a_γ(2+1/γ)=3+1/γ. For fine h≈h_*2^-j, j≥0, z≈2^-i, i≥0, the main term to sum is bounded by

    C M_* min(2^(j−i), 2^(−A j+η i)), A=1+1/γ.

For each j the two exponents meet at i_*=((1+A)/(1+η))j = ((2γ+1)/(3γ²))j. Since γ<1 this coefficient exceeds 1 strictly. The terms grow geometrically with i up to the meeting point (η>0) and decay geometrically thereafter (coefficient −1), so the sum over i≤∞ is at most C M_* 2^(j−i_*)=C M_* 2^(−c_γ j), summable in j. Fixed-factor dyadic offsets change constants only. This proves L^u upper O(M_*) also in the upper singularity regime.

## 5. Lower: mixed far and singular active-cell sums

For γ<1/3 the law is bounded below globally by a positive multiple of uniform angular measure (from the two density lower bounds, since x^−γ≥1). The established uniform circular high-probability lower of order n^6/5 transfers by ordinary thinning/inclusion monotonicity. Alternatively the active sum argument can operate in any two separated arcs away from seam. We prove the stronger critical and upper-branch lowers explicitly.

Poissonize with intensity n f/2. Choose M=ceil(M_n), h=1/M, and M equal angular cells (the lower grid is not required dyadic). Let a cell be active if it contains at least three actual stock points. Their indicators are independent Bernoulli with probability p_i determined by the cell mass; from Poisson probability estimates for means in a bounded range, p_i≈λ_i³ when λ_i≤C. Choose within each active cell the median of any three points. Its two immediate neighbors are within the cell, giving Voronoi width≤h/2. Representatives from two different cells form a genuine nonadjacent request (each circular arc contains a point in the cell after its representative). Their actual window has width≤h and lies within circular distance 3h of their nominal sum residue i+j mod M: true anchor shift from cell start sum is at most 2h. This physical packing bridge is identical to the uniform circle proof.

Fix a far index interval inside, for example, turns [1/4,1/2] (any fixed nonsingular arc works; adjust locations if x_0 covers it). The cell means there are Θ(nh) and active probabilities p_far=Θ((nh)^3), small for our h. Fix a near index family contained in turns (0,ε] with ε>0 sufficiently small within the singular regime and disjoint from the far arc. Choose a central target sum-residue interval of Θ(M) indices so that subtracting any chosen near index always lands in the far interval (possible since near arc width is a fixed small fraction of the far arc; use positive coordinates away from wrap). Let µ_2 be the expected number of active near indices. We will choose near family satisfying

    µ_2→∞,   µ_2/M→0,   p_far µ_2≈1.

### Upper singularity branch γ>1/3

Here h≈n^(−a_γ), z_0=(nh)^(1/γ)→0 and z_0/h→∞. Use cells wholly in [z_0,2z_0]. There are N_2≈z_0/h, and all have Poisson means Θ(n h z_0^(−γ))=Θ(1), hence active probabilities bounded away from zero. Thus µ_2≈z_0/h. It grows as a positive power n^(3γ/(1+2γ)) and is o(M), while

    p_far µ_2 ≈ n³h³ (nh)^(1/γ)/h
               = n^(3+1/γ)h^(2+1/γ)≈1

by the balance defining a_γ. This proves the three conditions.

### Critical branch γ=1/3

Here h≈(n^6 log n)^(-1/5) and z_0=(nh)^3→0. Put b=n³h²=z_0/h→∞. Use all cells with indices j from a sufficiently large fixed multiple of b through floor(ε M). Their turns are jh≥C z_0 and within the power-singular arc. The local mean is Θ(nh(jh)^(-1/3)), bounded above by a fixed constant (choose the multiple large if desired). Therefore

    p_j ≈ (n h)^3 (j h)^(-1) = b/j.

Their expected active count is

    µ_2≈ b log(M/b)≈ b log n.

Indeed M/b is a positive power of n times a polylog, so log(M/b)≈log n. Here µ_2≈n^(3/5)(log n)^(3/5), still o(M), and

    p_far µ_2≈ n³h³·n³h² log n = n^6 h^5 log n≈1

by the modified balance. This explains the logarithmic shift: many equal-intensity dyadic singular shells contribute simultaneously to each far-sum bin, not two independent unconstrained logarithmic lists of sum supports.

### Sum occupancy and variance in both regimes

Let U count the selected central target residues s for which some active near index j and active far index i satisfy i+j=s mod M. For each fixed such s, every allowed near j maps to a distinct far index i=s−j. Thus all these candidate pairs use disjoint endpoints; their joint-active events are independent, even with nonidentical probabilities. Their expected number is comparable to p_far µ_2≈1. It follows from 1−∏(1−p_j p_i) ≥1−exp(−Σ p_j p_i) that each residue succeeds with probability≥c>0. Hence E U≥c M.

For concentration, use Efron–Stein under independent replacement of each active indicator. Changing a far indicator can affect at most K_2 active-near residues, where K_2 is total active near count independent of that indicator/replacement; E K_2²≤µ_2²+µ_2. Summed far variance contribution is at most C M p_far(µ_2²+µ_2)≤C(Mµ_2+M). Changing a near indicator affects at most K_1 active-far residues, with E K_1²≤C[(M p_far)²+M p_far], summing the near replacement probabilities ≤C µ_2 gives total ≤C(M²/µ_2+M). Therefore

    Var(U)≤ C [M µ_2+M²/µ_2+M]=o(M²).

Chebyshev gives U≥c' M with probability tending to one. Greedily select a constant fraction of these target residues with cyclic index distance>6 (bounded-degree conflict graph). Pick one actual active representative pair for each. Their true windows lie in disjoint radius-3h angular neighborhoods, hence are pairwise disjoint open arcs and yield a physical palette packing lower E≥c'' M. Couple the Poisson n/2 sample to the fixed n iid sample; the Poisson count≤n with probability tending to one, and inclusion monotonicity transfers the lower.

This proves the desired high-probability lower in all branches, hence E[E_n^u]≥c_u M_n^u for every fixed u>0. Combined with the upper via Jensen for u<1, all claimed mean-moment orders follow.

## 6. Scope and significance

The singularity threshold γ=1/3 is tied to local triple formation: the expected eligible-cell count per dyadic distance shell is n³ h² z^(1−3γ). Below criticality outer shells dominate; exactly at criticality all inner unsaturated shells have equal order, causing a single log gain in the additive sum occupancy and hence the 1/5 logarithmic exponent. Above criticality a saturated inner shell and a sparse far shell form the dominant cross-pair motif, yielding the larger power (1+3γ)/(1+2γ). The two endpoint mechanisms are genuinely realized by nonadjacent pair windows through actual chosen medians.

This is a fixed-law, one-power singularity theorem, not a claim about arbitrary fractal or heterogeneous angular measures. It is consistent with the arbitrary comparable-density exponent invariance: the singular family is explicitly outside smooth uniform comparability. It also provides an explicit physical setting where the typical exponent depends on an input singularity exponent, while all moments still follow the same power. The critical log factor is sharp with the stated density comparability (not merely a heuristic from the maximum shell).

Dependency: c4_uniform_circle_all_moments_final/proof.md for the established physical circular pair-window criterion, uniform case lower, and elementary active-median packing bridge. The shell aggregation, critical logarithmic balance, mixed-shell concentration and full moment bounds are all supplied here.
