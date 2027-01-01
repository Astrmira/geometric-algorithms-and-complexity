# Exact two-direction d=1 capacity for layered positive blocks

Use the repository's sector.md notation. A finite planar general-position stock, with all x and y coordinates distinct, is x ordered. An edge pointing to greater y is B, one pointing to smaller y is C. Assume:
- first-direction lower (cup) chains use at most a edges;
- lower chains in swapped coordinates use at most b edges (equivalently, the sum of a positive-slope cap and negative-slope cup from the same apex is at most b);
- each negative-slope lower chain uses at most one edge (d≤1);
- the largest convex subset has at most K=a+b+s points, where a,b≥1 and s≥0.
- the x-order has m nonempty consecutive blocks, every within-block edge B, every cross-block edge C. This is a real layered permutation hypothesis (skew sum of increasing blocks), not true of all d1 stocks.

Then the sharp maximum in this geometric subclass is
```
T_layered(K;a,b,1) = binom(a+b,a) + s binom(a+b−2,a−1).
```
In particular at K=a+b it is precisely the binomial diagonal in the same-side zero-anchor gap3 reduction.

## 1. Geometric constraints

Write u_i,c_i for the ordinary maximum cup/cap edge lengths in block i. Every edge within that block has positive slope. Any positive-slope cup is a first-direction lower chain, and any positive-slope cap becomes a lower chain after swapping axes, hence u_i≤a,c_i≤b.

For j>1 choose any point from an earlier block and the first point of a maximum cup in block j. Their connecting C edge has negative slope, so followed by the positive increasing slopes of the cup it gives a true lower chain of length u_j+1 (including singleton case). Thus u_j≤a−1. Similarly for i<m, a maximum positive cap from its first label, combined with a C edge to any point of a later block, is a swapped-coordinate cup, of length c_i+1. To check explicitly, reverse the C edge for increasing swapped x=y, its slope in swapped coordinates is negative, and then the positive cap slopes are reciprocals in their original order, strictly increasing. Thus c_i≤b−1.

For i<j, choose a longest cap from block i and a longest cup from block j, retaining the first/last points of those chains, and one arbitrary representative of each strictly intermediate block. The candidate upper chain is the first cap followed by all intermediate representatives and then the last point of the terminal cup. Its slopes inside the first cap decrease positively; the first cross slope is negative. Any triple across three distinct blocks has both consecutive edges C, so its orientation must be negative (otherwise there would be a forbidden two-edge negative cup). Thus the subsequent cross slopes decrease strictly as well. The other, lower chain is the direct negative edge from the first point of the initial cap to the first point of the terminal cup, followed by that cup's strictly increasing positive slopes. In the two-block case the upper chain has just one cross edge and requires no triple test. For singleton endpoint blocks the corresponding internal segment is empty and still valid.

Both chains have common left/right endpoints; every interior point of a strict cap is above the common chord and every interior point of a strict cup is below, so their interiors are disjoint, all listed points are vertices of a genuine convex polygon (including two-point edge case), and the size is
```
c_i+u_j+j−i+1.
```
Hence this quantity is ≤K.

Put N=a+b, A_i=a−u_i, B_i=b−c_i. All are nonnegative, A_i≥1 except possibly first, B_i≥1 except possibly last. We have
```
A_j+B_i ≥ j−i+1−s (i<j).
```
Within block i the ordinary cup-cap theorem gives |P_i|≤binom(N−A_i−B_i,a−A_i), including singleton/zero chain bounds.

## 2. Integer capacity packing

If m=1, the ordinary cup-cap bound suffices. If 2≤m≤s+2, first block capacity ≤binom(N−1,a) (B_1≥1), last ≤binom(N−1,a−1) (A_m≥1), and each strictly internal ≤binom(N−2,a−1). Sum≤binom(N,a)+s binom(N−2,a−1), by Pascal.

