# Global hidden-coordinate projection and optimal bag-local affine equation acquisition

Pure abstract finite mathematics, B4, 2026-12-28.

The starting problem is an actual hard 2CNF on Boolean coordinates together with a specified system of binary affine equations (possibly arising from a collection of local private label conditions and one exact global label target). We give an exact, target-aware, mechanically checkable acquisition route that does not require a supplied hidden affine-block partition.

1. Project the whole actual affine fiber onto the hard-observed coordinates (and any other requested linear readouts). This is exact Gaussian elimination of all invisible coordinates, before finding direct-sum components. Canonical components of the projected affine relation can be much smaller than those of the original affine coefficient matrix.
2. Mechanically acquire all affine equations that can be checked on the actual bags of a hard-graph tree decomposition. Their generated rowspace is the unique largest localizable space for those fixed bags. It is independent of the given equation basis, even a dense normalized basis.
3. The remaining equations admit exact target-conditioned residual syndrome DP with each side constrained by its actual assigned local affine equations. The intrinsic side rank is independent of the complement row basis. In fact it is **exactly** the full original affine cut-intersection rank for that tree cut, independent of which supported local rows were localized. Thus localization minimizes residual equation dimension, not a claimed strict improvement of the intrinsic cut ambiguity itself. It can strictly improve over an unrestricted, basis-dependent residual label filter.
4. A deterministic balanced-separator search acquires a verified hard-graph decomposition in a measured small-separator regime, without requiring the decomposition as input. There is a precise width inflation and no claim of generic small parameters. Even where an explicit projected component is huge, local equation support and low hard-graph width can give an exact solver.

Strict growing hidden-bridge and dense parity-chain controls, a basis-dependent false width control, and fixed independent finite comparisons are included. No general complexity inclusion or generic solvability assertion.

## 1. Exact global projection of invisible coordinates

Let x=(x_v) be actual binary coordinates, the affine system be

    A x = b over F_2,

and H the actual hard 2CNF. Choose an observed coordinate set S containing **every coordinate occurring in any hard clause of H**, after any verified actual pin/alias substitution. Additional coordinates may be designated observed (for example, actual output readouts or cost arguments). Let J denote the remaining invisible coordinates. In feasibility-only one may take the literal occurrence set exactly. This selection is mechanical and needs no hidden partition.

Write A=[A_S A_J]. The exact affine image on S is

    P = { x_S : b + A_S x_S ∈ im A_J }.                      (1)

Equivalently let Q be a basis matrix of the annihilator of im A_J in the equation target space. Then

    P = { x_S : Q A_S x_S = Q b }.                          (2)

This is computable by Gaussian elimination; no enumeration of hidden affine kernel directions. For a consistent observed word in P, solve the original system A_J x_J = b+A_S x_S to get an actual hidden Boolean word (over F_2 every solution is a bit vector). All original affine equations are then true. Every hard clause uses observed bits only, so an actual hard-feasible observed word backfills to a genuine original solution; conversely any original solution projects to a word obeying (2) and the observed hard formula. If the entire affine system or (2) is inconsistent, report infeasibility for this affine-target problem. If there are no observed bits, the remaining question is the affine consistency and any constant hard clauses.

More generally, one can include any actually specified linear readouts in an observed-image map F x (retain the actual hard coordinate bits among them). Given an affine basepoint x^0 and kernel K of A, the exact image is F x^0 + F K, computed from a projected basis. Every affine image word has an actual preimage by solving the augmented original system with F x prescribed. Any hard literal on retained bits is tested exactly. This version accommodates a regional private affine condition before selecting a global target: include the actual outgoing label vector in F, preserve its affine offset, and later test the global sum by the actual readout values. Equivalently one may bring the entire specified global target into A x=b first, and project once globally.

These arguments are exact for feasibility. For minimization one must retain all relevant actual cost readouts, or have an independently justified exact minimum within each hidden preimage fiber with a corresponding minimizing backfill. No arbitrary hidden-coordinate cost optimization is asserted. The concrete DP below handles additive observed-coordinate costs; more general local costs are allowed when their entire scope is present in a checked bag.

### 1.1. Canonical projected equation components

