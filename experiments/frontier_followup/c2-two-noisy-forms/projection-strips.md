# Moving Darboux pairs: inverse-Ackermann order for p > 23/10

In [the setting of the slope proof](slope-strips.md) (below, L)
the same bound now holds for **every fixed p>23/10**:

    δ ≤ K γ^p    ⇒    τ ≤ C_{K,p} min(N, R [1+α(R)]).

Thus the power 7/3 is included. The matching lower order for
budgets in this range not O(γ³) is unchanged. Neither the endpoint
23/10, classification of all budgets down to power two, nor general
C2 is asserted.

We change the projection **onto** the curved surface, not just
the treatment **on** that surface. When the large inverse coefficient
is due to the squared-radius coordinate L, first cancel its square
in the physical chart. For a very small free coordinate it can
instead be cheaper to move that coordinate. In the last regime
the full pair of residuals improves unless the cheap square
itself dominates; that observation controls potential cancellation
in a moving slab.

## 1. Setup and two coefficient gains

Use [A](uniform-seven-halves.md), [P](uniform-strips.md), and the
definitions and proof of L, now with rational p=2+ρ,
3/10<ρ<1/2. In L's notation we retain

    a+f≤c≤q≤b≤1,   0≤a≤1/2,   q≥b−a,
    D=max(4a,2a+b,2b−f),    r=max(2a,b),
    2f+D−2r≥ρ,     D+f−c≥1+ρ.                                        (1)

These are L (1), prior to any first move. In particular f≥ρ/2.
Call the first two alternatives for D regime I (ties allowed);
otherwise we are in II. At this stage we do **not** assume c+f≤1.

Write the normalized variables as (1,T,H,d,w) with T=t/s,
H=L/s², d,w the last two scaled rows (dependent, free). The
unscaled chart is (1,t,L,y,z). The two extra equations F₁,F₂
are the normalized ones in A §§3–4. Their inverse-substituted
coefficient norms have powers ≥−D. A smaller bound on those
norms likewise gives a better residual bound, since the
multipliers of the two original orthonormal restrictions modulo
the sphere equation are bounded by a constant times the chart
norm (A §3). All such bounds hold on every fixed conjugate.

When w=Z/v define G for C as in P §3, the norm of the three
mixed base-w coefficients of F₁; use G=1 in S. Put
g=[G] (possibly infinite), h=min(g,f). For **both** F₁,F₂,

    mixed base-w coefficients = O(G+e),
    w² coefficient            = O(e(G+e)).

Indeed the first two columns of A's fitted matrix have w entries
O(e), and the third column has w entry O(G+e) by P §3's
mixed-coefficient argument using F₁. This estimate for the third
column holds without any of P's power gaps: compare the mixed
coefficients of the first/third minor using the bounded right
inverse of the first column on base variables. Take both minors
with the third column and add back their O(e²) errors.

As a result, when w=Z/v the power D used to bound inverse norms
can be replaced by

    D' = max(4a, 3a+c, 2a+b−h, 2(c+a)−f, b+c+a−f, 2b−f−h).          (2)

These are respectively the base square, base times Y/u, base
times Z/v, and the three normal products. Use ‖Y‖/u of power
at least −(c+a) and ‖Z‖/v of power at least −b. We only use (2)
where it improves the argument. When g<f, the fixed-T implicit
branch S=F₁=0 has |d_w| comparable to G at a generic conjugate,
uniformly on bounded w intervals nearby. This is P (6) at w=0
and the O(e) second derivative bound of P (5). Its mixed
derivative d_{Tw} at w=0 is O(G). Again only e=o(G) is needed
for these conclusions, not the earlier power range.

## 2. First move, allowing a mixed equation

If c+2+ρ−D>1 the ordinary projection at fixed T,w already
costs o(γ). Otherwise

    D≥1+ρ+c.                                                        (3)

In each case below, the point reached has the original limiting
normalized coordinates and lies on S=F=0, where F=F₁ except in
the indicated part of I. The system is over k before diagonal
normalizations, up to equation scalars.

Two alternatives are useful when q is large:

