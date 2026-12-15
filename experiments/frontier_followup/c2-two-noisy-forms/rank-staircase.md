# A sharp staircase for the number of inaccurate Darboux equations

Use the [spherical model](README.md): N labelled sites on the unit S³,
strict affine signs with spatial coefficient norm ≤1 and absolute
margin ≥γ everywhere on the sites, 0<γ≤1. Write τ for the minimum
number of original labels hitting each trace of size ≥N/R, R≥2.
Take **m orthonormal quadratic restrictions** on S³ for a fixed
coefficient inner product on the 14-dimensional space. The restrictions
may vary arbitrarily with the input. Write δ for the largest absolute
evaluation of any of the m equations at any site.

**Theorem.** For 3≤m≤13, a nonnegative budget δ≤b(γ) guarantees
τ=O(R) uniformly if and only if b(γ)=O(γ^p) at zero, with

| m | approximate rank 14−m | p |
|---|---|---|
| 3–7 | 11–7 | 2 |
| 8–9 | 6–5 | 3/2 |
| 10–12 | 4–2 | 1 |
| 13 | 1 | 1/2 |

The previous [two-equation result](quadratic-endpoint.md) has p=3.
The rank here is a shorthand for a **uniform residual** hypothesis,
not an exact rank bound or a hypothesis on unscaled Cartesian columns.
A singular-value consequence is below.

More precisely, let C,L,A,H denote worst orders Θ(1), Θ(R),
Θ(R[1+α(R)]) and Θ(R ln R) respectively, with α as in the
[ruled-surface theorem](ruled-surfaces.md). Take the supremum over
all margins, nonempty lists, tests and systems under the budget,
as a function of R. In each row use the **first** applicable column;
all O conditions are at zero. A dash means skip the column.

| m | C if b is | L if b is | A if b is | otherwise |
|---|---|---|---|---|
| 3–6 | — | O(γ²) | — | H |
| 7 | — | O(γ²) | O(γ^(7/4)) | see below |
| 8–9 | — | O(γ^(3/2)) | — | H |
| 10–11 | O(γ²) | O(γ) | — | H |
| 12 | O(γ) | — | — | H |
| 13 | O(γ) | O(√γ) | — | H |

For **m=7** the otherwise entry is H if b is not O(γ^(3/2)).
If b is O(γ^(3/2)) but not O(γ^(7/4)), we prove only the
A lower bound and H upper bound. This gap concerns **which**
superlinear order occurs, not the linear threshold. No monotonicity
of b is needed. All lower bounds use bounded open balls, with one
common pole within a table. For m=14 even the constant function
is in the span, so δ is bounded below by a positive constant on
every nonempty input. As usual the upper bounds can be capped by N.

