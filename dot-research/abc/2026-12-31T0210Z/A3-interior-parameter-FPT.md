# A3 — Fixed-parameter exact plane navigation by number of interior sites

## Result and scope

Let \(P\) be a finite set of \(n\) rational planar sites, no three
collinear, with \(k\) strict interior sites of \(\operatorname{conv}P\).
For every ordered pair \(s\ne t\), a graph must purchase an edge \(sz\)
with \(|z-t|<|s-t|\). Edges are undirected straight segments, proper
crossings forbidden. Each edge has an arbitrary signed rational price;
required and forbidden edge sets are allowed. Original hull sides may
be purchased or absent. Then an optimal feasible graph (or a proof
of infeasibility) can be recovered with
\[
                 2^{O(k\log(k+2))} n^{O(1)}
\]
rational operations; the bit complexity is FPT in \(k\) times a
polynomial in the rational input length.

This resolves the FPT-versus-XP parameter question for precisely the
ordinary strict planar navigation model of current main
`paper/geometric-transversals/chapters/19-plane-caps.tex`,
Theorem "Interior sites and optional hull sides", whose prior general
bound was \(n^{O(k+1)}\). The prior \(O(n^4)\) for \(k=0,1\) and
\(O(n^6)\) for \(k=2\) are still preferable at those fixed values.
No assertion is made about unrestricted polytime, collinear sites,
or dimension greater than two.

