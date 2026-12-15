# A uniform inverse-Ackermann band for two moving Darboux forms

On the unit S³ use the [two-equation model](README.md): N labels,
affine scores of linear norm ≤1 and absolute margin ≥γ at all labels,
0<γ≤1, threshold N/R with R≥2, and maximum absolute residual δ in
two orthonormal quadratic restrictions, for a fixed Euclidean
coefficient convention. The pair may depend arbitrarily on the data.

**Theorem.** For any fixed K,

    δ ≤ K γ^(5/2)   ⇒   τ ≤ C_K min(N, R [1+α(R)]),

where τ is the strong-net cost and α is as in [the ruled-surface
theorem](ruled-surfaces.md). There is no bit restriction or prescribed
relation between R and γ.

Consequently for **any** nonnegative budget b(γ) the following orders
are sharp in the worst case over all margins, pairs and finite lists:

| Condition at zero | Worst minimum cost |
|---|---|
| b=O(γ³) | Θ(R) |
| b=O(γ^(5/2)) but b is not O(γ³) | Θ(R α(R)) |
| b is not O(γ²) | Θ(R ln R) |

The middle upper bound is new here. For the first row use
[the uniform cubic theorem](uniform-three.md); its elementary circle
lower bound and the middle lower bound follow from [the fixed
scroll](guarded-scroll.md). The last row follows by the VC bound
and [rank-one normal §1](rank-one-normal.md), e.g. H+B(1−C), H².
A fixed change to an orthonormal basis only costs constants. These
lower bounds also use bounded open balls with a common pole within
each example. The table **does not settle** the remaining budgets
O(γ²) but not O(γ^(5/2)), or general short-coordinate C2.
The endpoint 5/2 is a sufficient exponent, not claimed optimal.

## 1. Geometry to be proved

Use [uniform-seven-halves](uniform-seven-halves.md), hereafter A,
and [uniform-three](uniform-three.md), hereafter B. To their payment
methods add O(γ) neighborhoods of bounded-format semialgebraic ruled
surfaces in ℝ⁴. These cost O(R [1+α(R)]) by
[the ruled-surface theorem](ruled-surfaces.md): group the bounded
displacement vectors in units of γ into a bounded number of cells
of diameter <1/2, translate the approximants by representatives and
apply affine halfspace nets there. The strict signs agree and we take
original labels. Divide the absolute threshold by the bounded number
of groups, ignoring groups too small to contribute. The same rule
works for flats and graphs as before.

We prove a bounded cover of the entire residual set by the above
neighborhoods, the old flat and curve neighborhoods, and B §1
variable-slab pieces. In the latter allow λ to be a fixed positive
constant times the λ in B, still sufficiently small; this only changes
the final slab widths by a constant, already allowed in that proof.
The new pieces are first-order definable for fixed formats and bounds.
A ruled surface uses two single-valued vector graphs on a subset of
the real line, with an unrestricted extra real scalar multiplying
the second vector. All such pieces need only be defined on intervals
or points of bounded total complexity.

If this assertion fails take the same Hahn fields k⊂l and escaping
point as in A §2, including the new pieces in the omitted family.
We use ≫ for infinite ratio, O for bounded ratio. With chart
p=(t,y,z), L=|p|², H=(1,t,L,y,z), the normalized coordinates are

    X=(1,t/s,L/s²,Y/u,Z/v),     s²,u,v,m≫γ,    v≤u=o(s),   s=o(1),
    m=min(u/‖Y‖, v/‖Z‖),        M=min(s²,m).

Y,Z are k-linear rows in H. Here m=O(u), M≫γ, and the inverse
normal substitution has the form

    (y,z) = a+b t+c L + T(Y,Z),    ‖T‖=O(1),   |c|=o(1/s).          (1)

Use A §§2–4's conjugates (1,b,b²,b^P,b^Q) in residue, with the
five distinct character exponents. Each bounded normalized quadric
has residual O(δ/M²)=o(1), sufficient for A's sum table and ranked
alternatives. In this proof δ denotes the allowed Kγ^(5/2), K>0.

In the rank-three and D cases set E=1. In the cone C and scroll S
cases take E as in A §4. We need the following results there,
**before** any conclusion that h is small:

    c₀ (u/s)² ≤ E = O(1),
    A₀ = δ [ 1/s⁴ + 1/(s²m) + √E/m² ] = o(1),    h²=A₀/E.          (2)

The actual normalized equations have residual O(A₀). In C,S, the
quadratic coefficients involving two of the last variables are
O(√E) in every equation. These estimates use inertia and inverse
substitution, not smallness of h. If h=o(1), A §5 then provides
at a generic escaping conjugate a k-semialgebraic center graph at
fixed actual t, solving the chart equation and another equation,
with error O(h) in all X coordinates. For rank three the graph
solves all three. The argument in A §5 only needs h=o(1) to invoke
the limiting simple or double zero after the first solve.

## 2. When the larger normal scale is large

If E=1 then h=O(√δ/M)=o(γ/M). For arbitrary E, the choice
M=min(s²,m), **including the L row**, gives

    M² h² ≤ C δ [ M²/(s²u²) + M²/(m u²) + s M²/(u m²) ]
            ≤ C' δ/u.                                                  (3)

