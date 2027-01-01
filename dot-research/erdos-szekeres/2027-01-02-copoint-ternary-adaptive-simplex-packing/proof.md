# Full real ternary template classification and adaptive simplex packing for binary/ternary three-class hierarchies

**Status: proved complete three-point classification, exact inflated cubic upper for the whole binary/ternary substitution hierarchy, and sharp leading ordinary constant 1/6 in that widened model.** Both genuinely prime ternary types are treated. This is not a decomposition theorem for arbitrary tropical stocks (arbitrary larger prime templates exist), and we do not claim the exact linear lower/upper gap for ternary hierarchies. The finite ordinary census through K=5 is exact, separate from the leading theorem.

Use class indices 0,1,2. All capacity vectors below list mask order 0,...,7. The earlier tropical realization theorem makes every finite pair-generic tropical class matrix, and every small-scale substitution at it, an actual rational planar three-copoint stock with a triangular hull. We use the previously established exact arbitrary-template capacity calculus: for macro class matrix c and ordinary/inflated child tables H_i, at external mask B,
    H(B)=max_(nonempty occupied macro set S) Σ_(i∈S) H_i(B∪{c(i,j):j∈S minus i}).
Zero-summand groups may be dropped, only relaxing other external masks, so the maximum is exact. Terminal ordinary F=[1,1,1,1,1,1,1,0]; terminal inflated G(B)=3−|B| counts allowed role copies (not additional actual geometric points). Actual ordinary maximum convex size with triangle anchors is K=max_B(F(B)+|B|).

## 1. All real three-point templates: 102 directed triangle sector triples, five orbits

In the tropical projective plane, the six strict orderings of the three coordinate differences form six open sectors of angle π/3 in the Euclidean quotient plane (normalize coordinate sum zero). Their cyclic order of (maximum index, minimum index), up to reversing orientation, is:
    (0,2),(1,2),(1,0),(2,0),(2,1),(0,1).
A directed triangle x→y→z→x has three nonzero difference vectors summing to zero. Among the 6³=216 ordered sector triples, feasibility is exactly the following cyclic condition: there are at least two distinct sectors and the cyclic gaps between distinct sector indices all have size at most three.

Necessity: a cyclic gap of at least four means an open angular gap strictly larger than π between the chosen directions, since even the extreme endpoints of their open sectors leave at least π. All directions then lie in a strict open halfplane, unable to sum to zero with positive lengths. One distinct sector is likewise impossible. Sufficiency: for three distinct sectors, if all cyclic gaps are at most two, choose their center directions (all angular gaps<π); if a gap is three, lightly tilt its two neighboring center directions toward one another across that gap, so it becomes <π and the smaller gaps remain <π. With three distinct sectors there cannot be two gaps of three. Three such planar directions have a strict positive dependence (the origin is inside their angular cone, equivalently positive rescalings give a closed triangle). Choose rational directions inside these open cones with the same property and positive rational dependence, then take the corresponding triangle vertices. If exactly two distinct sectors occur, maximum gap≤3 forces them opposite. Choose the two vectors in the repeated sector, and the third as their negative sum, lying strictly in the opposite sector. Thus all permitted patterns are physically pair-generic; even the possible repeated-direction case causes no problem for the later ordinary exponential realization.

The complete finite classification up to simultaneous permutation of the three root labels and common permutation of the three class indices gives five orbits. Count each labeled sector triple once; the exact counts sum to 102. List the off-diagonal entries c(0,1),c(0,2),c(1,0),c(1,2),c(2,0),c(2,1) as the canonical key:

| key | labeled patterns | sorted #classes seen per root | F table (canonical roles) | inflated G table | nontrivial module? |
|---|---:|---|---|---|---|
| 001011 | 18 | 1,1,2 | 3,3,3,3,2,1,1,0 | 5,4,4,3,2,1,1,0 | yes |
| 001012 | 36 | 1,2,2 | 3,2,3,2,2,2,1,0 | 4,3,3,2,3,2,1,0 | yes |
| 001022 | 36 | 1,1,2 | 3,3,3,2,2,2,1,0 | 5,4,3,2,3,2,1,0 | yes |
| 001122 | 6 | 1,1,1 | 3,3,3,2,3,2,2,0 | 6,4,4,2,4,2,2,0 | no |
| 012120 | 6 | 2,2,2 | 3,2,2,2,2,2,2,0 | 4,3,3,2,3,2,2,0 | no |

The classification is exactly reproducible with the small checker: for each of 216 ordered sector triples test the gap criterion, compute its canonical 6-entry matrix among the 36 root/class relabelings, and compute all eight capacity values by the finite subset recurrence. No other sorted external-class-count pattern occurs. An independent integer search with x=(0,0,0) and the other two normalized coordinates in [-5,5]² realizes all 102 permitted labeled sector triples, and gives explicit canonical integer witnesses for every orbit in control.json. Thus the classification does not include abstract non-realizable direction patterns.

