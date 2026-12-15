# Sharp strong nets with only one short data projection

## Statement and consequences

Let the selectable objects be a finite planar point set P, and allow the
queries

    q(x) < p(y),        deg p, deg q ≤ d,

with independent real coefficients, d fixed. Either weak or strict
inequality is fine. Write S for the diameter of the **distinct x values**
divided by their least positive separation (take 1 on a single vertical
line); put H=1+ceil(log₂ S). The y values have **no restriction**.
With R≥2 real, there is a strong 1/R-net of size

    O_d(min{|P|, R [1 + ln min{R,H}]}).                            (1)

One can use the better of the two projections: interchange x and y
and negate the polynomials. Repeated coordinates are allowed. The
proof also works for an integer multiset. No assumptions on the
precision of the queries, the smoothness of the data support or the
number of points per vertical line are needed.

In particular for each of the following classes the **worst minimum**
over N-point inputs with just **one** specified data parameter x or y
having rational numerator and denominator of at most B bits is

    Θ(min{N, R [1 + ln min{R,B}]}),   B≥1.                        (2)

* Axis-parallel ellipses in the plane, with arbitrary centers and scales.
* Arbitrary three-dimensional balls on the parabolic cylinder
  (x,y,y²/2); it is the indicated parameter, **not** the dependent
  third coordinate, that is restricted. Indeed elimination gives
  (x−a)² < −y⁴/4 + (c−1)y² + 2by + r²−b²−c².

The same order holds for a spread budget S≥1 replacing B by
1+ceil(log₂ S), and for the displayed polynomial class when d≥2.
For (2) the upper bound follows since a B-bit rational projection
has S≤2^(3B+1). The matching lower bounds are discussed in §5.
In particular the full logarithmic strong-net cost at N≥R ln R
forces polynomially many bits in **each** of the two projections
separately, even when the other is arbitrary. A single O(log R)-bit
projection suffices for a double-logarithmic upper bound. This does **not** extend
the statement to free 3D points.

[Note 73](../../../notes/73_bit_bounds_for_cylinder_and_ellipses.md)
has a two-data-coordinate bound as well as a separate query-side result.
Its [slicing step](../../../notes/72_grid_precision_obstruction.md)
charges a product of the two projection logarithms. Here the unbounded
projection costs no spread factor. The proof uses a mass window,
polynomial distortion and a heavy-path decomposition. The elementary
packing argument is recalled for clarity.

## 1. Reduction to a small local sample, even with many points per x

On a finite input strictify all tests by a tiny change of a constant
term, preserving every sign of membership. Break the x and y lines
at stationary points of the respective polynomials, using overlapping
closed intervals if desired. Constant polynomials only give unions of
boundedly many rectangles. On each remaining pair of intervals,
reflect axes as needed. It suffices to prove (1) for charts

    C = {x in I, y in J, q(x)<p(y)},

where the polynomials are strictly increasing on their own intervals.
The chart family has bounded VC dimension (polynomial comparisons in
fixed dimension plus intervals). There are only O_d(1) charts per
original range; take a proportionally smaller threshold and unite
nets for the four reflections. One may truncate the intervals to
the coordinate span of P. Include rectangles as degenerate charts;
they satisfy the same sweep property and are handled directly in §2.

Let n=|P|, m=#distinct x≤1+S. Handle chart sizes in [k,2k), for
k doubling from ceil(n/R). We may take k≤n. We want cost

    O_d((n/k) [1+ln min{n/k,H}]).                                 (3)

Sweep rows by **decreasing** y, breaking ties consistently. A chart
starts just before the first row at or below the top of J. On each
x-line it selects an initial segment of the still unswept positions:
once below the threshold or out of J it cannot resume. In particular
it uses only the first 2k unswept positions on each line.

Group starts by blocks of 2mk successive sweep positions. For a block
take a pool consisting of its positions plus the first 2k on every
line after the block. Each chart starting there has **all** of its
selected positions in that pool; the pool size L≤min{n,4mk}, and
the sum of sizes is O(n) (if 2mk>n there is only one pool). Ignore
pools of size below k. Thus within a pool A=L/k≤min{n/k,4m}.
We need cost O_d(A[1+ln H]); the ordinary VC net also gives
O_d(A[1+ln A]). The minimum sums to (3).

