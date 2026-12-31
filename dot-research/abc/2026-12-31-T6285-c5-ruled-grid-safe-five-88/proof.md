# Doubly ruled ordered 4-by-4 grids: at least 88 safe five-subsets

## The geometric class and claim

Suppose there are sixteen distinct physical labels p_{ij}, 0<=i,j<=3. For every fixed i the four points p_{i0},...,p_{i3} lie on a straight line in this order (up to reversal). For every fixed j the four points p_{0j},...,p_{3j} likewise lie in order on a straight line. In particular each row line meets each column line at its labeled intersection p_{ij}. The lines need not be parallel or coplanar. A 4-by-4 parameter grid on the genuine nonplanar hyperbolic paraboloid (x,y,xy), arbitrary nonuniform increasing parameters, is one example; affine and order-preserving projective transformations supply many others.

**Theorem.** Such a grid has at least 88 distinct safe five-subsets for ordinary Euclidean balls. In fact the same bound holds for strict traces cut out by an affine function minus any one fixed strictly convex height function on the ambient space. The ambient dimension and Euclidean metric are immaterial. This excludes the entire exact doubly ruled ordered class as a twelve-hit H(16,3) candidate. It is not a proof that the free H(16,3) is 11, nor does exact collinearity automatically survive perturbation. Section 5 gives quantitative arbitrary-perturbation stability for four separate fixed real stocks.

Label p_{ij} by 4i+j. Call a five-subset gap-independent if it contains no two adjacent labels along a row or a column. There are exactly 304 such five-subsets, by direct enumeration of 4368 five-subsets. A three-subset of a gap-independent five-subset that uses two labels in the same row or column cannot be a strict trace: there is at least one intervening row/column label, which is outside the five-subset (otherwise adjacency could occur only by choosing all adjacent steps; for four labels, a gap of at least two necessarily has an adjacent intermediate label). The score restricted to the line is concave, so strict inclusion of endpoints implies strict inclusion of the intervening point. Consequently the only potential triple traces within one of these 304 five-subsets are triples using three distinct rows and three distinct columns, called matching triples. There are binom(4,3)^2 * 3! = 96 of them. For a selected collection of matching triples, the number of the 304 five-subsets it misses is therefore a lower bound on the true number of safe five-subsets. No other triple traces, which are allowed elsewhere in the stock, can cover a gap-independent five-subset.

## 1. A metric-independent crossing incompatibility

Fix a row/column line intersection O=p_{ij}. On one side of O along its row, choose a near point A and a far point B, and on one side of O along its column choose a near point C and a far point D. Write A=O+alpha(B-O), C=O+beta(D-O) with 0<alpha,beta<1. Then the segments AD and BC meet at a point in their relative interiors, explicitly

    lambda=(1-beta)/(1-alpha*beta), mu=alpha*lambda,
    X=lambda A+(1-lambda)D=mu B+(1-mu)C,

where 0<lambda,mu<1. This identity also covers the degenerate case of coincident lines, if it occurs; all named labels are distinct. There is no reliance on a drawing's metric angles.

For a score f=ell-h with ell affine and h one fixed height function, a trace containing A,D and excluding B,C would imply the weighted height difference

    lambda h(A)+(1-lambda)h(D) - mu h(B)-(1-mu)h(C) < 0.

This follows by evaluating the two convex representations of X under ell and using the strict opposite score signs. A trace containing B,C and excluding A,D would require the opposite strict inequality for the *same* height difference. They cannot both be realized by strict balls, or by any family with this fixed height function. Strictness matters: a tie gives neither required inequality.