The three decomposable types have a two-root module (both directions uniform to the outside root, explicitly check their canonical matrices), and hence reduce exactly to binary substitution nodes. The two prime types are genuinely distinct. In the all-one type each root sees both others in one class, its sole class different for each root, e.g. normalized vectors A=(-1,0,0), B=(0,-1,0), C=(1,1,0). Its inflated G0=6 while ordinary F0=3, so the binary gap≤2 is false already here. In the all-two type each root sees its two other roots in distinct classes; a representative matrix in useful coordinates is
    A→B=y, A→C=x;
    B→A=z, B→C=x;
    C→A=z, C→B=y.
Its pair omitted axes are AB:x, AC:y, BC:z. This is the earlier true ternary primitive. Labels x,y,z here name the three coordinate axes.

## 2. The ordinary/inflated gap for arbitrary actual tropical stocks (not accumulated by levels)

Consider any selected subset of distinct actual inner roots. Its inflated value is the sum, over selected roots, of the number of their missing classes after the selected other roots and the fixed external classes B. An optimum can omit every root with zero missing classes: removing it only relaxes others, and does not decrease the value. The retained roots are then an ordinary feasible selection.

If at least two roots remain, each sees at least one blocked class. It can contribute at most one extra inflated role above its ordinary contribution one, namely if it has exactly one blocked class. Two such exceptional roots cannot have the same sole blocked class because their reciprocal pair classes are distinct (maximum versus minimum difference coordinate). Thus at most three exceptions if B empty, at most one if B is a singleton (all exceptions would have that fixed sole class), and none if |B|≥2. If the selection is one root, its extra contribution is at most 2−|B|. Consequently for every genuine pair-generic tropical stock, with or without hierarchical decomposition,
    G(∅)≤F(∅)+3,
    G({i})≤F({i})+1,
    G(B)=F(B) whenever |B|≥2.
The equality/inequality follows by taking a maximizing inflated subset and comparing its ordinary retained count. This is a direct global leaf argument, not a sum of per-level gap bounds. The all-one template exhibits equality three in the first inequality.

## 3. Inflated packing invariant and coordinate compression

We prove for every hierarchy whose internal templates have at most three macro labels a finite ordinary integer downset D⊂Z_{≥1}³ with one label per inner leaf, satisfying all the inflated bounds:
    p_k ≤ w_k := G(all except k),
    p_j+p_k ≤ G({i}) for distinct i,j,k,
    p_0+p_1+p_2 ≤ G(∅)
for every p∈D. This includes both genuinely prime ternary types as well as binary nodes; decomposable three-point types reduce to binary.

A coordinate compression of a finite integer set replaces each fiber parallel to one axis with the initial positive interval of equal count. It preserves cardinality and does not increase coordinate maxima. If the set is already downward closed in some other axis (decreasing a positive coordinate there remains in the set), that property is preserved: the original fibers of successive lower and higher values in that other axis are nested by inclusion, so their compressed lengths remain nested. Thus one pass of compressions along all three axes gives a genuine downset.

At a terminal leaf use (1,1,1); G has single widths one, pair caps two and total cap three. For a binary node use the previously proved stacking of child fibers along the pair's omitted class (initial disjoint boxes may be compressed along that axis). The strengthened inflated pair proof and total-sum proof are unchanged: along the stacked omitted axis, pair bounds either come from one child or from its corresponding G_i plus the other child's single width; for the full sum use the two child pair caps with the relevant external split classes. There is no weak unit-coordinate exception in the inflated model.

For either prime ternary type, choose coordinates x,y,z so the pair omissions are AB:x, AC:y, BC:z; I denotes a named axis/class, and G_A(x) abbreviates G_A({x}). Let a_y be the actual maximum y-coordinate of D_A, b_z the actual maximum z-coordinate of D_B, and a_x the actual max x-coordinate of D_A. (These actual widths may be less than their capacity upper w values; all proof inequalities use only the actual widths≤capacity.) Place:
- D_A unchanged;
- D_B shifted by a_x along x;
- D_C shifted by a_y along y and b_z along z.
The three boxes are pairwise disjoint by their corresponding omitted axis. Their combined coordinate maximum on each axis is at most the sum of the two relevant child widths or the third child width, whichever larger. The exact parent width recurrence in either prime template is precisely that maximum, so the width cap is preserved after all compressions.

Compress x first. At every fixed y,z fiber, A and B may stack their x heights, while C cannot share a fiber with either: C's y>a_y excludes A, and C's z>b_z excludes B. Thus D_AB in x-compressed form is the ordinary binary x-stack of A and B, a downset. C retains its y,z shifts. The next two coordinate compressions will be chosen below.

