# Forward reuse on the actual hits: no common word or shift schedule

Use the [horizontal widening notation](../c1-allshift-two-sided/README.md)
with D=d+1 levels, total weight W, arbitrary holes, repeated
addresses and arbitrary nonlinear paired lists varying both ways.
All selected full-level tests must have strict signs on one shared
assignment of rows of dimension at most five (in particular, balls
on common 3D sites suffice). As before, one can additionally clip
targets to contiguous level intervals.

At a target shift a list a test's **actual nonempty hit cells** in
increasing level order. A cell specifies the full vertical word Y
at that level and the horizontal prefix X[:max(0,d−i−a)].
For a later test at b>a, taking any label of such a cell takes
the entire cell. If the later test takes two hit cells, it also
takes all intermediate hit cells: the earlier one fixes enough
horizontal bits and the later one enough vertical bits.

Suppose the hit list can be partitioned into at most R consecutive
runs such that each nonsingleton run has **some** selected full-level
test at a shift b with
$$
 G≤b-a≤H
$$
taking both its endpoints. The witness may depend on the actual
run; its words need not coincide with the target and it can take
arbitrarily many additional labels. Singleton runs need no witness.
Only the targets to be covered need this property; other available
tests may serve purely as witnesses.

**Theorem.** For integer 1≤G≤H, R≥1, G→∞ and RH=o(D), let τ(k)
hit all such k-heavy targets jointly. Then
$$
 \frac{\sum_{k∈2^{ℤ}} kτ(k)}{WD²}
 = O\left(G^{-1/2}+
          [\log(D/(RH))]^{-1/3}\right).                      \tag{1}
$$
No frequency of a single projected word, common support of pooled
prefix distributions, or rectangular completion is required.
This allows coarser gaps almost linear in D when R=1, or many
different witnesses for one target when gaps are small.

For example a path with the same full word pair available once
at a gap in [G,H] meets the condition with R=1. The entire
monotone release case on arbitrary available shifts has rate
O((log D)^{-1/3}): take G=⌈log D⌉ and H=⌊√D⌋. In chunks of H
shifts only the last G positions through the last available one
can have no successor at that gap. Buying cells weighing ≥k/D at
the exceptional shifts costs O(WD²G/H) integrated. One can also
combine (1) with [finer repeats](../c1-allshift-two-sided/README.md)
by partitioning targets: a test may have **either** type of
witness, with no common monotonicity. Isolated menus without
such witnesses and arbitrary free 3D-ball traces remain outside
the bound.

## 1. Remove unchanged cells, not unsupplied word pairs

Put L=⌊D/R⌋, J=⌊(log₂(L/H))/2⌋ and
ε=max(G^{-1/2},J^{-1/3}); assume D sufficiently large.
Call an a-cell flat if a+G≤d and its physical set of labels
is unchanged at a+G. This set then persists through all shifts
[a,a+G]. Distinct flat sets containing one label have disjoint
such longevity intervals, by uniqueness of the cell containing
that label at any one shift. Distinct flat sets thus have total
weight ≤WD/(G+1). Buy each of weight ≥εk/D once for an
integrated cost O(WD²/(εG)) by geometric summation.

Buy inclusion-minimal cells of weight ≥k/(εD) jointly over all
shifts, costing ≤εWD/k by laminarity. As usual take representatives
of all complete addresses for k≤W/(D2^d), at integrated cost
≤2W, leaving only O(D) dyadic k≤W. Thus this costs O(εWD²)
integrated. A missed heavy path has ≥(1−ε)εD hits of weights in
[εk/D,k/(εD)), as all lighter cells together weigh <εk.

Partition levels into fixed blocks of length L, possibly shorter
last. Intersect with the at most R runs, giving ≤4R pieces for
large D (without needing their boundary locations in advance).
At least one piece contains ≥εL/8 hits in the mass band.
It belongs to a nonsingleton witnessed run, hence a+G≤d.
All those hits are nonflat by the purchases. In each block
and target shift we will cover all such pieces, whatever the
witness, by selecting actual nonflat cells in the mass band.

