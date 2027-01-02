# Canonical three-direction common bounds (1,1,2): uniform additive gap

Status: exact all-size lower and proved upper with an additive 3A+2 gap. **The exact canonical upper is open.** The naive independent corner bound is false even on an actual canonical equality stock. This packet records both the proved result and that counter-mechanism. Ordinary planar general-position geometry only.

## 1. Statement and exact canonical count

In the main repository's canonical angular table model (`experiments/erdos_szekeres_20261231/graft.md`), suppose three directions have radii A,a,b >=3, with common bounds 1 for the anchor A to each remaining direction and 2 for the remaining pair. Consider the genuine three-way configuration, whose three minor circular integer gaps are A+a-2, A+b-2, a+b-4 and sum to 2K. Thus K=A+a+b-4. Let M be the largest possible stock size with chi<=K and these angular restrictions. Set

  W = C(A,2)(a-2)(b-2) + A(a+b-4) + C(A,2) + 1.

Then

  W <= M <= W+3A+2.

The upper is uniform in both external radii a,b. In particular the excess over the known canonical lower is linear in the anchor radius, independent of a,b. The leading mixed polynomial terms are sharp, in any scaling in which W/(A+1) tends to infinity. No exact equality of M and W is asserted.

Proof of the binary count: the two relative difference supports D,E (relative to the anchor center) cover all K coordinates, with common part size A and exclusive parts of sizes a-2,b-2. A support S of relative Hamming weight w must have w<=A, w=A mod 2, and intersection sizes with both D,E at least (w+A-2)/2. At w=A, it either omits exactly two common coordinates and uses one coordinate from each exclusive part (C(A,2)(a-2)(b-2) choices); or omits exactly one common coordinate and uses one exclusive coordinate (A(a+b-4) choices); or consists of all common coordinates (one choice). At w=A-2, all its coordinates must be common (C(A,2) choices). Lower weights are infeasible. This proves the formula W. The canonical construction in main `graft.md` and `band.md` gives actual stocks of W points satisfying the restrictions, with exact integer examples independently constructed in the native replay.

## 2. Three slope sectors and cap ranks

Rotate the anchor north, with distinct x projections and all edges away from rays. The two remaining observation rays give unoriented slope thresholds l<h, the right ray pointing right at slope l and the left ray pointing left at slope h. For x-increasing oriented edges use the names L: slope<l, M: l<slope<h, H: slope>h.

An ordinary cup has increasing slopes; an ordinary cap has decreasing slopes. The common bound 1 with each of the anchor and outer observations says respectively every two consecutive L or H edges form a cap (an L-only or H-only cup cannot have two edges). The remaining pair common bound 2 says every M-only cap has at most two edges. Their ordinary counterpart, all cup paths, has anchor bound A.

Let alpha(p) be the maximum edge length of a cap ending at p using slopes M or L only; beta(p) be the maximum edge length of a cap starting at p using H or M only. The left/right angular restrictions imply

  alpha(p)+1[incoming H exists at p] <= a,
  beta(p)+1[outgoing L exists at p] <= b.

Indeed at that turning point the reversed cap and the indicated single opposite-side edge concatenate in the corresponding open angular semicircle in increasing angle order. The angular cap segment contains only M/L, respectively H/M; by the first common bound, its other half contains at most one H or L cup edge. We only need the displayed inequalities. In addition, any L edge p->q increments alpha strictly, because it appends to every alpha witness (preceding M is steeper, or preceding L must turn cap); dually any H edge p->q increments beta at p above beta(q).

All M-caps have length at most 2. We will repeatedly use the following augmentation of an M-cup by an external witness:
* If alpha(p)>=2, an M-cup starting at p can be prepended with the last edge of a longest alpha witness. If that edge is L it is flatter than M. Otherwise the witness has only M edges, exactly two, and its last slope must be smaller than the first edge of the proposed M cup, since the opposite inequality would make a three-edge M-only cap. 
* If beta(p)>=2, the mirror argument appends the first edge of a beta witness to an M-cup ending at p. 
* For a singleton with both ranks at least 2, these same two edges concatenate into a cup: if both are M and turned cap, they could extend one of the length-two M witnesses to a forbidden length-three M cap. If either is L or H, their strict sector ordering gives the result.

All lengths count edges; empty chains are permitted.

## 3. Interior cells and merged strips

Partition points by their (alpha,beta) ranks. For 2<=alpha<=a-1, 2<=beta<=b-1, every pair in the same cell has an M edge: L or H would strictly increase one of their fixed ranks. In such a cell the longest M cup is at most A-2, by augmenting both ends as above, and every M cap has at most two edges. The elementary cup-cap theorem (maximum cup length u, cap length v, both in edges, gives at most C(u+v,v) points) bounds each cell by C(A,2). There are (a-2)(b-2) interior cells.

