# Hidden transverse scales in short-coordinate ball traces

**Point selection, one threshold.** Let P consist of n distinct rational
points in three dimensions with at most B bits per coordinate numerator
or denominator (B≥1). Fix any nonempty dictionary of K real functions

    Y(p) = a + w·p + h ‖p‖².

The dictionary may depend on P, and there is **no height, separation
or conditioning assumption on the coefficients**. Use any integer
1≤m≤n. Put T=4096. We consider open-ball traces I on P. Their centers
and radii need not be rational.

**Candidate theorem.** There is a set of

    O((n/m) log(2+BK))                                                (1)

original points such that **every trace missed** satisfies the
following simultaneously for **every** apex z in real three-space,
every Y in the dictionary and every real b. Write ρ=‖p−z‖ and
y=|Y(p)−b|. On the hits of positive radius, except for at most
4(m−1) hits and at most **two radial bands** [u,T³u], u>0, we have

    M(ρ)/T ≤ y ≤ T M(ρ),        M(ρ)=max{c₀,c₁ρ,c₂ρ²}.               (2)

The three nonnegative coefficients, exceptional labels and bands
may depend on I,z,Y,b. Zero coefficients and M identically zero are
allowed. The apexes z and offsets b are private, not a dictionary.
The same net works for any size of trace, with the stated **absolute**
exception budget. With B=O(log n), K=polylog(n), m=Θ(log n), the
cost is O(n log log n/log n). It remains o(n) for B,K=n^o(1).

This is a necessary structure result, not a bound of (1) on the cost of
hitting **all** size-m traces. Bands can contain many points. It does
not resolve free C2 or arbitrary-threshold C1. The
[private cone result](../c2-private-cones/README.md) can force one
very narrow angular axis between radial tails; (2) also tests much
smaller secondary coordinates which may already be hidden inside that
axis. For example, an extended comb with y comparable to ρ^(3/2) is
detected even when its visible directions are extremely concentrated.
No smooth support or common curve for the sites is assumed.

## 1. A four-way obstruction

Consider traces for which some z,Y,b and **positive** r,Q,s give at
least m hits of each of four types. The magnitudes are

    1,         ρ/r,         ρ²/Q,         y/s.                         (3)

Type j means its magnitude is at least T times every other magnitude.
In particular the four types are disjoint. We first prove (1) for
hitting all these traces. The type order along the radii is unrestricted.
Fix one certificate and m hits per type per qualifying trace.
If m=1 take all labels; henceforth m≥2.

### A dyadic count that allows arbitrary real coefficients

