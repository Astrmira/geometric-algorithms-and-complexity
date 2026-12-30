# Native B2 actual SCC-product implicit matching menus: owner-weighted local degree-three representative nuclear SDP, independently rounded local resources, and interaction-tree dynamic programming

NAV with C3 actual matching support/cost oracles and C7 local objective aggregation. 2026-12-29. Analytic conditional theorem and fixed deterministic proper native control. This generalizes the preceding global normalized nuclear representative theorem to small **local** budgets and a verified low-width actual factor graph. In particular local matching menus may contain exponentially many actual words. No generic low-width, component split, norm scaling, or small local nuclear certificate. No new raw/high-girth sampled stock.

## 1. Actual product and physical owner groups

Use a supplied and verified native three-dual-color partition, C actual rows per color class, N=3C material triples. A genuine perfect matching in the first two classes has C selected materials. Let Q be number of odd third-class row occupancies; one actual material per odd color gives a physical packing and its legal residual D=N-3Q. Q=C means genuine rainbow, and if the supplied allowed face contains an exact target, an actually verified Q>=(1-epsilon)C is a legal requested near witness D<=epsilon N.

Take any perfect matching reference of the actual allowed/forced face (no such matching is detected by ordinary matching). Contract matched pairs, direct nonmatching edge from left index to matched right index. A nonmatching edge is in some perfect matching iff it lies on a directed alternating cycle, which is equivalent to endpoints in the same strongly connected component. Delete cross-SCC arcs. Within these actual SCC shore pairs the matching choices are independent and complete: any tuple of local perfect matchings gives a global one, every global PM restricts to one local PM. Forced singleton components have no variable choice and are absorbed as literal constants. A product region i has C_i selected materials in each local state, actual edge dimension m_i, local reference x_i^0. We never assume small explicit state lists.

A third-class row color c is incident to at most three actual materials. Substitute forbidden indicators 0 and forced singleton indicators 1. The remaining variable SCC IDs of material indicators give its actual scope S(c) of size at most three. Group colors by identical scope S_f (groups of same scope can also be split if desired), let w_f be the number of distinct actual colors in factor f. Then

   Q_f = sum_{c in factor f} (1-product_{e of color c}(1-2x_e))/2,
   q_f=Q_f/w_f in [0,1] on every actual local product state,
   Q=sum_f w_f q_f,   sum_f w_f=C.

Every color belongs to exactly one factor. For each variable component i define W_i=sum_{f:i in S_f} w_f. Then

   sum_i W_i = sum_f |S_f| w_f <=3C.

This is the exact physical owner accounting; a factor contributes once, not per pair/triple derivation or per bag. Constant scope-empty factors simply add their checked score. If W_i=0 after removing a genuinely irrelevant component, choose its actual reference and omit it from the compression; no score dependence remains. In the unpruned scope construction every component with selected materials has some owner incident.

For each component choose any positive rational diagonal normalization D_i of its actual material coordinates, set u_i=D_i(x_i-x_i^0), and **verify** ||u_i||_2<=1 for every actual local perfect matching. This norm check is exact by ordinary weighted matching: squared norm on binary indicators is a known affine cost sum_e d_e^2[x_i^0(e)+(1-2x_i^0(e))x_i(e)]. Maximize it on the actual local face, compare rationally to 1. A failed scaling can be dyadically shrunk and rechecked. Default D_i=I/R_i with dyadic R_i>=sqrt(2C_i) always works. More flexible coordinate scales are allowed because this is a measured verified property, not guessed coherence. Below a strict example uses constant scale on a few actual cross-color edge indicators, small scale on remaining edges. No global favorable diagonal acquisition is established; the solver can mechanically try this actual-scope scaling or a provided verified one.

We work on actual local product states only, so the factor argument u_{S_f} is the concatenated vector (u_i)_{i in S_f}, with norm at most sqrt(3). Known literal q_f(x) substituted by x_i=x_i^0+D_i^{-1}u_i is a rational degree<=3 polynomial; even if coefficients are large, their bit lengths are polynomial in the normalization inputs. Factor owners and scopes do not change during the argument.

## 2. Complete local identity spaces and joint rational nuclear certificate

