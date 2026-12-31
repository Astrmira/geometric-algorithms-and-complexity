# A coarser critical scale gives a stronger GLOBAL physical lower bound

## Result

For every fixed nonelliptic C³ strictly positively curved oval Gamma and comparable arclength iid law in the actual free-SPD strict pair-palette model,

    E(P_n) >= c n^(6/5) / (log n)^(1/5)                            (1)

with probability tending to one, and its fixed positive u-th moment is at least c_u [n^(6/5)/(log n)^(1/5)]^u for sufficiently large n. The constants depend on the fixed oval and density comparisons. Ellipses retain their stronger Theta(n^(6/5)) lower.

This is stronger than the previous GLOBAL Omega(n^(6/5) loglog n/log n) nonellipse lower. It does not contradict the newly sharp local rare-guard theorem: that theorem used ONLY cells of width h0≈n^-6/5, whereas the present global lower selects allowed genuine requests on the slightly coarser scale

    h = n^(-6/5) (log n)^(1/5),       M=1/h.

Both are subsets of the true all-pairs target family, but their request count and maximum per-shape coverage have different orders. This gives a new global obstruction and in particular disproves the earlier suggested global analytic nonellipse rate Theta(n^(6/5) loglog n/log n). No matching global upper is proved here.

## 1. Deterministic all-SPD narrow-strip graph geometry is scale-uniform

Use the full-rank pair of the nonellipse C³ lemma and the actual necessary strip |F_Q(p,q)|<=C h (all normalized SPD Q) when both endpoints' two true nearest outsider guards have arclength distances O(h). The original proof used this bound for any sufficiently small h on fixed separated arcs I,J and larger derivative rectangle. No relationship between h and n is needed for the geometry. Its coefficient and first derivatives are uniformly bounded there, and at the chosen rank-positive patch the same three determinant derivative alternatives of the earlier lower theorem hold for ALL trace-one PSD matrices (including the boundary).

Partition the two fixed arcs into full consecutive arclength h-cells; there are Theta(M) cells on each side. A deterministic Q graph puts an edge between centers when |F_Q(p_i,q_j)|<=C_1 h, with C_1 a fixed enlarged tolerance accommodating actual point and shape-net perturbations. By the earlier sharper lower theorem's deterministic degree-tail proof, it always has one side of bounded degree O(1), the other of max degree O(sqrt M); total edges O(M), and for the high side

    #{vertices with degree >=D} <= C M/D²  for all D>=1.          (2)

This theorem's proof (implicit-root derivative tail using first/second derivative alternatives) is entirely deterministic and uses only the cell scale h=1/M: it never presumes the n-dependent critical-scale formula. Thus it applies unchanged to the present slightly coarser scale. It is uniform over trace-one PSD shapes, not just a fixed interior SPD rectangle. In the case both sides have bounded degree it also trivially holds; one can choose either side as high.

Take a deterministic h-net of the compact trace-one PSD shape disk with O(M²) points. Every actual physical SPD selector of such a narrow-guard separated pair must yield a graph incidence at its nearest net point: necessary actual strip, bounded coordinate derivatives at p,q to move to centers (O(h)), then bounded coefficient form to move Q to a net point (O(h)). Choose enlarged fixed C_1 as in the previous theorem. This verifies all actual SPD shapes including arbitrarily eccentric ones simultaneously once we bound the net graph active edge counts.

## 2. Active probability, demand counts and the new occupancy scale

Poissonize at total intensity n mu/2 as in the previous lower, and call a full cell active if it contains at least three actual stock points. Independent Bernoulli indicators across all cells in both arcs, p_i satisfies

    c (n h)^3 <= p_i <= C (n h)^3,
    (n h)^3 = n^(-3/5) (log n)^(3/5)
             = sqrt((log n)/M),

since nh→0. Density comparability gives the uniform upper/lower constants. Select as representative any actual middle point of three ordered points in each active cell. It then has both actual adjacent full-stock neighbors within h (there is an actual outsider on each side inside the same cell). Two representatives from the separated arcs have distinct guards and are nonadjacent. All their graph incidences necessary against every actual outsider as in §1.

The expected number of active cells per arc is Theta(M sqrt(log n/M)) = Theta(sqrt(M log n)), which diverges. Independent Bernoulli Chernoff (or variance relative to squared mean) gives simultaneous counts Theta(sqrt(M log n)) in both arcs with probability tending to one. Hence there are

    Omega(M log n) genuine cross-pair demands,                    (3)

not merely Omega(M) at the finer scale h0.

At this scale typical reference active-edge count of a bounded-degree full incidence graph would be of order M p²≈log n, but we need a UNIFORM upper for every shape and cannot assume graph occupancies independent. Use the same two-stage exposure as the prior theorem, now with this larger activation probability.

## 3. Uniform O(log n) active graph edge cap

Fix a deterministic shape-net graph of §1 and its chosen low- and high-degree sides. Let d_v denote degrees of high-side vertices, so max d_v<=C sqrt M, sum d_v<=C M and tail (2). Write B_v for the independent high-side cell actives. Split these vertices at d_*=M^(1/3). For degrees >d_* there are at most C M^(1/3) vertices by (2), with expected number of actives <=C M^(-1/6) sqrt(log n). For any fixed target J, by choosing a sufficiently large FIXED number l=l(J), the probability at least l such vertices are active is O(M^-J): union-bound over l distinct independent indicators, or (e mean/l)^l, noting log n comparable to log M. Hence this portion of the active-edge incidence sum contributes O_J(sqrt M) except with O(M^-J) probability, uniformly for the graph.

