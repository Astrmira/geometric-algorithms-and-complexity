# DS3 endpoint transition charge: L≤E+2n−1, and full affine rank-four necessity

This uniform combinatorial inequality substantially simplifies
the previous fan/wheel capacity upper and strengthens the
affine-rank-three cubic envelope upper.

## Theorem 1 (endpoint transition capacity)

Let W be a DS3 word on n distinct active labels (adjacent
different and no five alternating occurrences of two labels).
For an unordered pair e={x,y}, let w_e count actual adjacent
transitions between x,y in the word, in either direction.
For any specified set F of unordered pairs,

```
Σ_(e∈F) w_e ≤ |F|+2n−2.
```

In particular if E is the number of distinct adjacent
transition pairs of W and L its length,

```
L≤E+2n−1.
```

One can replace n by the size of a selected vertex subset
when counting edges only within that subset, by first
restricting and compressing W: each actual original adjacent
transition between retained distinct labels survives as a
distinct transition in that restriction.

## Proof, including double endpoint occupation

Define two different types of endpoint event for each label:

* its **first-in** event: the actual adjacency entering its
  first occurrence from the previous position, if that first
  occurrence is not the global first position;
* its **last-out** event: the actual adjacency leaving its last
  occurrence toward the next position, if that last occurrence
  is not the global last position.

These are distinct events even when a label appears only once:
first-in and last-out then refer to the two different
adjacencies on its two sides. Across the full word there
are exactly 2n−2 events. Assign each event to the unique
unordered pair of its actual adjacency. Importantly, **one
actual adjacency can occupy two events simultaneously**:
if it goes from the last occurrence of x to the first
occurrence of y, it occupies last-out(x) and first-in(y).
These two are both counted separately, and never assigned to
any other pair. Let C_e count the events assigned to pair e.

Project W onto x,y and compress equal consecutive symbols.
The resulting pair word has two, three, or four runs.
Every actual original x/y adjacency crosses one distinct
boundary of this compressed pair word. In fact the two
adjacent occurrences remain adjacent in the raw pair projection,
and their unequal-symbol boundary survives compression;
different original unequal adjacent boundaries remain
different. Thus w_e is at most the number of pair-run
boundaries that are actual adjacencies.

Examine the three possible projected shapes, renaming the
initial symbol A:

* AB: the sole boundary, if actual, is simultaneously
  last-out(A) and first-in(B). It uses **two** endpoint
  events on that one transition.
* ABA: the first boundary, if actual, is first-in(B),
  and the last boundary, if actual, is last-out(B).
  These are the only two pair boundaries and are
  separately charged. If B appears only once they are
  still different event types.
* ABAB: the first boundary, if actual, is first-in(B);
  the third boundary, if actual, is last-out(A);
  the middle boundary is neither. No other first/last
  adjacency event for this unordered pair can occur.

In every case, for a used pair e we have
w_e−1≤C_e. For AB an actual transition uses two events,
rather than being incorrectly charged as one; for ABA
all actual boundaries are charged; for ABAB at most one
actual transition is uncharged. This proves the inequality
without any assumption of genericity or geometry. An unused
pair has w_e=C_e=0. Summing over F and using the uniqueness
of event assignment gives

```
Σ_(e∈F) w_e ≤ |F|+Σ_(e∈F) C_e ≤ |F|+2n−2.
```

Taking all used pairs, whose weights sum to L−1,
proves the length bound.

## Equality and the three-transition subgraph

For a used pair, equality in w_e−1≤C_e holds **if and
only if** its projection has four runs ABAB and its
middle boundary is an actual adjacency. Indeed neither
the two-run nor three-run cases is tight (including the
double-occupied transition in the two-run case); in the
four-run case the middle boundary is the unique uncharged
one. Because all global endpoint events are assigned to
used pairs, equality L=E+2n−1 holds exactly when this
pair condition holds for every used pair.

For any three-transition edge, its projection is ABAB and
all three boundaries are actual. Orient this edge A→B,
from earlier to later first occurrence. It uses first-in(B)
and last-out(A), so each vertex has indegree at most one
and outdegree at most one in this subgraph. The orientation
strictly increases first-occurrence order. Hence the
three-transition subgraph is a disjoint union of directed
paths, never a directed or undirected cycle. This is a
direct combinatorial analogue of the pure full odd-contact
path structure found geometrically.

The general endpoint inequality also gives an immediate
upper proof for the prior exact fan/wheel capacities:
there are 2d−1 fan edges or 2d wheel edges and at most
d+1 labels, giving 4d−1 and 4d, respectively. For the
three-rim wheel the known four-label maximum supplies
11. The previous explicit sharp words attain these.
The previous more detailed gap/block proof is not
required for the new upper argument.

