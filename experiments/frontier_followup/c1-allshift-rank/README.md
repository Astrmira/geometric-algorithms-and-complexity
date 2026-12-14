# Whole horizontal widening in rank five: no balance assumption

Use the label, weight, pool and **union** notation of
[the truncated clock](../c1-allshift-clock/README.md).
Assume a common representation of the labels by rows of dimension
at most five on which **every** full-level test, every shift and
every query word pair, has its prescribed strict linear signs.
This holds in particular if the full table on the surviving labels
is represented by open balls on a common 3D placement, by shrinking
each ball slightly and lifting the rows to (1,x,‖x‖²).

Even allowing arbitrary positive weights, arbitrarily sparse holes
and duplicates, and enlarging the test family by **all contiguous
level restrictions**, we have
$$
 \sum_{r\text{ positive dyadic}} r\,τ(r)
 =O\left(\frac{W D²}{\log\log(16+D)}\right).                  \tag{1}
$$
No signs for level-restricted tests are required. Here D=d+1 is
the number of levels. In particular on N labels of unit weight
and D=Θ(log N), at most O_c(D/loglog D) dyadic thresholds anywhere
can cost ≥c(N/r)log N. A full logarithm on a common polynomial
band therefore cannot follow from this architecture, even allowing
the **union** of shifts at every threshold. Unlike the
[typical-balance argument](../c1-allshift-typical/README.md),
this uses a rank hypothesis. It does not cover a sparse *selection*
of realizable tests if the auxiliary full-level tests are absent,
nor arbitrary other balls.

## 1. Common support on every surviving node

For clarity the label at level i has a vertical i-bit word Y and a
horizontal (d−i)-bit word X padded to d bits with zeros. A test
takes, within the allowed level interval,
$$
 Y=t[:i],\qquad X[:l_i]=s[:l_i],\qquad l_i=\max(0,d-i-a)
$$
for d-bit s,t and shift a∈{0,…,d}. Prefix lengths count digits
from 1. For an integer M between 2 and D divide the levels into
consecutive blocks of M, possibly shorter at the end. At a given
shift, group a block [f,e] by Y[:f] and X[:l_e]. Call a nonempty
group a pool, and a full Y within it a node. A cell specifies node
and X[:l_i]. Write π for the weighted pooled law of X[:l_f].

Mark a node defective if its own conditional law of X[:l_f] is
more than η=2^{−2M} away from π in total variation. Over all
shifts, the sum of defective weight is ≤M²W/(2η²): before fixing
the horizontal prefix, conditional information
I(Y;X[l_e:l_f] | X[:l_e]) sums over shifts to at most M H(Y),
since each bit's chain-rule term occurs at most M times. Within
fixed block and Y[:f] we have H(Y)≤M log 2. Apply Pinsker and
sum, as in the truncated clock.

In a pool write S for the X[:l_f] words of π-probability ≥2η.
**Every** nondefective node contains each word in S, even where
that word reaches beyond the label's unpadded digits. At level i
write S_i for the set of their prefixes of length l_i. Ignore
cells outside S_i on the nondefective nodes: at each such node
their weight fraction is ≤2η·2^M+η, by total variation and
the common prefix of length l_e. We call defective and ignored
cells exceptional. These definitions precede the choice of r.

## 2. One horizontal split, four incomparable continuations

Consider a pool at the present shift a. Suppose there are
nondefective nodes of levels j<i on one vertical path, with the
level-i word y. Suppose also that **four pairwise incomparable**
nondefective descendants of y occur in this pool. Then
$$
 |S_i|\le 7^{\lceil M/(i-j)\rceil}.                         \tag{2}
$$

To prove it, partition the bit positions l_e+1,…,l_i into
consecutive segments of length i−j (the last possibly shorter).
At each segment and for each fixed S_i prefix up to its start,
there are at most seven extensions to the segment end. If there
were eight, let p be their first split bit. At least four distinct
extensions continue on one side; choose four words of S witnessing
them, and a fifth word of S on the opposite side. The four differ
within the segment ending at or before p+i−j−1. In particular
p≥1 and p≤l_i≤d−i.

Use two **auxiliary** shifts b=d−i−p and b+1. At level j these
test horizontal prefix lengths p+i−j and p+i−j−1, respectively.
These are available without padding since p+i−j≤l_j and j<i.
For the first three of the four words choose actual labels at the
j-node having those words, possible by §1. Vary s over the four
words (extended arbitrarily to length d). Both shifts select
exactly the indicated label among the three or none at the
fourth choice. Use one actual label of the opposite word at the
i-node as marker: at length p it misses, at p−1 it hits.

