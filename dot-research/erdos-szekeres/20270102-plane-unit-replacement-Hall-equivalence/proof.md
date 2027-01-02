# Exact unit critical-pair cell bijection and a singleton-replacement Hall characterization of the full direct count

## Main result

Fix any actual strict-stage planar stock S with unit root weights in all roles. The exact plane degree body D_Π(S) is down-closed in the positive unit-cell lattice; its volume equals the cardinality of positive unit degree cells. Let T(S) be the set of plane-compatible triples of unit critical arcs, as in the exact critical rainbow theorem, so |T(S)|=Vol D_Π(S).

Define the following bipartite graph. Its left labels are actual roots S, its right labels are T(S). Connect x to triple (e0,e1,e2) if replacing e0 alone by the **actual role0 singleton of x** still yields a plane-compatible triple. The replacement singleton need not itself be a positive critical arc, and there is no requirement that the original triple's arcs are active at x's own three scores or have endpoint domination by x. Fixing role0 is enough; the analogous role rotations are also true.

**Theorem.** For EVERY subset X⊂S, its neighborhood in this original-stock graph satisfies

    |N_S(X)| ≥ Vol D_Π(X)

where the right-hand side is computed on the actual substock X (its own unit critical tables). Therefore the universal statement

    every actual unit stock has |S|≤Vol D_Π(S)

is EQUIVALENT to the universal existence of a root-to-triple injection in the fixed-role singleton-replacement graph. Allowing replacement in multiple roles is unnecessary for this exact equivalence.

Indeed, if the direct count holds for all stocks, then for every substock X the displayed comparison gives Hall's condition |N(X)|≥|X|. Conversely such an injection forces |S|≤|T(S)|=Vol D_Π(S). This is a genuine equivalence, not a proof of either side. The graph is strictly different from the already refuted own-cut-active Hall and endpoint-choice group models.

## 1. Pair canonical rectangle and exact replacement adjacency

Write each role-r critical arc's input and output scores as in_r and out_r in stages r,r+1. For fixed e1=(C,d1) in role1 and e2=(D,A) in role2, they can pair iff d1≤D. Every feasible real plane cut for their compatible third arc lies in

    a≥A, c≤C, d∈[d1,D], a+c+d=0.

The unique pair of simultaneous most permissive role0 cuts is

    a0=max(A,-C-D),   c0=min(C,-A-d1),
    d0=-a0-c0.

They are themselves feasible. To see that they dominate all simultaneous feasible cuts, distinguish whether the nominal d*=-A-C is inside [d1,D], below d1, or above D. If inside, a=A,c=C already most permissive; if below, c must be ≤-A-d1 (and a≥A), realized at d=d1; if above, a must be ≥-C-D (and c≤C), realized at d=D.

For any actual root x, replacing e0 by x in the triple is feasible precisely when

    a_x ≥ a0, c_x ≤ c0.

Necessity is because a role0 singleton at a real compatible cut requires a_cut≤a_x,c_cut≥c_x and the canonical bounds above are extremal. Sufficiency is given by the actual canonical cut pair itself. Thus every triple sharing fixed (e1,e2) has the SAME neighborhood of actual roots, the canonical role0 rectangle, independent of which compatible e0 arc it uses. Their multiplicity is exactly L0(a0,c0) by the critical rectangle telescoping identity. A single root in that rectangle makes all those triple labels neighbors (not just one arbitrary e0 representative).

In the F0 opposite-poset order x≤_{F0}y iff a_x≤a_y,c_x≥c_y, the eligible root rectangles are upsets, so N(x)⊂N(y). For any root set X, the down-closure ↓_{F0}X has exactly the same neighborhood (each added root has smaller neighborhood than a containing generator), and at least the same cardinality. Thus it suffices to check Hall only on F0-downsets, whose maximal boundaries are actual role0 chains. This refines the finite Hall target without asserting its inequalities.

## 2. A completely discrete bijection between compatible pairs and positive (y,z) cells

