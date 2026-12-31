# B5 real universal-center neighborhood that is not a permutation graph

**Status: exact counterexample.** The conjectural strengthening that every actual B5 old-vertex neighborhood should be a permutation graph is false, although its cocomparability/poset property remains true. This is a real no-self comparison network with actual paid matched pairs, not a support or local-sign relaxation.

## 1. Stock

Fix old circular order 0,1,2,3,4,5,6,7, with center x=7 universal to 0,...,6. Its ground graph G consists exactly of the ten undirected edges

01, 02, 03, 12, 23, 25, 34, 35, 45, 56.

All other pairs of ground old labels are forbidden. All seven center-spokes are demanded and no self is allowed.

## 2. Exact noncomparability certificate

In a transitive orientation of any graph, an induced length-two path u-v-w (u,w nonadjacent) must have its two edges both oriented into v or both oriented out of v. Otherwise a directed path of two edges would have a missing transitive shortcut. Consequently the truth values of the two arrows with common source v, or common target v, must be equal.

Apply this to the following chain of ordered edges of G:

(0→3) ≡ (4→3) ≡ (2→3) ≡ (2→1) ≡ (2→5) ≡ (6→5) ≡ (3→5) ≡ (3→0).

Every consecutive arrow pair shares exactly the indicated source or target, and its two other endpoints are nonadjacent in the exact listed G:
- common target 3, nonedge 0-4;
- common target 3, nonedge 4-2;
- common source 2, nonedge 3-1;
- common source 2, nonedge 1-5;
- common target 5, nonedge 2-6;
- common target 5, nonedge 6-3;
- common source 3, nonedge 5-0.

Thus the truth value of 0→3 must equal its reversal 3→0, which is impossible for an orientation. G has no transitive orientation; i.e. it is not a comparability graph. Every permutation graph is a comparability graph: in a segment representation between two parallel lines, orient each crossing pair by the endpoint order on the first line; if i→j→k, the order on the other line is reversed for those pairs, so i→k is also a crossing directed the same way. Hence G is not a permutation graph.

The old center x remains universal, so this gives a genuine actual B5 neighborhood with no permutation representation. It does not contradict cocomparability of actual neighborhoods: the nonedge relation oriented along the inherited circular order is transitive by the earlier J argument. The conjecture's proposed stronger *second* comparability fails.

## 3. Actual physical realization

Place the eight old points on the increasing parabola at (t,t^2), with exact integer parameters

t = (34, 65475, 68835, 77622, 173024, 204949, 205113, 252800).

They are strictly convex and appear in the prescribed circular order. Draw one initial chord for every demanded pair, including the center spokes. In lexicographically sorted ground/center-edge list E, the seven proper crossing index pairs (zero-based E indices) are

(1,5), (2,5), (2,7), (2,8), (7,11), (7,13), (10,13).

These crossings have exact distinct rational coordinates. The sorted proper crossing orders along each chord and the exact rational computation are in the replay.

At each proper crossing use a paid matched pair with consecutive arm blocks, selecting signs (in crossing list order)

(1,1,1,1,0,0,0).

The replay's convention is: each edge starts with state 0 at its sorted lower old endpoint; the crossing has relative state 0 along its first chord, and the specified bit along its second chord. At a crossing, the arm to the lower endpoint of chord i attaches to its incoming physical pole, and the arm to the upper endpoint to its outgoing pole, with the two poles opposite. Thus the two same-kind arm groups are consecutive in the circular crossing rotation, and the local split is planar. Each chord with no proper crossing receives one private paid pair. Consecutive hidden pole states along a chord are joined by the actual physical comparison, with the reversed mate implication supplied by the same wire. No direct old-old comparison is present.

There are exactly 16 paid pairs (seven crossing pairs and nine private pairs). The native summary includes the entire concrete comparison edge list, matching list, and vertex rotations. It independently verifies the exact crossing inventory and strand orders from the integer positions using rational arithmetic; constructs the true physical comparison graph; walks its actual plane rotation faces with the fixed outer boundary cycle; and builds the literal implication graph directly from the comparison endpoints and matching map, not from a claimed old support.

Audit: 48 physical vertices including auxiliary boundary-cycle vertices, 144 physical darts, 26 face walks, connected plane Euler characteristic 2, fixed outer ring. The learned old graph has exactly the 17 listed demands (ten ground edges and seven x-spokes), no additional demand, and zero old self conflicts. Therefore the noncomparability graph of Section 2 is actually feasible.

## 4. Exact finite minimality control

Run `node replay.js` to reproduce the exact native summary and full actual network.

As a separate finite check, for d=0,...,6 the executable enumerates every possible labeled ground demand graph in the increasing circular ground order with universal center last. For arbitrary such ordered ground stock, J implies (i) the oriented nonedge relation is transitive, and (ii) any two proper crossing ground chords have a compatible switched pairing. These are exact necessary conditions for arbitrary actual carriers. The code checks these without constructing chord networks.

For every candidate passing both necessary tests, it computes an explicit transitive orientation of the ground graph (using induced-path implication parity and triangle orientation constraints, and checking every directed path of two edges for its required shortcut). No candidate fails through six ground roots:

| ground d | all masks | nonedge-poset order | full J | noncomparability among J |
|---|---:|---:|---:|---:|
|0|1|1|1|0|
|1|1|1|1|0|
|2|2|2|2|0|
|3|8|7|7|0|
|4|64|40|37|0|
|5|1024|357|258|0|
|6|32768|4824|2146|0|

All circular orders are covered for ground sizes d≤6 because for any given order one may relabel the old roots 0,...,d-1 in that order and choose x last. This is a finite exact minimality control for the grounded claim, not a classification of physical feasibility among the J-passing stocks. The counterexample at d=7 needs eight total old labels including the center, and no smaller actual counterexample to neighborhood comparability is possible within this audited range. Its noncomparability and physical witness are independent of the enumeration.

No priority assertion or broader unrestricted B5 price conclusion is made.
