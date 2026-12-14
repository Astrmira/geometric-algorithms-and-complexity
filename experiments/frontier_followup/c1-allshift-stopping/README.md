# Starting the clock at the first occupied ancestor

Under exactly the assumptions of [the whole-table rank obstruction](../c1-allshift-rank/README.md),
improve the bound to
$$
 \sum_{r\text{ dyadic}} r\,τ(r)
 =O\left(WD²\frac{(\log\log(16+D))²}{\log(2+D)}\right).
$$
In particular for N unit weights and D=Θ(log N) the number of
full-log dyadic thresholds anywhere is
O_c(log N·(logloglog N)²/loglog N). This still uses all auxiliary
full-level shift tests on the surviving labels; it is not a statement
about arbitrary selected tests or unrestricted 3D samples.

Use §§1–2 there with M=⌊(log₂D)/8⌋, for sufficiently large D,
and J=⌈D/M⌉ blocks. Retain precisely the nonexceptional cells,
meaning the node is nondefective and the horizontal prefix belongs
to S_i, the projection of the common support. Purchase every
exceptional cell of weight ≥r/(8D) per shift as in §3 there, so
ignored mass on a missed test is <r/8. Its integrated cost is
O(WD(M²16^M+D2^{-M})), negligible. Also buy across **all**
shifts every cell of weight ≥r/(8J). The laminar argument of §3
there costs O(WJD) integrated, including the small-threshold
cutoff. A still missed heavy test must have ≥7r/(8J) retained
mass in one pool of one block.

## 1. Disjoint subblocks with a seven-prefix cap

In each pool split the nondefective nodes into subtrees according
to their **earliest nondefective ancestor** (possibly themselves).
These ancestor words are pairwise incomparable. The tested path
therefore meets at most one subtree. In a subtree rooted at
level j, ignore only the root level j. It contributes <r/(8J)
on a missed test by the large-cell purchase. Partition later
levels in this subtree into disjoint ranges
$$
 j+2^u\le i\le e_u=\min(e,j+2^{u+1}-1),\qquad u≥0,
$$
where e is the original block end. There are at most
H=1+⌈log₂ M⌉ nonempty ranges. Within each range group retained
cells by the prefix z of their horizontal word of length l_{e_u}.
These groups partition cells, not atoms inside a cell. For a
query in this pool each range uses at most one group.

At a nondefective node in a range, if it has four incomparable
nondefective descendants **anywhere in the original pool**, then
at most seven prefixes of S_i in the group extend z. Indeed the
root supplies the earlier j in §2 of the rank proof. The segment
of positions from l_{e_u}+1 to l_i has length
≤e_u−i≤i−j. Apply the single-segment argument there with z fixed:
eight extensions give the two auxiliary shifts and all 32 forbidden
signs. Every nondefective node has a retained cell for each such
prefix. This conclusion uses no new total variation test after
regrouping.

Call these nodes wide; all other nondefective nodes are narrow.
On a missed heavy query at least 3r/(4J) remains after ignoring
the root. Thus some range and group and one type contribute at
least 3r/(8JH).

## 2. Weighted clocks and summation

Put B=r/(8JH). For the wide type work in the vertical tree of
the group. At each wide node take the maximum w of its retained
cell weights in this group, zero if empty. Assign length zero
if w<B/M, otherwise min(w,B). Use consecutive intervals along
the path and one random offset modulo B as in
[the truncated clock](../c1-allshift-clock/README.md).
At a crossing buy **all** retained prefixes at the node in the
group, at most seven. Start at the first wide hit in the queried
interval. The queried horizontal prefixes remain projections
of S throughout this range after that hit, since the lengths
decrease and z remains fixed. Thus each later wide activation
through the last such hit gives an actual hit. If the contribution
is ≥3B the dropped weight is at most B (at most M levels) and
clipping leaves length at least B. Every offset works.

For narrow nodes use the maximal narrow subtrees and at most
three covering chains per subtree of the rank proof §4. Restrict
these chains to this range and group. Along each chain organize
the retained cells as a horizontal prefix tree in decreasing
level order (ties in prefix length keep that order). Assign
each cell its own weight w with the same truncations and use
the same weighted interval construction, buying that cell
at a crossing. The narrow hits lie on one such chain and form
a consecutive path segment, as in §4 there. At ≥3B the same
coverage argument applies. Each retained cell is charged at
most three times, since it belongs to just one subtree/range/group
and at most three chains.

For a fixed w the expected number of crossings counted as
purchase indicators is ≤min(1,w/B) when B≤Mw, and zero above.
The sum of r times this bound is O(JH w log(2M)), by summing
a geometric series up to r=8JHw and counting at most
1+log₂ M later dyadic steps. The sum of weights used is at most
3W per shift before the constant purchase factor. Thus all
shifts together cost O(WDJH log(2M)), as claimed. There is no
additional range-count factor in the weight sum.

Run python3 -B check.py to verify the disjoint-range inequalities
and single-cell dyadic estimates over reduced parameters.