In a unit stock all critical arc weights are one with each input/output rank used at most once in each role (row/column bounds). We construct a bijection from compatible role1/role2 arc pairs to the positive yz degree cells in the plane body's pair projection. For each pair (e1,e2) with notation above, use its canonical cuts a0,c0,d0 and define integer y,z by these three cases:

    (First, q1q2) if d1>-A-C:
        d0=d1, a0=A, c0=-A-d1<C;
        y=L1(c0+,d0), z=L2(d0,a0).
    (Last, p1p2) if D<-A-C:
        d0=D, c0=C, a0=-C-D>A;
        y=L1(c0,d0), z=L2(d0,a0-).
    (Middle, p1q2) if d1≤-A-C≤D:
        a0=A,c0=C,d0=-A-C;
        y=L1(c0,d0), z=L2(d0,a0).

Strict first/second cut limits mean first score > c0 or last score < a0 respectively. In each case both y,z are positive, because the indicated critical arc e1/e2 is included even at the displayed one-sided limit. Also (y,z) is an actual projected degree cell: at the canonical actual cuts both inclusive capacities are at least their displayed values. The pair extension theorem ensures positive unit yz projection corresponds to a genuine plane box with at least a unit role0 singleton; zero-coordinate faces give the same pair projection definition.

### The canonical pair rectangle dominates ALL other cuts supporting that cell

Let a,c,d be any cuts with sum zero and L1(c,d)≥y,L2(d,a)≥z for the mapped cell.

In the middle case, if d≤d0 and c>c0, then L1(c,d)≤L1(c0+,d0)=y−1, since e1 is the unique positive input jump at c0 and is included at d0. Hence such d forces c≤c0 and then a=-c-d≥-c0-d0=a0. If d≥d0 and a<a0, the e2 output jump similarly gives L2(d,a)≤L2(d0,a0-)=z−1, impossible. Thus a≥a0 and c≤c0 in either case.

In the first case, for d<d0 and c>c0 we have L1(c,d)≤L1(c0+,d0-)=y−1. This follows from the unit positive output jump e1 at d0, whose input C is strictly above c0. Thus c≤c0 and a≥a0. For d≥d0 the unit output jump of e2 at a0 forces a≥a0 from L2(d,a)≥z, and then c≤c0.

In the last case, for d≤d0 the e1 input jump at c0 gives c≤c0. For d>d0 and a<a0, L2(d,a)≤L2(d0+,a0-)=z−1, using the e2 input drop at d0 whose output A is strictly below a0. Thus a≥a0 and c≤c0 as required.

This proves the extremal canonical rectangle property in every case with correct tie sides. In particular its L0 capacity is the exact maximal x height of the full stock's degree body at the mapped yz cell.

### Injectivity and surjectivity (no smoothing argument required)

If two pairs map to the same y,z, their respective canonical cuts are actual cuts supporting that cell. Applying the preceding dominance in both directions gives identical a0,c0,d0. If both pairs have the same case type, uniqueness of critical arcs at a unit input or output stage score recovers the two arcs:
- first type fixes e1 out=d0 and e2 out=a0;
- last type fixes e1 in=c0 and e2 in=d0;
- middle fixes e1 in=c0 and e2 out=a0.

For two different case types at the same canonical cuts, the cells differ by an exact strict jump. First versus middle or last: the latter pair has a positive e1 input jump at c0, included at d0, so its y=L1(c0,d0)=L1(c0+,d0)+1 differs from the first type's y. Middle versus last: the middle pair has a positive e2 output jump at a0 included at d0, so its z=L2(d0,a0)=L2(d0,a0-)+1 differs from the last type's z. Thus differing cases cannot collide either. This proves injectivity.

The actual pair projection cardinality is precisely the number of compatible pairs. Indeed put U(d)=L1(-∞,d), V(d)=L2(d,+∞). The two independent role chain constraints at a shared d cut give the union of yz rectangles [0,U(d)]×[0,V(d)]; the actual plane pair extension theorem preserves it. U increases by unit jumps precisely at the output labels of role1 critical arcs, and V(d) equals the number of role2 arcs whose input is ≥d. Since U increases and V decreases, the union's area is Σ_d (jump U at d)·V(d), with V's inclusive value. This equals exactly the number of pairs (e1,e2) with d1≤D. Hence the displayed injection is a bijection. All reasoning is finite, including exact mixed zero-sum ties.

