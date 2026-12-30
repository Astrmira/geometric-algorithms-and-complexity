# Exact six-cube target classification for the cyclic Latin tripartite chart

Pure finite-dimensional/combinatorial audit addendum to C3's complete tripartite cyclic Latin family. C3's mother proves the connected proper cubic construction, full binary cut chart by Fourier, unbounded minimum derivative rank, complete target affine span and exact rank-preserving loggirth cover transfer. This note gives an exact description of the entire target set, not just its affine span, and elementary weighted optimization on this measured chart. No general extractability or solver claim.

## 1. Actual chart and nonmonochromatic condition

Use three vertex parts A,B,C, each indexed by Z/m, with m odd and m>=3 as in the mother. The actual physical materials are the 3m² tripartite edges, the actual rows are triangles with vertices (A_i,B_j,C_{i+j+t}) for t=0,1,2, and all labels distinct as proved there. The verified full odd binary chart is

x_{uv}=1+p_u+p_v (over GF(2)),

for arbitrary binary vertex potentials p modulo common complement. A triangle is exact-one iff its vertex colors are not all equal: exactly one of its three edges joins same-colored vertices unless all three colors are equal, in which case all three selected bits are one. Thus true exact-one target feasibility is precisely absence of monochromatic actual triangles. No additional equations are assumed.

## 2. Exact classification: two constant opposite parts are necessary and sufficient

For s∈{0,1} let A_s,B_s,C_s be the sets of corresponding vertex indices with color s. Suppose, for contradiction, all three parts are mixed, so the two color sets in each part are nonempty and proper.

Fix s and choose any i∈A_s. Since no monochromatic row is allowed, for every j∈B_s and t∈{0,1} the index i+j+t cannot belong to C_s. Thus C_s is disjoint from the translate i+(B_s+{0,1}). A proper nonempty subset B_s of the cyclic group strictly grows when unioned with its shift by 1: otherwise B_s+1⊂B_s and cardinality equality implies shift invariance, which forces all or none because 1 generates Z/m. Hence |B_s+{0,1}|>=|B_s|+1 and

|B_s|+|C_s|<=m−1.

This holds for both s=0 and s=1 (using their respective A vertices), so adding gives 2m<=2m−2, impossible. Therefore at least one entire part is constant.

If A is constant s, any B_j and C_k both colored s would form a monochromatic t=0 row with A_{k−j}. Thus at least one of B or C must be entirely the opposite color 1−s. If B is constant the symmetric argument solves for j=k−i; if C is constant, every A_i,B_j pair appears with some C at t=0. In each case two parts must be constant opposite.

Conversely if two entire parts are fixed to opposite colors, every actual triangle contains one vertex in each and cannot be monochromatic, regardless of all potentials in the remaining part. This proves exact classification. Only t=0,1 were needed for the combinatorial implication; odd m is needed here for the mother full cut chart, not for the cyclic growth argument itself.

## 3. Full target law and exact counting

In the raw potential coordinate space the exact set is the union of six m-dimensional affine cubes: choose the free part (three choices) and the opposite ordered colors on the two fixed parts (two choices). Each cube has 2^m points. A coloring with a nonconstant part lies in exactly one cube, since that part must be free. The colorings with all three parts constant and not all the same are exactly six, and each lies in exactly two cubes (either of the two equally colored parts can be free). Thus six cubes have total distinct potential count

6·2^m−6.

Common complement exchanges the two cubes with the same free part and has no fixed point. The mother full-chart map is injective modulo this complement, since the complete tripartite graph is connected. So the exact number of distinct Boolean physical target words is

3·2^m−3.

One may choose the quotient representatives as three affine cubes of dimension m. The three pair intersections each consist of one physical all-part-constant point (the corresponding two free-part choices share the same-colored pair); the triple intersection is empty, because three part constants cannot be pairwise opposite. This gives the same count by inclusion-exclusion.

The union is highly non-affine for growing m, while the mother independently proves it affine-spans the full chart of dimension 3m−1 by single-star differences. Thus exact all-target affine saturation cannot reveal this small disjunctive description. This is a concrete nonlinear alternative to a low-derivative-rank direct bank on the same verified family.

## 4. Exact weighted optimization and nearest target on this measured chart

Given any rational or integer additive objective sum_e w_e x_e on the actual materials (weights may have either sign), minimize it by examining six cubes. On each cube the two fixed parts have opposite colors, so their inter-part edges have selected bit zero. For each vertex u in the free part there are exactly two potential choices. Its incident edges to one fixed-color part have selected bit one and to the other zero, according to its chosen color. Its total contribution can therefore be evaluated for its two choices by summing the actual incident edge weights. Contributions for different free vertices are disjoint as material edge sets; no edges lie inside the free part. Choose independently the cheaper choice per vertex, and retain the best among the six cubes. This computes the exact optimum over all true targets by the classification, with a true physical target witness, in polynomial time in the displayed chart and weights. Maximum additive weight is analogous.

In particular given any binary physical word y (not necessarily odd or legal), its exact Hamming distance to a target x is

dist(x,y)=sum_e y_e + sum_e (1−2y_e)x_e.

The optimized weighted objective thus finds a genuinely nearest true target, not just a target-preserving local repair. Without weights, any cube assignment is already a true target. Alternatively choosing a fixed opposite part pair and leaving the free phase coordinates unchanged defines a simple target-producing map on this full chart. It need not preserve every original target or be translation-invariant, and no such claim is made.

On the prior accepted exact rank-preserving typed cover with multiplicity L, every actual raw target is exactly fiberconstant over a base target by the mother theorem. The six-cube description, target count, and independent choices transfer to that verified repeated chart. For a raw additive or Hamming objective first sum its weights over each verified base material fiber: this is the exact objective on a repeated word. The output is expanded to the actual fibers and checked against all raw rows. This transfer requires exact repeat and the identified base chart; it is not a blind decomposition algorithm for arbitrary covers, not a gap-NO result, and not a claim that any such chart is automatically recognizable. The current source is an explicit YES family of unbounded minimum derivative rank, not a lower bound against all algorithms.
