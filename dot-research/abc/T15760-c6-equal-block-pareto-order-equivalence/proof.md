# C6: equal-block simplex-arm convex realization by Pareto-order profiles; full two-block capacity for every block size≥3

## The general actual equivalence

Let m≥2 and k≥1 be integers and d=mk. Take d core labels T, intended as the strict simplex facet of a true convex d-polytope. Each arm i has a prescribed partition P_i of T into k blocks of size m, and a disjoint outside atom X_i of m labels, all arms disjoint from the core and from one another. Mark the core T and every d-label set (T minus S) union X_i, where S is a block of P_i. The selected marked facets have the following exact characterization:

**There is an actual strict convex realization if and only if there exist d total orders of the arms, one for each coordinate of T, such that for every arm i, every block S∈P_i, and every other arm j, there is at least one coordinate a∈S in whose order i precedes j.** When this holds there is an explicit rational actual convex realization. This is not an asserted inscribed/Delaunay equivalence.

In the pair case m=2, the reverse condition from arm j and the balance of 2k coordinates force the matching-pair comparisons exactly opposite as proved in the preceding packet. For m≥3 the correct requirement here is Pareto non-domination on each block, not opposite pair comparisons. This distinction is essential.

### Proof of necessity

Take affine barycentric-height coordinates (u_1,...,u_d,w) as in the previous matching equivalence: Σu=1, the core points are the barycentric unit vectors at w=0, all other vertices have w>0 within the supporting halfspace. Choose one representative x_i∈X_i and v_i=u(x_i)/w(x_i). Each marked facet (T\S)∪X_i has a strict supporting affine form supported on the omitted core labels:
 f(u,w)=Σ_(a∈S) c_a u_a+bw, every c_a>0.
It vanishes at x_i and is strictly positive at x_j for all j≠i. Division by positive heights yields the strict preference Σ c_a v_(i,a)<Σ c_a v_(j,a), hence at least one coordinate a∈S has v_(i,a)<v_(j,a). In this general block size ties may occur in some coordinate comparisons. Perturb the finitely many numerical v_i vectors slightly and generically, keeping all these finitely many strict support-preference inequalities; this achieves all distinct values in each coordinate and gives the stated total orders. This perturbation is only in the derived vectors (it is not an additional geometric hypothesis).

### Explicit rational sufficiency with full-rank atoms

Let r_a(i) be the rank of arm i at core coordinate a, counted from 0. Take C=m+1>m and v_(i,a)=C^{r_a(i)}. For each block S of i set
 F_i,S(v)=Σ_(a∈S) C^{−r_a(i)} v_a.
On its own vector v_i the value is m. For any j≠i, the order condition on S makes at least one summand on v_j at least C, and all others positive; thus F_i,S(v_j)>m+1. This uniform preference gap is strictly positive.

In each of the disjoint m-coordinate blocks S={a_0,...,a_(m−1)} of arm i, write c_a=C^{−r_a(i)}. For each l=1,...,m−1 choose an m-coordinate vector with value c_(a_l) at the pivot a_0, value −c_(a_0) at a_l, zero at all other coordinates. These m−1 vectors are a basis of the kernel of the positive form F_i,S restricted to its block. Assemble their respective blockwise copies into d-coordinate vectors z_i^l. Because the blocks partition T, each assembled vector annihilates every F_i,S, its restriction to each S is the intended independent kernel vector, and all coordinate absolute values ≤1.

Use the following m raw homogeneous atom vectors:
 [v_i,1], [v_i+ε z_i^1,1], ..., [v_i+ε z_i^(m−1),1],
with ε=1/(2m). The d core coordinates of each are strictly positive; normalize each row by the sum of its first d entries to obtain the affine chart Σu=1 and w>0. All entries are rational.

An exposed support for the marked facet associated to S is F_i,S(u)−m w. It vanishes on exactly its own m atom points and the included core labels T\S. It is strictly positive on the m omitted core points by positivity of its coefficients, and strictly positive on every other atom label, since an ε-perturbation of its m coordinate arguments changes the score by at most mε=1/2, while its original preference gap exceeds 1. Positive homogeneous normalization preserves signs. The d indicated contact rows are independent: in the quotient by the independent span of the d−m homogeneous included core rows, the m atom rows have last coordinate 1 and differences of their first m coordinates given by the m−1 independent restrictions ε z_i^l|S. Hence each marked face is a genuine simplex facet. The core itself is strictly supported by w=0, the hull is full-dimensional, and all labels are actual extreme points because each belongs to at least one marked simplex facet. All endpoints are distinct by their own block ranks and cross-arm strict separation. This is an explicit actual convex rational construction, with no unverified orientation or numerical limits.

