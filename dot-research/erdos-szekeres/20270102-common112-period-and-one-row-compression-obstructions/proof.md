# Two exact negative controls: unrestricted angular period, and one-row compression

These independent obstructions concern the common-(1,1,2) sector of the original planar Erdős–Szekeres geometry. They do **not** disprove the original W=6b−5 upper bound, the polygon-only source-weight conjecture, or existence of a shifted six-vertex critical separator.

## 1. Actual all-direction-tight eight-point angular period obstruction

Use the distinct integer points P_i=(i,y_i), i=0,...,7, with
```
y = [-9811,-1871,-103,-2598,773,-7388,8830,-9528].
l = -17786/6
h =  21541/6
```
Here l,h denote the two secant slope boundaries. All triples are noncollinear, neither cutoff is a secant slope, and the six exact angular rank bounds are (A,a,b,1,1,d)=(3,3,3,1,1,2). The maximum number of convex-position vertices is exactly K=5. The supplied minimal replay recomputes the six ranks by strictly ordered integer direction-event scans, and enumerates every one of the nonempty 255 subsets, counting its strict convex hull vertices by the exact determinant monotone-chain algorithm. No rounding or model relaxation occurs.

Yet the unrestricted rotating directed-event problem has a genuine closed 11-edge path in two complete turns:
- First turn (starting at 0): 0→3→4→6, then 6→2 in the reverse direction.
- Second turn (starting at 2): 2→3→5→7, then 7→4→2→1→0 in the reverse direction.
Each forward or reverse phase is scanned in strictly increasing secant-slope order (after reversing a vector to positive horizontal component when needed). The respective forward and reverse secant slopes are
```
turn 1 forward: 7213/3 < 3371/1 < 8057/2
turn 1 reverse: 8933/4
turn 2 forward: -2495/1 < -4790/2 < -2140/2
turn 2 reverse: -10301/3 < 876/2 < 1768/1 < 7940/1
```
The reverse phase follows the forward phase in angular order; turn boundary then resets the forward phase. The actual event walk returns to its starting point. Consequently any uniform angular-period potential which bounds the total gain by kK for every closed k-turn walk would require 11≤2K=10, impossible. The exact one-turn max-plus transfer W has W(2,0)=7 and W(0,2)=4. Independently the replay obtains maximal mean closed-cycle value 11/2 by the usual finite simple cycle length bound at most n, and verifies a feasible rational difference potential at that value.

The six rank caps all attain equality. This strengthens the older unrestricted whole-turn obstruction which had slack in at least one direction. A repeated rotating walk is not a single convex polygon: indeed the convex maximum is 5. The distinction is precisely why the overly strong universal period K method fails. This is NOT a proof that the much more restricted actual polygon-critical source weights fail; the latter require compatible critical upper/lower hull pieces, not arbitrary rotating walks.

## 2. Full-row plus exceptional remainder compression can violate the small-b convex cap, even at original equality

Use the already proven, separately frozen full-six-row omission ladder construction (see es-common112-full-six-row-omission-equality-diagonal-cut-proof.md). Recall its exact integer parent and microcluster rule: for integer m>=6 set B=8,L=8m+20, parent coordinates A_i=(B^(4i+6),−B^(L−4i−6)) for 0<=i<=m, B_i=(B^(4i),−B^(L−4i−12)) for 0<=i<=m except i=1, X=(B,−B^(L−3)). Set h=0 and l equal to the midpoint of slopes B_(m−1)→A_m and B_m→A_m. Let e=(dx,dy) be the first of those vectors. Each parent becomes a local three-point M cap (X and A_i,i<m), three-point M cup (A_m and all B_i except B_m), or four-point M cup (B_m) by scaling centers by the companion explicit common scale S, and adding offsets (32dx k,16dy k±k²) for k=0,...,2 or 3. The replay contains the entire coordinate generator.

The original stock has n=6m+7=W, b=m+2, K=m+4, all six ranks tight. In the actual rank notation alpha=longest incoming LM cap, beta=longest outgoing HM cap, its exceptional and low remainder E consists of the ten points in X,A_m,B_m. A complete ordinary beta row t in 2,...,m consists of the six points in A_i and B_i for i=m+1−t>=2; for t=m it instead consists of A_1 and B_0. The full compressed stock E∪row(t) therefore has 16 points.

**For each m>=6 and every such t, the six actual directional ranks of E∪row(t) are (3,3,3,1,1,2), while its actual convex maximum is chi'=6, not 5.**

Proof: The companion parent properties give no H comparison between the two equal-beta selected row groups, nor between A_m and B_m. Every H chain in the compressed stock visits at most one representative in each of at most three distinct groups: strictly before the selected row (X, if present in that order), one selected row group, and one terminal group. Hence an H prefix has length at most two. All longer directional paths can only arise by attaching the old decreasing M tail after H: if it visits two H edges, its final group is terminal and the M tail is at most one; if it visits one H edge, M tail is at most two. A rotated b witness can also add a single outgoing L marker at its root; this is possible only at a B group, where at most one H edge remains and the terminal M tail is at most one (or an M-only tail length at most two without H). Thus b'<=3. It attains 3 on X→A_i→A_m followed by one local M edge in A_m (including i=1); the other five caps persist by heredity, and achieve equality from the local terminal four-point cup, internal X cap2 plus outgoing H marker, strict L/H secants, and local M cap2.

For chi' upper bound, any upper cap consists of an H prefix followed by an LM cap tail of length<=2. If the root lies in X or A_i it has lower cup length<=2, so upper plus lower length<=2+2+2=6. If the root lies in B_i it has H prefix length at most one and LM tail at most two, and lower cup length<=3, giving <=1+2+3=6. Terminal groups admit no larger polygon. All these path-length facts follow directly from the old strict parent comparison structure: the only cross-parent M edge family is B_(m−1)→A_m, below every local M slope; all other negative edges go B→A/X and are L; local caps/cups have the stated lengths. The upper and lower paths use the same endpoints as every genuine convex polygon.

For the lower bound let a suffix :k denote local point number k. In each case the listed upper and lower hulls have true strictly decreasing/increasing secant slopes, respectively (H triples decrease, local slopes lie above all cross-parent negative slopes, the designated M→L upper tail decreases). Their interiors are disjoint, so they enclose six actual convex-position vertices:
- For t=2 (i=m−1), upper X:0→B_i:0→B_m:0→B_m:1→A_i:0 and lower X:0→X:1→A_i:0.
- For 3<=t<m (2<=i<=m−2), upper X:0→B_i:0→B_m:0→B_m:1→A_m:0 and lower X:0→X:1→A_m:0.
- For t=m, upper B_0:0→B_m:0→B_m:1→A_m:0 and lower B_0:0→B_0:1→B_0:2→A_m:0. In this last case B_0→B_m and B_0→A_m are H and B_0 is a local cup.

All these groups are retained by the prescribed compression. The exact original property W (not excess) is independently proven in the companion packet. At m=6,8,12 this replay rebuilds actual integer coordinates of all 43,55,79 original vertices, checks each of 23 complete row compressions, verifies exact ranks and convex maxima both via event DP and exhaustive 16-point strict-hull subset enumeration. The printed six-vertex masks permit direct verification.

This is a negative result about discarding every other full row without changing geometry. It rules out the simple reduction of an arbitrary near-maximal stock to the existing b'=3,K'=5 exact-13 base case by retaining a single whole row and E. It is not a counterexample to that exact-13 base theorem: these compressed stocks have chi'=6, hence fail its convex-cap hypothesis.