Consider first order x,y,z. After compressing y, the slices with z≤b_z are precisely the AB stack (C absent). At z>b_z, B is absent and the slice stacks A with the C slice originally shifted in y. At fixed x,y, the low segment z≤b_z is an initial interval of length L≤b_z, and the high segment z=b_z+h, h≥1 is an initial interval in h of length H, since the contributing A,C y-heights are nonincreasing in h. After final z compression, their combined height is L+H. To bound an arbitrary point p, it suffices to bound the top of its fiber, p=(x,y,L+H), since the constraints are coordinatewise monotone.

If H=0, p belongs to the binary AB x-stack and all bounds follow from its exact pair-template capacities (parent may select just A,B). If L=0, the high A,C y-stack at original z=b_z+H is no larger than the binary AC y-stack at the lower z=H, because A is a downset and C is now unshifted there. Thus in this case p is also bounded by a pair-template merger. It remains only L,H>0.

In the high fiber, either A alone contains (x,y,b_z+H), which dominates p; or the C slice alone covers y, or both contribute. If A is present at all and does not cover y, use a positive decomposition y=a+c with
    (x,a,b_z+H)∈D_A, (x,c,H)∈D_C.
If A is present and C alone could cover y, still use such a positive decomposition whenever y≥2; for y=1 the present A alone covers. Thus the high case without an A contribution can be restricted to
    (x,y,H)∈D_C.
At the last low level z=L the AB stack provides x, with decomposition x=r+s where positive r means (r,y,L)∈D_A, positive s means (s,y,L)∈D_B. A zero term simply means no such point is needed. In particular when B is present at this fiber at all, D_B contains (1,y,L). These facts refer to actual compressed child sets, not assumed full boxes.

## 4. All-one prime: fixed order gives every pair and total bound

With axes chosen by the pair omissions for all-one template, the uniform receiving classes of A,B,C respectively are z,y,x. In their all-three selected term the external masks on the three children are therefore B∪z, B∪y, B∪x for any parent B. Use order x,y,z as above.

For high split A+C positive, child pair bounds give
    G_A(z)≥x+a, G_B(y)≥w_z(B)≥L, G_C(x)≥c+H.
Their sum is x+y+L+H, the required total. For the three parent pair constraints:
- external x: all-three term w_y(A)+w_z(B)+G_C(x)≥a+L+c+H=y+z_final;
- external y: term w_x(A)+G_B(y)+w_z(C)≥x+L+H;
- external z: term G_A(z)+w_x(B)+w_y(C)≥x+a+c=x+y.

For high C alone, use low split x=r+s. If r>0, G_A(z)≥r+y; if s>0, G_B(y)≥s+L, and even if s=0 this capacity is at least w_z(B)≥L. G_C(x)≥y+H. If r=0 the A term is unnecessary; adding the other available terms in either case bounds x+y+L+H. For external x the all-three term w_y(A)+w_z(B)+G_C(x)≥y+L+H even if the A term is not needed. For external y it is w_x(A)+G_B(y)+w_z(C)≥r+s+L+H (zero r or s treated as above). External z follows directly from C's point (x,y,H) and its pair cap G_C(z), since parent can select C alone. These cover all cases, in addition to the direct dominating A case and the degenerate L/H cases. Hence all-one prime preserves the full inflated invariant with the fixed compression order.

## 5. All-two prime: adaptive order and proof for all three pair bounds

Use the all-two matrix specified in §1:
    AB=(y,z), AC=(x,z), BC=(x,y)
where entries are the classes received respectively by the first and second named child. Use the same corner placement and compress x first.

For order x,y,z, with L,H>0, the high positive A+C split is controlled by the actual binary AC cross terms:
- total: G_A(x)+G_C(z)≥(a+b_z+H)+(x+c)≥x+y+L+H;
- external x: G_A(x)+w_y(C)≥a+b_z+H+c≥y+L+H;
- external y: A's point directly gives G_A(y)≥x+b_z+H≥x+L+H;
- external z: w_y(A)+G_C(z)≥a+x+c=x+y.
The case high A alone follows by dominance as stated above.

If high C alone and B is present at the low fiber, B contains (1,y,L). The binary BC cross terms give:
- total: G_B(x)+G_C(y)≥(y+L)+(x+H);
- external x: G_B(x)+w_z(C)≥y+L+H;
- external y: w_z(B)+G_C(y)≥L+x+H;
- external z: C's point directly gives G_C(z)≥x+y.
Thus all bounds hold without requiring the low x contribution fully from B.

The only possible failure in order x,y,z is therefore high C alone and B absent low, in which case A contains (x,y,L) and C contains (x,y,H), with L≤b_z. The external y and external z bounds still hold by the same inequalities just given, using w_z(B)≥b_z≥L and C's direct pair. Total and external x also hold if G_B(x)≥y+L, by the same BC terms. Consequently **any possible failure of any bound in this order implies**
    G_B(x) < y+L ≤ G_A(x).
