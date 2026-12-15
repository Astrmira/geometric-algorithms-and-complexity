# Moving Darboux pairs: uniform linear nets at power 7/2

Let F,G be **arbitrary orthonormal** quadratic restrictions on the
unit S³ (any fixed Euclidean coefficient convention). Use N labels,
affine tests with linear norm ≤1 and absolute margin ≥γ on every
label, 0<γ≤1. At threshold N/R, R≥2, let τ be the minimum size of a
strong net. Write δ for the largest absolute residual in F,G over
the labels.

**Theorem.** For each fixed K,

    δ ≤ K γ^(7/2)   ⇒   τ ≤ C_K min(N,R),

uniformly even for pairs depending on the data. This improves
[power four](uniform-four.md). The lower obstruction is still
[three](guarded-scroll.md), the [sharp fixed-pair power](fixed-power-three.md).
Neither the optimal uniform exponent nor logarithmic-bit C2 is
settled. The [singular-value split](README.md) now gives linear
cost for s₁₃=O(γ^(7/2)/√ln R).

We change both halves of the earlier strategy. In geometry we
normalize **all five** coordinates, retaining their relative orders
in the residual estimate. At a generic escaping point the limiting
equations are driven by a five-element sum table. In the dangerous
cases they are the three minors of a two-row matrix. We control
the first deformation away from these minors, including the
coefficient gain on the two small coordinates forced by the
signature of the sphere. In combinatorics we allow the paying flat
to **change along a curve**. There can be arbitrarily many local
flats; a sign that needs local treatment visits only boundedly many
of them. This last step is important for the exponent.

## 1. Payment on variable slabs

Use any rotated stereographic chart

    p=(t,y,z),      L=t²+y²+z²,
    x=(2p,1−L)/(1+L),       H=(1,t,L,y,z),

restricted to |p|≤1 and t>0. Linear rows on H, divided by 1+L,
are affine functions of x, by a fixed well-conditioned isomorphism.
Take an invertible basis of rows Z_i on H with Z₀=1, Z₁=t, and
choose one index j≥2. Write M for the coefficient norm of Z_j.
Let h_i(t) be semialgebraic functions of bounded format on an
interval, with h₀=1, h₁=t, all nonzero and C⁴. Write D=t d/dt.
Suppose the following bounds hold throughout, with a fixed B≥1:

* The five by five matrix with entries (D^a h_i)/h_i, a=0,…,4,
  and its inverse have norms ≤B.
* Put λ(t)=γ M/|h_j(t)|. Require 0<λ≤λ₀(B), where λ₀ is
  sufficiently small. The linear part on x of
  (Z_j−h_j(t))/(1+L) has norm ≥M/10 (t in h_j is a **fixed**
  parameter in this assertion).

Consider all labels admitting these parameters with

    |Z_i(H)−h_i(t)| ≤ λ(t)^4 |h_i(t)|,       i=0,…,4.                 (1)

They cost O_B(R) at threshold N/R, with constants also depending
on format. In particular λ and the number of slabs need not be
bounded away from zero and infinity, respectively.

To prove this, use r=log t for interval lengths only, not for
definability. For a sign with score proportional by a positive
factor to a·Z define its uncertain set by

    |a·h| ≤ λ⁴ Σ |a_i h_i|.

This set and the definite positive set are unions of boundedly many
intervals and points by real quantifier elimination, uniformly in
a. In r, the logarithmic derivatives of |h_i| and λ have magnitude
≤B. An uncertain interval through r₀ has length O_B(λ(r₀)).
Indeed on a small fixed neighborhood, divide a·h by the constant
Σ |a_i h_i(r₀)| (discard the zero test). At r₀ some derivative of
order d≤4 has magnitude ≥c_B. For uniformity when d=4 one may
use a finite partition: on any segment of fixed small length around
r₀, some derivative has magnitude ≥c'_B **at each point**, by
the inverse bound and comparability of |h_i|. The sets where a given
signed derivative exceeds c'_B/2 have bounded format in t. Thus
on a fixed fraction of any uncertain subsegment in this neighborhood
one fixed derivative has constant sign and this lower bound.
Order zero is impossible for small λ₀. For order d≥1, taking d+1
equally spaced nodes there and a divided difference gives length
O_B(λ(r₀)^(4/d)) since all values are O_B(λ(r₀)^4).
Constants here may depend on format, including the small choice of
λ₀. This proves the length assertion by truncation to the small
neighborhood first.

