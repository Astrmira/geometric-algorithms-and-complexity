# Capacity-constrained binary linear matroid parity by exact integer resource row-basis compression and Pfaffian coefficients

C4, 2026-12-28. Pure finite-field algebra, exact capacity counting and ordinary linear matroid combinatorics. The preceding universal circuit-multiplicity split reduction leaves a capacity-constrained GRAPHIC BLOCK packing problem. Its previous exact conditional backend enumerated all larger blocks and every item touching any binding resource. This note removes the latter potentially huge enumeration for the paired remainder: exact capacity feasibility of SIZE-k paired independent sets can be solved in randomized polynomial time for fixed rational row rank r of the binding resource-count matrix, or quasipolynomial for r=O(log N). All actual integer resource counts are reconstructed from a true row basis; the generating method is Pfaffian coefficient interpolation with random projection and item markers, with one-sided decision error and checked witness recovery. It is valid for represented binary linear matroid pairs, not just graph incidence columns. No claim that arbitrary larger block items are parity, that r is universally small, or that NP inclusion follows.

Dependencies: C4 exact generic paired-rank Pfaffian mother in c4-benign-abstract-ranktwo-cycle-subchart-exact-minimum-vertex-split-residual-colored-component-swap-activation-graphic-matroid-parity-Pfaffian-rank-proof-20261228.md; C4 universal actual capacity/block objective in c4-benign-abstract-universal-cycle-split-residual-local-circuit-multiplicity-two-odd-parity-capacity-feasible-graphic-block-packing-measured-exception-parity-backend-proof-20261228.md. Credit standard linear matroid parity Pfaffian identity and actual count-basis compression ideas; B4 independently confirmed no identical frozen capacity/count-basis Pfaffian theorem in their lane. The present proof supplies its precise degree, finite coefficient and witness conditions directly.

## 1. Exact paired-item capacity model

Let L be a finite set of actual items. Every item i carries two distinctly labeled columns u_i,v_i in F2^b (e.g. the actual graph pair-block incidence columns after a verified graphic contraction). Independence of a selected item set I means ALL 2|I| columns of its selected pairs are jointly linearly independent. Equal or zero columns are allowed as input; their item may be unusable, correctly reflected in the rank test. Items have distinct IDs even if their two columns or resource incidences agree. No graph-specific independence substitute is made.

Let A∈{0,1}^{h×L} be the actual resource occurrence matrix and cap∈Z_{>=0}^h actual integer capacities. Feasibility requires

    A 1_I <= cap

as ordinary INTEGER inequalities, together with paired column independence. This is exactly the paired residual optional-item problem after the previous circuit split construction's local capacities and larger-item choices. (The rows may include nonbinding constraints, which can safely be discarded when capacity at least the entire row sum; a negative capacity rejects that branch. Resource-free instances have h=0.) The algorithm here also works if all constraints are kept.

We first solve existence of a feasible independent item set of a prescribed cardinality k, with checked recovery; then solve maximum cardinality by searching k. These are two distinct algorithmic steps, not a false inference from a maximum unconstrained parity rank. Trivially reject k>L or 2k>b. The k=0 case is feasible exactly when all capacities nonnegative, with the empty witness.

### 1.1 Exact rational resource row-basis compression

Take a basis of the ROW space of A over the RATIONAL numbers, choosing actual independent rows of A and putting them into an r×L matrix B. (Use exact rational Gaussian elimination; r may be zero.) Because B is an actual row subset, its entries remain 0/1, crucial for polynomial degree below. Compute the unique rational row-coordinate matrix T satisfying

    A = T B

by exact elimination in the actual A columns. All computations here are rational/integer, NOT binary modular ones: the resource constraint is an actual count of selected items. The binary rank of A may be smaller than its rational rank, and substituting it would not in general recover those counts. Exact rational bit complexity is polynomial in the finite resource matrix (solutions of integer linear systems have polynomial encoding by determinant bounds).