Indeed M²/s²≤M, M²/m≤M, M=O(u), M≤m and s≤1. Thus if u≥√γ
we have h=O(γ/M)=o(1) as well. In both cases invoke the graph
of §1. Its error is O(γ/M) **relative** to each nonzero normalized
coordinate. Use B §1 with the unscaled rows 1,t,L,Y,Z and j
attaining M among the last three. The graph entries for these
rows have the unchanged five leading classes; B §3 gives the
Wronskian and osculating normal requirements word for word, also
when j is the L row. A sufficiently large standard multiplier of
λ gives B's variable-slab piece, contradicting escape.

## 3. Small normal scale: control curvature, not graph distance

We are left with C or S and u≤√γ. The key estimate is

    u A₀/√E ≤ C δ [ 1/s³ + 1/(s m) + u/m² ] = O(γ).                  (4)

Indeed u/√E=O(s), s≫√γ, m≫γ, u≤√γ. In particular u A₀=O(γ).
Unlike in §2, h need not be infinitesimal. It is possible that
the last equation gives **no** small neighborhood of a curve.

Use the first two normalized equations of A §5 at fixed X₁, the
first being the chart relation

    X₂ = X₁² + |(y,z)/s|².                                             (5)

Write w for the free one of the final two X coordinates and d for
the dependent one. Up to exchanging those coordinates, in C the
limiting second equation is X₀ d−X₁ X₂=0 and in S it is
X₀ d−X₁ w=0; X₀ and X₂ may be interchanged in either equation.
With X₀=1 and X₁ of positive standard part, this solves for d
with a unit coefficient once (5) has solved for X₂. The limiting
solution in (X₂,d) is affine in w. On a fixed compact w interval
containing 0 and the actual w in its interior, the implicit functions

    X₂=L₀(w),    d=d₀(w)

exist near this limiting branch with bounded first and second
derivatives. This follows uniformly by the ordinary implicit function
theorem with coefficient parameters on that compact limiting graph,
then transfer; equivalently cover by finitely many implicit boxes
and use local uniqueness on overlaps. The actual point, whose
residue lies on the model, moves O(A₀) in normalized coordinates
onto this branch at unchanged w. Since both positions satisfy (5),
the change of X₂ is O((u/s) A₀) by subtracting (5): the coefficient
of X₂ in (y,z)/s is o(1) by (1), its final columns are O(u/s), and
(y,z)/s is bounded. Absorb the o(1) term. Hence the physical change
in p is O(u A₀) by (1).

Here are the **second derivative** bounds on the branch. In (5),
(y,z)/s has first derivative O(u/s) after solving once:
L₀'=O(u/s) by absorbing its own o(1) coefficient and using bounded
d₀'. Differentiate twice to obtain

    |L₀''| ≤ C [(u/s)² + (u/s)|d₀''|].

For the other implicit equation the Hessian evaluated twice on
the tangent is O(√E): terms using X₂' are O(u/s), and terms using
only the last two columns have coefficients O(√E) by (2). The
chart equation's corresponding Hessian term is O((u/s)²). The
two-by-two Jacobian in (X₂,d) has bounded inverse. Solving the
twice differentiated equations gives

    d₀''=O(√E),        L₀''=O((u/s)√E).

By (1) this means p'=O(u), p''=O(u√E) on the branch. For the
actual spherical vector x=(2p,1−|p|²)/(1+|p|²) it implies

    x''=O(u√E + u²)=O(u√E),                                          (6)

since √E is at least a fixed multiple of u/s. The estimate retains
the deformation factor even though we have not parameterized by
the rulings of a fitted minor matrix.

If h=o(1), use A §5 at its generic conjugate, and take the free
coordinate w₀ of its center graph. The center solves these two
equations, hence lies on the local branch and |w−w₀|=O(h). If
h is not infinitesimal, take w₀=0: still |w−w₀|=O(h), now with
no appeal to A's third-equation extraction. Taylor's theorem, (6)
and (4) give

    |x(w) − x(w₀) − (w−w₀)x'(w₀)| ≤ C u√E h² = O(γ).

Together with the first move, this puts the escaping site O(γ)
from one tangent line.

## 4. Why these lines form one k-defined family

A line chosen arbitrarily over l would not contradict escape.
Here the free variable before scaling is W=Y or Z. The two equations
before their individual normalizations are over k by the pivot
selection in A §3. If h=o(1), use the k-graph choice proved in
A §5, with parameter the **actual t**. Otherwise set W=0 and
choose the relevant isolated solution of the two remaining equations
at t by lexicographic order among isolated regular solutions. Their
number is uniformly bounded by fixed-format semialgebraic finiteness.
This gives a k-semialgebraic center in both cases, after restricting
its domain to regular points of the two-by-two implicit system.

The derivative with respect to W holding t fixed is given by the
invertible implicit Jacobian and the rational sphere map. Thus it
also gives a k-semialgebraic vector depending on t. Rescaling W
to w changes only the scalar multiplying that vector on the line.
No Hahn monomial from l outside k, fitted matrix, or actual value
of h enters the formulas. The center plus arbitrary multiples of
this derivative therefore constitute one of the forbidden ruled
surfaces. This finishes the contradiction and the uniform theorem.

Run `python3 -B uniform_middle.py | diff -u MIDDLE-CHECK.txt -`
here, as well as the tests of A, B and the ruled-surface note.
These finite checks exercise the two scale inequalities, the
implicit branch orientations and tangent remainder; the proof
of the asymptotic assertion is analytic.
