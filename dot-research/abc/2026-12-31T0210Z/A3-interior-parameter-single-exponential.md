# A3 — Single-exponential interior parameter for the paid-cap parser

This is an independent complexity strengthening of
`A3-interior-parameter-FPT.md`; all geometric, cost, angular,
winding and reconstruction arguments of that theorem remain
unchanged. In the exact plane strict-navigation model of main,
with \(n\) rational general-position sites, \(k\) original interior
sites, arbitrary signed rational edge prices and required/forbidden
edges, including optional hull sides, the optimum is attainable
in
\[
                  2^{O(k)} n^{O(1)}
\]
rational operations rather than the earlier \(2^{O(k\log(k+2))}
n^{O(1)}\) estimate. In particular logarithmically many interior
sites (\(k=O(\log n)\)) still allow deterministic polynomial time
in the ordinary rational input length.

## Counting and enumerating path states

Use the classical result of Micha Sharir and Adam Sheffer,
*Counting Triangulations of Planar Point Sets*, Electronic Journal
of Combinatorics 18(1) (2011), P70,
https://www.combinatorics.org/ojs/index.php/eljc/article/view/v18i1p70
(preprint https://arxiv.org/abs/0911.3352):
any prescribed \(m\)-point set in general position has at most
\(30^m\) triangulations. Every plane geometric graph on the set
(isolated vertices allowed) extends to a triangulation, whose
number of edges is at most \(3m\). Consequently the number of all
crossing-free straight-edge graphs is at most
\[
                      30^m 2^{3m}=240^m.
\]
For \(m<3\) use direct inspection. This deliberately crude constant
is sufficient; no optimal counting constant is needed.

Fix two candidate endpoint locations (either original hull or
original interior sites). The internal labels of any separator
path are among at most \(k\) original interior sites. On the fixed
ground set of these labels plus the endpoints (size at most \(k+2\)),
each simple geometrically noncrossing open path is a plane graph.
For a specified start label, the ordered path is uniquely recovered
from its unordered edge set by walking the path; omitted ground
labels are isolated vertices. The empty prefix also has one
representation. For an interior-only cycle state, choose one
canonical start label and allow the two traversal directions;
again at most a factor polynomial in \(k+1\).

Enumerate in actual single-exponential time, not merely count
the survivors of factorial enumeration: perform depth-first search
of distinct-label path prefixes; append each possible unused label
only if the new segment has no proper crossing with any existing
prefix segment. General position excludes partial collinear
overlap and nonincident site-on-edge contacts. Every visited
prefix is a plane graph on the same fixed ground set; by the
injectivity above there are at most \(240^{k+2}\) calls for a fixed
start, even across all lengths. Test each permitted terminal
closure separately without pruning a noncrossing prefix merely
because its current closing edge crosses. Testing all one-edge
extensions and all terminal closures costs only a polynomial in
\(k+1\) per visited prefix. This enumerates every simple connector
path and every simple cycle (for cycles test the final edge to
the chosen start) that could occur in the paid-cap theorem.

For the region state family, there are \(O(n^2)\) choices of
original hull arc or optional single hull vertex, and at most
\(2^{O(k)}\) noncrossing chains/cycles per choice. Hence state count
is \(2^{O(k)}n^2\). For a fixed region, the same argument applies to
a block for any of its \(O(n^2)\) boundary-contact pairs: all
possible intermediate labels are from the strict interior of the
region, a subset of the original \(k\). Individual containment,
simplicity, area, and child validity tests are unchanged. Therefore
one state's block precomputation takes \(2^{O(k)}n^{O(1)}\) time
and has \(2^{O(k)}n^2\) valid blocks.

The used-label mask contributes only \(2^k\), and the path expansion
only \(k+1\) per block transition. The line-state DAG hence has
\(2^{O(k)}n^2\) vertices, and the cubic empty-positive-triangle
parser preserves \(2^{O(k)}n^{O(1)}\) total time and space after
multiplying by the region count (the parsing-only bound can be
written \(2^{O(k)}n^8\)). No new geometric or pricing assumption
is imposed. The bit-complexity argument from the original theorem
is also unchanged.

## Independent replay of the enumerator inside the full parser

The accompanying `-replay.js` runs the complete signed-price
navigation grammar and literal exhaustive plane-graph baseline
from the original proof, but replaces factorial permutations by
the plane-prefix recursion just proved. It explicitly tests a
candidate closing segment on every noncrossing prefix and continues
extensions when the current closure fails. All geometric tests use
BigInt.

All 80 original banks reproduce exactly the same per-bank
coordinates, optimum, recovered graph, brute counts, state counts,
and grammar split counts as the factorial reference, including 66
feasible and 14 infeasible banks. The new enumerator visits 73,036
plane prefixes; 1,929 crossing prefix extensions are pruned and
3,489 crossing closing segments rejected. It emits 69,547 valid
complete plane paths across the repeated region/contact enumerations.
The downstream full exact parser retains all original controls:
19,223,084 brute plane subsets, 42,833 navigable graphs, 4,260 region
states, 45,733 valid blocks, 261,123 grammar splits and 17,947 finite
positive-empty splits; 3,547 independent recovered-face checks,
1,908 direct strict ordered demands, and 509 recovered edges.
Finite checks are not used as evidence for the asymptotic graph
counting theorem, but independently ensure the prefix pruning
preserves all actual parser optima and certificates.