For any selected I of size k, define its BASIS COUNT vector

    sigma(I)=B 1_I ∈ {0,...,k}^r.

Then its COMPLETE actual resource vector is exactly

    A 1_I = T sigma(I)

by the literal rational matrix identity. Thus a candidate integer coefficient profile sigma is capacity-acceptable precisely when T sigma has nonnegative integer coordinates with T sigma<=cap. Additional integer check is harmless (and useful for diagnostics), since every true item profile has an integer full resource vector. Rational coefficients in T may be negative or fractional. This reconstruction, not any exponent lifting modulo the finite field, is how the physical resource capacities are tested. No huge rational coefficient is used as a polynomial exponent: only the actual 0/1 entries of B are used. This is the key improvement over enumerating all items involved in binding resources.

The number of possible basis profiles at cardinality k is at most (k+1)^r even if there are many binding resource rows or high total item incidence. If r=0, all resource rows are zero and only the empty profile is needed.

## 2. Exact paired-set coefficient identity with random row projection

For k>=1, let P be a 2k×b matrix of independent scalar variables, to be later evaluated over a finite extension field of F2. Project each actual column to

    U_i = P u_i,    V_i = P v_i.

Introduce mutually distinct item variables t_i, and r formal exponent variables y=(y_1,...,y_r). Define the alternating 2k×2k matrix polynomial

    F(P,t,y) = sum_i t_i * y^{B_:,i} *
                            ( U_i V_i^T - V_i U_i^T ),

where y^{B_:,i}=product_{j:B_{j,i}=1} y_j. Since each actual basis row B is binary, this monomial uses each variable at most once. In characteristic two the minus equals plus; matrix is still alternating with zero diagonal. Denote its Pfaffian by

    G(P,t,y) = Pf(F(P,t,y)).

By the paired-column Pfaffian minor-summation identity proved in the preceding exact generic parity rank theorem,

    G(P,t,y) =
       sum_{I⊆L, |I|=k}
          det([P u_i, P v_i]_(i in I))
          * (prod_(i in I) t_i)
          * y^{B 1_I}.

Here pair columns are adjacent in any fixed common item order. The identity can equivalently be obtained by expanding the kth exterior power of the two-form sum, dividing by k! over characteristic zero and reducing the resulting INTEGER polynomial identity modulo two; no division by k! in the binary field is used. This is a genuine paired-column determinant sum: no term from choosing only half of one item appears, and no term choosing an item twice survives. Each y exponent is the actual ordinary integer vector sigma(I), not its residue modulo any integer.

Consequently for every candidate basis profile sigma∈{0,...,k}^r,

    G_sigma(P,t) = [y^sigma]G(P,t,y)
       = sum_{I: |I|=k, B1_I=sigma}
            det(P C_I) * prod_(i in I)t_i,

where C_I is the b×2k matrix of actual pair columns. This polynomial over F2 in P,t has the EXACT following nonzero characterization:

    G_sigma is not the zero polynomial
      iff some item set I of SIZE k has that basis count profile
          and ALL its 2k columns independent.

If the actual columns of I are dependent, every projected determinant is identically zero. If they are independent, there exists a 2k-row linear projection P attaining nonzero determinant: extend a left inverse on their independent span (e.g. choose an independent row minor), or choose P so those projected columns are the standard basis. Therefore det(P C_I) is a nonzero polynomial in P entries. Different actual item sets give DIFFERENT t monomials EVEN if their columns and/or resource counts coincide; thus no such nonzero determinant coefficient can identically cancel with another set's contribution. This proves the equivalence and is the reason to mark actual item IDs. It is not a claim on arbitrary evaluations of the t coefficients.

For each sigma the total degree of G_sigma in the entries of P and in the t_i combined is at most 3k (determinant degree 2k in the projection entries, item-marker product degree k). The degree of G in EACH exponent variable y_j is at most k, because each selected item contributes at most one to that true basis count. These bounds are independent of the size or rational coefficient magnitude of T and of the number of dependent resource rows.

