# Scale-optimized physical lower: global nonellipse log correction at least (log n)^−1/5

## Theorem and correction of the earlier conjecture

In the actual complete unrestricted-SPD strict pair-palette model, for every fixed C³ positively curved **nonelliptic** oval Γ and comparable arclength iid density, with probability tending to one,

    E(P_n) ≥ c n^(6/5) / (log n)^(1/5).                    (1)

All fixed positive moments have corresponding lower order c_u n^(6u/5)/(log n)^(u/5). This strictly strengthens the prior Ω(n^(6/5) log log n/log n) bound.

It also **refutes** the previously proposed global analytic-nonconic order Θ(n^(6/5) log log n/log n) (the local rare-macrofamily result at h=n^(-6/5) is unchanged). The issue is optimizing the guard-cell scale: the palette is required to cover every actual pair, not just the critical scale for the conic model. The stronger lower chooses cells larger by (log n)^(1/5), where the expected number of active edges in a typical shape strip increases to logarithmic order, while the number of actual guarded pair requests increases by (log n)^(4/5). This leads to a different natural global crossover exponent. A matching global upper at this log exponent remains to be proved (elsewhere we investigate it); no sharp coefficient is asserted.

## 1. Deterministic physical graph ingredients unchanged at the new scale

Use the nonellipse three-rank rectangle from c4_positive_curvature_oval_power_final/proof.md §§5–7 and c4_nonellipse_oval_loglog_lower_final/proof.md §§1–2. On fixed small separated arcs I,J, with a positive margin in the larger derivative rectangle, for any trace-one PSD Q and cell centers p_i,q_j spaced by h, the deterministic sublevel graph |F_Q(p_i,q_j)|≤C h satisfies:

* one side has max degree O(1) (or graph empty);
* the other side has max degree O(√H), total edges O(H), H=1/h;
* on that high-degree side the sharpened tail is #{v:d_v≥D}≤C H/D² (for all D≥1).

The constants are independent of h and Q. The proof of the degree tail in the cited packet is entirely deterministic, based on uniformly nonzero first/second derivatives from the three rank determinants; it did not require the former Poisson intensity/guard scaling. The same result holds for any fixed enlarged threshold C h.

For an actual selected pair whose endpoints have both true adjacent gaps ≤h, the exact physical necessary condition for its Q is |F_Q(actual p,q)|≤C h, uniformly over all SPD (including arbitrarily eccentric) by the chord D_Q criterion. Replacing endpoints with their h-grid centers and replacing normalized Q by a nearby point of a deterministic O(h)-net of the compact trace-one PSD disk (O(H²) points) preserves the inequality with an enlarged fixed threshold. Consequently uniform active-edge capacity of these net graphs controls the number of actual guarded requests served by ANY physical shape.

## 2. New scale and actual demand count

Write M=n^(6/5) (rounding would not matter), A=(log n)^(1/5) and use

    h=A/M,    H=1/h=M/A,    A^5=log n.

Poissonize the original sample with mean n/2. In the fixed separated arcs split into full arclength cells of width h and activate a cell if it contains at least 3 actual stock points. A middle point of such triple is its actual representative, with both true adjacent gaps ≤h, and the two guards ensure every pair of representatives from the opposite arcs is a nonadjacent actual request. Full cells have independent actives with probabilities

    c H^(-1/2) A^(5/2) ≤ p_v ≤ C H^(-1/2) A^(5/2).

Indeed cell mean is Θ(nh)→0, third-count probability Θ((nh)^3)=Θ(M^-1/2 A³)=Θ(H^-1/2 A^(5/2)). Each arc contains Θ(H) full cells, so mean active count Θ(√H A^(5/2))=Θ(√M A²), tending to infinity. Bernoulli Chernoff (or variance) gives with probability tending to one Ω(√M A²) representatives in EACH arc, hence

    Ω(M A⁴)

distinct actual cross-pair requests. We have not multiplied dependent pair events in a probability estimate; the product of the two realized arc counts is exactly the number of requests.

## 3. Every physical shape serves only O(log n) of the new-scale requests

Fix one deterministic net graph and choose its high-side and bounded-degree low-side as in §1. First expose independent active indicators on the high side. Write d_v for its degrees. Split at D_*=H^(1/3).

The number of vertices with d_v>D_* is O(H^(1/3)) by the deterministic degree tail. Their active expected count is at most

    C H^(-1/6) A^(5/2),

