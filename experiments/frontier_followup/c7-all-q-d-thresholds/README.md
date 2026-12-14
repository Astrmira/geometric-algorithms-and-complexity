# A single rational three-dimensional ball layout for every switched-prefix table

**Theorem.** For every alphabet size q≥2 and depth d≥1 the same
(d+1)q^(d−1) rational sites in R³ (for that q,d) realize the **entire**
R(q,d) query table by bounded open balls, strictly, with rational
centers and squared radii. No threshold r is needed to construct the
layout. In particular, all minimal heavy traces for every r occur.
Coordinate and squared-radius bit lengths are O(d² log q).
This is about prescribed traces; other balls are not restricted.

## Indexing

Use digits 0,...,q−1. A query is A=(0,a₁,...,a_d) and
B=(b₀,...,b_{d−1},0), i.e. reverse the second input word before padding.
At each layer h=0,...,d a site has word W=(0,w₁,...,w_{d−1},0).
Its required membership rule is

    W[0..h] = A[0..h]   and   W[h..d] = B[h..d]    (inclusive).

Indeed this is the equal-final-digit prefix definition: overlap requires
A_h=B_h, and on equality the unique internal label is the A digits before
h followed by B digits from h onward. In particular B₀ and A_d are
independent free digits: either endpoint can be omitted, without changing
any internal match. Nothing assumes that the query hits an endpoint.

## Construction

The main idea is to put **all centers** on the saddle equidistant from
the two skew lines (u,0,0) and (0,v,1). After the shared squared radius
is subtracted, one carefully displaced site tests a prefix and suffix
simultaneously. Only the first coordinate needs the unusually large
spacing ratios.

Let n=d+1, L=16q and for 0≤i≤d put

    D_i = L^(−8n(n−i)),     E_i = L^(−2n−i).
    u = Σ D_i B_i,          v = Σ E_i A_i,
    z = (1+u²−v²)/2,        center=(u,v,z), radius²=v²+z².

For a site at layer h write

    G = Σ_{i≥h} D_i W_i,    K = Σ_{i≤h} E_i W_i,
    δ = E_h,   a = D_h/8,   b = a²,   J = (G²+K²−δ²/4)/2.

Place it at

    P = (G + a(1+J), bK, b).

Sites in distinct layers have distinct heights. Within a layer the
first coordinate strictly increases with G at fixed K, and the second
determines K. The digit encodings are injective by dominance of the
largest differing digit. All expressions use bounded-degree arithmetic on
powers with exponents O(n²); the sums use nested denominators. Thus the
bit bound follows. The radius is positive since u,v are nonnegative and
less than 1/4.

## Proof of strict signs

Let F be squared distance to P minus the prescribed squared radius.
Writing p=G+a(1+J), cancellation gives

    F(u,v) = (u−p)² − b u² + b[(v−K)² − (1−b)(1+K²)].
    F(G,v)/b = (v−K)² − δ²/4 + J² + b(1+K²).

The second equality explains the small horizontal offset: its linear
correction cancels the height and horizontal baseline, leaving a controlled
vertical digit test. Here are explicit estimates, including the extreme
layers. Summing geometric series gives

    0≤v,K≤L^(1−2n)/8,   0≤u,G≤L^(1−8n)/8.
    |J|≤L^(2−4n),       δ≥L^(1−3n).
    J² + b(1+K²) < δ²/100.

For the last bound divide by δ²: the first term is at most L^(2−2n),
the second at most L^(−10n−2)/32, with n≥2 and L≥32.

If the suffix fails, the largest differing index i≥h gives
|u−G|≥(14/15)D_h: all lower digits together cost at most
(q−1)/(L^(8n)−1) of D_i. Thus |u−p|>5a. Since u,K<1/4,
F>22b, regardless of the prefix.

If the suffix matches, τ=u−G is just the discarded tail:

    |τ| ≤ D_h (q−1)/(L^(8n)−1) ≤ D_h δ²/1000.

Indeed the ratio to D_h δ² is at most L^(−2n−1)/8.
As |J|<1/10, |G|<1/4 and |τ|≤8a/1000,

    |F(u,v)−F(G,v)| = |−2(a(1+J)+bG)τ+(1−b)τ²|
                    ≤ 4a|τ| ≤ 0.032 b δ².

If the prefix also matches then |v−K|≤δ/15 by the E tail.
Otherwise the first differing index gives |v−K|≥14δ/15. The
displayed identity at G now gives F<−bδ²/8 for a hit and F>bδ²/8
for a miss. Thus every comparison has a common positive absolute
squared margin at least D₀² E_d²/512. This is not a claim of
constant relative conditioning.

## Replay and implications

Run python3 -B replay.py. It compares every query against every site
with scaled integers, including a strict check of the layer-specific
margin, then compares the resulting bitsets to the combinatorial table.
The split left and right terms are the expansion of the raw squared
distance gap times S³, where S clears coordinates u,v and sites.
The d=4 tests separately generate the switched triples: at layers
i<j<k, outer words differ exactly at skipped positions strictly between
i,k, and the middle word takes the new digits before j, old ones after.
This tests all ten layer combinations, not just endpoint triples.

In particular the construction realizes the former 621-triple and
216-quadruple frontiers together at q=3,d=4; at q=4,d=4 it realizes
all 2,688 triples and 704 quadruples. It transfers any transversal
lower bound for the prescribed heavy traces to balls on these sites
without losing a point. It does not itself prove a stronger
asymptotic combinatorial lower bound.

## Exact minimal roster at arbitrary threshold

For 1≤r≤d+1, the inclusion-minimal heavy traces (at least r hits)
are exactly the distinct r-hit traces. Indeed, any longer trace
contains r successive hits. Keep those and change B strictly before
the first kept layer, and A strictly after the last kept layer, to
disagree with the unchanged other digit at each such position.
These choices are free, including B₀ when the span starts later and
A_d when it ends earlier. They affect no kept word. One must use a
successive block: arbitrarily dropping an interior hit may not work.

More explicitly, at r=1 every site occurs alone. For r≥2 choose
outer layers i<k, choose r−2 inner hit layers, and a first internal
word W in [q]^(d−1) (digits numbered from zero in value).
The last word differs from W exactly at skipped layers strictly
between i and k. Choose any other digit at each such position.
Every intermediate hit is forced: use last-word digits before the
hit and first-word digits at and after it. This follows directly
from the overlapping tests. Conversely set A to the last internal
word, B to the first, pad by zeros, and make outside positions
disagree as above. It realizes exactly those hits. Distinct choices
are distinguished by the hit layers and outer words. The count is

    q^(d−1) Σ_{s=r−1}^d (d+1−s) binom(s−1,r−2) (q−1)^(s+1−r),

where s=k−i. This formula also covers r=d+1.
