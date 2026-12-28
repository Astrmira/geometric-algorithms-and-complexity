# Output-sensitive exact non-affine color-parity support enumeration by hash-bucket purity; strict dense-compatibility actual matching face

NAV addendum, 2026-12-28. This extends the preceding mechanically acquired pair compatibility/degeneracy result: neither an affine-rank bound nor a pair-degeneracy bound nor a supplied support-size bound is needed. A random hash is used only to accelerate a genuine support-purity test. The previous C3/C7 perfect-matching parity feasibility fingerprint is the oracle, not a new fingerprint. The strict actual restricted face below has a linear parity affine rank and even COMPLETE compatibility on every actual-coordinate affine basis, yet its distinct parity support is only linear while the number of actual perfect matchings is exponential. The algorithm is output-sensitive in the non-affine support size. No generic small support, target-preserving face acquisition, or high-girth transfer of this control is claimed.

Mother:
B2-native-actual-restricted-bipartite-rainbow-matching-face-nonaffine-color-parity-pair-compatibility-degeneracy-weighted-metric-cover-support-count-random-linear-target-hash-actual-cubic-fan-neutral-cycle-exponential-PM-proof-NAV-C3-Graph-20261228.md,
particularly §2 for the bipartite parity oracle and §5c for the proper degree-three completion lemma. All references to allowed matching families are actual physical edge subsets with supplied/verified constraints.

## 1. Parity feasibility queries and exact bucket-purity condition

Let the native row partition consist of three classes L,R,U, each C=N/3 row owners, with each physical material incident to exactly one row in each class. Allowed graph G consists of L--R edges with U colors, perhaps restricted to a verified matching face and optional known fixed disjoint edge choices. For each actual original perfect matching M in the family write z(M)∈GF(2)^C for its color parity vector, with known forced-edge offset included. An additional measured h linear equations on z may be imposed. Denote the resulting TRUE parity support set by S, and S_count=|S|. This is not the affine hull. Target a=1_C. A physical rainbow perfect matching is exactly a target parity witness, and any perfect matching gives a physical disjoint packing by choosing one actual edge per odd color:

    W=wt(z),  D=N-3W=3 d_H(z,a).

The previous exact-rank all-slice limitation does not exclude small S_count: rank r can already be achieved by r+1 support vectors.

The oracle used here, reviewed self-contained in the mother §2, answers feasibility of q specified GF(2) linear parity equations on actual matchings with a one-sided randomized test: the odd-field Fourier sum of actual bipartite determinant polynomials isolates the coefficient corresponding to the target syndrome. Independent edge indeterminates give distinct monomials for different matchings; hence the formal coefficient polynomial is nonzero iff a matching exists, regardless of cancellation in any particular numerical evaluation. Field evaluation over size≥2C+1 gives false-zero probability<1/2, repeating reduces it. A nonzero evaluation has exact self-reduction to an actual matching using the same weights: partition the determinant expansion by the chosen edge at one left vertex, select any nonzero smaller summand, update the syndrome and repeat. Therefore positive reports come with genuine actual witnesses; negative reports have arbitrarily small bounded error, not deterministic infeasibility proofs. One query needs 2^{O(q)} poly(N, bit confidence) operations.

Fix ANY linear hash R:GF(2)^C→GF(2)^q, not necessarily injective. Enumerate all 2^q bucket syndromes b. Ask if the actual family has Rz=b (along with its h original constraints). For a nonempty bucket the oracle gives an actual matching M_b and parity z_b. For EVERY original color c ask the extra question

    Is there an actual matching in this same bucket with z_c ≠ (z_b)_c?

This is one additional actual color parity equation, so h+q+1 constraints. If a query is positive, the returned actual witness has parity different from z_b, proving this bucket impure. If all C answers are negative, every attainable z in this bucket agrees with z_b at every coordinate, hence the bucket is pure, i.e. its support is exactly {z_b}. This equivalence is literal and needs NO injectivity assumption on R, no affine coordinate rank bound, and no pairwise-support condition. It is conditional only on the correctness of negative oracle calls. An empty bucket of course contributes no support.

