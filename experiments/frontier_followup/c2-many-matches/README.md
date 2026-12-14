# A typical column has only a vanishing fraction of robust hits

For **each fixed** θ>0 there are constants c,η>0 such that in the
fixed-arity depth-m product table (in particular binary), if at least
exp(−ηm) of all columns have **no false positives** and preserve at
least θ(m+1) prescribed positives, their ordinary three-dimensional
open balls require b≥c m² bits. The other columns need not be realized.
False negatives may depend arbitrarily on the individual column.
Use the same joint or one-sided rational conventions as in
[the full theorem](../c2-terminal/README.md).

Consequently, in every real full realization, except for at most
exp(−ηm) of all columns, **fewer than θ(m+1)** of each column's
hits have radial depth greater than D exp(−c₀m²), D the data
diameter. Here c₀>0 also depends on θ. This improves the
[near-complete case](../c2-protected-matches/README.md).
The constants are not asserted uniform when θ shrinks with m.

## 1. High branching, low relative entropy loss

We first prove a sequential lemma. Let Q→∞, m→∞, M=m log Q.
Retain any fraction α=exp(−o(M)) of all columns in the Q-ary table,
requiring **all decisions** there. Then joint bounded-degree algebraic
height exp(O(b)) cannot have
$$
 b\ge M,\qquad Q^{10} b=o(m^2).                         \tag{1}
$$
The exponent 10 is for an intentionally slow diagonal, not a sharp
quantitative assertion. In particular Q grows at most polynomially in m.

We detail every change to the [sparse terminal proof](../c2-sparse-terminal/README.md).
Its geometric and algebraic estimates are used with exponential scale
M **instead of m**, but the number of digits remains m. First assume
the following path property: for some fixed a,c>0, a<1/4, outside
exp(−Ω(M)) of uniform pairs, every visited node of height ≤am with at
least two nonempty children has the simultaneous normalized collapse
of [the mask proof](../c2-terminal-masks/README.md) with error
exp(−cM), on nonempty descendant rows. No condition is needed on nodes
with a single nonempty child. We prove impossibility under this
property, then deduce the property without circularity.

### Selection

Use the same law as the mask proof: vertical fibre of retained
density ≥α/2 chosen uniformly, then a uniform retained horizontal
leaf within it. Its density ratio to the uniform pair law is at most
4/α²=exp(o(M)). The probability that some visited density drops
below α/2000 is at most .001 by the first-bad-node argument.
Given a node and fibre, write p_j for its child probabilities. The
chain rule sums the expected deficits log Q−entropy(p) over the path
to at most log(2/α)=o(M). Since
$$
 (\max p_j)\log Q\le \log Q-\operatorname{entropy}(p)+\log 2,
$$
the expected sum of maximum child probabilities is o(m). Keep as
active **only** children with p_j≥Q⁻². The others cost at most
1/Q per descent. Except at o(m) positions in expectation, the maximum
probability is ≤10⁻⁶, so there are >500000 active children. At the
linear heights used below and at parents of density ≥α/2000 each
active child has density ≥α/(2000Q), with many retained leaves.

Use the same U (zero for no counted row), clipped below at exp(−Cb)
for telescoping, with C large compared to the fixed height constant.
Take h=⌈Q³⌉. Use the three ranges and width-15h windows with five
random positions f,i,d,k,j as in the sparse terminal proof. Require
child conditions at each site and one step above it; the chosen
child must be active. At a descent the chance of taking any specified
active child is ≥Q⁻². The expected number of positions where any
active child loses more than T=√(bh) in log U is O(Q² b/T)=o(m)
by (1). The number of windows with total loss exceeding T is
O(b/T)=o(m/h). Also T=o(m). Thus random positions and their
one-step shifts discard o(1) expected fraction apart from the
.001 path-density event. The two intervening growth requirements
hold with exp(−Ω(M)) exceptions: use the same sum bound
Σ U(child)≤5U(parent) on **all** children, yielding (5/Q)^L
on uniform descent through L good nodes (one-child contraction
is automatic). Markov permits growth ≥exp(aM/20) on each gap
of length ≥am/8−O(1), with the indicator of good nodes imposed.
Here the terminal ancestor and both gap endpoints have positive U
on the density event, since each has Q^{Ω(m)} retained leaves.

