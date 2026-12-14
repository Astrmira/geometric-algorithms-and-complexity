# B3 critical erasure: a four-symbol confidence genie tightens the upper bound

At c=4+o(1) with nε²→λ∈(0,∞) for the actual common pair erasure, certify **κ<.55447531**, improving [the previous erasure-genie ceiling .55447540](../b3-critical-asymmetric-erasure/README.md). The [three-symbol attainable scheme](../b3-critical-erasure-ternary-report/README.md) gives κ>.55447435, so the remaining coefficient interval has width <9.6×10⁻⁷. Boundary truth is still a genie for the upper bound, not true labels available to the lower algorithm.

## More informative finite confidence projection

Represent each output of a binary-input channel as nonnegative row masses (a,b). Fix a sorted likelihood-ratio grid with extreme rays 0 and ∞. Split an output vector on the two adjacent rays enclosing b/a. Collect the pieces on each ray into a single output. This finite experiment Blackwell-dominates the original: given the ray, sample an original output with probabilities proportional to its allocated mass; those probabilities are the same for both labels because the ray fixes their ratio. Pure reveals handle the endpoints. The older erasure genie is the special case with only one finite mixed ray, 1.

A conservative numerical implementation may retain **less** than the true allocation on any mixed ray: attribute the unspent first- and second-row masses to the two pure reveals. This still dominates the original, since its retained portions fix the simulation probabilities within each ray, and unused portions can be simulated from their true input provided by a reveal. It also applies when discarding whole high-count profiles. Thus neither finite precision nor truncation can accidentally remove uncertainty and then renormalize it in the wrong direction.

## Exact layer and coefficient calculation

Start with the same actual prefix-disjoint genie boundary and the prior local Poisson profile law, p=13/25 and factor rate 12. Project after two successive levels onto ratio grids `{0,1/25,1,∞}` and `{0,1/100,1,∞}`. Every profile uses all unordered pair types of the previous output alphabet, not a correlation scalar. The factor-parent experiment takes independent child channels conditional on the true child spins; their degenerate one-child marginal is inherited. Blackwell simulation composes over these independent channels and the Poisson counts. The final profile coefficients are from the resulting stronger experiments, including exact pure-label overflow.

The checker uses integer units 10⁻²⁴. A Poisson mass is lower-enclosed by a rational bound on exp(−12) from a truncated exponential series plus a geometric remainder; the common exponential's relative deficit is <10⁻²⁴. The three leading bin counts are enumerated through total 42. The remaining bins are separately enumerated through total 4 without extra exponential factor; each of their intensity powers divided by its factorial is ≤1 by the exact max intensity bound. Flooring the two products and their combined mass loses fewer than four integer units of each included true profile probability. Unlisted profiles and all unretained mass are treated as truthful reveals.

For an internal ray of ratio l and adjacent ratios l₀<l<l₁, its first-row contribution is the nonnegative minimum of (b−l₀a)/(l−l₀) and (l₁a−b)/(l₁−l), with the second expression replaced by a when l₁=∞. Each uses the worst relevant interval endpoint of the enclosed profile masses. The final total on each mixed ray is rounded still downward to realize its ratio exactly. These tent queries and all posteriors are treated by rational/integer arithmetic.

The final strongest constructed genie coefficient uses the same prior Gini formula and adds an explicit 10⁻¹³ error bound for flooring scores on a 10⁻¹⁴ grid. The root replay uses 1,560,110 profiles including overflow accounting. It establishes this strict upper bound at density four, not equality, exact color recovery or behavior at another density.

Run `python -B check.py | diff - CHECK.txt`. This full replay uses only the standard library; it is intentionally an exact certificate and not an efficient hidden-label algorithm.