Let the consistent projected equation system (2) have independent rowspace R on the observed coordinates, with each row r∈R carrying its uniquely determined RHS β(r) (linear on R since consistency gives β(r)=r·x^0). Choose an actual independent column basis of a normalized independent row matrix, obtaining [I | C]. Form the bipartite basis/nonbasis fundamental graph on the actual observed coordinate indices, an edge for every nonzero C entry, including isolated columns. Its connected components are the mechanically acquired finest coordinate direct-sum factors of the projected affine relation.

This is the canonical factorization proved in the preceding private-component theorem: each normalized row is supported on its component, so the system factors; any other coordinate product factorization gives a rowspace direct sum along those parts, and the normalized row's restriction to column-basis coordinates is unique, ruling out splitting a row across those parts. Therefore components refine every coordinate product factorization. This applies to the projected relation itself, not to raw components computed before (1). Hidden coordinates may connect the raw relation while disappearing entirely from the actual observed affine constraints.

For each mechanically acquired projected component B, its exact affine menu has 2^{dim ker A_B} states. Each can be enumerated by the actual component's Gaussian basis, tested on any hard clauses internal to that component, and kept as a true observed-coordinate word. Clauses between components become actual candidate compatibility tests. The refined hard interaction graph on these components is formed mechanically from the remaining actual cross-component hard clauses (do not drop an original clause merely because two affine factors are independent). A compatible combination backfills to an actual original word via Section 1. Small observed component nullity and small refined interaction width are one conditional route; no claim of smallness for arbitrary projected relations.

The other route below keeps individual observed variables, uses the actual hard graph, and acquires bag-local affine equations from its entire rowspace. It can succeed even for one connected projected component of high affine nullity. These two exact routes are complementary; select whichever has useful actually measured parameters, or keep them as separately verified options.

## 2. Acquire a hard-graph decomposition without a hidden input partition

Construct the actual hard graph G on observed coordinates, with an edge for every binary hard clause on two distinct variables (single-variable clauses are checked at any containing bag; constants are checked separately). If an objective has a scope of more than one variable, either retain only costs whose verified scope will be in a bag, or include its interaction edges when building G. No artificial edge from a dense affine row is required in this hard graph; the affine part has its own residual solver below.

Fix a nonnegative measured separator budget k, with k≥1 when nonempty. On a nonempty current induced vertex set W, exhaustively enumerate the subsets S_W⊆W of cardinality at most k (including the empty set). Use a fixed deterministic ordering. Choose the first whose removal leaves every connected component of G[W]\S_W with at most (2/3)|W| vertices. If none exists, the attempted acquisition at this budget has failed; no conclusion about feasibility of the affine+hard problem. Otherwise recurse on the actual components.

For each recursion node form a bag equal to its chosen separator together with all ancestor chosen separators. Each vertex is eventually removed in some separator, since on every nontrivial recursive edge the size shrinks by factor at most 2/3. It occurs in that bag and in descendant bags including its ancestor separator membership, a connected subtree. Every original hard edge lies within one bag: if its endpoints separate during recursion, an endpoint must be in the separator (two different remaining connected components have no edge), so the earlier endpoint belongs to the later endpoint's bag by the ancestor convention. An edge whose endpoints are removed together is also covered. All observed vertices are covered. Hence the recursion gives a verified actual tree decomposition. One can directly check cover, edges, and running intersection afterwards.

Every chosen local separator has size≤k, and depth is O(log n), where n is the number of observed coordinates. The maximum bag size is O(k log n) (or smaller, as measured on the actual recursion). Nonempty separating sets remove at least one distinct vertex; an empty separator at a nontrivial node necessarily splits into at least two smaller nonempty components, so the total number of recursion nodes is polynomial in n (indeed O(n)). At a node the subset enumeration and connected-component tests take n^{k+O(1)} time. This gives a finite deterministic mechanical acquisition, albeit with an explicit width inflation.