Thus size-k capacity-feasible paired independence exists iff at least one sigma with acceptable full counts T sigma has a nonzero coefficient polynomial G_sigma. The row-basis compression and item-marker polynomial handle all actual capacities, not merely one scalar cost or modular count.

## 3. Exact finite-field coefficient interpolation and one-sided oracle

Choose a finite extension GF(q), q=2^s, with q>=k+1 and sufficiently large further bound below. Sample EACH entry of P and EACH item weight t_i uniformly independently from this field. Important: fix this sampled P,t throughout ALL y-grid evaluations of this oracle call. We are interpolating ONE fixed evaluated polynomial, not a different randomized polynomial at every grid point.

Let a_0,...,a_k be k+1 distinct field elements. Evaluate G(P,t,y) at every y in their r-fold product grid ((k+1)^r points). For r=0 the grid is a singleton. For each point evaluate the alternating numeric matrix F exactly. Compute its Pfaffian by exact determinant and field square root:

    Pf(F)^2 = det(F),
    Pf(F) = (det F)^(2^(s-1)) in GF(2^s).

The equality Pf^2=det is the usual alternating-matrix identity, proved for the earlier rank theorem and valid mod two. In characteristic two the square map is a field automorphism, hence has UNIQUE inverse given by the displayed Frobenius power (including zero). Exact determinant by Gaussian and s-1 successive squarings compute it in polynomial field arithmetic, even for singular F; there is no division by a possibly zero polynomial or pivot Pfaffian. Alternatively direct alternating elimination would work. This is why the finite-field interpolation method avoids symbolic denominator issues.

Every individual y degree is <=k, so the grid values uniquely determine all its (k+1)^r coefficients. Apply the univariate Vandermonde inverse along each dimension (or equivalently tensor product of Lagrange bases). Vandermonde matrix invertible over this field because the grid values are distinct. The interpolation is EXACT finite-field arithmetic, not numerical expectation estimation. We obtain array of coefficients evaluated at sampled P,t, indexed by ordinary multi-indices sigma∈{0,...,k}^r. For each index compute the full resource count vector T sigma with exact rational arithmetic; discard if nonintegral, negative, or violates its actual capacity. Output YES iff any acceptable coefficient is nonzero, else NO for this oracle call.

### Soundness and failure probability

If a coefficient at an acceptable sigma is nonzero after evaluation, its polynomial cannot have been identically zero. Section 2 then proves some actual independent k-pair set of that profile exists. Exact rational profile reconstruction proves it satisfies all capacities. Thus YES is **one-sided sound** for the actual finite decision problem; there are no false positive answers, regardless of sampled projection, marker weights or coincident graph columns.

Conversely if a feasible size-k set exists, fix any one of its true acceptable profiles sigma. Its G_sigma polynomial is nonzero of total degree at most 3k in the independently sampled P,t entries. The elementary finite-field polynomial zero bound implies probability at most 3k/q that this one coefficient vanishes after evaluation. (One proves that bound by induction in variables, isolating a leading coefficient and using the ordinary root bound.) Therefore this test answers YES with probability at least 1-3k/q. It may erroneously answer NO by coefficient cancellation or deficient random projection, not by an integer count relaxation. We need not union-bound all profiles for this decision guarantee; one feasible witness profile suffices. The fixed sampled polynomial and exact interpolation correctly capture all its coefficients.

Independent repetitions with fresh P,t and the same actual row-basis reconstruction amplify the one-sided test by taking YES if ANY run does. For total algorithmic confidence choose q suitable for the total number of adaptive calls as detailed below. No assumption of generic noncancellation from one deterministic assignment is made.

### Complexity