## 2. Forgetting bits and bounding paths

Fix the block, shift and band; write n for the number of its
nonflat band cells. Record only hits in this class. A stretch is
a consecutive part of such a recorded list inside a witnessed
piece. Its endpoints determine it: the earlier endpoint determines
the intermediate horizontal prefixes, the later the vertical ones,
and the class filter is fixed.

For j=1,…,J put h=⌊L/2^j⌋. We claim that the number of distinct
nonempty stretches with successive gaps at most h is at most
$$
 n\, 2^{4h+O((H+\log L)(j+1))}.                             \tag{2}
$$
For fixed first and last levels separated by at most 4h, this
follows with n2^{4h}, since a first cell allows only 2^{4h}
possible further vertical extensions and fixes the last horizontal
prefix. At larger span s use as pivot the last hit at or before
the midpoint of the two endpoint levels. It is interior by the
gap bound, and each subspan is at most s/2+h.

At a fixed pivot cell U form a bipartite graph of endpoints.
Choose a witnessing coarser test for each edge. Group the edges
by gap b−a and the bits forgotten from each endpoint's horizontal
prefix on passing to b, i.e. those in positions l_i(b)+1,…,l_i(a).
There are at most H·2^{2H} groups. Inside each group choose one
actual representative per endpoint cell. At both shifts a and b
the corresponding test selects just the two endpoint representatives
among vertices: the target does so by definition; the coarser test
includes both, and cannot combine two different same-level vertices,
since they would have equal shorter prefixes and equal forgotten
bits, as well as the same Y. A fixed label in the (a+G)-parent
of U but outside U exists by nonflatness. It is missed by the
target and taken by every coarser witness, since the witness takes
both endpoint hits, hence U, and its tested length is no greater
than at a+G.

The [rank-five marker graph lemma](../c1-head-sparse/README.md)
bounds each group's edge count by 193 times its incident vertex
count. A vertex together with U specifies a sub-stretch; summing
over U at that pivot level counts distinct sub-stretches on each
side. If F(s) is the maximum for fixed endpoint levels at span
≤s, we therefore have
$$
 F(s)≤n2^{4h}+386 LH·2^{2H}F(⌊s/2⌋+h)\qquad(s>4h).
$$
Thus the recursion stops after O(j+1) steps since the excess span
above 2h halves and L/h≤2^{j+1}. Sum over ≤L² endpoint-level
pairs. This proves (2). The leading constant in the exponent
is immaterial but the stopping depth matters. In fact
(H+log L)(J+1)=o(√(LH))=o(h) uniformly in j, since L/H→∞
and log²L=o(√L). Thus we have at most n2^{5h} stretches
for large D, even if D/H tends to infinity arbitrarily slowly
when R=1.

## 3. Sampling and integration

For each j cut a recorded piece at gaps greater than h_j=⌊L/2^j⌋,
forming C_j pieces. The cost Σ_j h_j C_j is at most 3L:
initial pieces cost ≤L, and a gap e charges <2e by summing
the unrounded geometric progression from its first qualifying j
(where ⌊L/2^j⌋<e implies L/2^j<e for integer e).
Consequently for some j a stretch contains ≥εJ h_j/24 hits,
whenever the original piece contains ≥εL/8.

Sample cells independently at rate min(1,192/(εJ)). In the
nontrivial case each target stretch of that size is missed with
probability ≤exp(−8h_j). By §2 the expected number missed
over j is O(n/J), since h_J≥√(LH)−1. Buy one cell per missed
stretch. Total cost is O(n/(εJ)). Every cell of weight w in
the band participates only at k≤Dw/ε. Summing k geometrically
and then summing over all blocks and shifts gives integrated
cost O(WD²/(ε²J)). Add §1 and use the choice of ε to conclude
(1).