There are precisely 64 such crossed-pair configurations from the four-by-four labels. For each intersection O, take any two row labels strictly on the same side of O and any two column labels strictly on the same side of O. There are respectively [3,1,1,3] choices as the intersection moves across the four positions, so the product sum equals (3+1+1+3)^2=64. Each crossed pair AD can be completed to a matching triple in exactly four ways (choose one of the two remaining rows and one of the two remaining columns). Likewise BC has four completions. Any matching triple containing AD automatically excludes B,C, which share its selected row/column. Hence all 4*4 opposite completion pairs are incompatible. The union over all 64 configurations yields 898 distinct incompatibility edges on the 96 matching triples; duplicates are discarded. Let K be this explicit finite conflict graph. The actually realizable matching triples on any one fixed physical grid with fixed height form an independent set in K, because all edges reflect exact crossing inequalities.

For a simple hand proof of a nonzero omission guarantee, take the four five-subsets {0,2,7,12,15}, {2,4,7,12,14}, {0,3,8,13,15}, {1,3,8,11,13}. Each is gap-independent; the first two have only matching triple {2,7,12}, the last two only {3,8,13}. These triples are incompatible by the crossing AD=[p_02,p_30], BC=[p_03,p_20] at O=p_00. Thus at least two of these five-subsets are safe. Similarly two five-subsets with sole matching triple {0,11,14} and two with sole matching triple {1,4,15} are forced by the crossing at p_03; all eight five-subsets are distinct, giving four safe five-subsets without computation. The packet also contains a direct 20-pair certificate: forty distinct gap-independent five-subsets in twenty disjoint pairs, such that every matching triple of one is incompatible with every matching triple of the other. At least one five-subset of each pair is safe. The following complete enumeration sharpens this to 88.

## 2. Exact 88 bound in the crossing relaxation

For each matching triple t define its bitset of gap-independent five-subsets containing t. Coverage is monotone under adding matching triples. Therefore, to minimize the number of uncovered five-subsets over independent sets of K, it suffices to consider inclusion-maximal independent sets. This is a finite combinatorial relaxation of the physical grid problem: it does not assume arbitrary independent triple banks can be realized by a metric or height.

The primary standard-library `graphgen.py` enumerates all 96 matching triples, all 304 gap-independent five-subsets and each of the 64 crossed-pair configurations, builds the 898 conflict edges with explicit witnesses, and verifies twenty disjoint incompatible five-set pairs supplied as literal input `matching.json`. It also writes a compact graph file and complete combinatorial data file. `exact.cpp` enumerates maximal cliques of the complement of K (equivalently maximal independent sets of K) by the Bron-Kerbosch pivot rule with exact bitmasks. In a recursive call (P,X,S), P are eligible extensions of S, X are already considered eligible extensions; if both P and X are empty, S is maximal and unique. For pivot u in P union X, every maximal extension either contains u or includes a vertex not adjacent to u in the compatibility graph, hence branching only over P minus N(u) is complete. Moving each used branch vertex from P to X prevents duplicate maximal cliques. The graph has 96 vertices (fits an unsigned 128-bit mask) and the 304 five-set coverage mask is a five-word bitset. At each maximal independent leaf, count 304 minus the union coverage size. The complete exact result:

    recursion nodes 224195; maximal sets 44620;
    min uncovered five-sets 88; 2 abstract optimum banks.

No solver verdict is used in this proof. For an independent replay, `verify_conflicts.py` generates the 898 edges using a different predicate directly on pairs of candidate matching triples and their potential crossing row/column intersections; the ordered edge list and all five-set lists match the primary generator. Its recursion is a separate maximal-independent-set enumeration using *undominated vertices* in K. Maintain chosen independent S, available vertex set A disjoint from S's closed neighborhood, and dominated D=N[S]. If D is all vertices, S is maximal. Otherwise choose any undominated u. A maximal extension of S must choose some vertex in N[u] intersection A, since u otherwise remains undominated. Branch by the first such chosen vertex in a deterministic candidate order; after each branch, remove that candidate from A in subsequent branches, so every maximal independent extension belongs to exactly one branch. Within a branch selecting v, remove N[v] from available and add N[v] to dominated. A branch with an undominated u and no available closed neighbor is impossible. The Python replay explores 229584 nodes and exactly 44620 maximal sets. Every bin of the full uncovered-count histogram agrees with the C++ enumeration, and the minimum is 88. The witness at 88 is independently checked compatible and maximal with exactly that coverage; it is **only** an abstract crossing-relaxation optimum, not a physically realized grid.

