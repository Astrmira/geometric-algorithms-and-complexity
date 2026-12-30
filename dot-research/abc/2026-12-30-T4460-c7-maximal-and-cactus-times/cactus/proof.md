# Every endpoint-tight cactus DS3 word is time-universal for real cubics

This gives an unbounded alphabet family of exact whole-axis cubic
winner words at **every** strictly increasing switch schedule. It
does not assume affine coefficient rank two or three, and does not
restrict cycle sizes.

## Theorems

Let W be a DS3 word on n active labels, with actual transition graph
G: two labels form an edge exactly when they are adjacent somewhere
in W. Say W is endpoint-tight when its length is |E(G)|+2n−1,
equivalently every used pair has four projected runs ABAB and
the middle B→A boundary is an actual transition.

1. Every endpoint-tight DS3 word whose transition graph is a
   cactus (every block is either one bridge or a simple cycle)
   is realized as an exact literal whole-axis strict upper-envelope
   word of degree-at-most-three polynomials at **every** prescribed
   strictly increasing list of switch coordinates. The top contacts
   are simple two-label switches, and no other top ties occur.
   Rational schedules admit rational coefficient banks.
2. For every endpoint-tight word, without the cactus assumption,
   its block-cut tree is a path with its global first and last labels
   in the end blocks, neither tail an articulation. Each block
   admits an endpoint-tight gate word on its own vertices, and an
   insertion-maximal original word has insertion-maximal gate words.
   In particular the general maximal DS3 realization problem
   reduces to biconnected block gate words, using the schedule
   compatibility described below.
3. For n≥3 the number of canonical endpoint-tight DS3 words whose
   transition graph is exactly a simple cycle on n vertices is
   exactly 2^(n−1)−n. Every such word is time-universal.

The prior uniform endpoint theorem says that all single-insertion-
maximal DS3 words are endpoint-tight. Thus theorem 1 applies in
particular to all those maximal words with cactus transition graphs.
It is not a claim that every non-tight word with a cactus graph is
literal-realizable, nor that all general DS3 words are time-universal.

## 1. Block gates and exact gluing

Use the usual block decomposition of a finite connected simple
graph, including bridge blocks of size two. Distinct blocks intersect
in at most one articulation vertex, and the incidence graph of
blocks and articulation vertices is a tree.

For a block B, map a label in B to itself. Every other label x has
one unique articulation gate a_B(x) in B: the first vertex of B
on a path from x to B. This is well-defined by the block-cut tree.
Every edge outside B has endpoints with the same gate; an edge
inside B has two different gates, namely its own endpoints.

Apply the map to W and compress consecutive equal labels. Its
resulting gate word W_B is exactly W restricted to B, with consecutive
equal labels compressed. Indeed any maximal run of one gate a
contains an actual occurrence of a. Since B has at least two
vertices and all appear in W, such a gate run has a preceding or
following transition to another gate. That transition must be an
actual edge of B and its adjacent endpoint with gate a is the
actual label a. This also handles the first and last gate runs.
In particular every unordered pair projection inside B equals its
original projection in W, and the actual transitions in W_B are
precisely the transitions of W along B edges, in order. The gate
word is DS3, all its block vertices occur, and whenever W is tight,
so is W_B.

A nontrivial tight word has distinct first and last labels: if both
were A, any used edge at A would project to ABA, not ABAB. Thus all
gate words of a tight word have distinct tails. In the block-cut
tree, attach a non-articulation label to its unique block node and
an articulation label to its own articulation node. Any block node
off the unique path between the two global tails receives both
tails at the same gate, which is impossible. If a global tail
itself were an articulation, at least one incident block would be
off this path, again impossible. Therefore the entire block-cut
tree is this single path, with the tails in its terminal blocks
(the one-block case is included). No block branches are possible.

### Maximality descends to blocks

Suppose W is single-insertion-maximal but a W_B admits a legal
single insertion of y in one slot. Lift this insertion to W. For
an internal slot between different gate labels, use the exact
actual transition of W along that B edge. Such a transition is
unique for that occurrence of the slot. For a local end slot,
use the corresponding global end. In all cases the inserted
label differs from the neighboring original label(s), because
its gate is y and it differs from the neighboring local gate(s).

