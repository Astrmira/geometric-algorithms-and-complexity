# Seven moving equations: the sharp superlinear transition is 3/2

In the [rank staircase](rank-staircase.md) model let m=7. We prove

    δ ≤ K γ^(3/2)    ⇒    τ ≤ C_K min{N, R [1+α(R)]}.

Thus the **complete m=7 row**, taking the worst case at R and
using the first applicable condition as in that note, is

| budget b(γ) at zero | worst order |
|---|---|
| O(γ²) | Θ(R) |
| O(γ^(3/2)) | Θ(R [1+α(R)]) |
| otherwise | Θ(R ln R) |

All lower bounds and the first upper bound are the ones proved
in [rank-staircase §§4,6](rank-staircase.md); the last upper
bound is ordinary VC theory. This closes the gap remaining in
[no-linear-L](no-linear-L.md). It concerns pointwise residuals,
not arbitrary logarithmic-bit C2 or a new average-error theorem.

Write h=√γ. There are two new ingredients:

* A sparse **eleven**-monomial test shows that in the non-curve
  case the two largest transverse scales u,v satisfy uv≪h w,
  for w the *smallest* scale. It matters that the added
  monomials are 22 and 23, not 22 and 33.
* Consequently only one transverse coordinate can seriously
  perturb the radial term. We capture its square by solving a
  single quadratic implicitly, without dropping that square
  during the solve. The correction has small first and third
  derivatives. We need both, but never estimates on the relative
  spacing of comparison nodes beyond a single lower gap bound.

## 1. A corrected-cubic piece

Use the chart and bounded coefficient conventions of
[tiled-cubics §2](tiled-cubics.md), Y=(y,z), L=t²+‖Y‖². Let
A₂ be quadratic or lower, P an affine two-vector not identically
zero, and d bounded with |d|≥c₀>0. On an interval let G be C³.
Take rows satisfying

    ‖Y‖≤ε h,
    |A₂(t)+d t³+P(t)·Y+G(t)| ≤ K h³ + ε h² ‖P(t)‖,                  (1)
    sup |G'| ≤ ε h²,              sup |G'''| ≤ ε.

For sufficiently small fixed ε>0 their net cost is
O(R [1+α(R)]), with constants depending on K and the fixed
coefficient and margin bounds. The interval itself may vary.

To see this first discard ‖Y‖² in test scores, losing at most
O(ε²h²) of their margin, and make the generic transverse
perturbation of tiled-cubics. For the left side of (1) before
absolute values, clip its value to [−K h³,K h³] and group
these clipped values into bins of width ε h³. After subtracting
a bin representative from A₂ the residual on a group is at most
ε h³+ε h² ‖P(t)‖. This does not require binning ‖P‖.

Use length-h tile nets, work separately on the two tile parities
and use the determinant signs, guards and endpoint replacements
of tiled-cubics §2. These steps apply unchanged: omitting the
radial error makes the tangent approximation on tiles simpler,
and no bound on the b_i slopes beyond bounded coefficients is
needed. At the putative five separated nodes write

    S_l=a_l+b_l t+c_l t²+v_l·Y,     P=R_i v_i+R_j v_j,
    M=|R_i|+|R_j|,                  V=−R_i S_i−R_j S_j,
    D=A₂+d t³−Σ R_l(a_l+b_l t+c_l t²).

As there R_l are affine, V alternates with |V|≥c h² M, and
now

    |D+G−V| ≤ ε h³+C ε h² M,                                      (2)

since ‖P‖≤C M. Set U=|R'_i|+|R'_j|. Fix a small positive θ
so that for U<θ we have |D₃−d|≤c₀/4.

**Small slopes.** If U<θ then the third derivative of D+G has
the sign of d and magnitude ≥3c₀. Of the first four and the
last four consecutive nodes, take the four whose third divided
difference weights have signs *opposite* to V after multiplication
by sign(d). Such a window exists by alternation. The signed
divided difference is at most 4ε by (2), since the M term
absorbs in |V| and each absolute weight is at most h^(−3).
But the mean-value formula gives at least c₀/2, impossible.
This argument does not assume G is polynomial.

**Large slopes.** If U≥θ choose R_l with slope of magnitude at
least θ/2 and let t₀ be the projection of its root to the
closed span of the nodes. Then

    |G(t)−G(t₀)| ≤ (2ε/θ) h² |R_l(t)|

