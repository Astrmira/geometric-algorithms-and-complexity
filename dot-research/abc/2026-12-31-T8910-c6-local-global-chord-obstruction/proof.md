# Acyclic two-star gluing obstruction, even though each generic degree-five star is locally thickenable

**Theorem.** There is an explicit rational straight-line arrangement of a linear 4-uniform hypergraph on 28 labeled points and 9 lines in R³, whose incidence bipartite graph is a tree and maximum label degree is five. Every shared-vertex star is individually locally thickenable into full tetrahedra, with generic directions. Nevertheless no arbitrarily small perturbation of the entire arrangement gives all nine full tetrahedra with exactly their prescribed pairwise intersections. In fact an open neighborhood of this fixed arrangement contains no such realization.

This refutes the tempting general local-to-global principle that generic local positive star conditions suffice to thicken a straight-line arrangement, even for an acyclic incidence graph. It does not forbid an unrelated, far-from-this-stock embedding of the abstract hypergraph, and it does not settle HJ(4,3).

## 1. Narrow root covector stars

Use the generic moment-conic directions V_j=(1,j,j²), j=0,1,2,3,4, rooted at V_0=(1,0,0). The complete five-direction projective sector theorem (preceding packet) says root covectors (0,u,v) with second root r=−u/v strictly between 2 and 3 are impossible in any strict reciprocal tuple; the other three projective sectors are feasible. Thus every strict feasible root covector, and its closed sector limits, obeys
    |2u+5v| ≥ |v|.