* If d=Z/v move at fixed T,w. The physical displacement is
  O(v A₀), not just O(u A₀), because only the Z row moves by
  O(v A₀). The H change is O((v/s) A₀) by subtracting the chart
  equations as in [uniform-middle §3](uniform-middle.md).
* If w=Z/v and g<1/10, we have g<f. First locate the graph at
  fixed T,w as usual, then solve on the graph for the **original**
  value of d by varying w. The discrepancy is O(A₀), the derivative
  has modulus comparable to G on a bounded neighborhood with
  constant sign, and A₀/G=o(1) since [A₀]≥ρ. Thus the final w
  differs by O(A₀/G). Comparing only the original and final
  points, the same chart subtraction gives physical cost
  O(v A₀/G). These projections keep F=F₁.

**I under (3).** Here a≥19/40 and 5/8≤c≤7/10. Indeed for D=4a,
3a≥1+3ρ/2. For D=2a+b use f≥ρ/2−a+b/2 and c≥a+f to obtain
2a≥1+3ρ/2−b/2. In both cases use c≥a+ρ/2 and D≤2.

If q>9/10 and one of the two alternatives above applies, its
cost has power at least q+ρ−1/10>1. In all other cases take a
combination F=x F₁+y F₂ of unit coefficient-vector norm
(x²+y²=1) **canceling the L² coefficient in the unscaled chart**.
Here x,y denote multipliers only. This is possible over k up to
a common factor after undoing the original equation scalings:
first cancel over k in the unscaled equations, then renormalize.
If both coefficients vanish take F₁.

The inverse coefficient norm for F has power at least −D* with

    D* = max(3a, a+b, 2a+c, 2a+q−z, b+q−f),

where z=0 for q≤9/10, and z=1/10 otherwise. Indeed after discarding
L², a base-base product costs at most 3a. A base-normal product
can use a non-L part of the base row (a+b), or of a normal row
(2a+c or 2a+q), since the normal rows have bounded non-L
coefficients before dividing by u,v by A §2. When q>9/10 the
remaining case has w=Z/v and g≥1/10, so the base-w term gains
1/10 by §1. Finally a normal product has at least one non-L
factor of cost ≤q, the other costs ≤b, with coefficient O(e).
This proves the bound. We have D*≤19/10<1+ρ+c.

On the model chart S=0 the combination is F₁ times x+y T
or x+y/T in residue (using the residues of x,y). This factor
is nonzero at a generic conjugate, so the same regular implicit
solve at fixed T,w moves d by a quantity of power ≥2+ρ−D*.
The physical cost has power ≥c+2+ρ−D*>1. We explain in §3
why using F does not spoil the curvature improvement.

**II under (3).** We have f≥ρ by (1), c+f+ρ≤1 by (3), hence
a≤1/10, c≤2/5, b≥19/20 and q≥17/20. The two alternatives
cost o(γ) when applicable since q+ρ−1/10>1. Otherwise w=Z/v
and g≥1/10. Here (2) gives D'≤8/5: in particular
2b−f−h≤2−3/10−1/10 and c+a≤1/2. Since c≥ρ>3/10 this gives
c+2+ρ−D'>1. Use the ordinary projection onto S=F₁=0 with this
improved residual.

Thus in II the whole projected point is o(γ) away on the
**original** F₁ branch. The fixed-T tangent-line argument about
w=0 of P §1 therefore still gives c+f≤1, independently of which
coordinate moved. We do not need this inequality in I.

## 3. Preserving the ruling coordinate

Use the very same slope of L §2 computed from the original
triple, regardless of F. We need only a minor modification to
L §§3,5 in the case F=x F₁+y F₂. Use S=F=0 in L (4).
On the limiting sphere chart the new equation has the same
nonzero multiplier as in §2 on a sufficiently small neighborhood.
This holds also in the enlarged w=W w', d=W d', F→F/W system
of L: both limiting equations after the sphere substitution
acquire the same relation, including the cone where the base-only
terms disappear. Thus the same bounded and enlarged regular
graphs exist.

