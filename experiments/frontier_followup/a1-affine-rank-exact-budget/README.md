# A1: sharp d+1 worst-case exact distance calls under relative error

Consider fixed-dimensional Euclidean sites P and hidden query q.
An approximate site call returns any scalar between (1−ε) and
(1+ε) times the distance, adaptively, for fixed 0<ε<1. An exact
call returns that site's true distance, not merely a comparison.
The index may store exact site geometry in O_d(n) real words;
no query coordinates or off-site exact probes are supplied.
Use an h-net in the **covering** sense (every point of bounded
convex Ω is within h of P); the lower bound does not require
nor assert an h-separation condition. We count oracle calls, not
bit complexity. Under these rules the worst-case exact call
budget for zero-error NN is **d+1**, even with unlimited relative
calls. For ε=0 relative calls alone are exact.

## Upper bound on the actual surviving rank

Take any set S of surviving sites containing all NN minimizers;
for example after the multiscale relative-scalar route, keep the
terminal sites with score/(1+ε) no larger than the minimum
terminal score/(1−ε). All these sites lie within ρ²r_* of q,
where ρ=(1+ε)/(1−ε), r_* the true nearest distance. The route,
its degree and its approximate call count need no change.

For singleton S return its label immediately. Otherwise take
an affine basis b_0,...,b_r of S by incremental elimination,
r=affdim(S)≤d. Read exact distances only at those r+1 survivors.
For any p=Σ α_i b_i in S with Σ α_i=1,

    ||q−p||² = Σ α_i ||q−b_i||² + ||p||² − Σ α_i ||b_i||².

Expansion cancels both unknown linear and constant query terms.
Coefficients may have either sign. Thus every comparison including
fixed tie resolution is exact. Use O_d(|S|) arithmetic and
O_d(1) extra scratch beyond the stored survivor list. The stored
site data can also be distances only: fix a global affine basis,
store squared distances from each site to those at most d+1
landmarks, and recover its inner products relative to the first
landmark by polarization. Inverting the global difference Gram
matrix recovers affine coordinates and its quadratic form; affine
rank zero is trivial. This needs no global n² distance table.
This is exact arithmetic; near-degenerate bases may be ill
conditioned at finite precision. Without the routing constraint
one could also apply the same identity to S=P at linear query
work; the point here is preserving the short route and locality.

## Lower bound against adaptive choices: a common feasible reply tree

Use d+1 unit regular simplex directions u_i in R^d with
u_i·u_j=−1/d for i≠j (normalize the centered coordinate vectors
in the sum-zero hyperplane). Put p_i=δu_i with δ=ε/16,
Ω the closed radius-two ball at zero and h=3. For each omitted
index j take two candidate queries q_j^±=t_±u_j where

    t_±=−δ/d ± √(1−δ²(1−1/d²)).

Both are in Ω, t_+>0>t_−. At every i≠j the distance is exactly
one by the quadratic equation t²+2δt/d+δ²=1. At j the squared
distance differs from one by −2δt(1+1/d). Hence j is the unique
winner for + and strictly loses for −. The remaining distance
at j differs from one by at most 2δ by reverse triangle inequality
with any other site. Since 2δ<ε/(1+ε), **one** is a legitimate
approximate response at every site for all 2(d+1) queries.

Run any deterministic policy with all approximate and exact
answers set to one until it stops or attempts the (d+1)st
distinct exact site. Every prefix using ≤d exact sites is jointly
realizable: choose any omitted j and both q_j^± give that same
transcript, regardless of repeats or intermediate approximate
calls. They require different outputs. Thus a correct terminating
algorithm must reach d+1 on a genuine input. In fact under the
uniform distribution over those 2(d+1) queries any algorithm
capped at d exact sites has error ≥1/(2(d+1)), also after
averaging random coins. Zero-error randomization cannot lower
the hard cap. This is not a lower bound on the expected number
of calls for random data.

Ties are unnecessary. For each j the map taking q to its d
squared distances at i≠j has invertible Jacobian at both q_j^±:
the d−1 independent site differences span the facet direction,
and q lies off that facet since t_±≠−δ/d. By local inversion,
perturb the all-one **global** exact squared reply vector to
pairwise distinct entries sufficiently close to one. For every
omitted j both nearby solutions persist simultaneously (finite
intersection of neighborhoods); the missing site's strict
win/loss and the approximate-one slack persist. Use the corresponding
square roots as exact replies. Both winning labels are now unique.

The sharpness is worst-case over finite covering instances,
already at n=d+1, not a lower bound for all n or for h-separated
samples. If one requires comparisons instead of scalar distances
or forbids site geometry, the interpolation upper bound is not
being asserted. No ANN training or KKT design claim.

Run python3 check.py for exact rational interpolation and simplex
transcript controls. The interpolation identity is elementary
Euclidean distance geometry; the result is the matching
history-adaptive oracle budget with the preceding terminal filter.