The proof uses the angular-rows lemma and virtual-hull 2-connectivity
argument of that same chapter (recalled below). The new contribution
is a face-chain grammar and a positive-orientation triangulation
certificate that avoids recording an arbitrary number of chosen hull
attachments. The classical few-interior-point triangulation result
of Hoffmann–Okamoto (2004/2006) is useful background
(https://people.inf.ethz.ch/hoffmann/pub/pre/ho-mwtpfip-04.pdf);
its triangulation separator edges need not be purchased navigation
edges and its edge-additive recurrence does not by itself give this
result with angular constraints.

## 1. Angular legality, virtual hull, and objective

All demand rows are retained. For every source use the true short
angular interval from the first to the last responder to its target,
in the forward open halfplane. The cited angular-rows lemma says
that replacing rows by these intervals preserves the feasible plane
graphs. A face corner is legal if its open angular gap contains no
whole such interval. At a hull vertex use the linear order from hull
successor to predecessor and, for an absent hull side, its sentinel
outside the extreme ray. At an original interior vertex use the
cyclic order, unrolled for the corner from the outgoing ray to the
incoming ray counterclockwise through the face. All internal face
edges are actual purchased ones. These tests are exact by determinants
and squared distances; the whole face may be nonconvex. Thus a plane
dissection with all its corner tests legal is a navigation graph,
and conversely. The interval lemma is essential: this is not merely a
test of true responders all in one gap.

Adjoin the original hull cycle virtually (each side separately
marked purchased or virtual). Every feasible graph so augmented is
2-connected. Indeed the purchased graph is connected by strict
navigation. If deleting \(v\) separated a component \(C\) not
containing the remaining hull, every vertex of \(C\) was originally
interior. For each hull target \(t\ne v\), a closest site \(p_t\)
of \(C\) can improve only by \(v\); hence \(v\) is strictly closer
to every hull target than any fixed \(p\in C\). This also holds at
\(t=v\) if it is on the hull. Averaging the squared-distance differences
against any convex representation of \(p\) by hull sites contradicts
\(\|v-p\|^2>0\). Thus all augmented bounded faces are simple
polygons; their corners partition the actual angular gaps, including
hull sentinels.

Exclude forbidden purchases throughout. A required edge may receive
a bonus \(-M\), where \(M>2\sum_e|w_e|\). Every maximally bonus-winning
solution purchases as many required edges as possible, so checking
all required edges in the winning root solution is exact. Undo the
bonuses for the reported objective. Negative prices cause no problem
because the recursion below is acyclic.

For \(n\le2\), direct inspection suffices. Assume below \(n\ge3\).

## 2. FPT-sized family of region states

A state is a counterclockwise simple polygon \(D\) within the original
convex hull, using only actual sites as vertices, of one of the forms:

* the original hull polygon (the root);
* one contiguous directed original hull arc, with distinct endpoints
  \(i,j\), together with one closing simple chain from \(j\) to \(i\)
  whose internal vertices are distinct original interior sites;
* a simple polygon whose vertices are all original interior sites, with
  optionally one original hull site.

In the second form the closing chain must not itself be an original
hull side. Every boundary edge on the original hull is optional
purchased/virtual (subject to forbidden purchases). Every other
boundary edge is real and already paid. Reject states containing a
forbidden real boundary edge. No mode vector on an entire hull arc is
stored: each optional hull side is chosen only in the face that
eventually uses it.

The sites in a state are exactly the actual sites in its closed
polygon. Under general position, no site lies in the relative
interior of any boundary edge; interior sites are determined by
point-in-polygon. A state value is the least price of additional
purchases, excluding all pre-paid non-hull boundary edges, for a
plane subdivision of \(D\) with these sites and simple faces, every
face corner legal using the **global** angular rows. An optional hull
side, if purchased, is charged exactly once. A state does not assert
that the restriction alone navigates to exterior targets; it asserts
the corner tests. These are the appropriate local data because every
internal separation edge is real.

Ordered subsets of the \(k\) original interior sites suffice to
enumerate the chain or cycle. In particular there are at most
\[
  1+O(n^2)\sum_{r=0}^k\frac{k!}{(k-r)!}
     =2^{O(k\log(k+2))}n^2
\]
states (discarding invalid polygons). The same bound holds for
memoized states discovered on demand. Canonical representations use
the original hull arc and the chain, or a cycle up to rotation.

## 3. Real face and sub-cap recurrence

Choose a non-hull boundary edge \(e\) of \(D\) as the designated
closing side, except at the root where choose any original hull side
(and try both allowed modes). Enumerate the cyclic boundary as
\(v_0,\ldots,v_{b-1}\) in CCW order, so the closing side is
\(e=v_{b-1}v_0\). A subdivision's unique bounded face incident to
this side is \(F\).

The boundary contacts of the simple face \(F\) with \(D\) occur in
their original boundary order. Indeed an interior connector between
two nonconsecutive boundary contacts would separate the disk into
two sides each containing other contacts. The rest of the simple
face cycle (with that connector removed) is one connected arc and
cannot cross the connector; it cannot visit both sides (Jordan
separation). Thus each pair of consecutive face contacts is
consecutive in their cyclic boundary order. The common oriented
side \(e\) gives the CCW, not reverse, direction (for only two
contacts the order is automatic). At least \(v_0,v_{b-1}\)
are contacts. Other vertices of \(F\) are strict interior sites of
\(D\), hence original interior sites.

Consequently the portion of \(\partial F\) from \(v_0\) to
\(v_{b-1}\) is a concatenation of blocks:
\[
  v_i,\ q_1,\ldots,q_r,\ v_j,\qquad 0\le i<j\le b-1,
\]
where the \(q_\ell\) are distinct strict interior sites of \(D\), and
all blocks use disjoint sets of them. All connector edges are real,
unless the block is a single original hull side, for which either
allowed mode is tried.

For \(r=0,j=i+1\), the block is an existing boundary side. It creates
no child. Charge its price only if it is an original hull side bought
here. Otherwise it is pre-paid.

Every other block has a simple path \(\gamma\) inside \(D\) except
its endpoints, and creates the simple cap
\[
       D'=(v_i,v_{i+1},\ldots,v_j,q_r,\ldots,q_1),
\]
with CCW orientation. Require strict positive area smaller than that
of \(D\). Require the path's edges allowed for purchase. Charge the
price of every edge of \(\gamma\), plus the recursively optimal value
of \(D'\). Cap boundary connector edges are now pre-paid. If there
is no feasible child value discard this block. A direct nonadjacent
connector is treated in the same way. The designated closing side
is never reused as a connector.

Every child remains in the state family. The boundary interval
\(v_i,\ldots,v_j\) avoids the designated edge \(e\), which when not
root lies on the non-hull closing chain. It can therefore intersect
the original hull arc in only one contiguous original hull subarc.
If it has at least two original hull vertices, it includes the whole
subarc between them: otherwise it would have had to contain the
designated edge. The returning connector has only original interior
vertices internally. A child with no hull side has at most one hull
vertex; a root child is directly one hull arc plus connector. Thus
no new hull attachment tuple of growing size is needed.

For completeness, a genuine subdivision restricted to a cap is
again a subdivision with simple faces. The boundary is a simple
cycle, and any component detached from it would disconnect the
original graph. A cut vertex separating some inner component from
the boundary cycle would also be a cut vertex of the original
augmented graph; alternatively, the cap is the union of its
original simple face closures and includes every boundary edge.
Every local corner inside it is unchanged. Hence an optimum root
graph is represented in this recurrence.

**Caution:** disjoint connector label masks alone do not prove
geometric noncrossing. Nor is nonalternation of endpoint pairs
sufficient for arbitrary polygonal paths. The next section
enforces the missing global geometric property without enumerating
all hull contacts.

## 4. A regular face language and a positive triangulation grammar

For a state \(D\) precompute every individually valid block, its
price, its child witness (if any), its ordered vertex labels, and
its edge modes. There are \(O(n^2\sum_{r=0}^k k!/(k-r)!)\) of them.

A finite acyclic automaton has base states \((i,M)\), where \(i\)
is the latest boundary contact and \(M\) the mask of used strict
interior face labels. Start at \((0,\varnothing)\).
A block from \(i\) to \(j\) with internal labels disjoint from \(M\)
gives a transition to \((j,M\cup\{q_\ell\})\). Expand it as a
chain of one-edge emissions through its ordered labels; intermediate
automaton nodes are private to this expanded transition. Give the
first emission the block price and all others zero. Each emission
records its paid/virtual mode. Advance \(i\) strictly at each block,
so the expanded graph is a DAG. A face vertex is never repeated:
contacts increase and interior face labels are masked. Terminal
base states have \(i=b-1\).

Angular corner tests are local along the emitted face sequence.
Take the line graph of this emission DAG: a new state is the last
emitted edge, labelled by its head site and retaining its predecessor
site and edge mode. Two such states may follow each other only
when the raw endpoint matches and the corner between their edges
is legal. Introduce a start state labelled \(v_0\) whose previous
edge is the designated closing side \(v_{b-1}v_0\) in its chosen
mode. This handles the first corner in the same way; restrict
terminal states by the corner at \(v_{b-1}\) against the closing side.
Weights of transitions are prices of the newly emitted original
edge transitions (block prices, not a repeated charge).
Try the permitted root closing-side modes independently and add its
price exactly once if purchased. Every non-root closing side is
already paid.

What remains is to require a geometrically realizable **simple**
central face. For any two ordered automaton states \(a,c\) define
\(D[a,c]\) to be the least transition price of a path from \(a\)
to \(c\) such that its vertex sequence, closed by the segment
\(\ell(c)\ell(a)\), admits an abstract triangulation all of whose
triangles are strictly positively oriented and contain no actual
site of \(P\) in their strict interiors (the global empty-triangle
condition). With general position, no additional site can lie on a
triangle edge. Here \(\ell(a)\)
denotes the actual site label of a state. A one-step path counts as
a degenerate two-vertex base with no triangle. Initialize its
value by the corresponding transition price. In topological order
of increasing state interval, compute
\[
D[a,c]=\min\left\{
  \text{one-step price if present},\
  \min_{a<b<c:\ \text{positive empty triangle }(\ell(a),\ell(b),\ell(c))}
      \bigl(D[a,b]+D[b,c]\bigr)\right\}.
\]
The ordering here is any fixed topological ordering of automaton
states. Nonexistent paths are \(+\infty\). The concatenation
shares only the middle state; costs do not duplicate any transition.
This is the standard empty polygon triangulation recursion intersected
with the acyclic face language. Induction on the topological
interval proves exactly the stated abstract triangulation criterion:
the triangle on its closing chord splits the sequence into two
subpaths, and conversely gluing their abstract triangulations and
this positively oriented triangle gives the larger one. Repeated
site labels on a path are already disallowed by the block masks and
ordered contacts, and the state contains all the corner context
needed at concatenation.

At the root of this state recursion take the minimum from the
start to permitted terminal states, requiring at least one triangle
(equivalently, use the split part of the recurrence for this final
step). The face has at least three distinct vertices and the
recurrence records its triangulation and block witnesses. The
triangulation diagonals are **not purchased** and are used solely
for the orientation certificate. No face corner is checked against
a fictitious triangulation diagonal.

### The winding certificate: no hidden crossings or overlaps

It is important that we do not assume the selected polygonal
connector paths to be jointly noncrossing before parsing. Each
chosen cap is individually a simple positive-area polygon within
\(D\); the central face sequence has an abstract triangulation
into strictly positive ordinary triangles.

Consider the sum of the winding functions of every selected cap
and every central triangle. For any point outside all their finitely
many edge segments (and outside \(\partial D\)), the winding
function of a CCW simple polygon or positively oriented triangle
is its interior indicator. The sum of all their oriented boundary
chains equals the boundary chain \(\partial D\) exactly:

* triangulation diagonals cancel in opposite directions;
* every connector path on the central face cancels the reverse
  connector on its cap;
* the remaining cap boundary arcs and singleton existing boundary
  edges partition the remainder of \(\partial D\);
* the central closing side supplies the designated \(e\).

By linearity of winding number the sum of nonnegative interior
indicators equals \(1\) inside \(D\) and \(0\) outside. Thus the
caps and central triangles have disjoint interiors and jointly
fill \(D\) up to their boundaries. This is an exact topological
certificate, not an area heuristic.

In particular the embedded central face sequence is simple: a proper
crossing between two nonadjacent boundary segments would make
some two positive adjacent triangles overlap on an open set.
There are no repeated face labels, and general position excludes
a site on a nonincident edge or partial collinear overlap.
Triangles can share whole edges only if they use the same two
actual site labels; in the central abstract polygon triangulation
those incidences are already glued. A crossing between edges
of different caps or between a cap and the central face likewise
forces positive-area overlap of the two interiors (the crossing
has a quadrant on the inside of both), contradicting the winding
identity. The same argument forces every actual strict interior
site of \(D\) not on the central face into exactly one child
interior. It cannot be hidden inside a central triangle: a priori
the winding identity alone permits this, which is why the parsing recurrence above also requires the
**empty-triangle condition**: every positively oriented triangle \((\ell(a),\ell(b),\ell(c))\)
used in a split must contain no actual site of \(P\) in its strict
interior. General position also excludes an actual site on any
triangle edge except its endpoints. This condition is necessary
for a true face containing no sites other than its own boundary,
and can be precomputed exactly for all ordered triples in \(O(n^4)\)
orientation operations.

With this emptiness condition all labels are accounted for in either
the central face boundary or exactly one cap. The selected child
subdivisions can now be glued along actual purchased connector
edges into one plane subdivision, with no missing or multiply
counted angular gap. Optional hull sides belong to only one face;
all other boundary cuts are real. Every face corner is legal by
the automaton and child witnesses. This proves soundness of the
recurrence.

Conversely, a real optimal subdivision determines the face contacts,
blocks, masks and local corner tests exactly. Any simple central
face polygon in general position admits an ordinary triangulation
by its boundary vertices (ear decomposition), all triangles
positively oriented and empty of every actual site of \(P\)
because the face contains no other site. Thus it is admitted by
the parsing and every cap value can be replaced by an optimum
without breaking soundness. By induction on strict area, the
recurrence is complete and gives the optimum.

## 5. Complexity

Let \(F(k)=2^{O(k\log(k+2))}\); its constant may change in the
following estimates. All geometry checks and canonical polygon
lookups can be done by polynomially many rational orientation,
area and incidence operations per candidate. The state family has
at most \(F(k)n^2\) members. Candidate blocks per state are
\(F(k)n^2\). Expanding mask states and paths of length at most
\(k+1\) costs \(F(k)n^2\) nodes and arcs. The line-state graph has
\(F(k)n^2\) vertices (one per raw edge) and at most their square
many arcs. The pair table recurrence uses cubic time and quadratic
space in this graph size. Empty triples are precomputed globally.
Processing states by increasing rational area, or a memoized
strict-area recursion, gives \(F(k)n^8\) operations for the parsing
part, and \(F(k)n^{O(1)}\) total with elementary geometry and
reconstruction. Polynomial lookup implementations suffice;
the stated theorem does not optimize the absolute exponent.
Prices are sums of input rational prices and bonuses, with polynomial
bit length (use one common denominator for all prices if desired).
Orientation and area tests involve only actual input coordinates
and polynomial-bit rational arithmetic; the abstract automaton
adds no artificial coordinate. This proves the bit-complexity claim.

Saved block and grammar minimizers reconstruct the graph; discard
all virtual hull sides and all certificate-only diagonals. The
required-edge check recovers original constrained optimum or
infeasibility as in §1.

## 6. Exact control

See accompanying replay and data (standalone Node.js; all geometry
uses exact BigInt determinants, squared distances and doubled-coordinate
winding tests). The proof is independent of the finite control.

The replay uses 80 integer-coordinate general-position banks, some
with distance ties, with up to eight sites and five original interior
sites. It compares literal exhaustive enumeration of permitted
noncrossing edge subsets and direct squared-distance strict
navigation against the full paid-cap parser with independent
angle ranks, true row intervals, and empty-triangle table. Across
19,223,084 plane subsets and 42,833 navigable graphs in the brute
oracle, both methods agree on all 66 feasible and 14 infeasible
banks, including signed prices, required and forbidden edges,
and optional hull modes. The parser processes 4,260 distinct
per-bank polygon states, 45,733 valid blocks, 19,061 trimmed grammar
nodes, and 261,123 grammar split tests (17,947 finite positive-empty
splits). It verifies 5,532 positive triangles for emptiness, 188,795
local corner checks, and 3,547 recovered central faces with independent
area, pairwise edge-crossing, vertex-inclusion and site-accounting
tests on the actual caps and triangles. Reconstructed root witnesses
verify all 1,908 ordered strict demands, 509 purchased edges (283
negative-price), and exact objective and hard edge sets. The data
retains every coordinate, price list, hard-edge mask, solution mask,
optimum, and per-bank brute/grammar counts.