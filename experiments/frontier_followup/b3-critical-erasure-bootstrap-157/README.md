# Exact B3 critical-erasure recovery for every fixed c ≥ 1.57

The [critical-erasure tree-limit theorem](../b3-critical-erasure-tree-limit/README.md) now applies at every fixed density c≥157/100, improving the [previous 7/4 certificate](../b3-critical-erasure-density-bootstrap/README.md). For the same prior 13/25, fixed-count planted model and scaling nε²→λ, the probability of optimal exact unlabeled incidence recovery tends to
`exp(−3cλ − (9/2)c²λ(1−κ*(c)))`.
This is an information limit, not an efficient algorithm or a result at lower densities.

## Reach an invariant finite experiment

The full-profile KL guard from the 7/4 proof closes on [0,.657] at c=1.57 using 16 dyadic intervals of maximum depth 9; the separate negative-overlap guard also passes. Fit on untouched slots with the same leave-radius-out conditioning and validation, giving the binary channel of overlap .657. At larger c use a subset of training slots at density 1.57+o(1) and thin tree factors independently when simulating the certificate.

At each of 19 stages add the displayed integer score of each unordered pair of child reports, then convert the sum into four reports at the three listed cutoffs; counts above 25 yield the default report. This is a legal garbling of the unquantized experimental update T. The checked four-report channel C is a slight degradation in the sense certified below. It is dominated by T^19(E0), and T(C) dominates C. No first-step monotonicity assumption on E0 is needed. Hence for every d≥19 the lower experiment dominates C.

The verifier uses rational pair probabilities and integer convolution at precision Q=10^42. All convolutions are lower enclosures: a single step loses at most 10 floor units from probabilities plus 10 per score bin from convolution in any retained layer. There are at most 25 convolution steps and 25·1024+1 bins. The Poisson weights use the rational lower exponential bound; their error is included in 10^8/Q per conditional row. Counts above 25 are mapped to the default, and no missing mass is exposed as extra information. Under iteration the per-row total variation uncertainty is at most 2μ times the previous error plus 10^8/Q by coupling both child reports per Poisson factor. The reachability receipt subtracts twice this cumulative error from the minimum call gap; the invariance check uses the one-step bound.

For distributions of posteriors at the same prior, ordering all call expectations E[(posterior−x)_+] gives Blackwell domination. In the finite case this follows from a martingale coupling: enforce row and column marginals and the moment at each column. A dual obstruction would give a convex maximum of finitely many affine functions whose expectation was smaller for the purported dominating law, contradicting ordered calls. The checker verifies dominance at all necessary breakpoints (outside the target support automatic by convexity; between source breakpoints the difference is concave). Call values change by at most twice the conditional total variation bound.

## Sharper factor contraction

For a nonnegative linear map L on two unnormalized likelihood masses, curvature comparison for H(a,b)=√(ab) has the bound
`(√A−√B)^2/(√A+√B)`,
where A=L00 L11 and B=L01 L10. Indeed D²(H∘L)/D²H in any nonradial direction is det(L)^2/(((Lx)0(Lx)1)/(ab))^(3/2), and the denominator before the power is at least (√A+√B)^2 by AM–GM. Rank-one and boundary cases follow by continuity.

Put t=q/p and let z∈[−1,t] be the centered posterior score of the other child. With that child's prior report mass w the bound equals √(pq)w f(z), where U=√((1+z)(1+t²z)), V=1−tz and f=(U−V)^2/(U+V)=(1+t)^4 z²/(U+V)^3. On the negative interval f(z)/|z| is maximized at −1: U+V increases since U'>t. On the positive interval it is maximized at t: (U+V)'≤(1−t)^2/2 by concavity and U+V≥2, so z/(U+V)^3 increases. Since E[z_+]=E[(-z)_+]≤q, the summed coefficient is at most √(pq)(q f(−1)+p f(t))<.839. Replace the two children successively and then exponentiate the factor affinity through Pois(μ), μ=3c. C has factor affinity <.53, so the upper/lower affinity gap contracts by at most 2·.839 μ exp(−.47μ)<.9 for all μ≥4.71 (the expression decreases there). The same finite-depth sandwich as before yields the exact limit, taking n→∞ at fixed d and only then d→∞.

Replay: `python -B bootstrap.py ../b3-conditioned-detection/check.py | diff - CHECK.txt`. Proof comparisons are rational; floats in the output only display diagnostics.
