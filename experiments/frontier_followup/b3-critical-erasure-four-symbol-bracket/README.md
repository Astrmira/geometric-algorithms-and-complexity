# B3 density-four critical erasure: four-symbol bracket

At (c=4+o(1)), (n\varepsilon^2\to\lambda\in(0,\infty)) in the same common pair-erasure model, the unlabeled hyperedge recovery coefficient is rigorously bracketed by
```
0.5544749503 < κ < 0.5544752524 .
```
Gap <3.021×10⁻⁷. This is not exact recovery of the hidden labels or a new threshold at a different density.

The [confidence-genie upper](../b3-critical-confident-genie/README.md) is unchanged in logic; use likelihood-grid mixed ratios (3/500,1) and then (1/250,1/10,1), always with both pure reveals. Boundary and truncation truth are upper-bound information, not usable by the lower procedure. The arithmetic is outward safe and the last step bounds 6,624,618 root profiles including overflow accounting. Both final bracket endpoints round outwards only.

For the lower bound, keep the same prior, leave-out fit and exact baseline binary child (a=.00021651, b=.99994281) from the [three-symbol procedure](../b3-critical-erasure-ternary-report/README.md). On count ≤42 the third-stage posterior sends four symbols split at 1/200, 3/20 and 19/20, with upper bins including ties. Count overflow in this child emits low. The root retains the three regular factor coordinates through total 42 and the seven other coordinates through total 4; all rejected root profiles report **one common sentinel**, never the true state. Thus the class-dependent probability of reaching the sentinel is preserved, not thrown away. The exact floor calculation covers 1,757,271 profile rows including that sentinel.

In detail, conditioning the child on count ≤42 changes its true output row in TV at most the Poisson tail τ; rounding three entries and completing the fourth costs at most 3·10⁻²⁴. Coupling along the expected 24 child ports gives root observation-joint TV at most (24(\tau+3\cdot10^{-24})). For each retained row the floor arithmetic loses fewer than four units of 10⁻²⁴ in conditional mass; the missing mass goes to the **same** sentinel, so row TV is bounded by four units times the number `binom(45,3) binom(11,7)` of profile slots. The coefficient (1/3+UG²/2) has the TV modulus ≤10 and the score-floor modulus used in the earlier three-symbol proof. The code explicitly deducts both errors. The lower proof does not expose labels inside a neighborhood.

Run `python -B lower.py | diff - LOWER.txt` and `python -B upper.py | diff - UPPER.txt`. Standard-library exact arithmetic only. These are directed certificates on the asymptotic local experiments, not sampled estimates.
