# A1. Exact path-terminal and step law along a continuous true-query line

## Model and theorem

Let P be n finite distinct Euclidean sites in any dimension, and a fixed directed neighbor graph with m arcs. For each query use the deterministic strict best-neighbor policy: at a site compare its own distance and all outgoing neighbors, move to a strictly closer minimum if there is one, break ties among neighbors by a fixed priority, and stop if none is strictly closer. For the entire query line q(t)=q_0+t v (real t, v possibly zero), with geometry exact, one can compute the terminal label and number of moves from any prescribed start in all query cells using
```
O((n+m) log^2(2+n+m))
```
arithmetic/comparison and integer bookkeeping work; for any batch of Q specified (query cell or parameter, start) queries, the additional work is O(Q log(2+n+m)) (sorting or locating query parameters included). The line has O(n+m) transition cells, including singleton event times. No greedy path needs to be walked for each cell. A fixed comparison transcript at nominal t also admits the complete first-divergence-index law along the line at the same order of work, treating a now-continued nominal terminal as a divergence. This is not a claim to recover every full vertex sequence or all first-reunion events in near-linear output time.

## 1. Inclusive affine lower envelopes

For any site p, its squared distance to q(t) is
```
||p-q_0||^2 - 2t v.(p-q_0) + t^2||v||^2.
```
The last term is common to all sites. Thus at a source s the next transition is the minimum of at most deg(s)+1 affine functions a_i t+b_i (the self function included). Give self first priority in an exact tie, then the fixed neighbor priority. This exactly realizes strict descent and deterministic neighbor ties.

Equal slopes: keep the smaller intercept; if intercepts also agree, keep the better priority. For the remaining line coefficients (a,b), sorted by increasing a, compute their lower convex hull, **retaining collinear boundary points** (pop only strict clockwise turns). Minimizing a_i t+b_i corresponds to support by the direction (t,1). A strictly bent vertex contributes an open parameter interval, and a collinear run of hull edges contributes a single event time t=-(Delta b)/(Delta a) at which all points on the corresponding hull edge are tied. Choose the best priority over the entire run at that exact time. When t increases the active slope decreases; reversing the hull edge order gives the sequence of local events, with winner before, at, and after each event. This is why dropping all collinear intermediate hull points would be wrong (a line may be the unique priority winner only at a singleton parameter). A constant line or one surviving slope gives no events. Each source contributes at most deg(s) distinct events. Total sorting/hull work is O(n+m log(2+n)) arithmetic operations.

Sort the union of all event parameters. These B=O(n+m) values partition the line into K=2B+1 open intervals and singleton event points, in their natural order. The full transition map is constant on each such cell. At each source translate its local event intervals and singleton priorities to maximal contiguous ranges of global cell indices carrying the same next vertex (or self-stop). The total number I of these source-activity ranges is O(n+m), since each local event changes at most twice including its singleton. This requires sorting and locating events, not storing one entire graph per cell. For rational query line and site coordinates, all event parameters are rational.

## 2. Functional forests and offline dynamic potential differences

On each cell every nonself transition s->u strictly decreases the true distance to that query. Hence there are no directed cycles except the ignored self-stops. The underlying undirected transition edges also have no cycle: on any undirected cycle each involved vertex has at most one outgoing edge, so each must have one outgoing cycle edge, forcing a directed cycle. Thus the nonself edges constitute a rooted forest, with precisely one self-stop root per component.

Create an offline segment tree on the K cell indices. Place each source-activity interval in its O(log K) canonical tree nodes. A nonself transition s->u contributes the constraint
```
phi(s)-phi(u)=1.
```
A self-stop contributes a root marker at its vertex. At a full cell leaf, the difference phi(s)-phi(r) is the number of greedy moves from s to its component root r.

Traverse the time segment tree with a rollback union-by-size disjoint-set forest. At vertex x keep its potential difference to the disjoint-set parent; a find accumulates the potential difference p_x=phi(x)-phi(R_x) up to its current disjoint-set root R_x. When adding edge s->u the two components must be distinct: all constraints currently active along any recursion path are a subset of the full transition forest at any descendant leaf. To attach R_s under R_u, assign potential offset 1-p_s+p_u (or negate if attaching reversed). Merge sizes and root-marker counts and root-label sums. A root-marker action is added to its current component; every action logs exactly the fields needed to reverse it. No path compression is used, so union-by-size gives O(log n) finds and updates, and rollback is constant per logged action.

At a leaf every component contains exactly one root marker; the stored count is one and its label sum is precisely the terminal label r. For any requested start s, find its accumulated potential and that of r; their difference is its exact move count. Each such query costs O(log n). Undo the actions on leaving the current segment-tree node. This is valid at singleton ties because every full leaf transition uses the strict-descent policy at that exact query; offline construction never creates an intermediate cycle by applying incompatible source changes across query events.

There are O((n+m) log K) interval placements, giving O((n+m) log K log n) traversal work and O((n+m) log K+n) space. Locating batch parameters and querying their cells costs O(Q log(2+n+m)) additional work. Returning the complete law for a fixed start needs just Q=K one-per-cell queries, still within the bound. The replay stores full small transition maps and walks them for independent checking only; the algorithm does not build the O(nK) table. If an actual distribution of t is specified, the exact terminal/step probabilities or expected length are obtained by assigning its measure to these open intervals and singleton atoms, rather than resampling trajectories.

## 3. First divergence relative to a nominal path

Walk the fixed nominal query's path once, including its final root s_L. For each nominal path source s_i, every activity interval whose transition differs from its nominal transition contributes the integer i to a minimum-key interval stabbing problem on the same global cell indices. Place these interval keys in the time segment tree as additional actions and maintain a current minimum with rollback. The least active key is exactly the first divergence source index: all earlier nominal transitions agree, so the new path follows them until that source. Including the final root handles a longer new trajectory (nominal stop becomes a move); an early stop is also a differing transition. If no key is active, the trajectories coincide. This adds O((n+m) log K) work and does not imply any full-path or reunion output claim.

The number of returned cells is genuinely linear in input size for sparse graphs: a star start with outgoing arcs to n-1 distinct collinear sites and no other arcs changes its nearest chosen label at all n-1 intervening bisectors along that line (include start itself among sorted sites). It already realizes order n terminal/step cells. Dense-graph output-size tightness for fixed start is not asserted.

## 4. Exact independent replay

The replay constructs 59 finite directed graph banks (55 random 2D/3D stocks, plus named singleton tie/self priority, identical affine scores, constant query, and 32-site sparse star). It computes the inclusive affine hull events, then executes the rollback potential and marker algorithm. For independent verification, it forms the complete arrangement of **every pair** of local affine functions, including crossings not on any lower envelope, and directly chooses the exact minimum at every rational interval sample and singleton therein. It compares these transitions to the event-cell representation. It also fully walks every source's true path on each global cell, checking DSU terminal and potential-difference move count, and compares first-divergence output to the walked nominal prefix. Across all banks: 341 distinct envelope events, 741 cells, 1,168 activity intervals, 2,540 segment-tree action placements, 1,613 weighted merges, 557 root markers, 6,415 per-start terminal/step confirmations, 741 first-divergence confirmations, and 15,019 exact affine comparison controls. The named collinear lower-hull tie case has a middle line winning only at the singleton and self stopping there, so the common erroneous omission of collinear hull points would fail the replay. The star supplies 31 event times for 32 sites.

Files: A1-line-query-step-terminal-law-replay.js and `-data-1.json`, `-data-2.json`, `-data-3.json` (consecutive arrays of 33,25,1 banks; concatenate under "banks" to compare parsed Node output).