For the other high-side vertices put X_v=d_v B_v/M^(1/3) in [0,1]. Their independent sum expectation <=C (sqrt(log n/M)) M/M^(1/3)=C M^(1/6) sqrt(log n). The elementary product mgf bound E exp(X)<=1+(e-1)EX for X∈[0,1] yields

    Pr(sum X_v > C' M^(1/6) sqrt(log n))
        <= exp(-c M^(1/6) sqrt(log n))

for sufficiently large constant C'. Thus their unnormalized active-degree sum is at most C' sqrt(M log n). Combined total

    S=sum_high d_v B_v <= C_J sqrt(M log n)

outside O(M^-J) failure. Now expose the low-side cells. Conditional on current good high-side exposure, there are at most S low-side vertices adjacent to at least one active high-side vertex. Their own activity indicators remain independent of the high-side cells; their total expected active count is at most

    S * p_max <= C_J log n.

For suitably large C_J' the Chernoff upper tail at L=C_J' log n is O(M^-J), since (e C_J log n/L)^L has logarithm <=-c_J L and log n comparable to log M. Each active such low-side vertex contributes at most its deterministic constant degree, so each deterministic graph has total active-edge count <=C_J'' log n except probability O(M^-J). This proof works for either identity of low side, fixed separately for each deterministic graph.

Union-bound over the O(M²) net graphs with J>3. There is simultaneous high-probability O(log n) active-edge cap for ALL actual SPD shapes: any set of actual selected requests of one common shape is contained in active edges of its nearest deterministic net graph by §1. This includes all actual affine/radius choices (the shape-only necessary strip holds after exact selected-boundary adjustment as already proved), so an adaptive palette cannot evade it. No correlation assumption across shapes or between their graphs is used.

## 4. Global lower and transfer

On the simultaneous demand count event (3) and all-shape cap event of §3, any repertoire serving the actual cross-pair family must have cost

    >= c M log n / (C log n) >= c' M
    = c' n^(6/5)/(log n)^(1/5).

This is a lower bound for the full actual all-pair palette. Couple Poisson count of mean n/2 to an infinite iid sequence; with probability tending to one its count is <=n. The real pair palette is inclusion-monotone, so the fixed-size iid stock has at least that cost. The moment consequence follows from the high-probability lower. The previously proved upper O(n^(6/5)) for all fixed moments remains valid; for analytic nonellipses the recent quantitative analytic theorem gives some negative log power beta_Gamma>0. The present stronger lower limits any such optimal upper exponent to at most 1/5.

## 5. Revised global scale transition conjecture (UNPROVED upper)

The earlier global analytic conjecture extrapolated the finer rare-guard local theorem, predicting Theta(n^(6/5) loglog n/log n). The coarser scale lower (1) now rigorously refutes that extrapolation, even for analytic nonelliptic ovals. This is an example of an essential distinction between sharp microscopic critical-window coverage and full all-scale physical palette cost.

At cell width h=s n^-6/5, s>=1 a moderate polylogarithm, there are M_s≈n^6/5/s cells, active probability p≈s³ n^-3/5, and the typical incidence load of a bounded-degree strip graph has order

    lambda_s≈M_s p²≈s^5.

Rare-guard demand count is then order M_s lambda_s. At s=1 the previous exact local order is governed by high-occupancy intersection multiplicity logM/loglogM; at s=(log n)^(1/5) the single-shape load already rises to log n, and the explicit all-shape extreme cap cannot improve its order. This coarser crossover provides the stricter global lower. For still coarser scales the common direction-mesh upper is O(M_s), decreasing as s increases. This suggests the following natural replacement conjecture:

    For every fixed real-analytic strictly positively curved nonellipse
    and fixed comparable arclength density, the COMPLETE physical free-SPD
    strict pair palette has expected/typical order
                    Theta(n^(6/5)/(log n)^(1/5)).

The lower is now proved here even without analyticity. The matching upper is OPEN and cannot be inferred from the sharp local finer-scale theorem: it needs quantitative covering across all intermediate loads lambda_s, rank-degenerate geometry, variable true gap scales, and physical full-stock controls. It is conceivable that analytic finite-order rank-degenerate loci create further slowly varying penalties, so this replacement conjecture can itself be false. Its value is that it predicts a new natural exponent coming from the intersection of microscopic rare-pair statistics and extreme shape-incidence coverage, rather than indiscriminately reusing the local r cover. The earlier smooth arbitrary-slow zero-atom counterexample explicitly prevents extending this conjectural upper to all smooth atom-free ovals. Keep this conjecture separately labeled, not part of the proved lower.

## Dependencies

c4_nonellipse_oval_loglog_lower_final (uniform all-PSD graph degree-tail (2) and deterministic scale-free geometric reduction, refined here with new activation load), c4_positive_curvature_oval_power_final (physical necessary strip, three-rank nonellipse lemma, full monotone coupling), c4_growing_rank_cover_sharp_local_final (contrasting finer local sharp result only), c4_quantitative_analytic_log_saving_final (current non-optimal global upper; not dependency of lower).