A sufficient graph-theoretic existence condition is treewidth at most k−1, not assumed for arbitrary graphs. Any induced subgraph inherits a tree decomposition of that width by restriction. In a tree decomposition of a current induced graph, assign each actual vertex to one of its containing bags as a unit weight. A weighted tree has a centroid node with each component after removing it having total assigned weight at most half (walk toward a strictly heavier-than-half side until none). Remove its bag of size at most k. Each connected component of the graph outside this bag lies in one such tree side: the occurrence subtree of a vertex outside the bag avoids that tree node and is connected; adjacent vertices have an overlapping occurrence bag, and hence lie on the same side. The total sizes of graph components on one side are at most its assigned tree weight. Thus removing this bag yields components of size≤|W|/2, certainly ≤2|W|/3. Our exhaustive acquisition therefore succeeds on every recursion subgraph under that sufficient width condition, even though the original decomposition need not be supplied. A failed search at chosen k is an acquisition failure, not failure of the original constraint system.

For an actual supplied or acquired decomposition, convert to a standard rooted nice one if convenient: empty root and leaves, introduce or forget one vertex, and binary joins with identical bags. On an edge between bags first forget excluded vertices then introduce new ones in the bottom-up direction; every inserted bag is a subset of one of those two endpoint bags. Split many children into equal-bag joins; pad root and leaves by such subset steps. This preserves width and polynomial size. It does not require new bag-supported equation scopes beyond those already present. In what follows simply use the final actual verified nice bags. On a component-candidate graph from Section 1.1, the same acquisition works on its actual component vertices with their actual domains; the candidate product per bag must then be measured, not inferred from graph width alone.

## 3. Optimal acquisition of all bag-local affine equations

Keep the full consistent observed affine equation rowspace R and its actual linear RHS functional β:R→F_2 from Section 1. Choose any independent basis r_1,...,r_r of R, with the corresponding actual β values. For a bag X of the verified hard-graph decomposition define

    R_X = { r ∈ R : support(r)⊆X }.                          (3)

This linear subspace is mechanically computable in the given full rowspace: write a row as sum_j t_j r_j, and impose that the linear combination vanishes on every coordinate outside X. Gaussian elimination on those restriction equations gives a basis of combinations t and hence actual supported rows and RHSs β(r)=sum t_j β(r_j). This is exact even if the supplied matrix is very dense and no original input row is itself supported in X.

Let

    L = sum_{all actual bags X} R_X  ⊆ R.                    (4)

Compute a basis of L by scanning these actual supported subspace bases and retaining independent rows. Store for each retained row its actual supporting bag, and its exact RHS. This produces a polynomial-size bank of bag-local checks.

The rowspace L is the unique largest generated subspace obtainable from equations each supported in one of the given bags. Indeed every such valid affine coefficient row is in some R_X, hence in L, while the displayed basis of L consists exactly of such acquired rows with their supporting bags. Thus its rank ℓ maximizes the number of independent original affine conditions that can be checked directly as local bag equations (and minimizes the rank r−ℓ requiring a remaining global syndrome backend), among **all** choices of valid bag-supported row bases on this fixed decomposition. It is not an optimization over all possible decompositions, over nonlinear constraints, or over new auxiliary variables. The RHS is essential: consistency ensures β is uniquely defined on coefficient combinations, so this is also an exact statement about affine equations, not merely homogeneous supports.

Extend the basis of L to a basis of R. Let A_res denote the matrix of any complementary basis rows, and b_res their true RHS values. The observed affine system is now exactly the conjunction of:

* every acquired local equation r·x=β(r), each tested in its stored actual supporting bag;
* the residual global equation A_res x=b_res, of dimension r−ℓ.

No affine condition is dropped. Different independent complements are valid; below we prove exactly the invariant cut state that should be used rather than making a basis-dependent claim.

The operations in (3)–(4) are polynomial in the number of observed variables, row rank and actual bags. This gives a mechanical local equation acquisition independent of a fortunate choice of matrix basis or a hidden partition.

## 4. Exact residual cut filter using the actual local affine side kernels

For a nice decomposition node a with bag X, let V be the union of bags in its subtree, U=V\X the forgotten variables, and O the observed variables outside V. These are disjoint U,X,O. No actual hard edge joins U to O by the usual tree-decomposition separation.

Every acquired local affine equation is assigned to a specific bag. Equations assigned inside this subtree are supported in V, hence have no O coordinate. Equations assigned outside this subtree have no U coordinate: a variable in U has its connected occurrence subtree strictly inside the node subtree, because it is absent from its boundary bag X. This shows all such local equations split into genuine inside and outside tests at the cut, possibly using bag bits. More generally **any** row supported in any bag of this same decomposition touches at most one of U and O.