There are (k+1)^r grid evaluations of a 2k×2k matrix assembled from L projected column pairs, each polynomial in b,L,k, r and field element bit size. Tensor interpolation also costs polynomial in (k+1)^r and these parameters (e.g. successive one-dimensional inversions). An elementary coarse bound is (k+1)^{O(r)} poly(input,log q). Rank r not the number of capacity rows h controls the exponent; checking rational T sigma against all h actual capacities costs polynomial input per grid coefficient. Choosing field degree s=O(log q) gives exact finite bit encoding and polynomial field arithmetic. A concrete GF(2^s) can be constructed by enumerating monic degree-s binary polynomials and testing irreducibility with gcd/Frobenius tests (or finite smaller-factor tests); this costs poly(q) and suffices for the promised regimes below. No real-root oracle or exponential-in-h multivariate interpolation hidden.

Capacity-bearing basis rows are literal 0/1 rows of A, even when T has large denominators, so y-degree bound k is not a pseudopolynomial bound in arbitrary numeric T entries. The extension to general integer weighted resources would require a revised actual degree range and is not assumed here.

## 4. Maximum cardinality and actual independent-pair witness self-reduction

The above is a size-k oracle, not yet a full optimizer. The feasible family is downward closed (subsets preserve both independence and nonnegative resource capacity feasibility). To find maximum cardinality, one can simply test k=min(L,floor(b/2)),...,0 and stop at the first YES. (A monotone binary search is also possible under the same confidence control.) Under correctness of all oracle answers this is the exact maximum k*. All YES answers are sound even if some preceding larger-k test failed by a false negative; hence a smaller returned k is a valid achievable count, not a falsely infeasible upward relaxation. The maximum optimality guarantee is high-probability as usual.

Recover a genuine item witness with the standard decision self-reduction. Having a YES at target k, maintain its current item stock and test whether deleting a candidate item still allows size k with the SAME actual capacity vector. Run the oracle on that reduced item matrix (same physical resource rows restricted to those items; basis B,T may be reused since the rational relation stays valid on column restrictions, or recomputed). If YES, delete the item. Otherwise keep it. Repeat through all item IDs. On the event every oracle decision is correct the resulting inclusion-minimal stock permitting k consists of exactly k items: choose any actual feasible independent k-set within it, and any item outside that set would remain dispensable, contradiction. One forward pass suffices because an item whose deletion truly destroyed size-k feasibility at an earlier superset cannot become dispensable after other deletions, while still preserving feasibility. Thus the final stock is the complete selected pair set.

Check its actual size, all 2k actual column independence by exact binary elimination (or ordinary forest check for graphic), and ALL original integer resource inequalities A1_I<=cap. If any witness check fails because of a rare unlucky oracle path (e.g. retained surplus items), return UNKNOWN/retry rather than claiming a false feasible witness. A valid witness is always a true feasible set; exactness of its maximum cardinality is high-probability, not a deterministic optimality certificate merely from the witness. This is an ordinary randomized optimization guarantee, correctly scoped.

For at most L+1 cardinality calls and L deletion calls, choose q>=max(L+1,3L(2L+1)/delta) or analogous independent repetition confidence. Fresh projection/markers per query, even for adaptive subsets: conditional on every earlier result a particular new query has the one-sided guarantee above. Union bound over all calls shows probability >=1-delta that the maximum cardinality and the recovered witness are exact (and the above check). The bit complexity, including elementary field construction, is polynomial in input and 1/delta beyond the (L+1)^{O(r)} interpolation factor (use constant delta or amplify). For standalone paired packing, fixed r gives randomized polynomial time and r=O(log L) gives randomized quasipolynomial; no bound of this type for arbitrary actual resource rank is assumed.

## 5. Stronger measured backend for universal circuit-split capacity items

Return to the previous exact finite split formula. A local odd-pattern branch s fixes its mandatory local circuit groups, capacity vector b_(v,type), contracted graph nodes after mandatory hyperedges, and optional items of size |C|-1 ordinary graphic edges. Objective improvement is exactly a maximum capacity-feasible independent GRAPHIC BLOCK collection. This reduction was already proved for arbitrary circuit count patterns with optimal multiplicity <=2.