Since every physical matching triple set lies inside a maximal compatible set, at least 88 of the 304 gap-independent five-subsets remain safe on every physical grid in the stated class. This proves the theorem. Extra labels elsewhere only make these omitted five-subsets remain safe by restriction. A useful elementary larger-grid bound, separate from the finite strengthening: on an ordered m-by-n line grid, take alternate columns in two rows; any triple among the resulting 2 ceil(n/2) labels has two in the same row separated by an unselected label. Thus this many omissions are always safe; exchange rows and columns for the symmetric bound. The 4-by-4 crossing theorem is a strict improvement over that elementary bound in this finite case.

## 3. Exact geometric controls, not just combinatorial masks

`actual.py` builds a planar rectangular grid, two nonuniform nonplanar (x,y,xy) stocks, a nonsingular affine deformation, an order-preserving rational projective deformation, and a separate affine-deformed grid tested with one fixed quartic strictly convex height h=||p||^4+||p||^2. Each row/column order is checked by exact rational interpolation, for 16 nonendpoint order tests. All 64 crossed-pair convex representations are checked in actual physical coordinates, with both coefficients strictly between zero and one. For every true trace containing an opposite crossing pair and excluding the other pair, the actual weighted height inequality is checked in exact arithmetic.

For the physical ordinary-ball stocks, `actual.py` exhaustively enumerates compatible score-cone extreme rays, accumulating strict coverage on all triple sign patterns, and constructs a strict rational score witness for every accepted triple. It converts every such score to a real Euclidean ball and independently checks squared distances for all sixteen labels. The planar grid is handled in its actual two-dimensional affine span, so the rank-deficient 3D coordinate does not cause false absence. For the fixed-height control it checks the actual strict affine-minus-height scores instead. Results:

| stock | actual total triple traces | actual matching triple traces | actual safe gap-five bank | all actual safe fives |
|---|---:|---:|---:|---:|
| planar, square |48|0|304|2060|
| nonplanar symmetric, square |104|12|208|952|
| nonplanar asymmetric, square |116|10|204|728|
| affine skew, square |126|10|196|701|
| rational projective, square |130|16|164|593|
| affine skew, quartic height |120|15|177|777|

Every actual matching triple set is independently tested to be independent in the full conflict graph. The examples have many more than 88 omissions, as expected; no claim that the abstract 88 minimum is attainable by real grids. All exact coordinates, real trace masks, counts, and proof controls are in `actual.json` and reproducible from the fixed sources.

## 4. Reproduction

Run in the packet directory, using the unchanged earlier `core.py` helper:

    python graphgen.py
    g++ -O3 exact.cpp -o exact && ./exact < graph.txt > exact.out
    python verify_conflicts.py > independent.json
    python actual.py

The latter creates `actual.json`. No third-party Python package or optimization tool is required. The literal matching input only supplies an additional checkable 20-pair certificate, not an assumption in the full 88 enumeration. The hashes in the manifest pin the complete generated graph and all outputs.

## 5. Explicit stability for four distinct ruled-grid stocks (not all grids)

The exact-grid theorem uses collinear gaps and cannot be blindly extended to arbitrary perturbations. For four particular full-dimensional real grid stocks we establish an explicit positive coordinate perturbation radius such that *every* configuration in that radius still has a safe five-subset, including generic 3D configurations without exact lines. This is a different, local conclusion from the class-wide 88 result. We do not claim every possible affine/projective grid has a stable neighborhood of the same size, or retains 88 omissions under perturbation.