For a fixed bag bit pattern x_X=s, define the affine direction-restricted sets of side patterns

    P_U(s) = {x_U: all inside assigned local equations
                     hold on (x_U,s)},
    P_O(s) = {x_O: all outside assigned local equations
                     hold on (s,x_O)}.                     (5)

These are exact Gaussian affine systems using the actual assigned local equations with their RHS, not hard-clause feasibility systems (they intentionally relax the hard constraints on each side). A local equation assigned entirely to bag X may force that bag pattern impossible on its side. Empty P_U(s) or P_O(s) means this bag cannot occur in a globally affine-feasible word with the current decomposition data. Compute actual side basepoints when nonempty.

The homogeneous side kernels, independent of s, are most simply described in the full coordinate space by

    K_U = {u supported in U : r·u=0 for all r∈L},
    K_O = {o supported in O : r·o=0 for all r∈L}.           (6)

They are precisely the direction spaces of (5), embedded by zero outside their side, because every local row on the opposite side annihilates such a direction automatically. Define their residual syndrome images

    W_U = A_res K_U,     W_O = A_res K_O.

The actual remaining target requires z=A_res^U x_U for the forgotten word. Thus at the fixed bag s, retain only the necessary exact linear-side intersection

    z ∈ A_res^U P_U(s)
          ∩ ( b_res + A_res^X s + A_res^O P_O(s) ).          (7)

Each nonempty intersection in (7) is an affine coset of W_U∩W_O, so has exactly 2^{λ_a} values, where

    λ_a = dim(W_U ∩ W_O).                                   (8)

All spaces and side affine images are computable by Gaussian elimination (affine offsets are not dropped). The condition is stronger than merely intersecting unrestricted residual label images when some local side equations constrain their contributions. It does not require an actual hard-feasible exterior word. At fixed bag s it is exactly the set of residual forgotten contributions compatible with the full affine system, with both sides' local equations enforced.

### 4.1. Complement invariance and precise intrinsic rank identity

Use the basis-independent evaluation map f(x)∈R* defined by f(x)(r)=r·x. On a direction annihilating L this functional lies in the dual of R/L. Choosing the complementary basis A_res identifies that quotient dual with the residual syndrome vector space by a linear isomorphism. Consequently W_U,W_O and their intersection have dimensions independent of the selected complementary rows, even if alternative complements add various local rows and use a different invertible residual basis.

Indeed there is a stronger identity at every actual decomposition cut. Let F_U=f({all directions supported U}), F_O=f({all directions supported O}). We claim

    f(K_U) ∩ f(K_O) = F_U ∩ F_O.                            (9)

The inclusion from left to right is clear. For the reverse take an evaluation functional z in F_U∩F_O, represented as both f(u) and f(o) for some directions supported only in U and only in O. Every row supported in a decomposition bag touches at most one of U,O. At least one of u,o therefore evaluates it to zero, so their common evaluation z is zero on every such row. It annihilates their generated local space L (also any lesser chosen bag-local subspace). Thus u∈K_U and o∈K_O, proving the reverse inclusion. 

In any independent full row basis matrix A of R, this gives the intrinsic rank identity

    λ_a = dim( im A_U ∩ im A_O ),                           (10)

where A_U,A_O are the full-system column restrictions, with bag variables excluded. The right side is independent of the chosen full basis as well. This is exactly the full target-syndrome cut-intersection dimension for the fixed cut used by the earlier separator DP. It is **not** reduced further merely by maximizing the bag-local supported rowspace; every valid choice of bag-local equations gives this same intrinsic intersection. This correct distinction matters. Acquiring all of L strictly minimizes residual equation rank for the fixed bags and can shrink stored syndrome vector dimension to zero; the actual side-constrained filter recovers the intrinsic cut ambiguity without spurious width from ignoring the assigned affine conditions. There is no claim that localization can turn a large original intrinsic cut rank into a small one for the very same cut. Different verified decompositions can have different intrinsic λ.

One may alternatively view the monotonic part in R*: for a larger bag-local space the supported annihilating side directions shrink, so their images in the full evaluation space are nested, and in principle the intersection can only shrink; (9) proves it actually stays equal for local rowspaces supported in the same decomposition. This also shows any seeming increase from a different arbitrary residual coordinate basis was a feature of an unrestricted or inconsistent parameter, not intrinsic complexity of the cut.

