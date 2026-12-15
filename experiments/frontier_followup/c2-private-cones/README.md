# Arbitrary private apexes: a single angular axis between the radial tails

For 3D open balls on a finite sample, we remove the apex dictionary
restriction from [public cones](../c2-public-cones/README.md). In fact
there is a **direct hitting theorem** with no bit requirement on
the points, centers, radii or apexes. It has a double-logarithmic
spread charge when the two annulus scales are unrestricted. The axis
may change with the trace and the apex. The labels selected for the
net are **original points**, not balls or auxiliary sites.

## 1. A quantitative hitting theorem

Use n distinct points in Euclidean three-space, minimum distance s,
diameter D, spread S=D/s (n≥2). Let m≥1 be an integer, 0<θ≤1/8,
T=2^24. For any unit vector d write

    Δ(u,d) = min{‖u−d‖, ‖u+d‖}       (unit directions u,d).

Use Δ≤θ for the closed double cone; it consists of two ordinary
cones of angular radius 2 arcsin(θ/2), at most 2θ. A trace qualifies
if there are **some** apex z and 0<r≤R such that it contains:

* at least m inner hits at distance ≤θ r/T from z;
* at least m outer hits at distance ≥T R/θ;
* for **each** axis d, at least m hits at distances in [r,R] and
  outside the double cone of d at z.

The third test is on the same annulus for all axes. Neither the
annulus nor z needs to be common to any two traces.

**Theorem.** All qualifying traces admit a strong net of size

    O( (n/m) log((2+log S)/θ) ).                                     (1)

More precisely, with L possible pairs of dyadic bins for r,R, the
logarithm can be replaced by log(2L/θ), independent of S. For one
pair of bins and fixed angular tolerance the cost is linear in n/m,
even on arbitrary real points. For these statements and the proof it
suffices to have a finite family of qualifying traces with chosen
witnesses, one per distinct trace.

We prove a stronger partition. There are at most

    C (n/m) L θ^(−2)                                                (2)

groups. Put b=⌈c m⌉ for an absolute c>0. Each trace I has a support
Q_I⊆I of size 4b, and within a group

    |Q_I ∩ J| ≥ b     or     |Q_J ∩ I| ≥ b.                          (3)

In particular, if pairwise intersections have size <b, (2) bounds
the number of qualifying traces. This also bounds their mass by
(2) times U b₀^(−b)/n under any overlap law

    μ{I: |I ∩ J| ≥ t} ≤ U b₀^(−t)/n       (b₀>1)

against each fixed trace J: compare with one member per group.

## 2. Grouping without a dictionary

Take r₀≤r<2r₀ and R₀≤R<2R₀ with dyadic lower endpoints. In a
grid of side 4θ r₀/T, a cube contains ≥m/8 inner hits, since each
coordinate interval of the inner ball meets at most two half-open
grid intervals. At most 8n/m cubes can be chosen. Fix as origin O
any one sample point in the chosen cube, not necessarily a hit.
Then ‖O−z‖≤10θ r₀/T. Put h=16θ/T. In coordinates x based at O,

* inner norms are ≤h r₀;
* middle norms lie between r₀/2 and 3R₀;
* outer norms are ≥T R₀/(2θ).

The direction of a middle point changes by ≤20θ/T, using the
triangle inequality before and after normalization. Thus in its
new direction list, for every d at least m middle directions are
outside Δ≤θ/2.

Here is an elementary two-sector extraction. Let ρ start at θ/2
and double until a closed double cone of width ρ contains ≥m/2
middle directions; use the first successful width. It is <4.
Outside width ρ/2 of **any** axis there are ≥m/2 directions, by
the initial condition or minimality and the total count ≥m.
Take a fixed maximal ρ/2048-separated net on the unit sphere in
ordinary chord distance. Some oriented cap of width ρ in ordinary
distance contains ≥m/4 directions. Assign these to nearest net
points. Only O(1) net points can occur by disjoint small-cap area
(or Euclidean packing). Hence for one net point d there are
Ω(m) directions u with

    ‖u−d‖ ≤ ρ/1024.                                                  (4)

