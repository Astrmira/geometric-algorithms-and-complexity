# An order-independent test for planar fibers in an exact affine realization

Let p be prime, X=[0,q), J=[0,b) in F_p with q,b→∞ and qb≍p.
Test y=c+jx on all labels y,c∈F_p by halfspaces in R⁴. We allow
**arbitrary** placements and scores with no translation symmetry.
For the results below consider those x on which all p site points
are coplanar. This includes a 3D-ball embedding on every fiber
contained in a circle or a straight line, by the usual paraboloid
lift. The coplanarity condition is substantive; these results do
not exclude general affine or ball realizations.

The points of each such fiber must be distinct vertices of a
convex polygon, since each label can be singled out. Give them
the induced circular order, not necessarily their input order.
Two necessary conditions hold simultaneously:

1. **No ordered patch, even approximately.** The sum over planar
   fibers of their longest circularly monotone subsequence lengths
   (relative to increasing input labels) is o(qp). Moreover even
   approximate monotonicity is impossible on dense local rectangles
   in the sense of §2. This covers nearly ordered fibers that have
   very short exactly monotone subsequences.
2. **No spectral scrambling.** For every ε,δ>0 there is a fixed K
   such that, on all but ≤δq planar fibers, **every** circular arc A
   in that fiber has its indicator f(y)=1_A(y) satisfying

       Σ_{k outside Λ_K} |f̂(k)|² ≤ ε,
       Λ_K={k∈F_p : |hk|_p≤K for some 1≤h≤K}.

   Here |·|_p is least absolute residue and the Fourier coefficients
   use normalized counting measure. Together these exclude **all modular affine
   permutations**, with completely arbitrary multipliers per fiber,
   on any positive fraction of fibers. Uniformly random orders
   are excluded with high probability as well. This is a conclusion about **label order**, not an
   assumption of a small Fourier palette for the real scores.

## 1. Circular cuts become linear tests on the same query vectors

Take scores strictly positive on hits and strictly negative on
misses, achievable by perturbing each affine threshold slightly.
Write each query vector in homogeneous coordinates in R⁵. Restrict
it to the planar fiber as an affine function. Put the origin at the
crossing of the diagonals of any convex quadrilateral of its sites.
Every restricted score is negative there: one of the two diagonals
has both endpoints negative. Positively normalize to the form
a·z−1, z the planar site coordinate.

Choose one such dual point a per label. Each is strictly exposed
among the selected points by its own site z, since that dot product
exceeds 1 and all the others are below 1. The polygon of dual points
has the same cyclic order as the sites: its exposing directions are
radial directions of the primal polygon from an interior point, and
normal cones of vertices occur in boundary order. The same argument
works with just a subset of distinct labels.

Consequently any circular interval of six distinct labels read off
six queries can be strictly separated on those six query vectors by
a linear functional: separate the corresponding dual vertices by a
line and homogenize, undoing the positive normalizations.
For the full query roster an arc has a linear classifier making
errors on at most two labels. Choose one dual representative at
each boundary label and draw their connecting line. For **every**
other label any of its representatives is strictly on the required
side, by the same cyclic-order argument with those three labels
and further representatives as needed. Repeated boundary labels,
empty and full arcs are immediate. A linear functional on restricted
affine coefficients pulls back to a linear functional on the original
query vector.

## 2. Dense patches force a forbidden six-query circuit

Take a block x=x₀+u, 1≤u≤n, n→∞, and a common unwrapped vertical
interval of W consecutive labels with W≍nb and W≤p. Use local labels
y∈[0,W). Suppose a fixed positive fraction of these nW sites are
marked in planar fibers. On each fiber assume the marked labels
come in increasing input order up to circular rotation and reversal.
More generally allow that, in a suitable linearization and orientation
of the circular order, only comparisons with input separation **less
than** ηW may be wrong. For some fixed sufficiently small η>0
depending just on the positive fraction and comparison constants,
this is impossible.

Indeed use slopes j∈[0,b) and unwrapped intercepts c' from −nb to W.
The tested local label is y=c'+ju: this is implemented by a legal
global query after undoing the vertical-origin shift and subtracting
jx₀ from the intercept modulo p. Each marked site supplies b tests,
so Ω(bW) integer parameter pairs have Ω(n) marked columns.
Use the four-column selection of
[the vertical polynomial proof, §1](../c6-rank-five-vertical-polynomials/README.md)
on their tested column sets. This step uses no score regularity.
It gives four common u_i and Ω(bW) pairs marked at all four, and
six fixed integer pairs (U_l,V_l) such that the four orders of

    U_l+(u_i/n)V_l