Equations (7)–(10) account for the fixed bag pattern, the actual affine offsets, which rows can be checked on which side, and the common global target. They do not rely on estimates of row-support rank in a dense input basis.

## 5. Exact DP and measured complexity

At each nice node a store one actual bit pattern s on bag X, a residual forgotten syndrome z in (7), and minimum cost accumulated on U (or only a feasible backpointer). A partial witness is an actual bit word on V satisfying all hard clauses whose variables are inside V and all acquired local affine equations assigned to bags of the node subtree. Costs in this statement are additive costs on observed vertices (or actual checked local factors with bookkeeping once at their assigned bag); the proof for straightforward vertex costs is below. Feasibility has no cost assumption.

At every node verify all hard clauses whose variables are both in its current bag, along with the local affine equations assigned specifically to that bag. Retain exactly the key-filtered states (7). The transitions are:

* Empty leaf: start with z=0 and cost 0, apply its actual checks and filter.
* Introduce v: extend the child's bag bit pattern by each of the two actual values of v, keep forgotten z and cost. The introduced vertex has no edge to a child-forgotten variable by the running-intersection and hard-edge coverage; all new hard-edge tests involving previously seen variables are in the new bag. Check assigned local equations of the new bag and apply (7).
* Forget v: remove its bag bit, add the actual residual column of A_res times that bit to z, and add its actual vertex cost. Check this node's local equations and (7). Running intersection ensures future hard clauses involving this forgotten vertex cannot reach an outside vertex except through already checked bag occurrences.
* Join: combine children only at identical actual bag bit patterns. Their forgotten sets are disjoint and no actual hard clause crosses between them, by edge coverage and connected occurrences. Add the two residual syndrome vectors and their accumulated costs. Apply this node's checks and (7). The assigned local equations of the two subtrees are separately checked and no local equation is counted as a cost or assumed without its assigned bag. Account for newly assigned local checks at the join's own bag if any.

For any repeated key retain the minimum accumulated actual cost and a genuine backpointer. For feasibility just retain an actual witness. At root the bag is empty and all variables are forgotten; the residual target must be b_res because exterior is empty and every local row has been checked. Backfill all original invisible coordinates by Section 1 to get an original solution.

Here is the precise child-filter correctness argument, which is important once (7) constrains actual side affine rows. An actual partial parent witness whose key passes (7) has some hypothetical exterior assignment x_O∈P_O(s) giving the required residual target. Combine it with the actual parent V word. This is a full Boolean vector satisfying every acquired local affine equation (inside actual, outside by the hypothetical assignment) and the entire residual equation. It need not satisfy hard clauses outside the parent; none are being assumed. Restrict to any child subtree. Its own actual partial witness satisfies all hard clauses now inside it and all local equations assigned there. The remaining bits of that full affine vector give a hypothetical child exterior assignment satisfying all of the child's outside local equations and residual target, so the child's key necessarily passes its filter (7). Thus filtering cannot remove a partial witness needed for any retained parent state. Conversely every constructed parent witness obeys its actual internal hard/local clauses and recorded data, and passing (7) is exactly its required necessary linear continuation condition. By induction, the tables are exact for the partial witnesses with retained keys, and min cost is correctly tracked by forget costs and disjoint join contributions. All hard clauses are tested eventually by edge/vertex coverage in bags. At root the continuation is no longer hypothetical: the full observed assignment satisfies all original affine equations and actual hard clauses. This proves exact feasibility/vertex-cost minimization and actual hidden Gaussian backfill.

Let w=max_a |X_a| and λ=max_a λ_a, actually measured on the verified decomposition; let the number of nice nodes be polynomial. Each table has at most 2^{|X_a|} 2^{λ_a} keys, since for each bag assignment the syndrome lies in (7), whose dimension is (8). At joins group by the same bag assignment: at most 2^{|X_a|}2^{2λ} pairs need be considered, not the square of the bag assignment count. Introduce doubles the relevant child keys; forget scans child keys. Every local equation check, affine side-filter check, residual vector addition, and exact rational additive cost operation is polynomial in input and decomposition size. One can precompute homogeneous side images and compute affine offsets at actual bag values on demand. Thus, after Gaussian projection/acquisition, the DP is bounded by a polynomial factor times

    2^{w+2λ}.                                               (11)