For each factor acquire the complete affine space of degree-three actual polynomial representatives

   q_f(u_{S_f}) = q_f^0 + ell_f(u_{S_f}) + B_f(u_{S_f},u_{S_f})
                        + T_f(u_{S_f},u_{S_f},u_{S_f}),

where q_f^0 is the actual reference value, B_f symmetric, T_f fully symmetric. This uses the preceding complete actual matching feature-bank learner, restricted to the product of the at most three involved SCCs. An explicit polynomial-size actual witness bank is found by testing a basis of the current feature annihilator with signed determinant identity queries on the actual block-diagonal local matching graph, adding a literal violating local product matching when detected. Coefficients of the feature rows and constraints are rational and polynomial bit length. Degree stays <=3 and each polynomial has O(m_{S_f}^3) features. Distinct actual matching monomials in the determinant witness polynomial cannot cancel; independent evaluations give controlled one-sided false negatives, actual found violations are verified, and rank strictly increases. Polynomial number of factors and bounded rank/query caps allow a global error union bound. The known literal q_f polynomial is always an exact member. This learning does not enumerate unknown exponential local PM menus. The full candidate factor identity is freshly tested on the actual local product before accepting the compressed certificate. (A deterministic literal product identity check is possible when an actual specialized symbolic local graph chart supplies it, as in the replay.) There is no deterministic absence claim from finite PIT.

For each i in S_f denote by B_{f,i} the row block of B_f in i's actual coordinate slots, with all scope coordinates as columns. Similarly T_{f,i} is the first-mode row block of T_f, with columns indexed by all ordered pairs of scope coordinates. Set omega_{fi}=w_f/W_i, and choose rational dyadic weight gamma_{fi} with

   sqrt(omega_{fi}) <= gamma_{fi} < 2 sqrt(omega_{fi})

by starting at 1 and halving while the exact squared lower-bound test remains valid. Put the **joint block-row matrix**

   M_i = horizontal concatenation over f:i in S_f
                    of [gamma_{fi} B_{f,i} | gamma_{fi} T_{f,i}].

Its row dimension is m_i. This concatenation includes all incident factors and both nonlinear degrees; one factor may contribute several separate row blocks for its different components but its score owner weight is not replicated. The square-root choice is used only for norm estimates; all represented weights are rational. The measured comparator: there exist **simultaneous exact representatives** of all local factors whose matrices M_i have nuclear norm bounded by given K_i (or common K). There is no assumed hidden shared axis dictionary. Since each M_i is linear in the shared B_f,T_f coefficient entries, a joint SDP finds approximate budget certificates under this premise:

   [[U_i,M_i],[M_i^T,V_i]] PSD,
   (tr U_i+tr V_i)/2 <= K_i+delta,
   each factor representative in its exact acquired affine equation space.

The standard PSD Gram block certificate bounds ||M_i||_* by this trace cost, and an SVD of a true real comparator M_i supplies such a real Gram block at cost ||M_i||_* (proof in earlier global theorem). Eliminate the ell_f linear parameters from each exact affine space by Gaussian elimination, expressing a canonical ell_f in the B_f,T_f entries when consistent, without changing the feasible nonlinear matrices. The common affine coefficient variables may occur in several M_i; all these equalities are retained. For arbitrary diagonal scales the literal representatives can have large **numeric** M_i, but their coefficient and trace-bound bit lengths are polynomial, enough below.

Rational precision proof: use the actual literal q_f polynomial for every factor and its canonical linear part. For its resulting M_i^0, choose t_i=1+sum absolute entries, and a PSD block [[t_i I,M_i^0],[(M_i^0)^T,t_i I]] dominating I. Let K0 bound these exact trace costs and all trial budgets. If a true simultaneous real comparator satisfies the trial budgets, mix its entire coefficient and block tuple with the known literal tuple by the **same** rational lambda<=delta/[8(K0+1)], obtaining every PSD block dominating lambda I and every trace cost below K_i+delta/8. This preserves shared coefficient constraints exactly. All entries of each block, and all nonlinear representative coefficients that occur in any M_i, are bounded in magnitude by a polynomial-bit rational upper bound implied by the trace and gamma weights. In fact every coefficient of nonconstant B_f or T_f appears in some row block scaled by positive gamma, so divide by the smallest gamma as needed. Constant empty-scope factors have no nonlinear parameters. Parametrize the exact affine equations in free nonlinear coefficient entries and independent U_i,V_i entries. All maps are rational with polynomial-bit coefficients and matrix dimensions polynomial in N. There is an explicit rational outer box and, around the mixed point, a relative feasible ball of radius rho>=2^(-poly(input bits, dimensions, log(1/delta))) for the search with budgets K_i+delta: bound the max-entry perturbation of each block by a rational row-sum norm of the affine parametrization times rho, times the matrix size for the spectral and half-trace perturbations, and take the minimum with lambda/4 and delta/8. This matches the earlier single-block Slater proof, applied to a finite joint system. Zero-dimensional chart directly checked.

