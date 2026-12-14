# B3 overlap fitting with compensated collision occupancy
Distinct strengthening of the conditioned fitter in fixed-count planted B3. Same p=13/25 cubic factor, both original exact incidence-erasure and actual local-tree contract unchanged. Full FIT/REACH/INVARIANT exact bootstrap at c=1.503 completed EXIT0. Same exact statistical incidence-erasure limit for every fixed c≥1.503 using old thinning and fixed-depth procedures. This is not a new threshold for computationally efficient label recovery.

## Observable typical collision count
In addition to the true type census and the usual candidate type-fit event, intersect with the probability-one-in-limit event that (Y=\sum_v\binom{D_v}{2}=n(3c)^2/2+o(n)) on bulk edges. Y counts pairs of distinct slots incident on the same physical vertex. Given actual true labels, independent slots have vertex incidence probabilities uniformly (3/n+o(1/n)) from one-site marginal of the exact pure cubic weight; physical no-repeat model preserves this estimate. Then (E Y=\binom{m}{2}\sum_v P(v∈E)^2). Variance O(n): disjoint slot pairs independent, same-pair second moments ≤3 times expected overlap O(1/n), and pairs sharing one slot have product expectation ≤O(n^-2) by conditioning on that slot (≤3 vertices with each inclusion probability O(1/n)). Thus typical. Also \(\sum D_v^3=O_p(n)\) by uniform bounded factorial moments, so deletion of arbitrary o(n) bulk edges touches o(n) vertices and changes Y by at most (\sum_{\text{touched}}D_v²=o_p(n)) using Hölder. This protects finite-radius exclusions, erasure and calibration thinning. Fitter needn't know the latent truth types or even explicitly check Y since this is an event in the proof common to all tested candidates, not an added label oracle. Observed actual degrees are allowed physical data.

## Compensated Poissonization
Follow [the isolated-vertex-only proof](FIT-1511.md) for conditioning true types, with-replacement comparison exp(O(1)), and candidate fit product. For a fixed candidate subtype transcript, group g contains (n_g) physical vertices and (N_g) balls, incidence means (x_g=N_g/n_g); condition iid Poisson(x_g) occupancies on their total, with denominator at least inverse-polynomial. Let (ψ(k)=d^{k(k−1)/2}), d=243/250. (prod_v ψ(D_v)=d^Y), typical log mass per n (\log d(3c)^2/2).

For one group, insert (s_g^{\sum D_i}) (fixed on conditioned total), and then bound by removing the conditioning numerator. Exact Poisson identity gives
```
E[ψ(D)s^D] = exp((s−1)x) E_{Pois(sx)}ψ,
E[prod ψ(D_i) | ΣD_i=N] ≤ poly(n) exp[-n(f(sx)−(s−1−log s)x)],
f(x)=−log E_{Pois(x)}ψ(D), x=N/n.
```
The compensation is crucial; using s=1 carries Poisson total fluctuation not present in occupancy. We use fixed rational s=(1.149,1.0801,1.0801,1.1476), proposed to approximately restore tilted mean at x0=(4.95,2.75,2.75,4.91), but no stationary-point assumption is used in the checker.

f is convex on x≥0. Under tilted Poisson with probabilities (P_x(k)∝ψ(k)x^k/k!), one obtains (f''=(E_x D−Var_x D)/x²) for x>0. The size-biased D minus one has density ratio to D proportional to (ψ(k+1)/ψ(k)=d^k), a nonincreasing sequence. Hence stochastically smaller, yielding Var≤mean; continuity at x=0. Thus each compensated function convex. The tangent at x0 has slope (b=s f′(s x₀)−(s−1−\log s)) and intercept (J=f(sx₀)−s x₀ f′(sx₀)). Exact checker evaluates f and derivative using sums (A=\sum ψ(k) y^k/k!, B=\sum ψ(k+1) y^k/k!), (f(y)=y−\log A, f′(y)=1−B/A); truncate at k=35 with positive exponential-series upper tail and outward rational rounding. Use lower bounds both J,b, so line valid for every x≥0. b>0 for these s anchors.

The transformed per-slot factor for true j is sum of conditional paired subtypes (h=(g_l)) with weight (W_{h|j} s^{candidate}_{k(h)}\exp(-\sum_l b_{g_l})), where candidate type0 tilt is zero. All exponent factors bounded upward using reciprocal truncated positive exp; again exact rational Bernstein for row scope and log enclosures. Final union guard adds (log d(3c)^2/2+sum z_g J_g) to c-times tilted log comparison and I(r)−H(p). Two positivity directions matter: b is lower-bounded since exp(−b) must be upper-bounded, and −sign in log d correctly reflects low collision conditioning. No hypothesis about no repeats across slots or Poisson independence in finite conditioned native graph.

FIT only collision c/r/cells/depth/min margin×10^10: (1.500,.6340,36,14,75735), (1.501,.6350,35,13,42318), (1.502,.6361,35,14,152856), (1.503,.6371,34,13,71550), (1.504,.6382,35,14,137325), (1.505,.6393,37,14,34649), all exact exit0. Integrated c=1.503 exact replay used 40 symbols and 33 stages: schedule length 27530 SHA a8987c153ab05f9d493731b2b07a09911496a4dbe6b9dfeb4b2e712253fdb1ad; stage32 affinity .524847513, stage33 .511428785; REACH 1.2010977154440262e−05 vs rounding TV 4.116911868875975e−12; INVARIANT 820 categories min margin 1.2172669184751877e−05. C SHA 1091ec08c9a5db2d8daa4e5b5fe1846ea82d772a1810e6e5477d5d0a0bbef0b6. Overall exact exit 0. Prior common factor contraction <.95 for μ≥4.509 (verified exactly). No full result at smaller c. Source SHA 48c9cbc97f7fb879226ddcabf911a777919e040053787ddfb801a666feec5033. Replay `OPENBLAS_NUM_THREADS=1 python -B bootstrap1503.py ../b3-conditioned-detection/check.py`.

For a compact comparison of the canonical terminal output, pipe the
same replay through `python -B verify-receipt.py`. It ignores timings
but enforces both recorded hashes, all 33 stage records and decisive
final guards. The proof and the author's completed replay cover all
fixed c≥1.503 via the established thinning convention, not merely the
numeric fitting checks listed at smaller density.

The [degree-zero/one variant](FIT-1508.md), following the
[isolated-only variant](FIT-1511.md), is a separate fitter and full
certificate at c≥1.508. Its helper and source are retained as an
independent comparison, not as a dependency of the stronger c=1.503
end-to-end reconstruction result.
