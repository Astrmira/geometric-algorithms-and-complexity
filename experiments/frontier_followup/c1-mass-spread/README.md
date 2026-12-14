# C1: a local mass-spread obstruction for actual 3D point samples

This addresses [C1](../../../notes/132_research_frontiers.md#c1), with
**all open balls**, not a preselected incidence table. It does not rule
out an arbitrary free construction. It differs from the single-grid
[entropy bound](../../../notes/67_entropy_ball_nets.md): even arbitrarily
low-dimensional singular dust can satisfy the condition below. No
ambient density or common power-law dimension is needed.

## Finite theorem

Let μ be any finitely supported probability in R³, X its positive support,
D its diameter (assume D>0), and B(x,t) a **closed** auxiliary ball.
Fix 0<κ<1/8 and ε in (0,1]. Put M=6³, η=ε/M.
Only require the following condition at x in X and 0<t≤D such that
m(x,t)=μ(B(x,t))≥η. For every unit normal n require

    μ{ y in B(x,t/4) : |n·(y−x)| ≥ κt } ≥ κ m(x,t).       (S)

Then some subset of X of size Oκ(1/ε) hits every open ball of μ-mass
at least ε. The condition stops at the threshold, so is meaningful
for discrete data. In particular if, at even *one* polynomial threshold
r, (S) holds uniformly for a sequence of N-point sets with ε=r/N,
those sets cannot be all-scale C1 champions. Failure of (S) alone is
not a lower bound.

**Step 1. Force a shallow boundary.** Let ρ(x) be the minimum radius with
m(x,ρ(x))≥η. Greedily in increasing ρ order retain closed B(x,ρ(x))
when disjoint from all retained balls. Put their centers in the net.
There are ≤1/η; every support point x is within 2ρ(x) of a chosen point.
For a missed open ball of center c and radius L this implies

    |c−x| ≥ L−2ρ(x)   for every x in X.                       (1)

**Step 2. Group by mass rather than by physical radius.** Use dyadic
R=D·2^(−j), j≥0. Assign L to R≤L<2R, putting every L≥D in the top
class. Use a grid of side R at each class, with boundaries assigned
consistently. Each query meets support in at most M cells, including
the top class since the support has diameter D. For occupied Q take
x_Q in X∩Q and m_Q=m(x_Q,4R). Only cells of mass μ(Q)≥η need attention.
Assign these tasks a bin k≥0 by 2^k η≤m_Q<2^(k+1)η.

For each k,

    Σ_{Q in bin k} m_Q ≤ Cκ .                                  (2)

Indeed at each R, the balls B(x_Q,4R) have bounded overlap by the grid.
The O(1) scales R>D/16 cost O(1) separately. For any y in the support
within B(x_Q,4R) at a remaining scale,

    m_Q ≤ m(y,8R) ≤ m(x_Q,12R) ≤ m_Q/κ

by (S) applied at x_Q with t=12R. Also (S) implies
m(y,κt/2)≤(1−κ)m(y,t) whenever the latter mass is ≥η.
Thus the number of such dyadic R for y in this bin is Oκ(1):
each block of ceil(log2(2/κ)) dyadic steps decreases the mass by
factor ≤1−κ until it leaves [2^k η,2^(k+1)η/κ]. Integrate over y.

**Step 3. A common-normal witness set has holes.** Let W_Q be the support
in Q covered by *any* missed open ball in this radius class. We show

    μ(W_Q) ≤ Cκ 2^(−ακ k) m_Q      for some ακ>0.                 (3)

Large k suffices. For any z in X within 3R of x_Q, m(z,8R)≥m_Q.
Even if 8R>D, one can start at t0=min(8R,D), since the latter radius
already contains the whole support in that case. With
h=floor(k/(2 log2(1/κ))) and δ=8R·4^(−h), repeated (S) gives
m(z,δ)≥κ^h m_Q≥η. In particular ρ(z)≤δ. Use k large enough that δ≪κ²R.

For each x in W_Q choose one witnessing ball. Its inward normal
n_x=(c−x)/|c−x| is defined by (1). Partition witnesses by a fixed
finite cover of the unit sphere of diameter ≤κ/4. Fix one part W.
For x in W and z in X within t≤R of x, z is within 3R of x_Q.
Squaring (1) for z, using |c−x|≤L and |c−x|≥L−2δ≥L/2, gives

    n_x·(z−x) ≤ t²/R + 4δ.                                    (4)

Take 64δ/κ ≤ t ≤ κR/16, so the right side is ≤κt/8.
By (S), at least κ m(x,t) mass in B(x,t/4) has
n_x·(y−x)≤−κt, since the other sign is forbidden by (4).
Such y are farther than κt/4 from W: otherwise at x' in W this close,
|x−x'|≤t and n_{x'}·(x−x')≥κt−κt/4−κt/4>κt/8, contradicting (4)
applied at x' with z=x. No common ball across witnesses is assumed.

Write E(s) for support within distance s of W. A maximal subset of W
with mutual distances >t/2 has disjoint closed t/4-balls and its
t-balls cover E(t/4). Summing the holes in those disjoint balls yields

    μ(E(κt/4)) ≤ (1−κ) μ(E(t/4)).

Start at t=κR/16, with E(t/4) inside B(x_Q,4R), and shrink by κ until
t<64δ/κ. There are Ωκ(k) steps. Sum over finitely many normal parts
to prove (3). Small k uses the trivial μ(W_Q)≤m_Q.

**Step 4. Finish.** When μ(W_Q)≥η, give its restricted distribution a
strong ball net at relative threshold η/μ(W_Q). By the elementary
VC double-sampling bound in Note 67 §4 the cost is at most

    C (μ(W_Q)/η) (1+ln(m_Q/η)).

Every still-missed heavy query contributes ≥η to some W_Q in its own
class and so is hit. Summing by (2) and (3) costs
Oκ(η^(−1) Σ_{k≥0}(1+k) 2^(−ακ k))=Oκ(ε^(−1)). For finite data
only finitely many heavy cells occur: (S) forbids any atom of mass ≥η.

## Actual random samples and singular examples

Let ν be a bounded, nontrivial probability distribution satisfying (S)
at **all** positive scales through its support diameter, without a mass
cutoff. It is atomless by letting t tend to zero. For one iid sequence
from ν, almost surely all sufficiently long N-prefixes simultaneously
satisfy

    τ_r ≤ Cκ N/r    for every integer Aκ ln N ≤ r ≤ N.

Here the selected points must be among the observations. To see this,
with probability 1−O(N^(−3)) the empirical measure μ_N obeys the following
uniform comparison for all balls and all sets in (S), with
δ_N=C ln N/N: when ν(A)≥δ_N, empirical mass is between half and twice
ν(A); otherwise empirical mass is ≤2δ_N. For clarity, this elementary
relative comparison follows by taking a second independent sample.
On a violation of |μ_N(A)−ν(A)|≤max(δ_N,ν(A))/2 a ghost sample is within
max(δ_N,ν(A))/4 of ν(A) with conditional probability at least 1/2 by
Chebyshev. Thus the two counts differ by at least Nδ_N/4 and at least
1/11 of their sum (use the smaller count ≤5N max(δ_N,ν(A))/4).
Randomly swap each paired observation independently. For a fixed trace
with total count m≥Nδ_N/4, the discrepancy is a sum of ≤m fair signs,
so this event costs ≤2 exp(−m/242). The traces are polynomially many:
a ball and the union of two halfspaces each have polynomial shatter
growth, also after intersection. Take C large. For measurability one
can use countably many rational closed balls and closed halfspaces
combined by these operations: approximate each primitive from outside
by rational primitives on the bounded support, with pointwise convergence;
strict violations persist.

Now for ε=r/N with r≥Aκ ln N choose Aκ so η≥4δ_N/κ. Every empirical
centered ball of mass ≥η has ν-mass ≥η/2. Its (S) subset has ν-mass
≥κη/2 and empirical mass ≥κ m_N(x,t)/4. This gives (S) with κ/4
for all thresholds at once. Apply the finite theorem and sum failure
probabilities over N.

* If ν is doubling and its support is uniformly hyperplane diffuse,
  i.e. for each x,t,n some support y within t/8 has |n·(y−x)|≥βt
  for fixed 0<β≤1/8, the ball of radius βt/2 at y witnesses (S) with
  a constant by doubling from y to radius 2t. In particular any
  s-Ahlfors regular support in three dimensions with s>2 works:
  the thin slab of width 2βt inside B(x,t/8) is covered by O(β^(−2))
  balls of radius O(βt), total mass O(β^(s−2)t^s), less than the
  lower regular bound for sufficiently small β.
* A genuinely sparse example: equal-mass self-similar copies of a regular
  unit tetrahedron at its four corners, contraction 0<λ<1/2, iterated
  forever. At scale t choose the first cylinder containing x of diameter
  ≤t/8; it has diameter >λt/8 and contains all four of its vertices.
  Tetrahedron width in every direction is bounded below by a positive
  constant times diameter, hence diffuseness. A cylinder of side λ^j
  has mass 4^(−j); distinct level-j cylinders are separated by at least
  (1−2λ)λ^(j−1). Packing and the containing cylinder show regularity
  of exponent ln 4/ln(1/λ), arbitrarily small. This is outside a
  full-dimensional-density argument.

The result is a sufficient obstruction for samples with mass spread.
For dimension ≤2, a regularity exponent **alone** is not the assumption:
diffuseness supplies the hole in Step 3. Nor does this argument apply
unchanged when κ tends to zero with N.
