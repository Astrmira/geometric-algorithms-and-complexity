# Sharp full-axis cubic envelopes of affine coefficient rank at most three

**Theorem.** Among banks of n real cubic polynomials whose
coefficient vectors have affine rank at most three, the
maximum literal whole-axis strict-winner word length is

```
n=1: 1;  n=2: 4;  n=3: 8;
n≥4: 5n−8.
```

The lower examples for every n≥4 may be rational and all
belong to a specific rank-three coefficient hyperplane.
This completes the rank-three class, not the unrestricted
rank-four cubic extremal problem.

## 1. Upper bound: equality in the endpoint charge forces a forest link

Use the endpoint-charge theorem from the preceding packet.
If a DS3 word has n labels, L runs, and E distinct actual
adjacent transition pairs, then L≤E+2n−1. Equality holds
if and only if every used pair has a four-run projection
ABAB and its middle pair boundary is an actual adjacency.
The other two pair boundaries are optional, but when
actual they occupy the unique first-in of B or the
unique last-out of A, respectively.

Orient all used edges by increasing first-occurrence
rank. In an endpoint-tight word, each edge A→B has
exactly one backward transition B→A (its actual middle
boundary), and at most two forward transitions, occurring
only at the first occurrence of B (incoming adjacency)
or the last occurrence of A (outgoing adjacency).

**Forest-link lemma.** In any endpoint-tight word with at
least two labels, the induced transition graph on the
neighbors of the very first label A is a forest.

Proof. Since A is earliest in first-occurrence order,
each of its d graph neighbors has exactly one backward
transition into A. Also A cannot be the final label in
the full word, since for any neighbor B their pair
projection is A B A B and B occurs after the last A.
The word starts with A, so the number of actual
outgoing transitions from A is d+1.

Every outgoing transition A→B must be either first-in
of B or last-out of A, according to the endpoint-tight
pair description. There can be at most one of each
neighbor's first-in, and only one last-out of A.
For the total to equal d+1, every neighbor B must
have its first occurrence immediately after A. (The
two kinds of events are distinct for a four-run
pair; the same adjacency cannot use both.)

For such B, in its A B A B projection, all occurrences
of its first B-run lie between consecutive appearances
of A, and the last B of that first run is immediately
followed by A (the tight middle boundary). Its second
B-run lies entirely after the last A. Thus before the
last A, B appears in a single A-gap, beginning
immediately after A. Distinct neighbors occupy distinct
gaps because they cannot both be the first letter
immediately after the same A occurrence.

Now take an edge between two different neighbors
B_i,B_j, in increasing first-occurrence order. In the
prefix before the last A their projection is exactly
B_i B_j (after compression), since their early
occurrences are in disjoint A-gaps in that order.
Their full pair projection is B_i B_j B_i B_j.
The actual middle adjacency B_j→B_i cannot be inside
the prefix (which has only the first two runs), nor
across the last A, since A intervenes. Therefore
both ends of that middle adjacency are after the
last A. A further B_j occurs after the last B_i, by
the four-run pair projection. The suffix after the
last A has projection B_j B_i B_j for this pair,
and contains that actual adjacency.

Restrict the entire suffix after last A to all
neighbors of A and compress. It is a DS2 word:
any four alternating positions in that suffix would
extend to five by prepending the other pair label
from its original occurrence before last A. Every
neighbor occurs in the suffix because its A B A B
projection has a final B-run. All actual adjacencies
between retained labels survive compression.

In a DS2 word the first-to-last occurrence intervals
of the labels form a laminar family: partially
overlapping intervals would give four alternations.
Each edge B_i B_j between neighbors of A has, as
proved above, B_j B_i B_j projection in the suffix,
so the interval of B_i is strictly contained in
that of B_j. Moreover their intervals must be
**direct** parent-child in the laminar inclusion
forest. Otherwise an intermediate label C would
have its interval strictly between them. The outer
B_j cannot occur within the C interval, because
an earlier B_j, then C, then an interior B_j,
then the final C would form four alternations.
Since every B_i occurrence lies strictly inside
the C interval, no B_j outside that interval
can be immediately adjacent to B_i: one of C's
endpoint occurrences intervenes. This contradicts
the surviving actual B_j→B_i adjacency. Thus every
edge in the A-neighbor induced graph is an edge
of the laminar parent-child forest. This proves
the lemma.

