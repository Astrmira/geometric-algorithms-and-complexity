# Odometer addendum: iid transfer down to the logarithmic threshold

Use exactly the compact support, atomless law μ and rational unit-ball family of [the odometer construction](../c1-compact-odometer/README.md). For iid draws, almost surely every sufficiently long prefix simultaneously has strong-net cost

    Ω((N/k) [1+log₂(1+log₂(N/k))])   for all integers log₂ N ≤ k ≤ N.

In fact for every fixed B≥0, the same conclusion holds on **every** length-N block starting at indices 0,…,floor(N^B), with constants allowed to depend on B. This is not an unrestricted family of starting indices as in the deterministic odometer. No iid claim for k<log₂ N is needed here. The improvement from (log₂ N)^4 is to control the finite heavy traces directly, without requiring relative accuracy on each individual input position.

## Witness library

For N,k in range set R=N/k. Choose A=128(B+10). For all R large enough depending on A, use the far-bank generation and window from §5 of the construction, z=log₂ R, parent count P=2^p, t=floor(z−p), t≤T<t+floor(log₂ D). Recall the mass of each retained-input position is ≥c/(P D·2^T), with c an absolute positive constant. In the local tables use threshold

    h=ceil(C D·2^{T−t})   with fixed C≥max{1,A/c}.

For sufficiently large R this is still ≤D⁵ since it is ≤1+CD². Each h-heavy local witness has μ-mass ≥A/R, by P·2^t≤R. The same projection argument requires at least Ω_A(P·2^t floor(log₂ D))=Ω_A(R [1+log₂(1+log₂ R)]) support points to hit these witnesses. The change to C affects only the constant and the lower cutoff for R. For bounded R use the single covering ball, which always contains all samples.

In this window across all its parents, there are at most

    M = P·2^T floor(log₂ D) ≤ R D log₂ D ≤ R²

retained-input positions for all large R. A local witness accepts **all** the support descendants of each accepted position and no other support points. This is because every clone has the same strict local signs, all unrelated tables and parents are excluded, and all later subtrees stay inside those margins. Pick one actual representative per position. Its finite incidence determines the entire support trace, irrespective of how many children and future descendants lie in a position. The ball tests lift to affine halfspaces on (p,||p||²) in dimension four. By the VC trace count there are at most Σ_{i=0}^5 binomial(M,i) ≤ 6M⁵ ≤ 6N¹⁰ distinct support traces here. Equivalently, a dependency among six homogeneous lifted rows prohibits shattering them, and the trace-count recurrence on deleting the last row adds just the patterns extending both ways (dimension at most four). The counting bound is not based on the number of children.

## Sampling

For one such witness and any fixed length-N block, its hit count is binomial of mean ≥Ak. Chernoff gives probability at most exp(−Ak/8) for fewer than k hits. The chance that a required witness fails for some k and some allowed block start is therefore at most

    12 N^{B+11} exp(−A log₂ N/8),

summable over N. Independence between overlapping blocks is not used. Almost surely, eventually every required witness is an empirical k-heavy test. Any empirical strong net is composed of support points, so the support lower bound applies. Taking the intersection over integer B also covers each fixed real B≥0.

Run python3 -B check.py for exact arithmetic controls on the polynomial trace price, rounding and summability constants.
