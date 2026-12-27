# Actual AND seed-support signed polynomial: union-prime maxclosure, minimal coverage-class flags, gauge and paid split acquisition

2026-12-27. The exact unique-head actual AND closure chart previously reduced original physical weighted OR3 defect to a sparse signed monomial polynomial on bad-owner seeds. The favorable all-nonlinear-negative or submodular coefficient test is NOT necessary. Here an exact maximization engine for ANY such sparse signed monomial polynomial (including negative physical defect, and both signs of its discrete pair derivatives) optimizes over selected actual reward supports. A negative penalty support that is union-prime relative to positive reward supports charges iff one chosen reward contains it (polynomial exact recognition), giving a maxclosure/mincut exact optimizer even with exponentially many support unions. More general penalties with at most two inclusion-minimal reward-coverage classes admit a signed gauge graph cut on REWARD nodes and OR flags, possibly even when the seed-variable physical objective is not submodular under ANY coordinate complement. Arbitrary splittable penalties have exact paid-or-missing-class branch, using voluntary overpayment to preserve comparator equality; runtime conditional on measured removed/splittable count, QP for O(log input). Mechanically acquire a limited penalty deletion gauge modulator by actual parity-cycle witness branches, accounting for shared flag provenance. Also exact seed gauge recognition by derivative min/max and limited unconditional vertex modulator. Two strict analytic actual balanced exact-five SAT controls prove these direct optimizer classes genuinely exceed simple seed-gauge SFM, one even non-prime and solved without branch. No new raw rerun, no generic small parameter or general source optimum claim.

Credit: preceding C3 actual unique-head AND monomial compression / projected support-union recognition / restricted independent set counter; standard maximum-weight closure via mincut, signed gauge pair criterion (C7 earlier on actual bounded-arity local energy, distinct high-order sparse support backend), ordinary submodular minimization, and cut majorant branching. New actual target-free pieces are union-prime recognition, exact signed objective via reward-support union, coverage-class flags and deletion/provenance acquisition on this high-order chart. Everything below also applies mathematically to explicitly given Boolean sparse monomial polynomials; physical backfill uses preceding actual ownership proof.

## 1. Sparse signed polynomial as actual reward-support selection

Let ground set S consist of h actual bad seed IDs (or for a derivative, all seed IDs except fixed pair). Input sparse rational polynomial

    H(X)=c + sum_(P in Pset) w_P 1[P subseteq X]
             - sum_(N in Nset) v_N 1[N subseteq X],

where all w_P,v_N>0, all supports P,N nonempty finite subsets of S, and identical monomial supports aggregated when convenient. Empty supports contribute signed constant c. Positive supports called rewards, negative supports penalties (we maximize H). For physical minimization choose H=-F where F exact actual defect polynomial; therefore signs reversed. Number supports at most8m for physical OR3 chart, h<=n, support bitsets and rational coefficients explicit. No need expand all 2^h seed sets.

For selected reward collection A subseteq Pset define U(A)=union_(P in A) P and score

    score(A)=c + sum_(P in A) w_P - sum_(N subseteq U(A)) v_N.

Claim EXACT

    max_X H(X) = max_A score(A).

For given A, every selected reward P is contained in U(A), though possibly other rewards too. All weights positive, hence H(U(A))>=score(A), with exact same penalties. Conversely given X, choose A(X) all rewards P subseteq X; U(A(X)) subseteq X and contains every active reward. Every previous active reward still active, no new positive outside X, penalties can only disappear. Thus score(A(X))>=H(X). Both maxima equal, and U of any score-maximizer is true H-maximizer by first inequality. At optimum one can turn on any unselected reward already contained in union (does not change any penalty but increases positive reward), so all positive rewards counted. No explicit maximality constraints needed. If no rewards, U empty optimal (all penalties nonempty), c maximum. Identical reward supports can be merged by positive weight sum without changing input.

This reduction is exact but not a general polynomial solver: penalty activation by covering all its elements can be nonlinear set-cover interaction, as independent-set boundary demonstrates.

## 2. Union-prime penalties and exact single maxclosure cut

For nonempty penalty support N define

    P_not(N)={P in Pset : N not subseteq P}.

