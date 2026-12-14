# Nonlinear menus: only first availability on each release chain is expensive

Use the horizontal widening roster: D=d+1, arbitrary positive weights
totalling W, arbitrary holes or copies. At level i∈[0,d] a label has
an i-bit Y and a (d−i)-bit X, padded by zeros on the right to d bits.
At shift a∈[0,d] take an **arbitrary** relation F_a of binary d-bit
word pairs. Its full-level test (s,t) takes exactly
$$
 Y=t[:i],\qquad X[:l_i(a)]=s[:l_i(a)],\qquad
 l_i(a)=\max(0,d-i-a).
$$
Assume only these full-level tests have strict linear signs on a
common assignment of rows in dimension at most five (in particular,
any common 3D ball representation suffices by the lift (1,p,‖p‖²)
and a slight shrink of open balls on finite samples). We also allow
arbitrary contiguous level clipping afterward. Let τ(k) hit the
whole menu at threshold k by actual labels.

Partition the shifts into m subsequences such that within each,
in increasing shift order, the relations are nondecreasing by
inclusion. There is **no other requirement** on a relation: arbitrary
sparse enumerations, nonlinear graphs and nonfunctional relations
are all allowed. Put A=log(2D/m). Then
$$
 \sum_{k∈2^{ℤ}} kτ(k)
 = O\left(WD²\frac{\log²(2+A)}{A^{1/5}}\right).                 \tag{1}
$$
Thus m=o(D) rules out cWD/k cost at a positive fraction of D
dyadic thresholds, including a full-log polynomial band when
D=Θ(log N), W=N unit weights. This covers:

* The same arbitrary word-pair list at every available shift.
* A completely arbitrary release threshold G(s,t), with the pair
  admitted exactly at available shifts a≥G(s,t).
* Any sublinear dictionary of unrelated nonlinear lists, selecting
  one list independently at each shift; or an interleaving of
  sublinearly many unrelated release rules.

An unavailable shift may be omitted from all chains, without
changing the bound. In particular only one available shift may
remain hard. This is not a bound for unrelated ball traces or
for arbitrary per-shift deletion or expiry of pairs.

## 1. Extract a Cartesian core, with no counting of nominal labels

Fix level blocks [f,e] of length L≤D (last possibly shorter). Fix
one block, an f-bit vertical exterior y, and a shift a. For any
horizontal prefix x define
$$
 C_a(x)=\{v: |v|=e,\ v[:f]=y,
             \exists(s,t)∈F_a:\ s\text{ extends }x,\ t[:e]=v\}.
$$
At each horizontal exterior z of length l_e(a) let
$$
 G_a(z)=\{u: |u|=l_f(a),\ u\text{ extends }z,\ C_a(u)=C_a(z)\}.
$$
The rectangle G_a(z) × C_a(z) consists of **actual projected
tests**: every pair has some realizing extension in F_a, with
no requirement that these extensions use the same continuation.
This gives all needed signs on the original block. We introduce
no auxiliary geometric tests outside the given menu.

At level i in the block an a-cell is specified by i,Y and the
horizontal prefix x of length l_i(a). Use y=Y[:f], z=x[:l_e(a)].
Call the cell bad if x is not a prefix of any member of G_a(z).
For any fixed label in such a cell with padded address X,
$$
 C_a(X[:l_f(a)])\subsetneq C_a(X[:l_e(a)]) .                 \tag{2}
$$
Indeed that particular extension would otherwise certify a good
cell. This works even if l_f(a) exceeds the unpadded length of X,
since this step concerns only possible query prefixes.

Fix the label and one shift chain. For a given v extending y of
length e, membership of v in C_a(X[:l_e(a)]) is nondecreasing
along the chain, since both the relation and the prefix cylinder
grow. If v first occurs at a₀, every subsequent chain member
a≥a₀+L satisfies
$$
 l_f(a)≤l_e(a₀),\qquad v∈ C_a(X[:l_f(a)]).
$$
The same witness pair still works. Thus v can witness (2) at
at most L integer shifts on this chain, regardless of its gaps.
There are at most 2^{e−f} possible v. Since a label belongs to
just one block, summed over all shifts the total bad cell weight
is at most mL2^L W.

At threshold k buy representatives of all bad cells weighing
≥k/(4D). A missed test has bad mass <k/4, and the integrated
bill is ≤8WDmL2^L by geometric summation.

## 2. One suffix, not one replacement per hit

For a target path (s,t) at shift a in this block, including levels
without hits, take y=t[:f] and z=s[:l_e(a)]. The positions where
s[:l_i(a)] extends to a member of G_a(z) are a **suffix** since
the lengths decrease. Intersect with the allowed interval. If the
intersection is nonempty, choose one extension u in G_a(z) at
the first retained position; it agrees at every later retained
position. Also t[:e]∈C_a(z). Hence the exact nonbad portion on
this block is the projection of one core test (u,t[:e]), clipped
to this intersection. There is no substitution of a superset.
In particular we need not know the target's own longer horizontal
bits once earlier levels were discarded.

These replacements can differ from block to block. For precision
we give the cost of hitting even arbitrary concatenations of one
such clipped core per block, always at one common shift. Their
joint rank outside each individual block is **not** presumed.

## 3. Local repair and parameters

Apply the block argument of
[the drift estimate §1](../c1-allshift-drift/README.md) at
threshold k/2 with no exceptional blocks. The same proof applies
to these concatenations:

1. The admissibility of an a-cell for a later local rectangle
   at shift b is determined by its own prefixes. The lack of
   such a b with g≤b−a≤B costs O(WD²g/B) integrated by the
   per-label chunk count; neither concatenation nor clipping
   affects this count.
2. In each block at most one exterior at each candidate b
   applies along the chosen local path. Since there is now
   exactly one rectangle per exterior (possibly empty), its
   admission set is an interval. The runs and two-shift
   colour forests of [the rectangle proof §3](../c1-allshift-rectangles/README.md)
   use only labels **inside this block**. All earlier witness,
   marker and descendant signs are certified there by §1 above.
   The proof discards O(B²) positions per block and leaves
   O(⌈L/g⌉) path segments there. Collective laminar purchases
   to cover discarded mass cost O(WD²B²/L) integrated.
3. At fixed a the roster cells in those forests occur at
   most 2B times, since a label determines its unique block
   and its unique exterior at every shift. The truncated
   within-shift landmark sampling in the drift proof therefore
   costs O(WD² log(2B)log(2g)/g) integrated. The proof requires
   only O(D/g) total segments in a query, not agreement of
   their choices across blocks.

All rank uses are local on one block and on uncut projected tests;
all clipping enters only in the path covering. The dyadic k/2
reindexing costs a factor two. Together with the bad-cell bill,
for 1≤g≤B≤L this proves
$$
 \frac{\sum_k kτ(k)}{WD²}
 =O\left(\frac{mL2^L}D+\frac gB+\frac{B²}L+
         \frac{\log(2B)\log(2g)}g\right).
$$
Choose L=⌊(log₂(D/m))/2⌋ for sufficiently large D/m, then
g=⌊L^{1/5}⌋, B=⌊L^{2/5}⌋. For bounded D/m buy all cells weighing
≥k/D separately at each shift, costing ≤2WD² integrated.
This proves (1).

Run python3 -B check.py for exhaustive nonlinear toy relations,
nested transitions, sparse random rosters, padded prefixes,
interleaved chains, and the exact suffix replacement. The
rank-five implication is deductive, not a sampled inference.
