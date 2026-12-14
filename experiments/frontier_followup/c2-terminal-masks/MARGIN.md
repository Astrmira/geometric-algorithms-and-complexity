# Real robustness, not just formulas for short rational numbers

For a realization of the **full** table by arbitrary real data
and real open balls, write D for data diameter and
$$
 d_B=\min_{x\in B}\bigl(R_B-|x-c_B|\bigr)
$$
for the one-sided radial margin of each indexed query B, minimizing
over the original row points that it hits. Each query has hits and
misses, so $0<d_B\le D$. For $0<\delta\le1$, the fraction of
queries with $d_B\ge\delta D$ is at most
$$
 C\exp\left(-\frac{c m^2}{m+\log(1/\delta)}\right)
$$
for absolute positive constants. In particular every fixed positive
quantile taken from the robust end has radial margin at most
$D\exp(-\Omega(m^2))$, and only an exponentially small fraction
can have even inverse-polynomial relative margin in the leaf count.

Indeed normalize the data to unit diameter and translate one point
to the origin. For just these queries shrink radii by $\delta/2$.
All their decisions then have two-sided radial margin at least
$\delta/2$, including formerly tangent misses. Round the data only
to a dyadic grid of step $<\delta/8$, losing less than this slack
by the triangle inequality. One now has a realization with data
bit cost $O(1+\log(1/\delta))$, and the
[column deletion theorem](README.md) applies. If distinctness of
non-distinguished points is desired, a finer dyadic perturbation
costs $O(m)$ additional bits. No size or conditioning hypothesis
on the original query centres occurs.

The quadratic exponent for the worst query is sharp: in the
[integer-radius construction](../c2-compass/README.md) all
hit/miss powers have absolute value at least one, while diameter
and sums of radii and distances are $\exp(O(m^2))$. Divide the
power by the sum to get the radial margin and normalize by diameter.
A q-ary table follows by taking the binary construction at depth
$20m$ and retaining every twentieth level.
