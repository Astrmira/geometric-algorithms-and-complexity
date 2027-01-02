# Complete compatible triple relations: box-exact compression, Cartesian ampleness, and strong set-valued Ferrers constraints

## 1. Common-center tropical events and arbitrary block groups

Use the actual critical arc wedges in the score plane, with max-plus projective coordinates T_(r+1)−T_r=t_r. An arc of role r with input score a and output score b is active exactly on the closed wedge

    T_(r+1) <= T_r+a,   T_(r+1) <= T_(r+2)−b.

Each role has a fixed center coordinate r+1. We may arbitrarily restrict the finite alphabet of original arcs in each role and/or partition the retained labels into nonempty blocks. Give one block the event that SOME member arc of this block is active. This is a finite union of wedges with the same role center. It is an existential event, NOT a claim that all member arcs are active.

If cuts X and Y are tropically combined by coordinatewise maximum after common scalar shifts, any event of a role at the cut winning that role's center remains true (if tied, events from both cuts remain true). Indeed all other coordinates in the maximum are at least those of the winning shifted cut, so its chosen witness wedge is preserved. This also holds for a finite number of cuts.

The compatible relation T on the grouped alphabets consists exactly of block triples whose three events share an actual cut. Equivalently it is the ordinary existential projection of the original arc-triple relation under those three partitions, because one may choose a witness member of each active block at that shared cut.

A stronger fact: if A0×A1×A2 is a complete combinatorial subbox of T on these grouped alphabets, ALL block events chosen in all three A_r have a single common actual cut. To see it, first fix one event of role1 and one of role2. For each selected role0 event there is a shared cut for these three. Normalize all these cuts by setting the role0 center coordinate to zero, and take the coordinatewise maximum. All selected role0 events survive because their common center ties; each of the other fixed events survives because every input cut satisfies it and its winner is one of those cuts. We have a cut with all desired role0 events and the two fixed others. Now fix a role2 event; for each selected role1 event the preceding operation supplies a cut satisfying all role0 events, that role1 event, and the fixed role2 event. Normalize the role1 center and take their maximum, preserving all prior role0 and fixed role2 events (common to every input) and all role1 events by tie. Finally repeat over all selected role2 events with the two other full sets common. This produces the claimed single cut. No unchosen block members are imposed: at the resulting cut choose any active member of each selected block to obtain an actual complete subbox of the original arc relation.

This establishes in particular that the original relation is AMPLE in the precise Cartesian-product sense of Chepoi and Maat, Ample sets in Cartesian products, arXiv:2607.04014v1 (4 July 2026), https://arxiv.org/abs/2607.04014: whenever a product of partitions is shattered (every product of blocks has an original triple), a copy exists (select one original arc per block and ALL combinations are in the original relation). The same result applies to any induced restriction and to any already grouped relation. We proved the applicability directly; the cited general ampleness theory is not our invention.

## 2. Exact size body and coordinate compression

At each cut, count the active grouped events in each role, giving integer capacities L'_r. The preceding center-winner law shows all positive threshold loci for these grouped capacities are max-plus tropically convex, compact finite polyhedral (bounded by original eligible root ranges), and contractible when nonempty. The same is true of every triple-event intersection. Euler integration of the product of capacities by the two expansions (threshold layer cake and product of event indicators) gives

    |T| = |D|,

where D consists of positive integer degree tuples achieved by the grouped capacities at some actual cut. By Section 1 this is EXACTLY the set of all size tuples (|A0|,|A1|,|A2|) of complete combinatorial subboxes of T. This statement holds for every grouped or induced restricted relation. If a role alphabet becomes empty, all sets are empty and the statements are immediate.

Choose any total order of the categorical arc labels in each coordinate (relabel as positive indices). A coordinate compression replaces each fiber, holding the other two coordinate labels fixed, by its initial segment of the same cardinality. It preserves |T|. If T contained a full subbox A0×A1×A2 of sizes k0,k1,k2, then compression along coordinate r preserves a complete subbox of the same sizes: every relevant fiber over the fixed other-coordinate subset has at least k_r elements, hence its compressed fiber contains the SAME first k_r labels, while the other factor sets are unchanged. Therefore every original subbox size tuple survives each successive compression.