For any label in B, preservation of the DS3 condition with y
follows from the local insertion. If x is outside B and its gate
a differs from y, the y/x projection of the extended global
word, with x renamed a, is a subsequence of its raw mapped y/a
projection. Its compressed runs are therefore bounded by the
extended local y/a projection. If a=y instead, every graph
walk between the insertion slot (in B, or at a tail whose gate
is not y) and an occurrence of x must pass through y. Thus the
original projected label immediately before any reachable x
on either side, when moving from this insertion slot, is y.
The new y duplicates an existing y run in the y/x projection
and adds no alternation. All other pair projections are unchanged.
The lifted insertion is legal, contradiction.

### Gluing local banks

Give every original switch an arbitrary strictly increasing
coordinate. Give each W_B the subsequence of those coordinates
corresponding to its actual B-edge transitions. Suppose each W_B
has an exact literal cubic bank q_{B,x} for its own coordinates.
Root the block-cut tree at a block. For the root set global
p_x=q_{B,x}. For every next block B meeting the already assigned
vertices at articulation a, set
p_x=q_{B,x}−q_{B,a}+p_a for all its vertices. This is consistent
at shared a and preserves every internal block score difference.

At each time between global switches, the specified global
winner x determines the prescribed unique winner in each block:
its gate a_B(x). For any other label y, follow the block-cut
path from x to y. In each block along that path, the vertex on
the x side is its gate and strictly beats the exit vertex from
that block. Chaining these score comparisons proves p_x>p_y.
At an actual global switch, both specified labels lie in exactly
one block. There they tie simply and strictly beat every other
vertex. Every other block is at a strict gate win, since its
switch times are a different subset of the distinct global
times. The same path comparison proves no additional global
top tie. Therefore the global whole-axis literal word and every
switch coordinate are exactly as desired. Differences at actual
switches are those of the local block, hence simple.

For a bridge block a tight gate word is ABAB. A signed monic
product with its three prescribed roots realizes it immediately.
It remains to construct arbitrary tight cycle blocks.

## 2. Exact tight-cycle combinatorial form

Let the transition graph be one simple cycle on n≥3 vertices.
By tightness its length is 3n−1 and its transition count is
3n−2. Each of the n edges has weight 1, 2 or 3, where weight
is its number of actual adjacent transitions. Thus the sum of
the deficits from three is exactly two.

If exactly one edge has weight one and all others three, then
every vertex has even total weighted degree. But in the actual
walk W exactly its two distinct tails have odd weighted degree.
This case is impossible. Therefore exactly two edges have weight
two, all others weight three. The two weight-two edges must be
adjacent: otherwise four vertices would have odd total weighted
degree. Let v be their shared vertex. The remaining triple-edge
path has endpoints A,Z, which are the two global tails.

Orient every triple edge from earlier to later first appearance.
A triple edge uses first-in of its later label and last-out of
its earlier label. Each vertex therefore has at most one
incoming and at most one outgoing triple edge. Along the
connected path the orientation is consistent; name its start
A and end Z. Since A first occurs before Z, A is the global
first label and Z the global last.

The path is A=x_0,x_1,...,x_k=Z, k=n−2. The weak edge A-v has
pair projection AvAv, and its actual middle transition is
v→A. Its sole actual outer transition is A→v. It cannot be
last-out(A), already occupied by the triple edge x_0→x_1,
so it is first-in(v). For the edge v-Z, v must first occur
before Z: otherwise its actual outer transition Z→v would
have to be first-in(v), already used, or last-out(Z), which
does not exist. Thus v→Z is last-out(v), since first-in(Z)
is occupied by the triple path, and Z→v is its middle
transition. Vertex v has weighted degree four and is not a
tail, so appears exactly twice. Its first occurrence enters
from A and exits to A, and its second enters from Z and exits
to Z. (The first cannot use last-out(v), nor can it have
another exit.) Thus both are single-label excursions:
A,v,A and later Z,v,Z.

Remove these two excursions, compressing the now consecutive
equal endpoints. The remaining walk goes from A to Z along
the path, crossing every edge exactly three times.

### At least one wholly central anchor edge

The path walk before the first v excursion starts and ends at
A. Every path edge crossed in that segment is crossed twice
(the count is even, at most three), and those edges form an
initial prefix of the path. Similarly the path walk after the
second v excursion starts and ends at Z; its crossed edges
are a terminal suffix, two crossings each. The two sets are
disjoint, since each edge has only three crossings total.

