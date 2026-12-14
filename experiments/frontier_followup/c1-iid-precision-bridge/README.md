# Finite entropy, rare iid windows and the logarithmic-bit problem

This gives a new equivalence between two different questions:
how quickly atypical iid blocks can force large ball nets, and how
many coordinate bits are needed for **any** extremal ball instance.
It also closes the finite-entropy endpoint of
[iid log moments](../c1-iid-log-moments/README.md) in dimensions ≥4
and in part of the three-dimensional range (see §6).

Throughout, d≥3 is fixed, all open Euclidean balls are allowed, and
a net must be chosen from the sample. The iid law has compact support
and a Lebesgue density f satisfying only

    ∫ f ln⁺ f < ∞.

Write L=ln N. In N consecutive terms starting at any of the offsets
0,...,S(N), one may delete an arbitrary subset. For 1≤k≤N let τ be the
minimum net size for balls containing ≥k survivors (zero if there
are fewer than k survivors). Put

    g=kτ/N,    T=min{k,1+ln(N/k)},    b=ln(S+1)/N.

## Results

1. Almost surely eventually, simultaneously in all offsets, k and
   deletion masks,

       g = O_{d,f}( min{T, 1 + bT / ln(e+bT)} ).                 (1)

   The logarithm in the denominator improves the previous finite
   entropy bound. No positive extra power of the log moment is used.

2. Here is a sharpness criterion in terms of **free** finite data.
   Let F(x) be positive, nondecreasing, tending to infinity, with
   F(x)≤x and F(2x)=O(F(x)) for large x. Set

       S(N)=floor(exp(N F(L)/L)),     G=F(L)/ln(e+F(L)).

   Thus (1) gives O(G) at all thresholds. The following are equivalent:

   * **Precision.** For some fixed A≥0 there exist arbitrarily large
     n-point rational samples with O(ln n · F(ln n)^A) bits per
     numerator and denominator and with τ≥c n at a threshold
     k₀=Θ(ln n), c>0 independent of n.
   * **Attainment.** For some such density, with positive probability
     infinitely often a permitted block has g≥c' G at some k, even
     allowing arbitrary deletions.
   * **Prescribed thresholds.** For every prescribed k(N) with
     T=Ω(L) there are such a density and a deterministic subsequence
     on which almost surely eventually some permitted block has
     g≥c'' G at that k, **without** deletions.

   The constants and density may depend on F and the prescribed
   sequence. Precision here is subsequential; no prescribed table
   of incidences is required. Realizing the witnessing queries with
   the same order of bits follows by
   [short queries](../ball-thresholds-and-precision/C2.md).

