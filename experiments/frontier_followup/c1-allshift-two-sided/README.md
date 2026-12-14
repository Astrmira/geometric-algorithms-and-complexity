# Expiry and arbitrary two-sided menus with diverging active runs

We use the [nonlinear horizontal widening model](../c1-allshift-nonlinear/README.md).
At level i∈[0,d] each label carries an i-bit Y and a (d−i)-bit X;
allow arbitrary holes, repetitions and positive weights totaling W.
Write D=d+1. At shift a∈[0,d] integer choose arbitrary paired words
(s,t) from any relation F_a. A test takes the labels with
$$
 Y=t[:i],\qquad X[:l_i(a)]=s[:l_i(a)],\qquad
 l_i(a)=\max(0,d-i-a).
$$
Require strict linear signs in dimension at most five on one shared
row assignment **only for these selected full-level tests**. This
includes any common 3D placement realizing them by open balls, by
shrinking on a finite roster and lifting to (1,p,‖p‖²). Arbitrary
contiguous level clipping is allowed afterward. Denote by τ(k) the
number of actual labels in a minimum net for **all** selected
k-heavy queries over the joint menu.

**Theorem.** Each of the following suffices for
$$
 \sum_{k∈2^{ℤ}}kτ(k)=o(WD²).
$$
1. Pure expiry: F_a decrease by inclusion. More generally one may
   omit arbitrary shifts from such a menu (see §4).
2. Each paired word has an arbitrary binary on/off history, with
   every maximal nonempty run of availability of length at least
   M, where M→∞ arbitrarily slowly. Runs at the two ends of the
   bank count at their actual lengths. There is no common order on
   the starts, expirations, or reactivations.
3. The finer-repeat condition in §1, or the per-block form there,
   for all target queries except o(D) entire shifts.

In particular with N unit labels, D=Θ(log N), a full logarithm
cannot hold throughout a polynomial threshold band. This is not
an exclusion of rapidly isolated, unrelated query lists at every
shift or of arbitrary ball traces outside this model. It does not
exclude a single hard threshold. The earlier example of
[expiry defeating the release core](../c1-allshift-expiry/README.md)
is consistent with this result; the proof below uses actual hit
paths and no rectangular completion on the expiry part.

## 1. Earlier finer tests, not necessarily the same full words

Let L→∞ with L≤⌊(log₂D)/8⌋, and set
$$
 J=⌊(\log₂L)/2⌋,\quad G=J,\quad H=⌈L^{1/3}⌉,\quad ε=J^{-1/3}.
$$
We work for sufficiently large L. Partition levels into consecutive
blocks of L, possibly shorter last block. Suppose that for each
target test (a,s,t), in a block [f,e] it has an available finer test
(c,s',t') with
$$
 G≤a-c≤H,\qquad
 s'[:l_f(a)]=s[:l_f(a)],\qquad t'[:e]=t[:e].                \tag{1}
$$
The finer test need not itself be a target and may depend on both
the path and block. It suffices to require (1) in blocks where at
least εL/4 actual hit levels occur. In particular an earlier
appearance of the same word pair at such a gap suffices. We prove
the integrated bound O(WD² J^{-1/3}) for these targets. Each
exceptional shift with no such hypothesis can separately be covered
by buying all its cells of weight ≥k/D at integrated cost ≤2WD:
a cell specifies the full Y and horizontal prefix of length l_i(a).

### 1.1 Common actual support

At fixed shift in each block pool by Y[:f],X[:l_e(a)], padding
X on the right with zeros. Let π be the weighted conditional
law of X[:l_f(a)] in this pool. A node is a full Y, including
length, within this pool. Mark it defective if its own horizontal
law differs from π by more than η=2^{-2L} in total variation.

For clarity, the weight of defective nodes summed over shifts is
≤L²W/(2η²). Before fixing X[:l_e(a)], the mean KL cost of observing
the node is
I(Y;X[l_e(a):l_f(a)] | X[:l_e(a)]) in each block and Y[:f]
group. The bit chain rule counts each bit at most L times over
shifts, and H(Y)≤L log 2 by counting suffixes including lengths.
Use Pinsker and sum the disjoint groups, as in
[the common support argument](../c1-allshift-rank/README.md).

Let S be the words of π-mass ≥2η. Every nondefective node contains
an actual label of each word of S (with padding understood). Keep
only cells at nondefective nodes whose horizontal prefixes extend
to S. Dropping the other cells on nondefective nodes costs weight
fraction ≤2η 2^L+η at each node by total variation. The total
weight of all cells not kept, summed over shifts, is therefore
$$
 O(W[L²16^L+D2^{-L}]).
$$
Buy a representative in each such cell weighing ≥εk/D. Since
a cell of weight w pays at most 2Dw/ε integrated, the normalized
cost after division by WD² is o(ε).

### 1.2 A marker must really split

At a≥G call an a-cell flat if its labels all have the same
X[:l_i(a−G)]. The physical set of labels of a flat cell remains
a whole cell at **every** shift from a−G through a. Count each
distinct flat set only once: along a given label the shift intervals
for distinct such sets are disjoint, since a label lies in a unique
cell at each shift. Consequently the sum of distinct flat-set weights
is ≤WD/(G+1). Buy a representative in each distinct flat set of
weight ≥εk/D. This costs O(WD²/(εG)) integrated.

At each k also buy every inclusion-minimal cell over all shifts
weighing ≥k/(εD). These cells are disjoint by prefix laminarity
on each vertical node. The price is ≤εWD/k. For k≤W/(D2^d) use
all distinct complete addresses instead, costing ≤2W integrated;
there are O(D) remaining dyadic k≤W. Thus the large-cell price
is O(εWD²) integrated.

