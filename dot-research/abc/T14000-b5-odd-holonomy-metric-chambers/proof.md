# Boundaries of the triangle-free exact straight-switch theorem

This note separates three different mechanisms in ordinary fixed-circle B5. Statements A and B below are exact structural controls; C is an explicit instance of the **already proved** universal forced fan-order obstruction T10585 §1, not a new theorem. We do not claim a general K4-free feasibility criterion or any impossible all-straight assertion from a single metric realization.

## A. Odd crossing-holonomy is genuinely present in feasible triangle-free H

For any odd k≥5 let old roots occur in k consecutive two-point groups G_i=(a_i,b_i), read cyclically modulo k. H contains all four cross edges between G_i and G_(i+1) and no others (the contiguous complete independent two-vertex blowup of C_k). It is triangle-free because the quotient has no triangle and each group is independent. It satisfies local J: a proper crossing of original demands within the same quotient edge has endpoints in two adjacent groups and both local switched cross-side edges; a proper crossing of chords on adjacent quotient edges has their two roots in the common group interleaved and the valid exchange keeps each arm adjacent to that group. Chords on quotient edges sharing no group lie in disjoint local circular caps and cannot properly cross. This case distinction includes the cyclic wraparound. Therefore the general triangle-free local crossing iff theorem supplies an actual exact signed straight-switch witness.

Nevertheless the crossing sign graph may contain a negative cycle. Select the k demand chords e_i=a_i--b_(i+1), each oriented naturally toward its following group. Chords e_i and e_(i+1) properly cross: the shared-group first and last labels interleave their endpoints. More explicitly their endpoint order along the three successive groups is a_i,a_(i+1),b_(i+1),b_(i+2). The unique permitted swapped demands are a_i--a_(i+1) and b_(i+1)--b_(i+2), since the other exchange would require the prohibited within-group pair a_(i+1)--b_(i+1) (and a non-neighbor group pair). In the natural orientations these are tail-tail and head-head exchanges, so at the crossing the local progress orientations must be opposite relative to the two natural arrows. Chords e_i and e_j with nonneighbor quotient-edge indices are disjoint in their boundary arcs and cannot cross. Thus the selected crossing graph is exactly an odd k-cycle with a flip on each of its edges. Assigning a single progress direction to each selected chord so that every crossed pair shares the same progress state would require an impossible odd sign alternation.

This is a true negative holonomy in the **crossing component itself**, not merely an odd old demand cycle outside it. Yet the exact feasible actual witness exists, and no self/false old reach occurs by the previously proved first-bad cap theorem. Thus that theorem cannot be replaced by assuming each crossing component has an underlying compatible orientation, even in the triangle-free case. The standard prior contiguous no-C4-quotient blowup exact price covers this family; here we do not claim that old pricing result as novel. The role of this family is to distinguish actual signed directed reach from undirected orientation propagation over all chord crossings.

## B. In K4-free triangle-bearing H, crossing signs alone and circle order no longer determine straight literal reach

Take six old points ordered 0,1,2,3,4,5 with independent color blocks A={0,1}, B={2,3}, C={4,5}. Demand all cross-side pairs, H=K_(2,2,2). This is K4-free, and every proper crossing has precisely one permitted exchange: at least one follows complete multipartite adjacency, and having both would give K4. The old circular order and all crossing signs are therefore fixed without selecting metric coordinates. The ordinary B5 problem itself is feasible by the previous complete multipartite consecutive-block/capacity theorem (indeed exact optimum 3 for this stock). However the generic straight signed chord arrangement using those same local switches has **different exact old reach in two distinct metric chambers**. In one chamber it is a valid though nonminimum witness; in the other it learns all K6 and every old self.

Here is an exact rational coordinate certificate for both chambers. Use points p_i=(t_i,t_i²) on the strictly convex parabola in the given increasing order, as vertices of their convex hull with its closing boundary side. A homeomorphism to the prescribed disk boundary preserves the resulting actual comparison rotation. The two parameter stocks are:

Good: (18, 27379, 46643, 46918, 125744, 171877).
Bad: (80, 53239, 151909, 230798, 231094, 281361).

No relevant triple interior concurrence occurs in either. Number the twelve demand chords lexicographically
`(02,03,04,05,12,13,14,15,24,25,34,35)`, indices 0,…,11. Their 15 proper crossings numbered 0,…,14 correspond to pairs of chord indices
`(0,5),(0,6),(0,7),(1,6),(1,7),(1,8),(1,9),(2,7),(2,9),(2,11),(5,8),(5,9),(6,9),(6,11),(8,11)`.
Unique relative orientation flip bits (each chord oriented from lesser old index to greater) are
`0,0,0,0,0,1,1,0,0,0,1,1,0,0,0`.
These lists are identical in both stocks.

