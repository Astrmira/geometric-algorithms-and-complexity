# Sharp middle band for every doubly rotating circle pencil

This closes the gap in [rotating-bands](rotating-bands.md) for nonzero
binary cubics. Keep the hypotheses, signs, spherical margin γ, residual
δ and worst minimum strong-net size W(R) of that note, for a **fixed**
pair and any budget δ≤b(γ). Use α as in [guarded-scroll](guarded-scroll.md).
For the maximum real projective root multiplicity j of the binary cubic
put

| j | 1 | 2 | 3 | ∞ (zero cubic) |
|---|---:|---:|---:|---:|
| β | 2 | 7/3 | 9/4 | 3 |

**Theorem.** With no relation imposed between R and γ, the orders are

| Condition near γ=0 | W(R), R≥2 |
|---|---|
| b(γ)=O(γ^β) | Θ(R) |
| b(γ)=O(γ^(3/2)) but b(γ) is not O(γ^β) | Θ(R α(R)) |
| b(γ) is not O(γ^(3/2)) | Θ(R ln R) |

The same orders hold when restricting to bounded open balls from a
suitable fixed pole for the pair. Constants may depend on the pair
and the budget. We do **not** classify pencils lacking the circle
or either of the two rotations. There is no claim here about short
coordinates or unrestricted C2.