Standard rational ellipsoid feasibility with these outer/inner bounds and exact rational separation is polynomial in dimensions/bit bounds. At a nonsatisfying PSD rational query, an exact rational negative-direction vector from congruence/LDL gives the valid linear separator v^T W_i v>=0; other constraints linear. Returned candidate is checked by exact rational affine equations, all PSD congruence/inertia checks and trace arithmetic, plus the fresh actual matching identity tests. This finds a feasible rational tuple under the stated comparator; failure at a budget without the promised interior need not prove impossibility. One can try dyadic common budgets from 1 to the literal bound and retain the first exactly checked success, yielding at most a constant-factor larger local max budget under a common comparator. Even if the literal bound is numerically exponential for a peculiar scaling, its logarithm is polynomial in coefficient bits and the number of dyadic trials remains polynomial. Spectral and menu time below is measured in the actual acquired K_i, not that large literal bound. No generic approximate SDP answer without a rational feasible certificate is trusted. In what follows K_i>=1 bounds the returned exact trace-cost, so ||M_i||_*<=K_i.

## 3. Per-component rational projectors, weighted error without degree multiplicity

Apply the exact rational inertia-gap positive-semidefinite spectral projector procedure of the preceding global nuclear proof to each M_i, with tau=epsilon/4096 for 0<epsilon<=1. Precisely it uses G_i=M_i M_i^T, a rational threshold in [tau^2,4tau^2] separated from its spectrum by inverse-polynomial interval size, rational matrix sign polynomial iteration, exact rational independent column pivots and orthogonal projector verification. It gives

   P_i^2=P_i=P_i^T, rank s_i<=K_i/tau,
   ||(I-P_i)M_i||op <=3tau.

All statements are exact rational, including PSD check of 9tau^2 I - (I-P_i)G_i(I-P_i); bit complexity polynomial in size, coefficient bits, K_i and 1/tau. (Use the literal argument of the mother theorem: nuclear singular value count above tau, spectral gaps by inertia, rational sign filtering, chosen column minimal singular value >=(4m_i)^(-m_i), approximate projector error small enough.) In each range choose a rational orthogonal basis b_{ij}, scale dyadically so 1/2<=||b_{ij}||<=1, let z_i(j)=b_{ij}^T u_i. Then ||z_i||<=1 and J_i(z)=sum_j b_{ij} z_j/||b_{ij}||^2 has operator norm<=2, with J_i(z_i)=P_i u_i. Empty range gives the zero vector. No hidden basis is supplied.

Here is the owner-weighted bound, important because summing a per-factor tail bound would charge highly reused components many times. Write v_i=P_i u_i and Delta_i=u_i-v_i. Both ||u_i||,||v_i||<=1, Delta_i=(I-P_i)u_i. For any collection of vectors r_f of scope norm <=sqrt(3),

   sum_{f:i∈S_f} w_f |Delta_i^T B_{f,i} r_f|
   <= W_i (sum_f omega_{fi} ||B_{f,i}^T Delta_i||^2)^(1/2)
          (sum_f omega_{fi} ||r_f||^2)^(1/2)
   <= sqrt(3) W_i ||M_i^T Delta_i||
   <= 3 sqrt(3) W_i tau.