## 3. Substock neighborhood bound

Let X⊂S be arbitrary. Consider its actual plane body as a positive unit-cell downset in (xdegree,y,z). For any yz pair with positive role0 height H_X(y,z), there exist actual plane cuts in X with L1_X≥y,L2_X≥z and a role0 chain of H_X(y,z) unit roots. Those same cuts are feasible for the FULL stock S at these y,z, since adding roots never decreases any chain maximum.

Map this yz cell to its unique original-stock critical pair (e1,e2) from Section 2. The full canonical rectangle dominates all actual full-stock cuts supporting that cell. In particular it contains the actual role0 chain of length H_X(y,z) in the substock's chosen witness. Thus its L0_S capacity is at least H_X(y,z), and it contains at least one root of X. By Section 1 every original triple label sharing this pair is adjacent to some root of X (the same singleton witness suffices for all compatible e0 arc labels); their number equals the whole original pair capacity L0_S, not merely one.

Distinct yz cells use distinct critical arc pairs and hence disjoint blocks of right-side triple labels. Summing over all positive-height yz cells of X gives

    |N_S(X)| ≥ Σ_{(y,z)} H_X(y,z) = Vol D_Π(X).

The empty-subset case is trivial. This comparison does not assume the conjectured substock lower bound; it is a volume-to-neighborhood theorem for arbitrary actual unit stocks. Hall's theorem then proves the universal equivalence stated in the introduction.

## 4. A precise minimal-counterexample restriction and next Hall target

For an actual hypothetical smallest unit counterexample S with n roots, every proper substock X satisfies Vol D_Π(X)≥|X|. Hence every proper subset X of the replacement graph satisfies Hall by Section 3; the only possible deficient set is the full stock itself. Its neighborhood is all triple labels, because any actual compatible pair with positive L0 has an eligible actual singleton (unit). Thus the minimum deficient stock is exactly a direct-count counterexample, not an extra obstruction of the labeling scheme.

Also deleting any single root gives a subbody of volume at least n−1 by minimality. Since V(S)<n and all volumes are integers, V(S)=n−1, and EVERY single deletion leaves the entire positive unit degree-cell set unchanged (inclusion and equal count). This is a necessary property of any smallest direct counterexample; it is not yet a contradiction.

The remaining graph problem is to prove Hall on the F0-downsets described in Section 1. Any such downset is a union of the opposite-order principal ideals of its maximal role0-chain boundary. Its neighborhood capacity is the sum of full L0 heights over canonical pair cells whose rectangles intersect that downset. This is a specific boundary-chain/capacity question, now exactly equivalent to the original universal unit count. It cannot be replaced by earlier false own-cut Hall or endpoint-group assumptions.

## 5. Exact independent controls

The attached checker computes critical arc pairs in 1,200 actual integer-coordinate unit stocks (5,507 roots, n≤8), verifies unique mapped cells and correct full role0 heights against independent actual plane-cut interval enumeration, and checks the canonical rectangle dominance over every feasible exact singleton/open cut cell supporting the mapped integer degree. It also explicitly checks singleton substitution compatibility for every relevant triple/root and the two-inequality canonical rectangle test.

It then enumerates ALL nonempty root subsets of each stock, constructs their separate actual plane bodies, and verifies the neighborhood count inequality. Observed totals: 5,751 distinct compatible pairs/cells, 530,574 exact canonical cut dominance checks, 66,190 actual replacement adjacency checks, 79,696 nonempty subsets (9,639 F0-downsets), total substock plane volume 447,623, and 796 mixed zero-score-sum events. All exact checks passed. This is finite verification of the new theorem and not an assertion that the direct lower bound has itself been established.