Thus a complete round with all buckets empty or pure returns the EXACT list of distinct support vectors with actual matching witnesses, except for the explicitly bounded probability of false-zero oracle calls. A detected impure bucket is always a genuine obstruction (two actual matching witnesses); even on the exceptional oracle event there are no false impure positives. Different pure buckets necessarily contain different vectors. This is stronger than simply putting a random hash on a presumed small support: it mechanically tests the adequacy of the hash, and detects a collision with actual witnesses. It can stop in the middle of a round upon detecting impurity and try another hash.

If the final list is complete, choose the parity vector of largest Hamming weight to obtain the best odd-color packing objective within the given family, with verified actual physical W,D. This is exact for that family. It is not the optimum over arbitrary original words outside the supplied face/PM family. Exact target membership is a special case. Even if a negative oracle error caused an incomplete list, every returned actual matching and its physical packing remain valid; one never reports a false legal YES.

## 2. Adaptive output-sensitive acquisition, capped and expected time

Take R with q independent uniformly random rows. For any two distinct parity vectors z,z', the probability of their hash collision is 2^-q. A union bound on unordered pairs gives

    Pr[R not injective on true S] ≤ binom(S_count,2) 2^-q.  (2.1)

The bound is on DISTINCT parity vectors, not the number of matching witnesses. Noninjectivity may be detected by the purity query; injectivity guarantees every genuinely nonempty bucket is pure. Importantly (2.1) is used only to guarantee fast termination, not to assert purity without the actual queries.

### 2a. Capped version for a decision/near solver

Choose an explicit cap q_max≤C. Try rounds q=0,1,...,q_max with fresh independent uniformly random hashes (at C one may use identity deterministically). Stop and deliver the list at the first round passing all purity tests; if no round passes, output UNKNOWN / no certified complete list. In one round there are at most (C+1)2^q feasibility questions (bucket and its C coordinate checks). Hence the cumulative count of decision-level queries is at most

    Q_max ≤ (C+1) 2^(q_max+1)

for one attempt per q. Amplify each oracle to false-zero probability ≤eta/(2Q_max), using fresh edge evaluations conditional on previous history, so with probability≥1-eta/2 all answers over the entire adaptive capped algorithm are correct. Witness self-reduction with a nonzero numerical evaluation is deterministic algebra once the nonzero value is found; even if implemented by separately amplified tests, a polynomial factor in the trial cap suffices. No probability assumption about false positive witnesses is necessary, because actual matching verification is explicit.

If the true S_count≤B and

    q_max ≥ ceil(log2(2 max(1,B²)/eta)),

or q_max=C with identity, then a fresh hash of that q is injective on S with probability≥1-eta/2, from (2.1). If an earlier round passed with correct queries, the list is already exact; if it reached this designated round the fresh hash is independent of the earlier adaptive history. Thus success probability≥1-eta (all queries correct and some sufficient hash injective). There is no need to union-bound the collision probability over earlier hashes: collisions there are diagnosed by genuine impurity queries, not accepted as evidence. No supplied B is used by the algorithm; this is only a sufficient bound for a capped run.

One round costs 2^q feasibility buckets times at most C+1 calls of oracle cost 2^{O(h+q+1)}poly(N, log(Q_max/eta)), including witness recovery. Total time 2^{O(h+q_max)}poly(N, log(1/eta)). If h,q_max=O(log N), polynomial; if h,q_max=O(log² N), quasipolynomial. Conditional on the true support size appropriate to that cap, exact target recovery or the best odd-color packing within the given family succeeds as above. For a fixed-gap native promise, verify actual W,D before accepting and use a bound strictly below the promised NO gap. A true target outside the supplied face is not covered. On an original legal-gap NO instance no physically verified below-gap word can occur; the restricted-class solver may honestly be UNKNOWN outside its support/face premise. Do not claim generic NO from capped failure.

### 2b. Fully output-sensitive expected-time variant