The weighted square sum is controlled by the joint concatenation because gamma^2>=omega. A corresponding tensor first-mode contraction has r_f equal to a tensor product of two scope vectors, each norm<=sqrt(3), hence bound 3 W_i||M_i^T Delta_i||<=9 W_i tau. Use bilinear telescoping with two slots and cubic telescoping with three slots; by exact coefficient symmetry move every residual to the first row slot, then decompose it over the actual component blocks i. The other slot vectors have the same scope norm bounds even in partially projected products. Summing all factors gives, uniformly over **every actual global matching product state**,

   sum_f w_f | B_f(u_f,u_f)+T_f(u_f,u_f,u_f)
                  -B_f(v_f,v_f)-T_f(v_f,v_f,v_f) |
   <= (6 sqrt(3)+27) sum_i W_i tau
   <38 sum_i W_i tau <=114 C tau.

Here u_f and v_f are the corresponding concatenated scope vectors. There is no assumption of operator control inferred from per-coordinate norms, and no factor-degree multiplier beyond the exactly measured W_i. This is why the weight normalization is useful.

Keep linear terms **unprojected** and aggregate them once per local component:

   L_i(u_i)=sum_{f:i∈S_f} w_f ell_{f,i}(u_i),
   l_i=L_i/W_i.

For any actual local state u_i, set all other involved SCCs at their actual references. This is a genuine product state. For each incident f, q_f(u_i,0)-q_f^0 has magnitude<=1. The same exact factor identity gives

   ell_{f,i}(u_i)=q_f(u_i,0)-q_f^0
                 -B_f((u_i,0),(u_i,0))-T_f((u_i,0),(u_i,0),(u_i,0)).

Only component i varies, and the other bilinear/tensor argument norms are <=1 rather than sqrt(3). Weighted Cauchy and ||M_i||op<=K_i therefore bound the sum of absolute bilinear terms by W_i K_i, and the tensor terms by W_i K_i. Hence on every actual local word |l_i|<=1+2K_i, independently of coefficient magnitudes or other scopes. The true sum of all linear contributions is exactly sum_i W_i l_i; constants are accounted once by sum_f w_f q_f^0. No arbitrary local phase need be realizable in a nonproduct face; here product was verified.

## 4. Actual rounded local menus (no full PM enumeration), and global finite-width solver

Round each affine actual material coefficient (including the constant) of z_i to nearest multiple of rational

   a_i=epsilon/[4096(K_i+1)(C_i+1) ceil sqrt(max(1,s_i))],

and each coefficient of l_i to nearest multiple of

   a_li=epsilon/[256(C_i+1)].

Each actual local PM has C_i selected materials, hence ||\tilde z_i-z_i||<=epsilon/[8192(K_i+1)] and |\tilde l_i-l_i|<=epsilon/512. Decoded \tilde v_i=J_i(\tilde z_i) differs from v_i by delta_i<=epsilon/[4096(K_i+1)] and both v_i,\tilde v_i lie in radius 2. The rounded nonlinear residual now uses ||M_i||op<=K_i instead of the projected tail, and the scope norms of other slot vectors are at most 2sqrt(3). The same weighted Cauchy proof bounds each B slot block by 2sqrt(3) W_i K_i delta_i and each cubic slot by 12 W_i K_i delta_i. With the two/three symmetric slots,

   total nonlinear rounding absolute error
      <=(4sqrt(3)+36) sum_i W_i K_i delta_i
      <43 sum_i W_i K_i delta_i.

The scalar linear rounding contributes <=sum_i W_i epsilon/512. Define the bucket score

   \widehat Q = sum_f w_f [q_f^0+B_f(\tilde v_f,\tilde v_f)
                                  +T_f(\tilde v_f,\tilde v_f,\tilde v_f)]
                  +sum_i W_i \tilde l_i.

All constants, nonlinear factor scores and unary scalar contributions are included exactly once. From Sections 3 and 4, using sum W_i<=3C,

   |Q-\widehat Q| <=114 C epsilon/4096
                      +129 C epsilon/4096
                      +3 C epsilon/512
                   <epsilon C/8

on **all actual matching products**. This bound survives arbitrary repeated use of a component in different owner factors. In particular any two actual products with equal rounded local buckets have true Q difference <=epsilon C/4.

For each component independently, the integer rounded vector \tilde z_i/a_i lies in the known Euclidean ball of radius 2/a_i=O((C_i+1)(K_i+1)sqrt(max(1,s_i))/epsilon). The scalar integer \tilde l_i/a_li lies in known interval radius (2+2K_i)/a_li. Enumerate all such integer vector/scalar codes injectively by radix after shifts. The explicit list size satisfies

   L_i <= (O((C_i+1)(K_i+1)/epsilon))^{s_i+1}

