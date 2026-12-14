# Sharp two-marker escape for the midpoint argument: physical 3D spheres

The two end columns alone, **even with any two midpoint labels
and all p² affine queries**, do not rule out physical 3D balls.
Here p is an odd prime. All requested hits can lie *exactly* on
their spheres, with every other selected site strictly outside.
A common tiny increase of squared radii then gives open-ball
incidence. This uses neither large coordinates nor limiting signs.

For x=0,1,2 take sites A_a at x=0 and B_b at x=2 (all labels in
F_p), and D_0,D_1 at x=1 for distinct labels d₀,d₁. Query (c,j)
requests A_c,B_{c+2j}, plus D_k if c+j=d_k. Thus the double hits
correspond to a complete p×p grid of endpoint choices a,b, upgraded
to triples precisely on the two matchings b=2d_k−a.
The result holds a fortiori for any restricted slope or intercept
list and after restricting endpoints.

## Order and geometry

The union of the matchings is one Hamiltonian cycle: taking an edge
of color 0 and returning by color 1 translates A by 2(d₁−d₀).
Delete one color-0 edge, list the resulting path in order, append
D_0 against its last endpoint and then D_1. Each requested triple
now contains an adjacent pair: for the deleted edge use the new
D_0 adjacency. Put the sites in this order at

    X(t)=(t,t²,t³),  t=1,…,2p+2.

For a pair use the monic quartic P with both roots doubled.
For a triple use the simple roots of its adjacent pair and double
the remaining root. P is nonnegative on the integer list and
strictly positive off the designated labels. Divide
f(t)=t²+t⁴+t⁶ by P, obtaining quotient Q and remainder
R=r₀+r₁t+r₂t²+r₃t³. If the roots of P with multiplicity are u_i,
then

    Q(t)=t²+(Σu_i)t+1+Σ_{i≤j}u_i u_j >0  for t≥1.

The sphere with center C=(r₁,r₂,r₃)/2 and squared radius
r₀+||C||² thus has signed squared-distance residual

    ||X(t)−C||²−(r₀+||C||²) = P(t)Q(t).

Its radius is real and positive since two distinct points lie on
it. All off-target residuals are positive integers; adding 1/2
to each squared radius realizes the same incidence strictly.
Centers and squared radii have O(log p) bits. Every four endpoint
sites are affinely independent in 3D by Vandermonde. The construction
is intentionally outside the planar-fiber setting.

## Why a third marker is different

For p>3 three distinct midpoint labels require 3p triples, every
pair of sites occurring in at most one triple. If every triple
contains a neighboring pair in any one circular order, those triples
consume ≥3p different adjacencies but there are only 2p+3 sites.
This excludes *all* such orders, not just the Hamiltonian recipe.
In particular it proves the two-marker threshold for cyclic
4-dimensional placements: in standard moment-curve order a strict
affine test has at most four circular sign changes (at most four
roots on the line, and an odd number of sign changes there allows
one additional wrap change). Three isolated non-neighboring labels
need six. Equivalently the alternating order type gives the same
contradiction by the alternating circuit on six labels. The cubic
3D sites above also satisfy this property for balls directly:
for f minus any cubic the fourth derivative is strictly positive,
so four real zeros is the maximum. Exact boundary tests with
strict outsiders can be perturbed to strict inclusion.

There is also a nonwrapping version within the small-slope grid.
For N≥6, p>2N, endpoint labels a=2i, b=2(2N−2−j), 0≤i,j<N,
realize all pairs with slopes 0,…,2N−2. The three middle labels
2N−2 plus offsets −1,0,1 require 3N−2 triples, again more than
2N+3. Two arbitrary middle labels still work by restriction above.

This is a sharp escape for a local menu, **not** an unrestricted
three-marker impossibility or a realization of the whole C6 menu.
Run python3 check.py for direct exact arithmetic on physical spheres.
