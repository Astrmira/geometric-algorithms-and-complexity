# Arbitrary triangular three-copoint geometry: compressed rank grid, two exact pair constraints, and cubic upper coefficient 1/3

**Status: proved for every actual planar general-position stock with exactly three true hull vertices and exactly three copoints at every inner root.** Unlike binary/ternary template results, this theorem makes no hierarchical decomposition assumption. It improves the leading unrestricted triangular-hull all-three-copoint upper coefficient from 1 to 1/3, but the sharp candidate 1/6 remains open. In particular the theorem does not prove the full graded or ordinary Erdős–Szekeres conjecture.

## 1. Actual geometry and arbitrary tropical representation

Let the three true hull vertices be the simplex anchors e_0,e_1,e_2 in barycentric coordinates. All inner roots x have strictly positive coordinates x_i, sum one. General position means no three physical labels collinear. A copoint of x means an inclusion-maximal subset of the remaining stock whose convex hull does not contain x.

If x has exactly three copoints, they are precisely one C_i containing the two anchors e_j with j≠i. Indeed any pair of anchors avoids x and extends to a copoint. Two different anchor pairs cannot lie in the same such copoint, since their union comprises all three anchors; thus these give all three distinct copoints. For any other inner root y, let i be the unique maximizer of y_i/x_i. Uniqueness, and in fact all three ratios being different, follow from GP: equality of ratios for j,k implies x,y and the remaining anchor are collinear. Solving the barycentric coordinates directly gives
    x∈conv(y,e_j,e_k) iff y_i/x_i exceeds both other ratios,
where {j,k} is the complementary pair. If it does not exceed them, the set {y,e_j,e_k} avoids x and extends to C_i. If it does exceed them, that set contains x in its interior, so y is not in C_i. Consequently each inner y is absent from exactly its maximum-ratio copoint, and belongs to both others. The anchor e_i itself is absent from C_i and present in both others. Every set of other labels avoids x iff it is contained in some C_i, equivalently it misses at least one such class. This proves the needed direction from *all actual* triangular-hull m=3 stocks, not just tropical-to-physical construction.

Take z(x)=(log x_0,log x_1,log x_2) modulo common shift, normalized as (a,b,0), and put c=a−b. The class of y at x is exactly the unique maximum of z(y)−z(x); the reciprocal class is its unique minimum. GP makes each of a,b,c distinct on different roots. Conversely every finite pair-generic tropical stock has the same class system in a valid physical GP representation by sufficiently separated exponential barycentric coordinates, then small generic perturbation; the earlier tropical bridge proves this direction. The following rank argument thus applies to arbitrary normalized tropical vectors and, in particular, all actual three-anchor all-m3 stocks.

For external forbidden classes E⊂{0,1,2}, let G(E) be the inflated role-copy maximum from the earlier exact threshold theorem: copies (x,r) of the same root are mutually adjacent; distinct roots' copies are adjacent iff neither copy's role is forbidden by the other root. Roles in E are excluded. The ordinary F(E) counts selected roots with at least one unblocked role. For finite actual geometry maximum convex subset size K satisfies F(E)+|E|≤K. Write g=G(∅), G_i=G({i}), w_i=G({0,1,2}\{i}).

## 2. Rank injection and successive coordinate compressions

Sort roots by strictly increasing a. Every pair x<y in that order belongs to exactly one omitted role:
- role 0: Δb>Δa>0, equivalently a increases and c decreases;
- role 1: 0<Δb<Δa, equivalently b and c increase;
- role 2: Δb<0<Δa, equivalently a increases and b decreases.
Within a role this directed condition is transitive. Put r_i(x)=the maximum length of an omitted-role-i chain ending at x in increasing a order. For each pair x<y of role i, appending y to an optimal chain ending at x gives r_i(y)≥r_i(x)+1. Therefore x↦(r_0,r_1,r_2) is injective; all its coordinates are positive and at most the same-role widths w_i.

Compress this set of N integer triples along axis 0 by replacing every fiber of length t by {1,...,t}; then do the same along axes 1 and 2. Each preserves cardinality, never increases the global width of the compressed coordinate, and leaves other widths unchanged or smaller. Also axis-j lower-closedness previously established is preserved when compressing a different axis: its lower fiber contains the higher fiber before compression, so its length is at least as large afterward. The final set D is therefore a genuine coordinatewise order ideal of N triples, with widths at most w_i.

Fix (u,v,w)∈D. By undoing only the final axis-2 compression, there are at least w distinct original r_2 values whose corresponding layers of the axis-0/1 compressed set contain (u,v). In each such layer, undoing axis-1 compression shows at least v distinct original r_1 values whose fiber after axis-0 compression contains coordinate u. That means each of these fibers held at least u original roots with its fixed r_1,r_2. All such roots form an omitted-0 chain: any pair of role 1 or 2 would have different corresponding ranks. This nested multiplicity statement is exact and does not assume a particular root injection into the final downset.

## 3. Two strong pair inequalities in the same compressed grid

