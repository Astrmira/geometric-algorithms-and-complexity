# A geometric-mean threshold for dual 3D ball nets

The selectable objects in this note are the **input balls**, not
points. In addition to the [dual atlas](dual-atlas.md) parameters,
fix a **span** budget B between 0 and A for the radii. Equivalently
for the worst-case order, prescribe **any interval** of that length
in [1,2]. Optionally allow at most k distinct radii, k≥1; set k=∞
for no such restriction. Use R≥2, point diameter ≤D and center
diameter ≤A in ℝ³ (0<A,D≤1), physical clearance ≥η on **every**
pair (0<η≤1/64), and put

    H = 1+AD/η,        W = 1+BD²/η,       Z = √(HW)/R.

So 1≤W≤H. Let F be the worst, over these finite instances, of
the minimum number of input open balls covering all listed points
contained in at least N/R of the N balls.

**Theorem.** Assume (AD)²≤η. Uniformly in the fixed budgets, for

    f(z) = min{H, R log(2R), kR, R log(2+W), R log(2+z)},

we have

    c f(Z) ≤ F ≤ C f(Z log(2W)).                                      (1)

In particular the **full logarithmic order** Θ(R log R) as R→∞
holds if and only if, for some fixed δ>0 and all sufficiently large R,

    k ≥ δ log R,        W ≥ R^δ,       √(HW) ≥ R^(1+δ).               (2)

For necessity, a lower bound on f(Z log(2W)) forces a polynomial
lower bound on Z log(2W); when W≤R² the extra logarithm cannot
absorb a positive power, and otherwise Z>R. The converse is immediate.
For instance with k unrestricted, H of order R^a and W of order
R^b for fixed 0<b≤a, full cost occurs at a+b>2. At a+b<2 the
answer is Θ(min{H,R}); at equality (1) leaves a gap from linear
to O(R log log R). This is **not** an exact law in the transition
window. The upper applies to every set of radii of the stated
span; the lower uses chosen radii in the interval, not arbitrary
discrete prescribed sets.

The distinction from [dual atlas](dual-atlas.md) is that P=AD and
clearance are now held fixed **together with** the radius window.
For example H≍R^1.5, W≍R^0.4 still imply a linear upper, whereas
H≍R^1.7 at the same W allows full logarithmic order, despite W≪R.
These are feasible with D=1, A=1/(H−1), η=A² and B=(W−1)η.
The mechanism is anisotropic: the transverse direction can use the
whole center budget even when the meridian curvature is much smaller.
Our upper argument charges **copies of a winning label in different
cells** to the lift of a separating line. Counting all cells or
all radii separately loses this interaction.

## 1. A lifted separator lemma

On a square of bounded side let finitely many scores have form

    g_i(x) = a_i + b_i·x + t_i φ(x),      x∈ℝ²,
    ‖b_i‖≤C H,    |t_i|≤C W,    ‖φ‖_(C²)≤C.                           (3)

Constants in this lemma can depend on C. There is no intercept
bound. Consider any family of subsets where every nonempty member
I has some witness x satisfying g_i(x)−g_j(x)≥1 for i∈I,j∉I.
On **every restriction to m labels** the number of distinct
nonempty traces of size ≤s, for fixed integer s, is bounded by

    O_s(min{W m, m+√(HW) log(2W)}).                                  (4)

