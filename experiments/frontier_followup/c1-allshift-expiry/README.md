# A genuine three-dimensional expiry bank defeats the release-core proof

This counterexample distinguishes **increasing** from **decreasing**
word-pair lists in the [nonlinear release argument](../c1-allshift-nonlinear/README.md).
We give decreasing lists with a common rational 3D placement. All
listed full-level signs are realized by ordinary open balls. The
local projected rectangle complexity is exponential at every
intermediate block length; the Cartesian core loses a positive
fraction of the actual label mass at every listed shift. Each of
the incompatible word-pair choices used to witness this complexity
has a *different trace on the full placement*.

This is a counterexample to the **proof mechanism**, not to a
possible expiry upper bound. In fact the traces constructed here
have linear-size nets in the inverse mass parameter. Local word
complexity need not reflect geometric hardness.

## 1. Decreasing paired lists

Use d=24n bits per word, n≥16, and shifts n≤b≤2n. Set
w=⌈log₂(d+1)⌉, using w bits to encode any index through d.
Include the all-zero pair at all listed shifts. For each
$$
 n≤a≤2n,\quad 4n≤f≤12n,\quad 2≤r≤n,\quad u∈\{0,1\}^r
$$
set
$$
 p=d-a-f-2r-1,\qquad q=f+3r+1 .
$$
Make one word pair whose horizontal word s has its first 1 at
position p (one-based), followed by r ones, a zero, u, the
encoding of q and then zeros to length d. Its vertical word t
has its first 1 at q followed by r ones, a zero, u, the encoding
of p and trailing zeros. These fields fit since p+2r+1+w=d−a−f+w
and q+2r+1+w≤17n+2+w. The pair occurs at **all** shifts b≤a
in the bank. Indeed its expiry a is recovered as d−p−q+r;
its f=q−3r−1 is recovered as well. Both single words distinguish
all parameter choices. This defines one nested decreasing family,
strict at every step.

## 2. Surviving labels and exact traces

Let M be the number of nonzero pairs created above. For each
such pair include two private labels: at level 0 with X=s and
at level d with Y=t (the other address is empty). For each level
i=1,…,d−1 include ⌈M/d⌉ distinct labeled copies of the central
address X=Y=0 of the appropriate lengths. Thus the number N
of sites satisfies log N=Θ(d).

At any available shift b, every private horizontal word has all
its identifying fields within d−b bits, since f≥4n and w≤n.
The vertical tags are read in full. The all-zero query therefore
takes precisely all central labels. A nonzero pair takes exactly
its two private tags and the central levels satisfying
$$
 d-b-p<i<q,                                                     \tag{1}
$$
since those are exactly the two first-one tests. This interval
can be empty. At expiry b=a, (1) includes r−1 levels, namely
f+2r+2,…,f+3r. The number of copies matters only to make
central mass comparable with total mass; all weights are one.

## 3. Actual rational 3D balls

Use an axial coordinate and two transverse coordinates. Put
central labels on the axis at their level plus distinct rational
offsets in (0,1/10), for example equally spaced there. Place the
tags on a circle of radius A=4d in the transverse plane at axial
coordinate zero. Number pairs j=1,…,M, put Q=M+1 and
$$
 U(x)=\frac{(1-x²,2x)}{1+x²}.
$$
The two tag vectors for pair j are A U((j±1/16)/Q).
The all-zero query is the ball of radius d+1 at the origin.

For a nonzero query choose an axial interval (c−R,c+R) with
half-integer endpoints just around the desired integer levels
in (1). If empty use c=d+2, R=1/4. Use center (c,T U(j/Q))
and squared radius T²+R², with
$$
 T=\frac{A²+c²-R²}{2A(1-1/(8Q²))}>0.
$$
On the axis this reads exactly the prescribed interval. A tag
with direction U(x) is taken precisely if
‖U(x)−U(j/Q)‖²<1/(4Q²). For x,y in [0,1],
$$
 (x-y)²≤\|U(x)-U(y)\|²
       =4(x-y)²/((1+x²)(1+y²))≤4(x-y)².
$$
The two intended offsets are 1/(16Q); all others are at least
15/(16Q). This proves strict signs on the whole sample. All
sites are distinct, and all coordinates and squared radii have
O(log N) bits.

## 4. Exponential projections and actual core loss

Fix any listed b and block [f,e] with 4n≤f≤12n and
e≥f+5r+2 for some 2≤r≤n. Consider just the queries with
a=b and this f,r. At the zero exterior (s[:l_e(b)],t[:f]),
where l_i(b)=max(0,d−i−b), their projections to
(s[:l_f(b)],t[:e]) exhibit the complete equality matching
on r bits. Indeed p+2r+1=l_f(b) and q+2r+1=f+5r+2.
An off-diagonal combination cannot occur: both first-one
positions, the unary length codes, and both payloads are
already fixed, so no other pair can fill it. The projection
therefore needs ≥2^r Cartesian rectangles. This works
simultaneously for all such blocks without choosing r in advance.

In the notation of the release proof, the zero horizontal exterior
admits the vertical prefix of each of these queries. But the all-zero
horizontal prefix of length l_f(b) does not: its putative partner
would have the same q,r and a first-one position p'>l_f(b),
giving expiry d−p'−q+r<b. In fact **every** admissible horizontal
partner of this vertical prefix has first 1 at or before p, since
expiry ≥b implies p'≤p. Consequently at every level
f≤i≤f+2r+1 the central cell is bad: its zero horizontal prefix
of length l_i(b)≥p cannot extend to any finest prefix preserving
all vertical options. This concerns the all-zero path itself,
not merely the nominal number of possible words.

For example at any block length 24≤L≤n in the release proof,
take aligned blocks starting in [4n,12n] and
r=⌊(L−3)/5⌋. Each such block loses Ω(L) central positions,
hence each shift has Ω(N) bad mass. The density of bad cells
over shifts cannot be bounded by the first-availability argument
with the inclusion direction reversed. This does not exclude a
different representation by finer menus, local reparameterization
of the same traces, or a different net proof.

Finally the actual nets are cheap: for k≤2 take all labels.
For k>2 a k-heavy query contains at least k−2≥k/3 central
labels consecutively in axial order; take every ⌈k/3⌉-th
central label. The same reasoning works after any further
contiguous clipping. This proves O(N/k) for the constructed
family and emphasizes the limited negative conclusion.

Run python3 -B check.py for reduced exact geometric and
projection checks.