The vector arithmetic is in residual rank r−ℓ rather than the full r after optimal localization; if all equations absorb, no residual coordinates remain and λ=0 by (9). Formula (11) is a measured exact bound; it is not a generic subexponential or polynomial algorithm claim. If using the separator search of Section 2, add its n^{k+O(1)} runtime and w=O(k log n) inflation. Fixed k and measured λ=O(log n) yields a polynomial regime; k=O(log n), λ=O(log^2 n) gives a conditional quasipolynomial regime. If no suitable acquisition is found, or measured ranks/bags are too large, this method may be unsuitable; do not infer infeasibility or any broad complexity inclusion.

## 6. Strict growing actual examples

### 6.1. Hidden-connected raw affine relation projects to independent nonbijunctive factors

Take m≥2 triples of actual observed bits (a_i,b_i,c_i), each with the actual affine equation a_i+b_i+c_i=1. Add actual hidden bits h_i for i=1,...,m−1 with private affine equations

    h_i + a_i + a_{i+1} = 0.                                (12)

These hidden bits are absent from all hard clauses. The actual hard clauses enforce at most one selected bit in every observed triple (all three negative binary pairs), and additionally (not c_i or not a_{i+1}) between adjacent triples. Every observed coordinate occurs in its actual local hard clauses. This is a completely specified finite affine+2CNF construction; one can view the equations as unique label target coordinates in a single region.

The raw affine coefficient rank is (m)+(m−1)=2m−1: choose the c_i and h_i columns as the independent basis. Nonbasis a_i columns link consecutive bridge rows and local parity rows; b_i touches the local parity row. Hence the fundamental graph is connected, with one canonical raw affine component of nullity (4m−1)−(2m−1)=2m. No nonzero rowspace coefficient vector has weight 1 or 2: a combination of only triple rows is either zero or has weight≥3. A combination involving one bridge row has its unique h_i bit plus a_i,a_{i+1} from distinct triples; adding any triple parity row cannot cancel an individual a in a triple without introducing its two other bits, hence weight≥3. A combination involving two bridge rows has two distinct hidden bits and a nonzero boundary a-vector (a nonempty subset of edges of a path has at least two odd-degree endpoints); adding triple rows cannot eliminate all its observed contribution. Three or more bridge rows already have at least three distinct hidden bits. Thus the simple private unit/pair rowspace closure stalls before projection.

Projection by (1)–(2) onto exactly the actual hard-observed variables eliminates all h_i as uniquely reconstructible values a_i+a_{i+1}. The exact projected affine relation is the product of the m independent odd-parity triples. Its canonical components are now those triples (each coefficient row space dimension1, affine nullity2), despite the raw single connected component. A genuine odd triple fiber has four affine words; actual at-most-one hard clauses retain exactly the three onehot choices. They do not form a 2CNF relation by themselves (majority of the three onehot words is zero); the small actual menu, not a fictitious 2CNF chart, is used. The mechanically formed component interaction graph is the actual path with the cross-clause forbidding C followed by A. True local menu size is three; projected component discovery needs no supplied triple partition. Raw single-component observed menu enumeration would have 2^{2m} states before local hard tests.

There are T_m actual global words, where T_0=1, T_1=3 and T_m=3T_{m−1}−T_{m−2}: all three extensions of each prior good sequence are allowed except an A extension after prior C, and the number ending in C at length m−1 is T_{m−2}. The hidden h bits have unique backfill for every sequence. This is an exact growing connected-raw control with high affine nullity and tiny projected components. Its interaction decomposition and exact candidate solver are elementary after mechanical projection.

### 6.2. Stronger hidden-bridge control without occurrence-one hidden columns

For each adjacent pair of triples, introduce three hidden variables t_i,u_i,v_i with normalized intended equations

    E_t: t_i + a_i + a_{i+1} =0,
    E_u: u_i + a_i + b_{i+1} =0,
    E_v: v_i + b_i + a_{i+1} =0.

