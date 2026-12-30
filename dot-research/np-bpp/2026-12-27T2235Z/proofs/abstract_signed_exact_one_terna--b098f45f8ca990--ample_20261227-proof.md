# Signed exact-one ternary systems: reference-normalized nonnegative cone, primitive terminal lattice projection, and a dimension counterexample

Abstract combinatorial/algebraic mathematics only. A local structural criterion under a SUPPLIED feasible Boolean reference, not a method for finding the first reference or a generic dimension theorem.

## 1. Signed ternary system and exact reference transform

There are n Boolean variables x_i. Every constraint is the sum of three signed literals on distinct variables equaling1, with each literal either x_i or 1−x_i. Equivalently A x=b over integers with A entries in {0,+1,−1}, exactly three nonzero ±1 entries per row, and appropriate integer b. Let x0∈{0,1}^n be a given genuinely satisfying Boolean reference. It is an assumption of this theorem; no assertion it is available for arbitrary input.

Write
x_i = x0_i + (1−2x0_i)t_i.
This is an affine unimodular integer change of variables (diagonal ±1), and x Boolean iff t Boolean. The reference becomes t=0. In each signed exact-one row, let a be the variable whose literal is uniquely true at x0, and b,c the other two. Independently of their original literal signs, that row in t variables is exactly
t_a = t_b + t_c.
Indeed the true literal changes from 1 to 1−t_a, the false literals from0 to t_b,t_c. This real/integer row identity holds for arbitrary t, not only Boolean. The full homogeneous integer lattice of all signed solutions is the integer kernel of these owner-minus-two-head rows. The relevant Boolean directions lie in its nonnegative cone
K_+={t∈R^n_{≥0}: t_a−t_b−t_c=0 for every row}.
We use the cone critically; an equality proved from nonnegativity need not hold in the whole signed real/integer kernel.

## 2. Polynomial local simplification valid throughout the nonnegative cone

Maintain classes of equal live variables and a set of provably zero variables/classes, initially singleton live classes and no forced zeros. Keep all original row equations throughout. Repeat the following operations until no change.

A. For a row t_a=t_b+t_c:
- owner zero implies both heads zero (nonnegativity);
- both heads zero imply owner zero;
- if a head belongs to the same equal class as owner, the OTHER head is zero (if both then entire common class zero);
- if one head zero, identify owner with the other live head (or all zero already).
Any equality involving a provably zero class makes the united class zero. These are consequences valid identically on K_+.

B. Build directed graph on current live classes: each actual row gives arcs from every nonzero head class to a nonzero owner class, excluding self-loop. Since every such arc u→v witnesses inequality p_u≤p_v on K_+ (owner equals sum of nonnegative heads), all classes in one strongly connected component have identically equal values on K_+. Collapse SCCs and repeat A and B.

Correctness is monotone: each operation adds an equality or zero which ALL original K_+ points satisfy. All original rows are still enforced, so no additional nonnegative solutions introduced, and no original nonnegative solutions lost. At each proper change number of live classes decreases (merge or zero), at most n changes; scanning rows and ordinary SCC computations polynomial. At fixed point, any actual row either trivial after recorded zeros/equalities, or of form
p_A=p_B+p_C
with owner class A distinct from each head class, and both heads live. Heads B,C may coincide (then p_A=2p_B); this is not simplified using Boolean-specific bounds, so cone exactness retained. Nontrivial row implication arcs head→owner lie in a DAG, since all SCCs collapsed and any new consequences iterated. Reverse graph owner→heads also acyclic. This local graph construction neither assumes nor checks a global rank bound.

## 3. Exact integral terminal projection

In each live class which appears as owner of at least one nontrivial row, choose one arbitrary representative such row. Define terminal classes S to be those with no such owner row; h=|S|. Because representative owner→head arcs lie in a DAG, recursively evaluate group values from terminals. Write u∈R^h for their values, and assign each live class A a vector c_A∈Z^h_{\ge0}: terminal j has c_A=e_j, nonterminal with representative row A=B+C has c_A=c_B+c_C. This is ordinary reverse-topological dynamic programming. Coefficients count paths in the chosen expanding DAG, possibly with repeated heads; each path length≤#classes and branching2, so bit length O(n). Assign zero vectors to zero classes, repeat c_A on each original variable in its class, producing integer matrix E∈Z^{n×h}. The representative equations now hold identically for t=E u.

Substitute into ALL remaining original row equations, giving exact integer homogeneous equations D u=0. Including taut or representative rows (zero residual) harmless. Every original nonnegative solution t has all recorded SCC/zero equalities and satisfies representatives, so terminal projection u uniquely reconstructs it as E u, with u≥0 and D u=0. Conversely any u≥0 with D u=0 yields t=E u≥0 (E nonnegative), satisfies all original rows, hence lies in K_+. Thus
K_+ = {E u : u∈R^h_{≥0}, D u=0}.
This exact projection permits arbitrary residual equations; no claim representative equations alone suffice.

