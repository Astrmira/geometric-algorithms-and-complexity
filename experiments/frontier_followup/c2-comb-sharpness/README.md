# C2: the same hard trace table on two one-cluster geometries

This tests the scope of [all-scale concentration](../c2-inversion-concentration/README.md).
Even requiring **one** small cluster, on **every** patch, for **every**
witness column, does not by itself rule out the hard table. Here are
two actual unit-ball realizations, one changing precision and one
changing dimension. Neither provides short three-dimensional balls.

For d→∞ put N=2^d, n=N(d+3)/4 and k=⌊(d+3)/4⌋+1.
There is a single k-uniform family on n labels requiring ≥n/2 labels
to hit, with these two realizations:

* In 3D, O(log² n) bits, on every patch of radius r all but **at most
  one** hit in the patch fit in a ball of radius r/n.
* In 4D, O(log n) bits, for every δ>0 and every patch of radius r
  all but at most **1+(2+δ log₂ n)/11** patch hits fit in a ball of
  radius r n^(−δ). In particular any prescribed εk loss permits a
  fixed positive δ. These are rational **unit** balls, not halfspace
  tests on the lifted data.

In both cases these statements hold for the specified witness family,
not for all possible balls on the sample. Each family has a probability
law with the exponential overlap tail of [112 §1](../../../notes/112_overlap_entropy.md):
the number of witnesses is polynomial and traces on a fixed k-set have
polynomial complexity by the affine lift (also in dimension four).
Thus importing the tail in addition to the clustering conclusion is
still consistent. The two bit orders above are sharp for the respective
one-cluster losses, independent of any incidence geometry.

## A common table and a common trimming

Use [49 §§3–4](../../../notes/49_congruent_balls_tangent_to_a_line.md)
with r=Q=N and K=1. At level i=0,…,d retain aligned blocks of width
2^i and height 2^(d−i) with even horizontal and vertical block indices.
A grid query hits the blocks containing it, at most one per level.
There are n labels; the witnesses with ≥k hits require ≥n/2 labels
by the path partition of 49. Shrinking each heavy witness to any
k of its hits cannot lower that requirement.

In both realizations keep precisely the k **largest hit levels**.
Let j be the smallest level kept by a given query.

One elementary observation suffices for all patches. Suppose the
distances of the chosen labels from some origin (possibly depending on
the query) increase by factors ≥H>2. In a radius-r patch containing
two or more labels the largest such distance is ≤2r/(1−1/H)<4r,
by the reverse triangle inequality. The open ball at the origin of
radius r n^(−δ) thus misses at most 1+log_H(4n^δ) of them. A singleton
patch is trivial. This works for arbitrary open or closed patches.

## 3D: native unit balls, much faster radial decay

Use the notation of 49 §3 before division by its common radius R:
D=8^d, B=4096D², R=DB^d, θ_i=B^i/16, h_i=8^(−i),
m_i=1−h_i²/4. Write E_i=θ_i² h_i².
At any hit the slack R²−||p−c||² is in (E_i/3,E_i) by (3) and
its bounds there. Move the center (A_s,Rv_t) to
(A_s,(R+e)v_t), where e=E_j/(16R). The reduction in slack is

    2e(R−θ_i² (v_t·v_w)/(2R)) + e².

Since θ_i≤R/16 and e≤R/4096, this lies between E_j/16 and E_j/4
for every label. No nonhit enters, all hits of level ≥j survive,
and every hit below j disappears because E_{i+1}/E_i=B²/64.
Divide by R as in 49. This keeps O(d²)-bit rational centers and points.

Relative to (A_s,0,0), a hit of level i has first displacement
θ_i(m_i−x_i) where 0≤x_i<1/(128D²), and transverse norm θ_i²/(2R).
Its distance is in [θ_i/2,2θ_i]. Thus H=B/4>4n, so δ=1 gives
integer loss at most one. Tangency of the original spheres is **not**
asserted after trimming.

## 4D: a logarithmic-bit unit realization on the same labels

Read binary integers as base-eight words W. For a block with lower
left (u,w) put A=W(u), V=W(w); for a query put X=W(s), Y=W(t).
The address predicate before trimming is

    (X−A)²/64^i + (Y−V)²/64^(d−i) < 1/4.

Indeed each normalized absolute difference is <1/7 at a match; at
a mismatch at least one is ≥6/7 by the highest wrong digit. Multiply
through by 64^i. With L_i=64^(2i−d), the label vector and query are

    P=(−2A, L_i, −2L_i V, A²+L_i V²−64^i/4),
    v=(X,Y²,Y,1),       b=−X²−64^j/8.

Then v·P<b is exactly the trimmed predicate: the untrimmed slack
is between (1/4−2/49)64^i and 64^i/4 at a hit (inclusive bounds),
and the threshold subtracts 64^j/8. Even after trimming the absolute
margin is ≥1/16. The labels are distinct by the second, first and
third coordinates. This is the two-address idea of [109 §2](../../../notes/109_short_interval_tables.md)
specialized to dyadic blocks with no random small tables.

Scale all coordinates **except the second** by 2^(−40d), inversely
scaling their query coefficients. The resulting point P' has norm in
[L_i,2L_i]: the original coordinates have absolute value ≤2^(12d+2),
while L_i≥2^(−6d). Thus H=2048 works about the fixed origin, even
across different labels of consecutive levels. All bits remain O(d).

For clarity here is a uniform rational unit-ball conversion. For any
such affine test v'·P'<b set a=v'/||v'||, β=b/||v'||. Ideal sample
points are sP' and ideal center is (sβ−1)a. The signed unit slack is

    2s(β−a·P') − s² ||P'−βa||².

Take s=2^(−100d): ||v'||≤2^(46d+2), |β|≤2^(6d+1),
||P'||≤2^(6d+1), so the linear term has magnitude ≥2^(−146d−5)
and the quadratic term ≤2^(−188d+4). Round each of the two summands of each center coordinate
to the nearest multiple of 2^(−200d); the resulting squared distance
error is ≤8·2^(−200d). Signs therefore persist, all numbers use O(d)
bits, and sample distances have a common scale multiplier. No query
requires a different radius.

## Why the loss rates matter

For k distinct points with diameter D₀ and minimum spacing s₀, start
from a patch of radius 2D₀ and iteratively take the promised single
subpatch, losing at most l hits per step. After

    t=1+floor(log(4D₀/s₀)/(δ ln n))

steps at most one point fits, so k−1≤tl. Thus a loss of one at
δ=1 forces log(D₀/s₀)=Ω(log² n) here, requiring Ω(log² n)
rational bits in fixed dimension. For O(log n)-bit points at any
0<δ≤1 this forces l=Ω(δk), and l≥1. Even the stronger one-cluster
condition therefore has the right scale of loss on the short 4D table.
The argument is for **one** subpatch, not a lower bound for M>1.

Replay: `python3 -B check.py | diff - CHECK.txt`. Small exhaustive
integer checks verify both trimmed predicates, actual rational unit
centers and the level spacing. The hitting-number lower bound uses
the referenced path partition, not a sampled estimate.
