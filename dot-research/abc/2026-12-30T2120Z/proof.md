# Two exact noncyclic convex-position 3D ball stocks with eight excess true triples

These are finite positive controls, independent of the alternating cyclic construction. They do not decide the unrestricted order-three asymptotic coefficient or H(16,3).

Start from stereographic rational unit directions with homogeneous rows
\[
U_i=(c_i,2a_i D,2b_i D,a_i^2+b_i^2-D^2),\quad
c_i=a_i^2+b_i^2+D^2,\quad D=10^8,
\]
and integer weights w_i. Literal a_i,b_i,w_i are in input.json. Let M=max(2,max_i c_i,max_i|c_iw_i|), E=10^5 M^6, L=lcm_i c_i. The exactly realized integer coordinates are
\[
P_i=(U_{i,1},U_{i,2},U_{i,3}) (L/c_i)(E+w_i).
\]
This is scaled rational radial perturbation of the sphere. In the homogeneous sphere lift, subtract the constant column from the squared-norm column and divide by positive 2/E; the affine and weighted lifts then converge to (1,u_i,w_i) as E increases. Here the chosen finite E is independently validated by all affine and lifted signs rather than relying on an asymptotic argument.

For both stocks the raw affine configuration is GP and all n points remain on its convex hull. A 3D cyclic order type has two universal hull vertices, which is absent in both. The exact Delaunay pair and triple counts are:

| n | true pairs | true triples | Delaunay tetrahedra | missing pairs R | strong missing pairs | unlocker sum | excess over (n−2)² |
|---|---|---|---|---|---|---|---|
| 15 | 97 | 177 | 70 | 8 | 8 | 24 | 8 |
| 12 | 54 | 108 | 33 | 12 | 9 | 32 | 8 |

A pair is strong precisely if its unique five-site forbidden pattern has it on the selected side; its complementary triple consists of three independent possible single deletions restoring the pair. The 15-stock has eight unique-blocker missing pairs and no other missing pair. For the 12-stock the remaining three nonedges have unlocker counts 2,2,1. Thus the difference from the cyclic bound is not an artifact of a weighted nonball model. The 12-stock reaches the previously proved cyclic-class upper excess n−4 despite being noncyclic; the 15-stock has eight simultaneous independent bipyramid flips.

Full proof of exact catalogue is by two independent enumerations. First, use integer Bareiss for every affine and weighted/physical lifted determinant. For each four-contact tuple, independently derive weighted and physical sphere power signs via two Cramer solves. Every four-contact monic sphere and every desired subset of its four contact sites gives a strict realization after a sufficiently small affine score perturbation; explicit integer multipliers are computed and every resulting sign is tested. Conversely every strict sphere trace has a contact vertex in the closure of its parameter polyhedron: all normals span R^4, so this polyhedron has no lines, and its vertices have exactly four contacts by GP. The second path constructs all five-site forbidden patterns directly by determinant and raw affine circuit cofactors and tests every triple/four against all corresponding constraints (the fixed-dimension Helly characterization).

The standalone replay checks the literal coordinates computed above, all affine and lifted determinant signs, 14,880 zero contacts, 18,975 paired physical/weighted strict power signs, 285 distinct explicit strict sphere witnesses, 3,951 all-site witness memberships, and independently the full Helly trace catalogue for each stock. The input includes the literal list of nonedges and blockers. The finite weight search that found the examples used 600 exact-weight lines per bank (1,537,670 and 423,700 distinct event groups), but the counts guaranteed here are the exact certificate of the two selected stocks; the replay need not redo the search. The phrase “nonregular-family-n12” names the affine pool, not a claim that its displayed actual Delaunay triangulation is nonregular (it obviously is regular).