A support-size bound need not even be supplied to set the final cap: take successive q≤C, trying up to THREE fresh independent hashes per q, stopping at any fully pure round. Set q=C to identity if reached, guaranteeing purity regardless of support size (false zeros may omit support only on the oracle-error event). At round q use per-round failure budget eta/(2^(q+1)) and at most 3(C+1)2^q decision queries; choose the per-query repetition count accordingly. The sum of all round error budgets is ≤eta, so with probability≥1-eta all reported negatives are correct throughout the adaptive computation (including any stopping time). All returned witnesses always verify.

Let S_+=max(1,S_count). For q_0=ceil(log2(2S_+²)), and q≥q_0, an individual fresh hash fails to be injective with probability ≤2^(-(q-q_0+1)) (more conservatively the same bound follows directly from (2.1)). The probability that all three hashes at that q fail injectivity is at most its cube. If any one is injective, no genuine impurity witnesses exist, so the purity process stops irrespective of negative oracle errors (which can only omit witnesses / stop prematurely, never invent a positive impurity). In particular the probability of *continuing* past round q is bounded by the all-three noninjectivity event, conditional on reaching that round. The per-round primitive work, over the explicitly given determinant/Fourier oracle, is at most

    3(C+1)2^q × 2^(h+q+1) poly(N,q,log(1/eta))
       = 2^h 4^q poly(N,q,log(1/eta)).

The logarithmic amplification factor is included. The expectation of the tail beyond q_0 is bounded by a constant geometric sum (and a polynomial factor in N bounds q≤C): reaching q_0+j requires failure at the preceding round, probability at most O(2^-3j), while work grows as 4^j. The initial prefix sums to O(4^q_0) times the polynomial factor. If q_0>C, using the identity at C still respects the same upper bound. Thus expected time

    2^h S_+^{O(1)} poly(N,log(1/eta))

holds for the explicit bipartite oracle, with no supplied sparsity bound. Empty support is handled by the first empty bucket. The returned complete support list is correct with probability≥1-eta, and all positive physical witnesses are certain. A high-probability running-time upper at q=O(log S_+ + log(1/eta)) follows already from the capped argument. No generic polynomial bound when S_count is exponential, and no claim of a deterministic proof of emptiness from numerical tests. This expected-time statement is not obtained by blindly growing a cap on all inputs; it uses the geometric tail and genuine purity test.

## 3. Strict actual dense compatibility even after choosing any coordinate affine basis

The previous sparse-fan control illustrates constant pair degeneracy. The following stronger different coloring preserves its exponentially many ordinary matching witnesses and tiny non-affine support but intentionally makes pair compatibility completely dense, even if repeated/affine-dependent actual color coordinates are first removed. Thus the output-sensitive acquisition is genuinely stronger than relying on a small pair-degeneracy certificate, not just a restatement of it.

As in mother §5 construct the binary outtree and reversed intree sharing root and t=2^h≥8 leaves, disjoint internal vertices otherwise. Introduce a new root r_0, redirect the inward top arcs that formerly arrive at the old root r to r_0, and add a COMMON directed trunk of K=t macro arcs from r_0 to r (K-1 new intermediate vertices). Every directed simple cycle consists of the trunk, then one outtree leaf path and its inward path, so all cycles share r_0. The t trunk target vertices v_i are distinct, each has macro indegree one, and are distinct from the leaf vertices l_i. Macro counts are 3t-3+K vertices and 4t-4+K arcs. Subdivide every macro arc u→v into u→a_e→b_e→v with private nodes. Associate diagonal bipartite reference edges and nonmatching arc edges precisely as in mother §5a, giving diagonal own vertex-color and default arc colors b_e,v,a_e. A traversed macro path has net parity response e_u+e_v, telescoping to zero around a macro cycle.

Now for each i SWAP the colors of the two middle nonmatching edges in (a) trunk macro arc i ending at v_i, (b) unique incoming outtree macro arc ending at leaf l_i. Before swap these colors respectively v_i,l_i each occurred exactly once in a nonmatching edge, since both targets have macro indegree one. Their two middle edges have four fresh private endpoint vertices distinct from each other and from v_i,l_i. Swapping does not change any color degree, creates no repeated color-endpoint pair, and affects no diagonal. All other edges keep their default proper coloring, checked as in the mother. This carrier has no extra special forced h vertex. Its reference matching is rainbow, not assumed found first by the algorithm.