Let a be total measured local odd-pattern nullity, so <=2^a branches given complete local circuit lists. In each branch let b_big be the number of optional items whose block has size>2 (larger than a graphic pair). Enumerate every subset F of those larger blocks; reject if its actual capacities fail or its block union not a forest. Contract the chosen forest's ordinary edges and reduce the true integer capacities by F's exact consumption; remove all unchosen larger items. All remaining optional items are genuine graphic pairs on the contracted graph. Their independence after contraction is exactly independence jointly with F in the original graphic matroid. Their resource constraints are the true remaining actual capacity rows; their matrix is binary because each optional circuit has one unit of each involved type resource (type labels distinct within that circuit). Remove all now-impossible items and nonbinding rows if desired. Compute the RATIONAL row-basis rank r of these remaining binding actual resource rows, and use Sections 1–4 to obtain its capacity-feasible maximum paired item count with witness. Add |F|, optimize across the enumerated larger-item choices and odd branches, and reconstruct actual splits by the earlier safe same-label swaps.

This is exact (up to the stated randomized backend error), because every feasible independent block family determines its subset of larger items F, and the paired residual optimization exhausts what can coexist after their exact capacity and forest contraction. In contrast to the previous sufficient exception-count backend, we no longer need mark all pair items touching a binding resource; the measured complexity is its rational row rank. The number of such resources can be huge if their true count rows are dependent. We do not ignore their capacity bounds: every one is tested by T sigma. We also do not infer that arbitrary larger items are graphic parity.

Given complete local circuit encoding size M, let a be total local odd nullity, b=max b_big over branches, and r=max remaining binding-resource rational rank over the enumerated branches. Beyond the complete circuit-list acquisition cost, the exact global solver costs randomized

    2^{O(a+b)} (M+1)^{O(r)} poly(M)

at any fixed confidence, including witness construction. To apply the overall error bound over all branches and adaptive rank calls, choose q polynomial in M, 2^{a+b} and inverse desired error, and use fresh projection/markers per query. Its extension bit degree stays O(a+b+log M+log(1/delta)); even the elementary exhaustive finite-field construction costs only 2^{O(a+b)} poly(M,1/delta) in this regime, absorbed in the bound. This verifies rather than assumes the probability/bit budget for exponentially many measured branches.

For M polynomial in physical size N, a+b=O(log^2 N), r=O(log N) gives randomized quasipolynomial time, provided complete local circuit encoding is obtained in such time too. For constant r and a+b=O(log N), polynomial randomized. None of these favorable measured budgets is asserted generic on high-rank native charts. A small residual rank from the resulting actual split can feed the earlier physical unary parity matching backend; this downstream rank is separately measured.

## 6. Independent tiny finite-field resource/profile controls

Pure synthetic finite graph-pair controls, not raw physical stock. Use seven original graph vertices 0,...,6 and six actual two-edge items (all individual edge positions labeled, even if other controls were to reuse endpoints):

    i=0: (0,1),(1,2)
    i=1: (2,3),(3,4)
    i=2: (4,5),(5,6)
    i=3: (0,3),(1,4)
    i=4: (2,4),(3,5)
    i=5: (0,2),(1,6).

Their graphic columns are the ordinary binary incidence columns on seven rows. Independent item sets are counted independently by union-find on selected actual graph edges. Four resource systems are predeclared below in exact B,T presentation; A=T B in every case has binary rows. Count entries tested as actual integers. The fourth highlights true fractional recovery and rank different from binary rank.

Control 1 (r=2, repeated/dependent union, capacities force optimum two):

    B = [ [1,1,0,0,1,0],
          [0,0,1,1,0,1] ]
    T = [ [1,0],[0,1],[1,1],[1,0] ]
    cap = [1,2,2,1].

Control 2 (r=3, signed recovery):

    B = [ [1,1,0,0,1,0],
          [0,1,1,0,1,1],
          [0,1,0,0,1,0] ]
    T = [ [1,0,0],[0,1,0],[0,0,1],[1,1,-1],[0,1,-1] ]
    cap = [1,2,1,2,1].

Control 3 (r=0, no resources): B,T,cap empty.