If full simplicial general position is wanted, sufficiently small generic rational perturbations of the entire finite stock preserve all strict marked facet signs and ranks; density of rational points and the finite nonzero basis-polynomial conditions suffice. This does not presume any higher-dimensional common sphere.

## Exact complete capacity when k=2 and m≥3

Take all unordered partitions of a 2m-label core into two equal m-element blocks. For m≥3 the entire set of binom(2m,m)/2 distinct partitions is compatible and hence simultaneously convex realizable in the preceding arm model. Thus this is its exact distinct-type capacity, and **the degree-two factorial obstruction is special to pairs**: for m=2,k=2 capacity is exactly two of the three possible matchings, whereas already m=3,k=2 all ten distinct partitions are compatible.

Proof: fix a partition A|B with |A|=|B|=m, and denote its one arm by p. Every other equal-block partition has two blocks both meeting both A and B: if one entire m-block were contained in either side it would equal that side and give the original partition. Call all these other arms ordinary. Choose one arbitrary total order of the ordinary arms; use it for every coordinate of A and its reverse for every coordinate of B. For any two ordinary arms, every block of the first arm contains a coordinate in each side, and one of the two orders favors that arm. Thus all their required comparisons hold.

Now fix one a0∈A and one b0∈B. Place the distinguished arm p first in the two coordinate orders a0,b0 and last in every other coordinate order, retaining all ordinary arms' relative orders. Each of p's own blocks contains one of its first coordinates, so it wins a comparison to any ordinary arm in every block. Conversely any ordinary block has m≥3 coordinates, so contains at least one coordinate outside the two-element set {a0,b0}; in that coordinate all ordinary arms precede p. Thus every ordinary arm satisfies its condition against p in each of its blocks. This gives the complete compatibility as claimed. Applying the explicit rational geometric construction realizes all these arms simultaneously on the same true core simplex facet.

This is a sharp block-size transition, not just a weakening of the prior perfect-matching theorem. The capacity grows from the pair model's strict factorial limit to the full multinomial family in this two-block slice. The comparison-balance argument of the previous theorem fails for a precise reason: with blocks of size ≥3 one can reserve separate coordinates to win against a special opponent while retaining an independent coordinate to beat it back, whereas a pair has no spare coordinate.

## Exact controls

The standalone checker generates all ten distinct equal partitions for m=3,k=2 (d=6), all 35 for m=4,k=2 (d=8), and all 126 for m=5,k=2 (d=10). Their actual coordinate total orders are constructed exactly as in the proof. It verifies all per-block required comparisons. For the first two cases it additionally constructs the explicit rational convex facet families as homogeneous integer rows. It independently verifies the literal support forms and actual nonzero homogeneous facet/outsider determinants for every marked facet in those two concrete geometry stocks. The first case has 36 vertices and 21 marked facets; the second has 148 vertices and 71 marks. The m=5 control verifies the order condition without redundantly expanding the much larger explicitly proved geometric bank. None of these counts depends on numerical optimization or catalogue enumeration.

## Open extension (separate conjectural direction)

For k≥3 and m≥3 the exact maximum compatible equal-block partition family remains open in this packet. One natural ambitious conjecture is that once blocks have ≥3 labels, the complete family of equal-block partitions might be compatible for every fixed k, a qualitative transition from the exact factorial rigidity of matching blocks. Its extreme endpoint would mean all (mk)!/((m!)^k k!) distinct types can arise around one genuine core simplex through a suitable rational convex stock. We prove it here only for k=2 (and the trivial k=1). A counterexample to full compatibility for k=3,m=3 or later would expose a new multi-block comparison mechanism beyond the pair extreme-order balance law. Conversely the explicit order-to-geometry construction ensures a combinatorial positive answer is automatically an actual convex family, making the question genuinely testable.

This is a distinct local geometry and combinatorics theorem, not a claim about smaller independence numbers in arbitrary four-polytopes or an answer to any inscribed/Delaunay question in higher dimensions.
