# A1: logarithmic-scale exact retrieval from relative scalar scores alone

Let finite P be an h-net of a bounded convex Euclidean region Ω,
h>0, dimension d fixed, n=|P|>0. Queries q are in Ω.
Assume approximate **distance** scores satisfy
(1−ε)||q−x||≤score≤(1+ε)||q−x||, 0≤ε<1 fixed.
Every error and tie may depend adversarially on the whole history.
No direction vectors, query coordinates, stable internal ranking,
or direct query spatial index are used. Set ρ=(1+ε)/(1−ε).

There is an O_(d,ε)(n)-space hierarchy of constant-degree
*labelled hub state copies* and original point lists that returns
the exact globally nearest site (fixed deterministic tie rule).
It uses O_(d,ε)(1+log(1+diam(Ω)/h)) relative scalar calls before
its terminal cluster scan, and exact scores only for a subset of
the terminal candidates within ρ² times the true query NN radius.
For a uniform fixed-dimensional cube sample, the full approximate
call count is O_(d,ε)(log n) with high probability for all
queries/entries, and exact reads have O_(d,ε)(1) expectation for
each query fixed independently of those sampled points. This is
not a claim for arbitrary preexisting ANN graphs or adaptively
chosen post-data queries, and not a new cover-tree framework.

## Stored hierarchy and actual query route

Take Q0 maximal h-separated in P and assign each P site to one
Q0 hub within h with native linked cluster list. For j≥1 put
s_j=2^j h and take Qj maximal s_j-separated in Q_(j−1).
Use a consistent strict/non-strict separation convention so all
covering inequalities are weak. Stop at the first singleton QJ:
it appears no later than the first s_j>diam Ω. Every p∈P is
within h+Σ_(i=1..j)s_i=2s_j−h of a hub in Qj, by following
successive net covers. Thus each q has some Qj hub at distance
≤2s_j, though it need not be on a prescribed trajectory.

Store from each level-j copy (j≥1) all down-neighbors in Q_(j−1)
within (2ρ+1)s_j. Their number is constant O_(d,ε)(1) by
s_j/2 separation and ball packing. Start at the fixed top hub
(arbitrary physical entry can pointer-jump to it). At level j,
invariant ||q−x||≤2ρs_j. A global next-level witness is within
2s_(j−1)=s_j of q, hence within (2ρ+1)s_j of x and is on the
stored list. Regardless of the noisy comparison trajectory,
the score minimum has true distance at most ρ times the witness,
so maintains the claimed invariant. One approximate list scan per
level, no exact scores during traversal. Long links across scales
are essential; this does not contradict the previous fixed local
edge hop obstruction. Each physical site copy has one record per
participating level; original vertices if aliases are collapsed
can have more than constant degree, though total storage is linear.

At bottom x∈Q0, store all lateral Q0 neighbors within (2ρ+2)h
and scan their physical linked lists and x's own list, retaining
every globally minimizing point. Indeed every such point p has
||q−p||≤h and its assigned hub is within h, so that hub is listed.
Under the relative envelope, each approximate score s supplies
[l=s/(1+ε),u=s/(1−ε)]. Put U=min of all u in the scanned lists.
Every global minimizer has l≤U, and U≤ρ r_* for true NN distance
r_*. Query exact only for candidates with l≤U, which actually
have d≤ρl≤ρ²r_*. This holds for any adversarial comparison
sequence, including zero distances, ties and repeated noisy
suggestions. Every scanned site is within (4ρ+3)h of q.

## Why the hierarchy itself stays linear

Q0 is a 2h-net of Ω. For any s_j≤diam Ω with s_j≥20h, from
each x∈Qj a segment in Ω of length s_j/4 exists: one endpoint
of a pair of Ω sites with distance>2 diam(Ω)/3 is at distance
>diam(Ω)/3 from x, by triangle inequality and convexity.
Place Ω(s_j/h) points along that segment with spacing 5h,
and assign to each a Q0 witness within 2h. These witnesses
are distinct and lie strictly within the radius-s_j/2 ball
about x (in fact within s_j/4+2h). Such balls over Qj are
disjoint. Thus |Qj|≤O(|Q0| h/s_j). Finitely many smaller
scales contribute O(n), and no more than one upper singleton
beyond diam Ω is needed. Sum the geometric bounds to get
Σ|Qj|=O(n). The degree claim follows from Euclidean packing
inside the stored radius; cluster links add O(n).
Construction is explicitly not optimized: greedy nested
maximal nets and brute-force pair/list scans take O(n²) exact
distance comparisons because Σ|Qj|=O(n), plus ordinary
per-level bookkeeping. Unlimited certified preprocessing is
allowed and is not charged as query work; this bound is a
comparison count, not a finite bit-encoding/quantizer design.

## Uniform cube: separate approximate occupancy from exact reads

For n iid uniform samples in [0,1]^d, choose
m=floor((n/(3 log(n/ζ)))^(1/d)), at least one, and
h=sqrt(d)/m. The probability some one of m^d grid cells is
empty is at most m^d exp(−n/m^d)≤ζ after the usual large-n
bound (m=1 is trivial). The same cell list, binomial mgf
E[2^N]≤exp(n/m^d) and union bound give O_d(log(n/ζ))
maximum occupancy with failure ≤ζ. Since every terminal
scan point is within (4ρ+3)h, it meets only O_(d,ε)(1)
cells, giving the O(log(n/ζ)) approximate terminal calls
in addition to O(log n) levels. All such work and exact
correctness guarantees on the sample event apply jointly
to every q and entry and every allowed error history.
The grid can certify the sample event in preprocessing;
no spatial grid lookup at query time is required.

The exact-read expectation **does not** use the O(log n)
sample occupancy of the terminal h-scale ball. Fix q
independently of the sample. A point at distance t is within
ρ² r_* only if all other points avoid the radius-t/ρ² ball.
Its cube-intersection volume is ≥c_(d,ε) t^d for
0≤t≤sqrt(d), uniformly including the boundary (an inward
orthant truncated at a fixed small radius supplies this).
Hence the expected number of exact eligible sites is at
most n times the integral of exp(−c_(d,ε)(n−1)||x−q||^d)
over the cube, which is O_(d,ε)(1) by extending radial
integration to all space (small n trivial). This expectation
is over the sample; the upper-count argument is deterministic
for every score-error history on the certified sample event.
Choosing ζ=n^−3 and exact-scan fallback on a failed certificate
adds at most 2nζ to the unconditional expected exact calls.
Conditional-on-good expectation is also constant by division
by P(good), but there is no fixed-query expectation claim for
q selected after seeing the sample or retrieval history.

The geometric hierarchy is related to [Navigating Nets
(Krauthgamer and Lee)](https://research.ibm.com/publications/navigating-nets-simple-algorithms-for-proximity-search).
The scope here is deterministic adversarial relative scalar-only
routing and exact-query filtering for this convex net model.
Run python3 check.py for exact rational all-allowed-next-state
and terminal inclusion controls. Synthetic mathematical fixtures
only; no real-embedding performance or resolution of their
quantizer design is claimed.
