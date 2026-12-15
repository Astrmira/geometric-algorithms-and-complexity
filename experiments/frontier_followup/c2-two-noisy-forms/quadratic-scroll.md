# Every quadratic denominator pencil has sharp inverse-Ackermann cost

Fix any two linearly independent real polynomials a,d of degree ≤2.
On finite labelled planar rows (x,y), take all traces

    q(x)+l(x)y < 0,       deg q≤2,       l ∈ span(a,d).

Their worst minimum strong-net size at threshold N/R, R≥2, is
**Θ(R α(R))**, with absolute constants. This extends
[the guarded linear denominator](guarded-scroll.md). The pair
comparison now has degree **four**, so one cannot simply use the
five-alternation corollary. We use instead the marked criterion of
[38jr §§1,5](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md)
and its cubic lower bound in §6.

## 1. Curvature of just the outer trace suffices

Partition the line at zeros of d and of J=a'd−ad'. Each exceptional
abscissa costs at most two labels (extreme heights). On each open
interval I orient a to have J>0. Then

    K(x,r)=[a(x)d(r)−a(r)d(x)]/(x−r)=A+B(x+r)+Cxr

is positive on I×I, since a/d is strictly increasing, and
J(x)=K(x,x). The formula has continuous diagonal values. Each
nonzero l has at most one root in I and it is simple. Take one
witness per trace, making all signs strict by tiny constant shifts.
We may perturb l to be nonzero and miss all row abscissas, still
preserving all signs.

For test i set f=−q_i/l_i on a pole-free interval. Mark any
subinterval on which f' and (J f')' each have fixed weak sign.
Then for **any** test j the comparison

    D=l_i q_j−l_j q_i

cannot have four distinct zeros there unless identically zero.
Indeed, for proportional l's this follows at once. Otherwise for
any one zero r subtract l_j(r)/l_i(r) times test i from test j.
The new denominator is a nonzero constant times (x−r)K(x,r),
and the new numerator is divisible by x−r. Hence at the other
three zeros K(x,r)f(x) agrees with an affine function.

Choose r to be the first or the last of the four, using

    (K f)'' = (K/J) (J f')' + 2(B²−AC)(x−r) f'/J.

On the span of the four zeros one of these choices makes both
terms have the same weak sign. Thus K f is convex or concave.
Three contacts with an affine function force agreement throughout
their span, so D vanishes identically. Only regularity of **i**
was needed. Each pole-free side splits into at most eight such
intervals: f'=P/l_i² with deg P≤2, and the numerator of (J f')'
over l_i³ has degree ≤5. Omit identically zero numerators, assigning
boundary rows to either adjacent interval.

## 2. Guards and the missing endpoint

Work separately on each I. With k=N/R, pay for every ceil(k/4)-th
row in x order as a guard. Keep original tests missed by all guards.
Group the tests without a pole in I by denominator sign, using
their entire traces in I. For tests with a pole, split their traces
at the pole and group by side, sign of denominator on this side,
and sign of the numerator at the pole (nonnegative or negative).
After reflecting x,y as appropriate consider right pieces, l>0
to the right. Recompute J with positive orientation if needed.
Use the following as the **full traces** for the marked criterion:

* If q at the pole is nonnegative, keep the right piece uncut.
* If q at the pole is negative, keep only the rows strictly after
  the first guard following the pole. Without such a guard the
  piece is empty.

In the second case the deleted hits belong to one guard gap. In
the original two sides together the loss is <k/4, including when
both sides are cut. Ties in x can be resolved by a common tiny
perturbation at the start since all original signs are strict.

For any of these groups, mark each full trace on one regular
interval as in §1. Suppose five increasing rows are alternately
private i,j,i,j,i, with membership in the marked trace and absence
from the opposite **full** trace. The interval of i contains their
span. Without poles all five signs alternate in D (negate for the
other denominator sign), contradicting §1. For the right groups,
the last four rows are after both starts and give signs −,+,−,+.
If the first also gives positive D, §1 again applies.

