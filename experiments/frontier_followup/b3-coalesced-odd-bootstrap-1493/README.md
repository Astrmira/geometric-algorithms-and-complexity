# B3: coalesced odd-slot occupancy, c ≥ 1.493

Under the [critical tree-limit contract](../b3-critical-erasure-tree-limit/README.md)
(p=13/25, fixed-count planted model, n ε² → λ), the limiting optimal
**unlabeled incidence multiset** recovery probability is

    exp(−3cλ − (9/2)c²λ(1−κ*(c)))

for every fixed c ≥ 1493/1000. This is a sufficient density, not a
critical point, a latent-label guarantee or an efficient algorithm.

## Why coalescing helps

The [separate true-type occupancy proof](../b3-latent-slot-type-bootstrap-14977/README.md)
uses a product of ten separate univariate tests. A wrong label b attached
to a true-1 vertex is shared by all its incidences. Its tilts on true types
1 and 3 can move together. Testing a nonlinear function of the **sum**
captures a dependence missed by separate logarithms. No additional
information is available to the estimator.

Precisely, use two bins O={1,3}, E={2} for positive true slot types.
For each true label a sum log ψ_{bin,a}(D_{v,bin}) over its vertices,
where D counts all incident slots in the bin and ψ(k)=1/(1+C R^k).
Conditional on a typical true slot-type sequence the four asymptotic
means, ordered O0,O1,E0,E1 with q=1−p, are

    c · (2P1/q, (P1+3P3)/p, P2/q, 2P2/p).

Indeed each independent slot contributes a Bernoulli variable of order
1/n with probability its number of a positions divided by the number of
a vertices. The usual Poisson limit and uniformly bounded second moments
give convergence of the normalized expectation since log ψ has linear
growth. Replacing one slot changes the sum by at most 6 max log R.
Bounded differences and stability under arbitrary o(n) deletions follow.
This is one event under the truth, not one concentration assertion per
candidate.

In the with-replacement comparison, condition on the detailed paired
types of all slots for each fixed candidate. Within each g=(a,b),
the odd positions from slots of type 1 and 3 are **jointly iid** uniform
on the same group. They form a single occupancy experiment, independent
of the even positions and all other groups; the number of balls is the
sum, not two separately constrained Poisson totals. There are eight
experiments. Return to physical tuples at the same exp(O(1)) cost.

Use the [compensated logit tangent](../b3-compensated-logit-bootstrap-1502/README.md)
on each experiment. For x balls per vertex and compensation s, its
penalty is at least b x+J, a tangent lower bound on
−log E ψ(Pois(sx))−(s−1−log s)x. Thus every odd position pays the
same slope for its group regardless of actual slot type, but the odd
intercept is paid **only once** per vertex. In the verifier indices
1,2 denote O,E; b[3,g]=b[1,g] for g=2,3 (type 3 has only true-1
positions). Neither the true-type conditioning nor the candidate's
three separate slot constraints are coalesced. The resulting conditional
row moments are still cubic in overlap. The negative-overlap test,
uniform counting, leave-radius exclusion and calibration are unchanged.

## Exact certificate

At c=1.493 FIT through r=801/1250 used 37 Bernstein cells, max depth
13, lower margin at least 50633·10^−10. Using the same 40-report
channel method, 29 steps with Q=10^50, cutoff 25 give factor affinity
≤0.504091798. REACH call margin >1.20·10^−5 vs accumulated row TV
<5.17·10^−16; INVARIANT call margin >1.02·10^−5. At most 820
initial category floors and 25601 convolution floors per layer for
25 layers plus mixture floors fit inside 10^8/Q per step, as in the
[finite experiment proof](../b3-critical-erasure-bootstrap-157/README.md).
The verified contraction 2·.839 μ exp(−.47 μ)<.95 at μ=4.479
persists by monotonicity for all larger μ. Use training subsampling
and thinning to simulate the certified experiment there, retaining
the actual c in the tree limit. No fit-only extrapolation.

Replay from this directory with Python 3, NumPy and system GMP:
`OPENBLAS_NUM_THREADS=1 python -B verify_fast.py ../b3-conditioned-detection/check.py | diff - CHECK.txt`.
Alternatively substitute coalesced.py for verify_fast.py to use Python
integer multiplication. Floating computations propose a schedule only;
all acceptance inequalities use rational bounds.