They cannot cover the whole path. If the early prefix ends
at x_j and the late suffix starts there, x_j occurs before the
first v excursion and after the second (including the A or Z
endpoint when one prefix/suffix is empty). It also occurs
between the excursions because that middle path walk goes from
A to Z. This gives the forbidden subsequence x_j v x_j v x_j.
Therefore an edge exists whose three crossings all lie strictly
between the two v excursions. Fix one as anchor.

### Exact cycle catalog count

For a k-edge path, walks from its first to its last vertex
crossing each edge exactly three times correspond bijectively
to compositions of k into positive consecutive group sizes.
In the first upward part, let the first reversal occur at
x_j. The return must go all the way back to x_0 before
reversing upward again: if it reverses at some x_i with i>0,
then crossing edge x_i x_{i+1} upward uses its third
crossing and permanently seals that cut, leaving edges before
x_i crossed only once. After returning to x_0, all first j
edges have two crossings and the next upward traversal uses
their final crossing; it cannot reverse over any of them.
Thus the first group is traversed forward, backward, forward
and the argument repeats on the remaining suffix. Conversely
every such composition gives a legal path walk, and a DS3
word: two vertices in one group have at most four projected
runs, and distinct groups meet at only their endpoint, in
their sequential order.

There are 2^(k−1) compositions. A appears exactly twice
in a path walk (initially and after the first backward
traversal); Z likewise exactly twice. Insert the v excursion
at either visit of A, and at either visit of Z, giving four
choices per composition. Each produces the required cycle
adjacencies and pair projections on path vertices. The only
possible new forbidden alternation involves v, which occurs
twice, and would have to be x v x v x. As above this occurs
exactly when the early and late crossed-edge sets meet at an
endpoint; equivalently they cover all path edges. If they
leave an anchor edge, no vertex appears in both the before-
first and after-second path segments, so no such alternation.

For the one-group composition, three of its four choices
are invalid (all except first visit A and last visit Z).
For a two-group composition, exactly one choice is invalid
(both excursions remove their adjacent complete group).
There are k−1 two-group compositions. For ≥3 groups all
choices leave at least one anchor. Hence the number is
4·2^(k−1)−3−(k−1)=2^(k+1)−k−2=2^(n−1)−n.

The canonical first-appearance relabeling is injective on
these choices: from a resulting word, its transition graph
and weights identify v, A, Z and the ordered triple-edge
path uniquely, and deleting v recovers the composition.
Conversely the preceding classification recovers every
tight cycle word.

## 3. Arbitrarily prescribed time realization of the cycle

Write the first v excursion interval as (l,r) and the
second as (u,z), with l<r<u<z. For every path edge e,
let its three prescribed actual switch times be
r_{e,1}<r_{e,2}<r_{e,3}, and define the monic cubic

$$q_e(t)=\prod_{i=1}^3(t-r_{e,i}).$$

Choose any positive weights w_e and set the original path
bank to

$$p_{x_0}=0,\quad p_{x_j}=\sum_{e=0}^{j-1}w_e q_e.$$

At any time not a path switch, the underlying path walk
obtained by deleting the v excursions occupies some vertex
x_j. Each edge e is negative on its left-side times and
positive on its right-side times by the successive three
switch signs. Along the path the consecutive polynomial
increments thus point strictly toward x_j: increments
before j are positive, those after j negative. This proves
x_j is the unique maximum. At any path switch, exactly its
two adjacent vertices tie, strictly above every other path
vertex. During the early/late excursion windows the
underlying winner is respectively A/Z. All these conclusions
hold for **every** choice of the positive weights.

Take the anchor e* from section 2, with its three roots
α<β<γ in (r,u). Give it weight one, and every other edge
the weight ε>0. Then the path bank tends as ε→0 to two
functions 0 and q=q_{e*}, with duplicates inside each
side of the anchor edge.

Set L(t)=(t-l)(t-r). Define g_ε as the unique affine
function interpolating p_Z(u)/L(u) and p_Z(z)/L(z) at u,z,
and set p_v(t)=L(t)g_ε(t). Exactly, p_v(l)=p_v(r)=0=p_A,
and p_v(u)=p_Z(u), p_v(z)=p_Z(z). All coefficients are
continuous affine functions of ε.

### Anchor-limit strict triangle construction

At ε=0, p_Z=q. On [γ,∞), define

$$F(t)=q(t)/L(t)=(t-\gamma)h_1(t)h_2(t),$$

where h_1=(t−α)/(t−l) and h_2=(t−β)/(t−r).
Both h_i are positive and increasing there. Their
derivatives satisfy

