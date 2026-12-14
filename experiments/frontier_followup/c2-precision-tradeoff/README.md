# A sharp precision versus false-positive tradeoff for the product table

Fix integer alphabet q≥2, recall θ∈(0,1] and λ∈(0,1).
At depth L let 0≤F≤q^{λL} be an arbitrary false-positive budget.
For a sufficiently small fixed η>0, achieving

* at least θ(L+1) of the prescribed positive rows and
* at most F false positive rows

on at least exp(−ηL) of all q^{2L} indexed columns by ordinary
three-dimensional open balls has optimal maximum rational bit cost
$$
 \boxed{\ \Theta_{q,θ,λ}\left(\frac{L^2}{\log(2+F/L)}\right).\ }
$$
The lower bound counts even just the data, or just centres and squared
radii. The upper bound uses both sides, **all** prescribed positives
and **every** column. It can use distinct integer data, centres and
positive integer radii. The rows at height v are the pairs of prefixes
of lengths L−v and v; the target for query (s,t) is its prefix pair
at every height. This is a statement about approximating these sparse
columns, not a free-sample net bound. In particular polynomially
many false positives F=L² reduce the optimum to Θ(L²/log L).

## 1. A branching-uniform strengthening

We use §1 of [many matches](../c2-many-matches/README.md), itself
a modification of the [sparse terminal proof](../c2-sparse-terminal/README.md).
The sequential lemma there holds with its condition (1) replaced by
$$
 Q\to\infty,\quad m\to\infty,\quad M=m\log Q,\quad
 b\ge M,\quad b=o(mM).
$$
That is, even for fast-growing Q these parameters are impossible
when exp(−o(M)) of the Q-ary columns have all decisions correct.
We detail the changes because paying even one unaccounted power
of Q or recording every sibling order could invalidate the tradeoff.

Take h→∞ so slowly that bh=o(mM), and
T=√(bh log Q)=o(M). In particular h=o(m) and b/T=o(m/h).
Keep the same density and maximum-child probability tests, but
modify the active-child selection as follows.

* Drop children of probability below Q⁻² as before. Also drop
  every child with clipped log-U loss exceeding T. Their **combined
  conditional mass** averaged over the m positions tends to zero:
  the expected sum of these conditional loss probabilities is
  at most O(b/T) by telescoping the realized path losses, with
  no minimum-child probability factor. The same estimate holds
  with the one-step shifts of the selected sites. Require total
  inactive probability ≤1/4 and require the chosen child active.
  The expected fraction of positions lost to these tests is o(1).
  All chosen active children have usable widths and positive U
  at eligible sites as before, and at least 750000 remain when
  maximum probability is ≤10⁻⁶. This list depends only on the node
  and fibre, not the continuing path. Every bend, pivot and
  determinant rank argument uses only this list. Contraction still
  sums over **all** children. Total window variation >T discards
  o(m/h) windows, including for the later log-radius telescoping.
* Replace the representative list lengths by
  ⌈M³ Q²/α⌉; their logarithms are o(M) and the union bound over
  exp(O(M)) tests holds. The number of entries along the path
  remains exp(o(M)), since log Q=M/m=o(M). Do **not** record
  active subsets or child orders across the populations. They
  are used within a fibre only. Record the retained windows and
  start/end choices, and the two actual chord labels and a cloud
  maximizer at the global start. For an individual auxiliary
  partition record the two actual chord labels and cloud maximizer
  of that window only. Each such triple costs o(M), since even a
  choice over all children uses only log Q extra nats. There is no
  product of auxiliary partitions.
* To verify sufficiency of these records: take r fixed and selected
  band positions fixed. Chord endpoints determine the common
  Euclidean chord, and the recorded maximizer determines the cloud
  radius. Order endpoints by their roles in the pivot argument.
  The r and second-label mixture is chosen for each t separately;
  the cap is the r power at that second endpoint, synchronized by
  the list arrangement. Other bracket labels may vary. Bounds
  on the cloud apply separately to **all** its members, with the
  maximizer fixed in its partition. The determinant comparison
  is made over r at fixed C,t before charging its loss in the path
  law, using the same active representatives there, not using an
  order across t. For the k-prefix quotient, basis rows and r
  are common; extreme labels may vary, because synchronization
  evaluates the r power at **every** listed singleton, including
  absent labels. The quotient's common E uses no order data.
  Thus no downstream argument conditions on a common permutation.
