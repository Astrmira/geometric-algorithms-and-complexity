# Private apexes cannot be replaced cheaply from shape information

In the [public cone theorem](../c2-public-cones/README.md), a subpolynomial dictionary is a real restriction. Here are two short-bit constructions separating the angular tests. In each case n is the number of labels, k=Θ(log n), and μ is a law on k-traces.

* **Native 3D:** actual rational open unit balls on distinct rational sites. There are Θ(n) distinct witnesses. This example does **not** have linear transversal or the exponential overlap law.
* **Hard table:** actual rational open unit balls in **5D**, with transversal ≥n/2 and the exponential overlap law of [112 §1](../../../notes/112_overlap_entropy.md). Orthogonal projection onto three coordinates retains distinct labels and the geometry below; in that 3D version we carry the incidence table as **abstract**, not as 3D ball traces.

Both have the following properties, also after that projection. All rational sizes are O(log n) bits.

1. Each trace satisfies the all-patch one-cluster conclusion from [comb sharpness](../c2-comb-sharpness/README.md) with O(1+δ log n) losses when shrinking a patch radius by n^(−δ).
2. About a **private** short rational apex for each trace, every cone of aperture n^(−δ) for any fixed δ>0 holds only O(k^(1/3)) hits eventually. Thus even covering half the trace needs Ω(k^(2/3)) cones there.
3. Conversely, for every fixed ε>0 some γ>0 works for **every** dictionary of ≤n^γ apexes (even real). Outside μ-mass ≤n^(−γ), about every dictionary apex the trace fits in **one** cone of half-angle n^(−γ) after εk losses.

So shape alone does not suffice even for native 3D queries. Even adding the dual tail and full hard incidences to shape cannot suffice without using their specific geometric compatibility in 3D. This is **not** a counterexample to a private-apex theorem assuming all the native 3D high-transversal hypotheses.

## Coordinates and unit-ball conversion

Let d grow, N=2^d, and W read a d-bit binary word as base eight. For an aligned horizontal block of size 2^i starting at u write A=W(u)−8^i/8, and put X=W(x) for a column indexed by x. Set t_i=1+i/d, e=2^(−40d). In the native 3D example use all aligned blocks at levels i=0,…,d−1; n=2N−2. Use points

    (−2A, 8^i t_i, e(A²−64^i/4)),

and tests with normal (X,0,1/e) and threshold −X². The dot product is strictly below threshold exactly for the containing block. Indeed |X−A|/8^i <1/7+1/8 at a hit, ≥6/7−1/8 at a miss, by the first different digit. The N different columns have k=d, μ uniform, and transversal 2 because of the top two blocks and disjoint opposite paths.

For the hard table use the same levels 0,…,d, labels, query grid and trimming as [comb sharpness](../c2-comb-sharpness/README.md): retain rectangles of width 2^i and height 2^(d−i) with both block indices even; k=⌊(d+3)/4⌋+1 and n=N(d+3)/4. Each qualifying column keeps its k largest hit levels, j the smallest retained. Write V=W(w) for lower vertical endpoint, Y=W(y) for query vertical address, L=64^(2i−d). Use

    (−2A, 8^i t_i, e(A²+L V²−64^i/4), eL, −2eL V),
    normal (X,0,1/e,Y²/e,Y/e),     threshold −X²−64^j/8.

The second coordinate never enters. The horizontal offset preserves the two-address predicate: normalized differences satisfy the bounds above, while the vertical hit difference normalized by 8^(d−i) is <1/7, and at a miss ≥6/7. Thus at hits the untrimmed slack is between [1/4−(1/7+1/8)²−1/49]64^i and 64^i/4. The lower coefficient exceeds 1/8+1/32. The threshold correction preserves hits at i≥j and removes all hits at i<j. Thus the lower bound and overlap law apply. The first three coordinates already distinguish labels: coordinate two identifies i, coordinate one identifies A and coordinate three then identifies V≥0.

In both cases each absolute affine margin is ≥1/32, norms of points and thresholds ≤2^(12d+4), normal norm between 1 and 2^(46d+3). For completeness, for v·P<b let a=v/‖v‖ and β=b/‖v‖. Scale the points by s=2^(−120d); the center (sβ−1)a gives unit slack

    2s(β−a·P) − s²‖P−βa‖².

The first term dominates since its magnitude is ≥2^(−166d−7) and the quadratic correction is at most 2^(−216d+10). Round each center coordinate to the nearest multiple of 2^(−240d), changing the slack by at most 16·2^(−240d) for large d. This realizes the specified tests by rational open unit balls with no incidences lost.

## Every private cone is small

Work before uniform scaling. Use the apex (−2X,0,…) with hit displacements

    8^i (−2f_i, t_i, O(2^(−27d)), …),      f_i=(X−A)/8^i ∈ [1/8,1/8+1/7).

Their lengths are between 8^i and 3·8^i. Consecutive retained radii grow by at least 8/3, so if a patch of radius r contains two or more hits then its largest apex distance is <4r; all except O(1+δ log n) fit in the ball about the apex of radius r n^(−δ). The actual private apex is scaled by s. If a trace has multiple addresses, take any one.

Directions have second coordinate bounded away from zero, so cone membership forces the ratios f_i/t_i into an interval of length O(n^(−δ)). The offset in A ensures f_i≥1/8.

Truncate the base-eight suffix (X−W(u))/8^i to m=⌈log₈ d⌉ digits after the radix point (pad by zeros). There are at most 2^m=O(d^(1/3)) truncated values, each within 1/d. Within one such class and one cone, f_i/t_i agrees to O(n^(−δ)), while f_i≥1/8 and the f_i agree to O(1/d); hence t_i agree to O(1/d). Since t_i=1+i/d, this permits O(1) indices per class. Each trace has at most one hit per level.

## Every public cone test passes with room to spare

Take 0<ε<1, h=⌊εd/16⌋. Discard levels above d−h, costing ≤h≤εk. All remaining hits lie within 3·8^(d−h) of the private apex. Fix a public apex z before scaling. Unless |z₁+2X|≤8^(d−⌊h/2⌋), all remaining directions from z lie in a cone of half-angle O(8^(−h/2)).

Exceptional X lie in an interval of length 8^(d−⌊h/2⌋). By base-eight separation they occupy O(1) prefixes of length l=⌊h/2⌋. This costs O(2^(−l)) under the uniform native law. For the hard table, at each level i≤d−h the horizontal word of any exceptional hit has that same prefix. Counting full aligned blocks including both parities gives ≤O(2^(d−l−i)2^i)=O(2^(d−l)) eligible labels per level. Every exceptional trace includes such a label. Each label used by a trace has μ-mass ≤polylog(n)/n by the t=1 overlap tail against one trace containing it. A union bound gives exceptional mass ≤polylog(n)2^(−l). This needs no uniformity of the chosen addresses under the dual law. Another union bound over the dictionary proves property 3, for instance with γ=ε/200.

**Replay:** `python3 -B check.py | diff - CHECK.txt` checks exact rational unit incidences on small examples and deterministic suffix counts. It does not substitute for either asymptotic law.