Now suppose a DS3 word on n≥4 labels has a planar
transition graph and length 5n−7. Planarity gives
E≤3n−6. The endpoint charge then forces both
E=3n−6 and endpoint equality. The transition graph
is connected (it is traversed by the word) and simple
as an undirected graph, so E=3n−6 makes it a
maximal planar sphere triangulation. At every vertex,
in particular the first label A, its neighbor link
contains the simple cycle of consecutive neighbors
in the planar rotation. The degree is at least
three, and that cycle consists of actual graph edges
among A's neighbors. This contradicts the forest-link
lemma. Hence every such planar DS3 word has length

```
L≤5n−8.
```

Apply the generic perturbation argument from the
preceding affine-rank-three packet: preserve one
strict probe per original cubic winner run while
perturbing the bank within rank at most three to
generic templates and a simplicial coefficient hull.
Each true switch then follows a hull edge; their
undirected transition graph is planar. The new
word contains the strict probe sequence, so the
planar bound gives the same upper for the original
bank, even with nongeneric and lower-rank data.
For n=1,2,3 the ordinary unrestricted maxima
are 1,4,8 (the last already attained by the
rank-two sharp construction). This proves every
claimed upper bound.

## 2. A rank-three rational construction of 5n−8 runs

We construct a real bank in an explicit rational coefficient
hyperplane, then preserve all strict samples by rational
approximation inside that same space. The construction combines
two families of ordinary quadratic tangencies with a central
reverse-order ridge of Hermite cubics.

Fix a rational a with 0<a<1 (say a=1/2), and define
two apex cubics in variable x:

```
A(x)=−(x+1)²(x+a),
Z(x)=(x−1)²(x−a).
```

Both lie in the rank-three linear space W of coefficient
vectors c_0+c_1 x+c_2 x²+c_3 x³ satisfying

```
c_2=((a+2)/a)c_0.
```

So does the everywhere-positive polynomial
H(x)=a+(a+2)x².

For s near -1 and t near +1, let P_(s,t) be the unique
cubic matching A's value and first derivative at s,
and Z's value and first derivative at t. This ordinary
two-node Hermite interpolation is unique because the
difference of two solutions would have two distinct
double roots and degree at most three. Its coefficients
are real analytic in s,t as long as s≠t. At
(s,t)=(-1,1), P=0.

Let ℓ(P)=c_2−((a+2)/a)c_0. Differentiate the two
tangency conditions at the base point. The partial
variation with respect to s vanishes simply at -1,
has derivative A''(-1)=2(1−a) there, and vanishes
to order two at +1. Similarly for t. Thus

```
P_s=(1−a)/2 · (x+1)(x−1)²,
P_t=(1−a)/2 · (x−1)(x+1)².
```

Direct substitution yields

```
∂_s ℓ(P)=−(1−a)(a+1)/a,
∂_t ℓ(P)=+(1−a)(a+1)/a.
```

Both are nonzero. By the implicit function theorem
there is an analytic one-parameter curve of genuine
rank-three Hermite cubics P_θ with

```
s(θ)=−1+θ,
t(θ)=1+θ+O(θ²),
ℓ(P_θ)=0.
```

The early and late tangent positions are each strictly
increasing in θ near zero. Expand

```
P_θ=θ P_1 + θ² P_2+O(θ³).
```

Its first variation is
P_1=P_s+P_t=(1−a)x(x²−1).
Hence P_1(0)=0 and P_1'(0)=−(1−a).
The second-order coefficient has an important negative
constant term. Indeed evaluating the tangencies at the
moving endpoints gives

```
P_2(−1)=P_2(1)=−(1−a).
```

For example at s=-1+θ, the contribution θ P_1(s)
is 2(1−a)θ²+O(θ³), while A(s)=(1−a)θ²+O(θ³),
which gives the first equality. The second follows
identically at t=1+θ+O(θ²), because Z(t)
has the same leading quadratic term. As P_2∈W,
the sum of these values is
2(1+(a+2)/a) P_2(0). Therefore

```
P_2(0)=−K,     K=a(1−a)/(2(a+1))>0.
```

### Early and late strict contact separation

Near s(θ), A−P_θ is (x−s(θ))² times an affine
factor. At θ=0 that factor is −(x+a), positive
near x=−1. Hence for all small θ the factor is
strictly positive on a common fixed neighborhood
of -1. Likewise Z−P_θ has positive affine factor
near +1 (at the base it is x−a).
Also A>Z near -1 and Z>A near +1, since
Z−A=2x(x²+2a+1).

For n labels take m=n−2 distinct finite parameters
u_1<...<u_m (for example u_i=i), and choose a
small positive η; use θ_i=η u_i. The m early
contacts s_i and m late contacts t_i are strictly
ordered in increasing i. At its early contact,
P_i=A and every other P_j is strictly below A;
at its late contact, P_i=Z and every other P_j
is strictly below Z, by the strict affine factors.

