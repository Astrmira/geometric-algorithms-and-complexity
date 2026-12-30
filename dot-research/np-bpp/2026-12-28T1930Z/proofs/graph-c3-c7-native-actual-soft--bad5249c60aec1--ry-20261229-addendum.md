# Coarse soft partition, Mahler measure, and the exact moment/precision boundary

**Date:** 2026-12-29. Unnormalized finite policy partition functions, no universal evaluator or raw chart lower bound.

For a source with n binary inputs and m proper fixed-arity clauses, let U(x) denote unsatisfied count and choose t_soft=(log n)^(-A), A fixed positive. YES has exact U=0 and Z_t=sum_x t_soft^{U(x)}>=1. A fixed-gap NO with U>=delta m on every input has Z_t<=2^n t_soft^{delta m}=exp(−Omega(n log log n)) when m=Theta(n). Hence additive O(n) in logZ suffices to distinguish at that soft temperature. But for any cost with minimum u_min,

  −beta u_min <= logZ <= n ln2 − beta u_min,  beta=−ln t_soft.

Thus coarse log partition approximation is equivalent, up to O(n) tolerances, to approximating the minimum unsat within O(n/beta)=O(n/log log n); it is not automatically obtained from low-precision additive probability estimates.

## 1. Mahler equivalence

Define the univariate polynomial P(z)=sum_{j=0}^m (#assignments with U=j) t_soft^j z^j. It has nonnegative coefficients and P(1)=Z_t. For its degree d<=m, logarithmic Mahler measure M(P)=exp(average_{|z|=1} ln |P(z)|). Jensen's factorization gives M(P)=|leading coefficient| times product over roots max(1,|root|). The elementary symmetric coefficient formula therefore bounds each coefficient magnitude by the corresponding binomial coefficient times M(P). Also |P(z)|<=P(1) on the unit circle. Hence

  M(P) <= Z_t <= 2^d M(P),

and logZ differs from log M(P) by at most m ln2. A coarse Mahler approximation would therefore suffice. This is an identity/inequality, not an efficient evaluation of P or its logarithm; P's coefficients themselves sum over globally consistent assignments. The prior C3 determinant/Mahler route works when an efficient polynomial evaluator and its target coefficient structure are actually supplied; it is not automatically available for an arbitrary source partition.

For each binary bad indicator b, t_soft^b=(1+t_soft)/2+(1−t_soft)/2·(−1)^b. Thus the **normalized** soft partition Z_t/2^n is a nonnegative coefficient-sum-one mixture of cubic phases (for proper 3SAT bad indicators). The mixed or pure additive phase estimators can approximate this value only to their chosen absolute tolerance, even if the mixture expectation were mechanically evaluated. In the YES case normalized value can be as small as 2^{-n}; in fixedgap NO it is exp(−Omega(n log log n)). Inverse-polynomial or inverse-exp-polylog absolute accuracy does not separate those scales. This is the precise missing relative/cancellation-safe partition mechanism, not a failure of the phase oracle on its stated task.

## 2. Exact moment barrier transferred from the actual code policy pair

Use the previous actual regular LDGM YES/fixedgap NO inventory construction and its canonical odd policy charts. There q=Q3=3 wt(Bx+a), exact all-policy moment identity through the dual distance minus one, and YES includes q=0 while NO has q>=3 delta m on the entire stipulated policy chart. Both use n independent policy bits, m=2n. Their canonical soft partitions at t_soft therefore satisfy

  Z_policy,YES>=1,
  Z_policy,NO<=2^n t_soft^{3 delta m}=exp(−Omega(n log log n)).

Yet every polynomial moment in canonical actual penalty-owner bad bits through Omega(n) degree is equal on the two uniform laws, including the aggregate Q3 moments. Thus any computation using solely these truncated unconditioned risk moments as its data cannot obtain O(n) logZ approximations for both. The dense virtual GL rechart addendum extends exact moment identity to all sufficiently small coordinate pins in its specified chart; arbitrary affine conditions or actual source coordinate conditions remain outside that limitation.

The established type-preserving polynomial high-girth lift repeats the policy word and multiplies Q3 by its sheet count, preserving all moment identities and the partition gap (one may equivalently normalize cost by the multiplicity when comparing at the base policy scale). To avoid a scale mismatch, the O(n) gap assertion here uses **n actual policy bits**; comparing an O(physical lifted size) tolerance would use the actual multiplied q as above. In either case the canonical chart partition is NOT claimed to be the full raw affine odd-chart partition or full original source truth-cube partition.

The code is easy to decode by Gaussian elimination; indeed the next verified spectral-excess sign solver handles this structure. No general complexity lower bound, no assertion about arbitrary conditional queries, and no NP containment follows. This is a direct soft-partition interpretation of the existing exact moment carrier, not a new raw construction.
