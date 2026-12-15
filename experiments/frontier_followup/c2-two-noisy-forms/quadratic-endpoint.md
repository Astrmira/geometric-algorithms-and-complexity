# Sharp quadratic endpoint for two moving Darboux restrictions

Take N labels on the unit S³, affine tests of linear norm at most
one having absolute margin at least γ on **all** labels, 0<γ≤1.
Let δ be the largest absolute residual over the labels of either
of two arbitrary orthonormal quadratic restrictions (fixed Euclidean
coefficient convention). At threshold N/R, R≥2, let τ be the minimum
strong-net size. The pair may depend on the instance.

**Theorem.** For fixed K, uniformly,

    δ ≤ K γ²    ⇒    τ ≤ C_K min(N, R [1+α(R)]),

where α is as in [the ruled-surface proof](ruled-surfaces.md).
In particular there is **no power or slowly varying loss** from
the quadratic endpoint. This improves the [strict range p>2.3](projection-strips.md).

For an arbitrary nonnegative budget b(γ), the supremum of τ
over margins, finite lists, tests and pairs with δ≤b(γ) now has
the following orders as a function of R. All big-O conditions
on b are at zero; monotonicity is unnecessary.

| Budget | Worst order |
| --- | --- |
| O(γ³) | Θ(R) |
| O(γ²), not O(γ³) | Θ(R α(R)) |
| not O(γ²) | Θ(R ln R) |