* All other estimates already use exponential scale M. In
  particular log b=O(log M) as b≤M² eventually; the height bins
  and projection-grid errors are harmless. Terms polynomial in Q
  for individual charts are exp(o(M)); in the contraction estimate
  Q exp(−cM)→0. Order-free window choices cost O(m/h+log m)
  nats, while disjoint reveals still cost exp(−Ω(M)). The
  collinear-first proof and line-piercing contraction are unchanged:
  replacing m by m−f≥m/2 preserves b=o(mM).

This proves the strengthened sequential lemma without a polynomial
restriction on Q.

## 2. Lower bound

If the stated bound fails along a sequence one can take qualifying
fraction exp(−o(L)) and bit cost o(L²/log(2+F/L)), by diagonalizing
the two positive constants. We first exclude the regime
log(2+F/L)=Ω(L) on any subsequence. A single physical answer set
among qualifying queries has at most L+1+F rows. Each indexed row
is prescribed for q^L word pairs. Thus a fixed answer set can serve
at most (L+1+F)q^L/(θ(L+1)) qualifying columns. Consequently at
least exp(Ω_{q,λ}(L)) distinct answer sets are required. This
forces Ω(L) query bits by counting, and also Ω(L) data bits:
with b data bits there are at most exp(O(b)) distinct row positions,
and the four-parameter affine power arrangement on those positions
has exp(O(b)) faces. Repeated row positions do not increase it.

We may therefore assume log(2+F/L)=o(L). Use the fixed-dimensional
transfers of [the full proof](../c2-terminal/README.md) on the
actual decisions of qualifying columns, obtaining joint algebraic
budget b=o(L²/log(2+F/L)), enlarged to at least L log q.
Choose integers g→∞ with
$$
 g=o(L),\qquad bg=o(L^2),\qquad
 g\ge4\log_q(2+F/L).
$$
Call a correct positive height clean if it has at most
T₀=⌈2F/(θ(L+1))⌉ false positives. Each qualifying column has at
least θ(L+1)/2 clean heights. Greedy spacing as in
[edit distance](../c2-edit-distance/README.md) gives n+1 clean
heights at gaps ≥g with n=⌊θL/(4g)⌋. Some common list
v₀<⋯<v_n works for exp(−o(L)) of all columns, since the number
of lists is at most binom(L+1,n+1)=exp(o(L)).

In each gap take the first g digits on each side (vertical indices
in (v_{j−1},v_j], horizontal in (L−v_j,L−v_{j−1}]). Independently
choose a uniform **subset** of Q=q^{⌊g/2⌋} out of the q^g possible
words for each packet, and freeze all remaining individual digits
uniformly. Keep only columns satisfying these choices. At the listed
heights keep only rows agreeing with the frozen positions and with
the allowed packet alphabets on their displayed digits. A packet
is either fully displayed or entirely absent at each listed height.
These rows and columns are now a Q-ary product of depth n.

Condition on any one qualifying column in the common list being
kept. Each of its spurious rows at a listed height either disagrees
in a frozen position and is discarded, or differs on a displayed
packet. Given the column, the latter survives with probability at
most (Q−1)/(q^g−1)≤q^{−g/2}. Its true hit survives surely. Hence
the expected number of heights retaining any false positive is at
most (n+1) T₀ q^{−g/2}=o(n): indeed F/L≤q^{g/4}. Markov gives at
least a half probability of retaining ≥(n+1)/2 uncontaminated
heights for large L. Every original column has equal probability
of being kept and the sample size is exactly Q^{2n}. Thus some
fixed choice has an exp(−o(L)) fraction of its subcolumns with
this property, without any independence assumption across columns.