Take a regular dyadic subdivision stopping at side c/√W up to a
factor two, with c small and one leaf if the square already fits.
Assign a witness to one leaf, resolving ties consistently.
On that leaf, replacing φ by its tangent at the center changes
each score by at most 1/4. The traces therefore become halfspace
traces on the three affine coefficients of each label. On m' labels
the number of such traces of size ≤s is O_s(m'), by the pair
graph and clique argument in [paired projections §1](paired-projections.md).
Summing over leaves gives the first alternative. We can also count
only labels actually appearing in a small trace assigned to the leaf.

To prove the second alternative first count, for any sample of
the labels, incidences (label,leaf) with **some** point there
where that label beats every other sampled label by at least 1.
For each label count one first leaf for free. Its remaining number
of leaves equals the sum, over internal nodes it occupies, of
the number of occupied children minus one. At each branching node
choose a horizontal or vertical midline separating two occupied
children. Charge at most three to that cut for this label.
A cut on the same line at the same level belongs to a different
node only on a disjoint interval (up to endpoints).

Write L for the side at this level. Join the two winning witnesses
by a chord **in the graph lift (x,φ(x))**. Where it crosses the cut
line in projection, its height is φ(x)+u with |u|≤C' L² by Taylor's
theorem, and by affinity the label still wins by 1. If the entire
projection is on that line take either endpoint. Parametrize the
line by its varying coordinate v. In coordinates (v,u) the scores
are now

    g_i(x(v)) + t_i u.

For all nodes on this **whole line at once**, the v derivative is
O(H) and the second derivative O(W). Adding the same multiple of
W v² makes every score convex. Divide the two input coordinates
by their respective scale lengths 1,L² and then multiply them by
√H, L√W, respectively; call this new argument y. The two
gradient coordinates in the new variables are O(√H), O(L√W).
Map every winning witness of label i to the mark y+∇g̃_i(y), using
the transformed, convexified score. For two different winning labels
the inner product of their gradient difference and argument
difference is at least 2 by the two supporting-plane inequalities
and the opposite gaps. Thus the marks are at distance ≥2.
A planar packing bounds the number of **different** labels on
this line by O(√H(1+L√W)).

For multiplicity along one line, retain the index of the length-L
interval used by the node. Two such intervals with indices of
the same parity and distinct indices are separated by at least
L. For the **same** label the same monotonicity inequality has
right hand side zero, so its marks are at distance at least L√H,
bounded below by a positive constant at all internal levels.
Thus by splitting into two parities the same packing bound counts
all charges. There are O(1/L) lines in either direction, and
L√W is bounded below here. The total count is therefore
O(m+√(HW) log(2W)).

Finally sample each of the m labels independently with probability
1/2. Each incidence of a label with a leaf by a size-≤s trace
survives as a unit-gap winner with probability ≥2^(−s), keeping
the label and discarding the other members of one such trace.
Expected counts and the local halfspace estimate now give (4).
This sampling step does not assume a gap between two hits.

## 2. Applicability to physical balls

We give the reduction because simply ignoring all nonquadratic
terms of the square root need not preserve the physical gap.
As in [dual palette §1](dual-palette.md), divide queries and centers
into constantly many patches, using diameter ≤εD and ≤εA,
respectively, with ε a sufficiently small absolute constant.
Divide the threshold over the center patches. Work on one pair;
discard balls missing its queries, and if any covers all of them,
one selection suffices. Now all remaining balls are nontrivial.
Translate one query to zero, rotate one remaining center to the
positive vertical axis. Let queries be (v,l), centers (w,z).
We have ‖v‖≤εD, ‖w‖≤εA, z>1/2. Write r₀ for one of the radii,
r for the current radius, d=r−r₀. Nontriviality gives |d|≤B
and |d|≤εA+O(εD), but we will just use |d|≤A.

Put S_r(w)=√(r²−‖w‖²). Scores S_r(w−v)−z exceed −l on hits,
with gap ≥η on both sides by vertical distance to the boundary.
Subtract the common S_(r₀)(v)−r₀. For

    V = v/S_(r₀)(v),      φ₀(V) = √(1+‖V‖²)−1,

the resulting score is

    S_r(w)−z + r₀ (w/S_r(w))·V + d φ₀(V) + O(A² ‖v‖²).               (5)

Indeed subtracting the displayed approximation leaves a smooth
remainder vanishing together with its v gradient at v=0 for
all (w,d). At (w,d)=0 the remainder and its first (w,d)
derivatives vanish for all v: the w derivative of the original
is V, and the radius derivative after the constant subtraction
is r₀/S_(r₀)(v)−1. Integrating the bounded mixed fourth
derivatives twice in each argument proves (5).
The error is ≤η/4 since (AD)²≤η and ε is small. Divide by η
and put x=V/D. This is (3) with φ(x)=φ₀(Dx)/D² uniformly
C²-bounded on [−1,1]². All hits beat all misses by ≥1.

For clarity, use the band packing proof of
[paired projections §1](paired-projections.md) with (4) **directly**
in place of its clique count. The VC bound is still 5 from
lifting each original label to (center,‖center‖²−radius²).
At band l≤|I|<2l on n labels put q=n/l. A maximal symmetric
difference packing of spacing l/2 has

    O(min{W q, q+√(HW) log(2W)})

members: the sampling proof there uses a restriction of O(q)
labels and counts traces of fixed bounded size, plus the empty
trace. Writing E=√(HW) log(2W), draw
O(q min{log(2+W), log(2+E/q)}) uniform labels with a large
constant; the same local constant-net repair costs O(q) in
expectation. Summing dyadic q up to O(R) costs at most
O(R min{log(2+W), log(2+E/R)}) by geometric summation. The other
three upper terms follow from [dual palette (1)](dual-palette.md)
using at most k radii, so (1) follows on the upper side.

## 3. A doubly tiled meridian construction

Fix a depth d≥1, n=2^d. We implement disjoint copies of the whole
n by n query grid of [dual ordered §2](dual-ordered.md), with one
ball for each aligned block having horizontal length 2^i and
vertical length 2^(d−i), i=0,…,d. The same d+1 radii work for
all copies. Assume B>0 and let R₀ be the upper endpoint of the
radius interval. Put

    m_i = (B/64)·2^(−24i),    r_i = R₀−m_i,
    κ = A/D if A/D≥2, else A/(4D),
    P = R₀/(1−κ),     T = κ P,      P = T+R₀.

Use complementary scales, for j=d−i,

    x_j = 8·32^j √(η/m_i),       y_i = 8·32^j √(η/κ),
    α_i = m_i x_j² = κ y_i² = 64η·32^(2j).

Both sequences decrease by factors ≥32 in their own indices.
The conditions on sizes used below are

    x_0 ≤ D/1024,       y_0 ≤ D/1024.                                (6)

Take origins (2h x_0, 2l y_0) in parameter space with h,l
nonnegative integers, h<D/(512 x_0), l<D/(512 y_0).
Within a copy add to this origin the binary digits (most
significant first) of the two cell indices with weights
x_1,…,x_d and y_1,…,y_d. Denote the resulting coordinates by
a,b, and for a block use the coordinates X,Y of its first cell.
All four lie in [0,D/128]. At a hit |a−X|≤x_j/31 and
|b−Y|≤y_i/31 by geometric summation. At a miss one difference
is ≥30/31 of the corresponding scale by the first differing
prefix digit, or by the 2x_0,2y_0 spacing for **different**
copies. No vertical or horizontal gap between copies is needed
when they differ in the other index.

Use C(t)=(1−t²)/(1+t²), S(t)=2t/(1+t²). Set

    Φ(k,a,b) = ((T+k C(a)) C(b/P)−T, (T+k C(a)) S(b/P), k S(a)),
    query = Φ(R₀,a,b),     center = Φ(u,X,Y),     u=m_i+α_i/4.

This is a signed surface-of-revolution formula. Allowing **negative**
P when the center budget is much larger than the point budget
prevents a loss in the transverse scale. The distance identity
is valid with either sign. Indeed in a common meridian the radial
difference is given by the cosine law; the azimuthal difference
then adds the last term below. The power (distance squared minus
radius squared) is exactly

    (r_i−α_i/4)² − r_i²
      + 4R₀u (a−X)² / [(1+a²)(1+X²)]
      + 4 [(T+R₀ C(a))/P] [(T+u C(X))/P] (b−Y)²
           / [(1+(b/P)²)(1+(Y/P)²)].                                (7)

Here α_i≤m_i/1024², u≤1.001 m_i, |1/P|≤1+κ and
|b/P|,|Y/P|≤1/64. The first bracket differs from 1 by at most
2a² |1−κ|≤1/1000. The second differs from κ by at most
u/|P|≤κ/10, since A≤1 and A/κ≤4D. Consequently the coefficients
of the two squares are in [3m_i,9m_i] and [3κ,6κ], respectively.
The constant lies between −α_i and −0.49α_i. Thus the signs
are exact with power gap ≥α_i/4.

Queries are within 4|a|+3|b| of (R₀,0,0) by the meridian and
azimuth chords, and centers have norm ≤u+3κ|Y|. Hence both
diameters fit with room to spare, every ball contains zero,
and distance plus radius is ≤6. Physical clearance is therefore
at least 64η/24. These bounds also permit rounding coordinates
alone to the nearest η/16 mesh, without changing radii.

## 4. Counting copies and transferring to nets

Write H'=H−1 and W'=W−1. Direct substitution gives

    D/x_0 = √W' ·2^(−6−12d),
    D/y_0 ≥ √H' ·2^(−4−5d).

In particular (6) and at least ⌊R/n⌋ copies are available when

    W'≥2^(32+24d),     √(H' W')/R ≥ 2^(28+16d).                       (8)

Indeed H'≥W' and the product of the two origin counts is at
least √(H'W')·2^(−28−17d). For d≤log₂ R keep exactly ⌊R/n⌋
copies, and only the even-indexed blocks in each. There are
N₀=n(d+3)/4 of them per copy. A cell with >N₀/n incidences
is heavy even at the strict global threshold, and other copies
cannot cover it. By [Cao–Xiao–Zhao v2, Proposition 2.3](https://arxiv.org/html/2612.15139v2#S2)
at 1/n, each copy requires ≥N₀/2 selected balls. Thus the
total cost is Ω(Rd). This uses the earlier combinatorial table;
the changed parameters and tiling in (7) are essential to the
new joint dependence.

Finally a single radius always gives Ω(min{H,R}) by
[dual palette §2](dual-palette.md). When

    L = min{log₂ R, k, log₂(2+W), log₂(2+Z)}

is larger than a sufficiently large absolute constant, choose
d=⌊L/128⌋. Then k≥d+1 and (8) holds (H',W' are at least half
of H,W), giving the claimed lower. Otherwise singletons suffice.

The construction needs only rational radii when the right
endpoint and B are rational. For dyadic inputs with O(log R)
bits and η≥R^(−O(1)), rounding as above with a dyadic mesh
≤η/16 gives O(log R)-bit numbers. This says nothing about the
logarithmic-bit problem for **primal** 3D ball nets.

## Reproduction

Run `python3 -B dual_span.py | diff -u DUAL-SPAN-CHECK.txt -`
in this directory. The controls check actual rational coordinates,
including cross-copy misses on both signs of P, the physical gap,
and the distinction between a chord height and the height of its
projection. They are not a check of asymptotics or optimality in
the remaining transition window.
