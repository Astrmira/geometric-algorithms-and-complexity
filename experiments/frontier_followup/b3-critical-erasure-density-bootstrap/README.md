# Extend the B3 critical-reconstruction limit down to c=7/4

The exact asymptotic unlabeled incidence recovery probability proved in the [high-density tree-limit result](../b3-critical-erasure-tree-limit/README.md) holds throughout **every fixed c≥7/4**, with the same critical common-pair erasure scaling. Its value remains
```
exp(−3c λ − (9/2)c² λ (1−κ*(c))).
```
The prior result used the ambient density-four fitter itself to get an initial high-fidelity boundary. The original model and finite-depth/posterior/Poisson-statistical proof are otherwise identical. No claim about the region below 7/4, computational efficiency, or exact label recovery follows.

## A lower-density boundary and a finite noncontracting bootstrap

For prior p=13/25 and the same candidate four-type trained histogram, the [full-profile guard](../b3-conditioned-detection/README.md) compares the per-vertex union exponent to
```
c D(P || Q_r) + I(r) − H(p),   Q_r = Q·(1+r³(w−1)).
```
The dyadic endpoint check certifies strict positivity at c=7/4 everywhere on 0≤r≤.741 (12 exact tiles, maximal depth 8). It applies uniformly to typical true margins as before. Negative r cannot weaken the guard: Q_r moves further from Q_1 along the same affine family as r³ decreases, so the KL is at least D(P||Q_0); I(r)≥0, and cD(P||Q_0)>H(p) is separately checked. The fitting overlap can therefore be calibrated to .741 using the same independent validation, giving (a₀,b₀)=(.13468,.87568). For ambient c≥7/4, subsample only the leave-radius-out training slots to density 7/4+o(1), never the local tree.

At actual Poisson tree mean 21/4, allow a sequence of 17 legitimate coarse channels. On count ≤36 classify by the exact posterior threshold for that stage (table in check.py), and on the tail emit low. Each classified binary output is conservatively degraded to the stated rational (a_j,b_j): a_j exceeds the true false-positive probability and b_j is below the true true-positive probability. The first new channel (.13183,.87593) dominates E₀ by the two-symbol garbling construction. Later rows do **not** need to dominate their immediate predecessor: each is an attainable garbling of the corresponding unquantized T^j(E₀); the unquantized iterates are nonetheless Blackwell-increasing by the first-step domination. For larger c the same channels follow via independent local Poisson thinning, preserving the same first-step bootstrap.

For replay, drop the Poisson common exponential on total≤36, and use the exact integer mass denominator D^36·36!, where D clears all component-intensity denominators. The total-count law is label-independent; using the omitted geometric tail bound, the true low-tail high probability in the positive class is at least (1−tail) times its retained fraction, and that in the negative class is no more than its retained fraction. The verifier uses only these one-sided bounds. It certifies final (.02997,.99163) with factor affinity ≤.548384133<.55.

## Enter the same high-fidelity contraction

At depth 17 and deeper the lower tree experiment dominates the last channel, so its one-factor affinity is ≤.55. The upper/lower Poisson-tree affinity gap from the previous proof consequently shrinks by at most
```
2 sqrt(q/p) μ exp(−.45 μ) < .96,    μ=3c≥21/4.
```
The inequality is certified at 21/4 by a rational exponential lower bound and the multiplier decreases thereafter. Thus for d≥17, the two κ bounds are separated by at most 2·.96^((d−17)/2). Fixed d is taken first in the actual finite-n graph, and only then grows in the inequality sandwich. In particular the high-density proof extends without any additional control of growing-radius graph dependence.

Replay `python -B check175.py ../b3-conditioned-detection/check.py | diff - CHECK175.txt`. The optional intermediate threshold check uses check.py/CHECK.txt and reaches c=9/5 by the same mechanism. Neither check uses floating comparisons for proof acceptance.