### 1.3 Dense stretches have common endpoint representatives

A missed heavy test takes at least (1−ε)εD hits in cells of mass
in [εk/D,k/(εD)): the lighter hits together weigh <εk.
Every such hit is kept and nonflat at shifts a≥G. Some block
has ≥εL/4 such hits, so (1) applies there and a≥G. Starting from
the first such hit j in this block, drop positions before j+H.
At least εL/8 hits remain, since H=o(εL).

Consider all such qualifying paths at one shift and block, recording
only the kept, nonflat cells in this mass band hit from j+H onward.
A stretch means consecutive entries of one recorded list. For
any recorded position i,
$$
 l_i(c)≤l_j(a).
$$
Indeed i−j≥H≥a−c. The first kept hit j guarantees an S-word
agreeing with s through l_j(a); each later recorded node in the
same pool contains a label of that word. Thus there exists an
**actual representative in its a-cell selected also by the finer
test**: (1) supplies the same t through e and s through l_j(a).
Its needed prefix length l_i(c)≤d−i is unpadded. The representative
may depend on the path; the next step accounts for this explicitly.

## 2. Counting stretches

Fix a shift and block, and let n be the number of kept nonflat
cells in the mass band there. A stretch is determined by its first
and last cells: the earlier one determines every intermediate tested
horizontal prefix, the later one every vertical prefix, and the
band/retention filters are fixed. The stretch is already past
j+H, and clipping cannot remove any intermediate level.

For a maximum successive gap b, the number of distinct nonempty
stretches is at most
$$
 n\,2^{b+O((H+\log L)\log L)}.                                \tag{2}
$$
For the proof fix first and last levels and count stretches with
at most p hits. For p≤2 the count is ≤n2^b: a first cell permits
at most 2^b further vertical words if the two positions are within
b, and the horizontal prefix is fixed.

For longer stretches choose an interior median hit U at a given
level. Consider the simple bipartite graph of first and last cells
occurring with that median. For each edge choose one realizing
path and finer test. Split edges by:

* the gap a−c;
* the extra horizontal bits of s' from l_i(a) to l_i(c) at
  **each** endpoint i;
* which of two fixed marker labels at U is missed by the finer
  test, breaking ties deterministically. Such labels can be chosen
  differing through the length at a−G since U is nonflat. At
  least one misses at c≤a−G, and both are in the original a-test.

There are at most 2H·2^{2H} classes for fixed endpoints' levels.
Within one class each endpoint cell has a **single** actual
representative good for all its incident edges, by §1.3 and the
fixed extra bits. On these representatives both tests select
exactly the two endpoints among the graph vertices: other cells
at those same levels already fail the a-prefixes, which the finer
test preserves. The marker is common and has opposite signs.
The [rank-five edge lemma](../c1-head-sparse/README.md) therefore
bounds the number of edges in this class by 193 times the number
of incident vertices. That lemma interpolates the two tests to
zero at the marker and uses planarity in the resulting affine
dimension at most three after a random restriction.

Write F_p for the maximum count over fixed endpoint levels.
Summing vertices over the U at one median level counts possible
half-stretches, at most 2F_{⌊p/2⌋+1} before the class factor.
Thus
$$
 F_p≤ n2^b+772 LH\,2^{2H} F_{⌊p/2⌋+1}\qquad(p≥3).
$$
The depth is O(log L) since p−2 halves. Sum over endpoint levels
to get (2). The exponent apart from b is o(√L).

## 3. Sampling and integrating

For h=1,…,J split each recorded path at gaps larger than
b_h=⌊L/2^h⌋. Let C_h be the number of resulting nonempty pieces.
Then Σ_h b_h C_h≤3L: the initial pieces cost at most L and
each gap e charges less than 2e by geometric summation. Some h
therefore yields a piece with ≥εJ b_h/24 hits on every path
of length ≥εL/8 (h may depend on the path).
Sample each of the n cells independently with probability
min(1,120/(εJ)), buying one actual label from it. In the
nontrivial case each such piece is missed with probability ≤exp(−5b_h).
By (2) and b_h≥√L−1, the expected number of missed target pieces
over all h is O(n/J). Buy one label on each missed piece. This
hits every qualifying path at cost O(n/(εJ)).

A cell of weight w contributes only at k≤Dw/ε; sum k
geometrically, then sum over D shifts. The integrated cost of
this step is O(WD²/(ε²J)). Together with §1 and ε=J^{-1/3}
this proves the finer-repeat claim.

## 4. Consequences for menus changing in both directions

For decreasing lists available at an arbitrary subsequence of shifts,
a target shift a with any available predecessor c at gap in [G,H]
automatically satisfies (1). Those without such a predecessor number
O(DG/H): in chunks of H consecutive shifts only the first G
positions from the first available one can fail. Their integrated
price is O(WD²G/H), absorbed. Use L=⌊(log₂D)/8⌋.

Now allow arbitrary two-sided histories of individual pairs with
minimum active run length M→∞. Choose
L=min(⌊(log₂D)/8⌋,⌊M/4⌋). At a position at least G after the
start of its run, the same pair was available G earlier, so §1
applies. For positions less than G after the start, partition
the shift axis into consecutive chunks of length ⌊M/2⌋. In each
chunk, at each shift b form the union of pairs seen **as fresh**
at positions up through b in this chunk. This union is a subset
of F_b: a fresh pair had at least M−G further steps of availability
including its current position. These submenus increase within
the chunk, giving O(D/M)=o(D) increasing chains overall. Apply
[the nonlinear release theorem](../c1-allshift-nonlinear/README.md)
to those submenus. They cover every fresh position. Uniting these
nets with the finer-repeat nets proves the theorem.