contain every sign subset as a circular interval in some order.
The gaps are bounded below by a positive constant; all choices
are from a finite menu, using neighborhoods with compact closures.
Explicitly the original panel has intercepts (19,−4,2,13,−19,9),
slopes (−5,−17,−10,−13,3,10), and test coordinates
−21/4,−319/120,−81/920,123/104. A rational affine relocation into
the unit interval and common clearing of denominators preserves
the orders. As in the linked proof, positive-density tested sets
admit a finite menu by compactness of weak limits dominated by
Lebesgue measure and localization at positive density points.

For the error tolerance the scale matters. Choose R=floor(κb)
for fixed small κ>0. Split the retained parameter rectangle into
residue classes modulo (nR,R); at least one has positive relative
density. After division the side lengths are comparable to 1/κ.
Take κ sufficiently small that finite multidimensional Szemerédi
on this fixed large rectangle gives six retained pairs

    c'_l=c'₀+nR h U_l,    j_l=j₀+R h V_l,     h≥1 integer.

For the finite-grid deduction from density Hales–Jewett see §3
of the same linked proof. All constants precede η. The selected
label gaps at each test are at least a fixed fraction of nR,
hence of W, so taking η smaller preserves each required order.
At any one selected fiber the six labels are distinct, so the
queries are distinct even after reduction modulo p. By §1 every
sign pattern on these six query vectors is strictly separable.
A nonzero linear dependence in R⁵ contradicts this, by testing
its coefficient signs with arbitrary choices at zeros.

Taking the whole domain n=q,W=p gives the first assertion on
subsequences. The local version also excludes patches where the
marked circular ranks, after choosing cuts and orientation, differ
by o(p) from an increasing affine function whose slope times W
is bounded below by a fixed multiple of p.

## 3. Packing classifies the only possible surviving frequencies

For one arc chosen arbitrarily at each planar fiber write
G_x(j,c)=f_x(c+jx). By §1 it differs on at most 2/p of all
queries from a homogeneous linear classifier in R⁵. For each
fixed τ>0 the functions G_x can therefore be partitioned into
a bounded number of classes of pairwise disagreement ≤τ for
large p. For detail take a maximal τ/2-separated list of length
m. Their classifiers disagree pairwise on at least τ/4.
O_τ(log(2m)) random query positions separate all pairs with
positive probability by a union bound. Linear classifiers have
only O((1+log(2m))⁵) patterns there, by the hyperplane arrangement
bound (ties can be counted as faces), so m is bounded in terms
of τ. Assign each function to a neighboring list member.

Discard classes smaller than γq, with γ fixed small enough that
the total discarded size is ≤δq. If x,z belong to the same
remaining class, use the conditional expectation given c+jz.
Approximating G_x by any function of c+jz has squared error at
least the conditional variance, hence

    Σ_k |f̂_x(k)|² (1−|D_b(k(x−z)/p)|²) ≤ τ,

where D_b(t)=b^(−1) Σ_{j=0}^{b−1} exp(2πijt). This follows also
by orthogonal Fourier projection, since c+jz and j are independent
uniform labels and slopes.

If the average of |D_b|² over this class exceeds 1/2 at frequency k,
then Ω_γ(q) distinct z satisfy ||k(x−z)/p||≤C/b by the geometric
series bound, with ||·|| distance to nearest integer. Thus for
some 1≤h≤C_γ,

    ||hk/p|| ≤ C_γ/(qb).

For completeness two good z differ by h≤C_γ, giving step
θ=||hk/p||≤2C/b. In one residue class mod h there are Ω_γ(q)
good z. For θ>0 their unwrapped progression meets ≤3+qθ
translates of the interval [−C/b,C/b], each containing at most
1+2C/(bθ) steps. Comparing and absorbing O(1+q/b) proves the
claim, and θ=0 is immediate. Since qb≍p this puts k in Λ_K
for fixed K. Averaging the variance inequality now bounds the
outside energy by 2τ. Take τ<ε/2 and initially choose a
worst-outside-energy arc on each fiber: the packing constants
and K are independent of that choice.

In fact only o(q) fibers can be planar with cyclic order given by
a_x y+d_x mod p, even with arbitrary nonzero a_x varying by fiber.
Indeed each has a half-arc with Fourier magnitude tending to 1/π
at k=a_x. If there were Ω(q) such fibers, taking ε<1/π² and
sufficiently small δ forces Ω(q) multipliers into some fixed Λ_K.
Write h a_x=r mod p with 1≤h≤K, 1≤|r|≤K. On y=h t with integer
0≤t<p/(2K), both input and output are cyclically monotone up to
reversal. This contradicts §2.

For uniformly random orders a half-arc is a uniform subset of
size floor(p/2); every nonzero Fourier coefficient has expected
squared magnitude O(1/p) by sampling without replacement, whereas
nonconstant total energy tends to 1/4. This excludes random orders
on a fixed positive fraction with high probability. The two tests
do not prove that every sequence of orders is excluded.

Run python3 check.py for exact polar-arc and six-label controls.