Pigeonhole one common sublist of m+1 uncontaminated heights with
m=⌊n/3⌋, at cost at most 2^{n+1}=exp(o(L)). In this Q-ary table
leave one free letter on either side per new gap, freezing all
other letters by one common assignment of at least mean density.
Restrict rows accordingly. Exactly as in the
[protected-matches compression](../c2-protected-matches/README.md),
every surviving column has all required decisions in the new
depth-m table. Now m log Q=Θ_θ(L), m→∞, Q→∞ and
b=o(m² log Q), contrary to §1. This proves the lower bound.

## 3. Matching upper bound

First, a Q-ary depth-d exact table takes O((d+1)² log Q)
bits. Here is a direct version of the
[kinetic exchange polynomial](../c1-kinetic-fan/README.md)
including both endpoint levels and all indices. Put
A=4Q, D=A^d, B=4096 Q D². For row height j, use the horizontal
and vertical indices padded with zeros on the right to d digits,
read respectively as integers u in radix B and w in radix A.
Use
$$
 U=B^j,\quad V=A^{d-j},\quad X=u+U/16,\quad
 T_0=D+w,\quad Z=U²/(T_0²-V²/4),\quad R=ZT_0.
$$
For a query let S be its horizontal integer in radix B and
T=D plus its vertical integer in radix A. The positive-inside score
$$
 2RT-ZT²-256(X-S)²
$$
divided by Z equals
$$
 V²/4-(T-T_0)²+(T_0²-V²/4)(1-(1-16e)²),\quad e=(S-u)/U.
$$
For a horizontal match |e|≤(Q−1)/(B−1), so the final term has
absolute value <1/32. The vertical difference is <V/4 on a
match and >3V/4 on a miss by the leading differing digit.
For a horizontal miss |e|≥1−(Q−1)/(B−1), so the negative square
penalty already dominates T₀². All signs are strict.

Use data (16X,εR,εZ), centres (16S,T/ε,−T²/(2ε)) and squared
radius equal to the squared centre norm minus 256S². The actual
positive-inside power is the score minus ε²(R²+Z²).
All quantities before choosing ε have O((d+1)² log Q) bits, so
a positive dyadic of the same order in bit length suffices.
Strictness allows rounding all coordinates and the **radius itself**
to a sufficiently fine common dyadic mesh, still of the same order:
the powers have at least exponentially inverse margin in that bit
budget and distances are at most exponentially large in it.

Now set g=⌊log_q(1+F/(L+1))⌋. If g=0 use the exact table.
Otherwise let n=⌈L/g⌉ and p=ng−L. Front-pad the vertical word
with p zeros and right-pad the horizontal word with p zeros,
including the corresponding convention for displayed prefixes:
the vertical displayed length is v+p; the horizontal displayed
length remains L−v. For each height v set
$$
 j=\min(n-1,\lfloor(v+p)/g\rfloor).
$$
Use only j complete vertical blocks and n−1−j complete horizontal
blocks of size g. Both are available since 0≤v+p−jg≤g.
Thus use the exact Q=q^g table of depth d=n−1, feeding each
column its first d packed letters per side. If a retained prefix
length would be negative after removing vertical padding, it simply
specifies no original vertical digits. Among the original L displayed
digits at most g are now ignored, since ng−g digits are tested and
at most p of these are padding. Every true positive is kept; at
most q^g−1 false positives occur at any height. Their total is
at most F by construction.

The cost is O(n²g log q)=O_q(L²/log(2+F/L)) for g≥1;
g=0 costs O_q(L²) as required. Coincident copies of coarse rows
can be perturbed to distinct dyadic positions with O_q(L) additional
bits beyond the sign-preserving mesh cost, since there are only
(L+1)q^L rows. The same optional refinement works for centres.
Multiplying all coordinates and radii by the common mesh denominator
gives the integer version.

Run python3 -B check.py for small exact score and prefix-truncation
checks and a finite conditional alphabet-sampling check. These
controls do not substitute for the asymptotic proof.