For integer points the same identity gives a primitive integral embedding. Choose one original variable from each terminal class and let π be the coordinate restriction to them. By construction πE=I_h, so π is integral left inverse. If t integer, terminal u=πt integer; if u integer, E u integer. Therefore
K_+∩Z^n = E({u∈Z^h_{≥0}: D u=0}).
More broadly let L_red be signed integer solutions of all original homogeneous equations PLUS the recorded local zero/equality consequences. Even without nonnegativity, representatives and DAG recurrence show
L_red=E(ker_Z D)
with inverse π. This is an isomorphism of actual integral lattices, no rational denominators or congruence loss. Image E Z^h is primitive in Z^n because πE=I gives direct splitting by Eπ; its restriction to ker_Z D also primitive because integer equation kernels are saturated. Explicitly if k v∈E ker_Z D, applying π shows k·πv in ker_Z D, hence Dπv=0; further k(v−Eπv)=0 in torsion-free Z^n, so v=Eπv. HNF/SNF may compute a basis of the residual lattice if wanted. Crucially this is the *locally reduced* signed kernel; we do not claim all signed solutions of the original lattice obey those nonnegative-cone consequences. The Boolean solutions and all nonnegative integer points are preserved exactly.

## 4. Boolean condition and local bounded-dimension criterion

Under supplied reference, genuine Boolean exact-one solutions correspond exactly to u∈{0,1}^h satisfying
D u=0,
c_A·u≤1 for every live class A.
Indeed t≥0 integer values, these capacity bounds force all t_i∈{0,1}, and conversely actual Boolean t satisfies them; original x recovered by the unimodular affine transform.

In particular there are at most2^h Boolean exact solutions, with affine (over R or Q) hull dimension at most h−rank_R D. Because reference t=0 exists, this affine hull becomes a linear span in t coordinates. The integer embedding is injective, so both exact solution-space dimension and all candidate enumeration can be measured in terminal coordinates. If local terminal count h bounded, all solutions enumerate from at most2^h assignments; if h=O(log n), polynomial given reference. If residual rank high, dimension upper bound improves even before Boolean capacity. No generic bound on h.

Further exact simplification of Boolean capacities: if a terminal j has any coefficient c_A,j≥2, then terminal u_j must be zero in every Boolean solution; no cancellation since all coefficients nonnegative. Remove these forced-zero terminal coordinates for Boolean analysis only. On remaining terminals every c_A coefficient is0 or1. Then each capacity means that its support set contains at most one selected terminal, equivalently all pairwise negative clauses over that set. Define conflict graph H on remaining terminal indices, edge jk iff both appear in some c_A support. The Boolean solution language is exactly independent sets of H whose indicators also satisfy actual residual D u=0. Thus local cone reduction gives exact intersection of simple combinatorial conflict language and measured integer residual projection.

In special case D=0 (or all residual equations identically vanish after these Boolean zero terminals), every independent set of H is a true Boolean solution. Every surviving single terminal then gives a true solution, so affine dimension is EXACTLY number of surviving terminals (identity terminal rows). In particular if H edgeless this is independent full cube; if H has edges it is not necessarily a cube but affine span still full on surviving coordinates. This is a sharp dimension criterion on this structural subclass.

The assumption of an available feasible reference is deliberate: without it the orientation owner/head is unknown and the homogeneous nonnegative cone is not given by this argument. This theorem cannot itself find the first exact solution or certify arbitrary infeasibility. It is local combinatorial structure plus exact integer projection, not a generic signed ternary solving theorem.

## 5. Connected signed-ternary counterexample: real/Boolean dimension zero, mod2 dimension unbounded

For m≥1 blocks of three distinct variables x_i,y_i,z_i, impose three proper signed exact-one ternary equations in each block:
x_i+y_i+z_i=1,
(1−x_i)+(1−y_i)+z_i=1,
(1−x_i)+y_i+(1−z_i)=1.
The real coefficient rows on that block are
(1,1,1), (−1,−1,1), (−1,1,−1),
with RHS (1,−1,−1). Add first row to second and third to get (0,0,2) and (0,2,0), so determinant −4. Unique real (hence integer and Boolean) solution x_i=1,y_i=z_i=0. Connect neighboring blocks by additional proper row x_i+y_i+z_{i+1}=1 for i=1,...,m−1. These rows hold at the unique solution, so entire real and Boolean affine dimension remains0. The incidence factor graph connected, each variable occurs at most4 times, all signed rows distinct. The block support triple is deliberately repeated with different signs; no linearity or growing-girth claim.

Modulo2, all three block equations become identical x_i+y_i+z_i=1. XOR the connector with its block's parity equation gives z_i+z_{i+1}=0. There are m independent block equations and m−1 independent z-chain equations: block equations each have their unique x_i coefficient, and chain rows independent by endpoints. All given equations span these. Thus GF2 rank 2m−1 on 3m variables, affine dimension m+1, despite unique exact real/Boolean word. Mod2 system consistent (reference). This refutes any claimed necessity of bounded binary projection nullity for bounded exact-one solution dimension even in connected proper bounded-occurrence signed ternary systems. It is not an obstruction to using small GF2 rank as a sufficient condition.

Integer row lattice viewpoint: within each block, row1+row2=2e_z, row1+row3=2e_y, and 2row1−2e_y−2e_z=2e_x. Hence the full signed row lattice Λ generated by ALL rows contains 2Z^{3m}. Its reduction modulo2 has dimension 2m−1 as proved. Consequently
Z^{3m}/Λ ≅ (Z/2)^{m+1}.
The actual real row span is full-dimensional, but its integer row lattice has exponentially large elementary two-torsion quotient. This is a precise relationship between mod2 projection and integer lattice saturation in this example: the rank gap comes from torsion, not genuine real or Boolean solution degrees of freedom. It also illustrates why working on nonnegative-cone terminal structure, rather than modulo2 dimension alone, can reveal the unique exact solution geometry.

All claims formal abstract additive/combinatorial statements. No generic h bound, no complexity lower bound, no external application.