This includes v=0 and boundary r=2,3. Any weak reciprocal tuple of nonzero covectors also obeys the inequality for its root: by genericity every weak tuple is a limit of strict ones (perturb any row's at most one zero evaluation to the assigned same sign, preserving every other sign). Hence weak root directions lie in the closed union of feasible-sector closures, outside the open forbidden interval.

Take M=100 and two invertible linear maps fixing e_1:
    T_1(x,y,z)=(x,z−5y/2,y/200),
    T_2(x,y,z)=(x,y/200,z−5y/2).
Their inverse-transpose maps on root covectors are respectively
    (0,u,v) ↦ (0,v,100(2u+5v)),
    (0,u,v) ↦ (0,100(2u+5v),v).
Strict and weak sign feasibility is invariant under an invertible linear change of vectors with the inverse-transpose action on covectors, and under positive independent rescaling of each direction. Accordingly use direction sets W_{i,0}=e_1 and W_{i,j}=200T_i V_j for j=1,…,4, namely
    W_{1,j}=(200,200j²−500j,j);
    W_{2,j}=(200,j,200j²−500j).
Every generic weak admissible root covector ℓ' at star 1 satisfies |ℓ'_y|≤|ℓ'_z|/100, and at star 2 satisfies |ℓ'_z|≤|ℓ'_y|/100.

In the geometric necessity lemma, a transverse root chord-deviation unit limit q=(0,q_y,q_z) gives root covector q×e_1=(0,q_z,−q_y). Thus the allowed limiting transverse root deviations obey
    star 1: |q_z| ≤ |q_y|/100;
    star 2: |q_y| ≤ |q_z|/100.
These are narrow unoriented double cones around perpendicular axes, not merely constraints on signs of one selected first-order curvature. The exact checker independently enumerates all eight oriented strict root sectors in each transformed star, verifies six are positive, and verifies both boundary rays of each positive sector satisfy its displayed narrow inequality with the same dominant-coordinate sign. It also constructs full rational tetrahedra for each star, independently.

## 2. Global straight stock

The root line has vertices p_0=(0,0,0), p_1=(1,0,0), p_2=(2,0,0), p_3=(3,0,0). At p_i for i=1,2 attach four additional lines with labels
    p_i + s W_{i,j},   s∈{−η,0,η,2η},  η=1/100000, j=1,…,4,
where the s=0 label is p_i. Each is a four-point line, with the shared label strictly internal. The two distinct stars lie in disjoint short longitudinal intervals near p_1 and p_2, because each extra direction has first coordinate 200. Within a star every direction is distinct and nonparallel (indeed generic), so two line segments intersect precisely at their prescribed common p_i; each extra line intersects the root line exactly there. Across stars the extra line segments are longitudinally disjoint. Thus all pairwise intersections of this degenerate straight stock are already exactly correct.

The hypergraph consists of one root edge plus eight extra edges, four root labels and three new private labels for every extra edge, giving 28 distinct labels. There are exactly two labels of degree five; every other label has degree one. The incidence graph is connected with 37 nodes (28 labels+9 hyperedges) and 36 edges, hence a tree. At both shared labels the five directions are generic, so individually thickenable by the conic theorem, even with their actual distinct straddling parameters. No shared label belongs to another star. This establishes the promised strongest local and incidence hypotheses.

## 3. Two internal chord identities

Suppose a sequence of full valid global perturbations converges to the fixed stock. Write A_0,…,A_3 for its actual four root tetrahedral points and x_i=e_1·A_i; sufficiently near the stock they are ordered x_0<x_1<x_2<x_3.

For i=1,2 let H_i be the displacement from A_i to the unique strict convex combination of A_0,A_3 whose longitudinal x equals x_i. Let C_1 similarly be the deviation to the chord of A_0,A_2 and C_2 to the chord of A_1,A_3 at their respective longitudinal coordinate. Each deviation lies in e_1^⊥, and is nonzero because a full tetrahedron has no collinear triple. Let
    λ=(x_1−x_0)/(x_2−x_0),   μ=(x_3−x_2)/(x_3−x_1).
By affine interpolation on the full endpoint chord,
    H_1=C_1+λ H_2,    H_2=C_2+μ H_1,
or
    C_1=H_1−λ H_2,    C_2=H_2−μ H_1.
For instance the full-chord point at x_1 is the interpolation of A_0 and the full-chord point at x_2=A_2+H_2, in proportion λ, giving the first identity. These identities are exact for arbitrary actual perturbed coordinates, not Taylor approximations. As the stock converges, λ,μ both tend to 1/2; in particular eventually each is ≥1/3.

## 4. Strong arbitrary-order obstruction

Take a common subsequence of the four normalized nonzero root chord deviations, the normalized transverse deviations of one chosen straddling chord of each of the eight extra lines, and every normalized strict pair separator through its shared point in the perturbed stars. These have compact unit-vector limits. Existence of strict separators follows from pointed simplex tangent cones intersecting trivially, as proved in the earlier local-star theorem. For each root/other pair the strict separator inequality on the root side holds for every strict convex combination of exclusive root labels, thus holds for *both* chosen root chords through that shared p_i. In the limit the separator annihilates both original directions by their straddlers, and the root chord covector q×e_1, together with the other chord covectors, obeys the weak reciprocal sign criterion. This works separately for either H_i or C_i, with the same other-line covectors and separator limits. Each root limit is a unit transverse direction; all weak zero-boundary cases were included in Section 1.

It follows that for sufficiently far along the subsequence, with δ=1/10 (strictly wider than the limiting 1/100), both H_1,C_1 obey |z|≤δ|y| and both H_2,C_2 obey |y|≤δ|z|. Put A=|H_{1,y}| and B=|H_{2,z}|; both are strictly positive because those nonzero vectors lie in their cones.

Using the first chord identity,
    λ B ≤ |H_{1,z}|+|C_{1,z}|
         ≤ δ A+δ|C_{1,y}|
         ≤ δ A+δ(A+λ|H_{2,y}|)
         ≤ 2δ A+λδ² B.
Similarly the second gives μ A≤2δ B+μδ² A. Therefore
    λ(1−δ²)B≤2δ A,   μ(1−δ²)A≤2δ B.
Multiply and divide by A B>0:
    λμ(1−δ²)²≤4δ².
But λ,μ≥1/3 and δ=1/10 give left at least 9801/90000, while right is 3600/90000. Contradiction. Thus no such sequence exists; some open neighborhood of the global straight stock admits no valid simultaneous thickening. Nothing assumes a common perturbation scale, differentiability, or nonzero first-order chord defects.

## 5. Significance and exact controls

This is a genuine nonlocal metric/curvature coupling between two independently feasible stars: the longer straddling chords force consistency along their shared line. The obstruction persists on an incidence tree, so cycle-only gluing conditions are insufficient. It does not establish a lower degree threshold for abstract hypergraph geometric embeddings. A natural future question is a higher-order chord compatibility framework for a general straight hypergraph, perhaps involving interval-valued transverse cone intersection and global stress certificates; this is separate from the proven local O(m² log m) algorithm.

Run `node check.mjs`. It verifies 1139 exact BigInt assertions: both transformed generic five stars, the root-sector boundary cones by the prior exact 2-SAT chart solver, ten full independently thickenable rational tetrahedra with all twenty local strict transformed separator certificates, the 28-point fixed straight bank and all prescribed incidences, and the rational inequality contradiction. Local controls use the standard conic construction with actual straddling parameters before applying invertible T_i; their explicitly transformed coordinates and pair separator normals are verified. The fixed bank coordinates scale by fixedDen, each local bank by localDen, all in result.json. The two local controls are independent copies of the root line, not a false simultaneous realization.