## 2. Sharpened geometric consequence

For a bank of cubics whose coefficient vectors lie in an
affine subspace of dimension at most three, support
maximization is support of the convex hull of its planar
or three-dimensional coefficient points at a polynomial
direction vector. Nonvertices cannot be unique strict
winners. Let h be the number of distinct extreme
coefficient points.

After an arbitrarily small perturbation within rank at
most three, one can make every actual switch a simple
two-label exposed edge switch of a convex simplicial
three-polytope for h≥4 (or use the planar/segment case).
More explicitly, only keep the h extreme points; choose
one strict sample from each original run, preserve its
finitely many strict gaps, and perturb the templates and
coefficient points to generic values. The extreme points
remain extreme because each has a strict supporting
direction. Simpliciality is generic; and for each triple
of distinct extreme points their two affine differences
are independent (no three vertices collinear), so the
two associated independent template combinations can be
perturbed to have nonzero resultant. The finitely many
pair-discriminant and triple-resultant conditions can
therefore be simultaneously avoided. This ensures every
actual winner switch is a two-label hull-edge switch.
The original strict probe sequence is retained as a
subsequence, so any upper bound on the perturbed literal
word is also an upper bound on the original word.

A three-dimensional hull has at most 3h−6 edges by
planarity. Applying the endpoint inequality to the
perturbed adjacency graph gives the sharp-form explicit
upper (not an asserted sharp maximum)

```
M_rank≤3(h) ≤ (3h−6)+2h−1 = 5h−7    (h≥3).
```

For h=3 the ordinary unrestricted λ₃(3)=8 agrees;
h=2 has bound four and h=1 bound one.
This improves the earlier wheel-sum rank-three upper
6h−11. The rank-two cycle has at most h edges, so the
same general endpoint inequality gives 3h−1, matching
the sharp rational rank-two construction in the previous
packet (for h≥3, with h=2 checked directly).
This unifies the coefficient-geometry and combinatorial
transition constraints.

For the C7 equal-width paired-window problem, if the old
bank has affine coefficient rank at most three, the
number of marks is at most the number of finite old
runs, hence at most 5h−7. When old polynomial functions
are distinct, there are two unbounded strict tail runs,
so the stronger bound is 5h−9. The shifted bank may have
full rank four and offsets are arbitrary; this observation
uses only the old bank's run-boundedness. Duplicate old
polynomials may prevent unique tail winners, so the
unconditional bound does not subtract two in that case.

## 3. Full-rank necessity for long real cubic words

The ambient coefficient space of cubics is four-dimensional.
Any real cubic bank with n labels realizing a strict
literal word of length exceeding 5n−7 must therefore
have full affine coefficient rank four. This conclusion
is about the actual physical bank and its realized length,
not the rank of an abstract word.

In particular the known exact literal maxima for each
n=14,...,29 exceed 5n−7:
the lengths are 64,69,75,81,86,92,98,104,109,115,121,
127,133,139,144,150, respectively. Thus every real
bank attaining any such exact maximum must have full
affine rank four. The known literal 30-label 155-run
witness also exceeds 143=5·30−7.

This conclusion does not require classifying all extremal
words. As a further independent finite check, the complete
12-word 26/133 maximum catalog has exactly 82 distinct
transition edges in every word, exceeding the planar
bound 72. The unique 27/139 maximum word has 86 edges,
exceeding 75. The 142 previously checked 29/150 family
words have 93 edges each, and the explicit 30/156
abstract word has 97. Each of these words attains equality
in the endpoint transition charge. The n=29 family is
not asserted to exhaust all abstract extremizers; the
n=30 word remains abstract.

## Independent exact controls

The checker enumerates all 12,401 canonical DS3 words of
length at most twelve over at most five labels. It computes
all actual adjacency pairs, the first-in and last-out
events separately (including double occupation of a single
transition), the exact pair projections and boundary
identities, and compares them to the inequalities and
equality classification. It also verifies the directed
path condition for the three-transition edges.
It finds 24 equality words among this complete small
stock.

The supplied data include the full 26/133 and 27/139
abstract extremal lists, the 142 known 29/150 family
words and the explicit 30/156 word. The same independent
direct checker processes them; all satisfy the sharp
endpoint equality and the reported edge counts. Across
the small and these large finite banks there are
91,652 checked used-pair comparisons.

Run `node check.js "$(cat data.json)"`. The analytic
inequality and its geometric upper do not depend on
enumeration. Neither the rank-three upper nor a general
full-rank marked-pair bound is claimed sharp or settled.
