# A moving-diagonal bypass and a different obstruction from word recurrence

This is a limitation of three proof methods, followed by a **positive
upper bound on the same attempted escape**. No 3D realization of the
sparse menu is assumed or proved. The upper bound uses no geometry.

## 1. A succinct affine direction that moves with the cut

Use the ordinary horizontal widening table with d=3n, n a positive
multiple of six. Work in triples, using level 3i, shift 3a, and
n/3≤a≤n/2. Write m=n−a. Each triple consists of a symbol of two
bits and one free bit. At shift 3a use the binary query graph:
for j=1,…,m the symbol of t_j equals the symbol of s_{m+1−j};
the free bit of t_j is bit 3m+j of s (available since 4m≤3n).
Set the rest of t to zero. Thus the prefix of m triples of s
and all m free vertical bits are independent. All calculations in
this section refer to the abstract menu before any roster deletions.
They show why specific sufficient criteria do not apply, NOT that
the traces require large nets.

* On a block of triple levels [f,e]⊆[0,m] with the exterior
  (s[:m−e],t[:f]) fixed, the remaining projected relation identifies
  e−f symbols by reversal. Its minimum rectangle count is
  4^{e−f}: combine all free bits for each common symbol word, and
  two different common words cannot share a rectangle because
  a cross-pair is forbidden. This defeats the small local rectangle
  criterion on long aligned blocks.
* Each tested prefix pair in this block fixes all m horizontal
  symbols but only m free bits in total. Its extensions to the
  longer pair (s[:m−f],t[:e]) have exactly e−f free bits.
  Thus the residual in the [saturation test](../c1-allshift-saturation/README.md)
  is e−f throughout the block, not sublinear in its length.
* At prefix lengths 3m',3m' for m'<m in this bank, the projection
  ranks for the m and m' directions differ by 2(m−m'). Indeed
  there are 6m' bit positions, with 2(2m'−m) paired duplications
  in the first case and 2m' in the second. Free bits were read
  beyond both prefixes. A [drift](../c1-allshift-drift/README.md)
  reference of radius r≥1 therefore serves at most ⌊r⌋+1 bank
  members by the triangle inequality. The product of dictionary
  size and radius cannot be o(n).

## 2. Destroying repeated endpoint edges

Keep levels i=0,…,⌊n/2⌋ in triple notation. At i each label has
arbitrary vertical i-triple word Y and horizontal (n−i)-triple
word X. Suppose the horizontal symbol string contains no adjacent
equal nonempty blocks (is squarefree). Repetitions of addresses,
arbitrary free bits, omissions and weights are allowed.

Consider two shifts a<b. For the **same** earlier label at i
and later label at k>i to occur together in some test at a and
in some test at b, the reversed vertical symbols at i+1,…,k
must equal both horizontal substrings of the earlier label
starting at n−a+1−k and n−b+1−k, of length k−i (one-based).
If k−i≥b−a, equality implies a square of period b−a, impossible.
If k−i<b−a, fix one later label and all earlier labels occurring
with it at both shifts. At a their vertical words and their first
n−a−k horizontal triples are fixed by the later label. Thus
the earlier labels are indistinguishable at b, which reads only
n−b−i<n−a−k horizontal triples. In particular two shifts cannot
produce the [optional-edge toggle](../c1-head-obstruction/README.md)
with earlier vertices on a common level, later vertices on another
common level, each pair isolated at both shifts. This is a direct
failure of that particular certificate, not a sign-rank upper bound.

For a concrete nonvacuous family fix one squarefree word of length n.
At each i include its first n−i symbols with **every** horizontal
free-bit assignment and every vertical word. At each available
shift every label occurs on a path hitting every level from i through
⌊n/2⌋: choose the s-prefix from its X and the remaining paired
symbols from Y, and prescribe the vertical free bits through i.
At later levels X is only truncated and Y is unrestricted.
In particular every label in the first quarter lies on a path with
Ω(n) hit levels at every shift. This is not a claim about the
distribution of path weights.

For completeness, a squarefree ternary word of arbitrary length is
obtained from consecutive differences of the binary digit parity
sequence b_j, j≥0, coding −1,0,1 as distinct two-bit symbols. Here
is an elementary check. The relations b_{2j}=b_j, b_{2j+1}=1−b_j
exclude any factor of length 2p+1 of period p>0. Indeed for a
least such p, even p halves by taking every second entry (including
both endpoints). For odd p, among the first p adjacent pairs each
is either even-starting or its copy p later is even-starting.
All are unequal, contradicting equal entries p apart in this
alternating string. Equal consecutive length-p blocks of differences
would make b_{j+p}−b_j constant through p+1 positions. A nonzero
constant is impossible on the three positions spaced by p, and
zero is the prohibited period.

## 3. The late vertical word pays for its shift

More generally, allow any horizontal symbol library of words of
length n, taking prefixes for the labels, with maximum number of
**distinct starting positions** of any given h-symbol word in the
whole library at most P(1+n/h), for 1≤h≤n, with 1≤P≤n. Count
a position only once even across many words. In particular P
squarefree words work, since equal factors in one must start more
than h apart (distance h would also be a square). The library need
not have bounded cardinality under the position hypothesis.

Let W be total label weight. At each k>0 let τ(k) hit **all**
selected tests of weight ≥k by actual labels, jointly over shifts.
One may take any subset of the above bank and word pairs and clip
tests to contiguous intervals. Then
$$
 \sum_{k∈2^{ℤ}} kτ(k)≤ O(WnP\log²(2n/P)).                       \tag{1}
$$
Thus for P=o(n), only o(n) dyadic thresholds can have τ(k)≥cWn/k;
for one squarefree skeleton the count is O_c(log²(2n)).

Round P up to an integer. Buy one representative of each inclusion-
minimal cell of weight ≥k/(2P) over all shifts. This costs ≤2PW/k
by laminarity on each level and vertical word. For k≤W/((3n+1)2^{3n})
take all distinct addresses instead, so this step costs O(WnP)
integrated. On a missed heavy path with first hit j, the first P
positions from j carry <k/2.

Split the remaining positions into J=1+⌊log₂(n/P)⌋ bands by
distance h≤i−j<2h with h=P,2P,4P,…≤n. At level i≥h and
shift a mark every cell whose last h vertical symbols, reversed,
occur in the library starting at n−a+1−i. Every hit at that
distance from j is marked: the earlier label at j supplies that
substring, by the same identity as in §2. A fixed label at i
belongs to at most P(1+n/h) marked cells over all shifts, since
its reversed suffix is fixed and the starting positions are distinct.

At band h buy every marked cell weighing ≥k/(2Jh). This covers
all outstanding heavy paths because there are at most h positions
per band. A cell of weight w costs ≤4Jh w integrated by geometric
summation. The position bound gives O(JWnP) per band and proves
(1). The proof exploits the **position** of a recurring string,
not the number of different fillings or the ambient sign dimension.

Run python3 -B check.py for finite checks of the word construction,
pair obstruction, suffix marks, affine ranks and residual dimensions.
