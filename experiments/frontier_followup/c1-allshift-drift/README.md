# Moving couplings: sublinear prefix-rank drift, even with all pivot positions occupied

Take the [oblique menu model](../c1-allshift-affine/README.md).
At each shift a choose **its own** affine subspace of paired d-bit
query words over GF(2), or take no tests. Use all pairs in each
chosen relation. The surviving labeled roster has arbitrary positive
weights of total W, holes and repetitions. At level i in [0,d] the
test takes precisely Y=t[:i] and X[:max(0,d−i−a)]=s[:max(0,d−i−a)].
Assume common strict sign dimension at most five on this menu
(for example, actual 3D balls); after that assumption we may allow
further arbitrary contiguous level clipping. Write D=d+1 and let
τ(k) hit all k-heavy tests using actual labels, jointly over shifts.

For the direction at a write R_a(p,q) for the dimension of its
projection to the first p horizontal and q vertical bits.
Suppose there are m reference directions, each an arbitrary paired
binary subspace, such that every nonempty shift has some reference
with
$$
 \max_{0≤p,q≤d}|R_a(p,q)-R_{ref}(p,q)|≤r,\qquad r≥1.
$$
No order condition on the choices or relation between offsets is
imposed. Set z=(mr/D)^{1/12}. For mr≤D,
$$
 \boxed{\ \sum_{k∈2^{ℤ}} kτ(k)
       = O(WD² z\log²(2/z)).\ }                                  \tag{1}
$$
In particular **mr=o(D)** suffices to rule out a polynomial
full-log band at D=Θ(log N) on N unit-weight labels: only
O_c(Dz log²(2/z)) dyadic thresholds anywhere have τ(k)≥cWD/k.
The point is not the exponent. There is no logarithmic separation
needed from linear drift. The union of occupied pivot positions may
even be **the whole d×d array** (§3). This says nothing about
unrelated ball traces, arbitrary deletions within each affine relation,
or the case of uncontrolled moving couplings.

## 1. Removing the sample-size logarithm in local repair

Use the local block model of [the affine proof §1](../c1-allshift-affine/README.md)
with K=1: block length L, possibly shorter final block, exceptional
(shift,block) total length U, and at all other pairs the projected
word relation is Cartesian within each fixed exterior. We claim,
for integers 1≤g≤B≤L≤D,
$$
 \frac{\sum_k kτ(k)}{WD²}
 =O\left(\frac U{D²}+\frac gB+\frac{B²}L+
          \frac{\log(2B)\log(2g)}g\right).                       \tag{2}
$$

We recall precisely the inputs from that proof. At threshold k
the exceptional levels and the cells lacking an auxiliary admitted
shift in [a+g,a+B] each lose <k/4 after direct purchases, costing
O(WU+WD²g/B) integrated. In each surviving block along a target
test, at each auxiliary shift only one exterior can occur. A
Cartesian auxiliary relation gives an admission interval, so split
into O(B) runs. The two-shift forests of
[the rectangle proof §3](../c1-allshift-rectangles/README.md)
discard O(B²) positions per block and cover the remaining hits
by at most 4⌈L/g⌉ downward segments per block. Thus there are
at most 16D/g segments, and at most C B² D/L discarded positions
for an absolute C. Buy the inclusion-minimal cells across shifts
of weight ≥kL/(8C B²D). They are disjoint by laminarity, so this
costs O(WB²D/(Lk)) and loses at most k/8. Sum this bill only for
W/(D2^d)<k≤W; below that simply take every distinct complete
address for integrated cost ≤2W. This explains the first three
terms of (2).

Here is the new accounting. At a fixed target shift a every forest
vertex is an **entire a-cell**, not merely some nonempty subset:
its admissibility in the target and auxiliary rectangles is a
function of its own two tested prefixes. It belongs to a unique
block and at most one exterior at each auxiliary shift. Consequently
a given a-cell occurs at most 2B times in all these forests, once
per type per auxiliary shift. This multiplicity is not multiplied
by D when sampling **separately at each a**.

Put P=kg/(256D). At this a buy every cell of weight w≥P, costing
at most 512Dw/g integrated per cell. Set forest lengths to zero
outside the active band
$$
 k/(8D)≤w<P;
$$
inside use the true weight. On an unhit query no purchased heavy
cell occurs, and cells below the band lose <k/8. Therefore its
retained segments together have active mass at least k/4. Some
segment has mass ≥kg/(64D)=4P. When the band is empty there
can be no such missed test.

