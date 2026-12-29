# Global eight-site exclusion through G=6 with strengthened exact half-angle rows

**Result.** Every full K8 exact-pair union of two axis-aligned ellipse ratios requires g>6. Combined with the strict g=40 integer witness, the exact critical quotient satisfies 6≤g*_8<40. This improves the G=11/2 global eight-site angle exclusion by adding only universal half-angle tangents between all pairwise direction differences, without nonlinear branches. It does not claim closure of the remaining gap.

## 1. Same complete fourteen eight-point direction charts

Use the complete necessary seven-class eight-site atlas and the fourteen projection-exchange charts in `c4-eight-combinatorial-atlas-theorem.md` and `c4-eight-full-angle55-theorem.md`. Every class has two charts obtained by rotation to its fixed designated chord, and one crossing coloring up to global metric exchange. The original pinned geometric row formula uses 28 directions in the mean and both endpoint metrics, two shift variables, positive margin, and constant coordinate 87 (88 nonnegative variables total). The baseline direction-order, owner, displacement and Lipschitz inequalities are unchanged. At G=6 the exact outward constants are
```
R=4899/2000 > sqrt(6),
h=138043/1000000,
hpair=1681/25000.
```
They are derived by the same certified square-root and alternating arctangent bounds, with both arguments strictly less than one. No small-G nonlinear sine estimate is used.

## 2. Stronger half-angle tangent inequalities, fully general

The pinned source already proves: for a nonsingular linear map of singular value ratio at most b≥1, the half-angle tangent of every positively oriented angular arc changes by a factor in [1/b,b]. Let x,y∈[0,1] be its original and transformed arc lengths divided by π. Then
```
y ≤ F_b(x),    x ≤ F_b(y),
F_b(x)=(2/π) atan(b tan(π x/2)).
```
The function is concave, increasing and continuous on [0,1]. At any interior tangent slope s∈(1/b,b), the equation for T²=tan²(πx/2) is
```
T²=(b−s)/(b(bs−1)),
intercept = (2/π)(atan(bT)−s atan(T)).
```
This follows by differentiating the explicit formula. A tangent line with exact rational slope s and intercept rounded upward is a valid upper bound on the entire function. The pinned original `tangent_rows` function computes the intercept's certified upper bound by the integer floor-square-root enclosure of T and alternating arctan reduction bounds; only its finite list of chosen tangent slopes is parameterized here.

For every pair of directions whose order is forced by the transitive closure of triangle orders, use the original and complementary arc differences u in mean coordinates and v,w in the endpoint metrics. The endpoint maps from the mean have singular ratio at most R, and the maps between endpoints at most G. Therefore add all tangent inequalities in both directions for (u,v), (u,w) with b=R and for (v,w) with b=G, including complementary arcs. These are immediate applications of the same source half-angle lemma, not extra assumptions about the actual geometry. Original ratio bounds and all source rows remain in the model. The tangent sets are
```
s=n/100 for n=20,30,...,400 with 1/G<s<G (G-tangents),
s=n/100 for n=20,25,...,300 with 1/R<s<R (mean tangents),
```
plus the original endpoint bounds. The original cocircular opposite partition arc inequalities also use the denser G-tangent set. No phase branch or further numerical relaxation is used.

## 3. Exact 14-case constant contradiction

The exact positive integer row-combination bank `c4-eight-full-angle6-certificates.json` makes all 88 combined coefficients nonnegative, with strictly positive coefficient at coordinate 87 (constant 1) in each chart. Thus physical angles cannot satisfy the original and newly valid rows. All fourteen needed exchange charts are checked; no subdivisions required. The independently replayed row and weight counts are:
```
class 0: 181677/51, 181680/51
class 1: 179300/49, 179297/49
class 2: 182135/53, 182138/51
class 3: 184037/52, 184040/51
class 4: 176001/41, 176004/42
class 5: 183124/46, 183121/44
class 6: 183121/46, 183124/46
total 14 charts, 672 positive integer weights.
```
The numbers preceding slash are exact sorted distinct row counts. All stored target vectors are in sparse index/value format and retain their full exact information. The independent replay computed the original 8-point projection atlas, all needed charts, exact row vectors and every integer combination; it exited zero. It does not run the LP generator.

## 4. Reproduce

Use the already verified eight-combinatorial-atlas replay and:
```
python3 c4-eight-full-angle6-replay.py PINNED_REPO c4-eight-full-angle6-certificates.json
```
The pinned original source `verify_seven.py` is SHA256 checked and its `tangent_rows` and `charts` routines reused with the explicit index, slope and row changes described above. All coefficients remain integer/rational. Exact output in `c4-eight-full-angle6-replay.txt`. The dense row sets make the replay longer than the earlier G=11/2 checker. The geometry, case coverage and arithmetic contradiction are independent of the speed of the solver that found its certificates.

This raises the exact H profile H_g(N,2)=N−2 for g°<g≤6 and 8≤N≤14, by the established strict K7 and cluster argument. No result for g>6 is inferred from this packet.