Call N union-prime relative to rewards iff

    N not subseteq union_(P in P_not(N)) P.

Test deterministic bitset containment/union for each penalty, polynomial. Equivalently for EVERY selected reward family A,

    N subseteq U(A)  iff  some P in A has N subseteq P.

Proof forward when prime: if no chosen reward individually contains N then every chosen lies in P_not and their union cannot cover N. Reverse always. If not prime, A=P_not witnesses cover without individual containing. Includes N whose cover impossible by ANY rewards (then no charge, prime vacuously), in particular not necessary to distinguish impossible if no incident implication assigned. Singleton N always prime because any covered element has a reward individually containing it. This recognition is relative to actual supplied reward supports, not generic matroid-prime claim.

Assume all penalties prime. Build ordinary maximum closure: binary selected reward bits a_P, auxiliary charge bit t_N, profit +w_P on a_P, profit -v_N on t_N, hard implications

    a_P => t_N   for each actual pair N subseteq P.

For fixed reward choices, choose t_N minimal consistent, i.e. OR of reward selections individually containing N, optimal because v_N>0. Prime condition makes activation exactly N subseteq U(A). Therefore maximum closure profit+c is exact max H and union backfill exact. Encode by directed graph s-t cut: nonnegative reward as source->node capacity w_P, penalty as node->sink capacity v_N, hard arc capacity > sum finite capacities. All-zero selection feasible, so maximum closure mincut avoids hard arcs; offset sum positive profits as usual. Rational mincut polynomial, no support-union enumeration. Graph O(number rewards+number penalties), arcs at most pair count, straightforward bit arithmetic. This is one exact global cut even if ALL 2^h reward unions different; e.g. many independent singleton rewards and penalties singleton produce trivial prime condition, more interesting overlapping large rewards and nontrivial large prime penalties also permitted. No claim universal primeness.

## 3. General penalty coverage classes and signed cut beyond primeness

For each penalty N and element i in N, define actual reward-coverage class

    C_(N,i) = {P in Pset : i in P}.

A penalty activates on selected family A exactly when A intersects EVERY class C_(N,i). If any class empty, penalty identically inactive, discard. Deduplicate equal classes and delete any class containing a different smaller class. This is exact because intersecting smaller implies intersecting larger. Let C_N denote remaining distinct inclusion-minimal nonempty classes (finite antichain); at least one for each remaining penalty, q_N=|C_N|<=|N|. Then activation

    1[N subseteq U(A)] = product_(C in C_N) OR_(P in C) a_P.

All classes explicit finite sets of actual reward support IDs; compare by bitsets polynomial. A feasible nonempty-support penalty union-prime iff q_N=1: q1 unique minimal class C lies inside every original class (finite descending chain), so any selected P in C contains all N (and some such P exactly when active); conversely if N prime, union of all non-containing rewards fails on some element i, so all rewards in C_(N,i) contain N and there is a minimal class exactly all containing rewards. This equivalence not needed for algorithms but confirms extension. Infeasible/no-cover penalty discarded.

Use one flag z_C for each DISTINCT class used by ANY retained term (if identical across terms share flag). Constraints

    a_P <= z_C     for each P in class C.

For fixed reward selection, minimal feasible flag z_C = OR of its member a_P. Every flag-dependent penalty term has POSITIVE coeff and is a product of z flags, hence nondecreasing in every z on Boolean cube. Thus for MINIMIZING negative score (equivalently maximizing score), setting all flags minimal is optimal simultaneously for fixed a. NO upper OR constraints needed. This is not forcing all flags equal to reward states. The actual uncomplemented variables retain this semantic interpretation even if a later gauge changes coordinate display.

If every retained penalty has q_N<=2, the negative-score objective is

    E(a,z)=-c - sum_P w_P a_P
                 + sum_(N:q_N=1) v_N z_C
                 + sum_(N:q_N=2) v_N z_C z_D,

with hard binary implications a_P<=z_C. At minimal flags E=-score(A). Unary coefficients arbitrary after any change of gauge; pair penalties positive. Gauge bits sigma on ALL reward and flag nodes (not on original seed bits), coordinates a'_P = a_P XOR sigma_P and z'_C = z_C XOR sigma_C. Seek:
- every hard implication a_P=>z_C has equal gauges sigma_P=sigma_C;
- every two-class term C,D has opposite gauges sigma_C != sigma_D.