Write W_{a,k} for the total weight of active cells, counted once.
Apply the [landmark repair argument](../c1-allshift-repair/README.md)
at period P to this shift alone. More explicitly, concatenate active
weights along each ancestor chain. A uniform lattice offset marks
at most 2B W_{a,k}/P vertices in expectation; fix offsets achieving
at most that many. Every segment of mass ≥3P contains a marked
vertex and its shortest ancestor suffix of mass ≥P, by choosing a
lattice crossing more than P after the start. Zero-length vertices
need no purchase. Sample each active cell independently with
probability 1−exp(−w log(2B)/P), buying its representative. Since
a cell does not repeat on one segment, each fixed suffix is missed
with probability ≤1/(2B); repair by buying its marked cell.
Thus expected cost is O(W_{a,k} log(2B)/P).

For a given w, the active k are confined to
256Dw/g<k≤8Dw, at most O(log(2g)) dyadic choices. Since the
a-cells partition the roster, summing their integrated costs over
D shifts proves (2), without charging a log D sampling factor.

## 2. A coarse staircase controls fine interactions

For each direction use the mixed array
$$
 c_{ij}=R(i,j-1)+R(i-1,j)-R(i-1,j-1)-R(i,j).
$$
As in the affine proof, it is nonnegative integral, has total ≤d,
and its sum on any index rectangle telescopes to four corner
values of R. Thus the sums for a shift and its reference on
**any** rectangle differ by at most 4r. This does not require their
individual pivots to coincide.

At a block [f,e] call the pair exceptional if the shift's array
has positive mass in the rectangle
$$
 d-e-a<i≤d-f-a,\qquad f<j≤e,
$$
intersected with [1,d]². A zero mass implies the required Cartesian
condition by the projection-dimension identity in the affine proof.
At a fixed a the rectangles are disjoint in j, and all lie inside
|i+j−(d−a)|≤L.

Choose L≤T≤D integral. Partition j into consecutive slabs of length
T (possibly shorter last). On j∈[u,v] enclose this strip by the
single rectangle with
$$
 d-a-v-L≤i≤d-a-u+L
$$
clipped to [1,d]. The number of exceptional blocks at a is at
most the total mass in these rectangles, hence at most the
reference mass there plus O(rD/T) by the corner bound. A fixed
reference entry (i,j) is in a single slab and its rectangle can
contain the entry at only O(T) shifts, since L≤T. Sum over the
m references and all shifts, multiplying the exceptional count by L:
$$
 U≤O\big(L(mDT+rD²/T)\big).                                      \tag{3}
$$
The coarser rectangles are important: charging an error 4r for
each individual fine block need not save anything.

For sufficiently small z choose
$$
 g=⌈z^{-1}⌉,\quad B=⌈z^{-2}⌉,\quad L=⌈z^{-5}⌉,\quad
 T=⌈\sqrt{rD/m}⌉ .
$$
Indeed √(rD/m)=r z^{-6} lies between z^{-6} and D. Then
U/D²=O(L√(mr/D))=O(z), g/B and B²/L are O(z), and (2)
gives (1). For z bounded away from zero it suffices to buy one
representative of every cell at each shift weighing ≥k/D,
at integrated cost ≤2WD².

## 3. Three ways for the directions to move

* **Independent low-rank changes.** For t=M_a s+b_a, the prefix rank
  is p plus the rank of the first q rows in columns p+1,…,d of
  M_a. Thus one arbitrary matrix plus independent updates of ranks
  o(D) suffices. More generally if each direction and a nearby
  reference intersect in codimension at most r in each, all prefix
  ranks differ by at most r, by projecting their intersection.
* **All pivots can move.** Let d=2^n. Number coordinates from zero
  here only. For 0≤a<d take t_j=s_{rev_n(j) XOR a} and omit a=d.
  Each array is the permutation array of this pairing, so the union
  is the whole square. In any aligned dyadic interval of 2^h
  consecutive j's, the reversed, XOR-shifted images have exactly one
  point in each of 2^h equal consecutive bins: high h bits run
  through all choices. Thus the count in any horizontal prefix p
  differs from 2^h p/d by ≤1. Any vertical prefix q is a disjoint
  union of at most n+1 such intervals. Its paired intersection
  count differs from pq/d by ≤n+1, and prefix rank is p+q minus
  that count. All shifts are within 2(n+1) of the a=0 reference
  despite full pivot union. Each global graph requires 2^d rectangles.
* **An obstruction to the hypothesis.** Put m_a=d−a and reverse
  the first m_a positions, leaving the rest fixed. At shift a
  the array has its first m_a pairings at i+j=m_a+1 in one-based
  coordinates. Thus every full block with e≤m_a has e−f coupled
  positions in the fine rectangle. The local Cartesian deletion
  budget can be Θ(D²). This example is not claimed hard: its tests
  actually determine the first m_a paired variables once the two tested
  prefixes are known at any level i≤m_a. It illustrates why
  tracking a moving diagonal cannot be dismissed by the coarse
  staircase estimate alone.

Run python3 -B check.py for exact projection, corner, drift,
reservation-band and permutation controls.