The ordered lists of crossing indices along the twelve chords in their increasing direction are in the good chamber:
```
02: 2 1 0
03: 4 3 6 5
04: 7 8 9
05: -
12: -
13: 0 11 10
14: 1 3 12 13
15: 2 4 7
24: 10 5 14
25: 11 6 12 8
34: -
35: 14 13 9
```
In the bad chamber only these lists change:
```
03: 4 6 3 5
14: 1 12 3 13
25: 11 12 6 8
```
All these data follow by intersecting the two lines i,j and p,q (equations y=(t_i+t_j)x−t_i t_j) at the exact rational abscissa
`x=(t_i t_j−t_p t_q)/(t_i+t_j−t_p−t_q)`, then sorting. The standalone replay computes every rational crossing coordinate, verifies distinct sites, constructs the real split-pole planar matching/comparison graph, and checks the resulting BFS terminal supports twice (raw literal transitions and the independently rebuilt actual graph). Both stocks have 18 paid pairs (15 crossing pairs plus 3 thin subdivisions), 150 physical darts including the rim, 48 vertices, 29 faces, valid twin rotations and fixed rim. In the good chamber all old terminal reach sets are exactly the original neighbor sets, self empty. In the bad chamber every one of the six roots reaches every other root's terminal and its own terminal.

An explicit self route in the bad chamber makes the obstruction transparent. Start old 0 on oriented chord 0→2. At crossing index 1 switch to 1→4; its unique compatible swap uses demands 0--4 and 1--2. At crossing index 12 continue onto 2→5, allowed by 1--5 and 2--4. At crossing index 6 continue onto 3→0, allowed by 2--0 and 3--5. Follow it in decreasing direction to old 0 terminal. Along 14 the chosen crossing 1 precedes 12; along 25 its chosen crossing 12 precedes 6 in the bad list. Thus this is a true directed self walk, with each change justified by the actual matched-pole split, and no intermediate old root. In the good ordering, 6 precedes 12 along 25, disrupting precisely this switch sequence.

In fact there is at most one triple-concurrence crossing-order choice for six strictly convex old roots: if two chords f,g each cross e but not each other, their order along e follows from the inherited endpoints in the two caps cut by e (including shared endpoints, where the local fan gives the same order). If all three cross pairwise, their six endpoints are distinct and the unique matching on six circular points with all pairs crossing is the three cyclic opposite pairs 03,14,25. In this triple's order, specifying which of the two other crossing points appears first along 03 determines which side of 03 their mutual crossing lies on (Jordan order of their two pieces in the caps). This fixes both other crossing orders. So the two exact lists above exhaust the generic straight signed combinatorial types for this order; both occur, and their literal outcomes differ. The bad type is **not** an obstruction to actual B5 feasibility or to all straight metric realizations, as the good type and earlier 3-pair physical construction demonstrate. It is precisely a failure of making straight-switch reach a function of circular order and pairwise signs alone once triangles are allowed. Degenerate simultaneous multi-chord gadgets are outside this claimed two generic type comparison.

## C. A previously known fan obstruction is not captured by crossing J plus excluding alternating K2,2,1

On old circle 0,1,2,3,4 set H={01,02,04,12,13,14,23}. This is K4-free, passes J, and contains no alternating induced K2,2,1 (one may check only five roots). Nevertheless impossible by the general physical forced fan-order law of T10585 §1, already published. It is also a negative instance of the universal-center adjacent-run theorem T10615: root 1 has its four ground labels in order 2,3,4,0, ground path 3--2--0--4, and edge 2--0 with intervening roots 3 then 4 adjacent respectively to its start then end. That is the prohibited F inversion.

For clarity the old actual fan proof applies directly: take P=0→2 and an actual root-1 reachable arborescence's routes Q=1→3 and R=1→4. Jordan requires P meet both. At every Q meeting the P forward state is opposite to Q (same would force 03); at every R meeting it is the same as R (opposite would force 24). Hence their common arborescence prefix never meets P. Along their disjoint branch suffixes after last physical meeting with P, the two routes end in the far-side cap containing 3 and 4. Its boundary order (along the old cap arc from 0 to 2: 4,3) forces R's last contact to precede Q's along P from 0 to 2, because otherwise these two suffixes would cross. Actual root 1 can follow R to that same-state contact, P forward to Q's opposite-state contact and reverse Q's prefix with mates to old 1 terminal, forbidden self. This uses T10585's genuine rooted arborescence and last-meeting order, not a fixed straight route. It explains why merely forbidding the simplest complete multipartite K221 interlacing obstruction is inadequate.

## Scope

The main new triangle-free theorem and minimum-price algorithm do not depend on any globally coherent orientation; A explicitly refutes needing one. B preserves a sharp geometric distinction after triangles appear: even unique local switches and fixed convex order do not fix directed old reach without the triple crossing order. C recalls an existing general rooted obstruction. It is not a priority claim, nor a claim about all K4-free graphs; any new general sufficient condition needs a separate proof.