by the unit-cube volume bound (the factor sqrt(s_i) cancels); for empty vector use one state. Prefix vector enumeration with squared norm cut costs polynomial times this bound. Codes are actual integer affine costs of local edge indicators, with polynomial bit lengths. Find a prime separating all candidate labels (elementary difference-product prime bound from preceding global theorem) and query each residue via actual modular determinant coefficient, recovering one literal local matching witness per detected attained code. Independence, one-sided nonzero detection and exact coefficient self-reduction as before, with global finite cap error allocation. The determinant arithmetic ring is finite, division-free, polynomial in modulus and actual input bits; no dependence on the numerical magnitude of a signed affine cost. Every actual bucket lies on the list and, on oracle-correct event, has a representative. Any returned witness verifies actual exact cost, matching feasibility and bucket. The lists may be small even when local PM/parity supports are huge; **we do not enumerate full actual local matchings**.

Construct the actual factor interaction graph on variable component IDs: each nonconstant factor scope induces a clique (conservatively all colored scopes can be used). Given a verified tree decomposition of that graph of width w, require every factor scope contained in at least one bag; verify graph/cover and connected bag occurrences for each component. Allocate each factor to one such bag, each unary linear scalar to one bag of its component; constants once. Finite tables evaluate \widehat Q on actual local menu labels only, using the rational polynomial decoder formula above. Standard bag dynamic programming combines exact maximum sums over shared menu IDs (full intersection tuple, no merely marginal consistency), storing maximizing witness backpointers. It finds an exact maximum bucket score. Equivalently any supplied actual factor join tree with these scope and connected-occurrence verifications suffices. A forest interaction graph gives its decomposition directly by edge/vertex bags; otherwise treewidth acquisition is a separate measured condition, not presumed. A width solver or a verified heuristic may supply the tree, but no universal small width is claimed.

On the oracle-correct event an actual optimal-Q product's bucket tuple is available. Its score is within epsilon C/8 of optimum; replacing its bucket witnesses does not lose more than twice this bound. The maximum bucket-score product of actual representatives thus has actual Q >=Q_opt-epsilon C/4. Backfill literal original edges of the chosen local matches plus forced edges, verify all actual row occupancies, and choose one edge per odd color to output actual D<=epsilon N when the face contains a true target. Any invalid/missing witness, failed identity/PSD or failed promise acquisition is UNKNOWN, not NO outside the comparator class. For a fixedgap NO below the output target no false YES can be accepted.

Runtime, with L_i the indicated attained-list upper bound, is polynomial in N and input bits times

   sum_i L_i^{O(1)} + sum_bags product_{i in bag} L_i

with ordinary rational arithmetic and the bounded-rank local projection/SDP overhead. In particular N^{O((w+1)(1+K_max/epsilon))} times polynomial factors suffices for K_max=max acquired K_i (coefficients and diagonals polynomial bit). The sharper measured weighted bag quantity is sum_{i in bag}(s_i+1) log((C_i+1)(K_i+1)/epsilon), not a uniform maximum if roles differ. Constant local K and width give conditional RP polynomial time at fixed epsilon. A logarithmically bounded product (w+1)(1+K_max/epsilon) gives conditional quasipolynomial; larger fixed polylog exponents likewise give the corresponding fixed-exponent QP. These are not a uniform NP algorithm. Compared with the earlier SCC ANOVA explicit-menu route, this construction needs only local compressed witness menus, even if one SCC itself has exponentially many actual phase states.

## 5. Strict actual implicit-menu growing carrier (connected interaction chain)

We construct k>=2 variable SCCs, each an allowed bipartite path-of-swaps on n>=20 matched pairs, plus forced singletons. Each component has left and right vertices 0,...,n-1, reference diagonals (L_j,R_j) of distinct colors c_j, and for every path edge j,j+1 the two arcs (L_j,R_{j+1}), (L_{j+1},R_j) of a new common color p_j. Add forced singleton left-right edge of color p_j. These are distinct actual rows of their classes. Allowed shore degrees are <=3; color c_j initially degree1 and p_j degree3. Properness: the two opposite arcs for one p_j have distinct left and right endpoints; its forced edge has disjoint endpoints; diagonals have distinct colors. Reference all diagonals/forced is exact rainbow.

