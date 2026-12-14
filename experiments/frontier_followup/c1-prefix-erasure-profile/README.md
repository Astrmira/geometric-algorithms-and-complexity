# Random disk priorities: the sharp price of arbitrary post-order erasures

Fix n planar sites, then give the labels a uniformly random order. An adversary
who knows the entire order keeps any M labels. Intersect any planar disk with
any initial segment. A strong net must use **only kept labels** and hit all
such tests with ≥k kept labels. Put

    T = min{k, 1 + ln(M/k)},   S = 1 + ln(n/M),   1 ≤ k ≤ M ≤ n.

**Theorem.** With probability ≥1−exp(−Ω(√n / ln(2n))), simultaneously
for all M, all masks, and all k, the required number satisfies

    τ ≤ C (M/k) min{T,S}.                                            (1)

The selection may depend on mask and k. Conversely for every prescribed
(n,M,k) there is a fixed generic planar configuration on which, with
probability ≥1−exp(−Ω(M)), **some** M-label mask needs

    τ ≥ c (M/k) min{T,S}.                                            (2)

All constants are absolute. Each statement also holds for unrestricted open
or closed **3D ball tests** on the corresponding lacunary height lift in §5,
and for 3D halfspaces intersected with random prefixes. The latter lower
bound uses paraboloid lifting.

