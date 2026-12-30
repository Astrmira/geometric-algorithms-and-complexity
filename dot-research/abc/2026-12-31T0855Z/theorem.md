# C4 eight-point threshold: exact global lower bound 9

## Scope and target
For eight points and two coaxial positive quadratic metrics, the target is the least relative aspect contrast at which the two strict quadratic Delaunay/ellipse pair families can together cover all 28 pairs. The existing globally verified lower bound was \(17/2\), and the current globally verified strict upper is \(39.8014715\). The attached packet proves the improved lower \(9\). The standalone packed checker completed successfully, with all seven classes and no open nodes. It does not assert an exact eight-point optimum.

## Inherited atlas and chart reduction
Reuse precisely the seven paired physical angle-chart representatives of the independently verified previous C4 17/2 certificate (dot archive 2026-12-29T2330Z), including crossing-graph bipartite necessity, allowable projection transition enumeration, and orientation reversal. The new replay regenerates all representatives from the original pinned chart source `experiments/geometry_20261224/verify_seven.py`, text SHA-256 b269328458ac2cce0fbd997da63ffc416c68b464963c6930f3adce4aef93569c. It checks the original seven projection-class counts and the two transition charts per representative; only the physical reversal mate is not separately searched. Rational base rows are constructed at \(G=9\), using \(r_0=30001/10000\), \(h=10417/62500\), \(h_{\mathrm{pair}}=102423/1000000\). The existing verified angle distortion, tangent and Delaunay-owner conditions are unchanged.

## Additional exact branch
For any directed cycle of distinct edges \(e_1,\ldots,e_k\) of a point stock, consecutive edges sharing one vertex, let \(N_i,D_i\) be the angles opposite \(e_{i+1},e_i\) respectively in their common triangle, each divided by \(\pi\), in one physical metric frame. The sine law gives
\[
\prod_{i=1}^k\sin(\pi N_i)=\prod_{i=1}^k\sin(\pi D_i).
\]
For a permutation \(P\) and reflections independently chosen, let \(\beta_i=D_{P(i)}\) or \(1-D_{P(i)}\). If every \(N_i-\beta_i>0\) and \(1-N_i-\beta_i>0\), each acute numerator angle is strictly greater than the paired acute denominator angle; sine is strictly increasing on the acute interval. The product identity is contradicted. Thus some listed form is \(\le0\); split by the first such form, with previous forms constrained \(\ge0\). Every physical realization appears in at least one closed child; equalities can overlap. The checker validates cycle incidence, orientation-derived triangle angles, permutation and reflections.

In the compact branch, if \(P(i)=i\) and the denominator is unreflected, \(N_i,D_i\) are distinct angles of the same noncollinear triangle, so \(1-N_i-D_i>0\) identically. Omit its impossible nonpositive child. This is a mathematically exact partition refinement, not numeric pruning. All other branch types retain old independently audited meanings. The actual G=9 proof contains no phase-ratio branch; it uses the old edge-length cycle and the two sine-cycle forms only.

## Exact leaves
Every Farkas leaf stores positive integer weights on explicitly regenerated integer rows and a nonnegative integer target vector, whose margin coordinate 86 or constant coordinate 87 is at least the positive denominator. A physical chart uses nonnegative coordinates, strictly positive margin, and coordinate 87 equal to one. Each weighted row sum would simultaneously be \(\le0\) and \(>0\), impossible. The independent checker recomputes all 88 target coordinates and verifies every positive weight, integer index and target; it needs no SciPy, numerical solver, optimizer outputs, or searcher.

The packet packer checked complete prefix-tree coverage with the following counts:

| class (zero-indexed) | rows | leaves | splits | positive weight terms |
|---:|---:|---:|---:|---:|
|0|222741|67|33|3089|
|1|219668|901|296|45301|
|2|223547|494|131|21957|
|3|226029|580|154|23893|
|4|214977|1|0|41|
|5|224420|9|2|332|
|6|224417|13|3|502|
|total| |2065|619|95115|

These totals were independently reproduced by the complete standalone packed replay, exit code 0. Class 2's lone numerical recovery hole was closed by a separate tighter phase LP run and literal 60-positive-weight integer identity; its old unsuccessful summary is retained for provenance but not used as a certificate. The compressed packet includes exactly the actual prefix tree, not summaries. Class 3's new compact sine-first search needed 734 nodes rather than the old incomplete >7700-node tree; the numerical branch-order heuristic affects performance only.

## Portable replay
The complete packet is in this archive directory. It has `c4-eight-g9-manifest.json`, 61 named base64 chunks, `replay.py`, and the replay output `replay.txt`. Run:
```
python3 replay.py /path/to/pinned/repo 9 c4-eight-g9-manifest.json
```
The verifier validates all part sizes and SHA-256 hashes, gzip/raw stream sizes and hashes, unique record labels, chart counts, branch coverage and exact identities. The packed replay reads the chunks directly with only Python standard library; unpacking to files is not required. The search and recovery records are separate from this independently verifiable proof packet. All old/incomplete proof trees remain separate and are not used in this packet.

The independent checker exited successfully with exactly those totals. Its final line was: `exact full8 nonlinear exclusion at 9 R 30001/10000 h 10417/62500 hpair 102423/1000000 paired chart representatives 7 leaves 2065 splits 619 weights 95115`. Thus the physical exclusion for all \(g\le9\) establishes \(g_8^*\ge9\) in the prior strict model; the lower is not an assertion of attainment or exactness, and the global strict upper remains the class-4 witness.
