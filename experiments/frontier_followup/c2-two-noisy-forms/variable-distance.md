# Variable-radius balls with distance clearance: the logarithm shifted by volume

Keep the notation of [unit-moments](unit-moments.md), but now allow
**arbitrary positive radii** r_B. Clearance means

    | ‖x−c_B‖ − r_B | ≥ η               (every query, every label).

This is not the [power-clearance](power-margin.md) hypothesis: far
centers cannot magnify small clearances in these units. Fix d≥2,
q>0. Write β=d/(d+q). For every η>0 and V_q≤b the following upper
holds without any site bound:

    τ ≤ C_{d,q} min{ N, R log(2R), 1+[R(b/η)^q]^β }.                (1)

A site bound ‖x‖≤1 adds the alternative O_d(1+η^(−d)).
The moment term, including the added alternative if imposed, is
sharp whenever it is at most R, up to constant factors. The result
has no clearance-dependent logarithm even as the bound passes R.

Consequently under V_q≤Kη^p, fixed K,p>0 and 0<η≤1/64, the worst
orders at each R are

| condition | ‖x‖≤1 | free sites |
|---|---|---|
| 0<p<1, d=2 | Θ(R) | Θ(R) |
| 0<p<1, d≥3 | Θ(R log R) | Θ(R log R) |
| p≥1, d≥2 | Θ(R^(d/(d+pq))) | Θ(R^(d/(d+q))) |

Compare unit radii in 3D: there the bounded sublinear exponent is
1/(1+pq) and there is a separate linear interval 1/2≤p<1. For
free radii in d≥3 the uniform linear-budget threshold is **b=O(η)**
at zero (for bounded budgets elsewhere, or with bounded sites).
These are uniform extremal statements, not quantitative lower
bounds for every prescribed superlinear ratio or for short bits.

## 1. Why a volume count suffices for heavy traces

On n labels in a D-ball and at absolute threshold t≤n, put u=n/t
and H=1+(D/η)^d. We claim that a net costs

    O_d(min{H, u log(2+H/u)}).                                       (2)

The H term alone follows by covering the data with cubes of
diameter <η and keeping one label per cube, since labels with
different signs are ≥2η apart. That argument does not give the
second term for general finite VC families. We build O_d(H)
candidate subsets of size ≥c_d t such that every heavy test
contains ≥3/4 of one. Then the sampling and local repair argument
of [unit-moments §1](unit-moments.md) applies unchanged.

For the support count used below suppose candidate points are
k-subset means of a bounded cloud in ℝ^(d+1), and tests are affine
scores with coefficient vector of bounded norm and absolute margin
≥m, 0<m≤1. One can select O_d(m^(−d/2)) of the k-subsets so every
test with ≥k hits contains ≥3k/4 labels of a selected subset.
Here bounds on the cloud and coefficients are dimensional constants.
Indeed, for each nonconstant score normalize its linear part to
a unit direction v. At a maximizing mean z mark z+v. For two marks,

    ‖(z+v)−(z'+v')‖² ≥ 2 v·(z−z') ≥ 0.

Within each class of directions with a common largest absolute
component and sign, deleting that component is bi-Lipschitz on
the marks: v·[(z'+v')−(z+v)]≤0 bounds one side of the missing
difference by √d times the projected norm, and v' bounds the
other. Thus a c√m-net on the marks uses O_d(m^(−d/2)) marks.
Taking c small gives support loss ≤m/2 in the original scores.
Every missing hit compared with the maximizing k-subset loses
≥2m, proving the claim. This is the isotropic special case of
[mean-powers §2](mean-powers.md) in arbitrary fixed dimension.

Assume D≥η (else opposite signs cannot occur); translate the origin
to the patch center. One k=⌈t⌉ subset handles all-hit traces.
A heavy ball has radius ≥η. Handle nontrivial traces as follows.

* **All radii r_B≥D together.** Use y=x/D and the cloud
  (y,‖y‖²). Divide r_B²−‖x−c_B‖² by D r_B. The linear part
  on the cloud is (2c_B/r_B,−D/r_B), bounded since a hit implies
  ‖c_B‖≤r_B+D. The absolute normalized score is ≥η/D by the
  factorization of squared distance. Hence O_d((D/η)^(d/2))
  subsets suffice by the support count.
* **Dyadic band L≤r_B<2L with L=2^j η<D.** Use a grid of side
  L. There are O_d((D/L)^d) occupied cubes and any such ball
  touches at most J_d cubes. In a cube translate its center to
  zero, use y=x/L and the same lifted cloud. For tests meeting
  a label there, ‖c_B‖≤(2+√d)L in the translated coordinates.
  Division by L² gives bounded linear part and absolute score
  ≥η/L. With k=⌈t/J_d⌉, skipping smaller cubes, we pay at most

      C_d (D/L)^d (L/η)^(d/2) = C_d (D/η)^d 2^(−jd/2)

  subsets. Some cube reaches k for every heavy test in this band.

The series is geometric. All bands share **one global sample**
in the repair argument; summing net costs instead would charge
a spurious factor for the number of radii. This proves (2).

## 2. Averaging and lower bounds

Put h(D)=(D/η)^d. At budget b>0 the root D_* of
D_*^q h(D_*)=R b^q has h(D_*)=[R(b/η)^q]^β. Apply the shell
proof of [unit-moments §2](unit-moments.md) verbatim with h
in place of H there: (2) holds and h(2^jD_*)=2^(dj) h(D_*).
This proves (1); b=0 is trivial. Apply (2) also at D=1 for
bounded sites.

Conversely, with D=D_* capped at 1 in the bounded version, pack
a D-ball by sites ≥3η apart and ≥3η from zero. If D/η≥8 one
can use Ω_d(h(D)) sites by a maximal packing on the annulus
D/2≤‖x‖≤D. Query the radius-η balls centered at those sites.
With N=⌊R⌋ keep ⌊c min{R,h(D)}⌋ sites and pad with the origin.
All requested clearances hold, the moment bound follows from
D^q h(D)≤R b^q, and every singleton must be hit. Smaller ratios
or zero roundings cost at least one in the worst case.

For p≥1 and free sites the moment term is maximized up to constants
at fixed positive η; the packing attains it. With bounded sites
split at η=R^(−1/(d+pq)), using the volume term above that
clearance and (1) below. At this scale the packing matches both.
For p<1, η arbitrarily small gives the linear packing lower in
every dimension; for d=2 the planar disk upper is linear as in
[unit-moments](unit-moments.md). In d≥3 take any finite strict
full-log table from [Cao–Xiao–Zhao v2](https://arxiv.org/abs/2612.15139v2)
in a 3-flat. Homothetic shrinking multiplies the diameter, V_q
and the minimum physical clearance by the very same factor.
Thus any budget whose b(η)/η is unbounded near zero accommodates
each such table. Ordinary VC theory gives the matching upper.

Run `python3 -B variable_distance.py | diff -u VARIABLE-DISTANCE-CHECK.txt -`
for exact checks of both score normalizations, the volume sums
and the moment exponents.
