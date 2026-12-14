# A short voltage walk excludes parallel or concurrent shear fibres

In the [deterministic correlated shear](../c1-deterministic-shear/README.md)
of depth d, for all sufficiently large d, no exact realization of
the prescribed heavy traces by ordinary three-dimensional open balls
can put the copies of each identity on its own line if these lines

* are all parallel, **or**
* all pass through a common point (both sides of the point allowed).

Leaf permutations, spacings, relative orders and scales are completely
free and need not agree even between two identities. It suffices
to impose the line condition locally inside one coarse reservoir
block, on a finite set of identities specified below. If there
are clones, only one fixed representative per identity per leaf
needs this condition. There is no bit budget or uniform separation
hypothesis. This does **not** exclude skew lines or arbitrary
three-space embeddings.

## 1. A finite active core

Recall the notation: internal levels $1\le h\le d-1$, labels
with stored prefix lengths $h,d-h$ ending in zero, group indices
$0\le g<2D_0$, $D_0=(3d+1)d$. A test of reservoir depth u, sign
choice $\sigma=\pm(u+1)$ and intercept G selects the matching
labels of group $g=G+\sigma h$ on **all** leaves in its depth-u
block. Work only with tests having at least $b=\lceil(d-1)/64\rceil$
surviving identities. A whole block of w leaves with clone minimum
q gives weight at least qwb, above the construction's cutoff qwb/2.

Here is a convenient invariant of the simultaneous peel. Retain
temporarily every eligible label for which every prefix of length r
of either stored word has at least $r/8$ zeros. These labels survive
the actual peel for all sufficiently large d. Indeed complete a
fixed such label uniformly at random. For each word the walk
$8\#\text{zeros}-r$ starts its continuation at height at least
7 because its last stored bit is zero. Each random step is +7 or
−1 with equal probability. The exponential $(2/3)^{\rm height}$
is a nonnegative supermartingale since
$((2/3)^7+3/2)/2<1$, so the probability of ever going negative
is at most $(2/3)^7$ per word. At each other internal index
exactly one of the terminal-bit pair is already stored, with at
least $d/8-2$ such stored zeros across the indices. Their opposite
bits are independent fair bits. Thus with probability $1-o(1)$
at least b indices have two zeros, by the binomial tail bound.
Intersecting with both walk events still leaves probability above
one half. On this intersection all these hits lie in the temporary
set. Induction proves survival.

Choose four low labels at h=1 and four high labels at h=d−1.
The short stored word is 0. For the long word take all zeros or
a single 1 at position 2, 3 or 4. Every low/high combination
occurs by extending their respective long words by zero to supply
the vertical and horizontal words of a test. At least d−3
internal levels then have both terminal bits zero, and all
their labels satisfy the invariant. Hence all these query choices
are available on every whole copy, with ample slack.

## 2. A walk with strictly increasing reservoir depths

Take $u_0=\lfloor d/2\rfloor$, $s=u_0+1$ and an arbitrary
depth-$u_0$ block Z. Use the coarse positive slope s and
$G=\lfloor D_0/2\rfloor$. Mark three low and three high
identities in this bank; reserve the fourth on either side as a
spare. Shrink each realizing ball ever so slightly, maintaining
all hits and making misses strict.

Any two of the six identities are joined by one or two low/high
jumps using the marked labels. We replace each jump $h\to k$
by three, alternating the two labels via levels $h,k,h,k$.
Use signed slopes
$$
 s+a,\quad -(s+b'),\quad -(s+a+b')