Order only the active children in the prescribed fitted axis at the
tested site. Their widths still satisfy the witness-pair lower bound
and the same overlap bound as in the full theorem: U is never
redefined after removing ranks from this order. Intervening active
children therefore suffice for all bends and nested inequalities.
Their inactive siblings need not supply any witnesses. At the five
sites the forbidden sibling and pivot ranks number O(1) each;
their total probability loss averaged over positions is o(1) by
the maximum-child estimate. The same applies to the four forbidden
determinant ranks in §3 of the sparse terminal proof, since the order
and the list of active ranks are fixed given the node, fibre and
site positions. As there, the forbidden set may be defined by the
existence of **any** bad continuation in a child. Fix positions
by averaging. A positive fraction of pairs retain at least half
of the windows per range before geometric exceptions.

### Costs that must not be multiplied by Q

In each child of each possible C sample a list of
⌈m³ Q²/α⌉ uniform labels. The union bound over exp(O(M)) choices
gives deterministic lists meeting every eligible active child in
every tested fibre, since the failure per choice is ≤exp(−m³ Q/2000).
Use its first retained entry. These representatives are shared for
fixed C,t across rerandomized pivots.

The number of classes recording all window choices and orders,
including active subsets, has logarithm O((m/h)Q log Q+log m)=o(M).
Crucially do **not** record all representative identities at a
window. Record the two chord endpoints P,Q' of the full proof and
**one** anchor attaining the maximum local cloud radius about their
midpoint. The cloud is the active representatives, path anchor and,
for local windows, both global endpoints. Its farthest anchor
may be any of these; the cube chord is still at most a quarter
of the cloud radius in half-length. This recording costs o(M)
per individual partition, since each list has exp(o(M)) entries.
It suffices: the other extreme labels, interpolation witnesses
and all missing representatives may vary with t. The cap is still
F_{rt}(Q'), and every cloud anchor has the same power bound.
The large-radius magnitude argument needs exactly one common
maximizing anchor. The diameter estimate applies to every
representative, as required when changing the singleton origin.
Only the start chord is fixed throughout, with auxiliary partitions
one window at a time. Synchronize powers on **all list entries**
along the path by the four-parameter arrangement, of cost
exp(4εM+o(M)), ε>0 small. The number of entries is exp(o(M)).
No q-fold or Q-fold product of list lengths is taken.

### Geometric contradiction

Use §§1–5 of the sparse terminal proof with κ=min(a/10⁴,c/100),
ξ=exp(−κM/100). For precision:
* Magnitude and normal-mark exceptions use at most
  exp(4κM+o(M)) prefixes per partition and site versus
  Q^{am/8−O(1)} possibilities. Restrict to the magnitude survivors
  before computing marks. The growth gain between ranges is
  exp(aM/20); terminal packing uses exp(10κM+o(M)) exceptions per
  i-prefix versus Q^{l−i} continuations.
* Each perpendicular-extreme reveal costs O(Q⁻ʰ) on the full law,
  as does the final j-prefix reveal given k. Passing a fixed
  fraction of Θ_a(m/h) disjoint reveals costs exp(−Ω_a(M)):
  the subset-choice factor 2^{O(m/h)} is negligible. This absorbs
  both the arrangement cost for sufficiently small ε and all
  exp(o(M)) losses.
* Telescoping uses log range O(b), cutoff T and o(m/h) discarded
  windows as above. The determinant, change of origin, common
  null line, power synchronization and planar quotient estimates
  are unchanged: all relevant gains are exp(−o(M)), all fitted
  errors exp(−cM), basis sizes constant, and all exponents there
  use M. The two extreme active representatives suffice on both
  sides of a pivot; they are not fixed across t.

This contradicts the surviving positive fraction under the stated
path property.

### Why collapse is available

If the centres within every vertical fibre are collinear, the
property holds exactly. Every disjoint nonempty row-pair difference
is affine in the line parameter with nonzero slope by the opposite
decisions, so its own range normalization agrees up to sign and
translation with every other such normalization. Nested differences
use subtraction as before. Thus **the preceding argument itself**
first proves the lemma for collinear fibres, independently of any
separate collinear sampling theorem.

For unrestricted centres use the convexification and projection
argument of [local collapse](../c2-collapse/README.md) with the
nonempty-row convention of the mask proof. Here are details of the
uniform exponent. At a height f≤m/2 and fixed vertical prefix of
length f, fix one pair of disjoint-row differences and a second
pair, per horizontal block I, independently of the remaining suffix.
On nonempty tested rows both axes straddle zero. For any specified
short dyadic projected point per block, the fraction of block/suffix
pairs where the projection has rank two and the projected centre
hull contains that point is exp(−Ω(M)), uniformly for O(b)-bit
points. Otherwise a subsequence has fraction exp(−o(M)).
Each such hit uses a convex mixture of at most three centres
with coefficients obtained from a constant-size linear system
(use a minimal affinely independent support). This preserves
algebraic degree bounds and log height O(b). The mixture of the
powers has positive squared radius because the bottom contracted
row is hit. Its centre lies on the fixed inverse line of the given
point for this block. Transpose the contracted table: the blocks
now index collinear fibres, the suffixes their labels. The depth
m−f≥m/2 still satisfies (1) up to a constant rescaling of b.
This contradicts the collinear case. Rank-deficient projections
have zero area and need no line choice.

To see the area estimate explicitly, upper-bin each width within
factor two by a dyadic among O(b) possibilities. Uniform independent
bin guesses per block cost O(b²) in the expectation bound. Choose a
uniform grid point in the resulting centred rectangle with 2^{⌈b⌉}
subdivisions per direction. The grid hits a contained convex polygon
with probability at least its area fraction minus O(2^{−b}):
after scaling to the unit square, the polygon boundary has bounded
perimeter and its grid-width neighbourhood has area O(2^{−b}).
Every grid point is short. Hence expected normalized area on eligible
tests is exp(−Ω(M)), since b≥M and log b=o(M). By Markov and union
over at most (2Q^f)^4 comparisons at every height f≤am, choosing
a sufficiently small fixed a, the required simultaneous normalized
collapse follows by the unit-width triangle argument. The additional
factor 4/α² under the sampled path law is exp(o(M)). This completes
the sequential lemma.

## 2. Compress widely separated protected heights

Return to the fixed arity q≥2, original depth L. Suppose the theorem
fails for a fixed θ>0. Along a sequence L→∞ the qualifying columns
have fraction exp(−o(L)) and charged bit budget o(L²). If only one
side is charged, apply the fixed-dimensional transfers of the
full theorem **to the actual realized predicates**, not to an
ideal completion. Restrict first to qualifying columns; every such
column has hits. Thus we have a joint bounded-degree algebraic
budget b=o(L²), increasing it to at least L log q if necessary.

Choose an integer B→∞ so slowly that
$$
 q^{10B} B^2 b=o(L^2),\qquad B=o(L).
$$
Set Q=q^B, m=⌊θL/(2B)⌋. In every qualifying column greedily
take its lowest surviving height and discard the following B−1
positions, continuing upwards. Each step costs at most B surviving
heights, so at least m+1 can be taken. The number of possible lists
of the first m+1 chosen heights is at most
$$
 {L+1\choose m+1}\le (e(L+1)/(m+1))^{m+1}
     =\exp(O_θ((L/B)\log B))=\exp(o(L)).
$$
Hence a single list v₀<⋯<v_m with all gaps ≥B preserves exp(−o(L))
of **all** columns. It is harmless that this argument uses the
actual false-negative pattern.

As in the near-complete case, but now in each gap leave B free
vertical digits in (v_{j−1},v_j] and B free horizontal digits
in (L−v_j,L−v_{j−1}]. Freeze all other digits by one common
assignment preserving at least the mean density; this uses the
equal-size partition into sets of Q^{2m} columns. Group the
free digits of each gap in natural order into a Q-ary digit.
At level v_j keep precisely the rows whose displayed digits
agree with the frozen assignment. Their remaining indices are
the first m−j free horizontal groups and the first j free
vertical groups. Thus every surviving column has **all** required
hits and misses for the depth-m Q-ary product. Here M=m log Q
is Θ_θ(L), α=exp(−o(M)), and (1) holds. The contradiction proves
the theorem (if no fixed c,η worked, diagonalize with c,η→0).

The real-depth assertion follows by the same shrink-and-round
argument as the near-complete case: normalize D to one, translate
one row to zero, shrink qualifying radii by half the stated
threshold, and round the data on a dyadic grid finer than one
eighth of it. All deep hits survive and no new hits occur.
Data cost O(1+c₀L²) contradicts the theorem for c₀ small
if too many columns have θ(L+1) deep hits. No bound on the
original centres or radii is used.

Run python3 -B check.py for exhaustive reduced protected-height
selection and projected signs, including unequal gaps. The tests
check the compression step only; the asymptotic estimates are proofs.