Let p_i=e_v_i+e_l_i, disjoint pairs of actual color coordinates. A switched cycle at leaf j uses all t trunk paths and exactly the leaf-j incoming macro path among those modified. A swap of two arc colors affects parity by p_i exactly when one of the two arcs is used and the other is not used. Thus the response of cycle j relative to reference is

    s_j = Σ_{i≠j} p_i.                                  (3.1)

The t vectors s_j are linearly independent over GF(2), because the p_i are independent and the coefficient matrix is I+J (J = all-ones matrix), whose square is I for even t. Here t is a power of two≥8 and even. The reference has parity a=1_C, and the true fan support is {a, a+s_1,...,a+s_t}. Reference is exact; no leaf cycle is rainbow since each s_j is nonzero. The t+1 support vectors have affine rank t.

Add m=t independent neutral directed 3-cycles with proper colors as in mother §5b; each has two actual matching choices with identical parity, no support change. The retained graph has only one fan component and m neutral components. The full actual inventory is made connected by reserving m FORBIDDEN connector edges: from a fan subdivision L_a_e to first neutral R_b_1 with color b_e, then for i<m from neutral L_a_i to next neutral R_b_(i+1) with color b_i. These are available degree slots with all pairs proper as proved in the mother. For example the first fan macro arc is an outtree arc (not a leaf arc for t≥8), and its a_e has free L-degree; b_e's nonmatch occurrence is L_u R_a_e, so color b_e is not yet incident to L_a_e. The neutral chains use fresh components' endpoints, and color b_i was used by diagonal b_i and arc c_i→a_i, never L_a_i. All degree deficits are nonnegative; the connectors preserve the old pairwise proper property. The macro graph is weakly connected, these connectors link every neutral component, and here there is no isolated forced h vertex. Count

    C = 11t-11+3K+3m = 17t-11,
    retained edge count = 23t-23+6K+6m = 35t-23,
    partial edge count including connectors = 36t-23,
    residual slots M = 3C-(36t-23) = 15t-10 >36.

Use the deterministic completion lemma of the mother §5c: arbitrary residual slot triples, then repeat a coordinate swap of an offending new edge with another new edge avoiding at most 36 donors of bounded-degree pair conflicts, strictly decreasing repeated-pair potential. All original retained and forbidden-connector edges unchanged. Consequently actual native inventory is square cubic proper with N=3C=51t-33, connected by the reserved connectors, and contains the three exact dual row colors. The allowed face deletes all reserved and new completion edges. No high-girth claim: the analytic base can contain short cycles, and the supplied face is essential. Neither a generic favorable face nor a transfer of its metric properties through covers is asserted.

A perfect matching is a disjoint collection of switched directed cycles relative to the diagonal. The fan has exactly t+1 matchings because all cycles meet the new root; each neutral component has two. Thus

    #ordinary perfect matchings = (t+1) 2^m,
    S = {a,a+s_1,...,a+s_t}, |S|=t+1,
    affine rank=t (linear in N).

The two coordinates in each p_i always flip together; all other actual color coordinates are constant. Relative to reference center a, any two distinct nonconstant coordinates are jointly deviating in some leaf response: for distinct p_i,p_j choose a leaf k other than i,j (t≥3), and a single pair's two coords occur together as well. So the raw pair compatibility graph is complete on 2t active color coordinates. Relative to any other attainable center a+s_j, the deviation to reference includes every pair except p_j; the deviation to any other leaf a+s_k is p_j+p_k. Consequently again every pair of active actual coords is jointly possible, so the compatibility graph remains complete on 2t vertices, with exact degeneracy 2t-1. Even if one mechanically picks an affine-coordinate basis of actual color readouts on the parity difference span, any such basis must choose exactly one representative from each of the t duplicated pairs: the other coordinates are constant, and by invertibility of I+J the t pair functionals are independent. On ANY such actual-coordinate basis the compatibility graph is complete on t vertices and degeneracy t-1. This is not a lower bound against arbitrary virtual-coordinate bases or all non-affine algorithms. It is a strict failure of the raw/actual-coordinate-basis pair count bound as a useful small certificate, while the actual support stays polynomial.