Use an additive 1/(4A) VC approximation of the chart family on that
pool, of size N₀=O_d((2A)^4), sampled with replacement. This elementary
version also follows by using a second sample for symmetrization,
randomly swapping the pairs and applying the exponential tail bound
to polynomially many traces on the doubled sample. A chart of size
at least k in the pool has relative size at least 1/(2A) on the new
sample. Its x-spacing cannot worsen. Consequently it remains to
prove a net bound O_d(A[1+ln H]) on this sample, now with

    1+log₂ N₀ = O_d(1+log₂(2m)) = O_d(H).

This local reduction matters: taking an ordinary approximation of the
**whole** point set would still leave a spurious ln ln R when H is
small. All choices project to original points.

## 2. Reduction to bounded alternating groups

Write n' for N₀. Take the dyadic size layers [t,2t) of chart traces
starting at ceil(n'/(2A)). First hit every rectangle containing at least
ρ_d t sample positions by the
[Aronov–Ezra–Sharir rectangle theorem](https://doi.org/10.1137/090762968).
This costs O((n'/t)[1+ln(2+ln(2A))])=O_d((n'/t)[1+ln H]).
Here ρ_d≤1/100 is fixed in §3. The theorem applies to multiplicities: break ties in each coordinate
by infinitesimal offsets preserving strict order between unequal
values, so every original rectangle trace is still a rectangle trace.
Endpoints and degenerate rectangles cause no difficulty on finite data.
For a surviving chart there is no such rectangle whose sample trace
is contained in its complete trace. We work with the original coordinates.

We show that each surviving chart can mark ≥γ_d t of its members
and be assigned a group such that:

1. The sum over groups of the number of available sample positions
   in each group is at most n' H^O_d(1) times a constant.
2. In each group there is a row order with no alternating sequence
   of s_d positions from B_i∖C_j and B_j∖C_i for any two charts.
   Here B_i denotes the chosen marks, C_i the **complete** trace,
   and s_d is a constant. Other memberships need not be marked.

To see why the second property will hold, suppose all marks in a group
satisfy x≥inf I_i for **every** chart i in it. At any one y the
admissible x values in that common half-line are an initial segment.
For two charts the direction of strict exclusivity is therefore unique
if present. Moreover the set of y at which the first chart can have
a private point in that half-line has O_d(1) interval and singleton
components: this is a univariate semialgebraic set of bounded complexity,
by real quantifier elimination applied to the fixed formula
"there exists x≥c in chart i but not j", with c the largest lower
endpoint in this finite group. Uniformity follows by treating the
coefficients and endpoints as free parameters: after elimination
there are a fixed number of polynomials of bounded degree in y.
The two private directions are disjoint; sorting by y works.
Likewise when all marks satisfy y≤sup J_i for every chart, the
y sections are final segments and x order works. Ties cannot
alternate. Only these two types of group are needed.

## 3. One short projection suffices

Fix a survivor. Write l,r for its extreme selected x values and
D=r−l. If D=0 its trace is a rectangle on that line, impossible.
Let σ be the smallest positive x gap of the sample, so D/σ≤S.

**Right part.** If at least t/4 members have x≥l+D/2, put those
members into aligned x cells of length 2^j with D/16<2^j≤D/8.
One cell has a fixed fraction of t members (at most 18 cells meet
[l,r]). Mark these and use that cell and level as the group. The
entire cell lies to the right of l≥inf I. Each position belongs
to O(H) possible cells over all levels since σ≤D≤Sσ.

**Left part.** Otherwise there are ≥3t/4 members with x≤l+D/2.
Set L=q(l), U=q(r), L<U. Within J let v be the solution p(v)=U;
if all of J has p≥U the selected strip [l,r] is already hit by a
rectangle, apart from possible equality at the lower endpoint. In
that case the part with p>U forms a rectangle and the equality row
alone is an interval, again impossible. Existence in the other case
follows from a selected point at r. Define u as the solution p(u)=L
if it exists in J and as inf J if p(inf J)>L. Every selected point
has y≥u, and those with y>v form a rectangle trace within [l,r].
Hence W=v−u>0 and on [u,v] the variation of p is at most U−L.

Here are the two distortion inequalities used below. There are
constants c_d,C_d>0 such that

    q(x')−q(x) ≥ c_d ((x'−x)/D)^d (U−L)   (l≤x<x'≤r),
    |p'(y)| ≤ C_d (U−L)/W                   (u≤y≤v).

For the first, interpolate q−q(x) at d+1 equally spaced points on
[x,x']; on [l,r] each Lagrange basis element is bounded by
(dD/(x'−x))^d. Bound U−L by twice the supremum. For the second
interpolate p−p(u) on d+1 equally spaced points of [u,v] and
differentiate the basis products. In particular one may use
c_d=1/(2(d+1)d^d), C_d=(d+1)d^(d+1).

Choose a fixed η≤1/16 with 4C_d η<c_d 2^(−d).
In [v−2ηW,v] every point with x in [l,l+D/2] is selected, so
this rectangle contains <t/100 positions. After also removing y>v
we still have >t/2 left-part members with y≤v−2ηW.
Choose a dyadic length h with ηW/2<h≤ηW and split these marks
among aligned y cells of length h. Some cell contains ≥β_d t
members, with β_d>0 depending only on d, and lies below v−ηW.

**An essential short-slab bound.** In any interval of length
λW, where λ=c_d S^(−d)/(4C_d), clipped to [u,v], the selected
members within [l,r] can be covered by two rectangles with traces
inside the chart. Indeed the p variation is less than the gap of
q values at any two distinct sample x in [l,r]. If x* is the
rightmost selected coordinate in this slab, all sample x in [l,x*)
are selected throughout the slab: compare p anywhere there with
its value at a hit on x*. On x* itself take the selected vertical
interval. Thus the slab contains fewer than 2t/100 selected points.

Specifically take β_d=η/10 (at most 2+2/η cells suffice) and
ρ_d=min{1/100,β_d/16} from the start, so that this bound on the
slab is actually <2ρ_d t. Neither η nor β_d depended on ρ_d.

**Paying for arbitrarily many y scales.** Form the dyadic cell tree
on y, with the weight of each cell its number of sample positions.
Use only finitely many levels, from the smallest chosen h to the
largest (one chart per distinct trace suffices). This may be a forest.
At each node continue along a heaviest nonempty child, breaking ties
consistently. The resulting disjoint paths visit any one position
at most 1+log₂ n' times: a change on its ancestor chain costs a
factor of at least two in mass. Choose an anchor Y per path in its
last cell. For every cell on that path, Y belongs to it.

In the chosen cell discard marks at |y−Y|≤λW/2. By the slab bound
at least β_d t/2 marks remain. Thus γ_d=min{1/72,β_d/2} works.
For each path a position can be a remaining mark at only O_d(H)
levels, since λh/2<|y−Y|≤h. Use as group the path and the
**actual level** log₂ h, with available positions restricted to
its cell and this annulus. Thus each position is
charged O_d(H(1+log₂ n')) times in total, even for an arbitrarily
deep tree. Every mark in the group lies in the shared cell below
every member's v≤sup J, as required. The annular restriction is
on marks only; it must not create spurious private witnesses.

## 4. Packing and net cost

For completeness, here is the marked version of the exclusive packing
argument from [Note 73](../../../notes/73_bit_bounds_for_cylinder_and_ellipses.md).
Take a maximal subfamily of survivors with pairwise complete overlap
less than a=γ_d t/4^s, s=s_d≥2. Within a group every member initially
has ≥4^s a marks. On a list of at most 2^p available positions and
total size w the number of such members is O_s((p+1)^s w/a).

Indeed start with a window containing ≥4^s a/4 marks per member and
keep the ≥4^s a condition in the ambient list. Those with ≥a marks
to the left of the window and those with ≥a to the right are two
separate classes. In each class any alternating private sequence of
length s−1 inside could be extended at the indicated end since
complete overlap is <a. Recurse on the window as a new ambient list
with s−1. All others have at least 4^s a/2 in the window; bisect it
by position count and assign to a half retaining ≥4^s a/4, keeping
the old ambient list. Use the **cumulative** outside mass. At s=1
there cannot be two members in the ambient list, and in a singleton
window at most one survives. The count divided by window size/a is
bounded by 4·2^s(p+1)^s, by the recurrence
2c(s−1,p)+c(s,p−1)≤c(s,p). The argument uses marks for positive
witnesses and complete traces for exclusions throughout.

Taking p=ceil(log₂ n') and summing §3's position counts gives at most
O_d((n'/t) H^O_d(1)) representatives. Each surviving chart overlaps
some representative in ≥a positions. In O_d(n'/t) independent uniform
draws from the sample, a given representative has probability ≥1/2
of receiving a relative a/(2t)-net for chart restrictions to it:
condition on the number of hits and use the fixed-threshold VC net
theorem. After O_d(1+ln H) independent rounds only O_d(n'/t)
representatives fail in expectation. Repair each by a constant-size
local VC net. This hits every surviving chart. The dyadic layers sum
to O_d(A[1+ln H]), completing §§1–2 and proving (1).

## 5. Lower bounds and scope

Here are details to avoid a hidden B≥C log N assumption in (2).
Write r=min(N,R). Bounded r or bounded B use equally spaced points
on a line of constant restricted coordinate and intervals on that line;
the cylinder has the same interval tests on the positive y ray by
balls centered on a fixed x and at y=z=0 for initial segments, or,
for arbitrary consecutive intervals, by balls centered on the
midpoint of the endpoint **chord**. On the positive ray both varying
coordinates increase strictly, so internal points lie inside the
diameter ball and external points outside; slightly enlarge to include
its endpoints. For fixed y the cylinder line is straight. Disjoint
groups of ceil(N/R) sites give Ω(r) with the usual weak heaviness.

Use the both-even ellipse grid of
[the tangent-grid note, §§1–2](../c4-tangent-grid-window/README.md),
with horizontal semiaxes one. At depth e=log₂ D, D a power of two,
M=(3+e)D/4 sites suffice; the formulas there use dyadic site
coordinates of O(3^e)=O(D²) bits and strict signs. Any selection
of fewer than M/2 sites misses a tested range containing >M/D sites
by the [Pach–Tardos routing](https://arxiv.org/abs/1012.1240).
This is an old single-table ingredient, not a new construction.

The same single table works on the cylinder with O(D²) bits.
Indeed a planar ellipse test has the form (x−a)²<p(y) for a
quadratic p. Send y to Y=δy, retaining x, and test

    (x−a)² < p(Y/δ) − Y⁴/4.

This is a ball test by coefficient matching in the opening identity:
if p(Y/δ)=A Y²+B'Y+C', use c=1+A, b=B'/2 and
r²=C'+b²+c². Each test with a hit gives positive r²; discard
empty tests. The old finite scores have denominators ≤2^O(D²)
since each uses a bounded number of rational operations; all y
are bounded by 2^O(D²). Hence δ=2^(−C₀D²) for a sufficiently
large absolute constant C₀ preserves every strict sign and leaves
both parameters within O(D²) bits.

Take D the largest power of two ≤min{(B/C)^(1/2), sqrt(r)/16}
with C sufficiently large. In the unbounded regime D≥2,
M≤r/2. Take k=min{floor(r/(4D)),floor(N/M)} separated
copies. Their cost kM is Ω(min{N,r(1+ln min{r,B})}).
Copy by translating along the **unrestricted** coordinate. This
preserves ellipse ratios and x-translations preserve the cylinder.
For y-translations on the cylinder with restricted x, instead use
the planar ellipse copies first and then the same quartic
transfer with all copies present. Choose δ sufficiently small
for this finite collection. It may now depend on the copy count,
but costs no x bits.

Replace each of the kM sites by floor(N/(kM)) or ceil(N/(kM))
distinct nearby sites, varying only the unrestricted coordinate,
to obtain exactly N points. All finite signs persist by continuity.
In any underpaid copy a missed query contains more than
(N/(2kM)) M/D ≥ 2N/r ≥ N/R points. Hence the cost is at least
kM/2. This gives (2), since r=N already saturates the minimum.
For a prescribed spread S, use the same construction with bit
budget floor((log₂ S−1)/3), taking the line baseline for small S.
The upper bound for the polynomial family is fixed-degree; ellipses
alone supply its lower bound for d≥2.

The [public preprint](https://arxiv.org/abs/2612.15139) concerns
related strong nets. It is not being cited for this one-projection
theorem. Neither a precision lower bound for free three-dimensional
balls nor a classification of individual prescribed supports follows.
This is a written proof, not a Lean certification or an external
priority claim.

## Replay

Run `python3 -B check.py | diff -u CHECK.txt -` in this directory.
The exact checks concern the new local geometry, the moving pools,
and the copy transfer. They do not prove the asymptotic theorem by
finite testing.
