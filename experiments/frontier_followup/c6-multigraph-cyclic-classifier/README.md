# Exact cyclic 4/5/6 support without linear incidence

In the prior [Euler construction](../c6-euler-quadruples/README.md) and
[cyclic-five result](../c6-cyclic-five-components/README.md), the key
necessity argument assumed that two distinct triple/quadruple sets
share at most one label. Drop that assumption. Keep at least seven
labels, triple/quadruple sizes 3/4, at most two distinct high-load sets
per label, and one request per high-load set. Other requested faces
are singleton or pair faces. The result is an incidence architecture
classification for cyclic dimensions 4–6, not for arbitrary affine
support; distinct concurrent straight-line sites still give the
previous linear-incidence special case.

Build H with each high-load set as a vertex, each two-occurrence label
as an edge, and each once-used label as an edge to a separate leaf
dummy vertex. Keep unused labels apart. Let a **mixed-parity Euler
component** mean an all-even component of H containing a pair of
vertices joined by an **odd** number of parallel edges. (No assertion
about even components with odd degree is implicit.) Then:

- Cyclic **4** is possible iff there are no mixed-parity Euler
  components, or one all-even component contains every label.
- Cyclic **5** is possible iff there are at most two mixed-parity
  Euler components.
- Cyclic **6** always suffices. Thus these are exact architecture
  minima in 4–6; if there is a quadruple, lower cyclic dimensions are
  impossible. When every pair of high-load sets meets in at most one
  label, every nonempty all-even component is mixed-parity, recovering
  the old classifier.

## Necessity: why reused pairs are harmless only in even multiplicities

At a requested quad requiring two adjacent pairs, choose its matching.
Regard each chosen pair as an undirected *transition* between its two
labels, counting repeated transitions separately. In an all-even
component each label appears at two quad vertices, so its degree in the
transition multigraph is exactly two. Each connected transition
component is either a doubled edge or a simple cycle of length ≥3.
A doubled transition can occur only when its two labels connect the same
two original quad vertices in H. Thus if **all** transitions are doubled,
every parallel class of H in that component is even. Conversely, for
even multiplicities simply partition each parallel class into pairs,
and use that exact matching at both endpoints. This covers every quad
in the component.

The cyclic-four adjacency graph on labels is one circle, so a simple
cycle in it must exhaust all labels, including any otherwise unused
ones. A mixed-parity all-even component forces such a simple cycle and
hence must contain every label. In cyclic dimension five, an all-even
component containing neither global endpoint must pair all its quads
in linear adjacencies (Gale's rule for a five-vertex facet, or the
supporting polynomial sign rule). A linear path admits no simple cycle.
Every mixed-parity component must therefore use a separate global
endpoint, and there can be at most two.

## Sufficiency: doubled pairs consume no endpoint

For every even component with all multiplicities even, place each
matched parallel pair consecutively as a two-label block. Multiple
quads may use that same pair; their different other pairs still make
different exposed faces. For any non-all-even component, decompose into
open Euler trails via a temporary odd-degree hub; concatenate those
trails, giving two internal adjacent pairs at every quad and one at each
triple. Place unused labels anywhere outside these blocks. This is
already a cyclic-four order if no mixed-parity all-even component
remains. If one all-even component contains every label, an Euler tour
gives a single cyclic label order directly.

For cyclic-five put the Euler-circuit word of each mixed-parity
component at one end of the linear order, cut at an arbitrary
transition. The corresponding quad still has one retained consecutive
pair. Its lost pair includes the global endpoint; the other label is
handled by a double root. Thus nonnegative degree-five certificates
follow exactly as in the prior proof, and the other components use only
degrees ≤4. For six, cut every Euler circuit and use two double roots
at the unmatched labels of each affected quad, independently of how
many cuts occur. All coefficients can be rational using integer
moment-curve labels; singleton/pair certificates are squared roots
and the elementary polarity conversion already proved.

Replay: python -B check.py. It exhausts the transition choices on all
labelled loopless 4-regular multigraphs with up to five vertices;
an independent motif shows two doubled cycles with potentially shared
transition labels and checks actual integer moment-curve signs.