at the nodes. Replace G by this constant in (2), increasing
the M coefficient by 2ε/θ. The fourth divided difference of
D+G(t₀) vanishes. With the positive absolute weights w_j of
tiled-cubics §2, W=Σ w_j, alternation and absorption imply

    Σ w_j M(t_j) ≤ C' ε h W.

But w_j≤W/2 for every j and at most one node is within h/2
of any affine root, so U≤4C'ε, again impossible. Apply the
[tiled hitting lemma](tiled-cubics.md) to conclude §1.

## 2. The eleven-monomial rank test

Use [rank-staircase §1](rank-staircase.md) with its bounded
basis Z₀,…,Z₄, scales 1,s,u,v,w in decreasing order, and
λ comparable to h²/w. Work in its Hahn extension over k,
using ≫ for an infinite ratio, ≪ for an infinitesimal ratio
and O for a standard bounded factor. We have s≫h and w≫h².
Include all the previous linear-cost pieces, the projection of
[no-linear-L §2](no-linear-L.md) with η replaced by h, and the pieces of §1
above with bounded-format semialgebraic G. These fixed-format
predicates, including the derivative conditions on an interval,
are first-order; no real tiling or selection enters the escape.
For (3) of no-linear-L we may use the **pointwise** condition

    ‖P(t)‖≥c₁ h,     |d t| ‖Y‖² ≤ C h² ‖P(t)‖,      ‖Y‖≤C h,

since its projection proof uses only this inequality. We prove
no escaping point exists. We may assume u≪h, since otherwise
the 12-monomial progression argument in rank-staircase §4 has
normalized residual O(h³/(u w))=O(λ).

We claim

    uv ≪ h w.                                                       (3)

Otherwise take the nine monomials having a factor of index 0
or 1 and add 22,23. In the scaled coordinates X_j=Z_j/r_j
of rank-staircase §1 this gives at least 11−7=4 independent
reduced equations, of residual before reduction bounded by

    O(h³/min(s w,u v)) = O(λ).

Each reduced equation in an adapted basis has one weight and
vanishes on the orbit with exponent set D={0,1,a,b,c}, where
a,b are the exponents of indices 2,3, respectively. As there,
choose the character to distinguish all different sum classes.
We show the gradients have rank at least three at fixed X₀,X₁,
which contradicts escape by the graph rule there.

Within the first nine monomials, each nontrivial collision is
one binomial on an edge x→x+1 in D, except 0→1 which contributes
no equation. The edges form paths and all these binomial
gradients are independent at fixed X₀,X₁. If at least three
independent sparse equations occur in the reduced space we
are done. Otherwise the sparse part has dimension exactly two
and both extra monomials occur. Since the weights 2a,a+b
are distinct these last two equations each compare its own
extra monomial to sparse monomials of the same weight.

Take the two sparse edges and 0→1. They give a consecutive
integer path A containing 0,1 and another path B, together
partitioning D. In logarithmic differentials the remaining
free direction is 0 on A and 1 on B. For a weight t the sparse
monomials of that weight have differential ratios given by the
indicators of B on t and t−1, when those vertices exist. If
both indicators coincide, a redundant extra equation must
therefore have that same differential ratio: the scaled
monomial values on the orbit are nonzero and the equation
vanishes. If they differ, call t a crossing; it is the upper
vertex of the missing edge joining the paths. There is at most
one crossing. This allows arbitrary trinomial coefficients.

For 22 to be redundant at a noncrossing, a must belong to A
(the ratio 2 is impossible) and 2a must be in A∪(1+A).
As A has at most four consecutive integers containing 0,1,
with a different from both, the only possibilities are

    A={0,1,2,3},    a=2,      or      A={−2,−1,0,1},    a=−1.

The same alternatives hold if 2a is a crossing. Indeed D then
has five consecutive integers, and 2a and 2a−1 lie in D.
If a≥2 then 2a≤4 forces a=2, and the cut is 3→4.
If a≤−1 then 2a−1≥−3 forces a=−1, with cut −3→−2.

Thus B is a singleton. If b is that singleton, the 23 ratio
is 1 and some sparse term at a+b must use b (even a crossing
would require this), forcing a=0 or 1. If b belongs to A it
is the other available vertex, 3 or −2 respectively, so a+b
is 5 or −3 outside A∪(1+A). No term has the required ratio
zero. This proves (3).

## 3. Align the two transverse scales

As in [separated-cubics §3](separated-cubics.md), in the original
stereographic chart the three Cartesian coordinates p have
an expansion

    p = p₀ + p₁ t + p₂ Z₂ + O(v)