These are actual parity equations; verify and find consistent assignment by DSU with parity or BFS. Existence mechanical polynomial, not asserted universal. If consistent, every hard implication transforms into same (both uncomplemented) or reversed (both complemented) binary implication, graph-cut representable. Each positive pair term with opposite gauges becomes v_N u(1-v) or v_N v(1-u) for transformed bits u,v, exactly capacity v_N directed arc from first factor's active node to second factor's active node. Unary terms graph-cut by capacities and constants. Thus one rational mincut with hard capacity > sum finite capacities solves EXACT negative score. A feasible hard assignment exists (all original a,z zero), transformed as needed; hard violation cannot win with chosen cap. After cut recover original gauge bits, reset z to minimal OR for returned a; constraints still true, physical uncomplemented penalty products nonincrease because flags only decrease, reward unchanged. The gauge transform preserves all actual objective values, so no hidden issue with monotonicity in complemented bits: reset done in original a,z, and cannot improve below optimum. Union of selected rewards gives actual H-maximizer by §1. For H=-F, reconstruct seed set U and actual flips by support containment and evaluate all physical rows.

This is stronger than union-prime closure: many penalties with 2 minimal classes can be handled together rather than paid/branched. It is NOT necessary for general sparse-polynomial tractability nor always possible. E.g. on restricted independent-set model with singleton rewards and edge-pair penalties, these classes are corresponding singleton reward IDs and gauge is bipartiteness of graph; odd cycle obstructs this formulation. Sign consistency here is NOT seed gauge submodularity: reward supports can be large conjunctions, their bits a_P describe choice of rewards not literal seed coordinates, and actual U backfill handles all interactions. §7 gives strict actual separation.

## 4. Exact paid-or-missing-class branching and measured gauge modulator acquisition

Let B be a chosen set of penalty supports to remove from the retained maxclosure/gauge-cut optimization, such that after ignoring inactive penalties, remaining terms have at most2 minimal classes and retained-use flag parity constraints consistent. (All remaining prime is special case, no inequality constraints.) Every B term handled EXACTLY by one choice:
- PAY: include its full v_N as constant in negative score, without imposing actual activation;
- UNACTIVATED: choose one class C in C_N, force all a_P=0 for P in C (forbid selected reward family intersecting C). This guarantees N not covered; no cost from N.

There are q_N+1 choices. One can equivalently branch missing original element i (then forbid all P containing i), at most |N|+1; minimal class choices potentially fewer. Inactive/no-cover penalties need no branch. Empty supports already constants separately. This is fixed support family true score, not physical row deletion.

For each joint branch enforce all forbidden reward choices, add paid constants, and mincut retained terms with fixed zero pins before transforming gauge. The retained gauge still valid because all original flags/constraints of retained terms can be kept, only reward pins added (some flags with no allowed rewards reset0). Could recompute smaller classes and parity if desired, but not needed for exactness. In union-prime special case prime property survives deletion of reward supports. For each branch, actual true objective E(A)=-score(A) for given feasible A <= branch objective E_branch(A), because paid terms may voluntarily overcharge when penalty actually inactive; unactivated terms truly zero, retained exact at minimal flags. Thus every branch optimum >= global optimum E. Conversely any global optimal A* is feasible in one branch: for each removed term truly covered choose PAY, and for each not covered choose a minimal class not intersecting A*, which exists by exact class condition. Its objective in that branch precisely E(A*). Hence min of branch minima equals exact global opt. Voluntary PAY without enforcing activation is sound (upper surrogate for min / lower surrogate for max) because of this two-sided optimum argument; never use branch optimum as physical objective without backfill. At best branch actual true score must equal global best (if actual better than branch value it would contradict global optimality proved). Union U gives true H optimum §1.

Time product_(N in B)(1+q_N) times polynomial, q_N<=h. For measured b=|B| this is (h+1)^b poly; b=O(log n) gives deterministic QP on this class. With bounded classes q≤Q constant, (1+Q)^b poly FPT, if B provided/acquired. No universal bound. In prime-only version B can be all initially non-prime penalties; dictionary class count test polynomial; choices may collapse by identical forbidden reward sets; one can also recompute primes after prohibitions, but fixed enumeration suffices. For derivative max directly, same proof with score signs.