The new assertion is the upper bound **O(R α(R)) at δ=O(γ^(3/2))**.
The [linear endpoint and cubic witnesses](rotating-circle.md) and
[ellipse witnesses](rotating-bands.md#2-every-real-root-admits-the-full-log-construction)
give the rest, with a linear lower bound from isolated labels on the
circle (avoid the pole). In particular the hard unrestricted ellipses
from [Cao et al.](https://arxiv.org/abs/2612.15139) are an input to the
full-log witnesses, not a result about noisy equations. Our upper bound
uses the branch's [five-alternation theorem, §6](../../../notes/38jr_marked_alternations_and_one_sided_repairs.md):
when no two traces have five increasing rows alternately private to
one and the other, nets cost O(R α(R)). Call this property ABABA-free.
We also use [the guarded-scroll corollary, §1](guarded-scroll.md)
for arbitrary scores q(t)+l(t)y with deg q≤2 and deg l≤1.

## 1. The parts left by the first projections

All constants are fixed independently of γ, the tests and the labels.
By the [local charts and reductions](rotating-circle.md#2-local-coordinates-and-separation-of-regimes)
we may assume γ small and restrict to bounded t,u and small h,b in

    h=u b,   t=−u−a(u)b,   L=t²+Q(u,1)b²,    a(u)=q₁(u,1),
    b₀(u)=−p(u,1)/[Q(u,1)+a(u)²],    |b|² |b−b₀(u)| ≤ C γ^(3/2).       (1)

Here b is a site coordinate, not the budget function. The O(δ) move
setting the first equation exactly to zero is included. After discarding
constant traces and multiplying by a positive chart denominator, each
score is a bounded-coefficient linear combination of 1,t,L,b,h and
has absolute value ≥cγ on the rows. Constants can be chosen uniformly
in finitely many charts. We use the rule from the cited reduction that
an O(γ) error in the **common site coordinates** is harmless: group
the errors into a bounded number of cells of diameter small compared
with γ and translate the approximating sites by a representative per
cell, changing only the score constants. A test-dependent approximation,
in contrast, will be checked directly against the margin.

For |b|≤K√γ use the guarded scroll as in
[the earlier reduction](rotating-bands.md#1-reduce-the-high-precision-data-to-a-scroll-and-a-ruled-surface).
Here K will be a sufficiently large fixed constant. For |b|>K√γ,

    |b−b₀|/|b| ≤ C/K³,      |b| |b−b₀| ≤ C γ/K.                           (2)

If p vanishes identically this part is empty. Away from its roots,
|b| is bounded below and the curve b=b₀ works to O(γ). Around each
root rotate it to u=0 and work in a sufficiently small neighborhood.
Now j denotes its **local** multiplicity, and |b| is comparable to
|u|^j. Sections 2–6 treat this part. A bounded number of groups can
use the original absolute heaviness threshold N/R divided by the
number of groups; the union cost remains O(R α(R)).

## 2. Simple roots: the apparent quartic is unnecessary

If j=1 and |u|≥γ^(1/4), (1) gives |b−b₀|=O(γ), so use the curve.
For smaller |u|, expand the tuple (t,L,b,h) at b=b₀(u). Replace its
value there by the Taylor polynomial of degree three in u, and its
b-derivative there by its value at u=0. The common site error is

    O(u⁴+|u| |b−b₀|+|b−b₀|²)=O(γ)

by (2). Thus after the common-error rule the scores are cubics in u
plus a constant coefficient times the arbitrary height b−b₀. For
each sign of the coefficient, comparing two height thresholds gives
a cubic difference, so no five private alternations. Equal-u rows
have nested vertical slices; coefficient zero gives a bounded number
of runs in u order. This proves the bound here.

## 3. Multiple roots: a curve plus one height

For j=2,3, along b=b₀(u) we have t=−u+O(u^j). Invert analytically
near zero to obtain b=P(t)=κt^j+O(t^(j+1)), κ≠0. By (1), the actual
t differs from its curve value at the same u by O(|b−b₀|); consequently
e=b−P(t) satisfies

    |b| ≍ |t|^j,       |e| ≤ C |t|^j/K³,      |t|^j |e| ≤ C γ/K.          (3)

Take t>0, reflecting t and h together if necessary. The constants and
κ can change with this choice of side. From the first chart equation
h+tb+q₁(h,b)=0, solve for h analytically in t,b. Both h+tb and L−t²
are b² times analytic functions. Put W(t) and Z(t) equal to their
respective values at b=P(t); both vanish to order ≥2j. Replacing
these two remainders by W,Z costs O(|t|^j |e|) by (3). Thus the scores

    S(t,b)=q₀+q₁t+q₂ V(t)+(A−Bt)b+B W(t),    V(t)=t²+Z(t),              (4)
    f(t)=S(t,P(t)),        S(t,b)=f(t)+(A−Bt)e

have bounded coefficients and margin ≥c'γ by large K. Here q₀,q₁,q₂
are scalar score coefficients, unrelated to the fixed quadratic forms.
All functions of t are fixed analytic semialgebraic germs. In
particular the sign of f has boundedly many runs, uniformly in the
test, by univariate semialgebraic finiteness.

The issue is that W,Z need not be negligible at the absolute margin.
We deal separately with tests whose lowest terms cancel identically
on rescaling, then with the remaining tests on dyadic intervals.

## 4. Double roots only: a single ABABA-free family across all scales

For j=2, call a test **central** if A≠0 and after division by A,
writing B and qᵢ for the resulting coefficients and M=max(1,|B|),

    |q₀| M² ≤ ε,       |q₁| M ≤ ε,       |q₂+κ| ≤ ε.                     (5)

Use a sufficiently small fixed ε. Separate the two original signs of
A; within one class we may compare the divided tests for negative
membership, as complementing both reverses all private labels. The
division here is only for comparisons; the margin is not used after it.

Choose small η>0, then ε sufficiently small relative to η, the chart
radius T≤η sufficiently small, and K sufficiently large. On the tail
η/M≤t≤T of a test with |B|≥1 its sign is **−sign(κB)**. Indeed the
term −Bκt³ dominates: after division by |B|t³ the three errors from
(5) are at most ε(η⁻³+η⁻²+η⁻¹), and the errors from P−κt², W,Z
and e are O((1+η⁻¹)(T+K⁻³)) by (3). If |B|<1 take T<η so there
is no tail.

For two tests label i the one with larger |B|, breaking ties arbitrarily.
Put M=M_i, x=Mt, λ=B_i/M, U=M² V(x/M), J=M³ W(x/M). On the common
prefix 0≤x≤η, both l_k=1−B_k t are positive, and U''>0. With
Q_k=q₀ₖ+q₁ₖt+q₂ₖ V(t), private i means D>0 and private j means D<0 for

    D=l_i S_j−l_j S_i
     =l_i(Q_j−Q_i)+(B_j−B_i)(t Q_i+W).                                 (6)

Hence M³D/l_i is a linear combination of 1,x,U plus (B_j−B_i) times

    H(x)=[x(M²q₀ᵢ+M q₁ᵢ x+q₂ᵢ U)+J]/(1−λx).

The derivative (H''/U'')' has strict sign −sign κ on this prefix.
Indeed at x=0 with ε=0 it is −3κ, since U=x²+O(x⁴), J=O(x⁴).
The C³ dependence is continuous uniformly in 1/M∈[0,1], |λ|≤1 and
the three small deviations in (5), by the analytic expansions, including
the limit 1/M=0. This justifies choosing η and ε as stated.

For B_i≠B_j, Rolle's theorem now bounds the number of distinct zeros
of M³D/l_i by three. Moreover after three zeros its sign is
sign(κ(B_i−B_j)). To see the orientation, if the derivative of the
second-derivative ratio is positive, the second derivative changes
from negative to positive between the two Rolle zeros of the first
derivative, since U''>0. The function therefore increases strictly
after the third zero. Negate for the other orientation. If B_i=B_j,
the comparison reduces to a combination of 1,x,U with at most two
zeros unless identically zero, and the two tails are identical.

Finally, any private rows **after** the prefix must all be of one
kind, since i is then constant. They are private i when κB_i>0,
private j otherwise. If B_i≠B_j this agrees exactly with the sign of
D after three prefix crossings because |B_i|≥|B_j|. Thus a suffix
cannot supply a fifth alternating row. Ties in t cannot alternate
within the prefix. This proves the claim without cutting different
tests off at their individual scales.

## 5. Only constantly many active scales per remaining test

Take the noncentral tests for j=2 and all tests for j=3. Use disjoint
dyadic cells s≤t<2s with upper endpoint at most T, shrinking the
neighborhood in §1 if needed. For a nonzero test put

    D_s=max(|q₀|,s|q₁|,s²|q₂|,s^j |A|,s^(j+1)|B|).

The five signed entries, without the absolute values, divided by D_s
will be denoted (c₀,c₁,c₂,a,d). They lie on a compact unit max-norm
sphere. With x=t/s, set

    U_s=V(sx)/s²,       J_s=W(sx)/s^(j+1),       P_s=P(sx)/s^j.
    F_s(x)=f(sx)/D_s=c₀+c₁x+c₂U_s+(a−dx)P_s+d J_s.
    F_0(x)=c₀+c₁x+c₂x²+κ(a−dx)x^j.                                     (7)

The subscript 0 uses the **same** normalized coefficients. On [1,2],
F_s−F_0 is uniformly O(s) in C³, by analyticity. The coefficient
max-norm of F_0 is bounded below by a positive constant: immediate
for j=3; for j=2 its only possible zero would have c₀=c₁=d=0 and
c₂=−κa with a≠0. Even limits of noncentral tests cannot have this:
writing M=max(1,|B/A|), the three quantities in (5) are

    |c₀/a| (sM)²,    |c₁/a| sM,    |c₂/a+κ|,    sM=max(s,|d/a|),

which all tend to zero in that limit. In taking the closure allow all
0<s≤1, so this compactness bound does not depend on later shrinking T.

Call a cell active for a test if at some row |f(t)|≤2|A−Bt| |e|.
There |F_0(x)|≤C(T+K⁻³) by (3) and (7). Make this smaller than half
the uniform coefficient lower bound. As x∈[1,2], at least two terms
of F_0 are then comparable in magnitude within fixed factors and
nonzero. Before dividing by D_s, the coefficients of F_0 are fixed
for the test times distinct powers of s (combine the two quadratic
terms when j=2). Each pair can be comparable on only O(1) dyadic
cells. Thus there are O(1) active cells per test, not per input.
Outside them membership agrees with f<0, giving O(1) runs in the
full row order after removing the active cells.

## 6. Uniform local nets, including fourth-order contacts

We show that on each cell the tests of §5 cost O(r α(r)) for any
local parameter r≥2. We may work on a fixed finite cover of the
product of the closed coefficient set in §5 with [1,2], by small
coefficient neighborhoods times closed x-intervals. Each neighborhood
will provide a common range bound for its tests on its interval.
A trace heavy on the cell is heavy up to a fixed factor on one such
interval for its coefficient class. Overlaps are harmless; the number
of products is fixed. Here is the construction.

**Some derivative of F_0 of order m≤3 is nonzero.** This includes
order zero. Choose the product neighborhood small, then T small, so
|F_s^(m)|≥c₀'>0 throughout. Put

    G(x)=[q₂ Z(sx)+B W(sx)]/D_s.

There is a polynomial Q of degree ≤2, possibly depending on the test,
such that throughout the interval

    |G−Q| ≤ C (|q₂|+|B|) s^(2j) |F_s| / D_s.                            (8)

Indeed the C³ norm of G is O((|q₂|+|B|) s^(2j)/D_s). Use Q=0 for
m=0. For m≥1, use [real interpolation](rotating-circle.md#3-a-real-interpolation-lemma-including-missing-real-roots)
with m nodes: starting at F_s, take a point minimizing the absolute
value and pass to the divided difference there. At each step the old
absolute value is at least half the distance to the node times the
new absolute value. The remaining top derivative keeps constant
sign and its lower bound loses at most the current derivative order,
by the integral formula for the divided difference. Thus the product
of all m distances is at most 2^m m! |F_s|/c₀'. Interpolate G there
with multiplicities and use the Hermite remainder.

Replacing G by Q in the **normalized score** preserves every sign.
In fact the multiplier of |F_s| in (8) is O(s^(j−1)), so when
|f|>2|A−Bt| |e| the error is smaller than the absolute score.
Otherwise the error in the original units is at most

    C (|q₂|+|B|) s^(2j) |A−Bt| |e| / D_s
      ≤ C' (|q₂|+|B|) s^j |e| ≤ C'' γ/K,

smaller than the margin in (4) by large K. This is why we retained
the common coordinate b rather than approximating it pointwise by
P(t). The new scores on the fixed rows (x,b) are exactly quadratic
plus b times linear. Use the guarded-scroll bound.

**All four derivatives of orders 0 through 3 vanish at x₀.** This
can only happen for j=3, with
F_0=−κd(x−x₀)⁴ and d≠0. Its cubic coefficient gives a=4d x₀.
The linear multiplier a−dx has pole (zero) p=4x₀ outside [1,2].
The quadratic q=c₀+c₁x+c₂x² satisfies

    q(p)=−81κd x₀⁴ ≠ 0.                                                  (9)

Use the *unchanged* normalized scores from (4) in x,Y=b/s^j:

    c₀+c₁x+c₂ U_s+(a−dx)Y+d J_s.

Divide by a within a neighborhood with its sign fixed. Put
λ=d/a, Q=(c₀+c₁x+c₂ U_s)/a. Then 1−λx>0 nearby. Exactly as in (6),
on comparing two such scores and dividing by 1−λ_i x, we obtain a
combination of 1,x,U_s plus (λ_j−λ_i) times

    H=(x Q_i+J_s)/(1−λ_i x).

At the limiting coefficients and s=0 we have U_0=x², J_0=0.
The third derivative of x q(x)/(a(1−λx)) is
6λ² q(1/λ)/(a(1−λx)⁴), nonzero by (9). Hence on a sufficiently small
product neighborhood and for small T, U_s''>0 and (H''/U_s'')' has
strict sign. Rolle's theorem as in §4 gives at most three crossings,
or identical thresholds. This yields ABABA-free traces. The special
pole check is needed: the interpolation proof with four nodes would
produce a cubic, outside the guarded-scroll guarantee.

Compactness now gives the finite cover claimed above. The choices of
constants are noncircular: fix η and ε in §4, the normalized closure
and local cover, then shrink T and increase K to meet all estimates.
All projected coefficients and margins before division in (4) can
be bounded uniformly for these choices.

## 7. Total cost and reproduction

Within a group of n rows use an absolute target k=n/r. By §5 a
k-heavy noncentral trace contains either a run or an active-cell
piece of size at least k/C for a fixed C≥2. Take row strides of
ceil(k/C) and a §6 net in **every** cell of size n_s≥k/C at local
parameter C n_s/k (increase to 2 if necessary). Their costs sum to

    O(r + ∑_s (n_s/k) α(2Cr)) = O(r α(r)),

since each row belongs to only one dyadic cell. Combine with §4
for the central tests and the boundedly many groups of §§1–3.
This proves the theorem.

Run `python3 -B rotating_trichotomy.py | diff -u TRICHOTOMY-CHECK.txt -`.
The rational checks cover the chart estimates, central prefix comparison,
tail orientation, the fourth-order pole calculation and the failure
of dropping the common remainders without interpolation. They are
finite regression tests, not substitutes for the asymptotic argument
or independent verifications of the earlier branch theorems.