with bounded vector coefficients over k, by the bounded row
inverse, and the first coordinate is exactly t. Moreover p₁
tends to the first coordinate vector and p₀=o(s), by the
leading classes and the original chart. Choose the new first
axis along p₁ and the third axis perpendicular to p₁,p₂
(arbitrary such choice in the dependent case). Translate the
two transverse coordinates by their offsets from p₀. Rename
the resulting first coordinate t. It is the old t plus o(s),
so still has scale s with leading valuation outside the base
group. The new chart satisfies

    Y=(y,z),      y=O(u),      z=O(v),      L=t²+y²+z².

All frame changes and inverses are bounded, and the new L is
a k-linear row on the old chart with radial coefficient one.
Consequently w=O(s²): indeed any such row of norm bounded below
has a coefficient bounded below in the bounded Z basis, and
different leading classes prevent cancellation. Its evaluation
here is of size s². In particular

    u |z| ≪ h s²,       |z|² ≪ h s²,       u≪h.                      (4)

## 4. The implicit correction

Take the same eight monomials as [no-linear-L §3](no-linear-L.md),
not the earlier list containing L. This supplies a unit row

    F=A₂(t)+d t L+P(t)·Y,     |F|=O(h³).

We may assume d has absolute value bounded below: otherwise
the distinct leading classes force ‖P(t)‖≳s as in that proof,
and the projection piece applies. Likewise P is not identically
zero. We have

    s³ ≲ ‖P(t)‖ u,                                                  (5)

because the cubic term cannot cancel against A₂, h³≪s³,
and |t| ‖Y‖²≪s³. Here ≲ denotes a standard bounded factor.
If s u²=O(h³), use §1 here with G=0, since
|A₂+d t³+P·Y|≤O(h³)+|d t| ‖Y‖²=O(h³).
If ‖P(t)‖≳s u²/h² in the remaining case, use the pointwise
projection in §2. We are left with

    ‖P(t)‖ ≪ s u²/h².

Write P=(p,q). From (4),

    |q z| ≪ (s u²/h²)(h s²/u) = s³ u/h ≪ s³.

Therefore |p|u≳s³, by the same reasoning as (5). In particular

    s u/|p| = O(u²/s²) ≪ 1.

Let f=f(t) be the small root of the following scalar equation,
**keeping the quadratic term**:

    A₂(t)+d t³+p(t) f+d t f²=0.                                    (6)

Indeed B=A₂+d t³=O(|p|u) at the point by F and the estimates
just given. The discriminant p²−4d t B is p²(1+o(1)).
The root

    f = −2B / (p + sign(p) √(p²−4 d t B))

is O(u) and defines a smooth bounded-format branch over k
near the parameter. For j=1,2,3 its derivatives at the point
are O(u/s^j). To check this, the distinct leading classes
give |B^(j)|=O(|p|u/s^j) and |p'|=O(|p|/s); differentiate
(6) successively, dividing by p+2d t f of size |p|. The
remaining terms from t f² cost O(s u²/s^j), admissible by
the last display.

Set G=d t f². Then |G'|=O(u²)≪h² and |G'''|=O(u²/s²)≪1.
These strict estimates give an allowed interval for §1:
take the component of the open semialgebraic set with the
specified signs, positive discriminant and strict derivative
bounds for a sufficiently small fixed ε. The component endpoints
are over k by univariate cell decomposition, of uniformly bounded
format. This step does not require a k-scale comparable to s.

Subtracting (6) from F gives

    |p| |y−f| ≲ h³ + ‖P‖ |z| + s z².

Consequently at the escaping point

    |A₂+d t³+P·Y+G|
       ≤ O(h³) + O(s z² + s u |y−f|)
       ≤ O(h³) + O(s z² + (u²/s²)(h³+‖P‖ |z|+s z²))
       ≤ O(h³) + o(h² ‖P‖).

For the last line use s z²/‖P‖=O(u z²/s²)≪h² by (4)–(5),
and u² |z|/s²≪h² by (4). Thus (1) holds, contradicting
escape. This finishes the uniform bound. As usual the diameter
of all charts is bounded, constant traces can be handled once,
and the finite pieces share a divided absolute threshold.

Run `python3 -B seven_endpoint.py | diff -u SEVEN-ENDPOINT-CHECK.txt -`
for exact path, correction and comparison checks. They complement
the proof and do not formally verify the limiting argument.