For this d the directions with Δ(u,d)>ρ/2 have projection onto
d^⊥ of length ≥ρ/(2√2), since 1−|u·d|=Δ²/2. From six equally
spaced unit vectors of that plane select w for which Ω(m)
directions satisfy

    w·u ≥ ρ/8.                                                       (5)

These two populations are disjoint. The number of choices of
(ρ,d,w) at fixed θ is O(θ^(−2)): the area bound O(ρ^(−2))
sums geometrically. This argument does not assume that a second
small cap carries constant mass; (5) only needs a **one-sided**
projection bound.

Let e=d×w. Write the original hit slack as

    F(x) = a₀ + v·x − ‖x‖²,     v=2(center−O).

Divide by |v·e| when nonzero; leave it unchanged otherwise.
Add the sign of v·e, including zero, to the group code. All
normalizations are positive. The group consists only of the two
bins, cube, (ρ,d,w) and this sign. This proves the count (2).
For each trace take b hits in each of the inner, (4), (5) and
outer sets, using a sufficiently small absolute c. These four
disjoint lists form Q_I.

## 3. Cancel one linear coefficient; use the outer quadratic term

Suppose (3) fails. In **each** of the four lists of each trace
there is an exclusive point, not hit by the other trace. Subtract
the normalized slack of J from that of I:

    H(x) = C + a·x + λ‖x‖²,         a∈span(d,w).

Indeed the e components cancel, even in the zero group. The
difference is strictly positive on the exclusive points of I and
strictly negative on those of J, also when some misses are on a
sphere boundary.

Write A=‖a‖, B=|λ|R₀, E=|C|/r₀. The two exclusive inner points give

    E ≤ h A + h² B.                                                  (6)

Dividing H by the norm at a middle point, its constant and quadratic
terms together have magnitude ≤U=2E+3B. The opposite signs in (4)
imply |a·d|≤ρ A/1024+U. The opposite signs in (5) imply

    |a·w| ≤ (8/ρ)(|a·d|+U).

For instance if a·w≥0 use the negative exclusive point of J, and
if a·w≤0 use the positive point of I. Therefore

    A ≤ (12/ρ)(ρ A/1024 + 4E + 6B) ≤ A/2 + 100 B/ρ,

using h=2^(−20)θ and ρ≥θ/2. So A≤400 B/θ, and E≤B by (6).
When B=0 the whole difference vanishes, impossible. Otherwise
at **both** outer points

    |λ| ‖x‖ ≥ T B/(2θ) > A + |C|/‖x‖.

Thus both signs must be the sign of λ, also impossible. This
proves (3). No absolute lower bound on any slack entered this
argument. In particular, replacing the quadratic slacks by generic
affine tests in four dimensions is not justified: the remaining
coefficient would not be tied to the squared distance.

## 4. Hitting all groups with one sample

