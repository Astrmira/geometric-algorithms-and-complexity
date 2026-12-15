# Every patch of a hard 3D ball trace is nearly circular

**No precision or spread assumption.** In three-space a generalized
circle means a circle in any plane or a straight line. Use n points
(or labels), any integer 1≤m≤n, and 0<θ≤1/8. Consider the open-ball
traces I for which there exists a patch U, a ball of radius r>0
with arbitrary center, such that

    for every generalized circle C,
    #{p∈I∩U : dist(p,C)>θr} ≥ m.                                  (1)

**Theorem.** All these traces, with the patch allowed to change
arbitrarily from trace to trace, admit a strong net of size

    O((n/m) log(2/θ)).                                               (2)

In particular, if some family requires ≥c(n/k) log R labels for
R→∞, for any fixed ε>0 a subfamily still requiring at least half
this cost satisfies the following. In **each** trace **every** patch
of radius r has its hits within r R^(−δ) of a single generalized
circle, except for <εk hits. Take m=⌈εk⌉ and θ=R^(−δ) with δ
sufficiently small depending only on ε,c. The assertion is
trivial for m>n. The circle may depend on the trace and patch.
No common support is asserted, and near-circle membership does
not permit replacing any point by its projection onto the circle
in the original ball tests.

This is a one-threshold necessary condition, valid e.g. at any of
the candidate C1 thresholds. It complements the
[private-apex annulus theorem](README.md): it works even without
inner and outer clusters and with no log-log spread charge, but a
coarse tube near a circle is not angular control at every internal
distance. Neither condition rules out all hard traces.

## 1. Count the patches across all scales

Choose one patch per qualifying trace. Enclose it in a dyadic grid
cube Q of side L with 8r≤L<16r, in one of 27 fixed nested grids.
Explicitly, at L=2^j use interval boundaries at L times the integers
shifted by (−1)^j σ/3, σ∈{−1,0,1}, independently in each coordinate.
For fixed σ these levels nest. An interval of length 2r≤L/4 misses
the boundaries of at least one shift, so half-open cubes work
also for closed patches.

Let d=⌈log₂(32/θ)⌉. Each depth-d descendant of Q has diameter
≤θr. A line through any point of it covers that descendant within
the tolerance; hence (1) implies that outside each such descendant,
Q has at least m labels. Here we count **all original labels**, not
just hits.

At one grid and one scale residue modulo d use the potential
Σ (count−m/2)₊ over cubes at the current scale. Merge from fine
to coarse by d levels. Each local gain is nonnegative. At each
chosen cube the gain is ≥m/2: with no child of count ≥m/2 this
uses total ≥m, with one such child it uses count ≥m outside,
and two such children already give the gain. The potential never
exceeds n. Only finitely many chosen levels are needed. Thus over
all grids there are O((n/m) log(2/θ)) possible chosen cubes, with
no cost for the absolute scales. Compare the merge count in
[expiring cones](../c1-all-radii-expiring-cones/README.md).

## 2. Pack four-point witnesses

Normalize Q by its lower corner and side length, so coordinates
are in [0,1]³. Set η=θ/16, which is smaller than θr/L.
Greedily take q=⌈m/4⌉ disjoint ordered quartets of hits in the
patch, removing each in turn. Fewer than m points have been removed
at the start of each choice. Choose x₁ arbitrarily, x₂ at distance
>η from x₁ (use a line through it), x₃ at distance >η from their
line, and x₄ at distance >η from the circumcircle through the
first three. All choices are possible by (1).

The matrix M with rows

    Y(x_i) = (1, x_i, ‖x_i‖²)

has some 4×4 minor of absolute value ≥η⁴/64. Indeed the doubled
area of the base triangle is >η². Let h be the signed distance of
x₄ to its plane. If |h|≥η²/32 take the four affine columns.
Otherwise rotate coordinates with normal last (without translating).
Write v for the common normal coordinate of the base, |v|≤√3.
In the minor using 1, both tangential coordinates and ‖x‖²,
subtract an affine function of the tangential coordinates from
the last column to make the first three entries zero. The last
entry becomes

    t²−a² + 2vh + h²,