Acquire B of size <=k for two-class gauge criterion without guessing a good one, deterministic branching:
1. Start from full actual reward universe (no pins in this acquisition). Discard inactive terms. Any term with q_N>=3 MUST be removed under the stated retained two-class criterion (q measured relative to fixed full reward universe, not future forbidden branches), so include all such in B; if budget exhausted fail this certificate.
2. Build parity graph using classes appearing in at least one currently retained term ONLY. Each use of class C creates equality arcs between its flag node and every reward P in class. One equality graph edge can have multiple supporting actual penalty IDs using that flag C; store them. Each actual q2 term supplies one inequality edge between its two flags, keep actual penalty IDs even parallel.
3. If consistent, output B and gauge. Otherwise find an actual cycle/walk of inconsistent parity via BFS propagation (a conflicting edge plus tree path, can use simple cycle with inconsistent parity; repeated parallel eq/neq allowed). Use the FULL reward/flag parity graph, not just quotient odd cycle. Candidate branch IDs: for every inequality edge in witness take its associated actual retained penalty ID; for every equality edge P--C take one deterministic currently retained penalty ID using C as its supported flag. Delete one such cited penalty ID per child, recompute graph. Why complete for stated penalty deletion modulator: if some feasible further set D makes graph gauge-consistent, it must destroy at least one edge of this fixed inconsistent witness. An inequality edge from a given term removed only if that term removed. Destroying an equality edge/flag P--C requires removing ALL retained terms using class C (reward universe fixed and other terms' class sets independent), hence removes chosen representative ID. If an edge with multiple parallel copies destroyed, all relevant copies gone, implication still holds. Thus some branch candidate belongs to D. If instead witness preserved identically, parity contradiction persists, impossible. This proof avoids erroneous branching only on inequality edges of contracted quotient: deleting a term can remove flag/equality edges and indirectly disconnect gauge groups.
4. DFS depth k over this actual finite candidate family, stop if consistent; if all branches fail at budget, no penalty deletion of size k within THIS fixed-universe retained criterion. Number candidate IDs per step polynomial size; search n^{O(k)} times input polynomial. k=O(log n) QP. No claim FPT, minimum modulator algorithm in general or failure says anything about ordinary SAT. Once B acquired use branch step above. May miss charts solvable by dynamic change of classes after branch pins or another owner chart; this is only measured deletion certificate.

## 5. Exact pair derivative extrema and original seed gauge; a conditional pin modulator

For exact seed polynomial F, for distinct actual seeds a,b define Boolean second difference over X subseteq S minus {a,b}

    Delta_ab(X)=F(X+{a,b})-F(X+{a})-F(X+{b})+F(X)
               =sum_(T containing a,b) c_T 1[T minus {a,b} subseteq X].

This is another sparse signed polynomial with only supports projected from actual physical F. Apply §§1--4 to H=Delta_ab for max and H=-Delta_ab for negative max=min Delta. Can use pure union enumeration from previous proof or any exact oracle above; certify extrema only when complete. In particular derivative union-prime mincut and paid split branches exact, even when projected positive union count exponential. Nothing requires all extrema tractable. Exact rational signs; if oracle incomplete, return unknown for this gauge criterion.

A seed coordinate complement gauge sigma (transform y_s=z_s XOR sigma_s) changes the pair derivative sign by (-1)^(sigma_a+sigma_b) and permutes all other seed contexts. Proof: flipping one differentiated coordinate exchanges its 0/1 endpoints and reverses discrete first difference; flipping both reverses twice; other coordinates merely permute contexts. Thus a gauge making F submodular exists iff for every seed pair:
- all derivatives identically0: no constraint;
- all <=0 and some <0: require equal gauges;
- all >=0 and some >0: require opposite gauges;
- both positive and negative attained: impossible by any complement.
Together require parity graph consistent. Since submodularity of Boolean set function iff every pair second difference <=0, these are NECESSARY AND SUFFICIENT given exact extrema. Compute via DSU, obtain gauge and run standard exact SFM on oracle F(z XOR sigma); no exponential complement expansion of high-degree monomials needed. Rational objective can be scaled to integer with polynomial bit length. A mixed derivative cert or parity inconsistency rejects only all-coordinate-complement submodularity of THIS actual chart; not arbitrary regrouping, signed reward cut in §3, or SAT.

Optional unconditional vertex gauge modulator: with full exact pair sign data mark every mixed-sign pair as edge requiring at least one endpoint removed; definite sign pairs as above parity edges. Seek root subset B_s of <=k seeds such that after deleting them no mixed edge and remaining parity consistent. Branch on endpoints of mixed edge, or on all vertices of actual inconsistent signed cycle; any valid deletion set must hit chosen obstruction (here vertices, fixed induced graph). DFS at most h^k times poly. If found, for EVERY assignment to removed seeds the remaining pair derivative signs are restrictions of original contexts and keep same definite signs (possibly become zero), hence projected remaining objective submodular under retained gauge. Enumerate all 2^k assignments and exact SFM for residual complement gauge, evaluate actual best. This is sufficient strong unconditional modulator, not necessary: some mixed pair could become definite after pinning a third seed in different branches, which this model ignores. k=O(log n) gives QP if actual pair extrema known with suitable complexity. No generic k.

All arithmetic in support preprocessing, score, flags, derivatives rational with polynomial bit lengths: coefficient sums over at most8m input-row contributions in physical chart, products/bitset operations explicit, common denominator product length sum input denominator bits, cut cap sum finite capacities+1. Exact mincut/MSFM value-oracle complexity polynomial per branch. Polynomial many pairs, branch complexity explicitly measured per pair; composing QP exact oracles remains QP for fixed O(log n) measured parameter. Source remains original OR3 physical truth backfill, not abstract optimization gap.

## 6. Strict actual prime non-submodular carrier, no raw rerun

Use previous actual arbitrary-h allseed rescue CORE with h=3 (before balanced padding). Recall rows: bad (a_i,p_i,q_i) owner+a_i; full binary AND gate tree on all seeds, output c*; full binary unary-copy broadcast from c* to three leaves b_i; critical rows (not a_i,b_i,u_i) owner-a_i; all private heads zero in least closure. This core therefore exact unit defect 3-3 y1 y2 y3; both seeds and private root signs fit budgets from preceding proof.

Append one new two-seed AND root c with actual row

    (not a1, not a2, c)     owner +c,

and one unique-oldtrue critical row

    (not c, p, q)          owner -c,

with p,q new private. These two old rows proper, distinct from prior signed clauses even if a1,a2 sibling scope: third root fresh c. Old seeds a1,a2 negative core degree rises from2 to3, still fits majority-negative3/minority-positive2, with negative owner already their original critical. New c +1/-1 choose majority+ (both token owners valid). New private roots p,q +1 choose majority-. Other signs unchanged. Add same two dummy roots as prior h3 core (total old n0=27,m0=14), missing signed occurrences q0=5 n0-3 m0=93. Apply exact actual pad procedure (one row each missing signed occurrence, fresh neg pair, four filler signed rows per fresh triple). Each private old owns one negative pad row; other pad rows fresh negative owners. Partition marked fresh negative used tokens in triples with at most2 marks, filler owners as previous proof, saturating every actual majority token. All pad/filler remain true at fresh0; no first fresh activation because any positive-owned filler rule requires oldtrue fresh witness. Private old never activates, majority pad owner true. Thus all actual proper balanced exact-five counts N=n0+2q0=213, M=m0+q0+8q0/3=355; no additional defects.

c activates exactly if a1,a2 selected, critical loses one then. Exact physical closure objective

    F(y)=3 - 3 y1 y2 y3 + y1 y2.

Choose H=-F. Reward support {1,2,3} weight3, penalty {1,2} weight1, c=-3. Penalty union-prime (only reward individually contains it; union of non-containing empty). One maxclosure chooses both reward and penalty, union all seeds, H=-1, actual D1 vs baseline3. Empty choice H=-3. Exact restricted min1. Not gauge-submodular on original seed bits because Delta_12=1-3 y3 takes +1,-2 at actual Boolean contexts y3=0,1; complement gauge cannot make both <=0. Thus prime maxclosure strictly exceeds any original-seed complement submod criterion. Source may have easier arbitrary repairs, no unrestricted optimum or Hamming bound. Analytic carrier only, no new empirical stock run.

## 7. Strict actual SPLIT-penalty carrier solved by reward-class gauge (no branch)

Combine TWO disjoint h=2 allseed rescue cores BEFORE padding. Label seeds a,b in first, c,d in second. Each core n=13,m=7 from previous general count, exact closure defect 2-2 ab or 2-2 cd. First core has AND root ab and two broadcast leaves activated iff ab; choose one actual such leaf e. Append new fresh AND root t with actual row

    (not e, not c, t)    owner +t.

It activates iff a,b,c seeds selected. Then full binary unary-copy broadcast on t with three leaves (four new nonroot nodes) by actual rows (not parent, node, private_f) owner+node. Each of three leaves g gets critical actual row

    (not g, private_p, private_q)    owner -g

with all private heads distinct. Each such penalty leaf flips iff abc, losing one actual oldgood row; total3. All other new rows good owed and always preserved by unique-head AND closure. At incumbent first leaf e formerly+own copy,+original critical use, now one negative input to t, within majority+3/minority-2; seed c formerly +1 bad,-2 (AND parent and critical), now one extra negative input to t, within majority-negative3/minority+2. Other original signs unchanged. New t positive own and two negative child copies, new internal copy similarly, new penalty leaf +own and -critical owner. Choose majority+ for all new structural nodes, private variables majority-.

Added vars=1 AND+4 copy+4 private copy heads+6 private critical heads=15, added rows=1+4+3=8. Old core combined n=26+15=41,m=14+8=22. Add one dummy to make n0=42. Total private old roots 16 from two cores +10 new private +1 dummy =27, each gets first negative pad row ownership. q0=5*42-3*22=144, fresh2q0. Standard exact sign-balanced pad/triples ownership as §6 (q0-27=117 marked fresh neg tokens, at most2 per triple, enough unmarked). Final physical N330,M550, all actual rows proper signed distinct, majority tokens saturated, fresh/private0 through least closure by same no-first-activation proof. Pad/filler true as before. No new raw execution; analytic degree/truth counts only (preceding different h5 replay happens to have same N/M; do not conflate).

Physical closure objective exactly

    F=4 - 2 ab - 2 cd + 3 abc.

Rewards for H=-F are P_A={a,b} and P_B={c,d}, each weight2; unique penalty N={a,b,c}, weight3. Penalty SPLIT (no reward individually contains N, their union does). Coverage classes for a and b identical {P_A}, for c {P_B}; q_N=2 with disjoint singleton classes. Flags z_A,z_B tie by same gauge to their respective reward nodes, opposite gauge required on flags. Consistent (gauge0 on P_A,z_A and1 on P_B,z_B), therefore reward-class gauge exact single mincut. At most four reward choices, explicit scores excluding c=-4:
- none 0,
- A only 2,
- B only 2,
- both 4-3=1.
Best2 yields actual closure D2 (baseline4). No paid branch. Original seed Delta_ab=-2+3c switches sign (-2,+1), hence NO seed complement gives submodularity; direct union-prime cannot treat N retained without branching. This is a strict analytic separation of new two-class reward-gauge engine from both seed-gauge and prime-only sufficient criteria. Objective optimum restricted to provided actual owner chart, not unrestricted physical SAT. No generic small q/modulator claim.

## 8. Scope and relation to arbitrary positive interactions

The previous arbitrary independent-set chart has reward singleton P_v and edge penalty support {u,v}: both coverage classes singleton, gauge iff G bipartite, so general graph sign odd cycles remain obstruction; no contradiction. That physical raw source always SAT by different private-head flips, so no NP inclusion or unconditional algorithmic lower. This note solves exact optimization on measured classes of the physical AND-closure chart, potentially large conjunction support and exponentially many seed/witness unions. A priori no guarantee source formula has suitable owner chart, that restricting to such closure domain preserves arbitrary true SAT target, that derivative supports prime, that bad penalty modulator O(log n), or that useful defect margin exists. Any resulting physical word is checked on every real OR3 row. No claimed NP⊆BPTIME(n^{O(log n)}) or NP⊆BPP.