The previously proved cross-role comparisons are:
    role2 root p and role0 root q compatible iff a_p≤a_q;
    role2 root p and role1 root q compatible iff b_p≤b_q;
    role1 root p and role0 root q compatible iff c_p≤c_q.
They include equality only when the root is the same (allowed in inflated copies).

For any (u,v,w)∈D fix any qualifying r_2 level in the nested multiplicity statement, and choose one of its at least v distinct original r_1 values having r_1≥v. This is possible because the values are distinct positive integers. Take any u roots of that fiber, an omitted-0 chain. Its final (largest-a, smallest-c) root x has r_1(x)≥v. An omitted-1 chain of length at least v ending at x has all c≤c_x, while the entire chosen omitted-0 chain has c≥c_x. Hence their role copies are mutually compatible and form a clique of u+v copies, all in roles 0 and 1. Shared endpoint x is permitted. Thus
    u+v≤G_2.
For the other inequality choose a qualifying r_2 level whose original value is at least w, and take any u roots of one of its qualifying r_1 fibers. Its first (smallest-a) root y has r_2(y)≥w. An omitted-2 ending chain at y has all a≤a_y, and the entire chosen role-0 chain has a≥a_y. Therefore the two role-copy chains form a clique of u+w, yielding
    u+w≤G_1.
These two inequalities hold simultaneously for the same D. They do not require that the witnesses for their respective cliques be the same. Crucially the third comparison b between roles 1 and 2 is not established by this argument, so neither v+w≤G_0 nor u+v+w≤g is claimed here (the notation G_0 denotes singleton external set {0}, not g).

Any permutation of the three original barycentric roles gives an equivalent coordinate chart, so this construction may use any role as the pivot 0. It follows that
    N ≤ min_(i∈{0,1,2}) Σ_(u=1..w_i)
         [min(w_j,G_k−u)]_+ [min(w_k,G_j−u)]_+,
where {i,j,k}={0,1,2}, and [r]_+=max(0,r). This is an exact explicit bound in the actual capacity table (not merely an asymptotic exponent).

## 4. Global strict decrement and cubic consequence

For every proper E and r∉E,
    G(E)≥G(E∪{r})+1.
Take a maximum clique under E∪{r}. If it is empty, a single role-r copy at any root proves the claim (the nonempty stock assumption is used). Otherwise consider its selected root set. The directed relation x→y that class_x(y)=r is acyclic: both differences z_r−z_s, s≠r, strictly increase along each such arrow. Hence some selected root x has no outgoing such arrow among the selected roots. Its role-r copy is not forbidden by any other selected root; conversely those roots' already-selected copies are compatible with x, independent of its newly chosen role, because x already has a copy in the clique. Same-root copies are adjacent. Thus add (x,r) to the clique, proving strict decrement.
Consequently G_i≤g−1 and w_i≤g−2, so the grid bound gives
    N ≤ Σ_(u=1..g−2)(g−1−u)^2
      = (g−2)(g−1)(2g−3)/6.
Here g≥3 for any nonempty stock.

For completeness the inflation overhead is globally at most three: at the selected roots of an optimal inflated clique discard any root with zero copies. If there is more than one root, each is blocked in at least one role by another root. A root contributing two copies therefore sees exactly one blocked class i. No two such roots can see the same sole class, since their mutual directed classes are distinct. There are at most three double-copy roots, and no triple-copy root. The set of selected roots is an ordinary admissible selection, so g≤F(∅)+3≤K+3. If there is only one root, g≤3≤K+3. Thus universally for the full real triangular m=3 class,
    N_inner ≤ (K+1)(K+2)(2K+3)/6 = K³/3+O(K²).
The actual total N_stock includes three further hull vertices. Earlier binary/ternary hierarchy constructions give N_inner≥binom(K,3)+K−3 with leading coefficient 1/6. Hence the unrestricted geometric leading coefficient now lies between 1/6 and 1/3. This does not determine it. The exact grid bound may be sharper using actual w_i and G_i, and no requirement of genericity beyond physical GP and exactly three copoints has been hidden.

## 5. Exact controls and remaining goal

Run node check.js. This fixed integer test computes all inflated capacities via the independently proved exact threshold formula, constructs the rank-grid compression in each of three cyclic coordinate charts, checks both pair inequalities and widths for every compressed point, and verifies the strict decrement for all external choices. It includes random pair-generic stocks of up to 21 roots and structured perturbed grids of up to 49 roots. All 1,498 accepted stocks, 17,976 strict decrement checks, 102,324 strong pair comparisons, 153,486 width checks, and 4,494 exact grid cardinality controls pass. These are controls of this theorem, not substitutes for the analytic proof.

The central unresolved question is whether the full simplex volume bound N_inner≤binom(g,3) holds for arbitrary tropical stocks. The theorem above reduces the remaining issue to coupling the role1 and role2 chains through their b-order or an alternative placement. The two cliques provided in §3 need not coexist. No assertion of a full three-pair packing or sharp simplex packing is made.