Take three of the four incomparable descendants. Each has an
actual label with the first of the four words. At its level k>i
both shifts use at most p−1 horizontal digits, so those labels
always pass the horizontal test. Vary t among leaves through
the four incomparable words: exactly the indicated descendant
label or none passes, independently of s. Both ancestor nodes
pass vertically throughout. Thus the seven labels admit all
32 choices of optional singleton in either triple and optional
marker. This contradicts the rank-five obstruction of
[the seven-label argument](../c1-head-obstruction/README.md):
interpolate to zero on the marker, descend to dimension four,
normalize by the empty endpoint test, and obtain a K₃,₃ in a
three-dimensional polytope graph. This proves (2). Notice the
auxiliary shifts can differ substantially from the present shift;
no count of repeated tests at nearby scales is used.

## 3. Remove extreme cell sizes

For 0<ε≤1/8, εM≥64, buy every exceptional cell of mass ≥εr/D
at every shift, using one actual representative apiece. Summing
r over dyadic thresholds costs at most 2D/ε times the exceptional
weight, hence
$$
 O\left(\frac{WD}{ε}(M²16^M+D2^{-M})\right).                 \tag{3}
$$
At each r also buy every cell of mass >r/(εD) across all shifts
collectively: cells on a given full Y are nested or disjoint.
One representative per inclusion-minimal such cell therefore
suffices, costing ≤εWD/r. As there are at most D·2^d distinct
complete labels after merging duplicates, simply buy all for
r≤W/(D·2^d), costing ≤2W integrated. The rest of the large-cell
bill is O(εWD²), since only O(D) thresholds up to W remain.

A missed heavy test has ≥(1−ε)εD hit levels of nonexceptional
moderate cells, where moderate means weight in [εr/D,r/(εD)].
A block therefore has ≥(1−ε)εM/2 of them. Let j be the earliest.
After dropping levels i<j+g with g=⌊εM/16⌋, at least εM/4
remain. They all use one pool. Each remaining i satisfies one of:

* Small horizontal list: |S_i|≤C where C=7^{⌈M/g⌉}, by (2)
  if there are four incomparable nondefective descendants.
* Narrow vertical subtree: the node at i has at most three
  incomparable nondefective descendants in the pool.

At least εM/8 of these hits are of one type. We design two nets
in advance, without knowing j or the path.

## 4. Two one-dimensional clocks

Use period h=⌊εM/8⌋. For the horizontal-list case, at each
nondefective node with |S_i|≤C activate it if at least one
nonexceptional moderate cell is present. Give activated nodes
the inclusive number of activations along their ancestor path
in the pool. Buy at one residue modulo h, taking representatives
on **every** prefix of S_i at those nodes (not only moderate
ones). Existence is guaranteed by §1. This costs on average at
most C/h per active node.

To see coverage, start at the earliest of the ≥h hits of this
type. The queried prefix belongs to S_i there. At every later
level of the block it still belongs to the corresponding S
projection, since the tested lengths decrease weakly. Up to the
last such hit all activations on the path therefore give genuine
hits, and the activation numbers are consecutive. Every residue
works.

For the narrow case, consider only nondefective nodes with at
most three incomparable nondefective descendants. The property
is hereditary among nondefective descendants. In each maximal
such subtree the nondefective nodes are covered by at most three
root-to-leaf chains (take the maximal words). The maximal
subtrees are disjoint, so each node occurs at most three times.
On each chain put the nonexceptional moderate cells in a horizontal
prefix tree: visit levels in decreasing order i, so l_i increases
weakly. Equivalently a cell's predecessors are its strict earlier
chain positions whose horizontal words are prefixes of its word,
including equal words at earlier positions. They form a chain.
Give each cell its inclusive predecessor count and take one
residue modulo h. The cost averages at most 1/h per cell per
chain.

Indeed the narrow hits on a path belong to a single maximal
subtree. A chain extending their deepest word contains all of
them. The interval between the shallowest and deepest such hits
lies within the allowed query interval and along the vertical
path. On this part of the chain the cells matching the horizontal
query have consecutive predecessor counts: between two hits every
predecessor of the second in that position range also matches.
The ≥h hits force every residue.

Both constructions sum to O(C/h) per nonexceptional moderate
cell on average, since every activation can be charged to such
a cell. A cell of mass w is moderate only when r≤Dw/ε,
so the integrated cost over all shifts is
O(C WD²/(M ε²)). Add (3) and the large-cell bill. For sufficiently
large D take M=⌊(log₂D)/8⌋, ε=256/log M (natural log). Then
C≤7^{1+32/ε}=O(M^{1/4}), proving (1). For bounded smaller D
the trivial integrated bound from buying all complete labels
suffices after changing the absolute constant.