In particular a constant surviving fraction always retains a linear bound
O(M/k) on the good event. Even an arbitrary sparse mask always admits O(n/k).
The [previous random-order estimate](../c1-prefix-random-resilience/README.md)
gave the latter directly for only O(n/T₀) deletions at threshold k,
T₀=min{k,1+ln(n/k)}. Here a fixed positive multiple of the full growing
logarithm ln(M/k) requires n/M≥(M/k)^Ω(1), and this loss is sufficient in
the worst case if k is also large enough. This is not one lower instance
for all k, or an upper bound for all 3D clouds. Compare the finite worst-case
question in [Cao, Xiao & Zhao v1](https://arxiv.org/abs/2612.15139v1).

## 1. Two deterministic tools

For the upper bound write F for the static disk or halfspace family. If
necessary perturb sites generically preserving all original static traces
as a subfamily: choose one strict witness per trace before perturbing.
The prefix family has bounded VC dimension since its trace count on m
labels is at most (m+1) times the static count. Thus the ordinary VC net
theorem, or taking all labels, always gives O(MT/k).

**B allowed cutoffs.** On m ordered labels, meeting all F-prefix tests
of size ≥s with the cutoff among B specified boundaries costs

    O((m/s)(1 + ln B)),                                              (3)

for B≥1, s≥1 (round up s). For one cutoff work on the truncated list.
Every heavy static trace contains a trace of size exactly ceil(s), by
shrinking after generic perturbation of the query. Take a maximal packing
of these last traces at symmetric difference ≥ceil(s)/4. Its size is
O(m/s) by [Shallow Packings in Geometry, Theorem 1.4 and §4.1](https://arxiv.org/pdf/1412.5215):
here the shallow counting exponents are (3,1), so the bound is
O(m ceil(s)² / ceil(s)³). Tiny s can use all labels.
Every target contains at least 3/4 of some representative. Take
ceil(C₁ (m/s)(1+ln B)) uniform independent draws on the full list.
For each representative, except with probability ≤1/B for large C₁, the
draws in it hit every static trace containing ≥3/4 of it: the expected
local count is ≥C₁(1+ln B); apply a binomial lower tail, then independent
constant-size blocks of uniform local draws, each succeeding with probability
≥1/2 by the VC theorem. Add a constant-size local net for each failed
representative. The expected repair cost over B cutoffs is O(m/s).
This proves (3), including the requirement that the selected point
arrive by the specified boundary.

**Unions.** Unions of j≥1 static ranges have VC dimension ≤D j for an
absolute D. Indeed F has hereditary nets of size ≤A m/s at integer
threshold s by [linear 3D halfspace nets](https://arxiv.org/abs/1410.3154)
and lifting disks. On h shattered labels choose s=ceil(2A) and such a
net of size ≤h/2 (empty for h<s). Its complement is a union of j ranges
avoiding the net, each of size <s. Thus h≤2js. This is the counting
step from the previous estimate, not a new union-complexity theorem.

## 2. The last-membership bound

Generate the order by independent uniform [0,1) priorities. Partition
time into B=2^t equal slots. Fix a mask and k and a real q≥1.
In each slot b consider all R in F with **at most k survivors in R
strictly before that slot**. Greedily build U_b, a union of whole
static ranges on the n labels, by adding an eligible range whenever
it contributes ≥q new survivors in this slot. Stop at maximality.
Let X_b be survivors assigned to slot b belonging to U_b, x=Σ|X_b|,
and J the total number of generators across slots. Then

    J ≤ x/q,
    Σ_b Σ_{a<b} |X_a ∩ U_b| ≤ kJ ≤ kx/q.                            (4)

The second estimate charges each generator only for earlier survivors.
Consequently at least x/2 of the counted labels are assigned to one
of their **last** L=1+ceil(2k/q) membership slots among the U_b:
every other counted label costs at least L on the left of (4).
This conclusion forgets the mask.

For any fixed tuple of unions the number of labels assigned to one of
their last L memberships is dominated by Bin(n,L/B) when L≤B, by
independence. The probability of ≥x/2 is at most

    (2 e n L / (Bx))^(x/2)                                         (5)

when the base is <1. The tuple was chosen adaptively, so we must count
all possibilities. On B disjoint copies of n labels, the class of tuples
using at most J₀=floor(x/q) generators altogether has at most

    exp( C₂ (x/q) ln(e n B q / x) )                                 (6)

traces, for q≥2D, 1≤x≤n. Indeed for fixed generator counts in each
slot its VC dimension on the disjoint union is ≤DJ₀ by restriction to
each copy. Apply Sauer's lemma and sum over at most binom(B+J₀,J₀)
count vectors by stars and bars. If J₀=0 a positive x is impossible.
This is a union bound over *compressed tuples*, not over masks.

## 3. Refining only near the cutoff

We may assume k larger than an absolute constant and M>√n; otherwise
the deterministic bounds suffice. Let

    h = ceil(log₄ T),    t₀=0,    t_i=ceil(32(S+i))   (1≤i≤h),
    q_i=k/(32·2^i),     B_i=2^t_i,    x_i^*=M·4^(−i).

Use (4) at each positive level i with B_i slots and q_i. Then, with
the probability in (1), **every** such greedy choice has x≤x_i^*.
Indeed L≤66·2^i and x≥x_i^* imply

    ln(B_i x / (2e n L)) ≥ c₃ t_i,
    ln(e n B_i q_i / x) ≤ C₃ t_i + ln q_i.

Since q_i≥√k/64, for all sufficiently large k the entropy in (6) is
at most half the negative exponent from (5). Sum exp(−Ω(x t_i)) over
x, levels and pairs M,k; x_i^*≥M/(4T)≥√n/(4(1+ln n)) absorbs all
polynomial factors. Priorities imply uniform order, so a high-probability
certificate in this space suffices for the order-only statement.

Set X at level zero to all M survivors in the single slot. For each
i<h, in each level-i slot b, on X_b alone buy (3) at threshold q_i
with the B_{i+1}/B_i child-end boundaries. The total cost is

    O( Σ_{i<h} (1+t_{i+1}−t_i) x_i^* / q_i ) = O(M S/k).

At level h, handle all prefixes on each X_b at threshold k/2 using
ordinary VC nets or all its labels. This costs O(x_h^* T/k)=O(M/k),
with zero cost if a slot contains too few.

To check coverage, truncate a heavy test at the priority of its kth
surviving hit. Follow the slots containing that priority. At level i<h
the complete children before its child constitute a prefix inside its
slot. If missed, they have <q_i hits in X_b. Fewer than q_i additional
hits in the whole slot lie outside X_b by greedy maximality, since
the range was eligible (at level zero there are no outside survivors).
These disjoint pieces plus the last partial slot form the target.
The missed pieces contain fewer than 2Σ q_i≤k/8 hits, and the final
slot loses <q_h more outside X_b. Thus the terminal net hits it.
This proves (1).

**Without shallow packing.** For any hereditary linear-net family the
same argument gives O((M/k) min{T,S²}): replace (3) by a binary
decomposition into O(1+ln B) levels. A prefix is a union of ≤1 node
per level, so buy static nets at threshold s divided by the number of
levels in each node. Level costs sum to O((m/s)(1+ln B)²). The union
and VC steps above use only the hereditary hypothesis.

## 4. Matching loss by slot-filtered clones

For a bounded minimum in (2), disjoint small planar disks each containing
k of the M proposed survivors give floor(M/k) necessary hits at full
cutoff (add n−M other labels). Otherwise set

    d=floor(min{k, log₂(M/k), log₂(n/M)}/4),    Q=2^d,
    W=Q(d+3)/4,    a=ceil(8k/d),    g=floor(M/(2Wa)).

Assume d sufficiently large. Then Wa=Θ(Qk) and gWa is between M/4
and M/2, since M/k≥Q⁴. Take g separated copies of the W-label
[even dyadic rectangle table, Note 49 §4](../../../notes/49_congruent_balls_tangent_to_a_line.md).
A label is a rectangle [l,r]×J in the Q by Q integer grid, where
the vertical block J is a dyadic subtree. The table property used is:
for every set of marked labels there are Q/2 cell queries missing
the marks whose traces partition all unmarked labels. This is the
even-index restriction of the Pach–Tardos construction, not a claim
for arbitrary rectangle families.

By the [two-priority disk representation](../c1-dynamic-two-priority-tree/README.md)
the static predicate for a cell (s,y),

    y belongs to J   and   −r ≤ −s,

is a planar disk trace with strict signs. The missing predicate l≤s
is temporal. Separate the g finite patches and their witness disks
by translation. Install 32Qa distinct planar clones near each label,
preserving every static sign. This uses 32QgWa≤16QM≤n/2 labels.
Place remaining labels outside all witness disks. Use arbitrarily
small generic perturbations throughout.

Now expose independent priorities in Q equal slots. Keep exactly a
clones of each label from slot l if possible, and none of that label
otherwise. A label fails with probability at most exp(−14a) by the
binomial lower tail with mean 32a. Failures are independent across
labels. The chance of losing ≥gW/4 labels is at most

    2^(gW) exp(−14a gW/4) = exp(−Ω(M)).

Complete the selection to exactly M with outside labels. At the end
of slot s the static disk for (s,y) now realizes the original cell
trace on successful labels with multiplicity a. These slot cuts are
actual prefixes. Although the auxiliary priorities determine the
construction, existence of such a mask is a property of the order.

Project a proposed strong net to successful original labels among
its chosen clones, and also mark all failed originals. The partition
property gives gQ/2 tests avoiding the net; each must contain <k kept
sites. Hence fewer than gQk/(2a)≤gQd/16≤gW/4 successful labels are
unmarked. The net therefore needs ≥gW/2=Ω(Md/k) sites. This yields
(2) without permission to choose deleted points as net points.

## 5. Transfer to all balls on a random lacunary sheet

For generic planar positions, assign height δ^(n+1−i) at rank i,
where δ>0 is sufficiently small depending only on the planar positions.
The [lacunary reduction §1](../c1-lacunary-disk-prefix-history/README.md)
realizes every disk-prefix trace by a ball, proving the lower transfer.
On every surviving subsequence the successive ratios are still ≥1/δ,
and all the same four-row lower bounds hold. Thus every ball missing
the last survivor contains a disk-prefix subtrace losing ≤4 hits.
For k≥8 use (1) at k−4 and include that last survivor; smaller k take
everyone. Closed traces can be opened on finite samples.
This is an estimate for **all** balls on those lifted samples, not
a new general upper bound for free C1 or for unit-ball witnesses.

Run `python3 -B check.py` for finite controls. They exercise the
compression, cutoff refinement, and lower incidence/partition transfer,
not the asymptotic union bounds.
