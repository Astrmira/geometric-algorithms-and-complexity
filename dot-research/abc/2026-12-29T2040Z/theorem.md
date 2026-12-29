# Absolute nine-site exclusion, sharp maximum two-metric clique, and finite threshold-two profile

**Scope.** C4 original exact-pair graphs of two prescribed freely scaled axis-parallel ellipse ratios. This theorem is independent of how large the quotient is. It completes the maximal complete exact-pair union size and considerably extends the exact finite threshold-two profile; the eight-point critical value itself remains bounded but not determined.

**Theorem.** No nine distinct sites can have complete K9 union of two exact-pair graphs, at any positive ratio quotient, even allowing the two arbitrary SPD metrics and a common affine coordinate transformation. A strict K8 union exists, as witnessed by the previously independently verified integer stock at g=40. Therefore eight is the sharp global maximum complete union clique size for two metrics.

For g>1 let g° be the exact verified seven-point threshold, and g*_8 the eight-point threshold (current exact interval 13/2≤g*_8<40). Define m(g) to be the largest size of a complete exact-pair union achievable in the two prescribed ratios. Then
```
m(g)=6,  1<g≤g°;
m(g)=7,  g°<g≤g*_8;
m(g)=8,  g>g*_8.
```
For all these ranges the exact worst strong-net threshold-two cost has the unified finite profile
```
H_g(N,2)=N−1,       2≤N≤m(g);
H_g(N,2)=N−2,       m(g)<N≤2m(g).
```
In particular for sufficiently large ratio this settles all N through 16 (N=9,...,16 have cost N−2). For a single ratio g=1 the maximum clique is four by planarity; two far-separated K4 Delaunay configurations give H_1(N,2)=N−2 for 5≤N≤8, consistent with the same construction.

## 1. Necessary eight-point atlas

The previously validated exact eight-combinatorial-atlas theorem and replay established seven necessary orientation representatives for any full K8 union, from:
- the pinned source seven-site 31-class complete necessary crossing-order atlas;
- all possible extensions of one seven-site representative constrained by every seven-deletion type (140 ordered candidates);
- the full eight-site crossing graph bipartiteness (124 ordered candidates);
- exhaustive relabelings and reflection (seven classes).
Their 56-bitcodes are
```
215983604105390, 247415886053887, 247965641867775, 1653244581380607,
9081999628173343, 9081999632367647, 9082137067126815.
```
This is a necessary atlas independent of any metric quotient. The 56 triangle signs are ordered by last vertex, then first vertex. A full complete exact-pair union cannot have any collinear triple since the outer segment of that triple has an intervening site. Thus every sign is strict. The source crossing graph necessary bipartiteness applies to arbitrary SPD forms as well, since each is a strictly convex quadratic lift with planar exact-pair edges.

## 2. Complete nine-point extension exclusion

Suppose full K9 occurred. Removing any site preserves every strict exact-pair witness among the remaining sites, hence every eight-subset has full K8 exact-pair union and its strict oriented signs must belong to the necessary seven-class atlas. Fix eight old vertices labeled 0,...,7, relabel to one of the seven representative codes and reflect orientation if necessary. Label the ninth point 8. There are 28 unknown orientation bits, one for each unordered old pair with the new point.

Generate the full signed labeled orbit of each eight-site representative by all 8! permutations and both orientation signs. Each orbit has exactly 80,640 signed codes and their union has 564,480 codes. For an eight-subset consisting of seven old vertices and the new point, its 35 signs on old triangles are fixed; its 21 new signs are a subset of the 28 unknown bits. Index the full eight-code union by its low 35 bits (fixed seven-old prefix). There are exactly 149,520 distinct prefixes. For each base eight representative and each possible deletion of one old vertex, recover all allowed 21-bit completion patterns compatible with the given old signs, then map their bits to the global 28-bit unknown order. These are exhaustive necessary local constraints.

Choose the deletion with the fewest allowed patterns. Each such pattern fixes 21 unknown bits, leaving seven binary digits to enumerate (128 completions per pattern). Check every full 28-bit completion against all eight deletion constraints. The exact output by class is:
```
class 0 allowed counts [4,2,5,4,4,5,2,4], 256 test extensions, 0 surviving
class 1 [3,3,2,10,10,5,2,9],             256, 0
class 2 [3,2,4,4,4,5,10,9],              256, 0
class 3 [4,4,4,4,4,5,10,9],              512, 0
class 4 [10,2,2,10,2,2,4,4],             256, 0
class 5 [10,2,4,10,4,4,4,4],             256, 0
class 6 [10,2,4,10,4,4,4,4],             256, 0
Total 2,048 extension candidates checked, no full locally consistent extension.
```
The contradiction is at the necessary eight-deletion sign level. No metric parameter, numerical orientation test or actual ninth-point coordinate embedding is assumed. Even the final nine-point crossing graph bipartite test is redundant (zero local survivors). This proves K9 impossible at all ratios, and any larger complete union would contain K9 by deletion.

The maximum possible K8 is attained at g=40 by the earlier strict integer witness and direct independent circle-center replay; larger ratio separations remain feasible under the source affine crossing-comparison monotonicity. This provides the sharp universal clique maximum eight without appealing to external graph thickness results.

## 3. Finite cost profile

The source pair theorem reduces the threshold-two cost to a vertex-cover number in the union of exact-pair graphs. A graph on N sites has cover number N−1 precisely if complete; otherwise it is at most N−2. The source supplies full K6 for every g>1. The exact completed seven-site result gives K7 if and only if g>g°. The eight-site existence ratio set is likewise an open upward ray (strict finite semialgebraic feasibility and monotone separation of crossing comparisons), with finite algebraic endpoint g*_8; the current checked interval is [13/2,40). The present theorem eliminates K9 and larger unconditionally. These facts give the three exact clique-size ranges above, including the endpoints of each open ray.

For N≤m(g) take a subset of a complete m(g)-site strict witness, giving a complete graph and cost N−1. For m(g)<N≤2m(g), use two sufficiently far-separated copies of strict witnesses of sizes m(g) and N−m(g), obtained if necessary by deleting sites of a full clique. A singleton requires zero selections on its own. The exact witness ellipses in each cluster remain strict and avoid the distant cluster, yielding disjoint clique constraints and total cover lower bound N−2. No larger clique exists, hence the entire graph is noncomplete and cover at most N−2. This proves the exact profile.

At g=1 the graph is planar and cannot contain K5; full K4 is realized by a triangle with one generic interior vertex, whose Delaunay triangulation contains all six pair edges. The same disjoint-clique argument gives the stated profile for that case.

## 4. Reproducible exact check

Run `python3 c4-nine-deletion-replay.py`, given the previously verified `c4-eight-combinatorial-atlas-replay.py` premise. The standalone script uses Python integer permutations and sign bits only, checks all eight-code orbit/prefix counts and all 2,048 extension cases, asserts zero local survivors, and prints the exact counts stored in `c4-nine-deletion-replay.txt`. No external graph-thickness database or coordinate solver is used.