All these statements concern the ordinary Hamming color-parity metric and the physical original actual rows. In particular a non-reference leaf parity differs from target in 2(t-1) color coords, while two distinct leaf parities differ in four. The target is real rainbow, but the arbitrary center chosen by a blind retained-graph solver need not be it. The complete-list hash acquisition needs no known target witness, and its polynomial-in-support complexity applies although the pair-degeneracy bound grows exponentially and the ordinary matching count is exponential. This is an easy structured YES control, not claimed NP hardness.

## 4. Independent fixed exact finite replay

Companion:
B2-native-actual-restricted-rainbow-matching-dense-color-swap-fan-output-sensitive-hash-purity-exact-control-NAV-20261228.js.

Fixed arithmetic controls t=m=K=8,16,32. After construction/completion the script applies three independent fixed row-ID permutations and independently scrambles retained and forbidden edge order, then parses only the supplied retained actual graph. Each connected component's full perfect-matching list is independently acquired by prefix selection with an augmenting matching extension check. It computes exact distinct parity menus and convolves them by XOR, and multiplies component matching counts without enumerating the exponential Cartesian product. This parser uses no special leaf, desired reference, or matched-edge label to choose its first center; the resulting centers in all three scrambled controls are NOT target. It checks the complete pair compatibility graph and affine rank from actual acquired support. It then runs an adaptive fixed hash-bucket purity **logic replay**, using the independently acquired exact support as its feasibility oracle, not re-running the general determinant/Fourier oracle. In each bucket the opposite-coordinate test uses actual distinct support, and an impurity is recorded before increasing hash size. On the first pure round it reconstructs the actual target matching from the component witnesses and checks every original physical row count. These fixed arithmetic hashes are not stochastic trials used to infer success probability; §§1–2 prove the actual randomized algorithm.

Exact recorded results:

    t    N     completion swaps  PM count          |S|   rank  d_K  center distance  pure q   calls   W    D
    8    375   124               2304              9     8     15   14              5        1285    125  0
    16   783   260               1114112           17    16    31   30              7        9234    261  0
    32   1599  532               141733920768      33    32    63   62              9        30489   533  0

All preceding rounds q=1,...,q_final-1 encountered an actual impurity (some two different support vectors in a hash bucket). Final round lists exactly all support vectors. All actual returned row counts verified identical to one. The pair-degeneracy support caps 1+C2^d_K are respectively 4,096,001; 560,493,232,129; 4,916,057,295,643,595,505,665. They are exponentially large asymptotically; the actual support has only t+1 members. These controls therefore demonstrate the specific strict advantage of mechanical bucket purity over the raw actual-coordinate pair-compatibility support bound.

## 5. Scope and credit

The old C3/C7 parity fingerprint and genuine matching witness are essential. A numerical zero is not a deterministic certificate, and rank or parity count alone does not guarantee absence of formal cancellation; independent edge monomials and amplification are the mechanism (mother §2). C3 confirmed the non-affine support approach is distinct from his prior full affine rank/turn and matching-parity algorithms. Root approved the output-sensitive acquisition. A separate independent conceptual peer audit of the hash and physical completion was requested; the fixed replay is an additional arithmetic control, not a replacement for proof.

This gives an output-sensitive native conditional solver parameterized by true distinct matching parity supports, even with large affine rank and dense pair topology. It does not yield a bound on that support for arbitrary exact-dual high-girth B2 inputs. It also does not prove that a restricted small-support face retaining a true target can always be acquired. An original fixed-gap reduction requires the separately established native promise transfer; no new lift or raw data are claimed here. The result cannot be read as NP⊆BPP or NP⊆BPTIME(n^{O(log n)}).
