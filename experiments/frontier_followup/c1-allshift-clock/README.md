# A truncated clock hits the entire union of horizontal shifts

Let D=d+1. Give each label a vertical binary word Y of length i
(its level, 0≤i≤d), a horizontal binary word X of length d−i
padded on the right with zeros to length d, and an arbitrary positive
weight. Total weight is W. An allowed test chooses two d-bit words
s,t, a contiguous interval of levels, and **any** shift a∈[0,d]
integer. Within the interval it takes exactly
$$
 Y=t[:i],\qquad X[:l_i]=s[:l_i],\qquad l_i=\max(0,d-i-a).
$$
Let τ(r) denote the minimum number of original labels hitting
**all** tests of weight ≥r. In particular, at one and the same
threshold the net must work for every shift, not merely for a
maximizing choice of one shift. We extend the
[pooled-balance obstruction](../c1-sparse-conditional-entropy/README.md)
to this union. No geometric restriction is needed.

Split the levels consecutively into blocks of length M (last one
possibly shorter), 2≤M≤D. In a block [f,e] group by Y[:f].
At shift a group further by X[:l_e]. A positive group is a pool.
At each level i in the block consider the pooled conditional law
of X[:l_i] **over the whole pool**, using label weights. Assume
the largest and smallest positive atoms have ratio at most C,
for every pool, level and shift. Missing addresses are allowed.
Then for an absolute constant
$$
 \sum_{r=2^h,\ h\in\mathbb Z} r\,τ(r)
 \le O\left(W\left[
 \frac{C D²\log(2M)}M + D M² C² 4^M\right]\right).       \tag{1}
$$
In fact one can replace the ratio restriction by requiring maximum
atom ≤C divided by the number of positive atoms, and minimum positive
atom ≥1/(C 2^M). This permits much greater largest-to-smallest
ratios for sparse pooled supports.

For instance at M=⌊(log₂D)/4⌋ and bounded C, the number of dyadic
thresholds with τ(r)≥cWD/r is O_c(D loglog D/log D), **anywhere**
on the positive axis. Thus for unit weights and D=Θ(log N), the
same N-site sample using these tests cannot guarantee a full
Ω((N/r)log N) on any contiguous polynomial band. More generally
the same obstruction holds for any band containing asymptotically
more dyadic steps than this bound. It does not rule out shorter
growing bands, unbalanced pools or other ball traces outside the
specified table. No restriction to injections, dense products,
nested banks or a bounded number of shifts per threshold is imposed.

## 1. Price the exceptions across shifts

At a fixed pool and shift a, a node is one full vertical word Y,
including its length. Let π be the pooled distribution of X[:l_f].
Call a node defective if its conditional law of X[:l_f] is farther
than η=1/(2C 2^M) in total variation from π. Write W_def(a) for
total defective weight at a. Then
$$
 \sum_a W_{def}(a)\le M² W/(2η²).
$$
Indeed take the distribution of weighted labels in one block
and Y[:f] group **before** fixing X[:l_e]. At shift a the mean
conditional KL divergence in nats is
I(Y; X[l_e:l_f] | X[:l_e]). In its bitwise chain rule, any bit
number b≥1 contributes for at most M shifts since l_e<b≤l_f
requires d−e−b<a≤d−f−b. Also H(Y)≤M log 2 by counting the
possible suffixes including length. Sum, use Pinsker and return
to unnormalized weights over the disjoint groups.

A cell means one node and one horizontal prefix at the indicated
length l_i. At threshold r buy one representative of every
defective cell of weight ≥r/(2D), over every shift. A missed
test now takes defective mass <r/2, since at most D such cells
occur in its own shift. A cell of weight w costs at most 4Dw
after dyadic summation. Thus this step costs O(W D M² C² 4^M).

## 2. Truncate the clock on both sides

Write J=⌈D/M⌉ and B=r/(4J). At a nondefective node y of weight
w_y in one pool, let m_y be the number of positive pooled
extensions at its level. Each occurs at y by the minimum
probability and total variation bound. No other extension occurs.
Each cell weighs at most
$$
 v_y=2C w_y/m_y,
$$
since 1≤m_y≤2^M. Set v_y=0 at defective or absent nodes.

Ignore nodes with v_y<B/M. For the others assign length
u_y=min(v_y,B), using zero at ignored nodes. Give each node
a half-open interval of this length starting at the sum of
assigned lengths over its strict ancestors in the pool. Choose
one uniform offset modulo B for this pool. Whenever the interval
meets that lattice, buy a representative in **every** positive
extension at this node. This costs on average
m_y min(v_y/B,1) at a nonignored node.

For a fixed test in this shift and block, the words t[:f] and
s[:l_e] specify one pool, or there are no hits. The levels where
the prescribed horizontal extension has positive pooled mass form
a suffix of the block, since l_i decreases weakly. Intersect this
suffix with the allowed level interval. Throughout the intersection
all nondefective path nodes of positive mass have a genuine hit.
The assigned intervals concatenate along that path, with zero
lengths immaterial. If the nondefective mass of the test in this
block is ≥2B, the ignored mass is <B (or zero) and clipping
at B leaves total length at least B. Thus **every** offset
hits the test. At least one such block exists for a missed
defective purchase in a test of total mass ≥r, since 2BJ=r/2.

## 3. Why summing over all shifts is now affordable

The expected payment summed independently at each r and shift
is an upper bound on the sum of optimal costs, as all offsets
give valid nets and their unions cover all shifts. For each
fixed node at one shift, multiply by r and sum:
* For r≤4J v_y, clipping gives at most 8J m_y v_y in total.
* For 4J v_y<r≤4JM v_y there are at most 1+log₂M dyadic
  choices, each costing at most 4J m_y v_y.
* Above that range the node is ignored.

Since m_y v_y=2C w_y, summing over the disjoint nodes and pools
at each of the D shifts costs O(C W D J log(2M)). Adding §1 gives
(1). It is the **lower truncation** in particular that replaces
the former number of potentially relevant thresholds by log M
for each node. No positive lower bound on the input weights
or finite dyadic range is needed.

Run python3 -B check.py for reduced exhaustive shift/interval/prefix
coverage and exact integration controls. These do not prove the
asymptotic bound.