In the nonnegative group the only remaining case has the j pole
between the first two rows. There D=l_i q_j≥0, supplying the
missing sign or a zero itself. This gives four distinct zeros in
the marked interval of i. In the negative group the first row
is after guard g_i but at or before guard g_j. Thus g_i lies
strictly between the i and j poles. At g_i both original scores
are positive, so D(g_i)>0 because l_i>0>l_j. At the i pole itself
D=−l_j q_i<0. Together with the last four signs we get **five**
zeros, impossible in degree four. This step does not need the
marked interval to extend back to g_i. It is why the pole signs
are separated.

These full traces have bounded VC dimension by the five linear
features and intersection with an interval. In every counting
layer of [38jr §5](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md),
order copies of each row contiguously. Each full trace of size
at least the layer threshold can mark at least one eighth of that
threshold by the eight-interval bound, even after reweighting.
The marked exclusion just proved persists on copies. Use one group
per application (its union bound is automatic). Therefore each
class has integral hitting number O(w α(w)) for fractional hitting
number w. A heavy original trace missed by the guards has ≥c k
hits in some retained piece for an absolute c>0. The uniform
fractional weights 1/(c k) give w≤R/c on these pieces; returning
the selected labels proves the upper bound.

## 3. Local cubic transfer

Take any finite strict hard cubic table Y−p₂(X)−bX³. Work at a
regular abscissa, translating it to zero. The pencil has a basis
L=1+u x², M=x+v x² by the nonzero Wronskian there.
For small σ>0 set x=σX and y=(X²+σY)/L(x). Use

    q(x)=−X²−σp₂(X),     l=L−bM,      X=x/σ.

Then q+l y=σ(Y−p₂−bX³)+O_table(σ²). This transfers every sign,
proving the matching lower bound.

## 4. Consequence for constant image and definite normal form

On the great circle H=B=0 in S³ with coordinates H,B,C,D, take

    F=H A(C,D)+B E(C,D)+q(H,B),        G=Q(H,B),

where A,E are affine, nonproportional and never both zero on the
circle, q is homogeneous quadratic and Q is positive definite.
This is the constant-image, varying-kernel rank-one case with
definite purely normal equation. Use the [same budget conventions](fixed-kernel.md).
The powers (ℓ,β) are **(1,2)**: linear at b(γ)=O(γ²), full logarithm
when b(γ) is not O(γ), and Θ(R α(R)) between them.

Indeed power two gives the slab H=O(γ). At δ=O(γ), move C,D radially
to the circle and project (H,B) to the kernel of (A,E) there. Both
moves are O(γ) by positive definiteness and the lower bound on the
gradient. Absorb this common error by grouping and translating as in
[the projection rules](rotating-circle.md). On a circle chart
(C,D)=(1−x²,2x)/(1+x²), write (H,B)=y(−E,A). Multiplication by
1+x² now gives exactly the pencil of this note. The omitted circle
parameter contributes one line. Conversely multiply each fixed hard
table's heights by σ and move C,D radially back onto S³, keeping
H,B as assigned. The change in C,D is O_table(σ²); F,G are both
O_table(σ²). Multiply the circle-only score terms by σ, keeping
the H,B coefficients fixed. All original signs persist with margin
at least c_table σ. The hard table may use one common pole: in §3
every l approaches the same nonzero L as its inner parameter goes
to zero, so take the unit normal pole in its positive coefficient
direction, before the outer height scaling. Finally at any circle
point the lift t=σX, b=σ²Y, h=σ²Y² in [fixed-kernel §3](fixed-kernel.md)
gives full-log ellipses with margin Ω_table(σ²) and both residuals
O_table(σ²). Choose the H coordinate toward that same normal pole:
its leading score I L+J h there is strictly positive. The arbitrary
budget transfer is exactly as in that note.

Run `python3 -B quadratic_scroll.py | diff -u QUADRATIC-CHECK.txt -`
for finite rational regression checks. The proofs above do not
rely on the finite sample sizes.
