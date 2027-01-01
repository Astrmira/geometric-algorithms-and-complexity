# Exact necessary CNF for T(6;3,3,1)≤20: discovery protocol (no closure yet)

Goal: exclude 21 actual planar GP points with first and swapped-direction cups at most3 edges, common negative-slope cup≤1, largest convex subset≤6. Any larger counterexample can be restricted to 21. This is a central two-direction sector subproblem, not unrestricted ES.

## Variables and necessity

Labels i∈[0,n) are strict x order. Boolean Y_ij (i<j) is y_i<y_j; O_ijk (i<j<k) is positive orientation, hence a three-point cup. Clauses forbid the two directed cycles on each triple of Y comparisons: if Y_ij,Y_jk true then Y_ik true, and if both false then Y_ik false. The pair-comparison relation is a transitive tournament, so it is a strict total y order.

For every quadruple x_0<x_1<x_2<x_3, let f be the unique degree≤3 interpolation polynomial through the y coordinates. For any triple, its second divided difference is A(x_i+x_j+x_k)+B where A,B are the cubic and quadratic coefficients. Its sign is orientation for increasing x because denominators are positive. The four increasing triple sums in lex order are strictly increasing, so the orientation signs change at most once. Equivalently forbid both alternating patterns on each of the four choices of three of these four signs. This is a self-contained actual geometry constraint; no assumption that all satisfying signs are stretchable.

If O_ijk is positive, the second edge must be B (Y_jk true): if second edge is C (negative slope), the first must also be negative to yield a cup, which would violate d≤1. If first edge C and second B, their slopes strictly increase and O_ijk must be positive. The two clauses O⇒Y_jk and (¬Y_ij∧Y_jk)⇒O encode exactly these necessary implications.

Auxiliary cout_i is equivalent to presence of any outgoing C edge from i, through implications ¬Y_ij⇒cout_i for all j>i and cout_i⇒∨_(j>i)¬Y_ij (empty disjunction false).

## Directional constraints

First-direction cup length four (five selected labels) is forbidden by requiring some of its three consecutive triple orientations negative.

A swapped-coordinate cup traverses increasing old y. Its negative-slope edges are reversed original C edges; its positive-slope edges are original B edges. Negative edges occur before positive in a cup. There cannot be two consecutive negative edges: reversing the order and swapping axes changes orientation twice, so those three old labels would be a positive cup with both C edges, forbidden. Thus a length-four swapped cup is either:
- four B edges with all three original triple orientations negative (positive cap in original coordinates); or
- one initial reversed C edge q→p (old p<q, y_p>y_q), then a three-edge all-B original cap starting p. In this case the original cap slopes decrease positively, so their reciprocals strictly increase after the initial negative swapped edge. Conversely each such pair gives a real swapped cup of length four.

For each x-ordered five-set, forbid all its B edges plus all its cap signs. For each x-ordered four-set with all B edges and cap signs, forbid cout at the first label. The C witness is distinct from the increasing-y cap chain automatically. These clauses do not assume a particular y permutation.

## Convex size

Use four sets of auxiliary Boolean flags u2_ij,u3_ij,c4_ij,c5_ij. Every actual two- or three-edge cup with endpoints i,j implies its corresponding flag; every actual four- or five-edge cap implies its flag. These are one-way witness implications enumerating all increasing subsets of the indicated sizes. They can be assigned their actual threshold truth values, and no use of reverse implications is needed. Every six-edge cap is forbidden by its consecutive signs.

For each endpoint pair, forbid u2+c5 and u3+c4 simultaneously. A convex seven-set has common x-extreme endpoints, a lower cup and an upper cap with edge counts summing seven. The lower has at most three edges. If it has one, upper has six (forbidden); if two or three, the two rank flags conflict. Strict lower chain points lie below the endpoint chord and upper above; any such common-endpoint cup/cap pair indeed forms convex vertices when unioned. Thus these clauses are satisfied by every actual stock that has no convex seven-set, and reject any abstract sign assignment containing the corresponding witnesses. Larger convex sets contain seven convex points.

The optional independently redundant convex4 flags use the signed affine dependence of four planar GP homogeneous point vectors. Its cofactor signs alternate from the four orientation determinants, with product equal the product of the four orientations. The dependence has both signs; its sign split is 2+2 exactly for convex4, otherwise 1+3. Under the at-most-one-change property, the product positive iff the first two signs agree and last two signs agree. A finite subset with ≥4 points is convex iff all quadruples are convex (a nonextreme point lies inside a triangle of other points by planar Carathéodory; GP excludes an edge). Thus an optional clause for every seven-set forbids all its quadruple flags true. Actual rank assignment is never excluded by these optional constraints.

Optional y-order signotope clauses apply the same cubic interpolation proof to the coordinates interchanged: for any four labels in their old-y order, the original determinant sign differs by a common overall minus under axis swap, irrelevant to the alternating test. Every one of the 24 orderings is guarded by its three adjacent y-order literals (transitivity guarantees that is the order); forbid alternation on the accordingly permuted/sign-adjusted O triple positions.

Optional rank-three oriented-matroid Grassmann-Plücker relations impose the usual determinant identity for common label p and four other distinct labels a,b,c,d:
[Pab][Pcd]−[Pac][Pbd]+[Pad][Pbc]=0,
where brackets are affine homogeneous 3×3 determinants. It follows directly by taking p as origin and expanding the signed 2×2 determinants. All products nonzero by GP, so their three indicated signs cannot all coincide. Every forbidden assignment of the six orientation signs is excluded by a six-literal clause.

Thus every real counterexample determines a satisfying assignment of any chosen formula variant. An independently certified UNSAT result is a rigorous finite theorem. SAT means only the necessary relaxation is satisfiable, not a real counterexample. No closure is claimed in this packet.

## Deterministic generation and control

Base n=21: 2401 variables, 298742 clauses, DIMACS SHA256 c38a7c1589568efbac71d885404548d24d59822837976f6649a7e0b626654aae. Exact group clause counts are in manifest.json. The independent 20-point actual sharp control (two positive blocks with all cross C, layered theorem) uses slope-event DP rather than encoded path witnesses to assign flags, and evaluates every base clause: PASS 2110 vars,217532 clauses, actual largest convex 6. This ensures the upper-target relaxation has not accidentally killed the known lower construction.

The base CaDiCaL3.0 proof-producing solve and a stronger y-order variant discovery are running separately. Until a full proof checker passes, no UNSAT log or partial trace is claimed.