In L's notation add A₂B₃−B₂A₃=β F₂+R₄ to L (3); this follows
from the same transformed fitted matrix and ‖R₄‖=O(E).
With J_i=B_i−θ A_i the fixed-slope linear system now has

    J₂ = R₂/A₁,    J₃ = (x R₃+y R₄+y A₃ R₂/A₁)/(x A₁+y A₂).

This follows by expanding the mixed minor. Both denominators are
units on the enlarged box by the same generic choice, since the
first two columns have last coefficients O(e). The right sides
and their first two ambient derivatives are O(E W³), by the
bounded linear coefficients and |X|=O(W). Choose η so small that
12η<f. The argument of L §3 thus gives |T_w|+|H_w|=O(e),
|d_w|=O(1), and ‖X_ww‖=O(E W³), which suffices: in L §5 replace
κ by γ^(2f'−20η). Take η small compared to the gap 2f−3j.
All bounded-box limiting frames are unchanged. The mixed equation
and slope both descend as required for the centered continuation
test of L §5.

## 4. Two local payments

**Tangent payment if a+2f/3>1/2.** Choose rational
1/2−a<j<2f/3. On the enlarged patch of L §§3–4 with this j
all physical sites over a centered strip of radius ≤γ^(j−η)
have distance

    O(s γ^(j−η) + s e W)

to its center at w=0. Indeed along w=0 the physical derivative
in θ is O(s), and along w at fixed θ it is O(s e) by §3,
u/s=O(e) and the inverse normal substitution of P §1. The sphere
is essential: distance to the tangent 3-flat at a unit point is
**half the squared chord**, hence o(γ) here. This removes the
old requirement 2a+f>1. Apply L §5 with this slab.

This covers all of I: for D=4a, 3a≥1+ρ and f≥ρ/2; for D=2a+b,
a+b≥1+ρ and f≥ρ/2−a+b/2 imply a+2f/3≥(1+2ρ)/3>1/2.

**Remaining II.** We have a≤1/2−2f/3<ρ, f≥ρ,
c+f≤1 and 2b≥1+ρ+c. Thus

    b−a−c ≥ (ρ+f)/2−a>0,     m=v/‖Z‖.

When d is cheap put g=0 as in L; then b−g−c−a>0 and g<f.
For w cheap we now prove these gaps without P's tangent test
for a small G. Use (2) in **both** escape inequalities (1).
Indeed A §§4–5 and P §1 use A₀ only as an upper bound for the
three normalized residuals, so replace it by the improved bound
on both extra equations (the chart vanishes exactly on the
original sites). More explicitly use the sum of the six positive
inverse-norm bounds leading to (2), multiplied by the allowed
residual and a constant. If m₀ times the new square-root ratio
of residual bound to E is O(γ), the same graph extraction and
variable-slab contradiction applies. If u times the new residual
bound divided by e is O(γ), the first move at fixed T,w followed
by the old tangent approximation at the graph center (or zero
for nonsmall square-root ratio) works as in P §1.

Only the last term of (2) can meet D'+f−c≥1+ρ. Indeed the first
five give upper bounds respectively

    3a,    3a+f,    a+b,    c+2a,    b+a,

all strictly below 1+ρ. Use 3a+f≤3/2−f, c≤1−f and a<ρ.
Thus D'=2b−f−h, and the two escape inequalities give

    f−h≥ρ,       2b−h−c≥1+ρ.

In particular h=g<f and b−g−c−a≥1+ρ−b−a>0. This rules out the
possible normal cancellation and gives the required G derivative
bounds by §1.

In both orientations choose j rational just below 2f/3. Indeed

    b+2f/3 ≥ 1/2+5ρ/3 > 1,        b−g+2f ≥ b+ρ+f > 1.

Here b≥1/2+ρ follows from c≥f≥ρ. This gives all of L (2),
including b−g−2a>0 since c≥a. Use L §§3–5 unchanged on the
original branch, with the bounds proved here replacing its
power estimates. This finishes the contradiction.

Run `python3 -B projection_strips.py | diff -u PROJECTION-CHECK.txt -`
alongside the slope tests. The checks cover affine power estimates
at rational polytope vertices, the mixed-minor identity, and the
sphere tangent identity. They do not formally verify the proof.