Supply instead the actual three affine rows E_t+E_u+E_v, E_t+E_v, E_u+E_v, all RHS zero. The coefficient transform on these three rows is invertible (the first plus second gives E_u, the first plus third gives E_t, and then E_v follows). Every actual hidden column occurs at least twice (two, two, three respectively); the actual input contains no occurrence-one hidden column. Keep the same observed triple equations and all hard clauses of Section 6.1.

The raw rank is 4m−3 and nullity 2m by the normalized hidden basis and triple basis columns; the fundamental graph is connected by the actual observed bridge incidence (basis-independence applies also to the invertible row transform). The raw rowspace still has no nonzero unit/pair vector. A combination of normalized hidden rows contributes one distinct hidden coordinate per selected row. Exactly one selected row has observed support on one bit in each of two different triples; adding triple parity rows cannot reduce its observed weight below two. Exactly two selected rows have distinct observed two-bit supports, whose XOR is nonzero with at most two coordinates in each triple, so no sum of whole triple parity rows can cancel all its observed coordinates (it could only change a two-bit pattern to a singleton). Thus its total weight is at least three. Three or more selected hidden rows suffice by their distinct hidden bits, and a nonzero triple-only combination has support≥3. This proves the absence of weight-1/2 linear consequences.

Nevertheless global Gaussian projection removes the entire invertible hidden block, recovering exactly the independent observed odd triples and the same small menus/path problem. Each actual hidden triple has its unique determined values by the normalized equations. This variant ensures the projection theorem's strict example does not rely on an occurrence-one hidden-column peel. It is still an explicit structured affine construction, not a general sparse elimination guarantee.

### 6.3. Connected projected component with a dense RREF but full bag-local rowspace

Take m≥2, actual observed variables a_0,...,a_m and b_1,...,b_m, and affine rows

    a_{i−1}+b_i+a_i=1  (1≤i≤m).                            (13)

The actual hard clauses on each triple (a_{i−1},b_i,a_i) are all three negative binary pairs (at most one selected). No hidden coordinates. Rank m, affine nullity m+1. Choosing b_i as the independent basis makes the connected fundamental graph of adjacent rows visible (a_i for 1≤i<m touches consecutive rows). Thus the projected affine component itself is connected. A nonempty combination of normalized rows has one distinct b per selected row and at least two nonzero boundary a-coordinates, since a nonempty collection of path edges has at least two odd-degree endpoints; weight≥3. There is no weight-1/2 private rowspace equation.

The actual hard graph has width-two path decomposition with bags exactly the m triples in (13), adjacent bags intersecting in a_i. The given affine row matrix may instead be normalized to the actual independent a_1,...,a_m columns, yielding the dense equations

    a_j + a_0 + sum_{i=1}^j b_i = j mod 2.

Their supports grow to m+2 and may span many actual bags. However the bag-local acquisition (3) does not merely retain input rows supported in a bag. Their rowspace contains the actual original rows (13), one fully within each bag; each is independently acquired from that bag restriction subspace. Their m ranks exhaust the full rowspace, so L has rank m and the residual dimension is zero. The exact local-check DP is constant-width despite the large connected projected affine dimension, and any large dense given RREF. This is a positive beyond raw row-sparsity checks or independent projected components.

The true target solutions correspond exactly to independent subsets of the path of a_0,...,a_m: adjacent a's cannot both be 1, and b_i is uniquely determined to make that triple onehot. Its number of words is F_{m+3}, with F_0=0,F_1=1, by the usual include-or-exclude-last recurrence for independent subsets of a path. Thus the method is exact on the growing actual control. For example m=128 gives affine rank128, projected nullity129, a given dense row of support130, but width two on the hard graph and no residual syndrome dimension after acquisition. These are analytic values, not a separate large-stock performance run.

### 6.4. Basis-dependent unrestricted residual width is not intrinsic

For any r≥1 take independent groups of actual bits x_j,y_j,p_j,q_j and affine equations

    l_j := x_j+y_j=0,
    m_j := p_j+q_j=0.

Designate all coordinates observed. The hard graph may be empty; choose verified bags containing each (x_j,y_j) pair and only singleton p/q bags, in a tree allowing the cut with U=all x,y; O=all p,q; X empty. Then exactly the l_j rows span the maximal bag-local space L (rank r), while m_j remains residual. This is a legitimate verified decomposition, not claimed to be the best choice for the instance.

