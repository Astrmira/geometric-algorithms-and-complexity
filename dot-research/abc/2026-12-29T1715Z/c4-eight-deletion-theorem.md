# Eight-site exact-pair obstruction and finite strong-net profile through ratio 2.37

**Scope.** C4, original two prescribed axis ratios, threshold two. This is a new consequence of the separately exact-completed seven-site direction localization through ratio 237/100, not a new optimization of the already solved seven-site critical value. No claim at ratios above 237/100 is made.

Let H_g(N,2) be the worst (over N distinct planar sites) primal strong-net cost for axis-parallel ellipses of two prescribed axis ratios with quotient g≥1, allowing arbitrary translated centers and common scale per query. Write g° for the exact seven-site critical value from the source upper stationary proof and the independently verified global equality result. The source's exact-pair theorem reduces H_g(N,2) to the maximum vertex-cover number of the union of the two exact-pair Delaunay graphs on the same sites.

**Theorem.** For every 1<g≤237/100, the two exact-pair graphs cannot have full K8 union. Consequently:
```
H_g(N,2)=N−1,              2≤N≤6, 1<g≤g°;
H_g(N,2)=N−2,              7≤N≤12, 1<g≤g°;
H_g(N,2)=N−1,              2≤N≤7, g°<g≤237/100;
H_g(N,2)=N−2,              8≤N≤14, g°<g≤237/100.
```
In particular H_g(8,2)=6 throughout 1<g≤237/100. This finite-profile conclusion uses the existing source K6 construction and the exact seven-point critical result. It is independent of the pairwise shape-caus­tic progress, which concerns translations of fixed shapes rather than freely scaled ellipse exact-pair traces.

## 1. Previously verified premise

The exact direct seven-point wave direction checker at G=237/100, with its pinned source dependencies, excludes every orientation class except the mirror pair 21 and 30 when the full K7 exact-pair union is possible. The remaining canonical orientation identity is 35619836. Its pinned source atlas representatives are signed triangle bitcodes
```
class 21: 32748077310
class 30: 30063723377.
```
The triangle order is the source's sorted 3-subsets of {0,...,6} with sort key (maximum, minimum); the sign bit for any permuted triple is complemented by the parity of its permutation. The exact wave 2.37 checker was independently regenerated with 54 projection cases, 78 colorings, 745 leaves, 254 splits and 22,002 positive integer weights; only [21,30] remain. See `c4-seven-orbit-localization-237.md` and `c4-seven-wave-237-manifest.json` and the pinned direct physical checker. A residual class may be infeasible at a specific g, but any feasible full K7 at any g≤237/100 must belong to this class, which is the sole premise needed here.

## 2. A contradiction from just two seven-point deletions

Suppose full K8 occurred. Removing any one point preserves every strict empty-pair witness among the remaining points. Hence every seven-subset must itself have full K7 union and must match the above unique unoriented order type (allow arbitrary relabeling and orientation reversal). In particular choose seven old labels 0,...,6, relabel and choose a common orientation convention so their signs are exactly class-21 representative W=32748077310. Call the new eighth point 7. A full K8 has no collinear triple (a segment through a third point cannot be an exact empty pair), so every orientation sign of a triple involving point 7 is a bit. There are 21 such unknown bits, one per unordered old pair, listed in lexicographic order.

Enumerate the full labeled orbit of W under the 7! permutations and both orientation signs. There are exactly 10,080 distinct signed codes. The mirror class-30 representative belongs to this orbit, and direct bit-reversed canonical minimum is 35619836. The enumeration does not assume any further realizability of the extension.

For each deletion of an old point d, identify the six remaining old labels in increasing order followed by 7 as the seven positions of a candidate code in this orbit. Filter all codes on their 20 triangles of old points, whose signs are already fixed by W; their 15 remaining bits specify a subset of the 21 unknown extension signs. Exact filtering gives the pattern counts
```
delete old label d: 0  1  2  3  4  5  6
allowed patterns:   1  2  4 12 12  4  2.
```
In the global 21-bit order, putting unused bits to zero, the delete-0 allowed pattern set is {1760640}, whereas the delete-1 pattern set is {264192,1726482}. Both constraints refer to the orientation of the specific triple (3,4,7): its global bit index is 15. Delete 0 forces this bit to 1, while both delete-1 patterns force it to 0. This is an outright contradiction, independent of any coordinate extension or further sign constraints. As a redundant full finite control, the first constraint leaves only 64 total extensions after filling its six unassigned signs; none survive the second constraint.

The self-contained `c4-eight-deletion-replay.py` enumerates the orbit, verifies both source representatives and their canonical minimum, computes all seven allowed pattern sets from the fixed old signs, checks the one-bit contradiction and independently runs the 64-extension control. All assertions pass. Therefore no real K8 exact-pair union exists in the claimed ratio interval.

## 3. Exact finite values

A graph of N vertices has vertex-cover number N−1 iff it is complete, and at most N−2 whenever it is noncomplete. Full K6 is available at all g>1 by the source's two nested triangle construction; it is strict, so also gives full K_j for every 2≤j≤6 by deleting sites. For g≤g°, the verified exact critical theorem prohibits K7 and hence any larger complete union. For g>g°, it provides full strict K7, and the new theorem prohibits K8 for g≤237/100.

Let m=6 in the first ratio range or 7 in the second. Then H_g(N,2)=N−1 for 2≤N≤m. For m<N≤2m, place one strict K_m witness and a translated, sufficiently separated strict K_{N−m} witness. If the latter is a singleton it contributes zero; otherwise use a subset of the same source K_m construction. The witness ellipses can be kept disjoint from the other cluster by translation sufficiently far away, so all exact pairs inside each clique remain strict. Their two disjoint clique edge sets force (m−1)+(N−m−1)=N−2 selected points. Cross-cluster exact pairs, if any, cannot reduce this demand. Conversely no K_{m+1} can occur, hence the union on N sites is noncomplete and its vertex-cover number is at most N−2. This proves the claimed exact ranges.

The new K8 obstruction is tied to the explicit 2.37 seven-point localization; eliminating K8 at unrestricted g would require a further argument about other eligible seven-point types, and the present proof makes no such assertion.

## 4. Reproducible exact replay

Run `python3 c4-eight-deletion-replay.py`. It uses only the two explicitly specified source orientation bitcodes and integer permutation operations; there is no floating point nor external solver. Exact output in `c4-eight-deletion-replay.txt`. It must be used together with the already checked 2.37 residual localization premise.
