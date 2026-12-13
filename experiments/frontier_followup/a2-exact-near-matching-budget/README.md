# Exact strict undirected navigation near the matching budget

Fix any family of forced edges and their residual demands. An active
source has ≥1 residual row, and each row is a nonempty subset of
candidate incident residual edges. Let n be the number of active
sources, N the total number of vertices, and k the residual budget.
If s=2k−n≥0, there is an exact decision/search algorithm in time
`2^{O(s²)} N^{3s+O(1)}` with polynomial work inside each branch.
It applies to actual strict undirected residual navigation and,
more generally, to arbitrary endpoint-local row systems. Candidate
edges may be long; none are assumed to disappear under an interface
cut. This is an XP result in s, not an FPT claim or a classification
of general planar A2.

## Algorithm

For a feasible witness F of at most k edges each active source has
degree at least one in F. Mark exactly the active vertices of
degree ≥2 and the inactive vertices of positive degree. If a,b
are their respective counts, and s'=2|F|−n≤s, each marked vertex
accounts for at least one of these s' incidence units, hence
`a+b≤s`. Total degree of the marked vertices is `a+s'≤a+s`.
Every edge not touching a marked vertex must be between two active
degree-one endpoints. Such an edge must by itself settle both
endpoints' full row systems, so lies in the mutual-pay graph.
A vertex outside the marked set incident to one guessed marked
edge cannot receive another edge and its rows must be fully paid
by that guessed edge.

Enumerate marked vertex sets split by active/inactive; enumerate
all chosen edges internal to each guessed marked set. Choose at
most a+s external edge endpoints, as an ordered list of distinct
unmarked active vertices, with a marked endpoint for each. Enforce
the definitions of the two marked classes on all their edge degrees.
Verify each marked active vertex's rows and the singleton completion
at every encountered unmarked endpoint. Reject any absent edge
or over-budget partial selection. On the remaining active vertices,
find a perfect matching of the induced mutual-pay graph using
ordinary polynomial general-graph matching. Accept if possible
and residual count including the matching is ≤k. If no marked
vertices are guessed the algorithm simply checks the full mutual
matching and that it fits the budget. The budget case s<0 fails
by incidence, except the trivial empty problem which is handled
directly.

A feasible edge set has exactly such a guessed topological core
and its remaining edges are a perfect matching, proving
completeness; passing all row tests proves soundness. The
contribution from vertex choices is at most N^(a+b), from external
endpoints at most N^(a+s), and from internal edges and external
assignment to owners at most 2^{O(s²)}. Since 2a+b+s≤3s this
proves the runtime. This enumeration preserves all excess
constraints, and does not infer one-port composition from a
locally optimal matching. See also the [bend's exact matching lower
bound](../bend-exact-matching-certificate/README.md).

There is no general FPT guarantee in this row-system abstraction:
use a single active source whose incident candidate edges represent
sets, all other vertices inactive, and one row for each element.
Then the residual problem is exactly Set Cover with k chosen edges,
and s=2k−1. This equivalence does not assert that arbitrary Set Cover
rows can be realized by planar or hyperbolic navigation geometry.

The exact standalone checker uses small recursive matching rather
than blossom on the tiny replay instances and compares the whole
decision rule to independent exhaustive edge enumeration. The
polynomial matching theorem, not tiny recursive matching, supplies
the running-time claim.
