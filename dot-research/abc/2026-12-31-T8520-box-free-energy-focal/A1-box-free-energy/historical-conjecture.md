# Historical conjecture: annealed entropic crossover in actual box near-tie coefficients

Proposed 2026-12-31 approximately 12:20–12:24 UTC, before the finite-type proof and explicit Gibbs optimization in the neighboring resolution packet.

For the positive orthant subset-sum range volume V_f(r) appearing in true coordinate-box multiway margin coefficients, fix 0<γ<ln2 and extreme rank

    r_f=ceil((1−e^(−γ f)) 2^f).

For a mean-one probability law µ on nonnegative weights, define the conditional Bernoulli subset-sum large-deviation rate

    I_µ(q)=sup_{λ≥0}{λ q−∫ log[(1+e^{λ x})/2] dµ(x)}.

Let q_γ(µ) be the inverse upper-tail rate at γ, with q=1 if the support endpoint is reached first. The conjectured annealed exponential coefficient law was

    lim (1/f) log[f! V_f(r_f)]
       = sup_{µ: mean=1} {−log q_γ(µ)−D(µ||Exp(1))}.

This proposed a genuine thermodynamic entropy/competition crossover between fixed-proportion subset-rank Gaussian margin corrections and the all-vertices simplex range volume 1/f!. A naive empirical-distribution/Sanov argument would not have sufficed: rare sets of only o(f) exponential weights can carry a positive fraction of total mass, and their probability can be exponential on exactly the scale of the proposed limit. Such condensates might dominate an exponentially tilted volume despite being invisible to a weak limiting empirical law. The original conjecture therefore explicitly left open either excluding them or adding a condensate phase to the functional. Mean-one law endpoint and atomic quantiles also needed explicit treatment.

The neighboring theorem packet resolves the conjecture via a direct discretized volume proof, not the naive Sanov heuristic, and gives an explicit unique Gibbs optimizer plus an exponential exclusion of macroscopic/sublinear-weight condensation. This historical statement is retained separately to distinguish the conjecture from its later proof.