For a fixed 2<=beta<=b-1, merge the cells alpha=0 and alpha=1. All alpha=1 vertices in the merged group are connected by M edges, and any two consecutive edges must turn cup, since an M-M cap ending at one of them would give alpha>=2. At most one vertex has alpha=0: between two such vertices, L/M would make an incoming alpha witness and H would contradict fixed beta. It must precede every alpha=1 vertex (a reverse x-order would force H, prohibited by equal beta). Its edge to the first alpha=1 vertex is L or M; if M, it turns cup with any following M edge since the opposite turn would violate alpha=1. The resulting sequence is a cup. It can be appended by one beta-witness edge from its final vertex, by the augmentation in Section 2 (the only possible unusual last edge is L, and it is flatter than all H/M). Thus the group has at most A points. The mirror argument merges beta=0,1 for each fixed 2<=alpha<=a-1. There are a+b-4 such side strips in total. Their combined and interior bound is exactly

  C(A,2)(a-2)(b-2)+A(a+b-4).

## 4. Remaining corner and exceptional points

The remaining points form a disjoint union C,E with
 C={alpha<=1 and beta<=1},
 E={alpha=a or beta=b}.
 
Every E point has no incoming H and no outgoing L: alpha=a forbids the H marker and every outgoing L (which would increment alpha at its target), and beta=b forbids the L marker and every incoming H by the dual increment. Hence **all pairs in E are M**. The ordinary cup bound is A and M-cap bound is 2, so |E|<=C(A+2,2).

We refine the corner bound independently. Let G be its (1,1) class; it is an M-only cup by the fixed and small ranks. There is at most one vertex of each other corner class (0,1),(1,0),(0,0): fixed beta prohibits H and alpha=0 prohibits L/M; fixed alpha prohibits L and beta=0 prohibits H/M. If G is nonempty, a (0,1) vertex precedes all of G, with an L/M edge into its first point, and a (1,0) vertex follows all of G, with M/H edge from its last point. These edges extend the cup of G: an L→M or M→H transition is increasing by sectors; a decreasing M-M transition would give alpha>=2 at its target (or beta>=2 at its source), contrary to the corner's small ranks. If G has only one element, the same reasoning joins both edges directly. If G is empty there are at most two vertices outside the (0,0) class and they already form a cup. Consequently deleting the optional single (0,0) corner point makes the entire corner a cup. Thus |C|<=A+2.

Summing Sections 3 and 4 proves the asserted upper, because
  C(A+2,2)+A+2 = C(A,2)+3A+3,
and the binary target contributes only C(A,2)+1 to the remaining classes.

## 5. Why the independent outer correction cannot give exactness

It is false that |C|+|E|<=C(A,2)+1. For A=a=b=4, K=8, the 47 even-word canonical construction is an actual GP stock with exact radii (4,4,4), pair common ranks (1,1,2), chi<=8. Its rank-cell decomposition gives |C|=5 and |E|=6, hence their sum 11 > C(4,2)+1=7. One of the allowed side strips of capacity four is empty, paying the entire apparent excess. The replay constructs the stock with explicit integer arithmetic and verifies all ranks, including its no-collinearity and largest convex subset check. Consequently a general exact proof must allow **coupled capacity compensation**, not just sharpen the sum on the residual corner.

More concretely the actual 47-point example has four interior cells of six points each; three full side strips of four each; and the 11 exceptional/corner points above. The canonical size is 24+12+11=47, equal to 24+16+7. This is not a counterexample to the canonical upper, only to a partition-wise upper argument.

A second warning: the union of C and E need not have cap length <=2. The default replay's random controls include independent actual stocks whose union has an ordinary cap of three edges, and whose naive residual bound can simultaneously fail. Thus one cannot simply apply the ordinary cap-two theorem to that union. The exact per-cell bounds used in Sections 3 and 4 are unaffected.

## 6. Reproducibility

`replay.js` uses exact integer coordinates, exact strict slope orders, and independently computes the actual maximal convex size and directional/common-chain maxima. Run `node replay.js small` and `node replay.js default`; compare the accompanying JSON. The default mode constructs all 27 parameter triples A,a,b in {3,4,5}, up to 131 points, and finds naive residual failures in 24 of them. Random integer stocks are checked independently for their actual compatible angular tables, including the corner cup assertion and every proved local bound. These finite controls confirm the formulas and expose the invalid stronger statement, not an all-size proof.

Dependency and novelty scope: canonical word lower construction and the problem itself are from the repository's `graft.md` and `band.md`; the all-size common-one triple is already exact (`necklace.md`). Here only the common-(1,1,2) **new additive bound and its rank-cell failure mechanism** are claimed. This does not prove the unrestricted ES conjecture.
