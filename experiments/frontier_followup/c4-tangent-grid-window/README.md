# C4: a flat-window criterion for the primal tangent grid

For axis-parallel ellipses write the horizontal and vertical semiaxes as

    (a,b) = (2^f(B), 2^B),          B in an interval I.

Assume f is concave with all secant slopes in [−1,1/2). There need
not be a uniform gap below 1/2. Define

    T = sup { length(J) : J ⊆ I is an interval, osc_J f ≤ 1 }.

Thus T measures how long, on a log scale, the vertical axis can change
while the horizontal axis stays within a factor of two. All logarithms
in this note are base two.

**Theorem.** Let d* be the largest attainable depth (or infinity)
of the transposed tangent grid defined below. Then

    1 + d* = Θ(1 + log(1+T)).

For the actual **primal strong nets**, let P(R) be the worst minimum
number of input points needed to hit every translate of the given
shapes containing at least a 1/R fraction of the finite input, R≥2.
Then

    P(R) = Ω(R [1 + min{log R, log(1+T)}]).

In particular P(R) = Θ(R log R) if T is infinite. This **last
sufficient condition and the lower bound need no concavity or slope
assumption**. All constants are absolute. Use open or closed ellipses;
the lower witnesses have strict signs and strict heaviness.

* A strictly increasing horizontal axis need not lose the logarithm.
  For example, let b≥1 and a=(1+log b)^(1/4). Both axes are strictly
  increasing and unbounded, and T=∞. Even for a=1+log b the sufficient
  condition applies. These are single prescribed laws, not a separate
  choice of scale made for each data set at one fixed ratio.
* For a=b^κ, −1≤κ<1/2, κ≠0, on the whole positive ray (or b≥1),
  T=1/|κ|. Thus the depth plus one is Θ(1+log(1/|κ|)), even with
  **arbitrary orders** of rows and columns. The constant-axis κ=0
  instead gives unbounded depth. For the notation of
  [the global power-law note](../c4-global-power-transition/README.md),
  after swapping axes take κ=(|λ|−1)/(|λ|+1), 0≤|λ|<3.
  Combining the two lower bounds gives, uniformly in these slopes,

      P(R) = Ω(R [1 + log(1+log R) + min{log R, log(1+1/|κ|)}]).

  In particular detuning |κ|≤R^(−c) for any fixed c>0 still gives
  Θ_c(R log R). The upper bound here is the ordinary VC theorem
  (ellipses lift to halfspaces in four dimensions).