which is ≤H^(-1/7) for all large n (A is polylogarithmic and H polynomial). For any fixed K choose a fixed integer ℓ sufficiently large; the union bound over ℓ distinct active vertices gives probability O(H^(-K)) of ≥ℓ active among these high-degree vertices. Their active degree contribution outside this exceptional event is O_K(√H) since max degree O(√H).

On the lower-degree portion of the high side, the independent summands X_v=d_v B_v/H^(1/3) lie in [0,1], with total expectation ≤C H^(1/6) A^(5/2) using Σd_v≤CH. The inequality E e^X≤1+(e−1)EX on [0,1] and Markov show that their sum is O(H^(1/6) A^(5/2)) outside probability exp(−c H^(1/6) A^(5/2)) (take a sufficiently large fixed multiplier of that deterministic upper bound in the exponential tail). Thus their actual degree contribution is O(√H A^(5/2)).

Combining both parts, the total number S of high-side incident edges counted with high active endpoints satisfies

    S≤C_K √H A^(5/2)

except probability O(H^(-K)). Since A≥1 this also absorbs the O_K(√H) part. Conditional on this good exposure, at most S low-side vertices meet at least one active high-side edge; their own actives are still independent and have total expected count at most

    p_max S≤ C_K A^5 = C_K log n.

For any target K', choose threshold B=C'_(K,K') log n large enough relative to this deterministic mean upper bound. The Bernoulli count Chernoff/union bound Pr(X≥B)≤(e EX/B)^B then gives probability O(H^(-K')) (log H=Θ(log n)). Each active low-side vertex has only O(1) incident edges, so the actual graph has at most O_{K,K'}(log n) edges with both endpoints active outside arbitrarily small inverse-polynomial failure probability, uniformly for each fixed net graph. All constants are independent of that graph; high/low-side identity may vary with Q.

Union bound over O(H²) net points (choose K,K'>4) proves that with probability tending to one EVERY normalized actual SPD shape, by the physical necessity/net transfer in §1, serves at most O(log n) of the actual representative cross-pair requests. This includes any possible shape chosen adaptively using the stock, with arbitrary condition number and real coefficients, not just the sufficient interior strip family.

## 4. Lower and fixed-size transfer

Intersect this capacity event with the Ω(M A⁴) actual demand event. Any palette must contain at least Ω(M A⁴/log n) actual shapes, since no one shape can serve more than the uniform capacity. Thus

    E(P_Poisson) ≥ c M (log n)^(4/5)/(log n)
                 = c M/(log n)^(1/5)

with probability tending to one. Couple the original Poisson(n/2) count with first n independent μ draws; the Poisson count is ≤n with probability tending to one. Physical palette inclusion monotonicity transfers the lower to the full fixed-size sample, even though the guarded representatives' neighborhoods may change after inserting points (we transfer a lower on the OLD stock's true palette, not activity monotonicity). This proves (1) and its moment lower.

## 5. Why the former sharp-rate prediction fails, and new plausible crossover

At a more general polylogarithmic A=h M, the rare demand count is Θ(M A⁴), while the natural active-strip mean is Θ(H p²)=Θ(A^5). At A≈1 the earlier one-scale capacity O(log n/log log n) leads to n^(6/5) log log n/log n, and a generic local macrofamily can indeed be covered with its own logarithmic improvement at that restricted scale. However by increasing A to (log n)^(1/5), the active-strip mean reaches Θ(log n) and the uniform-capacity argument still gives O(log n), now on many more actual requests. The resulting stronger global lower invalidates the old global conjecture: the ratio of (1) to M log log n/log n grows as (log n)^(4/5)/log log n.

A new natural speculation for fixed analytic nonellipses is a global order M/(log n)^(1/5), possibly with a slowly varying log-log factor when deriving optimal covers. This is explicitly a conjectural upper at the time of this packet. C∞ atomless curves without analytic quantitative control can converge arbitrarily slowly as already shown by the near-hyperbola construction, so neither a universal smooth rate nor an analytic leading coefficient is concluded.

Dependencies: c4_positive_curvature_oval_power_final/proof.md (actual geometry and three ranks); c4_nonellipse_oval_loglog_lower_final/proof.md §§1–2 (deterministic high-side degree tail); c4_generic_macro_log_saving_final/proof.md (old restricted-scale upper, not needed for the new lower proof). The new guard-scale optimization and changed two-stage exposure are derived here.