Control 4 (r=3 rational basis, but binary row rank only two):

    B = [ [1,1,0,1,0,0],
          [1,0,1,1,0,0],
          [0,1,1,0,0,0] ]
    T = [ [1,0,0],[0,1,0],[0,0,1],[1/2,1/2,1/2] ]
    cap = [2,2,1,2].

In the fourth control the first three columns of B have rational determinant -2 (nonzero over Q) and binary dependence, and the last recovered resource row is the half-sum of those three true basis count rows. This verifies why count compression must use rational, not mod-two, rank. Nonintegral reconstructed profiles can be explicitly recognized.

Use exact GF(32) arithmetic with modulus X^5+X^2+1, checked all nonzero multiplicative inverses, and the prescribed k=0,1,2,3 only. For each control index c=0..3 and k use a fixed predeclared xorshift32 recurrence seeded with unsigned 123456789+104729*c+1009*k, taking its low five bits for each projection entry and each marker in the fixed row-major order. No reselecting weights after outcomes. At each y grid (points encoded 0,...,k) evaluate Pfaffian using determinant square root, interpolate all coefficients by exact tensor Lagrange basis. Independently enumerate all size-k item sets, compute their ORIGINAL graphic independence and true integer capacity acceptability, and compute their direct determinant sum coefficients at that same fixed P,t. The two full coefficient arrays must agree cell by cell; this verifies interpolation and actual paired-column formula even for zero/cancelled cells, not merely the maximum found.

The exact counts:

    Control 1, k=0..3:
      grid sizes       1, 4, 9, 16
      independent sets 1, 6, 13, 8
      feasible sets    1, 6, 11, 0
      nonzero coeffs   1, 2, 3, 2
      oracle YES       yes, yes, yes, no

    Control 2, k=0..3:
      grid sizes       1, 8, 27, 64
      independent sets 1, 6, 13, 8
      feasible sets    1, 6, 10, 4
      nonzero coeffs   1, 4, 7, 4
      oracle YES       yes, yes, yes, yes

    Control 3, k=0..3:
      grid sizes       1, 1, 1, 1
      independent sets 1, 6, 13, 8
      feasible sets    1, 6, 13, 8
      nonzero coeffs   1, 1, 1, 1
      oracle YES       yes, yes, yes, yes

    Control 4, k=0..3:
      grid sizes       1, 8, 27, 64
      independent sets 1, 6, 13, 8
      feasible sets    1, 6, 12, 4
      nonzero coeffs   1, 4, 7, 6
      oracle YES       yes, yes, yes, yes
      nonintegral reconstructed profile cells 0, 4, 13, 32; ALL coefficient zero.

All 234 grid coefficient cells matched the direct determinant expansion exactly (30+100+4+100). The fixed-sample decision outcomes matched actual feasible existence in these 16 tiny cardinality tests, including control 1's true capacity-infeasible k=3 despite eight independent graph pair sets and nonzero coefficients at unacceptable profiles. The 49 nonintegral reconstructed profiles in control 4 all correctly have zero coefficient; a rational half-count was never accepted as a real resource count. These finite controls are checks of exact matrix arithmetic/degree/coordinate interpretation, not a proof that random samples never vanish or a claim of generic small rank. The general one-sided failure bound and witness self-reduction were proved above; the tiny coefficient control does not purport to statistically establish them. A standalone no-dependency replay is frozen separately.

## 7. Scope

The backend uses true independent pair items in a binary represented matroid and ordinary integer 0/1 resource occurrence counts, with exact rational row-basis compression and finite-field coefficient algebra. It may handle many actual capacity resources and many items touching them provided the actual COUNT row rank is small, not merely mod-two rank. It retains all actual capacities through exact reconstruction and verifies the chosen item set in the original columns. Higher-size graph blocks in the universal native split reduction remain explicitly enumerated or need their own justified backend. The chart and complete local circuit lists are measured structural input. No arbitrary high-rank solver lower or general NP inclusion.