This is the only issue; no untested orientation assumption remains.

Interchange A and B and interchange axes y,z. The all-two template has exactly the same displayed form in these new names: A'→B' is y', B'→A' is z', and the AC/BC relations match. The corner construction after compressing x is unchanged up to naming, and the first-order proof in the new names is exactly the alternative order x,z,y in the original names. Thus any possible failure in this alternative order would imply
    G_A(x) < G_B(x).
These two strict inequalities cannot both hold. Explicit adaptive choice: if G_A(x)≤G_B(x), use x,y,z; otherwise use x,z,y. Then all three pair constraints and the total constraint hold for every parent point, together with the already established width bound. The choice depends only on exact child external-class capacities, not on an experimental scan of points.

A fixed common order cannot be silently substituted. Example children whose downsets are boxes with widths A=(1,2,1), B=(1,1,1), C=(1,2,3). These are homogeneous binary product trees with additive inflated G subset sums. Parent all-two inflated table is [6,5,5,4,5,4,2,0]. The fixed order x,y,z produces (1,2,4) of sum7, violating total6. The adaptive comparison G_A(x)=3>G_B(x)=2 chooses x,z,y and all bounds then hold. This is a real child hierarchy counter to the fixed-order packing idea, not an obstruction to the adaptive theorem.

## 6. Cubic theorem for the widened ordinary hierarchy

Starting at leaves and using binary stacking or the two prime ternary compression proofs, obtain a downset of cardinality N_inner supported inside
    {(p_0,p_1,p_2)∈Z_{≥1}³ : Σp≤G(∅)}.
Thus N_inner≤binom(G(∅),3) for every hierarchy with internal templates of size≤3. The result includes arbitrary nonuniform descendants, arbitrary repetitions of either prime, and removed/decomposed nonprime ternary templates. The global gap of §2 gives
    N_inner≤binom(K+3,3)
for its actual ordinary K. In the other direction the previous explicit binary augmented cascade realizes binom(K,3)+K−3 inner roots for every K, and is a subclass of this wider hierarchy. Hence the leading coefficient 1/6 and cubic exponent are sharp for the entire binary/ternary hierarchy:
    binom(K,3)+K−3 ≤ M_{≤3}(K) ≤ binom(K+3,3),
    M_{≤3}(K)=K³/6+O(K²).
We do not claim the earlier stronger binary O(K) gap extends through the prime ternary nodes, nor assume arbitrary tropical prime arity can be reduced to ≤3.

## 7. Complete finite widened ordinary census through K=5 (independent smaller result)

In either prime template every pair omission is distinct. For each unblocked width k the macro pair omitting k can combine, the third group must be alone. Thus w_k(parent)=max(sum of that pair's widths, third width). Each child participates in two such sums with positive other widths, so W=Σw increases strictly from any child to parent. Width≤K−2 and monotone exact capacities allow the same topological state DP used for binary trees. The separate census.js enumerates all unordered child-state pairs/triples in increasing W, applies all binary orientations and all 12 labeled prime macro matrices (6 per orbit), and keeps maximum leaves per capacity state. It checks exact ordinary K cap and updates only later W buckets. This enumerates every tree with node arity≤3, not just samples.
    K=3: 1 reachable state, maximum 1 inner leaf;
    K=4: 25 states, maximum 5;
    K=5: 213 states, maximum 12.
At K4,5 the unique best state is the same saturated table F(B)=K−|B| for proper B. These maxima equal the binary construction lower; ternary nodes produce new profiles but no larger leaf count in the completed range. K≥6 expanded census not claimed.

## 8. Exact independent controls

Run node check.js for full classification and recursive adaptive packing. It independently verifies all 102 permitted labeled sector tuples have actual integer witnesses in the finite grid. It builds 4,740 random nonuniform *mixed* hierarchies, sizes2..80, checking every internal node (154,990), including 120,380 binary, 17,368 all-one prime and 17,242 all-two prime nodes. The exact compressed sets preserve 1,149,085 lattice labels across these nodes, with 3,447,255 pair/width controls, 1,149,085 total-sum controls, 1,322,564 downward-predecessor controls and 154,990 global ordinary-gap controls. Adaptive order uses both branches; the specified fixed-order counter is independently reproduced and repaired. All geometry templates are true pair-generic tropical stocks, and arbitrary finite substitution has the preceding actual realization proof. Exact counters and canonical representative points are in control.json.
Run node census.js for independent complete K≤5 expanded DP; compare census-control.json. These finite replays support the analytic theorems but are not relied upon to establish the all-parameter adaptive proof.