A previously compressed coordinate remains initial-segment downclosed after compressing another coordinate. Indeed for fixed values of all still other coordinates, the fibers in the second coordinate over successive values of the first compressed coordinate are nested by prior downclosure, so their cardinalities are nonincreasing. Replacing those fibers by prefix sets preserves that nesting. After compressing all three coordinates once, in ANY order, the resulting subset is a downset of positive coordinate indices. It contains every original subbox size tuple because a full subbox with k_r distinct coordinate values in a downset forces its initial k0×k1×k2 box. Hence it contains D. But its cardinality is |T|=|D|, so it equals D exactly. This establishes order-independent complete coordinate compression to the genuine degree body.

## 3. Every threshold layer of every complete fixed-pair fiber matrix is Ferrers

Fix role0, and index rows and columns by role1 and role2 labels. Define

    H(y,z)=#{role0 labels e such that (e,y,z)∈T}.

This uses the FULL compatible third-coordinate fiber of every pair. After first compressing role0, its layer k is the binary relation G_k={(y,z):H(y,z)>=k}. Compressing the other two coordinates acts separately on each such layer. Since either remaining order produces the same final D, the two binary compressions of G_k in opposite orders produce the same Ferrers diagram.

A short elementary criterion proves G_k itself is a Ferrers graph up to row/column permutations: the two compression results encode respectively the sorted row-degree sequence and the conjugate of the sorted column-degree sequence. Equality of the two diagrams means these sequences are conjugate. Order rows by nonincreasing degree. For every prefix of p rows, its total number of edges equals the sum over columns of min(p,column degree), by conjugacy. Each column separately has at most that many neighbors in the prefix, so all these upper bounds must be attained. Varying p forces each column's neighbors to be exactly the initial prefix of length its degree. Thus all column neighborhoods, and consequently all row neighborhoods, are nested.

Equivalently no 2×2 submatrix of H has simultaneously both diagonal entries at least k and both off-diagonal entries below k, or vice versa. This holds for every k, and for every induced restriction of the third-coordinate arc alphabet. Different thresholds can require different row orders; no single common row order for all thresholds is claimed.

## 4. Arbitrary weighted fiber tests and a two-parameter convex-combination certificate

The same construction allows arbitrary NONNEGATIVE weights on the third-coordinate labels. For integer weights, replace each label by that many distinct copies of its identical wedge event (delete zero weights), preserving the grouped event geometry. The preceding argument applies to the duplicated alphabet, and its H-count is exactly the weighted sum of original selected fiber labels. For rational weights multiply by a common denominator; for real nonnegative weights, any strictly forbidden two-diagonal-versus-two-off-diagonal gap would persist under sufficiently close rational nonnegative approximation. Thus for every real nonnegative weight vector λ on the role0 alphabet, and every fixed 2×2 of pair fibers with associated original label sets

    A=F(y1,z1), B=F(y1,z2),
    C=F(y2,z1), D=F(y2,z2),

we obtain

    min(λ(A),λ(D)) <= max(λ(B),λ(C)),

and the reverse-diagonal inequality with the pairs exchanged. This is more than the unweighted full-fiber rank matrix property.

By the finite-dimensional separating-hyperplane theorem this inequality is equivalent to existence of p,q∈[0,1] such that the following holds pointwise on actual role0 arc labels:

    p1_A+(1−p)1_D <= q1_B+(1−q)1_C.

For rigor: consider the four incidence difference vectors 1_A−1_B,1_A−1_C,1_D−1_B,1_D−1_C. If their compact convex hull has no point in the closed negative orthant, strong separation gives a nonnegative linear functional λ taking strictly positive values on all four (nonnegativity is necessary to have finite upper bound on that orthant). This contradicts the displayed weighted inequality. Therefore a convex combination is coordinatewise <=0; let its total A coefficient be p and total B coefficient be q to obtain the claim. Conversely the convex-combination inequality immediately implies the weighted min-max inequality. A symmetric argument applies with the off-diagonal pair on the left.

Because all incidence bits are zero or one, the feasible region of (p,q) is defined by the unit square and only lines among p=0,1, q=0,1, p=q and p+q=1 (some conditions are redundant or impossible constants). Thus if nonempty it has a vertex at a unit-square corner or at (1/2,1/2). This yields a finite exact convex-combination certificate, not an arbitrary real approximation.

## 5. Arbitrary grouping strengthens this to a genuine set-inclusion law

In fact for every such 2×2 of actual fiber LABEL SETS at least one of

    A⊆B, A⊆C, D⊆B, D⊆C

must hold. And symmetrically at least one of B⊆A, B⊆D, C⊆A, C⊆D must hold.

Proof the first. If none of the four inclusions holds, the convex-combination solution of Section 4 cannot be a corner and so the half-average solution must satisfy

    1_A+1_D <= 1_B+1_C

