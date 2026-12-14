# C1 mass spread: exceptional centers and the entire iid threshold profile

This strengthens the [mass-spread obstruction](../c1-mass-spread/README.md)
from r≥C ln N to **all** r. Use its (S), notation, and arbitrary open
ball queries. If ν satisfies (S) at every positive scale up to its
bounded support diameter with a fixed κ, then for a single iid sequence
almost surely every sufficiently long prefix of N points satisfies

    τ_r ≤ Cκ N/r simultaneously for every integer 1≤r≤N.

This includes the arbitrarily low-dimensional tetrahedral dust described
there. The bound is not a claim for *all* singular distributions or for
arbitrary deterministic point sets.

## Deterministic repair

For a finite probability μ and η=ε/216, allow an exceptional set F of
centers on which (S) need not hold. Then

    τ_ε ≤ |F| + Oκ(1/ε).

Include every exceptional center in the net. Run Step 1 only at good
centers, with ball masses measured using **all** points. At bad points
the depth penalty in (1) is zero. For each task Q use a good x_Q in
Q; only tasks with μ(Q outside F)≥η need to be included, because a
missed query contains no exceptional points. Large k estimates for
m(z,δ) in Step 3 are needed only at good z: at bad z use the zero
penalty directly. Witnesses are good; the holes are measured using
the original μ, not a restriction to good points. Only finitely many
tasks occur as no good atom has mass ≥η.

Here is the essential adjustment to (2), since points y charged by
the balls B(x_Q,4R) may themselves be bad. The original upper
m(y,8R)≤m_Q/κ uses only x_Q for R≤D/16. Apply (S) at x_Q at t=4R
with a plane containing both x_Q and y. It gives mass ≥κ m_Q inside
B(x_Q,R) at distance ≥4κR from y. That mass lies in B(y,8R). Hence

    m(y,2κR) ≤ (1−κ²) m(y,8R).

This holds on **each charged scale**. Among charged scales select in
decreasing order greedily, skipping to the next with R'≤κR/4.
The displayed contraction and the unchanged bin bounds imply only
Oκ(1) selected scales, each accounting for Oκ(1) dyadic scales. Thus
(2) still holds. The rest of the proof is unchanged.

## Failure probability at one sample center

Let the empirical counts include the center itself. Conditional on the
center x, the remaining N−1 observations are iid ν. For any integer
h≥4, the probability that (S) with constant γ=κ²/16 fails at x on
some ball with empirical count at least h is at most Cκ exp(−cκ h).
It suffices to consider radii through the fixed support diameter D.
This estimate incurs no N prefactor.

Indeed set t_j=D 2^(−j), m_j=ν(B(x,t_j)). For each unit direction n'
in a finite κ-net of the sphere, the set

    B(x,t_j/8) ∩ {y: |n'·(y−x)|≥κt_j/2}

has mass at least κ² m_j by (S) at t_j and t_j/2. For any t between
t_j/2 and t_j and any n within κ of n', it lies in B(x,t/4) outside
the slab |n·(y−x)|<γt. For m_j≥h/(4N) the outer count is ≤3N m_j and
all these inner counts are ≥κ²N m_j/4 except with probability
Cκ exp(−cκ N m_j), by the binomial upper/lower tails and 1≤N m_j.
On success the ratio exceeds γ. Each dyadic mass bin has Oκ(1) indices
since m(x,κt/2)≤(1−κ)m(x,t) for ν. Summing these exceptions gives
Cκ exp(−c'κ h). For the remaining smaller m_j only check the first:
all later balls are nested inside it; a Bin(N−1,p) count of mean <h/4
plus the center reaches h with probability ≤exp(−c h).
This proves the pointwise bound. The distribution is atomless by (S).

## Concentration without requiring zero failures

Write K=ceil(Aκ ln N) with Aκ large. By the pointwise bound and a union
bound over centers, failure anywhere at count ≥K has summable probability.
For h<K let Z_h count centers with any failure at a ball containing
between h and K points. Its expectation is ≤Cκ N exp(−cκ h).
The failure predicate on a finite sample is measurable (existential
real inequalities in radius and direction with finite membership
conditions). Changing a single observation changes Z_h by O(K).

To see the latter, the changed center accounts for one. For any other
center whose status changes, take a witnessing failed test on the side
where it fails. Either the old or the new observation is inside its
outer ball; otherwise neither the mass nor the slab count changes.
Hence in one of the two configurations that ball contains the changed
observation and has count ≤K+1. A fixed point z belongs to such balls
of at most O(K) distinct sample centers: partition rays from z into
a constant number of cones of opening strictly less than 60 degrees.
In a cone, list centers in increasing distance to z. Every predecessor
is strictly closer to a center than z is, by the cosine law, even with
ties. Thus its closed ball containing z contains every predecessor.
This proves the bound. Distinctness holds almost surely; equivalently
the bounded-difference argument uses conditional essential ranges,
since independent replacements also avoid ties of locations almost surely.

The bounded-difference tail at deviation N/K is ≤exp(−c N/K⁴).
For completeness, expose coordinates one by one: each conditional
expectation varies over an interval of length O(K) with the past fixed,
so the centered increment has conditional exponential moment at most
exp(O(s²K²)) by the bounded-variable mgf inequality; multiply and
optimize s. The union over h=4,…,K−1 is summable. Thus almost surely,
eventually for every h≥4, at most Oκ(N/h) centers fail at any count ≥h:
use Z_h+0 below K, and zero at or above K. Finally take
h=ceil(r/216), ε=r/N and apply the deterministic repair with constant γ.
For h<4 use the entire sample. This gives the claimed simultaneous
all-prefix, all-threshold bound. No independence across prefixes is used.
