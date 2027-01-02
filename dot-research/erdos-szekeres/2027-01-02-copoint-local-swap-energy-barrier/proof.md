# A genuine six-root local energy barrier for direct count compression

## Scope

A strict three-stage order stock has no pair unanimously increasing (or decreasing) in all three orders; actual additive scores (a,b-a,-b) satisfy this. Canonically relabel the roots by stage0 as 0,...,n-1. Define V=|D^+| for unit boxes, computed by the exact common-cut role-chain capacity formula.

A local move exchanges two consecutive labels in exactly one stage order and leaves all other pairs in all orders unchanged, with the resulting orders again consistent. When exchanging stage0, canonicalize again. This is a superset of actual one-projection-tie geometric chamber moves. If two actual stocks with fixed labels differ in only such a comparison, the straight interpolation of their additive coordinates gives an actual move: each other strict linear comparison keeps its sign along the segment, while the changed one vanishes exactly once in its interior. The generic open chambers, not a convention for the single degenerate instant, are the states being measured.

A possible strong descent conjecture would say every strict actual stock can be transformed to V=n by such moves without ever increasing V, allowing arbitrarily many flat moves. The following exact counter refutes that. It does not refute N<=V. Nor does it rule out paths allowing simultaneous multiple projection ties or temporary increase.

## Exact closed plateau

Take six genuine additive integer points (a,b,0):
  (0,1000), (900,1700), (1000,1100), (1200,1200), (1300,2200), (1400,1600).

Its canonical stage1,stage2 orders are (325140,415320), where digits denote labels. V=7. The following six canonical states (stage0 fixed to identity) form its entire connected component in the graph induced by V<=7:

  (325140,415320)
  (425130,315420)
  (325104,415320)
  (435120,215430)
  (425103,315420)
  (435102,215430)

For every listed state, all 15 possible adjacent transpositions (5 gaps in each of 3 orders) were tested; inconsistent orders were discarded, and all valid neighbors' V were computed by the exact integer chain oracle. Every neighbor has V>=7, with equality if and only if its canonical state is again listed. The six are connected by equality moves. The companion data contains an explicit actual integer realization of every listed state and the complete neighbor ledger. There is no reliance on any heuristics or unverified geometric realizability for the lower barrier.

Thus no sequence of such consistent elementary moves, even through nonactual intermediate order triples, can reach V<=6 without first attaining V>=8. This proves a fortiori the lower barrier for actual additive geometry.

## Sharp upper barrier by a physical path

The packet gives the following sequence of five actual additive stocks, preserving the original labels across the move that changes stage0:
  V = 7, 7, 8, 7, 6.

At every successive pair of stocks, exactly one comparison flips, in one adjacent stage-order position. The finite checker verifies all three orders, all 45 pairwise stage comparisons per step, and V by the independent exhaustive forbidden-role subset box composition. Hence the straight interpolation of each successive pair supplies valid actual chamber moves with the displayed generic-state values. The maximal generic V on this path is 8.

The minimum barrier height from the specified actual stock to any actual unit stock of exact V=6 is therefore precisely 8 under elementary one-tie chamber moves.

Even allowing weak consistent intermediate states cannot avoid the barrier. Requiring ordinary no-three-collinear coordinates in addition to strict three-stage orders does not affect the discrete chamber statements: each strict witness has an open neighborhood and can be perturbed rationally off finitely many nontrivial collinearity hypersurfaces without changing any of the recorded ranks or V. The generic points along an interpolated path may cross additional collinearity events, but they do not change the stage orders; this theorem uses the additive rank chamber model only.

## Complete small-order census (separate replay)

To keep the specific exact negative witness distinct from global finite exploration, census.js enumerates all consistent triples with stage0 fixed to identity through n=6, constructs exactly the same elementary swap graph, and counts its equal-V components with no edge to a smaller V. For n=2..6 there are 3,17,151,1899,31711 states. Through n=5 every closed equal-V component has V=n, but at n=6 six distinct such components have V=7>n, each with six states. This is not a claimed minimum n for actual geometries (the census graph includes nonactual weak triples, and an actual-only move graph could have additional barriers at small n). It is an exact first obstruction in the larger consistent-order graph and demonstrates that a monotone compression proof would need genuinely nonlocal moves or an additional compensating quantity.