$$
with $(a,b')=(5,10)$ for the first coarse jump and $(20,25)$
for the second. At each step start from the current group g,
choose the intercept $g-\sigma h_{\rm current}$, and use
the indicated low/high combination. The group change over
the three steps is
$$
 [(s+a)+(s+b')-(s+a+b')](k-h)=s(k-h).
$$
Thus all coarse endpoints are the required identities, and the
successive depth offsets are $5,10,15,20,25,45$ (use just the
first three for opposite sides). Every intervening depth jump
is at least five. The greatest temporary displacement from a
coarse start group is at most $2(s+45)d$. Including the initial
coarse displacement $sd$ gives $3sd+90d < D_0$ but for the
lower edge one needs a little care: on a downward jump start
at $G+s(d-1)$, hence even after two steps the group is at least
$G+s(d-1)-2(s+45)d$. For large d this exceeds $(s+45)d$.
On upward jumps all groups are at least G. The corresponding
upper bound $G+sd+2(s+45)d$ is below $2D_0-(s+45)d$ for
large d. Thus each intervening affine bank is legal, including
all other levels; every intercept lies in the allowed range.
All tests used are heavy. The depths lie inside the actual band:
for $u=d/2+O(1)$ choose $k_{\rm mass}=q b 2^{3d-u}/2$,
which is integral, falls strictly between $N^{1/3}$ and
$N^{2/3}$ for large d, and makes this u the depth selected by
the original smallest-block rule.

## 3. Interval transmission

Represent a site by one scalar t: signed coordinate in the common
unit direction in the parallel case, or signed distance on its
own oriented line from the common point in the concurrent case.
Use the **height** $w=t$ in the former case, $w=t^2$ in the
latter. For each identity and reservoir block take the closed
interval spanning its heights.

For one step in the walk, suppose the current identity's copies
in a parent block lie in height interval I. The parent block
has at least 32 descendant blocks at the next prescribed depth.
For **each** descendant F a genuine ball selects exactly F
on both the current and the next identity within this parent.
Consequently the F's are disjoint consecutive groups in the
signed-coordinate order of each identity, because the intersection
of a ball with a line is an interval. Equal coordinates cannot
be split between groups.

For each such group enlarge its signed-coordinate interval to
its immediately preceding and following **sites** inside the
parent. Drop the two end groups; for concurrent lines also drop
every group whose enlargement contains zero. This discards at
most five groups per identity: in the list of disjoint ordered
groups, an enlarged interval is contained in three consecutive
group intervals and the gaps between them, with only the
central group covered in full. In particular indices differing
by at least three have disjoint enlargements. Each remaining
enlargement maps monotonically to a height interval. These
height intervals have point depth at most six for each identity,
since each height has at most two preimages.

For such a group on both identities, the ball cuts the two
lines at roots between the missed neighbours and the selected
group. In parallel coordinates the mean of the two roots is
the projection of its centre onto the common direction. In
concurrent coordinates the product of the two signed roots is
$|c|^2-R^2$ relative to the common origin, positive here since
the roots have one sign; it lies between their squares.
Thus the two enlarged height intervals contain a **common**
number. In particular the destination enlargement meets I.
At most twelve destination enlargements contain an endpoint
of I by the depth bound. Discard those also. Since $32>2·5+12$,
at least one remaining descendant F has its destination interval
entirely in I. This propagates containment, choosing F as the next
parent. In case I is a singleton, the same count already gives
an immediate contradiction.

Starting with either marked identity in Z, the walk shows the
other's Z interval must meet its interval. Walks may select
different descendants. All six coarse intervals therefore have
a common height by interval Helly.

## 4. The final six labels

In each identity interpolate between two lifted site vectors
$(1,p,|p|^2)$ in Z to attain the common height. This is an
affine linear height on the lifts: use coordinates measured
from the common point for concurrent lines. These six fixed
mixtures lie in an affine space of dimension at most three,
since the first coordinate and the height are fixed. Every
coarse test keeps its strict signs there: each of these six
identities is chosen in full or missed in full. Using the two
spares, the coarse tests thus isolate every singleton and
every low/high pair. The six mixtures are all vertices of
their convex hull. Every low/high pair is an edge: perturb
its exposing score slightly to break ties while keeping the
pair ahead of all other vertices; the second vertex has an
ascending incident edge and can only rise to the first.
This would embed $K_{3,3}$ in a polytope graph of dimension
at most three, impossible by planarity.

Run `python3 -B check.py` for arithmetic, level and finite
interval controls; the geometric exclusion is the proof above.