### Central reverse-order ridge

At the central scale x=η y, the expansions above give

```
η^(−2) P_(η u_j)(η y)
  → −(1−a) u_j y − K u_j²,
```

uniformly for the finitely many chosen u_j,y.
For each i choose y_i=−2K u_i/(1−a), i.e.
−a u_i/(a+1). At y=y_i the limiting score is

```
K u_i² − K(u_j−u_i)²,
```

so label i is the unique strict maximizer over all
rim labels. For sufficiently small η these strict
inequalities persist at x_i=η y_i. The apices A
and Z are near their common negative value -a
at these central points, while the rim scores
tend to zero, so the rim label also strictly beats
both apices. As x increases, the x_i are in
**decreasing** rim-label order. This produces the
central reverse-order ridge.

### Open each tangency without losing coefficient rank

Add the same small positive multiple εH to all
rim polynomials P_i, leaving the two apices
unchanged. Because H is everywhere positive,
at each designated contact its rim polynomial now
strictly beats the corresponding apex. The strict
relative gap over other rim labels is unchanged,
and the other apex was already below.
At chosen separator probes before, between, and
after the early contacts, A originally strictly
beats every rim and Z; the analogous statement
holds for Z around the late contacts. All these
finitely many strict gaps persist for sufficiently
small ε>0. In the central ridge the relative
rim order is unchanged and the positive addition
cannot hurt their dominance over the fixed apices.

All rim polynomials and both apices remain in the
same three-dimensional space W.

We thus have an ordered strict sample word:
early A,v_1,A,v_2,A,...,v_m,A (2m+1 runs);
central v_m,...,v_1 (m runs);
late Z,v_1,Z,v_2,Z,...,v_m,Z (2m+1 runs).
The entries adjacent at the two joins are distinct.
Its total length is 5m+2=5n−8. By the proved rank-three
upper, it already equals the entire possible literal
maximum, including tails.

Since a is rational, W has a rational basis.
Approximate coefficients of the finite real bank
arbitrarily closely by rational vectors in W.
All chosen inequalities are strict, so this keeps
the entire ordered strict sample word. The apex
coefficients may themselves be left exactly rational;
sample times can likewise be approximated rationally.
Therefore rational rank-three stocks attain the bound
for every n≥4. This existence proof does not require
a uniform explicit bit bound.

## 3. Independent exact finite controls

The local graph lemma's separate checker enumerates
12,401 small DS3 words. It tests the first-label forest
structure for all 24 endpoint-tight ones, and for
158 additional actual large endpoint-tight words
(including the earlier 26/27 maxima, known 29/150
family and two physical rank-three sharp words).
It directly checks each neighbor's first adjacency
to A, its prefix A-gap and acyclicity of the induced
neighbor graph. All 1,388 examined link edges match.
See `check-forest.js`, `forest-data.json`, and
`forest-results.jsonl`.

The optional constructive exact script chooses a=1/2,
rational η and ε=η⁴, and finds rational approximations
to each t(θ) by exact sign bisection of ℓ(P_(s,t)).
It then projects c_2 to 5c_0 exactly, and verifies all
rational strict sample inequalities in the original
coefficient hyperplane. It was run successfully for
n=4 through 13 and n=16,20,30, without a single
failed case. Exact rational Sturm isolation of every
pair polynomial and evaluation of every full-axis
root cell verified all 3,289 globally disjoint simple
roots and 3,302 cells across these thirteen stocks.
In every case the literal word length is exactly
5n−8 as predicted. This construction is not an
assumption of general geometric realizability.

The supplied compact rational `data13.json` and `data30.json` include
the two actual n=13 and n=30 sharp banks, with their
strict sample times and complete words.
An independent dedicated `check.py` verifies the
affine coefficient rank is exactly three, all
strict rational comparisons and minimal gap, all
global simple roots and their literal root cells,
and the sharp double-fan edge count 3n−7:

```
n=13: 57 runs, 684 strict comparisons, 232 roots, 233 cells;
n=30: 142 runs, 4118 strict comparisons, 1303 roots, 1304 cells.
```

Run `python check.py` and
`node check-forest.js "$(cat forest-data.json)"`.
The optional discovery/constructive replay
`python construct.py` regenerates the thirteen finite
physical stocks and their exact controls. The analytic
upper and lower arguments hold for arbitrary n, not
just those finite examples.

Thus the exact maximum within affine coefficient rank
at most three is closed. The unrestricted cubic
maxima above this rank-three ceiling, and the general
rank-four equal-width pairing question, remain
separate.
