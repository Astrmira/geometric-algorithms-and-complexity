# Eight-site unicyclic length-optimal counterexample to the MST-residual factor-two conjecture

This is a genuine exact counterexample to both the strong and weak versions of the conjecture in the earlier T15890 conjecture packet. It does not negate the previously proved factor two under the older nearest-neighbor baseline W0, nor the sharp factor two for an unrestricted optimum containing a complete MST. The new instance has a unique-nearest, all-distance-distinct planar stock and a unique unconstrained length optimum with cycle rank one, but its unconstrained optimum misses one complete minimum spanning tree edge.

## Stock and actual optimal graphs
In label order 0 through 7, take integer coordinates

    (15387,14617), (14742,14771), (16343,22507),
    (9726,31452), (9623,31502), (7412,23833),
    (10515125,9722324), (-11197133,-9712074).

All distances are distinct and all triples noncollinear by the exact determinant and squared-distance controls in verify.py. Use strict site-to-site Euclidean navigation: for every ordered pair s!=t there is a neighbor v of s with |v−t|<|s−t|. A plane graph has no crossing straight edges; no collinear triples means that all non-shared intersections are proper crossings.

Write edges as pairs of labels. The forced nearest-neighbor set, of weight W0, is

    M = {01,12,17,34,35,36}.

Every navigating graph contains M. Use row (nearest(t), t) for each t: since nearest(t) is the closest distinct vertex to t, the only improving neighbor is t. This forces the undirected pair. These six are all such pairs here.

The unique complete Euclidean MST is T=M+25. Write WT=w(T).
The unique minimum-length navigating graph is GU=M+05+24.
The unique minimum-length plane navigating graph is GC=M+02+15+23+45.

Hence U=w(GU), C=w(GC), |GU|=8 on 8 sites, its cycle rank is β=1, and it is connected (indeed its cycle is 0–1–2–4–3–5–0, with bridges 17 and 36). T\GU={25}. GU crosses each of 05 with 12 and 24 with 35; GC is plane and also keeps both bridges of GU.

## Exact optimality certificate
The native verifier checks all actual rows and the planes of both graphs. Let S=10^8 and for integer squared length D_e let l_e=floor(S√D_e), via integer square root, and h_e=ceil(S√D_e). All stated intervals are in these scaled units.

The proposed plane residual over M has upper endpoint 3,871,092,378,833. Since all costs are positive and M mandatory, no competitor of cost ≤w(GC) includes any other edge with l_e above this endpoint. The remaining unforced edges are

    A={02,03,04,05,13,14,15,23,24,25,45}.

For sites 0..7 the original 56 distinct ordered rows reduce, after removing rows already paid by M and restricting to A, to the following inclusion-minimal four row alternatives. They are directly calculated from true squared distances:

    (0,6): {02,03,04,05}
    (2,6): {23,24}
    (4,7): {04,14,24,45}
    (5,7): {05,15}

Every remaining row contains one of these four alternatives. Thus these four rows suffice, as well as being necessary. The row table in replay.json gives all remaining rows before and after restrictions, not invented set-cover supports.

In the unrestricted problem the disjoint second and fourth rows force at least two added edges. Among two-edge candidates, satisfying all four rows forces exactly 05,24: 05 is needed to cover the first, and 24 is needed to cover the third. Every three-edge candidate costs more than this pair: the three shortest A edges are 02,45,25, and their sum has lower endpoint > the upper endpoint of 05+24. The verifier also provides an independent exhaustive audit of all 2^11 subsets: among 1,060 navigating candidates, the unique selected optimum costs [2,341,552,475,632, 2,341,552,475,634] over M; the minimum lower endpoint of every other navigating candidate is 3,083,114,291,222. For plane feasibility, five A edges cross at least one already forced M edge: 03,04,05,14,24. Removing them makes the four minimal rows singleton sets {02},{23},{45},{15}. These four are mutually compatible and navigate every original row. All positive costs imply unique optimum GC. Independent enumeration finds only three plane navigating candidates; the optimum cost interval is [3,871,092,378,829,3,871,092,378,833], next competitor lower endpoint 4,773,982,388,741.

The complete MST is independently obtained by sorting all 28 exact squared lengths and applying Kruskal; all weights distinct imply unique T. The graph GU is indeed connected, so β=|GU|−8+1=1.

## Strict conjecture failure
Cancel common forced edges; the two actual MST-subtracted costs are

    U−WT = |05|+|24|−|25|
    C−WT = |02|+|15|+|23|+|45|−|25|.

The signed integer arithmetic yields

    S(U−WT) ∈ [1,438,662,465,719,1,438,662,465,722],
    S(C−WT) ∈ [2,968,202,368,916,2,968,202,368,921],
    S(C+WT−2U) ∈ [90,877,437,473,90,877,437,482].

In particular C−WT > 2(U−WT) > 0, with ratio in

    [87300069674/42313601933, 2968202368921/1438662465719]
       ⊂ (2.06316800475, 2.06316800477).

Since GU is the unique unrestricted length optimum, the weak envelope conjecture for β=1 is false, not merely its arbitrary-G strengthening. Because GC preserves both GU bridges and is still globally optimal, the stronger bridge-preserving block factor-two claim is false on the same geometry. The single nontrivial bridge block has six vertices, cycle rank one, and the entire residual is in that block.

Both optima and T are unique, every distance ordering and triple orientation is strict, and the lower gap is strictly positive. By finite stability, an open neighborhood of small coordinate perturbations has the same mandatory pairs, graph minimizers, and strict failure. This is a robust physical obstruction rather than a tie or a floating-point artifact.

The older valid upper κ=(10+2√19)/3 for general unicyclic graphs after WT subtraction remains intact. The earlier missing-MST lower family tending to 2 remains an independent valid lower bound but is no longer the highest known value. The new example does not prove the true sharp unicyclic constant.

## Controls
Run python3 verify.py. It uses only standard-library exact integers and rationals, audits every one of 2,048 subsets of eligible optional edges after a justified cost pruning, all original ordered rows, all crossing signs, and strict interval separation of all competing costs. Its output equals replay.json under parsed JSON comparison.
