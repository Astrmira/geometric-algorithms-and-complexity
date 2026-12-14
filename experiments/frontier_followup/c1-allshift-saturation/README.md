# The moving opposite diagonal: saturation instead of drift

Use the same horizontal widening tests as in
[the prefix-rank drift bound](../c1-allshift-drift/README.md),
but **no geometric representation or common direction is required
here**. At a given shift a the query pairs may be any subset of a
translate of a binary direction with prefix ranks R_a. Different
shifts can use completely unrelated directions. Additional interval
clipping is allowed.

For every shift a, partition its levels into at most J consecutive
blocks. Mark at most U levels per shift (possibly different ones at
different shifts) as exceptions. Suppose that at every unmarked
level i within block [f,e] at shift a,
$$
 R_a(l_f(a),e)-R_a(l_i(a),i)≤h.                              \tag{1}
$$
Then the joint strong net number at **each** threshold k>0 obeys
$$
 τ(k)≤ O\left((W/k)[U+J(h+\log(2D))]\right).                  \tag{2}
$$
This is a conditional pointwise estimate, not a contradiction to
the unconstrained one-shift lower bound. We may even replace (1)
by the non-affine condition that any fixed tested pair of prefixes
at i admits at most 2^h distinct extensions to the two block
prefixes in the selected menu.

Indeed buy one representative from each inclusion-minimal cell
weighing ≥k/(2U), omitting this step if U=0. All cells of all
shifts together are laminar at fixed level and Y, and otherwise
disjoint. Thus this costs ≤2UW/k. A missed heavy test has ≥k/(2J)
weight in unmarked levels of one block. At fixed a consider the
distinct nonempty traces there restricted to unmarked levels, allowing
all clippings. Each label is in at most D²·2^h such traces: its
prefixes fix a fiber of the projection from the two block prefixes
of cardinality at most 2^h by (1), and these longer prefixes suffice
for the entire block. Each clipping intersects the block in one
interval. The label belongs to just one block. Hence over all
shifts there are ≤2JD³·2^h W/k traces of relevant mass, by summing
the incident weights. Independently sample original labels of weight
w with probabilities 1−exp(−2Jw log(2D³·2^h)/k). A fixed relevant
trace is missed with probability at most 1/(2D³·2^h); buy one
actual label from each missed trace. The expected bill gives (2).

## Reversals escaping the coarse staircase

Put m=d−a. On the first block [0,m] it suffices to bound
$$
 \max_{0≤i≤m} [R_a(m,m)-R_a(m-i,i)]≤h.                       \tag{3}
$$
All later levels are vertical-only, so we may drop (1) there:
combine **all shifts** on those tails as path segments in the trie
of Y, with each vertex carrying all labels at its own Y. A heavy
query either has ≥k/2 on the first part or ≥k/2 on the tail.
For the tail, assign a vertex weight interval after the sum of all
strict ancestor weights, as in
[the path lemma](../c1-allshift-repair/README.md), and take one
representative at each vertex meeting a common offset lattice of
period k/2. Every such segment is covered, at expected cost ≤2W/k.

For the query graph t=M_a s+b_a with M_a reversing the first m
positions and leaving the rest fixed, the first i vertical bits
and m−i horizontal bits together determine the entire first m bits,
so (3) holds with h=0. This family couples every local block before
m and defeats the fine Cartesian deletion strategy, but already
has τ(k)=O((W/k)log(2D)) by (2). In fact for **any** perturbation
of each M_a by a matrix of rank ≤r, (3) holds with h=2r: the
dimension of each prefix projection changes by ≤r by the rank
inequality. This also applies to arbitrary row replacements in at
most r rows per shift. Thus r=o(D) excludes even a single full-log
threshold in this family. This use of rank measures word couplings,
not geometric sign rank.

More generally for a permutation graph at a, let A denote its
vertical indices 1,…,m read as horizontal positions via the
permutation. The dimension R_a(m,m) equals m plus the number u
of elements of A exceeding m. The dimension R_a(m−i,i) equals
m minus the number of j≤i whose horizontal index is ≤m−i.
If all but r vertical indices among 1,…,m are paired within distance
p of position m+1−j, then u≤p+r, and at most p+r positions
overlap at any such cut. Hence h=2(p+r) works. This includes
per-shift permutations in displacement bands p=o(D) around the
moving reversal, even with no fixed shortlist of permutations.

These are estimates for the prescribed menu, not upper bounds
on unrelated extra ball traces.

Run python3 -B check.py for exact finite projection, extension,
and displacement checks.