where a is the circumradius and t the distance from projected x₄
to the circle center. Since (t−a)²+h²>η² and |t²−a²|≥(t−a)²,
the absolute value exceeds η²/2. The resulting determinant is
larger than η⁴/2 in magnitude. Expanding the rotated tangential
columns back into the three original linear columns gives at most
six nonzero terms with coefficients of magnitude ≤1. This proves
the claimed bound, with no circumradius restriction.

## 3. Encode only constantly many quartets

Let Q_I denote all 4q chosen labels of I. Mark K quartets with
replacement, K an absolute constant, so that whenever another ball
J contains <q/8 labels of Q_I it meets <K/3 marked quartets
(counting repetitions). Such marks exist: the family of subsets
of the q quartets met by a ball induces O((1+t)^5) patterns on
any t positions, by the 4t labels and the affine lift. Its
population fraction in the stated case is <1/8.

For detail, draw K iid uniform quartets. If the property fails,
fix one offending ball. A second independent K-sample hits its
quartet set in ≤K/4 positions with probability at least 1/2 by
Markov. But on pooling 2K draws and uniformly splitting them,
the chance of a discrepancy of at least K/12 for some ball is
O((1+2K)^5 exp(−Ω(K))) by the hypergeometric tail and union bound.
A large absolute K therefore works.

In the normalized cube coordinates write the hit slack of each
trace as F·Y(x), normalized so ‖F‖∞=1. Group by Q, the index and
sign of one maximizing coefficient, and the K ordered marked
quartets with all their normalized point coordinates rounded down
to multiples of

    ζ = η⁴ / 2^28.

This gives O((n/m) θ^(−O(1))) groups, not depending on q.
There is no rounding in the actual decisions.

## 4. Two independent small evaluations are impossible

Consider distinct traces I,J of one group, normalized coefficients
F,G. If |Q_I∩J|<q/8 and |Q_J∩I|<q/8, some common marked position
has four I labels outside J and the four corresponding J labels
outside I. Denote these two quartets by x_i and x'_i. Each pair
has coordinate differences ≤ζ, hence ‖Y(x_i)−Y(x'_i)‖₁≤9ζ.

On the first quartet F is positive and G nonpositive, with roles
reversed on the second. So both F and H=(F−G)/‖F−G‖∞ evaluate
between 0 and 9ζ on each row of M from the first quartet. The
difference is nonzero by exclusivity. At the common recorded
coefficient j we have |F_j|=1 and H_j=0. At some l≠j, |H_l|=1.
Replace columns j,l by MF,MH. The replacement matrix has determinant
of magnitude one. In its inverse, each replaced original column
is a linear combination of the three unreplaced columns and the
two new columns with coefficients of magnitude ≤2: solve first for
column l via H, then for j via F.

Equivalently, subtract linear combinations of the three unreplaced
columns from the two original columns j,l. Both resulting columns
have entries of magnitude ≤18ζ (use MH/H_l, and then
(MF−F_l MH/H_l)/F_j). Thus every original 4×4 minor has absolute
value at most 2⁴·4!·3³·18ζ: expand using the three unchanged columns
and two residuals, noting that every nonzero term needs at least
one residual. This is <η⁴/64, contradicting §2.

Consequently within each group

    |Q_I∩J| ≥ q/8   or   |Q_J∩I| ≥ q/8.                             (3)

Apply [the single-sample argument](README.md#4-hitting-all-groups-with-one-sample):
the matrix |Q_I∩J|/(4q) now has symmetric sum ≥1/32, so each
group has a law of maximum atom ≤1/(4q) giving mass ≥1/64 to
each trace. Independent Poisson counts of mean C log(2/θ)/q
per label suffice, repairing failed groups by constant-size nets.
This proves (2).

Under the overlap law of [Note 112](../../../notes/112_overlap_entropy.md)
the partition and (3) give a second interpretation: for k=Θ(log n)
and m=⌈εk⌉, choosing θ=n^(−δ) with sufficiently small fixed δ, the
total mass of all qualifying traces is polynomially small, even
without any bit bound. Compare with one trace per group.
