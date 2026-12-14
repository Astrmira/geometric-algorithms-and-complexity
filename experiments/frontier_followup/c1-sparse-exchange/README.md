# Arbitrary sparse restrictions by moving only survivor paths

Write Z=log₂ N. For every sufficiently large N there is **one**
N-site rational sample in three dimensions, with a finite library of
open unit balls with rational centers containing B(0,1−η) for any
fixed 0<η<1, for each of the following regimes:

* fixed A>0: B=Z^A, G=Z;
* fixed 0<α<1/2: B=2^(Z^α), G=Z^(1−α) log₂ Z.

Simultaneously for **every** M-site subset and integer k≥1 with
kN/M≤B, its strong net for library balls containing ≥k of those M
sites has size

    Ω(M min{1,G/k}).

For example, taking A=10 one may keep just N/Z⁵ sites, selected
adversarially after seeing all geometry, and still obtain the full
logarithmic normalized cost up to k=Z⁵ (above the trivial saturation
scale). No run, mask, complexity or balance assumption. In contrast
to [description exchange](../c1-description-exchange/README.md)
this is a **finite** theorem, not one sequence for all N and starts.
The first regime matches the ordinary VC and trivial upper bounds.
Compare the worst-case finite question of
[Cao, Xiao & Zhao](https://arxiv.org/abs/2612.15139); this does
not give a full logarithm across a polynomial band of thresholds
on the same set.

## 1. Table and target

Use the switch table of [hereditary exchange](../c1-hereditary-exchange/README.md)
with d rounds, each having an independent uniform permutation on
each first-digit line, then three identity updates (a,z,c).
Change radices to (H⁴,H,H⁴,H), H=2^b, b divisible by four. Put

    n=H^(10d), m=n/H², s=floor(min{b,log₂(d/b)}/4).

Assume b→∞, d/b→∞, db=o(H), so d 2^(−s)/(sb)→∞. Retain a uniform
m-subset of input labels independent of all permutations. The other
positions are still available to paths. At an identity update x→y
a path reports all labels in (x,y] if increasing, none otherwise.
Following a permutation costs no reports. Reports are distinct
along one path by the highest differing input digit, as before.

We show there is a choice so that for **all** disjoint retained
marks S and unmarked survivors U, w=|U|, and integers j satisfying

    s≤j,   mj/w≤H^(1/4),   |S|≤γsw/j,

some path misses S and reports ≥c₀dj labels of U. Here γ=1/1024
and c₀=1/32 suffice. Instead of moving all n paths and losing a
density factor, maintain paths at exactly the w positions occupied
by U. The main issue is matching enough *actual* survivor endpoints
without paying for a separate arbitrary subset cut every round.

Call an entry normal if every permutation line has retained
fraction ≤4/H². Given all permutations the retained positions at
every entry and exit are uniform m-subsets. By hypergeometric
tails and union bound all entries are normal with probability
1−o(1) (line mean H²). Also after each permutation call a retained
site dirty if another retained site shares its a- or c-line.
The expected number per round is ≤2m/H by pair counting.
By Markov and union over rounds, with probability 1−o(1) every
round has ≤m/(100 H^(1/4)) dirty sites, because d=o(H^(3/4))
in the applications below. **Include this last growth condition**
in the lemma. These global good events are intersected at the end,
never conditioned on while revealing switches.

## 2. Compressing the endpoint cuts

Fix a normal entry, marks, past and a putative U profile v, the
fractions per mixing line in multiples of H^−4, replicated over
its output positions. Write u for the mark profile; v+u≤4/H² and
sum v=w. With all nonidentity coordinates fixed, split z into
consecutive bands of length H^(7/4). A left bin fixes band and c,
allowing all a; a right bin fixes band and a, allowing all c.
There are n/H^(11/4) bins of each kind. A cut deletes any bins
of either kind. Keep the mass v at positions in neither deleted
bin. Consider every cut leaving ≥w/2 mass.

On each fixed (a,c) column (other coordinates held fixed), each
band has kept mass ≤4H^(−1/4)<1. Greedily take consecutive whole
bands up to first reaching 16j kept mass, three times to make a
chunk (lower, middle, upper); repeat disjointly until exhausted.
Each complete chunk has mass ≤51j. Incomplete tails lose at most
51jn/H⁴=o(w) by mj/w≤H^(1/4). So there are ≥w/(128j) chunks.
Remove chunks of full u-sum >s/2, at most 2γw/j; ≥w/(256j) remain.

First reveal only marks. Under independent mark bits of means u,
each remaining chunk is entirely clean with probability ≥2^(−s)
by log₂(1−u)≥−2u. By independence and Chernoff, except with
probability exp(−Ω(w 2^(−s)/j)), at least

    W=w 2^(−s)/(512j)

are clean. Conditioning on exact counts per mixing line costs
≤(H⁴+1)^(n/H⁴) by the integer binomial mode; this gives the correct
law. Union over profiles costs at most the same factor, and all
cuts cost 2^(2n/H^(11/4)). Both log costs are o(W) since
W≥n/(512H^(5/2)). Thus this stage succeeds simultaneously for all
such profiles of total w and all qualifying cuts with the same
order of failure exponent.

Now fix actual U and condition on any successful mark placement.
Use independent bits of means v/(1−u) on remaining positions,
conditioning again on counts as above. For each qualifying cut,
each clean chunk has expected ≥16j actual U in the middle before
conditioning, and the chunks are independent. No chunk reaching
j costs exp(−Ω(Wj)). Also for **any** cut, if the union of deleted
bins has v-mass >w/2, the complementary positions have expected
U count ≤(w/2)/(1−4/H²)≤0.6w. Having ≥0.8w U there costs
exp(−Ω(w)) by the upper tail. The cuts and count correction are
absorbed in both bounds. Thus the conditional second-stage failure
probability is exp(−Ω(w 2^(−s))).

For fixed w,j,S iterate the first bound over any ≥d/4 specified
rounds requiring normal entry and first-stage failure. For fixed
w,j,S,U likewise iterate the second requiring normal entry,
first-stage success and second-stage failure. These are past-only
conditional estimates. The first union costs log O(d+swb/j)
since m j/w≤H^(1/4); the second costs log O(d+wb) using
binomial bounds on U. Both are absorbed by d 2^(−s)/(sb)→∞.
Summing over w,j is harmless since w/j≥n/H^(9/4).
Intersecting with §1 gives ≥d/2 successful rounds per triple.

## 3. Exchange

On each successful round follow the permutation, then greedily
pair distinct unused nondirty U endpoints (a,z,c),(A,Z,C), z<Z,
whenever the column (A,c) across (z,Z] has no marks and ≥j U.
Swap both directions in digit order. The four end moves lie on
the two endpoint lines of each site, hence are safe. The reverse
middle is decreasing. Paired paths need not have disjoint interiors.

If fewer than w/16 pairs are obtained at maximality, cut all left
and right bins having no unused nondirty U. More than 0.8w U
are outside the cut by §1, hence it leaves ≥w/2 profile mass by
stage two. A clean chunk with j middle survivors now exists.
A kept positive-mass position in its lower third has an uncut
left bin, and one in its upper third has an uncut right bin.
Pick available endpoints from these bins: their z coordinates
stay inside their respective thirds since boundaries are whole
bands. They form a further valid pair, a contradiction.

Neutral moves on unpaired paths and failed rounds maintain the
claimed occupancy invariant. Summing gives ≥wdj/32 reports;
averaging proves §1. The use of bins avoids any assumption of
pointwise spread of U or independence after the cut is chosen.

## 4. Finite placement

Take b rounded up to a multiple of four from 8(A+2)log₂ Z or
8 Z^α respectively, d=floor(Z/(12b)). Then m≤N^(5/6),
ds=Θ(G), and the growth assumptions hold. Take ceil(N/m)
isolated copies of the same table and restrict to N retained
sites arbitrarily. This is the strict unit-ball realization of
[Note 117 §1](../../../notes/117_shared_polylog_thresholds.md)
as used in hereditary exchange §5: prepend an unchanged lowest
identity digit selecting the copy, take sufficiently large integer
base and rational cylinder parameters with center norms <η.
Deletion preserves all strict signs.

Ignore copies with fewer than mM/(4N) selected sites, losing
≤M/2. In each remaining copy with l selected sites set
j=max{s,ceil(k/(c₀d))}. If at most γsl/(2j) are marked, then
w≥l/2 and mj/w≤8(N/M)j≤8B(s+1+1/c₀)≤H^(1/4) eventually.
The lemma gives a missed heavy ball confined to that copy.
Summing the necessary marks proves the theorem.

Run python3 -B check.py for reduced exact controls of the cut
and exchange mechanism, not a verification of asymptotic tails.