**The converse concerns the drawing, not all nets.** For example,
equal area (κ=−1) cannot draw this table in unbounded depth in the
model below. Its unrestricted primal net gap remains. This is also
not the untransposed product-grid bound of the global power-law note:
here the **ellipses are cells** and the **data points are blocks**.
The older [axis-parallel ellipse and ball preprint](https://arxiv.org/abs/2612.15139)
and [Pach–Tardos §2](https://users.renyi.hu/~pach/publications/EpsilonNetAMS041311.pdf#page=5)
are background. The logarithmic tangent construction at κ=0 comes
from [36x §§2–5](../../../notes/36x_multiscale_triangle_packing.md).
The main new issue is necessity of a flat window despite the freedom
in assigning data sites and ordering the row scales.

## 1. Model and reduction to actual strong nets

Take N=2^d, columns s and rows t from 0 to N−1. At row level j=0,…,d
partition into aligned blocks of width 2^(d−j) and height 2^j. Label
those whose column and row block numbers are both even, counting from
zero. For each label choose **any** data point (X,Y). The query at
cell (s,t) has center (x_s,b_t), semiaxes (a_t,b_t) from I; thus
every query has the same bottom tangent. The column positions x_s
and row parameters B_t=log b_t are arbitrary. Require that this point
is included precisely by cells in its labeled block. The comparison
convention (open or closed) is uniform for the table. Depth zero is
allowed. No bound is imposed on numerical precision. One may of course
apply common translations. Arbitrary two-dimensional center tables,
or shape choices varying across one row, are not covered.

For d≥1 there are M=(d+3)N/4 labels. Fewer than M/2 purchased labels
leave a cell avoiding the purchases and containing more than M/N
labels. Indeed, as in 36x, round both block indices down to even to
get a representative. Mark blocks of matching index parities if its
representative is unbought and of opposite parities otherwise. Moving
from larger j to smaller j, each switch with inputs (2u+e,v) and
outputs (u,2v+h), e,h=0,1, has exactly one marked input and one
marked output. Joining them gives N/2 paths. The nested blocks on
a path specify a cell encountering no purchased label; the average
number of unbought labels exceeds M/N. Place floor(R/N) sufficiently
distant copies for N≤R. The threshold is ≤M/N, so the lower cost
is Ω(R(1+d)). Smaller depths use separated singleton tests for Ω(R)
with the number of singletons strictly less than R.

## 2. Sufficiency, with arbitrary variation inside the window

Suppose a window of length ≥192·3^d is available, d≥1. Independent
common choices of horizontal and vertical units let us use 1≤a_t≤2
and the following vertical exponents starting at zero. Endpoint
issues are immaterial since the required span is strictly smaller
than the stated length. Put G_j=192·3^j, B_0=x_0=0 and, for 1≤l<N,

    B_l−B_{l−1}=G_h,      x_l−x_{l−1}=2^(−G_{d−h}/3),
    h = the 2-adic valuation of l.

At level j write [u,v]×[w,z] for inclusive column and row indices.
Put G=G_j, H=3G/4 and C=B_z−B_w=192(3^j−2^j)<G (sum the internal
gaps by valuation). This formula at j=d gives the required total
span. Use the data point

    Y=2^(B_w−H),     ρ=2^(−(H+C)/2−3),     X=x_u−ρ.

Each external column gap is at least 2^(−G/3). The internal width is
at most Σ_{k≥0} 2^k 2^(−G·3^k) ≤ 2^(1−G) ≤ ρ; indeed there are 2^k
internal steps at valuation d−j−1−k when this is nonnegative.
Every outside row boundary gap in B is at least G. Consequently
|x_s−X| ranges from ρ to 2ρ in the block, is ≥ρ everywhere, and
is at least 2^(−G/3)−ρ at external columns.

At row t set h=Y/b_t. Membership is tested by

    (x_s−X)² < a_t² h(2−h).

Inside the row block, 2^(−H−C)≤h≤2^(−H). The horizontal half-chord
is at least 8ρ and at most 2√2·2^(−3G/8)<2^(−G/3)−ρ, using G≥192.
Below the block h≥2^(G−H)>2. Above it, h≤2^(−H−C−G), making the
half-chord strictly less than ρ. This proves all signs, even for
the unlabeled blocks. Distinct block traces ensure distinct sites.
Choosing d with 192·3^d<T and 2^d≤R proves both lower assertions
with §1. In particular one does not need to be able to set a_t
to the same value in different rows.

## 3. The converse: packing small column chords into one large chord

For a drawing of positive depth, all x_s are distinct, and so are
the B_t. Indeed each pair of different indices differs at some bit;
the level with that bit as block parity distinguishes the two using
an even block in the other dimension. Relabel **ranks** in increasing
order of B, from 0 to N−1, now writing B_i for the exponent at rank i.
Define

    K(B)=B−2f(B),        K_i=K(B_i).

K is convex with all secants in (0,3]. At a label height Y>0 the
squared horizontal half-chord at B equals

    L²(B,Y) = Y 2^(−K(B)) (2−Y 2^(−B)),         b≥Y/2.             (1)

Its logarithm on the positive domain is concave: the last log factor
has strictly decreasing derivative Y/(2b−Y). For a fixed included
column the accepted rows therefore form an interval of ranks. This
also holds for zero horizontal offset, including a possible closed
endpoint. A closed label with Y=0 would select either every row at
its matching column, or none. Thus for j<d every even row block is
a contiguous interval of ranks and each label for it has Y>0. Their
order can be completely unrelated to their block numbers.

Write c(v)=2v/(1+v). If rank w−1 is excluded but the next rank w is
included in a fixed column, then

    Y ≥ c(v) b_{w−1}

for any positive lower bound v on the slopes of K to the right of
B_{w−1}. Otherwise (1) is strictly decreasing there. Similarly,
inclusion at r but exclusion at r+1 forces Y≤c(v) b_{r+1} for
any upper bound v on slopes to the left of B_{r+1}: otherwise (1)
is strictly increasing up to that rank wherever positive. If the
endpoint has L=0, the same conclusions follow by continuity and
the domain b≥Y/2. In particular c(3)=3/2 always works for the latter.

Fix m=10 and m≤j<d. Choose any even j-row block [w,z] in ranks
with w>0 and any even (j−m)-row block [q,r]. They need not overlap.
Take a fixed even horizontal block at level j−m, of physical column
span D. Its label for [q,r] must span these columns at rank r, so

    D² ≤ 8 Y_parent 2^(−K_r),       Y_parent ≤ 2 b_q.                (2)

The subscript refers only to containment along the column axis.
Let c_L=c(v) be a positive lower factor valid at w−1 and farther
right. We claim

    D² ≥ (126²/8) c_L b_{w−1} 2^(−K_z).                            (3)

If b_z≥(9/8)b_w, use the whole j-block and rank z. Every child
label has Y≤2b_w, so 2−Y/b_z≥2/9. Otherwise use the physically
earlier of the two even (j−2)-row blocks inside this j-block. At its
last rank t the following rank still lies in [w,z]. Hence
Y≤(3/2)b_{t+1}≤(27/16)b_w, so 2−Y/b_t≥5/16. In either case every
such label has Y≥c_L b_{w−1}, and K_t≤K_z. Its half-chord at the
chosen rank is therefore at least

    L₀ = sqrt(c_L b_{w−1} 2^(−K_z)/8).

There are at least 2^(m−3)=128 even horizontal blocks at the chosen
child level inside the fixed horizontal block. Select one column
from each of 128 of them, ordered physically. For each interior one
the associated child chord includes its column center and excludes
both neighbors, so the distance between its neighbors is at least
2L₀. Summing gives 2D≥126·2L₀, proving (3). This is the reason no
monotonicity in column order is required.

Two consequences will be used:

* When the slopes of f are ≤1/4, c_L=2/3 works. By (2),(3) and
  126²/192>2^6,

      B_{w−1}−K_z+6 ≤ B_q−K_r.                                   (4)

* More generally use any admissible c_L above. Since 126²/64>2^7,

      B_{w−1}−K_z+7 ≤ B_q−K_r + log(2/c_L).                       (5)

  If r+1 exists and the upper factor at r+1 is ≤c_L, the right
  side of (5) may also be replaced by B_{r+1}−K_r, using this
  upper bound on Y_parent in (2).

## 4. Three estimates from the chord comparison

### Bounded span

Assume slopes of f are ≤1/4. At j=m call the even row blocks fine;
the allowed parents in (4) are the even singletons. Let p and p'
be the smallest and largest ranks of even singletons. Every fine
block contains 2^(m−1) such singletons. Thus for each fine block
except the first and last in physical order we have p≤w−1≤z≤p'.
Choose as singleton parent whichever of p,p' minimizes f. Concavity
gives f(B_{w−1}) at least this minimum, so (4) forces

    3(B_z−B_{w−1}) ≥ K_z−K_{w−1} ≥ 6.

These intervals have disjoint interiors. Hence for total B-span S,
2^(d−m−1)≤2+S/2 when d>m. Thus d=O(1+log(1+S)).

### Slopes bounded away from zero

Suppose either all secants of f are ≥η or all are ≤−η, where
0<η≤1/4. We show d=O(1+log(1/η)) in both cases. Choose the least j
with

    H = 2^(j−2m−1) ≥ 1+8/η.

If d≥j+3 there are at least four even j-row blocks in physical
order. Choose [w,z] to be the second or third and [q,r] an even
(j−m)-row block inside the other. The latter contains H entire
fine blocks (there may be other ranks as well). All fine blocks
in the second or third large block are interior ones, with at least
two fine blocks before them and one after. The next two arguments
make this configuration impossible.

**Decreasing f.** Put C_i=B_{p'}−B_i at ranks i≤p'. For any
interior fine block [u,v], using p' as singleton parent gives

    3(C_{u−1}−C_v) ≥ K_v−K_{u−1} ≥ 2η C_{u−1}+6.

Consequently C_{u−1}≥(1+2η/3)C_v. Use [q,r] inside the second
large block and [w,z] the third. Iteration across the H fine blocks
gives C_q≥6C_r. But (4), after subtracting B_{p'}−K_{p'}, implies

    −C_{w−1}+6 ≤ −C_q + 3C_r,

using K_z≤K_{p'} and K_{p'}−K_r≤3C_r. This is impossible because
C_{w−1}≤C_r.

**Increasing f, even with no uniform gap below 1/2.** Write
X_i=B_i−B_p and V_i=K_i−K_p for i≥p. For any rank l>p with a
following rank let δ_l be the right derivative of K at B_l. Then
0<δ_l<1, by convexity, the earlier strict positive secant and the
slope bound on f. In particular V_l≤δ_l X_l. Write

    ρ_l = log(2/c(δ_l)) = log(1+1/δ_l)
         ≤ 1+(1−δ_l)/δ_l.                                      (6)

For any fine block [u,v] after the first use l=u−1 and the singleton
p as parent in (5). We have p+1≤l, so the left slopes at B_{p+1}
are at most δ_l. Both versions of (5) apply:

    V_v ≥ X_l + 7 − min{ρ_l,X_{p+1}} ≥ 7.                       (7)

After the first two fine blocks, V_l≥7, so δ_l X_l≥7. By (6),(7)

    ρ_l ≤ 1+(1−δ_l)X_l/7 ≤ 2X_l/7,
    V_v ≥ (6/7)X_l,
    V_v−V_l ≥ (6/7)(1−δ_l)X_l + 6 ≥ η X_l.

The last inequality uses δ_l≤1−2η. Since K has slope at most one,
X_v≥(1+η)X_l. Thus even a very flat K causes no loss of constants:
the initial bound in (7) pays for the small factor c(δ_l).

Use [w,z] the second large block and [q,r] inside the third.
Across its H fine blocks this gives

    V_r ≥ (6/7)(1+η)^(H−1) X_q ≥ 4 X_q.

At l=w−1 we again have V_l≥7, so ρ_l≤2X_l/7. For the coarse
comparison (5) now reads

    X_l−V_z + 7 ≤ X_q−V_r + ρ_l.

The left side exceeds −X_q because z<q and V_z≤X_z. The right
side is below −2X_q. This is the desired contradiction, completing
both separated-slope estimates.

## 5. Extraction and conclusion

Let T<∞. Put η=1/(4(1+T)). By concavity split I into at most
three consecutive intervals: secants ≥η, secants in [−η,η], and
secants ≤−η, respectively. One can use the monotone one-sided
derivatives, joining the endpoints by continuity and assigning shared
endpoints to either adjacent piece. Empty pieces are allowed. The
middle interval has length at most T, since a subinterval just longer
than T would still have oscillation ≤1.

If d≥3, take the four even row blocks at j=d−3. Each occupies
a rank interval, so at most two are split by these cuts. Any intact
one gives a table of depth d−3 for just one of the three pieces:
retain this row block in its original index order and columns
0,8,16,…,N−8. At every smaller row level the block parities agree
because the original row block number was even, and taking every
eighth column divides each original width by eight. This recovers
exactly the required labeled traces. Apply the bounded-span estimate
to the middle piece or the separated-slope estimates to the ends.
This proves d=O(1+log(1+T)) and finishes the theorem.

## Replay

Run `python3 -B check.py | diff -u CHECK.txt -` from this directory.
The script checks the full squared chord inequalities for every block
and cell through depth five by integer arithmetic, at both endpoints
of the allowed horizontal window. A deliberately out-of-window
power law is a control on the very same coordinates, not an optimized
drawing. Randomized tree reorderings with fixed seed test the rank
extraction bookkeeping, and rational comparisons test the constants.
These checks are not a formalization or an exhaustive upper-bound
search; the proof for arbitrary real data is above.