For each group use the matrix W_IJ=|Q_I∩J|/(4b). By (3),
W_IJ+W_JI≥1/4. For any probability vector p on the columns,
pᵀWp≥1/8, so some row has expectation ≥1/8. Finite minimax
gives a mixture of the uniform laws on Q_I, say ν, with every
trace of the group having ν-mass ≥1/8. Moreover ν(x)≤1/(4b).
Thus a fixed constant number of original labels hits this group
by the [Haussler–Welzl ε-net theorem](https://doi.org/10.1007/BF02187876) (or its iid weighted version by the same double sampling argument). Ball traces have VC dimension at
most five by the paraboloid lift. Use an absolute sample size K
such that K iid draws from any such ν hit the group with probability
at least 1/2.

To avoid paying separately for the number of angular and radial
codes, take independent Poisson counts of mean p per label,
p=C₁ log(2L/θ)/b, keeping the distinct labels with positive counts.
For a fixed group one can thin these counts with probabilities
4b ν(x) to obtain a Poisson number of iid draws from ν, of mean
4bp. Below 2bp draws has probability exp(−Ω(bp)) or less, and
otherwise independent K-blocks give failure probability exp(−Ω(bp)).
The original sample misses some trace of this group with at most
the same bound up to constants. No simultaneous independent
thinnings are needed. Repair each failed group by ≤K labels. By
(2), choosing C₁ large makes expected repairs O(n/m), while the
initial expected cost is ≤np. This proves the L version of (1).

When all scales are allowed, tighten r,R to the smallest and
largest middle distances. The inner and outer conditions persist.
Comparing an inner label with the nearest and farthest middle
labels gives r≥s/2 and R≤2D. Thus L=O((2+log S)²), proving (1).

## 5. Consequences for unrestricted private apexes

Assume n distinct rational points in three dimensions with
O(log n) bits per coordinate, k between fixed positive multiples
of log n, open-ball traces of size k, and the overlap law of
[Note 112 §1](../../../notes/112_overlap_entropy.md), i.e. above
U=polylog(n) and b₀>1 is fixed. This law is available if the
transversal is ≥γn for fixed γ>0. It is a law on the traces, not
necessarily uniform.

**Corollary.** For each fixed ε>0 there are M and δ>0 such that
outside μ-mass n^(−δ), for **every** apex z in real three-space
simultaneously, all but εk hits are in at most M circular cones
of half-angle n^(−δ) at z. Count the apex itself as covered.
There is no restriction on a dictionary or the precision or
selection rule of z.

Indeed take 0<ε<1, m=⌈εk/10⌉, θ=n^(−a) with a sufficiently small
fixed a>0. Here S is polynomial in n, so the mass bound after
(3) excludes every qualifying trace outside a polynomially small
exception: the loss θ^(−2) is beaten by b₀^(⌈cm⌉). Fix any
remaining trace and any z. Let l be the m-th smallest distance,
u the m-th largest. Both are positive for large n. Between
T l/θ and θ u/T all but <m hits fit **one double cone** of
width θ, by nonqualification (nothing to prove if reversed).
Below l and above u discard <2m hits in total.

It remains to handle the two bands [l,T l/θ] and [θ u/T,u],
which also suffice when the central interval is reversed.
Use [inversion concentration](../c2-inversion-concentration/README.md)
with loss εk/10, giving M₀ and δ₀>0 uniformly on every patch,
apart from another polynomially small exceptional mass. Choose
a<δ₀/4 as well. For either band [v,Tv/θ] the patch of radius
Tv/θ centered at z is covered up to this loss by M₀ balls of radii
(Tv/θ)n^(−δ₀). On distances ≥v each such ball gives a cone of
half-angle O(T n^(−δ₀)/θ) by using one retained point as axis.
The losses together are <εk for large n. Reducing δ to absorb
constants proves the result with M=2M₀+2. The two exceptional
events were uniform before z was chosen.

In particular, any candidate hard short-bit 3D family for which
each trace has even one private apex resisting this conclusion
has transversal o(n). The [5D private comb](../c2-private-comb/README.md)
is not a counterexample, nor is its 3D projection with abstract
incidences. The direct theorem (1) works already at much larger
spreads and needs neither inversion concentration nor a dual law.
**Open:** a short-bit hard family concentrated on a few unresolved
directions is not ruled out. Neither general C2 nor the all-threshold
problem C1 is claimed solved.

See also [the all-scale near-circle theorem](circles.md) for a different obstruction with no spread or bit charge.

## Checks

Run `python3 -B check.py | diff -u CHECK.txt -` here. These integer
and rational controls test the geometry and the need for the outer
comparison, and include the lifted quartet and dyadic merge checks of [circles](circles.md). They do not test the asymptotic overlap law.