$$2h_i'+(t-\gamma)h_i''=
  2(a_i-b_i)(\gamma-b_i)/(t-b_i)^3>0,$$

where (a_1,b_1)=(α,l) and (a_2,b_2)=(β,r).
Expanding F'' yields these positive terms multiplied by
the other h, plus 2(t−γ)h_1'h_2'≥0. Thus F is strictly
convex, strictly increasing, with F' tending to one.
The secant g_0 through u,z has slope strictly between
zero and one. Strict convexity and F(γ)=0 give g_0(γ)<0.
Therefore g_0(t)<0 for all t≤γ.

The cubic L g_0 is positive exactly on (l,r) within
(-∞,γ], vanishes at l,r, and is negative elsewhere
there. In that early interval q<0, so it beats both
0 and q exactly on it. For t≥γ, L>0, and the strict
convexity secant inequality shows L g_0 exceeds q
exactly on (u,z), ties at u,z, and is strictly below
outside the closed window. Its four contacts are
simple (the early roots of L have nonzero g_0; the
late secant slope lies strictly between the endpoint
derivatives of F). Its leading coefficient is strictly
between those of 0 and q. Consequently both
unbounded-tail strict gaps are stable. This is the
known three-label odd-degree time-universal construction,
here used for a single anchor edge in a larger path.

### Small positive weights preserve the exact whole-axis word

At ε=0 the maximum path value is max(0,q). The v
polynomial beats it precisely in the two marked open
excursions, ties it only at the four targets, and is
strictly below elsewhere. At ε>0 the path winner is
already established exactly by the edge signs. In
small neighborhoods of the early target endpoints it
is A, and in small neighborhoods of the late endpoints
it is Z, for all ε>0. This is because no path switch
occurs at those four coordinates; the underlying path
stays at the corresponding end vertex across each
excursion. The p_v−p_A and p_v−p_Z differences keep
their exact roots at the corresponding two endpoints
and their limiting derivatives are nonzero. Their
signs on the two sides are therefore unchanged for
sufficiently small positive ε, uniformly in those
neighborhoods, by continuity of the derivatives.

Outside these endpoint neighborhoods and inside a
sufficiently large compact interval, the limiting
strict comparison of p_v with the maximum path value
has a positive uniform absolute gap. Finitely many
polynomials vary continuously, so the sign survives
for all sufficiently small ε. On the tails, the strict
leading-coefficient gaps just proved are uniform in
small ε against every path polynomial, and all lower
coefficients are bounded; enlarging the compact
interval if needed ensures the same signs there.
This checks the entire real axis, not only a finite
sample set. In particular every actual path switch
is outside the two v windows and remains a strict
two-label switch. The four v switches are simple,
against the unique underlying path end vertex.

Choose ε sufficiently small, rational when the input
switch times are rational. The formulas then give a
rational physical cubic bank with the exact required
winner word and all prescribed switches. This completes
the cycle construction and, by block gluing, the cactus
theorem.

## 4. Independent exact native replay

Run python3 check.py (standard library only). It independently
enumerates every triple-crossed path walk by step recursion,
inserts the two possible end excursions, directly checks all
DS3 pair projections, and confirms the exact canonical-cycle
counts through n=12. It constructs actual rational cubic banks
for every cycle stock through n=7 and eight spaced samples of
the full catalog for each n=8..12, each at three schedules:
uniform spacing, alternating large/tiny gaps, and independently
varying pseudorandom rational gaps. It also physically glues
six larger block chains and one interleaved two-bridge word,
each at all three schedules.

The verification is fully exact: direct rational polynomial
arithmetic, remove endpoint roots, use a separate Sturm
sequence for every desired winner difference on every open
interval (including both tails), and check a strictly positive
sample. At every designated switch require two equal top
scores, nonzero difference derivative and strictly positive
outsider gaps. No numerical LP, tolerance, or sampled-only
inference enters the checker. It chooses ε by finite halving
for the control stocks; the analytic argument above proves the
existence generally without the replay's finite cap.

417 genuine cycle banks and 21 glued banks pass 66,027
strict interval comparisons and 54,273 strict outsider switch
comparisons. The largest required halving exponent was 10.
The cycle count catalog and construction do not depend on
enumerating the full unrestricted DS3 inventory. No general
rank-four, noncactus, or equal-width paired-run closure is
claimed.