Now m≥s+2; the proof below also handles equality m=s+2. Set l_i=i−A_i, r_i=i+B_i. For i<j, the pair inequality says l_j−s≤r_i−1. For i>j, l_j−s≤j≤i−1≤r_i−1. For i=j, A_i+B_i+s≥1 since m≥2 (every block has at least one forced deficit). Thus
```
max_i l_i−s ≤ min_i r_i−1.
```
Furthermore max l≤m−1 (A_i≥1 for i>1 and l_1≤1), min r≥2 (B_i≥1 for i<m and r_m≥m). Therefore there exists an integer k with
```
1≤k≤m−1−s,   max l−s≤k≤min r−1.
```
These intervals intersect: each lower endpoint is ≤each upper endpoint by the three inequalities just given and m≥s+2.

For i≤k, B_i≥k+1−i; for i>1, A_i≥1. Binomial capacity monotonicity in each of the two nonnegative chain bounds yields
```
sum_(i≤k)|P_i|
 ≤ binom(N−k,a) + sum_(r=1)^(k−1) binom(N−1−r,a−1)
 = binom(N−1,a).
```
Here r=k+1−i for i=2,...,k, and each summand is binom(N−r,a)−binom(N−r−1,a). The left first block can use all a cup steps but loses at least k cap steps. Binomial coefficients with negative/too-large chain levels are interpreted as zero; in fact k≤b since B_1≤b, so the first capacity is defined.

For i≥k+s+1, A_i≥i−k−s, B_i≥1 except last. The same reversed argument with a,b exchanged shows right sum≤binom(N−1,a−1); explicitly if h=m−k−s then
```
sum_right ≤ binom(N−h,b) + sum_(r=1)^(h−1) binom(N−1−r,b−1)
 = binom(N−1,b)=binom(N−1,a−1).
```
Here h≤a since A_m≤a. The s middle blocks i=k+1,...,k+s are all strictly internal and each loses at least one step in both directions, contributing ≤binom(N−2,a−1). This proves the claimed bound for every a,b≥1 (the a=1 or b=1 formula reduces to K); no unproved global ES property is used.

## 3. Sharp actual construction

Take m=s+2 x-increasing and y-decreasing centers forming a strict cap (strictly decreasing slopes). Use sufficiently small ordinary cup-cap extremal positive-slope blocks with (u,c) respectively (a,b−1) first, (a−1,b−1) for the s internal blocks, and (a−1,b) last. Strict orientation of three distinct centers is preserved; all cross slopes remain negative, all internal slopes positive. Each block can be made strictly general position; shrinking ensures mixed triples with two labels in one block and one elsewhere are noncollinear by slope signs.

The common negative lower chain has at most one edge: it cannot use an internal positive edge; any triple across distinct blocks is a cap. Any full first-direction cup can use at most one cross negative edge, then follows a positive cup in the terminal block (u≤a−1), or stays within one block. Symmetrically any swapped-direction cup obeys b. Any convex subset spanning i,j has at most one point from each intermediate block, because each chain cannot contain positive slopes between negative crossings, and all points of a given strictly intermediate block are strictly on one side of the endpoint chord (orientation of three distinct centers). Only the initial may add cap vertices (≤c_i), only the final may add cup vertices (≤u_j), giving size ≤c_i+u_j+j−i+1≤a+b+s=K. A single-block subset also obeys K since u_i+c_i≤K and singleton trivial. The sizes sum by Pascal to the claimed formula. This is the d=1 coefficient of the existing construction in main sector.md; the new assertion is the upper theorem for every actual layered permutation stock, not a new global lower construction.

## Scope boundary

Not every real d1 stock is layered: the three-point stock (0,0),(1,3),(2,1) has permutation 132; no triple of consecutive C edges at all, but cannot be partitioned into B-only blocks with all cross C (the two B edges from the first point would force all three points into one block, yet the final edge is C). Any reduction from fully interleaved permutations has to change axes or geometry or use a genuinely richer decomposition, and is not claimed here.

Native controls verify ordinary cup-cap cluster ranks and true convex/cross constraints for exact integer realizations of the sharp stock, and exhaust the capacity inequality on small parameter tables of necessary integer deficits. The abstract deficit enumeration is only a check of the arithmetic after the real geometric inequalities above have been proved.