Tile the r interval in the coordinate with differential dr/λ.
Use unit intervals, allowing partial end intervals. The preceding
bound and logarithmic derivative control imply that each uncertain
component visits boundedly many tiles. On a tile h_j varies by
O_B(γ M), since |d h_j/dr| λ≤Bγ M. Thus by (1) the entire tile
lies within O_B(γ) of the single affine 3-flat obtained by freezing
h_j at one parameter in the tile. Use the common-error rule:
group displacement vectors into boundedly many classes of diameter
<γ/2, translate the flat by representative displacements and project
within each class. All signs are preserved; take original labels
from [linear nets for 3D halfspaces](https://arxiv.org/abs/1410.3154).

More precisely, with absolute threshold k, a heavy trace either
contains Ω(k) consecutive labels in t order from a definite interval,
or contains Ω(k) labels in one tile. Use strides globally and
3D nets at that reduced absolute threshold on each tile large
enough. Their costs sum to O(N/k); ties at a parameter stay in
one tile. This proves the claim. Intervals may be open, with
one-sided limits at included endpoints. Singleton parameter pieces
can just use one slab.

## 2. An escaping point and five scales

We prove the entire residual set admits a bounded cover by:

1. O(γ) neighborhoods of affine 3-flats;
2. O(γ) neighborhoods of one-parameter semialgebraic graphs of
   bounded format;
3. pieces of §1 with bounded format and constants.

For the first two, the same common-error rule, using strides on
graphs, gives linear nets as in [the previous note](uniform-four.md).
Assign overlaps arbitrarily and divide the absolute threshold by
the number of pieces. This suffices for the theorem.

Suppose the covering assertion is false. Use exactly the compactness
and relative Hahn embedding in [§1 there](uniform-four.md), now
also allowing the pieces (1). For fixed formats, bounds and a
sufficiently small fixed λ₀ these are ordered-field formulas:
derivatives up to order four are definable; the real tiling is not
part of the predicate. We obtain a base real closed Hahn field
k=ℝ((T^Γ)) containing the equations and infinitesimal γ, and a larger
one l=ℝ((T^Λ)) with a point escaping **every** such k-defined
piece, including every standard multiple of γ about a k-defined
flat or graph. Indeed take a model failing each finite menu, then
realize the escaping type over its Hahn enlargement. A fixed sphere
mesh handles margins bounded below. As there, O means bounded
ratio, ≪ means infinitesimal ratio, ≍ means comparable positive
magnitudes, and limits or residues of bounded elements are real.
The groups are divisible and the exponents modulo Γ form a rational
vector space.

Rotate over k to the north pole at the normalized projection of x
onto the terms with exponents in Γ. As in [§2 there](uniform-four.md),
the first term of x outside that projection is tangent and its
exponent d>0 is not in Γ. Use §1's chart with real tangent axes
aligned to that term. Thus t has positive leading term of size
s=T^d, y,z=o(s), L has leading exponent 2d. The tangent slab
gives s²≫γ. The five entries of H are independent over k. More
generally at our point every nonzero row J over k satisfies

    |J(H)| ≫ γ ‖J‖.                                                  (2)

Indeed divide by 1+L: a small normalized affine evaluation has
spatial normal bounded below, since the constant alone cannot
nearly vanish on the sphere.

Keep the first three coordinates 1,t,L and eliminate their three
whole exponent classes 0,d,2d modulo Γ from y,z by k-row
operations. To see this, projection onto any coset e+Γ takes
values in T^e k. Divide the three projected components by scales
1,s,s² respectively **by input column** (one column each for
1,t,L). The resulting matrix has nonsingular diagonal residue
and the off-diagonal entries tend to zero, since each leading term
belongs to its own class. Thus the subtractions a+b t+c L have

    a=o(s),       b=o(1),      c=o(1/s).

If the two new leading classes agree, pivot on the larger absolute
coordinate and eliminate its whole class from the other by a
bounded multiple. Independence prevents vanishing. Denote the
resulting k-rows by Y,Z, with leading magnitudes u,v=o(s), ordered
u≥v after interchanging if needed (allow bounded factors throughout).
Use positive leading magnitudes, changing signs of rows if needed.
The normal two by two change and its inverse are bounded. Set

    m=min(u/‖Y‖, v/‖Z‖).

By (2), u,v,m≫γ. For normalization put

    X=(1, t/s, L/s², Y/u, Z/v),

absorbing fixed real factors in s,u,v so all five leading
coefficients are one. These scales are only used in l. The actual
graph and variable-slab formulas will be over k.

Choose a rational-linear f:Λ/Γ→ℝ taking d to 1 and separating
the finitely many distinct classes of coordinates and their pair
sums. For real b>0 multiply each coefficient of exponent e by
b^f(e); this is a k-automorphism as in [§2 there](uniform-four.md).
For these conjugates use the **same** normalizing scales, so in
residue X runs through

    (1,b,b²,b^P,b^Q),          0,1,2,P,Q distinct.                    (3)

Each conjugate is still escaping. Below we can use generic b in
an open interval around 1.

## 3. The residual net of quadrics

Use three homogeneous quadrics: the chart relation 1·L−t²−y²−z²
and the two given equations, multiplying their evaluations by
(1+L)². In the X coordinates the first one divided by s² is

    S=X₀ X₂−X₁²−l₃²−l₄²,                                           (4)

where (l₃,l₄)=(y,z)/s are linear rows of infinitesimal coefficients
and their final two columns are a well-conditioned matrix times
diag(u/s,v/s). All homogeneous equations here are in the ordinary
five variables, not the quotient.

Take a bounded basis of the three-space with independent residues,
keeping S. The other rows may each be taken over k before scaling,
up to an overall scalar. Indeed select three pivot columns with
maximal absolute minor in the scaled matrix. Row reduction gives
bounded coefficients. The same rows are obtained up to individual
scalars by reducing before the column scalings, which are monomials
in s,u,v. In each reduced row surviving monomials in residue
therefore have one common exponent class, since their coefficients
before scaling are over k. S itself has this property and can
replace a pivot. We may redo reduction with any columns giving
an invertible residue minor.

The norm of the inverse substitution into H is O(1/s²+1/m).
Thus each bounded quadric in the net has residual
O(δ(1/s⁴+1/m²))=o(1) at every conjugate (here use δ=Kγ^(7/2)
as the allowed bound). Indeed in original coefficients, the two
multipliers modulo the sphere relation are bounded by a constant
times the norm by orthonormality and the fixed chart isomorphism.
Consequently all residue equations vanish on (3).

### A small sum-table lemma

At any point (3) the three gradients have rank ≥2. If rank two,
up to reversing coordinates 0,1,2 and exchanging 3,4, a basis of
the residue net is one of the following (write ij for X_i X_j):

    C   02−11,  03−12,  13−22;     cone
    S   02−11,  04−13,  14−23;     scroll
    D   02−11,  04−2·13+22,  24−33.                               (5)

Here and below a reversal may change the chart but not local
regularity at (3). For a proof, work at b=1; diagonal scaling
preserves rank along the orbit. At each weight the monomials are
disjoint pairs of indices, counting a square as a pair. A relation
has coefficient sum zero, and its gradient uses the same disjoint
indices with the coefficients doubled at squares. Thus the only
single-weight relation parallel in gradient to 02−11 is that
relation itself. At most one weight has three pairs: the sorted
five exponents would be symmetric about their median.

If a binomial basis exists, find a binomial independent of 02−11.
Substituting 0,1,2,P,Q, its equality gives a line in (P,Q);
rank two requires every chosen binomial equality to hold along
that same line (the gradient rows are differences of pair-count
vectors, and contain the base relation in their span).
Excluding lines forcing equal exponents, the only lines carrying
two further independent binomials are

    P=3 or −1,  Q=3 or −1,  Q=P±1.

This follows by pairing the fifteen entries i+j in the weight
table; a triple of equal entries counts for only two independent
relations. They give C or S. If a genuine trinomial is needed,
its weight has three pairs and supplies only one chosen dimension
(otherwise use two binomials). It is not the base weight. Symmetry
about the median gives, up to the stated permutations, only
(P,Q)=(3,3/2) or (3,4). In the former case the only other binomial
13−22 forces the coefficient of 44 to vanish by gradient rank.
In the latter, among 03−12, 14−23, 24−33 only the last allows
all three coefficients nonzero, in ratio 1:−2:1 on 04,13,22.
This gives D. The finite verification in the companion script
also checks the sum-table steps.

Use the actual basis S,F₁,F₂ giving the displayed residues
(up to signs), by choosing the pivot columns accordingly. Each
F_i still comes from a k-equation up to scalar: the listed rows
have disjoint monomial supports. In the rank-three case just keep
the earlier basis.

## 4. What is lost near the two surfaces

Write E=1 in the rank-three and D cases. In C and S the residue
net consists of successive minors 12,13,23 (column indices from 1)
of, respectively,

    [ X₀ X₁ X₂ ]       [ X₀ X₁ X₃ ]
    [ X₁ X₂ X₃ ]   or  [ X₁ X₂ X₄ ].

Keep any permutations in (5) understood, with first minor still
X₀X₂−X₁². Let Ψ send six linear rows to these three minors. Choose
a 27-dimensional linear slice of the matrix parameters, through
this model matrix, on which the derivative has rank 27 as proved
below. On a small fixed closed ball in that slice take a closest
image to the actual ordered triple (S,F₁,F₂). Denote the distance
by E. The closest parameters converge to the model by local
injectivity (choose 27 output coordinates giving an invertible
differential and a sufficiently small ball). They are interior,
so the error is perpendicular to the slice image differential.

We need three facts.

**(i) Size by inertia.** One has

    E ≥ c (u/s)².                                                    (6)

The first minor of any matrix has negative index at most two,
being a pullback of the split four-variable determinant. The
actual S is negative definite with gap ≥c(u/s)² on a 3-space:
use X₂=−X₀ and X₄=0 in the original ordering. Indeed its negative
there controls X₀²+X₁² and the squared norm of the last two rows
in (4), which together control (u/s)² X₃² by the column bound.
This proves (6), in particular E>0. For E=1 it is immediate.

**(ii) Small-coordinate gain.** The coefficients of X₃²,X₃X₄,X₄²
in all three forms are O(√E). For the nontrivial case let A map
the five variables to the four entries of the first two columns
of the fitted matrix, with split determinant form J. On the first
three variables this pullback is uniformly nondegenerate in the
limit. On any unit vector e in the last two, the fitted first
minor has value O(E) and differential O(√E), by (4),(6) and
coefficient proximity. In the J-orthogonal decomposition of Ae
along the image of the first three variables and its complementary
line, the first component is O(√E) by the differential bound.
The line is uniformly nondegenerate, so the value bound gives
O(√E) for the other component as well. Thus each remaining minor
evaluates to O(√E) on e. Transfer back to the actual forms and
polarize. Again E=1 requires no argument.

Consequently the improved residual bound, in normalized equations
at (3)'s lifts, is O(A₀) where

    A₀ = δ [ s^(−4) + 1/(s² m) + √E/m² ].
    h = √(A₀/E) = o(1).                                             (7)

The first line uses inverse substitution as in §3, grouping terms
by how many of the last two columns occur. For the second, (6)
bounds h² by a constant times

    δ [ 1/(s²u²) + 1/(m u²) + s/(u m²) ],                           (8)

which tends to zero since s²,u,m≫γ.

**(iii) A visible deformation on the surface.** Write the residue
of the error divided by E as (q₀,q₁,q₂). It has unit norm. On
the model surface in the chart X₀=1 the following polynomial is
**not identically zero**:

    C:  W(t,z)=t²q₀−t q₁+q₂     at (1,t,t²,t³,z);
    S:  W(t,z)=z q₀−t q₁+q₂     at (1,t,t²,z,tz).                    (9)

Here t,z are dummy normalized variables. To prove this, the
linear map in (9) on triples of quadrics has rank 18. Its image
consists of linear combinations of t^a z^b with

    C: b=0,1,2,   0≤a≤8−3b;    S: b=0,1,2,3,   0≤a≤5−b.

Indeed each monomial is attained from a single entry. The image
of the derivative of Ψ is in its kernel by differentiating the
first-row syzygy among the minors on the model. Its rank is
exactly 27: an infinitesimal variation with zero derivative makes
both varied rows linear syzygies of the three original minors,
by differentiating both syzygies as polynomial identities.
There are just two independent linear syzygies. For clarity,
multiplying the three minors by the five coordinates has rank
13: these are differences of degree-three monomials, and grouping
the 35 monomials by their restrictions to the parametrization in
(9) gives 22 classes, each connected by the minor moves.
For C one redistributes indices among 0,…,3 to balance them at
fixed sum and fixed count of X₄. For S, view indices as two
strings (0,1,2) and (3,4) of weights (0,1,2) and (0,1).
At fixed string counts and total weight one moves all possible
weight into the first string using the two mixed minors and
balances it by 02−11. The class counts are respectively
10+7+4+1 and 7+6+5+4. Hence both varied rows arise by a constant
two by two mix of the original rows, with trace zero for zero
variation of the minors. This leaves exactly three kernel
dimensions out of 30. Thus the rank-27 slice exists, and its
differential image is the entire kernel in (9), of dimension
45−18. Perpendicularity of the unit error proves (iii).

## 5. Extraction of a k-graph to error O(h) in normalized coordinates

We show that at some generic conjugate, fixing the **actual t**
of §1, there is a k-semialgebraic graph over that parameter with
error O(h) in all X coordinates, and O(u h) in physical position.
The graph need not be chosen uniformly over conjugates.

First work in normalized coordinates with X₀=1, X₁ fixed. At
rank three the other three variables give an invertible Jacobian
in residue, since the orbit tangent varies X₁. The ordinary local
inverse estimate gives a nearby exact solution within O(A₀).
In (5) solve the first two equations for X₂ and one last
coordinate. Use X₃ for C, X₄ for S and D in the displayed
ordering. These derivatives have nonzero determinant along (3).
The same is true with reversal 0↔2: the first equation still
solves for the original X₂, and its nonzero value replaces 1
as a coefficient when needed. Denote the remaining free coordinate
by z. We work on a small fixed box around a limiting orbit point;
the implicit maps and derivatives through order two are bounded
there, reducing to the model ones. Such uniform local estimates
hold by the real implicit function theorem with coefficients as
parameters, and transfer to our ordered field. Moving onto these
two equations costs O(A₀) and leaves the last residual O(A₀).

Restrict F₂/E to these solutions as a function of z. In D its
limit has a double zero: with first variable normalized to 1
the restriction is

    t²(2t z−t⁴)−z² = −(z−t³)².

In C and S the restricted function and its first two derivatives
reduce to (9), up to a nonvanishing factor. Indeed the fitted
matrix first-row syzygy annihilates the fitted minors exactly.
Applying it to the actual equations on S=F₁=0 gives its first
entry times F₂, and applying it to the error gives the same.
Divide by E; the first entry stays a unit. This proves bounded
derivatives and the stated limit. If the base coordinates have
been reversed, renormalize projectively on the limiting surface
to its displayed first variable: the parameter becomes 1/t
and the free variable z/t². This preserves zero orders and
distinct powers in (3) (subtract 2 and negate the exponents).

By (7) the limiting restriction vanishes along the orbit.
For C the order in z is therefore at most two at generic b,
by (9). For S it too is at most two. Otherwise (9) would equal
D₀(t)(z−t^q)³, with q the free exponent in the displayed
parametrization. Here D₀≠0 has degree ≤2. The next coefficient
makes t^q rational, so q is an integer (compare orders at zero).
The constant coefficient, a polynomial of degree ≤5, now forces
−2/3≤q≤5/3, hence q=0 or 1, excluded by distinctness in (3).
These arguments use all conjugates in an open interval, with
the same fitted matrix and error direction. Choose a generic
one where the indicated derivative is nonzero.

Thus at our position with restricted residual O(h²) we find
either a zero or a critical point of the restriction within O(h).
For order one this is the local inverse estimate. For order two,
if the first derivative is O(h), solve for its zero using the
second derivative bounded away from zero. If it is ≫h in modulus,
the function crosses zero within O(h²/|first derivative|) by
the uniform bound on the second derivative. Recover the other
coordinates by the bounded implicit derivatives.

The resulting choice lies on a graph over k. Indeed before the
diagonal scalings each actual equation is over k up to a scalar.
The parameter was fixed before and after scaling. Both the
zero and critical conditions on the implicit chart can be written
over k: impose the first two equations, the invertible two-variable
minor, and either the third equation or the vanishing of the
three-variable Jacobian. A chosen solution is isolated in that
fiber, by a simple root or by nonzero second derivative (an
exact multiple root of order two is also isolated). One may
sort isolated real solutions lexicographically in the **unscaled**
coordinates to get k-semialgebraic graphs. This also works in
rank three. No fitted matrix, Hahn scale or conjugacy parameter
enters those formulas.

Finally the O(h) error in normalized coordinates at fixed X₁
costs O(u h) in p. Indeed (4) has X₂ derivative a unit and last
two derivatives O(u/s) in the bounded box. Both points are on
(4), so the X₂ change is O((u/s)h). Return to p using the bounded
normal change and the c=o(1/s) coefficients of §2. This proves
the asserted physical bound, also on passing to the sphere.

## 6. The last scale balance

By escape from k-graphs the bound just obtained requires

    γ² ≪ u² h² ≤ C δ [1/s² + 1/m + s u/m²].

The first two contributions are o(γ²) since s²,m≫γ.
Consequently

    m² ≪ γ^(3/2) s u,          s u ≫ √γ.                              (10)

In (8) the last term now dominates: the ratios of the first two
terms to it are m²/(s³u) and m/(su), tending to zero by (10).
In particular

    m h^(1/4) ≤ C m^(3/4) γ^(7/16) (s/u)^(1/8)
               ≪ γ s^(1/2) u^(1/4) ≤ γ.                             (11)

This is the gain needed for variable slabs. The conjugate,
which we continue to call our point, changes the individual
sizes only by bounded factors.

Use 1,t,L,Y,Z as the rows of §1 and let h_i(t) be their values
on the graph of §5 in **unscaled** chart coordinates. They differ
from the actual rows by relative O(h), since all the scaled
coordinates have nonzero residue. In particular each graph
coordinate has the same leading exponent as its corresponding row.
Take j realizing m and M the row norm as there. Then λ≍γ/m
is infinitesimal, and (11) gives (1). Also
|h_j(t)|/M=O(m)=o(1); the required normal bound holds since the
affine evaluation of the row divided by M is infinitesimal at x.
Explicitly a chart coefficient tuple (a,b,c) for a+b·p+cL
gives spatial normal (b/2,(a−c)/2) and constant (a+c)/2.
A normalized tuple with evaluation tending to zero at the north
pole has a→0 and spatial norm tending to 1/2. Subtracting the
constant chart term h_j/M=o(1) does not affect this limit.

Here is why the logarithmic Wronskian in §1 is well conditioned,
even for a graph selected by algebraic root sorting. The parameter
t is transcendental over k by its new exponent class. Each
semialgebraic graph over k at t is therefore on an open smooth
algebraic branch: project to each coordinate, use quantifier
elimination, and omit endpoints, intersections and discriminant
zeros of distinct squarefree factors, all algebraic over k.
On l take the coefficientwise derivation ∂ multiplying the
coefficient at e by f(e) from §2. It kills k, and the product
rule follows from additivity of f in Hahn multiplication. On
quantities algebraic over k(t), D=t d/dt agrees with
(t/∂t)∂ by implicit differentiation. The multiplier has residue
one. On any series of leading exponent e this operator preserves
or increases its valuation and multiplies the coefficient at e
by f(e). Thus the residue of the matrix (D^a h_i)/h_i is exactly
the Vandermonde matrix on 0,1,2,P,Q. It is nonsingular.

All §1 requirements now hold with standard bounds and arbitrarily
small fixed upper limit for λ. Restricting the graph domain by
those bounds and taking the interval containing t uses only
k-semialgebraic choices. This contradicts escape from (1) and
finishes the proof.

Run `python3 -B uniform_seven_halves.py | diff -u SEVEN-HALVES-CHECK.txt -`
in this directory. The check covers the finite gradient classification,
the two infinitesimal minor calculations, the double restriction and
the exponent balance. It is not a formal proof of the theorem.