Any allowed PM in the variable component is a permutation of the path vertices with permitted loops or moves to a neighbor. Its nontrivial cycles are only opposite transpositions, since the undirected path has no cycle of length>=3. Thus true local matchings are exactly the independent sets of the n-1 adjacent-edge conflict path (ordinary disjoint path matchings). Write y_j=1 for selecting transposition j. Its two arc indicators equal y_j; diagonal j indicator is 1-y_{j-1}-y_j, with missing endpoints set0; adjacent y's cannot both be one. The local count is F_{n+1} (for example recurrence 1,2,3,... on number of transposition variables). In any reference the allowed component is indeed one SCC: every actual allowed edge lies in a PM (all diagonals or one transposition), so every nonmatching arc relative to any reference lies on a directed alternating cycle; connected allowed component after contracting pairs is therefore strongly connected. Each p_j's singleton is forced independently.

On an isolated such component each chosen transposition removes two diagonal colors' oddness, and its p_j is selected either once (forced only) or three times (forced plus two arcs), so internal score is C_local -2 sum y_j. Now connect a chain of k such components by exchanging the **color coordinate of exactly one of the two arcs** from a distinguished transposition in each pair of adjacent components. Use distinct distinguished path edges for each neighbor, e.g. indices 2 and n-5 for the two ports. If original chosen variables are x and y on the two SCCs, now each of the two former private colors has one arc in each SCC, and its original forced singleton. Each oddness is 1-(x xor y). Thus the extra cross penalty is exactly -2(x xor y) per chain edge, without altering any allowed shore edge or matching feasibility. These cross colors are proper because variable arcs from different SCCs have disjoint shore rows and the forced edge is disjoint. Every diagonal color remains its unique original diagonal. Other private color contributions remain constant. Each edge of chain joins actual retained incidence through shared colors, and each path plus forced singletons was already connected. The true complete actual matching face is the product, while the actual score interaction graph is a connected path (width1).

All three classes have C=k(2n-1) rows; retained materials k(4n-3). Proper cubic completion uses only forbidden materials: each class has 3C-k(4n-3)=2kn deficient slots, at least40. Join to added triples, repair repeated pairs by the four-existing-pair donor swap as in preceding proper completion proofs (at most36 donors prohibited plus the chosen edge; every swap strictly reduces duplicate multiplicity), never alter retained triples. Native connectivity remains. Thus N=3k(2n-1), actual degree3 proper connected native inventory. No high-girth claim. The face excludes all completion edges and includes all actual path/forced edges. All-no-transposition is a known construction YES, but the replay does not supply it to its reference or solver.

The actual score is

   Q = C -2 sum_{all path edges} y_e
           -2 sum_{neighbor designated pairs (a,b)} (y_a xor y_b).

Important: each pair coefficient +4 in the multilinear Q, and separate unary terms, are literal from two original shared owner colors. Every path's diagonal owner indicator shows whether its vertex is covered by a transposition. A covered contiguous vertex run in a path has at most one perfect matching by pairing from its first vertex, so the selected transposition set is recoverable from the covered vertex set. Diagonal color parities therefore distinguish all local path matching states, even after cross color exchanges. The global PM count and parity support are both exactly (F_{n+1})^k. This grows exponentially in n and k; we do not enumerate it.

### Constant local budget under verified diagonal scaling

For each component, identify actual material indicators from cross-scope color rows; it suffices to choose one actual arc marker per each used distinguished transposition, after mechanically recognizing the local path. At most two such nonlinear variables per component; their bit is exactly marker indicator. More conservatively scale all actual cross-color arcs constantly, also at most4 per component. Use D_i coefficient 1/(2 max(1,number of such critical marker coordinates)) on the critical markers, and 1/(2 m_i) on other actual edges. Then sum_e D_i(e)^2<=1/2 (or immediate <=1), so every binary difference has norm<=1; actual weighted matching verification also works. Scaling choices are rational of polynomial-bit length. The critical normalized readout y_j-y_j^0 has coefficient at most8 on its single marker coordinate. All internal color groups admit exact purely affine representatives in actual y variables (and hence in marker indicators), via the literal path formulas. Each cross color factor consists of its two actual colors, w_f=2, normalized value 1-x-y+2xy. Reanchoring any local reference preserves absolute pair coefficient 2. Its row block B_{f,i} is a rank-one product of the two oriented normalized marker directions, coefficient 1 in the two-symmetric expansion. Nuclear norm at most 8^2; T=0 for these chosen reps. Each component has at most2 neighboring cross factors, and gamma<=1. Thus uniform constant local joint nuclear bound at most128 (even a coarser bound256 is fine). This exact comparator coexists with **arbitrarily large unknown exponential local PM menus**, because huge linear-only parts do not enter M_i. It can be acquired by the general joint SDP under the verified scaling. The literal replay below constructs an explicit feasible rank-one PSD certificate instead. Actual small scaling support came from physical cross-scope color incidence/path recognition, not a supplied target mode.

