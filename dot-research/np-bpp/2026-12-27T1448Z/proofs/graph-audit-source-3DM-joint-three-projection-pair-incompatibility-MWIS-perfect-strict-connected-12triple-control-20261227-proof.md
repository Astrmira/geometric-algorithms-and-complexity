# Nonlinear joint projection pair incompatibility: strict perfect-graph source control

Scope: actual proper source 3DM with equal parts of size m. This is a target-safe nonlinear strengthening of the actual triple conflict graph, using classical perfect matching and MWIS backends. It does not assert universal perfectness, a source high-girth result, or a general polynomial solver. Existing affine hull and projection pruning results are separately frozen.

1. Start with a graph whose vertices are actual triples; connect two distinct triples when they share any actual source element. Thus a stable set of size m iff a genuine exact 3DM. For each of the three bipartite pair projections, test every pair of actual triples for simultaneous presence in some perfect matching. If endpoints conflict, they already have a raw edge; otherwise fix both projected edges and test a PM on remaining endpoints, retaining parallel triples as distinct actual edges. Add an incompatibility edge if ANY projection fails. Every exact 3DM target is a PM in each projection, hence remains stable. Conversely any stable set size m remains raw-conflict-free and covers all three equally-sized parts. These equivalences are mechanical and polynomial per pair test, and after graph construction one may use a verified perfect-graph recognition+MWIS algorithm (classical results) if applicable, with actual triple witness backfill. If not perfect, this backend may be UNKNOWN; the graph identity still holds. Absence of a stable set size m proved by an exact MWIS backend gives exact ordinary NO, not fixed-gap NO.

2. Strict actual finite fixture. A predetermined synthetic existence search used seed 20261227, m=4, random three exact phase permutation triples; fixed trial 2 produced the following actual triples indexed 0–11:
0:(0,3,1), 1:(1,1,0), 2:(2,0,3), 3:(3,2,2),
4:(0,2,2), 5:(1,3,3), 6:(2,0,0), 7:(3,1,1),
8:(0,0,0), 9:(1,3,2), 10:(2,1,3), 11:(3,2,1).
Each of three parts has IDs 0..3. Every element degree3, all triples distinct and proper, source incidence connected (raw triple conflict graph connected). The contiguous sets 0..3,4..7,8..11 are three disjoint exact covers, so every edge is allowed in EVERY projection, and linear forbidden-edge pruning and projection affine hull acquisition yield no extra pins/rank. The fixture has repeated pairs and low girth, not a linear or logarithmic-girth source control. It is easy YES, not a solver lower bound.

Projection PM counts by exhaustive combinations of four triples are AB 12, AC 13, BC 13. Additional pair edges versus raw:
AB: (0,10),(1,4),(4,10),(7,8).
AC: (3,8),(5,8),(6,9).
BC: (2,7),(5,11),(7,9).
The union adds exactly 10 distinct edges.

Raw graph has induced C5 on indices {0,2,7,8,10}. Each SINGLE projection's augmented graph still has an induced C5:
AB {2,4,5,8,9}; AC {0,2,7,8,10}; BC {0,5,6,8,10}.
In each listed five-vertex induced graph every degree is exactly2, hence it is a 5-cycle. In particular none of these four graphs perfect.

All-three joint augmented graph is perfect: verified directly by chromatic number equaling clique number for every one of its 2^12=4096 induced subgraphs, avoiding dependence on any imperfect-graph test in the finite proof. Explicit raw adjacency bitmasks (index-order bit j denotes neighbor j):
[2992,2016,1376,2704,2825,1543,1286,3083,87,59,230,153].
Joint augmented masks:
[4016,2032,1504,2960,3851,3847,1798,3855,255,251,247,185].
For every induced mask S, choose its least vertex v, T=S−{v}; compute recursively
omega(S)=max(omega(T),1+omega(T intersect N(v))),
chi(S)=1+min chi(T minus I) over all independent subsets I of T minus N(v).
Both base empty0. The second identity chooses the entire color class containing v; all such classes correspond to I, no heuristic. The verifier computes independent subsets by bitmask recursion and all values in increasing mask order. Number of masks with chi != omega for raw/AB/AC/BC/joint respectively 36/8/27/27/0; full graph each has chi=omega=3, so induced verification matters. The only true exact covers are exactly the three listed phases, independently enumerated among all C(12,4) subsets, also exactly the size-four stable sets of joint graph. This is a strict example where the nonlinear combination of all three projection pair conflicts enables a standard perfect graph backend but no individual projection suffices.

3. Reproducibility. Fixed instance and all analytical recurrences above suffice to reproduce without a seed. Separate finite verifier artifacts are available to root:
graph_3dm_projection_pair_strict_verify.py, SHA256 602a3e904a74790c17e716bc21b489a5775e1a177ae38d615c3af2da481866b8;
graph_3dm_projection_pair_strict_result.json, SHA256 90305cc2941f5cff56d053dd782990e24d5625e9bdc1d7e7ea62dfc30cef70fb.
Verifier reconstructs every pair projection from true triple tuples, not a supplied graph; checks all edge allowance, connectedness, degree, phases, induced masks, and exact witness equality. The initial synthetic search was only to find a strict finite existence example, not a performance benchmark or random distribution claim. An additional predetermined attempt to find a stronger linear m=5,6 fixture found none; no claim that a linear counterexample cannot exist.
