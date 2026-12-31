# Near-linear iid Delaunay exponent suffices, and is incompatible with a fixed-law full-log window

This is a rigorous asymptotic refinement of the preceding fixed-law prefix theorem. The stock law is again atomless and GP almost surely. Write D_m=E[e(DT of m iid actual sites)].

## Forward: every near-linear expected exponent law has sublog net overhead almost surely

Assume only
                              D_m=m^(1+o(1))
or the corresponding upper order, i.e. for every ε>0 there exists C_ε with D_m≤C_ε m^(1+ε) for every m≥1. For every fixed 0<α<β≤1, almost surely
           sup_{k: N^α≤R=N/k≤N^β} τ_k(P_N)/(R ln R) → 0
as N→∞ along ALL prefix lengths. This improves the polylog expected graph complexity sufficient condition in the main proof file.

For a fixed ε>0, the actual history of M exchangeably ordered sampled points has expected total newly born Delaunay edges at most
                      Σ_(m=2)^M 2 D_m/m ≤ C_ε' M^(1+ε).
With M binomial of mean r≥1, the usual exponential-tail moment yields E M^(1+ε)=O_ε(r^(1+ε)). Thus the conditional history envelope Y_{h,j} in the same dyadic prefix coupling of the main proof has E Y≤C_ε'' r^(1+ε), where r=2·2^h/k is that block's maximal expected sample size. Markov at level C_ε'' r^(1+ε)h^4, union over its O(h) dyadic thresholds, and Borel–Cantelli give almost surely all sufficiently large blocks with
                        D_k(P_ν)/R ≤ C_ε''' R^ε h^4
simultaneously for all prefix lengths ν in the block and dyadic k≤ν, R=ν/k. By the actual density-to-net theorem and dyadic rounding of arbitrary k,
                        τ_k(P_ν)/R ≤ C_ε''''+C ε ln R+C ln h,
where C in the last two terms is the absolute deterministic density theorem constant, independent of ε. On a fixed polynomial R-window ln R≥α lnν, the constant and ln h terms divided by ln R vanish. Take a countable sequence ε=1,1/2,1/3,… and intersect their probability-one eventual events; the limsup is at most C ε for each, therefore zero.

The exact cumulative birth-pressure quantity for this argument can alternatively be taken to be
                     B_μ(r)=r+Σ_(m=2)^ceil(2r) 2D_m/m .
The expected ever-born history with binomial M of mean r is O(B_μ(r)): on M≤2r use the displayed sum, and on M>2r use at most binom(M,2) distinct edges ever, with binomial squared-size tail O(r² e^(−c r))≤O(r). Thus B_μ(r)=r^(1+o(1)) also suffices. There is no assumption on a particular sample's incremental insertion time or actual throughput.
For completeness normalized expected edge density is monotone downward: for m'≥m≥2, choose a uniform m-subset of the iid m'-sample; every edge of the larger sample with both endpoints kept stays a genuine edge upon deleting other sites. Hence D_m/binom(m,2)≥D_(m')/binom(m',2). In particular B_μ(r) also bounds D_floor(r) up to an absolute constant (sum m∈[r/2,r]); the two near-linear-exponent hypotheses are equivalent, but the cumulative pressure expression identifies the precise quantity used by prefix coupling.

## Reverse: uniform fixed-law full-log lower requires polynomially superlinear true expected graph size

Suppose instead one iid GP law has the following uniform fixed-law property: for some constants 0<α<β≤1, c>0, almost surely for all sufficiently large N and every k in the polynomial window N^α≤N/k≤N^β, one has
                            τ_k(P_N) ≥ c (N/k) ln(N/k).
Then there is δ=δ(c)>0 such that EVERY sufficiently large integer m satisfies
                             D_m ≥ c' m^(1+δ).                (1)
The same conclusion holds if the lower is only with probability bounded below along the deterministic chosen pairs below.

Fix θ∈(α,β), so θ<1, and let N_m=ceil((2m)^(1/θ)), k_m=floor(N_m/(2m)). Then R_m=N_m/k_m=2m(1+o(1)), and for large m the threshold is in the allowed polynomial window. The almost-sure eventual assumption ensures the probability that this particular stock has the fixed-factor lower tends to one. The deterministic expected-Delaunay inverse theorem then implies
                   D_{k_m}(P_{N_m}) ≥ R_m^(1+δ)
on that event, using δ>0 determined by c. Taking expectation over the iid stock yields E D_{k_m}≥c''m^(1+δ) for large m. But E D_{k_m}=E D_M for M∼Bin(N_m,1/k_m) of mean R_m≈2m. For M≥m, monotonicity of normalized iid edge density gives
                   D_M ≤ [binom(M,2)/binom(m,2)] D_m.
The expectation of the displayed factor on M≥m is bounded by an absolute constant because E M²=O(m²). On M<m use D_M≤m² and the binomial lower-tail probability exp(−Ω(m)); its contribution is o(1). Therefore E D_M≤C D_m+o(1), which establishes (1). We do not require monotonicity of D_m itself, only of the exact pair density.

Thus any putative iid full-log universal law in 3D must carry a genuinely polynomial superlinear expected Delaunay edge exponent at every sufficiently large scale. This is stronger than the statement that some rare samples or a subsequence of deterministic stocks have many edges. It also does not imply that such graph growth suffices: the true moment-curve law is maximally neighborly but still has linear ball nets, and our lex/K-lifting and atom-reuse theorems expose other failure mechanisms.

The underlying actual edge survival identity (old pairs cannot acquire an edge by inserting points), exchangeable prefix-history counts, and normalized missing-pair monotonicity have independent exact physical controls in the main file's check.js and the separate deficit-flow conservation packet. The asymptotic probability arguments here are analytic consequences, not new numerical geometry tests.