3. In particular, **logarithmic-bit extremizers along an unbounded
   sequence of sizes exist iff attainment holds for every such F**.
   In this equivalence one may even restrict F to arbitrarily slowly
   growing step functions with F(2x)/F(x)→1, and for each F test only
   k=ceil(√N) without deletions. For d=3 this connects to the
   subsequential version of [C2](../../../notes/132_research_frontiers.md#c2);
   it does not decide that question. We make no claim of equivalence
   to demanding the finite examples at every size.

For d≥4, [Note 68 §§2,5](../../../notes/68_spread_ball_nets.md) supplies
the logarithmic-bit examples, so the full O(G) envelope is attained.
For d=3, [Note 48](../../../notes/48_short_integer_ball_grid.md) supplies
O(ln² n) bits, so attainment follows whenever F(x)≥x^a for some
constant a>0. For example at b≈L^(−1/2), g has sharp worst-case
subsequential order √L/ln L even with just finite entropy. At
F(x)=ln x, attainment in d=3 would require examples with
O(ln n · (ln ln n)^A) bits, not just the known square-log construction.
This does not give simultaneous full-log hard thresholds on one sample.

## 1. Upper bound and a truncation with uniform constants

By a similarity put the support in the unit cube. Use dyadic cubes
of the smallest depth with M≥n/k cells, for each k≤n≤N. Write p
for their true probabilities. For any n-subset of the observations
write q for its empirical cell proportions. With probability one
eventually, over all blocks, masks and grids of this form,

    n D(q||p) ≤ C_d N + 2Nb.                                   (2)

Indeed the number of types is ≤2^(n+M), M≤2^d N, and each type
has probability ≤exp(−nD) for a fixed subset, by comparison with
the same type under q. Sum over ≤2^N subsets, thresholds and starts.
No random subset is conditioned to have iid entries.

For an observation X let Y be ln⁺ f(X) and let Y* be the supremum of
ln⁺(M p_cell(X)) over **all** dyadic depths. The maximal disjoint
dyadic cells of average density >exp(t) have at least half their
mass on f>exp(t)/2. Consequently

    P(Y*>t) ≤ 2P(Y>t−ln 2)   for t>ln 2,

so E Y* is finite. Also P(Y*>t and Y≤u)≤exp(u−t) for t>u≥0:
the union of those maximal cells has volume ≤exp(−t).

On any chosen subcloud pay first for all points whose log cell
density exceeds k on any of the grids for this k. Define
Z=min(k, maximum log-positive cell density on these grids).
Then Z≤min(Y*, C_d T), and the paid points cost at most ΣZ/N
in g, summing over the subcloud. On the remaining n≥k observations
use [Note 67, Theorem 1](../../../notes/67_entropy_ball_nets.md) at
n/k and D(q||uniform)≤D(q||p)+ΣZ/n. Thus by (2) the total cost is

    g ≤ C_d(1+b+ΣZ/N).                                          (3)

If fewer than k remain the first payment alone suffices.

For W bounded between 0 and V with E W≤H, the chord bound gives
ln E exp(tW)≤H(exp(tV)−1)/V. Take t=ln(e+bV)/V, with H≥1
fixed and 1≤V≤C_d(1+L). Summing over all N original draws gives

    average W ≤ C_H (1+bV)/ln(e+bV)                            (4)

except with probability ≤exp(−2N/V−2Nb) per block and choice of W.
This is summable after union over starts and polynomially many choices
at each N. Apply to Z with V=C_d T. For b≤ln(eT), the term b in
(3) is absorbed since ln(e+bT)=O(T); for larger b the trivial O(T)
bound suffices. That bound follows from taking all survivors or a
VC net. This proves (1).

We will need (3) with the subcloud chosen among Y≤u, u=δL for a
fixed small δ>0. Its sum is bounded by the sum on all N draws of
min(Y*,2u) plus C_d(1+L) times the count of Y*>2u and Y≤u.
The latter event has probability ≤exp(−u); apply (4) to its
indicator times C_d(1+L) with t instead set to u/(2 C_d(1+L))
in the chord argument. Equivalently, Chernoff at tilt u/2 on the
indicator gives count/N ≤ 6(b+1/L)/u eventually, uniformly over
blocks (the log mgf is ≤exp(−u/2)). Hence in the F regime the
low-density part, at **any** threshold, costs

    ≤ C_{d,f} δ G + o_δ(G)                                    (5)

in the original normalization. Indeed apply (4) with V=2δL,
ln(e+2δF)~ln(e+F), and b≤1+o(1). The leading constant in (5)
is independent of δ.

## 2. A robust precision lemma for adaptively trimmed iid samples

Fix y≥L. From the observations with Y≤y one can remove at most
ceil(N/L) points so that **every ball trace** on the rest is preserved
under rounding the coordinates to O_d(y) bits. This holds almost
surely eventually over all the permitted blocks in the F regime,
for any prescribed y=y(N). In particular it then holds on all
further restrictions, including restrictions chosen using the data.

Here is the proof. Set ε=exp(−C_d y) with a sufficiently large
constant. Process the block in order, ignoring Y>y. Reject a new
point if

* it is within ε of the affine span of any 1 through d previously
  accepted points, or
* for the sphere through any d+1 previously accepted points its
  absolute squared-distance power is at most ε.

The first test guarantees affine independence as required for the
second. In the unit cube each forbidden affine tube has volume
O_d(ε); every power slab has volume O_d(√ε), by slicing in just one
coordinate (a monic quadratic, with unrestricted linear term).
Thus conditional rejection probability on a fresh original draw is
≤C'_d N^(d+1) exp(y) √ε ≤exp(−10L). No conditioning on Y≤y is
needed. A union over specified rejection positions costs ≤2^N;
the chance of ≥ceil(N/L) rejections is ≤exp(−9N), summable even
over these starts.

Every affine determinant on d+1 accepted points has magnitude
≥ε^d by successive distances. Every determinant on d+2 lifted rows
(x,1,||x||²) has magnitude ≥ε^(d+1): subtract the affine equation
of the first d+1 points' sphere from the last column. Include also
the fixed row (0,...,0,−1); maximal determinants using it are
the affine ones up to sign. On a bounded cube the determinants are
uniformly Lipschitz for fixed d, so rounding at mesh ε^(d+2)
or finer preserves all their signs throughout the straight homotopy
(use a dyadic mesh). For fewer than d+1 points, the same distance
argument using simplex volumes preserves affine independence and
hence independence of the augmented rows.

For completeness a nonempty ball trace is equivalent to strict
linear signs on these rows, with the fixed row positive. Shrink
the ball slightly to remove boundary ties; conversely the last
coefficient of a feasible vector is negative, and a positive hit
ensures a genuine positive radius. Along the homotopy strict
feasibility is open and also closed: normalize a sequence of
solutions to norm one and take a limit. All active rows lie in a
proper hyperplane and hence are independent by the determinant
condition. Perturb the limit vector to make all active inequalities
strict simultaneously. The empty trace is automatic. This proves
the lemma, without assuming robust margins for the initial witnesses.

## 3. Attainment forces short hard samples

Take a realization witnessing attainment and satisfying the almost
sure estimates above (use countably many rational δ and integer A).
Write F for F(L) in computations and split the survivors into three:

* Y≤δL;
* δL<Y≤y=L F^A, after the removals of §2;
* Y>y, together with removed survivors having Y>δL.

Use threshold k'=ceil(k/3) in each part; their nets together suffice
and their normalized costs at k' are multiplied by at most three.
The first cost is bounded by (5). For any fixed a>0 and integer j≥0
we have eventually uniformly in the blocks

    #{Y>aL F^j}/N ≤ 8 G / ((1+j)L).                            (6)

Indeed the true probability p is ≤E Y/(aL F^j). At fraction
z=8G/((1+j)L), ln(z/(ep))≥(1+j)ln(e+F)/2 eventually, so the
binomial union bound (ep/z)^(Nz) costs ≤exp(−4NF/L). Zero p
is automatic. The net cost on m points at threshold k' is
≤C_d(m/N)L by VC, including when m<k'. Thus the last part
costs ≤C'_d G/(1+A)+O_d(1) by (6) and §2.

Choose δ sufficiently small, then A sufficiently large depending
on c',d,f. Infinitely often the middle part must have

    k'τ_middle/N ≥ c₁ G,    c₂ NG/L ≤ m ≤ 8NG/L.

Here m is its size; the upper bound uses (6) at j=0 and the
lower bound uses VC. Its rounded data preserve all traces. Set
R=m/k'. Then τ_middle≥c₃ R L. By VC, ln R=Ω(L); also k'≥c₃L.
We need the specified small sample size, not just many hits on
an arbitrarily large cloud. Choose n=min(m,ceil(C_d R L))
points without replacement. There are at most O_d(m^(d+2))
ball traces by lifting and the VC counting bound. At sufficiently
large C_d every k'-heavy trace can be made to contain at least
n/(2R) sampled points simultaneously by the hypergeometric lower
tail and union bound (or just take all when n=m). Thus the restricted
sample at ceil(n/(2R)) still requires ≥c₃ R L hits, since a net on
it also hits the original heavy traces. Now n=Θ(R L), ln n=Θ(L),
and the retained precision is O(ln n · F(ln n)^A) by doubling.
This proves the precision assertion.

## 4. Short hard samples force exceptional blocks

Assume precision. Take a prescribed k with T≥aL eventually,
0<a<1. For each hard sample choose N=ceil(n^((d+4)/a)), so
ln n=Θ_a(L), k≥aL and N/k≥exp(aL−1). Write F=F(L), and put

    w=1/(L F^(A+2)),    m=floor(c N G/L),
    R₀=n/k₀,            J=floor(m/(64 k R₀)),

where c>0 is sufficiently small depending on A. Then J→∞.
Pass to a deterministic subsequence with F≥2^i at stage i, and
L≥i+10. The total of the w's is less than one.

Take disjoint cubes of side 2^(−i−4) in the unit cube; the ith
has total mass w. Pack J congruent subcubes on a grid there, each
of mass w/J. By the short-query result cited above, in each
subcube we can place a scaled copy of the hard sample **including
all its witness balls**, with equal mass per label spread uniformly
on pairwise disjoint tiny balls preserving every strict sign.
Indeed after rational witness selection the separations, powers
and inverse diameters are bounded below by exp(−O_d(B)), with
B=O(L F^A) the bit bound enlarged to at least L. A similarity
to a subcube loses only exp(−O_d(i+ln J)) in lengths, so support
radii exp(−O_d(B)) suffice. Put leftover mass uniformly in a
separate cube. The log moment cost at stage i is O(w L F^A)
=O(1/F²), summable.

In one block require **exactly m visits anywhere** to the ith cube.
Since binom(N,m)≥(N/m)^m, this event has probability at least

    exp(−m ln(m/(Nw))−2Nw) ≥ exp(−NF/(4L))

for small enough c: ln(m/(Nw))≤(A+3)ln(e+F) eventually.
Prescribing the first m positions would instead charge ln(1/w),
which is too expensive when F grows slowly.

Conditional on the visits, every original k₀-heavy witness in
one subcube receives mean ≥m/(J R₀)≥64k, hence fails to be k-heavy
with probability ≤exp(−8k). There are O_d(n^(d+2)) traces by
lifting, and n^(d+2)exp(−8k)=o(1) by our choice of N.
Thus with conditional probability 1−o(1) at least half of the
subcubes succeed on all their designated traces, by Markov alone.
Other observations cannot hit those witnesses from outside the
subcube. Projection to original labels forces Ω(J n) net points,
giving g=Ω((m/N)k₀)=Ω(G). The disjoint permitted blocks supply
at least (S+1)/N independent trials. The failure probability is
summable, proving the prescribed-threshold result, which directly
implies attainment.

## 5. Diagonal consequence

If logarithmic bits suffice subsequentially, take A=0 for every F.
Conversely suppose no logarithmic-bit subsequence exists. For each
integer j≥2 choose x_j sufficiently large that for all ln n≥x_j
there is no sample of bit cost ≤j^j ln n having τ≥n/j at any
threshold between (ln n)/j and j ln n. This follows by negating
the subsequential statement with fixed constants. Choose
x_{j+1}≥3x_j, making the x_j as large as desired, and let F=j
on [x_j,x_{j+1}), initially 1. Then F satisfies all hypotheses
and F(2x)/F(x)→1, but every fixed C F^A is eventually ≤j^j there.
So precision fails and hence so does attainment. No uniformity in
the density or the gain constant across F is needed.

## 6. Unconditional sharpness in d≥4, all threshold and budget sequences

Now allow arbitrary S(N) and prescribed k(N). Put

    H=min{T, bT/ln(e+bT)}.

If H is unbounded then for some fixed compactly supported finite
entropy density, along a deterministic subsequence with H→∞ almost
surely eventually some permitted block satisfies g=Ω(H), without
deletions. In d=3 the same proof gives this whenever one can take
such a subsequence with bT≥T^a for some fixed a>0.

To verify this extension put E=1 for d≥4 and E=2 for d=3. At
each N in the subsequence take the local sample from
[Note 68 §2](../../../notes/68_spread_ball_nets.md) at depth
t=floor(T/(100(d+4))). It has n=(t+3)2^t/4 labels, witnesses heavy
at threshold k₀=ceil(n/2^t), and net cost ≥n/2. All witnesses and
labels fit in a cube of side exp(O_d(T^E)), preserving signs under
unit perturbations. Thin the subsequence to H≥2^i. Use §4 with

    w=1/(T^E H²),    m=floor(c N H/T),    R₀=2^t,
    J=floor(m/(64 k R₀)).

Here J→∞ since N/k≥exp(T−1), and n^(d+2)exp(−8k)=o(1). Importantly
the support balls may have radii J^(−1/d)exp(−O_d(i+T^E)), while
each carries mass w/(Jn). The J factors cancel in the density:
the moment cost is O_d(w T^E)=O_d(H^(−2)) even if ln N≫T.
The rare-count bill has

    ln(m/(Nw)) ≤ 3 ln H + (E−1)ln T

for c≤1, which is O(ln(e+bT)) under the stated hypotheses. Since
H ln(e+bT)≤bT, taking c small gives forcing probability ≥exp(−Nb/4)
eventually. As Nb≫N/(1+ln N), the same independent-block and
projection proof gives g=Ω(m t/N)=Ω(H).

Thus in d≥4, linear nets for every such law almost surely uniformly
over starts and thresholds hold **iff b ln N stays bounded**.
Necessity uses k=ceil(√N). In d=3 this iff is not asserted.

Run python3 -B check.py for finite controls on rejection, lifted
signs, the rare-visit entropy saving and the two sample-size
transfers. They are checks of the argument, not a search for the
open three-dimensional short examples.