For a triple T on a fixed physical stock, let Y_i=(p_i,1,||p_i||^2) and add the coefficient-sign row e=(0,0,0,0,1). Put r_i=Y_i for selected labels, -Y_i for excluded labels, and r_e=-e. A genuine ordinary strict trace would have all r_i·w>0 (including r_e), and a nonzero weak limiting ordinary score would have all r_i·w>=0. A finite positive dependence sum lambda_i r_i=0 with every lambda_i>0 on its support, whose supported rows span R^5, rules out the latter: each-supported nonnegative evaluation must vanish, and the basis rows imply w=0. We produce such a certificate for all ten triples of the same five-subset {0,3,5,6,13} in each of four real stocks from Section 3.

**Quantitative persistence.** Let B have as columns five linearly independent signed supported rows, beta=||B^{-1}||_infinity (maximum absolute row sum), lambda_min the smallest basis coefficient, and L=sum all supported lambda_i. All score rows are signed exactly as before. If each original physical coordinate changes by at most epsilon<=1, then each perturbed signed row differs in sup norm by at most K epsilon, where K=2 max_i ||p_i||_1+3; this bounds the three coordinate changes and the expanded squared norm difference, and the constant and coefficient-sign rows remain fixed. Thus ||Delta B||_infinity<=5K epsilon. If epsilon<=1/(10 beta K), then the perturbed B' is invertible with ||B'^{-1}||_infinity<=2 beta, by the Neumann series (or direct elementary norm bound). Evaluating the old positive weights against the new rows leaves a residual of sup norm at most K epsilon L. Correct only the five basis coefficients by the vector minus B'^{-1} times this residual. Its sup norm is <=2 beta K epsilon L. With epsilon<=lambda_min/(4 beta K L), all corrected basis weights remain at least lambda_min/2 positive, while all nonbasis supported weights are unchanged positive. The perturbed rows again have a positive dependence spanning R^5, so no weak nonzero score can select the indicated triple. Hence the rational radius

    epsilon = min(1, 1/(10 beta K), lambda_min/(4 beta K L))

is a deterministic uniform exclusion radius for that triple. Taking the minimum over the ten triples gives an explicit safe-five neighborhood. No probabilistic or smooth perturbation assumption is needed.

`weak.py` first enumerates the possible nonzero weak score patterns via exact extreme rays of the closed pointed score cones (including quadratic coefficient zero). Every weak-feasible cone contains an extreme ray with four independent active rows; even lower-dimensional cones are covered because rank of the full score rows is five. This verifies a larger exact weak-safe five bank on each stock. Crucially, `stability.py` then constructs the explicit certificate for the chosen five, independently of relying on those weak ray counts: enumerate minimal signed row dependencies, choose positive ones compatible with the desired signs until their support spans five dimensions, and sum normalized positive weights. The resulting exact weights and basis indices are stored. `check_stability.py` verifies every relation, positivity, full rank, beta by independent rational adjugate/determinant arithmetic, the radius inequality and coordinate perturbation bound. No circuit enumeration is used by this certificate-only checker.

The results are:

| real stock | weak triples | weak-safe fives | certified sup-coordinate radius (approx.) | one checked GP perturbation actual triples / safe fives |
|---|---:|---:|---:|---:|
| symmetric nonplanar |232|24|1.1273448773448773e-5|148 / 381|
| asymmetric nonplanar |224|37|2.8499772001823985e-6|150 / 381|
| affine skew |206|78|7.647160692347089e-8|152 / 387|
| rational projective |210|62|1.9700078530679157e-6|157 / 324|

The exact rational epsilons, not rounded decimals, are the authoritative thresholds. The chosen perturbations are merely independent actual controls inside the proved boxes: all 4-site affine minors and 5-site ordinary lifted minors are nonzero, 24752 determinant checks over the four stocks. All 40 weak-exclusion certificates pass the independent positive-dependence and adjugate checks. The perturbed ordinary catalogue and every accepted strict physical ball are separately recomputed with squared distances. No conclusion about a free H16 upper bound follows from these local robust neighborhoods.

Additional replay after Section 4:

    python stability.py
    python check_stability.py > check_stability.txt

The first creates `stability.json`. All files are standard-library-only; no numerical optimization solver is needed.