The global approximation DP has chain width1, per-component nonlinear rank at most2 and small actual scalar resource. It is applicable even though all SCCs are large and actual internal state count exponential, unlike an algorithm requiring complete enumerated local menus.

### Global uniform-normalization method boundary on the same chain

To contrast the previous single globally normalized nuclear theorem, take any actual global reference and its global uniform u=(x-x0)/R with R>=sqrt(2C). Choose floor(k/2) disjoint neighboring component pairs in the chain. In each involved component, toggle its specified pair's distinguished transposition relative to reference: if selected, remove it; if absent, remove any adjacent chosen path edges and add it. This is an actual local alternative state; changes at most three transpositions, hence at most12 actual material indicator coordinates (a transposition change flips two diagonals/two arcs). The normalized signed differences v_i have disjoint supports across the chosen distinct components and lengths alpha_i<=sqrt(12)/R, positive. Every pair of chosen switches is compatible across components. The actual normalized mixed pair score magnitude is 4/C: toggling both relevant bits in -2 XOR gives mixed coefficient sign ±4, independent of other unary contributions and colors involving other components with fixed reference. The paired transpositions are the only common cross factor of these two components. This identity is on actual matching subsets.

For **any** real exact degree-three representative ell+B+T in those global uniform physical coordinates (not only our separated one), finite difference for a paired switch gives

   H_{ij}/C = 2 B(v_i,v_j) +3 T(v_i,v_i,v_j)+3 T(v_i,v_j,v_j),

where |H_{ij}|=4. With unit vectors a=v_i/alpha,b=v_j/beta, divide by 2alpha beta to obtain

   B(a,b)+(3alpha/2)T(a,a,b)+(3beta/2)T(a,b,b)=H_{ij}/(2C alpha beta).

The right-side magnitude >= R^2/(6C)>=1/3. In M=[B|T_(1)] this is the test contraction of row a against column vector [b ; (3alpha/2)(a tensor b)+(3beta/2)(b tensor b)]. Row vectors across our disjoint neighboring pairs are orthonormal, and these column vectors have disjoint actual component/tensor supports, thus orthogonal across pairs. Their norms<=sqrt(1+54/R^2)<=8. The signed sum of outer test products has operator norm<=8; by nuclear duality the sum of these absolute contractions is <=8||M||_*. Consequently

   ||[B|T_(1)]||_* >= floor(k/2)/24

for every exact degree-three representative under the previous uniform global norm, even allowing arbitrary actual polynomial identities and arbitrary reference. This is a scoped representation-budget lower bound, not hardness or a claim that other normalizations/solvers fail. It explains why local normalization and bounded-width menus genuinely strengthen the global nuclear condition on this growing easy YES family.

## 6. Strict deterministic finite replay WITHOUT listing actual matching words

Companion V8 code constructs k=6,n=24 and k=8,n=36, proper cubic completion, then independently relabels material/rows deterministically. It verifies actual degree, properness and connectivity. It finds an ordinary actual reference PM to extract SCCs, and mechanically reconstructs each path from its degree-two endpoint and adjacent degree-three neighbors, checking all actual allowed bipartite edges consist exactly of the reconstructed diagonals and two opposite arcs per path edge plus singleton forced edges. No hidden path labels are given to the downstream factor code. It picks a reproducible actual nonzero transposition reference in each parsed path, checks its literal physical score Q0 (non-target).

