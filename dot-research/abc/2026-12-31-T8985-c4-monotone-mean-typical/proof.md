# A monotone iid power-law principle: expected exponent forces typical exponent below one

## Theorem

Let P_n be n iid observations from any fixed distribution (indexed samples or finite set stock, as appropriate). Let T(P) be a measurable positive stock statistic, T(P)≥1 for nonempty stocks, monotone under **every** inclusion P⊂Q, not merely along one insertion order. Suppose T(P_n)≤C n^k deterministically a.s., k>0 fixed, and

    lim_(n→∞) log E[T(P_n)]/log n = α.

Then:

1. If 0≤α<1, log T(P_n)/log n → α in probability.
2. If α=k, the same conclusion holds for any k>0.
3. In particular, for a true inclusion-monotone repertoire cost 1≤E(P_n)≤n, every expected logarithmic power exponent (necessarily in [0,1]) equals its limiting typical exponent.

No concentration of individual demands, disjointness of their witness events, density hypothesis, geometry or smoothness is used. This does not assert the same result for an intermediate exponent 1≤α<k when k>1. Nor does it apply to sample-derived candidate banks in which adding an observation can lower the optimum.

## Proof

Write T_n=T(P_n), p_m(t)=Pr(T_m>t) for real t≥0. For any integers m≤N, partition the first m floor(N/m) observations of an N-sample into independent m-point stocks. Inclusion monotonicity implies

    Pr(T_N≤t) ≤ (1−p_m(t))^floor(N/m).

In particular if Pr(T_N≤t)≥δ>0, then

    p_m(t) ≤ (−log δ)/floor(N/m) ≤ C_δ m/N,

where floor(N/m)≥N/(2m). For m>N, the last bound remains valid after choosing C_δ≥1, simply because p_m≤1. Thus the block amplification inequality holds for all m≥1 whenever a large stock has a positive probability of being at most t.

For any ε>0 the assumed mean exponent and Markov's inequality give Pr(T_n>n^(α+ε))→0. If α=0, T_n≥1 gives the desired lower bound deterministically. Henceforth consider α>0.

### Case 0<α<1

Fix η with 0<η<1−α. The expectation exponent implies E T_l≤l^(α+η/2) for all sufficiently large l. For real t large, set L=floor(t^(1/(α+η))). Then

    Pr(T_L>t) ≤ E T_L/t
              ≤ t^((α+η/2)/(α+η)−1)
              = t^(−η/(2(α+η))) < 1/2.

Using block amplification with this L and δ=1/2, together with L≥(1/2)t^(1/(α+η)) for large t, yields the following **global** tail bound for all m≥1 and t large, with a constant depending only on η:

    p_m(t) ≤ C_η m t^(−1/(α+η)).

For bounded t it is harmless to increase the constant (we will use it only for growing positive thresholds).

Suppose the desired lower probability bound is false. Then for some ε with 0<ε<α (larger tolerances follow from these), some δ>0, and a sequence N→∞,

    Pr(T_N≤N^(α−ε))≥δ.

For all t≥N^(α−ε), the same lower probability bound holds; block amplification gives p_m(t)≤C_δ m/N. Combining with the global tail bound, integrating the nonnegative tail of T_m, and letting the upper integration endpoint go to infinity for an upper bound, we obtain

    E T_m ≤ N^(α−ε) + C m ∫_(0)^∞ 1/max(N,t^(1/(α+η))) dt.

The exponent 1/(α+η)>1 is essential. Splitting at t_0=N^(α+η), the first integral is t_0/N=N^(α+η−1), and the second integral is

    ∫_(t_0)^∞ t^(−1/(α+η)) dt
        = ((α+η)/(1−α−η)) t_0^(1−1/(α+η))
        = ((α+η)/(1−α−η)) N^(α+η−1).

Consequently

    E T_m ≤ N^(α−ε)+C' m N^(α+η−1).

Choose s∈(0,1) sufficiently close to 1 that sα>α−ε, for example s=1−ε/(2α). Choose η>0 sufficiently small that η<(1−α)(1−s). Then α+η<1 and

    s+α+η−1 < sα.

Take m=floor(N^s), so m→∞ and log m/log N→s. The last expected-value bound is O(N^(sα−c)) for some fixed c>0 (both exponents are strictly below sα). This contradicts E T_m=m^(α+o(1))=N^(sα+o(1)). Thus for each ε>0, Pr(T_n≤n^(α−ε))→0. Combined with Markov this proves convergence in probability.

The polynomial envelope k was not needed in this case beyond finiteness of the assumed means; the integrable global tail estimate is sufficient. In particular the theorem applies to monotone k-demand repertoire costs whenever their mean exponent is strictly below one, even if E≤n^k.

### Case α=k>0, in particular α=1 and T_n≤Cn

Fix ε>0. Choose s∈(0,1) and ρ>0 small enough that s(k−ρ)>k−ε and ρ<k. Choose η∈(0,ρ) so small that sη<1−s. Put m=floor(N^s). The mean exponent gives E T_m≥m^(k−η) eventually. Since T_m≤Cm^k,

    E T_m ≤ m^(k−ρ)+C m^k Pr(T_m>m^(k−ρ)),

hence Pr(T_m>m^(k−ρ))≥c m^(−η) eventually (because m^(k−ρ)=o(m^(k−η))). The N stock contains floor(N/m) independent m-blocks. With probability at least

    1−exp(−c floor(N/m) m^(−η)) → 1,

one block exceeds m^(k−ρ). The convergence follows from 1−s−sη>0. Monotonicity transfers this block value to the larger stock. Since m^(k−ρ)>N^(k−ε) eventually by the strict s choice, we obtain Pr(T_N>N^(k−ε))→1. Together with Markov (or the upper envelope) this proves the result.

## Sharp boundary of the argument

For 0<α<1, the proof averages a tail with integrable power t^(−1/(α+η)), and depends critically on exponent <1. At exponent k it instead uses the trivial maximal envelope and small-polynomial loss amplification. These mechanisms do not prove equality for arbitrary intermediate α between one and k. We neither assert nor deny a counterexample there. The hypothesis of unrestricted inclusion monotonicity is also essential for the independent-block comparison: a sample-restricted candidate bank whose newly added point activates a previously unavailable shape may violate it. This distinction is exactly what occurs in the random pruned Cartesian-tree countermodel, and no contradiction is implied.

The theorem is a short probabilistic reduction; no claim of priority over all possible existing monotonicity/quantile lemmas is made.
