# True additive three-dimensional HJ(4,2) proper tetrahedron grid and additive locality reduction

## Exact finite result

There exist two nondegenerate rational tetrahedra A_0,...,A_3 and B_0,...,B_3 in R³ such that the entirely additive 16-point grid P_ab=A_a+B_b realizes all nine named HJ(4,2) tetrahedra as a proper family. Integer coordinates, to be divided by 1000, are

A: (150,−65,176), (1184,203,159), (1954,182,73), (2933,−156,−201).
B: (220,−95,102), (−163,1010,34), (−226,1804,62), (−36,2990,183).

All 16 sums are distinct. The four row tetrahedra have exact nonzero determinant 5,563,641 in integer coordinates, the four columns determinant 13,946,889, and the diagonal determinant 36,300,887. All 36 pairs (24 one-shared-label and 12 disjoint-label) have supplied exact integer strict separating normals. The checker independently forms the 16 sums, all nine named lines and determinants, and verifies every supplied normal's strict positive dot products on primitive cross-hull differences (336 comparisons, 414 total assertions). The row/column ordering used in the bank is four fixed-first-coordinate rows, four fixed-second-coordinate columns, then the diagonal.

This is a 3D additive sum of actual tetrahedra, NOT the forbidden exact positive homothetic planar projection model in the previous theorem. It is a new finite architecture certificate, not a lifting theorem to arbitrary higher n. The candidate arose from a numerical search with a single conflict followed by three simultaneous coordinate/normal linearized optimization steps and integer rounding at 10^-3, and is certified exclusively by the exact final data.

## General additive locality reduction at shared points

For arbitrary n and any four vectors A_i(t)∈R³ per coordinate i, form an additive word stock P_w=Σ_i A_i(w_i). For any nonempty variable mask S and digit a, define the tangent ray vectors

    G_{S,a}(t) = Σ_{i∈S} (A_i(t)−A_i(a)), t≠a.

They depend only on the mask and digit, not on fixed context. Assume each named-line tetrahedron has full volume (equivalently each of the 2^n−1 masked digit tetrahedra formed by Σ_{i∈S} A_i(t) has full volume). The proper shared-pair condition for the full HJ family is exactly the following collection of strict homogeneous cone separations.

- For each a and each two distinct nonempty masks S,T, the three vectors G_{S,a}(t) and the negatives of the three G_{T,a}(u) have a common strictly positive dot product with some normal.
- For each pair of distinct digits a,b and each ordered pair of disjoint nonempty masks S,T, the analogous normal strictly separates G_{S,a}(t) and G_{T,b}(u).

Necessity: realize the first pair at the all-a word, with the two named lines varying masks S,T and fixing all else to a. They meet only at that shared label. For the second, choose any word with digit a on S and b on T (possible exactly because disjoint), then the corresponding two named lines share that word. Their tangent cones from the common vertex have intersection only zero iff the two full tetrahedra intersect only at that vertex: if cones share any nonzero vector, sufficiently small positive multiples lie in both actual tetrahedra. Because both cones are finitely generated pointed cones, strict separation of the two signed ray lists characterizes disjointness except zero. To see the strict certificate existence, if the convex hull of the combined ray list contains zero then a nonnegative dependence either lies wholly in one pointed cone (impossible) or matches a nonzero vector across them. If not, strict separation of compact convex hull from zero gives the required common positive normal.

Sufficiency for ALL shared-label pairs: any two distinct HJ lines meeting at a word have either the same varying digit there or different digits. In the latter case their masks are disjoint. Their translated actual tetrahedral cones are exactly the same lists above. Hence every shared-label pair is proper if and only if these finite local conditions hold. This does not guarantee disjoint-label pairs proper, which must be checked or controlled separately.

The number of unique shared-cone checks is

    4 binom(2^n−1,2) + 6(3^n−2·2^n+1).

The second term counts ordered disjoint nonempty S,T for each unordered pair of alphabet digits, whose order determines which digit goes with which mask. For n=4 this is 420+300=720 local cone tests, each on six rays, instead of 3,888 actual shared-label line-pair comparisons, with only 48 real coordinate parameters for the full 256-point stock (versus 768 unrestricted). For n=3 it is 4·21+6·12=156 local tests. This is a significant structured candidate search model, not a proof that its constraints have solutions for higher n. In particular the universal quadratic bottleneck for straight-grid degeneration remains applicable when such an additive stock is approached from a proper straight grid.

## Files

- bank.json: integer A/B, exact additive sums, all named lines, determinants, 36 separating normals with strict margins.
- check.js: standalone exact verifier; node check.js [directory].
- control.json: expected replay output (414 assertions).