For fixed Y the nonzero numbers |Y(p)−Y(p')| occupy O(B) dyadic
bins [2^j,2^(j+1)). To see this, the corresponding row vectors

    (p−p', ‖p‖²−‖p'‖²)

have four rational entries of O(B) bits. In the span of at most four
independent such rows any further row has coefficients bounded by
2^(C B), by a nonsingular minor and Cramer's rule, for absolute C.
Choose occupied bins greedily in increasing order, skipping the next
(C+6)B bins at each choice. One row per chosen bin must be independent:
its absolute evaluation on (w,h) exceeds 4·2^(C B) times the largest
earlier one. There are at most four choices. This counts bins, **not**
the interval between their extreme exponents.

Let D and d be the sample diameter and minimum spacing. Constant-type
hits have ρ≤min(r/T,√(Q/T)), including at least two labels. Comparing
one of them with a type-1 hit (magnitude ρ/r) gives
dT/2≤r≤D/(T−1/T); comparison with a quadratic-type hit similarly
bounds √Q between d√T/2 and D/(√T−1/√T). Thus z is within D of a
label and log(D/d)=O(B). There are O(B) dyadic bins each for r,Q.

Increase s, preserving all marked types, to

    min over selected y-type p of  y / (T max{1,ρ/r,ρ²/Q}).

At an attaining label the denominator lies between T and
T·2^O(B) since ρ≤2D. Its y differs from the absolute Y-difference
to any selected constant-type label by at most s/T, while y≥Ts.
By the preceding bin count there are O(B²) possible dyadic bins for
the new s. No bit cost for b or z has entered.

### Common coordinates and grouping

Let r₀,Q₀,s₀ be the dyadic lower endpoints for r,Q,s. On a cubic grid
of mesh min(r₀,floor₂(√Q₀))/128 (dyadic round-down) round z down
to O, and round b down to b₀
with mesh s₀/128. For fixed Y and bins there are O(n/m) possible
pairs (O,b₀): each is compatible with m constant-type labels, and
given any such p there are O(1) options, since ‖p−z‖≤min(r/T,√(Q/T))
and |Y(p)−b|≤s/T.

Among the ρ/r-type labels choose one coordinate j and sign carrying
at least m/6 labels with that signed coordinate of p−z at least ρ/2.
Keep the majority sign of Y(p)−b on y-type labels. Keep
l=⌈m/6⌉ labels per type respecting these choices; denote their
union by U_I. Record Y, the bins, O,b₀,j and the two signs. The
number of groups is O(K B⁴ n/m). In the common function list

    1,  (p_j−O_j)/r₀,  ‖p−O‖²/Q₀,  (Y(p)−b₀)/s₀                    (4)

each retained row has its designated entry of fixed sign and
absolute value **more than eight times** each other absolute entry.
Indeed the absolute linear and final entries are at most twice the
corresponding magnitudes of (3) plus 1/32. For the quadratic entry
use the same statement for its square root relative to ρ/√Q.
A winning linear entry has magnitude at least ρ/(2r)−1/32,
a winning final entry at least y/s−1/32 and a winning quadratic entry
at least (ρ/√Q−1/32)². For instance with largest nonconstant
magnitude L≥T, the losing quadratic entry is ≤(2√(L/T)+1/32)²;
for a winning constant it is ≤(2/√T+1/32)². These inequalities
also preserve the designated signs.

### Cancel the last coefficient

The four functions in (4) are independent: a nonzero relation
fails at a row designated for a coefficient of maximum magnitude.
Extend them by one function to a basis of the five-dimensional
space spanned by 1,p₁,p₂,p₃,‖p‖². This is on ambient space, with
one extension per group; no condition number is used. Write each
ball's positive-inside slack in this basis. Further group by sign
of the fifth coefficient, dividing the slack by its absolute value
when nonzero. Thus the difference H of two normalized slacks in
one group is in the span of (4), also in the zero group.

For traces I,J within that group we have

    |U_I ∩ J| ≥ l    or    |U_J ∩ I| ≥ l.                             (5)

Otherwise each of the four types has an exclusive retained label
on **both** sides. H must be positive on I-exclusive and negative
on J-exclusive labels. It cannot vanish identically. Choose a
maximum-absolute coefficient of H. At both exclusive labels of
its type the corresponding term strictly dominates the sum of
the other three, with the same sign. Contradiction.

For completeness, (5) gives the desired sample-sized charge even
when traces are much larger than m. In a group let M_IJ be
|U_I∩J|/(4l). For any probability p on columns, pᵀMp≥1/8 by (5),
so some row gives expected payoff ≥1/8. Finite minimax gives a
mixture ν of the uniform laws on U_I with ν(J)≥1/8 for every J
in the group, and maximum atom ≤1/(4l). A fixed number of iid
draws from ν hits the entire group with probability at least 1/2
by the bounded-VC ε-net theorem (the affine lift gives VC dimension
at most five). Thus there is also a constant-size repair per group.

Take independent Poisson counts of mean C log(2+BK)/l at every
label. For any one group thin with retention probabilities
4lν(p); the retained draws have law ν with Poisson total of
mean 4C log(2+BK). By a lower tail bound and independent blocks
of the constant size just used, the original sample fails for
that group with probability O((2+BK)^(-6)) for sufficiently large
absolute C. No joint independence of thinnings is needed. The
expected cost of the sample and all repairs satisfies (1).
This uses the [single-sample argument](../c2-private-cones/README.md#4-hitting-all-groups-with-one-sample).

## 2. From absence of the four types to a single envelope

Fix a missed trace and z,Y,b; discard the possible apex hit. The
following argument is purely numerical. Sort remaining labels by
positive ρ. Try to take the first m, discard from further selection
all radii ≤T³ times the last of these m, and repeat, for three
bundles. If a step fails, all labels are covered by at most two
bands [u,T³u] and 3(m−1) exceptions: at each successful step use
the last selected radius for u and charge at most m−1 earlier
labels; at failure fewer than m remain.

Otherwise put y'=max(y,ε) for ε>0. Consider positive triples of
weights a₀,a₁,a₂ such that in the four magnitudes

    a₀,       a₁ρ,       a₂ρ²,       y'                               (6)

each of the first three wins by a factor ≥T on at least m labels.
There is a feasible triple. If u,v are the largest radii of the
first two bundles, take a₀/a₁=Tu and a₁/a₂=Tv. This gives the
required wins among the three monomials on the respective bundles,
and multiplying all three weights sufficiently covers y' there.

The feasible set is closed under componentwise minimum: for each
coordinate take witnesses from the triple supplying its smaller
value; competitors only decreased. Inside the box below an initial
feasible triple it is compact, since each winning weight is bounded
away from zero by the positive floor and the finitely many radii.
Taking the minimum of three coordinate minimizers gives a least
triple. At this triple each monomial wins by a factor **strictly
greater than** T on at most m−1 labels. Otherwise decrease just
its weight slightly, keeping m strict wins and not hurting any
other monomial's wins. Also y' cannot win by a factor ≥T on m
labels: a₀≥Tε, so a y' winner has y'=y. Replacing y' by y preserves
all other designated wins. Dividing by a₀ would give (3), with
r=a₀/a₁, Q=a₀/a₂, s=a₀, contradicting the net.

Thus, except on ≤4(m−1) labels, the largest magnitude in (6) is
at most T times the runner-up. Away from the two bands

    [a₀/(Ta₁), T a₀/a₁],     [a₁/(Ta₂), T a₁/a₂],

the largest monomial exceeds each other monomial by a factor >T.
Indeed a middle-monomial win at some radius u gives
a₀/a₁≤u/T<Tu≤a₁/a₂. Thus outside those bands either both
adjacent ratios favor the lower power by >T, both favor the higher
by >T, or the middle beats both neighbors by >T.
Each band can be enlarged to ratio T³. Consequently (2) holds
for y' with these weights off the exceptions and bands.

Send ε to zero. The initial feasible weights can be bounded
uniformly for ε≤1. Pass to a subsequence where the least weights
converge, the exception labels are fixed, and the bands cover
fixed subsets of labels (there are finitely many). Retain any
one such choice of the bands. Closed inequalities give (2) even
if one or more limiting weights vanish.

## 3. Consequences and scope

* If Y is a coordinate or linear projection, the test concerns
  distance to a plane of prescribed normal but **arbitrary offset**.
  For Y=‖p−v‖² it tests the absolute residual to a sphere about v,
  not distance to its surface. The dictionary can include wildly
  ill-conditioned coefficients. It is not a free private choice
  of normal or sphere center.
* Suppose a positive-radius sublist obeys C^(-1) d ρ^β ≤ y ≤ C d ρ^β with
  C≥1,d>0, β∉{0,1,2}. Write g=min_j |β−j| for j=0,1,2.
  At a nonexceptional hit where monomial j wins, ρ^(β−j)
  lies between c_j/(TCd) and TC c_j/d. Hence on every missed trace
  the sublist fits, except for ≤4(m−1) hits, in at most **five**
  radial bands of ratio max{T³,(TC)^(2/g)}. Any trace resisting
  this conclusion for even one choice of the parameters is hit.
  In particular the factor and exponent may vary with the trace.
* At k=Θ(log n), if a dual law satisfies the exponential overlap
  tail of [Note 112 §1](../../../notes/112_overlap_entropy.md), take
  m=⌈εk⌉ with fixed ε>0 and B,K=n^o(1). Outside probability
  n^(−Ω(1)), (2) holds simultaneously as stated. Indeed a failure
  supplies a four-type certificate. By (5) compare to one fixed
  trace in each of O(K B⁴ n/m) groups at threshold l and sum the
  tail bounds. This conclusion is about the dual law, not uniform
  counting of arbitrary witnesses.

Run `python3 -B check.py | diff -u CHECK.txt -` for exact finite
controls. These are not a formal proof of the sampling argument
or the asymptotic statements.
