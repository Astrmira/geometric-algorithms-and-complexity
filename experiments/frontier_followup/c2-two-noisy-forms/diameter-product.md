# Unit balls: the product of data diameter and center diameter

Use the [unit-ball distance clearance](unit-moments.md) in **3D**:
0<η≤1/64, physical distance to each sphere ≥η at every label,
strong-net size τ at threshold N/R, R≥2. Impose **both** budgets

    diam(sites) ≤ D,            diam(centers) ≤ A,       0<D,A≤1.

The budgets may be arbitrary functions of η. Put P=DA. At each R
take the supremum over the permitted instances and clearances.
The first applicable line gives the exact order:

| condition near zero | order |
|---|---|
| P=O(η) | Θ(1) |
| P=O(√η) | Θ(R) |
| otherwise | Θ(R log R) |

Thus a narrowing center aperture really can offset a larger cloud.
For pure powers D=η^p, A=η^s the transition exponents are **p+s**
equal to 1 and 1/2. In fact for fixed η,D,A the worst cost is between

    c (1+min{R,P/η})     and     C min{R log(2R), 1+P/η}.             (1)

This only gives a matching quantitative estimate through linear
cost, not a formula for every superlinear ratio. There is no bound
on coordinate bit length. The conclusion concerns pointwise
diameters, not mean deviations.

## 1. The missing cancellation in the linear bound

Partition sites and centers into pieces of diameter at most 1/16,
using an absolute number of pieces. On each pair of pieces, skip
trivial tests (one arbitrary site handles all-hit traces). Translate
one site to zero and rotate one nontrivial center onto the positive
third axis. Write x=(v,h), c=(w,z), with two-dimensional v,w. Now
‖v‖≤D, ‖w‖≤A, both ≤1/16, and z>1/2. With S(v)=√(1−‖v‖²) the
test is

    h+S(w−v)−S(w) > z−S(w),

with absolute gap ≥η as in [unit-moments §1](unit-moments.md).
The key expansion is

    S(w−v) = S(w)+S(v)−1 + (v/S(v))·(w/S(w)) + E(v,w),
    |E(v,w)| ≤ C ‖v‖² ‖w‖².                                        (2)

Indeed E and its first v derivatives vanish identically at v=0,
for every w; the symmetric statement holds at w=0. Integrate the
bounded mixed fourth derivatives twice in each radial variable
along (t v,u w), 0≤t,u≤1. Replacing the displayed product just by
v·w would leave terms of degrees (3,1) and (1,3) which need not
be O(P²).

If C P²≤η/2 all traces on this pair are ordinary affine halfspace
tests on the **three** site coordinates

    ( v/S(v), h+S(v)−1 ).

Use [linear 3D halfspace nets](https://arxiv.org/abs/1410.3154).
For P≤K√η first subdivide the site pieces further to diameter
≤D/(1+√(2C)K), using boundedly many pieces depending only on K;
repeat the rotation on each pair. Divide the absolute threshold
by the total number of site pieces and unite the nets for all
pairs. This proves the claimed linear bound. Away from zero
clearance use a fixed grid of diameter below the clearance.

For the upper in (1), on the original constant number of pairs
scale w=A y and divide the height h+S(Ay−v)−S(Ay) by AD.
On the convex disk ‖y‖≤min{1,1/(16A)}, the first and second
derivatives are bounded by the mean value theorem; the additive
constant of each height need not be bounded. Add the same fixed
quadratic to convexify. The two-dimensional mark argument of
[unit-moments §1](unit-moments.md) with k=1 now costs O(1+AD/η)
and hits even every nonempty trace. The other bound is VC theory.

## 2. Tight small products, including very unequal scales

Let κ=A/D. We construct paired points and centers with

    ‖x_i−c_j‖² = (1−η)² + κ ‖x_i−x_j‖²,       c_i−c_j=κ(x_i−x_j).

For κ=1 take a planar D/4-disk and translate normally by 1−η.
Otherwise take points on the sphere of radius r=(1−η)/|1−κ|,
and set c_i=κ x_i. The displayed identities follow by expansion.
Use a patch over the tangent-coordinate disk of radius D/4 about
a pole: r≥(1−η)D since |A−D|≤1. The graph has Lipschitz constant
<1 there and diameter <D, so the center diameter is ≤A.

A planar packing at spacing 2√(η/κ) in this disk gives
Ω(1+P/η) points with at least that chord separation. Thus all
other distances are ≥1+η. Keep at most ⌊R⌋ points to make every
singleton heavy. This proves the lower in (1), and gives the
linear lower whenever P/η is unbounded near zero.

## 3. Losing the square-root bound

Use the strict hard common-tangent ellipses of
[Cao–Xiao–Zhao v2 §4](https://arxiv.org/html/2612.15139v2#S4)
and the two-scale formula of [unit-moments §3](unit-moments.md).
Here both parameters may go to zero **simultaneously**. Indeed
with that notation, for 0<h,σ≤1 small,

    M−1 = O_table(σ² h²).

In the normalized power (‖P_site−C‖²−1)/(2σ²h²), replacing M by
1 in the cross term −2 P_site·C costs O_table(σ²): the last two
site coordinates are O_table(σ²). The remaining site square terms
beyond σ²X² contribute O_table(σ²/h²), which would be a problem
when σ≫h. We remove precisely that term before taking the limit.

**Correction.** Keep the first two site coordinates unchanged,
put Z=σ²(−X²+2h²Y²)/2, U=(σX,σ²hY), and replace the last site
coordinate by

    Z' = −1 + √(1 + 2Z + σ²X² − ‖U‖²).

Then ‖U‖²+(Z')²+2Z'=σ²X²+2Z exactly, and Z'−Z=O_table(σ⁴)
uniformly in h. The third center coordinate is −1+O_table(h²),
so after combining the squared site norm with its vertical cross
term, the error relative to σ²X²−2Z C_3 is only
−2(Z'−Z)(1+C_3)=O_table(σ⁴h²). Hence the corrected normalized
power equals the strict target F up to O_table(σ²+h²), with **no
restriction on the ratio**. All physical clearances are therefore
Ω_table(σ²h²). The site diameter is O_table(σ), and the center
diameter O_table(h). The centers stay near a common interior point.

Choose σ=c_table D and h=c_table A with a sufficiently small
constant, fixed separately for each hard table. Whenever DA/√η
is unbounded near zero, a sufficiently large value of that ratio
gives the required clearance for this table. This proves the full
logarithmic lower bound. Omitting the correction, or merely
exchanging the two iterated limits, would not justify the claim.

Run `python3 -B diameter_product.py | diff -u DIAMETER-PRODUCT-CHECK.txt -`
for numerical stress tests including both extreme parameter orders.