Indeed use the [uniform cubic theorem](uniform-three.md), the
[fixed scroll](guarded-scroll.md) and [repeated normal §1](rank-one-normal.md)
as in [the earlier partial classification](uniform-middle.md).
Fixed invertible orthonormalizations cost only constants. The
lower bounds work even with bounded open balls from one pole per
example. The usual VC bound gives the last upper bound; margins
bounded below cost only a fixed mesh. This classification is
uniform worst case, **not** a trichotomy asserted separately for
each pair. It does not settle short-coordinate C2. In particular,
the [unrestricted ball bound](https://arxiv.org/abs/2612.15139v2)
does not supply the endpoint here.

There is also a numerical consequence. With the normalized singular
values of [the evaluation matrix](README.md#4-lower-example-and-a-numerical-rank-consequence),
the last two right singular vectors give

    τ = O(min{N, R [1 + min(1,s₁₃²/γ⁶) α(R)
                     + min(1,s₁₃²/γ⁴) ln R]}).

Indeed split labels by residual ≤γ³, between γ³ and γ², and
above γ², using absolute threshold N/(3R) separately and
skipping groups smaller than that. The latter two fractions are
at most min(1,2s₁₃²/γ⁶) and min(1,2s₁₃²/γ⁴) respectively by
the mean squared joint residual, so use the linear, middle and
VC payments in order. This is a sufficient test on **spherical**
labels, not a threshold on raw Cartesian singular values.

There are three changes. First choose one equation by eliminating
a physical square and project using its actual partials. Second,
use the *available* vertical width about an algebraic center, not
a fixed full strip. The cost of curvature then contains the square
of this width. Third, replace the fixed strip scale by an intrinsic
interval criterion. This last change lets the sharp estimate
descend to the base field without approximating any scale by a
power of γ.

## 1. Intrinsic exceptional intervals

Use the surfaces and tests of [exceptional strips §§1–3](exceptional-strips.md)
(EI), with this **single** replacement for both strip hypotheses.
At each parameter z the vertical fiber may be a nontrivial closed
interval with continuous semialgebraic endpoints. Use the same
five-vector X, regular in the vertical variable W. Call z exceptional
for row a≠0 if somewhere on this fiber aX=0 and somewhere (possibly
elsewhere) aX_W=0. Require:

> For every row a≠0 and closed parameter interval consisting entirely
> of a-exceptional parameters, **all** the physical fibers there
> lie in one K'γ slab about an affine 3-flat.

As before the parameter runs through an open interval, the homogeneous
transform is fixed and invertible, and formats and K' are bounded.
This condition is first order, including singleton intervals.
The same O(R [1+α(R)]) payment follows, also allowing additional
O(γ) displacement. Indeed reparametrize each fiber affinely by
[−1,1], preserving exceptionality. Use EI's common-error grouping,
counting layer and perturbation to distinct parameters. Greedily
partition those finitely many ordered copies into longest consecutive
prefixes lying in some K'γ slab, starting anew at each cut. A
consecutive block lying in one such slab meets at most **two**
tiles: if it met three, the second could have accepted the first
copy of the third. The exceptional set of each test has boundedly
many components by semialgebraic finiteness. In one component,
take the closed interval between extreme occupied parameters.
The hypothesis applies, so the exceptional tiles are bounded in
number. Every tile itself admits the linear payment by grouping
slab errors and using [3D halfspace nets](https://arxiv.org/abs/1410.3154).
These are exactly the properties of tiles used in EI §§2–3,
including the random tile selection; no further modification is
needed. The partition of a finite layer is not part of the
first-order predicate.

## 2. Setup; a projection of cost o(γ)

We use [A](uniform-seven-halves.md) §§2–5,
[B](uniform-three.md) §§1,3, [L](slope-strips.md) §§2–3 and
[P](projection-strips.md) §3. As in A §2, suppose the bounded-cover
assertion fails, now allowing §1 pieces and B's variable slabs as
well as flats and graphs, with standard constant multiples of γ.
Use the same real closed Hahn fields k⊂l and escaping point. All
O bounds mean bounded by a standard multiple, ≪ and ≫ denote
infinitesimal and infinite ratios. Write ≍ for two-sided O.
In unscaled stereographic chart rows (1,t,L₀,y,z₀), L₀=t²+y²+z₀²,
use the normalized coordinates

    X=(1,T,H,d,w)=(1,t/s,L₀/s²,D/U,W/V).

D,W are A's last k-rows in **dependent, free** order, with scales
U,V respectively, and not necessarily in size order. We may first
use either order, then choose it after A's classification. Put

    J=max(1/s², ‖D‖/U, ‖W‖/V),      λ=γ J ≪ 1.

Row norms here and below are in the unscaled chart. In particular
U,V=o(s), 1/U,1/V=O(J), and the coefficients off L₀ of each of
D,W are bounded. The inverse substitution for y,z₀ has bounded
normal block, bounded t coefficient and L₀ coefficient o(1/s).

The sphere chart S and normalized extra equations F₁,F₂ of A §3
have residual O(λ²) on every fixed conjugate: a bounded normalized
quadric costs O(J²) in original coefficients. Thus A's sum table
applies at the endpoint. In rank three and case D of that table,
A §5 gives a k-graph with relative errors O(λ), since there E=1.
Apply B with the row attaining J as in [uniform-middle §2](uniform-middle.md)
to contradict escape. In cone C and scroll S use A's fitted
minors, with error E=e², 0<e≪1. In particular

    max(U,V)/s = O(e),

and the fitted first two columns have last entries O(e), meaning
their coefficients on d,w. In residue the sphere gives H=T²;
the other relation is d=T³ or 1/T in C, and d=T w or w/T in S.
The five normalized coordinates run through distinct powers of
the positive conjugacy parameter, with t/s having exponent one.
We always choose that parameter generically in a real interval
near 1; only finitely many exceptional values below are excluded.

Choose F=x F₁+y₁ F₂, x²+y₁²=1, killing the coefficient of L₀²
in the **unscaled** chart, as in P §2. This is a k-equation up
to scalar before the diagonal substitutions. Put B₀ equal to the
norm of all coefficients of F involving w, including w². Then

    ‖F in original chart‖ = O(J (1/U + B₀/V)).

Indeed after dropping L₀² every product uses a non-L₀ part of
one factor, costing O(1/U) on the first four rows (including
1/s) and O(1/V) on w; all full rows cost O(J). Thus the residual
of F is O(γ λ (1/U + B₀/V)). On S=0 near our point F solves
regularly for d: in residue it is the first extra equation times
x+y₁ T or x+y₁/T, a unit generically (take residues of multipliers).

* If B₀/V=O(1/U), at fixed T,w solve for H,d. The d change is
  O(γ λ/U).
* Otherwise V/U≪B₀. At fixed T,d solve for H,w. The w change is
  O(γ λ/V). Indeed the ambient partial F_w/B₀ is a bounded
  linear row with nonzero residue, since differentiating the w
  terms is injective. Thus it is a unit on a generic conjugate by
  distinct powers. Solving the chart first changes this partial
  by O(V/s)=o(B₀) **before** division, and the derivative stays
  bounded away from zero after division on a small fixed box.
  Use the intermediate value theorem; γ λ/V=O(λ²)=o(1).

Both moves are O(λ²) in normalized coordinates. For a change Δ in
one last coordinate of physical scale Q, the H change is O(Q Δ/s)
by chart subtraction, as in uniform-middle §3. The physical cost
is therefore O(γ λ)=o(γ) in either case. Denote the projected
point on S=F=0 by p*. We did **not** assume that both residuals
after this move have their original refined size.

## 3. A normal adapted to the cone, and the residual balance

Use precisely L §2's slope θ from the original triple. Thus
z=s θ is a ratio of k-rows and θ has residue T on the model.
By L §3 and P §3 (mixed equation), we have a regular implicit
graph X(θ,w) on S=F=0 near the generic positive slope and on
any fixed bounded w box needed below. Its bounded derivatives
of each fixed order reduce to the model, and

    T_w,H_w,T_{θw},H_{θw}=O(e),         X_ww=O(E).                   (1)

For clarity the mixed-minor argument writes J_i=B_i−θ A_i for
the two fitted rows as in L, with J₁=0 and J₂,J₃ equal to
O(E) rational errors with unit denominators on bounded boxes.
Their derivatives of fixed order are also O(E). This proves (1)
by the same bounded linear solve as in L. In particular the two
original extra equations restricted to the graph are O(E) with
all fixed order derivatives, by expanding their minors.

In C, let i=0 normally and i=2 on base reversal. Shear the
**analytic** coordinate d to

    d'=d+β w,      β=coeff(F₁,X_i w)/coeff(F₁,X_i d)=o(1).

The sphere chart, slope and actual graph are unchanged objects.
Use the coordinates (1,T,H,d',w); no descent of the shear is
needed. Put G equal to the norm of the three base-w coefficients
of F₁ after substitution. The X_i w coefficient is now exactly
zero. In the scroll instead take d'=d and G=1. Put

    g=max(G,e),     N₀=max(1/s², ‖d'‖, g ‖w‖),
    b=N₀/J,         a=1/(J s²),         c=max(a,e).

Here ‖d'‖,‖w‖ refer to the full normalized linear rows in the
original chart; thus ‖w‖=‖W‖/V. We have c=O(b), b=O(1): control
e ‖d‖ by e ‖d'‖+e |β| ‖w‖.

Both extra equations in these coordinates have base-w coefficients
O(g), coefficients on w² of size O(e g), and on d'²,d'w of size
O(e). In fact the first two fitted columns still have last
coefficients O(e). Comparing the base-w coefficients of the first
extra minor with F₁ as in P §1 shows the third column on w is
O(g), using the bounded right inverse of the first column on
the base. Take both minors and include the O(E) errors. Therefore
their norms in the physical chart are O(J² b c): products with
a base factor cost O(J a N₀), and normal products O(e J N₀).
This improves the original normalized residual bound to

    O(A₀),    A₀=λ² b c,     h=√A₀/e.

If h=O(λ), A §5 and B again contradict escape (use the original
unsheared variables; we improved only the bound on the residuals).
Hence

    h ≫ λ,      b c ≫ e².                                            (2)

Finally (1) and the restriction of F₁ give on bounded boxes

    d'_w, d'_{θw}=O(g).

If G≫e in the cone, d'_w/G in residue is a **nonconstant** function
of θ, independent of bounded w: differentiate F₁, whose d' partial
has residue X_i, obtaining minus the surviving base-w row divided by
G and by X_i. Its numerator is a nonzero combination of the other
two distinct powers of θ. All d'w and w² contributions, changes
through T,H, and the restricted derivative cost O(e) before division.
The same differentiation once more in θ gives the mixed bound.
In the scroll d'_w in residue is θ or 1/θ, also nonconstant.
Removing the constant coefficient by the shear is important when
the two large physical row normals nearly cancel.

## 4. A narrow window where the third equation is useful

Let B₁=min(1,h). At the slope z*=s θ* of p* we claim there is a
k-semialgebraic center W=C(z), on the chosen implicit branch, with

    |w(p*)−C(z*)/V| = O(B₁).

When h is not infinitesimal take C=0 and select the regular isolated
starting solution at W=0 by lexicographic index in the unscaled
variables, as in L §5. When h≪1 apply A §5 to the **original**
conjugate with the refined bound A₀. Its k-graph at t matches the
original point in normalized coordinates to O(h), with all leading
terms unchanged. At that graph point solve the chart and F at
fixed T,w, costing O(h) since the normalized residual there is
O(h) and the same Jacobian is regular. Again the projected start
is a k-graph in t by isolated root sorting. Its slope z(t) has
z(t)/t of residue one.

Here and below use the following detail of A §6. At a parameter
t with leading exponent outside the base group Γ, all positive
parameters comparable to t have the same cut over k. A
k-semialgebraic graph defined there is smooth there and at all
such parameters (discard finitely many k-endpoints). For a nonzero
coordinate Y, t Y'/Y has residue the character of its leading
exponent when that of t is one. The iterated logarithmic
derivatives (t d/dt)^j Y divided by Y have residues the j-th
powers of this character by the Hahn derivation. The bounds
on these ratios by standard constants hold on the whole cut,
since they are k-defined inequalities. Thus z'(t) has residue
one and the k-graph inverts locally, with its image containing
all slopes infinitesimally close in relative terms. Indeed one
can use [t/2,2t] and the derivative bound. The slope z* differs
from the start slope by O(sh) by (2), §2 and bounded normalized
slope derivatives. The inverse t changes by O(sh); the start w
therefore changes by O(h), by the same logarithmic derivative
bound on W. This proves the claim and defines the start graph
as a k-graph in z, using the chosen local inverse branch.

Write w₀(θ)=C(s θ)/V. In a fixed small real neighborhood of θ*
its derivatives through order four are bounded by the preceding
logarithmic estimates (use comparability of the function by
monotonicity of Y t^±m for
large integer m, after fixing sign). At θ* they reduce through
order three to those of θ^P, for P the free exponent, when
h≪1. Indeed the start has the same leading term as the original
W and z* as t. For the zero center the derivatives are zero.
On any infinitesimal horizontal box the centered solution stays
on our implicit branch. Indeed the k-start and normalized
continuation agree at θ*, both are continuous and regular,
and the center W/V stays in the bounded w box. Their equality
set on the interval is relatively closed and open by local
uniqueness, hence full by semialgebraic connectedness.

Work in the sheared coordinates, still denoting the vector by X.
Set U₀(θ)=X(θ,w₀(θ)), V₀(θ)=X_w(θ,w₀(θ)). First consider a box

    |θ−θ*|≤l,       |w−w₀(θ)|≤M B₁,                                (3)

for any fixed M>0, l infinitesimal. Write

    L₁=(E B₁²)^(1/3).

For some sufficiently large **standard** C₁ and l=C₁ L₁,
**no** nonzero test can be exceptional throughout an interval
of length l/2 in this box. To prove it
normalize the test to a unit row r in the analytic coordinates.
At each exceptional parameter Taylor and (1) give

    |r U₀|=O(E B₁²),       |r V₀|=O(E B₁).

If h≪1 the four columns U₀ through its third derivative and V₀
itself are independent in residue. For C use the four functions
1,θ,θ²,θ³ (or 1/θ last) and the free unit vector. In S the
powers on U₀ are 0,1,2,Q,P with Q=P±1; the last two entries of
V₀ are θ^(Q−P),1. The unique annihilator of the four jet columns,
up to scale, has entries θ^(−j)/∏_{i≠j}(j−i) indexed by these
exponents, by Vandermonde interpolation. Its value on V₀ is
nonzero because Q(Q−1)(Q−2)≠P(P−1)(P−2): the consecutive
difference is three times the lesser exponent times its predecessor.
All exponents are distinct. For zero center use the same argument
in C; in S use U₀ through order two and V₀ through order one,
independent since θ and 1/θ have nonvanishing derivative. For
this zero-center alternative B₁≍1. Thus if the whole subinterval were exceptional, at θ*
some derivative of r U₀ of order ≤3 (or r V₀ of order ≤1 for
zero center S) has nonzero residue; order zero is impossible.
Indeed r V₀ at θ* has zero residue even if only the subinterval
is exceptional, by bounded derivatives. The chosen derivative
keeps its sign and a fixed lower bound throughout the box. The
equally spaced divided difference on the subinterval forces
l³≤C₂ E B₁² with C₂ standard and independent of C₁.
Indeed at θ* the indicated frame has smallest singular value
bounded below by a fixed standard constant. If needed use
|r V₀| at a point in the subinterval and bounded derivatives to
exclude order zero at θ*. For any fixed standard C₁ the change
of any frame column is infinitesimal by the common derivative
bounds. All Taylor and divided-difference constants may therefore
be fixed before choosing C₁ with C₁³>C₂.

## 5. One paying slab on a box wider than the exceptional scale

For each fixed M and C₁ the whole box (3) with l=C₁ L₁ is
in a slab of width O(γ). In particular
the horizontal radius in **unscaled** parameter is s l≪z*.

First, suppose L₁²=O(λ a). The physical
derivative along the center is O(s), and that in w is O(s e)
by (1), the inverse chart substitution and max(U,V)=O(s e).
Thus the physical diameter is O(s(l+e B₁))=O(s l). Distance
to the sphere tangent plane at the center is at most half the
squared diameter. This is O(γ) since λ a=γ/s².

Otherwise L₁²≫λ a. We record
the three estimates

    b ≫ a,      b ≫ e,       B₁ L₁ ≪ λ.                             (4)

Indeed L₁³≤λ² b c and consequently a³≪λ b² c².

* If c=a≥e then a≪λ b², so b≫a and L₁³≪λ³ b³.
* If c=e≥a, (2) gives b≫e. Now e B₁²≤λ² b and
  (B₁ L₁)³=e² B₁⁵≤λ⁴ b², as required.

At θ* use the following fixed row in normalized coordinates:

    P₀ = d' − μ₀ − μ₁ T − μ₂ H − ν w.

Choose its coefficients so P₀ annihilates U₀,U₀',U₀'' and V₀
at θ*. The matrix on 1,T,H,w is invertible in residue: the
first three give 1,θ,θ² on the center and the vertical column is
the free unit vector on these four rows. Thus all coefficients are
bounded, and ν=d'_w+O(e)=O(g). The row has evaluation throughout
the box bounded by

    O(l³ + g B₁ l + E B₁²).

Indeed expand on the center, then use variation of the vertical
derivative there and the second vertical bound (1). Its mixed
derivative along the center costs O(g) by §3 and (1).
This evaluation is o(λ b): for the first and third terms use
L₁³≤λ² b c, and for the middle use (4) and g=O(b).
For the latter fact, if J is attained on w use N₀≥g J,
if on 1/s² use b≥1, and if on d use d'=d+o(1)w.

The row norm in the unscaled chart is ≍N₀. Indeed its base
part costs O(J a)=o(N₀). If g ‖w‖≪N₀ then ‖d'‖=N₀ and this
suffices. Otherwise g≫e by (4), and ν/g in residue is the
nonconstant function from §3 (the vertical slope adjustment
through T,H costs O(e)). Divide the unscaled rows d',g w by
N₀. Their residue vectors are fixed as the conjugate varies,
the second being nonzero; hence the difference with multiplier
ν/g cannot vanish at a generic conjugate. This explains the
shear even when only a small part of the big norm comes from
a non-L₀ coefficient. After division by the norm the evaluation
is o(λ b/N₀)=o(γ). As in B §3, division by the positive
homogeneous coordinate gives a physical affine form whose
linear part is bounded below: the coefficient change is
well conditioned and the form nearly vanishes at a sphere
point. This proves the second slab estimate.

## 6. Descent without a power loss

We show why the above local box, whose scales need not belong
to k, gives a piece of §1 over k. We give the details because
replacing l and B₁ by rational powers of γ could lose the endpoint.

Use the **unscaled** parameters z=s θ and W=V w. The solution
equations of §3 and the chosen starting graph over W=C(z)
of §4 are over k and of bounded format. At a parameter z>0
consider a vertical radius 0<r≤1 to be admissible if for some
0<q≤z/D₀ the following holds. D₀≥4 is a large standard number
chosen below. On the closed box

    |z'−z|≤q,       |W−C(z')|≤4r

the chosen starting graph exists continuously and admits a continuous
regular solution extending it throughout, with positive homogeneous
coordinate. All physical points of this solution must be in one
K'γ slab, and no nonzero row may be exceptional throughout a
closed subinterval of horizontal length q/2 using these full
fibers. The test is first order: use bounded-format solution
graphs as in L §5, requiring correctness only inside the
box (so restriction does not increase format). Uniqueness of regular continuation on each
fiber follows by continuity and local uniqueness. A fixed
format works for our box: intersect the equations with a small
tube about the model on a compact normalized neighborhood,
using the normalizations and tube data only as quantified
witnesses. The implicit function theorem with coefficients
as parameters gives existence and uniqueness there. Linear
coordinate changes do not affect the universal exceptional
test, nor does constant rescaling of the vertical parameter.

At z* admissible radii exist even with
r>2 |W(p*)−C(z*)|. Indeed take r=M₀ V B₁ with a sufficiently
large fixed M₀ by §4 and use (3) with M=4M₀. Choose C₁ there
and take q=s C₁ L₁. This works for some standard K' by §5 and
for **every** standard D₀ because q≪z*. These choices do not
enter the k-formula except for K'.

Let R₀(z) be half the supremum of admissible radii wherever
they exist. It is itself admissible by restriction of the
vertical fibers (the same q works); shrinking cannot create
exceptionality. It is a k-semialgebraic function, with format
bounded **independently of D₀** by treating that constant as
one more scalar parameter. At z* we have

    |z* R₀'(z*)/R₀(z*)| ≤ M₁

for a standard M₁ likewise independent of D₀. In detail,
quantifier elimination gives a uniform degree bound n on a
nonzero polynomial over k satisfied there by z*,R₀(z*): a
one-dimensional graph point must satisfy at least one nontrivial
polynomial equality in a sign description. Two monomials must
tie at the leading valuation, and their R₀ degrees must differ
since the class of z* modulo Γ is nonzero. Hence the character
of the leading exponent of R₀(z*) has magnitude at most n.
Apply the logarithmic derivative observation of §4 and take
M₁=n+1. Choose D₀>10(M₁+1) in the admissibility test.
There is no circularity: the formula with D₀ as a free
parameter is fixed first.

Restrict to an open k-interval containing z* on which R₀
exists smoothly with this derivative bound, the starts vary
continuously and regular continuation exists over
|W−C(z)|≤R₀(z). This is possible by admissibility and
transcendence of z*. The resulting graph over these fibers
is k-semialgebraic by uniqueness from the starts. It is
continuous, including at fiber ends: use one admissible box
about each z and the derivative bound below, then uniqueness
along each fiber. The projected point belongs by construction.

Indeed for any z and its witness q, on the portion of our
interval with |z'−z|≤q one has R₀(z')≤2 R₀(z). This follows
from the derivative bound by comparison with z^±M₁ (take
M₁ integral) and q≤z/D₀. Thus those fibers are restrictions
of the same admissible box solution. Any closed interval of
exceptional parameters for a fixed test, starting at z, must
have length <q/2: otherwise its initial segment of that length
would be exceptional also in the larger box. Consequently
the whole interval lies in the box and inherits its slab.
This gives exactly §1, without a fixed horizontal mesh.

We have found a forbidden k-defined piece containing p*, at
distance o(γ) from an escaping conjugate. This contradiction
proves the uniform endpoint and hence the table.

## Reproduction and scope

Run `python3 -B quadratic_endpoint.py | diff -u ENDPOINT-CHECK.txt -`
in this directory. The finite regressions check the greedy tile
lemma, center frames, cone shear, normalized projection coefficients
and endpoint scale comparisons. They complement the earlier tests
in A, B, L and P and are not formal verification of the analytic
or combinatorial proof.