Choose a valid but inconvenient residual complement l_j+m_j. Its unrestricted residual image of directions supported U is all F_2^r, and so is that of directions supported O. Hence a naive unrestricted residual cut-intersection measurement is r. But the actual local equations force K_U to have each x_j+y_j=0, so W_U=0 and the intrinsic rank (8) is zero. The alternate complement m_j directly has even its unrestricted U image equal to zero. The full-system cut rank (10) is zero because U and O affect disjoint l,m basis rows. This proves the strict difference between the basis-dependent unrestricted filter and the intrinsic side-constrained filter, and illustrates the exact equality (10). It is not an increase in algorithm hardness and does not prove localization reduces an already correctly measured full-system intrinsic rank.

## 7. Fixed independent finite controls

Frozen filenames:
- b4-global-projection-bag-local-rowspace-control-20261228-replay.js
- b4-global-projection-bag-local-rowspace-control-20261228-result.json

The finite replay is a dependency-free JavaScript function, using actual small word and rowspace enumeration as an independent simple oracle, not an asymptotic implementation benchmark of Gaussian algorithms. It uses fixed seed 0x713986ad.

In 384 fixed small affine+hard cases with 2–6 coordinates, the replay generates an actual consistent affine system, designates observed coordinates in advance, and places arbitrary actual hard clauses only on observed coordinates. It compares exact original affine/hard word projections with the observed affine system acquired by rowspace restriction (zero outside observed bits), checks actual full projected direct-sum factors and every coordinate-cut criterion against the direct projected product test, then constructs the actual hard graph. At the fixed separator budgets k=1,2,3 by case index it exhaustively acquires balanced separators, verifies actual bag coverage and connected occurrences, and constructs nice transitions. It independently enumerates the full observed rowspace to acquire each genuine bag-supported subspace and compare the rank of their selected basis to the full span of all supported equations. It chooses a residual complement and, when possible, modifies it by adding actual local rows. At each node it computes exact side affine sets of actual patterns and compares the restricted residual cut rank to the full original cut rank, including exact cardinality of every nonempty bag-side affine intersection. The DP transition table is compared with a direct exhaustive enumeration of all genuine partial assignments on the subtree, all assigned local rows, actual hard clauses, and hypothetical affine outside continuations, matching exact recorded keys and minimum forgotten vertex costs.

Fixed random-suite results: 2668 original affine words considered in projection tables, 771 hard-feasible observed-word checks, 839 projected components,4348 direct product cut tests. Separator acquisition succeeds in 381 of 384 cases; three honest acquisition failures at the chosen budget (no feasibility conclusion from them). On the 381 retained verified decompositions, 381 all-bag local optimal rank tests and exact optimum tests,3019 nice nodes/cut invariant checks,6074 bag-side affine filter checks,3539 retained DP entries and7078 independent partial-oracle entry comparisons,301 actual join nodes/438 matching-bag join pairs,226 residual complement changes. The naive unrestricted residual image intersection is strictly larger than the intrinsic rank at18 nodes in this fixed suite. No discrepancy.

Separate exact strict controls:
* Hidden bridge m=2..5: raw single-component rank/nullity/no-short-equation, exact projected factorization; true word count 8,21,55,144, matching the analytic forbidden-transition recurrence.
* Invertible hidden-bridge variant m=2..4: every hidden column degree at least2 in the supplied actual matrix, raw connected rank 5,9,13 and nullity4,6,8, no weight1/2 rowspace condition, exact recovered m observed components.
* Dense connected parity-chain m=2..6: actual dense normalized equations verified in the true rowspace, original connected projected component and no short unit/pair vector, all m independent bag-local rows recovered with residual0; true counts5,8,13,21,34. These also pass the complete DP and partial oracle. Including these five additional controls the combined DP has386 optimum/bag-rank comparisons,3114 nodes/cut checks,6454 side tests,3779 retained entries/7558 partial-oracle entry comparisons; all exact.
* Explicit residual-complement control r=3: naive residual intersection3, intrinsic0, alternate complement0, full-system cut rank0.

All growing values follow from the stated analytic constructions. All exact algorithms above depend on the measured actual projection, affine parameters, and verified hard-graph decomposition. There is no assertion of universally favorable acquisition, generic tractability, or broader complexity inclusion.