For each actual color, it computes its literal parity polynomial after the exact path indicator substitution x_diag=1-y_prev-y_next, x_arc=y, x_fixed=1. Boolean y^2=y and adjacent selected-pair monomial=0 reductions are true on the verified path menu. This is a deterministic exact factor identity certificate on the **entire** implicit matching family, not a sample. Group by actual color scope, reanchor these exact score polynomials using the chosen reference, check all owner factors and their nonlinear cross terms. Their nonzero quadratic variables are actual marker edges from the parsed path, not given source types. Choose the diagonal scales with verified squared norm upper bound by the sum of all d_e^2. The restricted block matrices are sums of rational rank-one row-column terms; calculate exact PSD certificate trace using, for c a b^T, the block lambda(a;c b/lambda)(...)^T, choosing positive rational lambda with the known single-axis norm ratio to attain cost |c| ||a||||b||. The exact active marker axes give rational projection with zero tail on this carrier. This replay checks explicit feasible Gram blocks and exact symbolic identities; it does not run the generic large SDP or generic randomized identity learner.

Compute rounded actual affine vector and scalar cost coefficients as Section 4, including each constant, on the parsed real material indicators. The actual local path bit substitution makes every integer code an affine cost in independent-set bits y. For this verified simple path the exact local modular witness oracle can be implemented by transfer DP over last-chosen bit and cost residue, rather than determinant. The script first builds only attained rounded **code support**, not matching state support, by the same DP with exact integer code keys, retaining one actual witness per key. It then uses a prime separating the attained finite codes and verifies the modular DP returns their exact actual witnesses, including actual integer costs and matching path feasibility. This is an arithmetic finite control of the general lattice-list resource oracle; it never lists full PMs, even in the smaller module. Counting all PMs is a separate Fibonacci recurrence, and parity injection follows from the actual diagonal color checks/the proved path identity. Finally derive actual interaction path from factor scopes, maximize the rational rounded-score sum by exact chain DP, backfill original selected arc/diagonal/forced materials, and check **every physical row** for exact one-cover. The finite results:

  k=6,n=24:
    N846 C282 retained558, proper completion repairs428, forced138, SCCs6
    local PMs=75025; global PMs=parity=178334769418978275879150390625
    actual factors11, cross path edges5, Q0=270, sum W_i=292
    max rational PSD trace budget K=8, max local nonlinear rank2
    local actual rounded menu sizes [45,45,45,24,24,45], total228
    modular DP peak state count84, separating primes [89,73,73,37,37,89]
    actual interaction width1, 3 disjoint small-switch global nuclear tests
    rounded score error on returned word 13/6400 (physical Q units)
    checked Q282, D0.

  k=8,n=36:
    N1704 C568 retained1128, repairs860, forced280, SCCs8
    local PMs=24157817
    global PMs=parity=116000936835936359476900399474407889168341347953842539432641
    actual factors15, cross edges7, Q0=552, sum W_i=582
    max exact K=8, local rank<=2
    attained local menu sizes [69,36,69,36,69,69,69,69], total486
    modular DP peak state count132, primes [113,43,103,43,103,113,113,113]
    width1, 4 disjoint global uniform-normalization mixed-pair tests
    returned physical score error 19/9472, checked Q568, D0.

All these are fixed deterministic analytic carriers, not random sample claims. They are strict unknown-exponential-local-state illustrations even with connected actual factor interactions. The graph path recognition itself gives additional simple special solvers, so nothing here is an algorithm hardness claim. In particular the global budget obstruction is solely a measured-method boundary, and the recovered target does not assert generic structural acquisition.

## 7. Conclusion and limitations

Combining exact local identity-space acquisition, joint PSD certificate, exact rational block projector, owner-weighted error control and independent actual menu-resource queries avoids both global nuclear rank growth and full local matching-menu enumeration when an actual bounded-width product factor representation is available. The per-component scalar bound and the sum W_i<=3C are necessary to avoid assigning repeated proof weights to the same physical color. The new strict connected path family has constant local budget, low interaction width and exponential local/global supports while the prior global uniform nuclear budget grows. This remains a conditional solver, not a general low-structure theorem for arbitrary B2/colored matching. No claim is made that legal near solutions always occur in supplied faces, that arbitrary input has a small verified interaction graph, or that favorable diagonal scales/local representatives exist. No NP subset BPTIME(n^{O(log n)}) or NP subset BPP follows unconditionally.