The public [Cao–Xiao–Zhao v2](https://arxiv.org/abs/2612.15139v2)
supplies the unrestricted ellipse tables for H; it does not give
this staircase. The proof uses previous branch results, notably
the osculating-slab payment and the strict cubic tables. There is
no bit-length restriction and no resolution of logarithmic-bit C2.

## 1. What survives a diagonal change of scale

Write A₀ for [the five-scale argument](uniform-seven-halves.md)
and B for [the osculating-slab improvement](uniform-three.md).
We recall the precise reductions needed. A bounded number of O(γ)
neighborhoods of affine 3-flats costs O(R), by grouping common
displacements in cells of diameter <γ/2 and using
[3D halfspace nets](https://arxiv.org/abs/1410.3154). Neighborhoods
of affine **lines** cost O(1) by the same grouping, using two
extreme labels per class. For the A upper bound we can also use
O(γ) neighborhoods of bounded-format semialgebraic one-parameter
families of lines by [the ruled-surface argument](ruled-surfaces.md).
Grouping adds a fixed translation for each class, preserving signs
and leaving the same types of approximant. Divide the absolute
threshold by the number of pieces, omitting pieces too small to
matter. A fixed mesh handles γ bounded away from zero.

As in A₀ §2 and [the embedding argument](uniform-four.md#1-the-generic-escaping-point),
if the asserted bounded covers fail, work in real closed Hahn
fields k⊂l with infinitesimal γ, the equations and γ over k,
and a point in the residual set escaping every permitted k-piece
at every standard bound. The covering predicates have fixed
ordered-field formulas once formats and bounds are fixed; no
finite net, tiling or selection is used in these predicates.
Write ≫ for an infinite ratio, ≪ for an infinitesimal ratio and
O for a ratio bounded by some real constant.

First allow flat neighborhoods and B §1's variable slabs (with an
arbitrary fixed factor in its λ tolerance as in
[uniform-middle §1](uniform-middle.md)). For the A result allow
also the ruled pieces. In a rotated stereographic chart write

    H=(1,t,L,y,z),   L=t²+y²+z²,   t>0,   t ≍ s,   y,z=o(s).

Here s is the leading monomial of t including its positive real
coefficient. The leading exponent d of t is outside the base
group Γ, as in A₀ §2. Since we escape all flat slabs,

    |J(H)| ≫ γ ‖J‖     for every nonzero linear row J over k.

In particular s²≫γ. We use a k-basis of rows Z_i on H starting
with 1,t and having distinct leading exponent classes modulo Γ.
Denote their positive leading magnitudes by r_i, reversing signs
as needed, so r₀=1,r₁=s. Set

    X_i=Z_i/r_i,    J*=max_i ‖Z_i‖/r_i,    λ=γ J* ≪ 1.

We use two versions:

* For m=3 keep A₀ §2's basis, in particular Z₂=L, r₂=s².
* For m=7,8 use a **bounded** basis with bounded inverse. Starting
  with 1,t, eliminate these classes and then take the largest
  remaining row in magnitude, eliminate its entire leading class
  from subsequent rows, and repeat. Namely to eliminate a class,
  divide the projection of the current row on that coset by the
  pivot's projection there (a quotient in k), and subtract that
  multiple of the pivot. The multiple is bounded by the pivot
  choice; earlier eliminated classes stay absent. The residual
  magnitudes cannot increase by more than a bounded factor.
  The leading classes of 1,t already differ, and t initially has
  larger magnitude than the remaining rows. Thus, after ordering,

      s ≫ u=r₂ ≥ v=r₃ ≥ w=r₄ ≫ γ,       J* ≍ 1/w.

  Here Z₂ need **not** be L. The names of the last three variables
  refer to these ordered rows, not the original chart.

In both cases the character conjugates fixing k of A₀ §2 give,
in the same normalization, the residue orbit

    (1,b,b^a,b^c,b^e),     b>0,

with five distinct real exponents, separating also distinct pair-sum
classes. These conjugates still escape. Each equation becomes a
homogeneous quadric on H after multiplication by (1+L)². Include
the exact chart quadric as an additional equation. This gives an
(m+1)-space E in 15 monomials. Every element of E of original
chart coefficient norm M has residual O(δ M) at each conjugate,
by the fixed coefficient convention and orthonormality modulo
the chart relation. Rotation does not affect uniformity.

For a chosen list of q monomials in X, intersect E with their
span. Its dimension is at least q−(14−m). Use a bounded basis
with independent residues, each row coming from k before diagonal
scaling, up to a scalar. Exactly as in A₀ §3, pivot on a maximal
minor after scaling; the same pivot reduction before scaling
has these properties. Restriction to a monomial list itself is
over k before scaling. If the normalized residual bound is o(1),
each residue equation vanishes on the orbit. Each reduced row
has a single weight (sum of the two exponents): its surviving
terms have the same leading class before applying the character.

**Graph rule.** If three such equations have independent gradients
on the orbit and residual O(λ), we are done with linear cost.
Indeed in the affine chart X₀=1 keeping X₁ fixed, the last three
partials are invertible: the homogeneous radial direction and the
orbit tangent span the kernel. Move to a regular solution within
O(λ) in X by the local inverse estimate. As in A₀ §5, sorting
isolated solutions of the **unscaled** equations lexicographically
selects a k-semialgebraic graph over t. All five graph rows have
their original leading terms, hence the relative O(λ) accuracy
required by B. Its logarithmic derivative frame reduces to the
Vandermonde matrix on the five exponents, by A₀ §6. Choose j
attaining J* (necessarily j≥2 here). The normal in B §3 is
noncollapsing because all five interpolation cofactors are nonzero
in residue and the row norm ratios have distinct exponent classes.
Even if the three solved equations omit the chart equation the
proof still works: the osculating row vanishes on the graph, so
at the **actual** site its evaluation is O(λ), while its chart
norm is ≍J*. Thus its spatial normal is still ≳J* by the same
chart isomorphism. Restricting by B's bounds gives a k-piece
containing our conjugate, a contradiction. This rule only needs
one conjugate with a regular Jacobian.

## 2. Three equations at power two

Take all 15 monomials. Normalized residuals are O(δ J*²)=O(λ²).
There are at least four independent residue equations, including
the chart limit 02−11 (ij denotes X_i X_j), and a weight-adapted
basis containing it since it too has one weight. Their gradients
have rank three.

Here are details of the last step using the sum table of A₀ §3.
If the rank were ≤2, two independent binomials including 02−11
already have gradient rank two. Three independent binomials with
that base and rank two force one of the cone or scroll lines there;
the full set of binomial identities holding on such a line has
dimension exactly three. A fourth binomial cannot stay in the same
gradient span, because the gradients at all ones encode the
homogeneous linear identities on the exponents. If a genuine
trinomial is necessary, it uses the unique possible three-pair
weight and spans only one chosen dimension at that weight;
otherwise take a binomial basis for the full weight. The base
weight cannot require a trinomial. There are at least two other
binomials besides the base. With the base and one of them the
trinomial forces D in A₀ (5), up to its permutations. In D the
gradient span is generated by 02−11 and 24−33. No further
independent binomial gradient belongs to that span: combining
both with nonzero coefficients leaves both doubled square indices
1 and 3 and both single indices 0 and 4, incompatible with the
two pairs of a binomial. This contradiction proves the claim;
the graph rule applies.

## 3. Eight equations at power 3/2

Use the bounded basis. Keep the nine monomials containing at least
one of X₀,X₁, discarding the six quadratics in the last three
variables. There are at least three independent equations, and
their normalized residuals are

    O(δ/(s w)) = o(γ/w) = o(λ).

Indeed s≫√γ. The weight table consists of the five exponents D
and 1+D with the duplicate **monomial** 01 counted only once.
Each collision gives just one binomial, joining consecutive
exponents x,x+1 in D by the relation 1·i = 0·j in index notation.
These edges form a disjoint union of paths. The step 0→1 is
automatic and gives no equation. All remaining collision gradients
are independent even at fixed X₀,X₁: in logarithmic differentials
they are differences along the paths, with the two fixed vertices
adjacent across the deleted step. Thus the graph rule applies.

## 4. Seven equations: a nonempty intermediate band

Assume δ≤K γ^(7/4), and put η=γ^(3/4).

If u≥η, retain all 12 monomials involving X₀,X₁ or X₂. There
are at least five independent equations of normalized residual
O(δ/(u w))=O(λ). Thus the sum of the five exponents D with the
three exponents B' of these rows has size at most seven: evaluations
of monomials of distinct weights are independent functions on
the orbit. Equality is necessary, and D,B' must be arithmetic
progressions of the same step. Indeed a monotone path across
the sorted 5-by-3 sum matrix gives seven strictly increasing
values. Switching the two steps across any elementary square
must give exactly the same list, so each successive gap of D
equals each successive gap of B'. The five equations span the
whole kernel. In logarithmic differentials every consecutive
difference on D must equal the common difference along B', by
the equal sums across those squares. This leaves just an affine
function of the exponent, zero when X₀,X₁ are fixed. Apply the
graph rule.

If u<η use the nine monomials of §3. There are at least two
independent equations with independent last-variable gradients
by the path argument. At fixed t they are **exactly linear** in
the three remaining variables before taking residues. Move onto
the common line at cost O(δ/(s w)) in normalized coordinates,
using any regular two-column block at the conjugate. In the
original H coordinates this costs at most

    O(u δ/(s w)) = o(γ),

since u≤γ^(3/4), s≫√γ and w≫γ. The bounded inverse matters
here. The common line at each parameter is given over k by the
two original equations; parameterize by the unused coordinate
where the chosen determinant is nonzero. In the chart return
to spatial coordinates by the fixed linear transform followed
by division by 1+L, still bounded away from zero near the site.
A projective image of this line in the physical chart lies on
an affine line. Equivalently use directly the homogeneous
formulation of [the ruled-surface theorem](ruled-surfaces.md)
on the positive-denominator portion. These rational line families
have bounded format over k. This contradicts escape from the
ruled neighborhoods.

## 5. The small ranks

At δ=O(γ), intersect the m-space of restrictions with the
five-dimensional affine restrictions on the sphere. We get at
least m−9 independent rows with an orthonormal coefficient basis
of residual O(γ). For m≥10 this gives a 3-flat slab, for m≥12
a line neighborhood (or smaller). Indeed in an orthonormal
basis of affine coefficients the spatial parts have smallest
row singular value bounded below: each unit combination has
small evaluation at one common site, so its constant is bounded
by the spatial norm plus O(γ). Orthogonal projection costs O(γ).
For m=13 this even gives diameter O(δ) at small δ by using
the actual residual scale. Consequently δ=O(√γ) puts everything
within O(γ) of the sphere tangent 3-flat at any one site.

For m≥10 and δ=O(γ²) the cost is **constant**. We prove a
bounded cover by O(γ) neighborhoods of lines. If not, take
an escaping point as in §1, allowing only these neighborhoods.
Use the same chart, now with s≫γ by escape from point
neighborhoods; we do not need s²≫γ. Eliminate classes of 1,t
as in the bounded basis. Some residual row U must have magnitude
u≫γ: otherwise all three inverse substitutions express L,y,z
as affine functions of t up to O(γ), placing the point in a
k-line neighborhood after the projective chart map. Use the
six products of 1,t,U, normalized by 1,s,u. Their residuals
are O(γ²/u²)=o(1), and at least two independent equations remain.
But three distinct exponents have at least five distinct pair
sums, leaving room for at most one equation. The contradiction
proves the constant bound. This argument needs no independence
of unused coordinates.

## 6. Lower bounds with the required number of equations

In physical stereographic coordinates write the five chart rows
as (1,t,L,y,z) and W=(L,y,z). A homogeneous quadric in these
rows is evaluated after division by (1+L)², up to a fixed
coefficient convention. A basis modulo the chart relation is

    1, t;    W;    t W;    Sym²(W).

Here the first five entries mean products with the homogenizing
coordinate and the last block has six entries. All fixed independent
subsets can be orthonormalized at bounded cost. Below all implicit
constants may depend on a fixed finite strict table, never on its
subsequent shrinking parameter σ.

**Full logarithm.** Take a strict hard table of axis-parallel
ellipses from [Cao–Xiao–Zhao v2](https://arxiv.org/abs/2612.15139v2)
at the desired R. Write its sites as (x,h) and negative scores as

    a + b x + c x² + d h + f h²,      c>0.

Use t=σx, y=σ² h, z=σ² h². The affine spherical score

    (σ² a + σ b t + c L + d y + f z)/(1+L)

divided by σ² converges to the given score. Its norm is bounded,
its sign at the omitted pole is positive, and after constant
normalization the common margin is ≥c_table σ². Thus the negative
traces use bounded open balls. The four blocks t, W, t W, Sym²(W)
are O(σ), O(σ²), O(σ³), O(σ⁴), respectively. Taking the last
6,9,12,13 entries gives precisely the H obstructions at the
powers 2,3/2,1,1/2, also for any smaller m in the corresponding
group. For a failed big-O condition choose γ arbitrarily small
with b(γ)/γ^p sufficiently large for this table and set
σ=√(γ/c_table). This step imposes no relation between γ and R.
The matching unrestricted upper is the ordinary VC net bound.

**An extra equation without losing the cubic lower bound.**
For m=7 use the strict cubic-scroll tables

    a + b x + c x² + d h + f x h < 0

of [guarded-scroll §2](guarded-scroll.md). We can ensure c>0:
start with strict cubic subgraphs in the **opposite** orientation
by negating heights and polynomials, and negate the resulting
scroll scores (the substitution h=x²+εZ with ε sufficiently
small gives the desired positive quadratic coefficient).
More explicitly a desired score p₂(x)+a₃x³−Z uses

    x²+εp₂(x) + (−1+εa₃ x) h
      = ε[p₂(x)+a₃x³−Z] + ε²a₃ x Z.

Lift by t=σx, y=σ² h, z=σ² xh and use the same formula for the
spherical score as above. Again the margin is ≥c_table σ² and
the omitted pole has positive score. All six Sym²(W) entries
are O(σ⁴), and **t y−σ z=0** exactly. These seven restrictions
remain uniformly independent as σ→0 because the last one limits
to t y. This proves the A lower bound whenever b is not O(γ²).
Unlike the full-log examples the seventh equation may move.

**Linear and constant.** A great circle has evaluation rank at
most five (trigonometric modes 0,1,2). Thus m≤9 permits ⌊R⌋
distinct individually isolatable labels at zero residual. For
m=10,11 take ⌊R⌋ planar unit-circle points (x,h) and use
(t,y,z)=(σx,σh,0). Their tangent-direction projections isolate
the sites with margin ≥c_table σ using affine tests: for each
label choose a positive threshold strictly between its normalized
directional projection and all others. The omitted pole misses.
All basis entries except 1,t,y are O(σ²), giving 11 restrictions.
For m=13 the same sites have the last 13 entries O(σ). These
prove the L lower bounds by choosing σ=γ/c_table. One label
with a nonempty trace at zero residual gives the C lower bound
for all m≤13.

## 7. Singular values and reproduction

Let s₁≥⋯≥s₁₄ be the singular values of the evaluation matrix
in an orthonormal basis, divided by √N and padded with zeros.
For each m in the first table the last m right singular vectors
have mean squared joint residual at most m s_(15−m)². Splitting
at γ^p and paying ordinary VC cost on the outliers gives

    τ = O(min{N, R [1 + min(1, s_(15−m)²/γ^(2p)) ln R]}).

Use absolute threshold N/(2R) on each side and omit sides too
small to contribute. In particular s_(15−m)=O(γ^p/√ln R)
suffices for linear cost. These are sufficient singular-value
tests, not sharp thresholds for the average-error problem.

Run `python3 -B rank_staircase.py | diff -u STAIRCASE-CHECK.txt -`
here. The exact tests cover the sum tables, the D exception,
the path and progression ranks, the endpoint scale balance,
and both lower lifts. They do not formally verify the covering
or asymptotic arguments.