on every arc label. Then choose witnesses in A\B and A\C, and in D\B and D\C. By the half-average inequality the first and third witnesses belong to C\B, and the second and fourth to B\C. Moreover the witnesses of A and D in either of those categories must be distinct (they cannot belong to both A,D if one off-diagonal bit is missing). Restrict the role0 alphabet to these four witnesses and group them into the two blocks B\C and C\B. Then each diagonal fiber hits both blocks, and each off-diagonal fiber hits only one. Its grouped 2×2 fiber count matrix is exactly [[2,1],[1,2]], whose threshold-two graph is non-Ferrers, contradicting Sections 1-3 for the grouped relation. Thus some diagonal-to-off inclusion holds. Reverse the diagonal pair for the other assertion.

This exact set-valued local constraint applies to the actual complete compatible arc relation with every role restriction. It does not state that all four sets can be simultaneously nested or that there is one global monotone ordering of the three alphabets.

## 6. Hamming connectivity and exact arc-alphabet lower bounds

Every positive original critical arc e_r occurs in some compatible triple. Write its input/output pair as a,b. The cut with those two stages a,b and third score −a−b is actual. Its in-root has actual output <=b and hence its third score >=cut's third score, with input stage a; it witnesses eligibility in the preceding role. Its out-root has actual input >=a and hence third score <=cut's third score, with output stage b; it witnesses the following role. Both are actual positive-capacity witnesses in the opposite roles for unit stocks, so choose a positive active arc in each. The three arcs are compatible at that cut.

For a unit stock, the finite compact cut boxes B_t of all compatible triples cover the positive cut locus Ω_111, which is tropically convex and connected by the previous theorem. Hence their nonempty intersection graph is connected (otherwise two disjoint finite unions of closed compact sets disconnect the locus). Whenever two boxes meet, at their common cut their selected arcs in each role are all active, so EVERY mixed Cartesian combination of their arc coordinates is a genuine slot. Thus the Hamming graph of T is connected under one-coordinate changes.

In fact choose cuts X,Y witnessing any two compatible triples. Vary the relative scalar shift in coordinatewise max(X+λ,Y) continuously from large positive to large negative. Each coordinate center switches winner once; before/after its switch the corresponding initial/final selected arc remains active by the winner law. At ties both are preserved, so ties in several centers can be switched one by one. This gives a Hamming geodesic changing each differing coordinate once, even for grouped event relations.

Let g_r be the number of unit critical arcs in role r. All g_r values appear in T. In a spanning tree of the Hamming graph, projecting to each coordinate shows that at least g_r−1 edges change that coordinate, since only such edges connect its distinct values. Each tree edge changes just one coordinate. Therefore

    V=|T| >= g0+g1+g2−2.

The same argument applies to the subfamily of pure opposite-maximal loop triples, keeping only the arcs (x,x) with x∈M_r. It also covers the same positive cut locus, because any eligible root in a role is F-dominated by a maximal root, which is still eligible. Every retained maximal root loop appears at its own cut with maximal dominators in both other roles. Hence the pure-maximal-loop triple count satisfies

    |T_M| >= |M0|+|M1|+|M2|−2.

No final root count is claimed from these bounds: many actual core roots are not critical endpoints, and pure-maximal-loop slots alone may be fewer than the number of exterior labels.

## 7. Exact controls

An initial checker tests full unit threshold fiber layers on 5,000 actual stocks, 46,663 thresholds and 213,874 row-pair comparisons, all Ferrers.

The main checker constructs 500 actual unit stocks (3,491 roots, 8,720 genuine compatible original slots) and independently enumerates actual cut arrangement cells. It tests 4,000 random induced restrictions/coarsenings. Their actual grouped capacities' degree size sets agree exactly with the existentially projected relation cardinalities and with all six compression orders (24,000 checks), including 2,062 full-product shattering cases where one actual cut supports all blocks. It also verifies weighted thresholds with random nonnegative integer arc weights: 66,893 threshold layers and 235,548 row-pair tests; the strong set-valued 2×2 inclusion law on 18,179 actual fiber squares; and 1,000 Hamming connectivity/alphabet-span checks for full and pure-max relations. All pass. The general proof does not rely on those finite distributions.

The direct root-count inequality remains open. These results isolate a strong multi-valued ample-set structure in the COMPLETE geometric arc relation; arbitrary chosen subfamilies of compatible triples need not enjoy it.
