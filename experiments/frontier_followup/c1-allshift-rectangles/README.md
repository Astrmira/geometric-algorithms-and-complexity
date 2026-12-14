# Sparse Cartesian menus: a rank-five obstruction without completion

Use the [horizontal widening model](../c1-allshift-transition/README.md).
At each integer shift a in [0,d] prescribe at most K rectangles
$$
 S_{a,u} × T_{a,u},\quad I_{a,u}.
$$
The factors are **arbitrary subsets** of the binary d-bit words, and
each rectangle has its own fixed contiguous interval of allowed
levels. Empty shifts are allowed. A test from this rectangle chooses
s,t independently in its factors and takes exactly the labels at
levels i in the interval with
$$
 Y=t[:i],\qquad X[:l_i(a)]=s[:l_i(a)],\quad
 l_i(a)=\max(0,d-i-a).
$$
A label at i has words Y of length i and X of length d−i.
Omissions, repetitions and positive weights of total W are arbitrary.
Assume only that **these** tests have strict homogeneous linear signs
on one shared assignment of rows in dimension at most five. In
particular any common placement realizing them by 3D balls qualifies,
by shrinking open balls on finite sets and lifting to (1,p,‖p‖²).
No extension to missing word pairs or to missing shifts is required.
The net bound even permits further clipping each test to any subinterval
without requiring signs for the clipped tests.

Write D=d+1, H=log(2D), and τ(k) for the strong net size for the
whole menu at threshold k. For integers 1≤g≤B≤D, 1≤K≤D,
$$
 \sum_{k∈2^{ℤ}} kτ(k) =
 O\left(WD²\left[\frac gB+\frac{K B²}{D}+\frac H g\right]\right).
                                                               \tag{1}
$$
In particular there are at most
$$
 O_c\left(D\left(\frac{K H²}{D}\right)^{1/5}\right)
$$
dyadic thresholds anywhere with τ(k)≥cWD/k. For KH²≤D take
g=⌈H/δ⌉, B=⌈g/δ⌉ with δ=(KH²/D)^{1/5} (cap B at D if needed);
otherwise the trivial large-cell bound below suffices. This excludes
a full-log polynomial band at unit weights and D=Θ(log N) when
K=o(D/log²D). Factor densities may be exponentially small; there
need not be any word admitted at every shift. This does **not**
cover arbitrary high rectangle-complexity correlated word lists or
arbitrary other ball traces, and does not rule out a single full-log
threshold.

## 1. Later admissibility and the exceptional bill

For a rectangle R at shift a call a label at i admissible if
i∈I_R and its two tested prefixes belong to the respective projections
of the factors of R. Equivalently some test in R takes the label.
At fixed shift a an a-cell is specified by i,Y,X[:l_i(a)].
Admissibility for **every** rectangle at b≥a is constant on an
a-cell, since the horizontal length can only decrease.

Mark a-cells admitted at a but not admitted at any b with
g≤b−a≤B as exceptional. A label belongs to O(Dg/B) exceptional
cells: split the integer shifts into chunks of B, and in each
nonempty chunk only the last g positions through the last admitted
shift can be exceptional. Hence buying one representative of every
exceptional cell of weight ≥k/(4D) costs O(WD²g/B) after multiplying
by k and summing over dyadic k, by geometric summation. A missed test
has <k/4 exceptional mass.

## 2. Why a path needs only O(KB) runs

Fix a remaining target test in R at a and its possibly clipped
interval. For each auxiliary rectangle P at b in the specified gap
range, consider the levels i in the target interval also in I_P
where s[:l_i(b)] extends to a word of S_P and t[:i] extends to a
word of T_P. These levels form **one interval**: the first extension
condition is a suffix, the second a prefix. This statement concerns
even levels where the target has no hit. At a hit, it is exactly
admissibility for P.

There are at most KB such intervals. Cutting at their endpoints
partitions the target into ≤2KB+1 runs. Ignore uncovered runs (their
hits are exceptional); assign each covered run to any one P covering
it. For this entire run restrict the label roster to labels admissible
for both R and P, denoting this roster by Q. **No target hit in the
run is lost**, and restricting to Q does not add hits. Use the
precomputed roster for the ordered pair (R,P), not a roster depending
on s,t or the chosen run.

## 3. Local forests for a pair of rectangles

Partition the levels into fixed blocks of length g (possibly shorter
last). For each pair R,P construct on Q the two families of forests
from the [width-transition proof §§1–3](../c1-allshift-transition/README.md)
with target shift a and these blocks. Specifically:

* Wide eligibility at [f,e] uses an earlier witness on Q at level
  j'≤f−B instead of f−g. It requires the same four incomparable
  descendants beyond e on Q. Group by x[:l_e(a)] as there.
* Narrow eligibility, grouping and reverse colouring on Q are
  unchanged. For clarity, in each group y[:f−1], along the tree of
  horizontal prefixes processed by decreasing level, retain cells
  only while the vertical words in their path history have width ≤3.
  At equal positions include **all** current cells in the history.
  At f=0 this narrow forest is unnecessary.

Here is the needed rank argument without completion. Suppose five
wide eligible cells along one vertical path have incomparable tested
horizontal words. Use four earlier witnesses and the fifth cell for
the marker at level m; take four later witnesses from the deepest
eligible cell. All are actual labels of Q. Each earlier witness
has an a-prefix extending its associated horizontal word, and
$$
 l_{j'}(b)≥l_f(a),\qquad l_m(b)≤l_e(a).
$$
The first holds by j'≤f−B and b−a≤B; the second by b−a≥g.
For any chosen earlier witness choose **separately** a word in S_R
matching its a-prefix and a word in S_P matching its b-prefix.
Both exist by admissibility. Incomparability selects exactly this
earlier witness, and the marker misses at a but hits at b. All later
witnesses pass horizontally, since the chosen words agree through
l_e(a) with the group. For any chosen later witness choose words
in T_R and T_P extending its vertical word, again guaranteed by Q.
These select it among the later witnesses and take all earlier ones
and the marker vertically. All levels used belong to both original
intervals. Each independent pairing is present in the appropriate
rectangle. Dropping one witness in each endpoint class gives the 32
strict signs forbidden by the
[seven-label lemma](../c1-head-obstruction/README.md).

Consequently at most four wide and three narrow online colours suffice:
on each path, reuse a colour whose first word extends the new word,
or start one if necessary. The first words are incomparable, and
lengths in processing order are nonincreasing. Thus each colour
has nested words and matched cells form a consecutive segment in its
path list. These lists are forests by taking as parent the preceding
same-colour cell on the path, with a fixed order for ties. In either
type a label contributes at most once across blocks and colours for
this pair.

In a run with hits let j be the first hit. Use the last wide index r
of the transition proof on Q for this s,t, irrespective of run
endpoints: the width of the vertical words at later levels matching
the horizontal query and extending t[:i] is nonincreasing in i;
r is the last i where it is ≥4, or −1. Discard blocks crossing a
run boundary, meeting [j,j+B−1], or containing r+1. This discards
O(B) possible hits per run. Every remaining block in the run with
hits lies either through r and has f−j≥B, or starts at f≥r+2.
In the first case j and width at e certify wide eligibility. In the
second case width at f−1 certifies narrow eligibility. Thus all
remaining hits are covered by at most 4⌈D/g⌉ actual downward segments
**in total**: no retained block is used in two runs.

## 4. One net, including all auxiliary choices

The number of discarded hit positions is at most C K B² for an
absolute C. Buy a representative of every cell, over all shifts,
of weight ≥k/(4C K B²), by buying just the inclusion-minimal ones.
These are disjoint by laminarity of horizontal prefixes on each
vertical node. The cost is ≤4C K B² W/k. Any missed heavy test
has ≥k/2 mass on the retained segments, so one segment has
weight ≥kg/(16D).

The forest family over all ordered pairs has total vertex weight
≤2(DK)² W, with disjoint label sets within each forest. Apply the
[shared path repair lemma](../c1-allshift-repair/README.md) at
period kg/(48D): this costs O(WD H/(kg)), since K≤D. In brief,
deterministic lattice landmarks at that period give O((DK)² W D/(kg))
fixed suffixes of mass at least one period, one contained in every
three-period segment. A common independent weight sample misses
each suffix with probability ≤1/(2(DK)²); buy one landmark label
per miss.

For k≤W/(D2^d) just buy all distinct complete addresses, at integrated
cost ≤2W; there are O(D) remaining dyadic k through W. Summing the
last two bills and adding §1 proves (1). The trivial fallback used
above is to buy every inclusion-minimal cell weighing ≥k/D, sufficient
since every query takes at most D cells.

Run python3 -B check.py for finite tests of the interval, charge,
auxiliary-prefix and parameter estimates. The rank argument is
deductive, not a sampled geometric conclusion.
