# Actual free-erasure rank acquisition: Grassmann wedge quotients, exact bilinear Walsh minimum-rank counting, and cycle-neutral monomer menus
Frozen 2026-12-27. Cross-domain finite-field algebraic geometry/information theory algorithm on the preceding genuine physical source Pfaffian correction. New exact low-dimensional quotient solver, not merely a minimum-rank reformulation; also deterministic submodular LP approximation to the monomer rank using actual row-local allowed erasures. No generic small quotient/rank or favorable topology promise. Root independently verified all16 simple-wedge syndromes and exact minimum rank2 on existing fixed proper4var/4row control (see §7); no extra tuning.

## 1. Physical free-wedge subspace and exact linear zero/radical tests
Use actual source row-pair multigraph, p actual pair-edge IDs, chosen fixed global row order and independent chosen local root port orders. B0 is any verified alternating crossing completion: disjoint-edge pair entries exactly prescribed actual crossing correction; pairs sharing a physical row endpoint are free. Such free quadratic terms vanish on every actual matching. E is actual GF2 endpoint incidence, K=ker E with beta-dimensional basis columns K_mat (p×beta). Let A0=K_mat^T B0 K_mat be restricted cycle polar.

Every free unordered pair of DIFFERENT actual pair-edge IDs e,f sharing a physical row contributes optional alternating update U_ef=e_e e_f^T+e_f e_e^T over GF2 (where e_e denotes coordinate unit in actual pair-edge space). The induced restricted change equals

    K_mat^T U_ef K_mat = u_e u_f^T + u_f u_e^T,
    u_e=K_mat^T e_e, u_f=K_mat^T e_f.

Let L be the linear span of these actual free wedges in Alt(beta), the vector space of alternating beta×beta matrices over GF2 (upper-triangular coordinates, zero diagonal). Then all possible genuine restricted cycle matrices for these fixed orders are EXACTLY the affine coset A0+L. Forward because any allowed free update has such coordinates; reverse because any linear combination of actual free generators specifies permitted shared-row entries in the full actual B, giving exactly the restricted matrix. Generator provenance retained even if dependent; actual lift realized by Gaussian elimination when choosing a representative. No changes to fixed disjoint-edge values.

A=0 feasible iff A0∈L. This is a direct polynomial exact GF2 linear system, no order guess or topology assumption. Infeasible yields a dual linear functional ell on Alt(beta) with ell(L)=0, ell(A0)=1 via elimination (actual exterior two-cycle coordinates of ell; check all free wedges annihilated and fixed form evaluated). Such a certificate rejects zero A for THESE fixed actual global/local orders only, not all possible root orders or source SAT. Likewise one may force a GIVEN actual subspace R0≤K into the radical of restricted cycle form by equations A(k,·)=0 for basis k of R0 and all K basis vectors. These are linear in free entries; a true solution yields rank A<=beta-dim R0. A measured greedy extension using actual cycle candidates can be tested the same way, but no universal acquisition of a large radical from that policy.

## 2. Exact secant/wedge minimum rank characterization
For any alternating beta×beta matrix A over GF2, rank is even 2k. By alternating Gaussian/symplectic elimination there is a basis in which the form is k hyperbolic pairs [[0,1],[1,0]] and zero radical. Transforming back expresses A as SUM of k decomposable wedges u_i v_i^T+v_i u_i^T with actual vectors u_i,v_i∈GF2^beta. Conversely each wedge has rank at most2 and sum rank at most2k. Thus least wedge count is exactly half rank, including zero case (not requiring all wedge factors independent).

Let q=dim Alt(beta)-dim L, actual dual quotient dimension. Compute a surjective linear map Phi:Alt(beta)->GF2^q with kernel L via GF2 linear elimination, rows a basis of annihilator of L. Target syndrome tau=Phi(A0). The minimum attainable rank in genuine free completion family is exactly 2k where k is least nonnegative integer such that

    sum_{i=1}^k Phi(u_i v_i^T+v_i u_i^T) = tau.

This is the exact secant rank of the target in the quotient of the Grassmann decomposable-wedge set, not approximate decomposition over reals or claim secant feasibility always easy. Rank <=2k is equivalent to such k wedges (pad zero wedge factors if lower rank). The affine coset contains A0, so k<=floor(beta/2). The next result SOLVES this quotient minimum in singly exponential q, rather than merely naming a hard minimum-rank problem.

For each dual coordinate j, write Phi_j(A)=sum_{a<b} ell_{j,ab} A_ab, and form actual alternating beta×beta matrix M_j with offdiag these coefficients. Then for a simple wedge,
    
    Phi_j(u v^T+v u^T)=u^T M_j v.

This follows expanding upper entries and symmetric M_j, no factor two (arithmetic GF2). Set M(a)=sum_{j=1}^q a_j M_j for a∈GF2^q.

## 3. Exact Walsh counts of simple wedges and k-wedge tuples
Let N_k(tau) be the actual number of ORDERED k-tuples of pairs (u_i,v_i)∈(GF2^beta)^2 whose total quotient syndrome equals tau. This counts tuples (may have redundant factors), not number of distinct matrices; positivity exactly the required existence. Character orthogonality on GF2^q gives exact indicator 2^(-q) sum_a (-1)^(a·(syndrome+tau)). For one pair,

    sum_{u,v} (-1)^(u^T M(a) v) = 2^(2 beta - rank M(a)),

because summing v gives 2^beta iff M(a)^T u=0, else0; number of such u is 2^(beta-rank). k pairs independent in this counting sum; therefore the exact XOR convolution formula is

    N_k(tau) =
      2^(-q) sum_{a in GF2^q} (-1)^(a·tau) · 2^[k(2 beta-rank M(a))].

For k=0 this is the indicator tau=0. All intermediate sums exact signed integers; result is a nonnegative integer by character count proof, no approximate cancellation allowed. One may compute all 2^q syndromes simultaneously by fast Walsh transform if wanted; for a particular target simply do the sum. For k=1, this is the entire actual simple-wedge syndrome support. One could use its generators and shortest Cayley paths, but the convolution expression above directly counts all k-fold sums more efficiently, without listing generator transitions.

Compute each rank M(a) by exact GF2 in 2^q poly(beta,q) work. For k<=beta/2, exponent k(2beta-rank)<=beta², so each integer summand and sum bit length O(beta²+q+1); no real logarithm/numerical root or exponentially long rational representation hidden. Positivity tested exactly. Reachability is monotone in k by padding a zero pair, so binary search or scan 0..floor(beta/2) finds exact least k in 2^q poly(actual dimensions) time. Thus exact minimum attainable cycle rank 2k obtained in deterministic FPT-time 2^q poly(n,p,input size). q=0 gives immediate zero syndrome and minimum rank0.

### Exact representative self-reduction under coordinate pins
Recover the actual witnessing vectors u_i,v_i, not just count. Condition on arbitrary actual GF2 coordinate choices in some pair; write u=u0+P x, v=v0+Q y, where x,y free coordinates (allows general affine pins too) and P,Q explicit basis maps. For each dual a, the exponent u^T M(a) v is of form

    c + alpha^T x + gamma^T y + x^T N y
       (c,alpha,gamma,N computed exactly).

Summing y yields 2^dim(y) if N^T x=gamma, else0. Solve this affine GF2 system. If no solution contribution zero. If solution space x0+ker(N^T), remaining sum of (-1)^(alpha^T x+c) is zero unless alpha annihilates the kernel; otherwise is

    (-1)^(c+alpha^T x0) 2^(dim(y)+dim(x)-rank N).

All via finite-field Gaussian elimination. Multiply these character sums across the k independent affine-restricted pairs and then outer Walsh sum with (-1)^(a·tau) as above. This gives EXACT nonnegative conditioned count for target syndrome. With known positive current count, try fixing the next actual bit to zero; retain it iff count positive, otherwise choose one (partition of actual tuple possibilities). At most 2 beta k bits, each 2^q poly work and same polynomial bit bound. Obtain actual complete vectors whose wedge sum A has Phi(A)=tau. Its rank <=2k, and minimality of k forces equality (otherwise symplectic decomposition shorter). Solve A-A0 in the actual free-wedge generator span to obtain physical allowed U_ef coefficients; build full legal B and recompute restricted rank. Thus both optimum and real completion backfilled, no hidden choice.

### Projected-quotient CEGAR for large q
If full annihilator dimension q large, start with ANY subset of its actual independent dual coordinates (or any independent known linear functionals annihilating L). Exact algorithm on projected syndrome gives a rigorous LOWER bound k_proj: every full actual completion satisfies them. Compute a representative of projected minimum and check ALL original dual constraints (or solve full generator lift). If it satisfies full, exact global min attained because candidate rank<=2k_proj and full lower bound. Otherwise add one actually violated full dual functional (linearly independent of previous since candidate met them), rerun. Projection lower bound monotone; at most q insertions yields exact. A fixed cap on projected q/work can stop earlier honestly UNKNOWN, retaining proven lower rank; never call projected solution feasible without full check. If a projected obstruction disproves desired rank budget, that is a sound full-family lower certificate. This is a practical way to exploit small actual obstructions without assuming full q small. No claim few iterations suffice in all raw sources.

## 4. Generalizations: exact total relaxed rank and rectangular monomer rank
The harmonic argument is not specific to cycle A: for ANY explicit affine subspace of alternating matrices, minimum rank reduces to same quotient wedge counts. Apply directly to full actual pair-edge polar space Alt(p) with
    L_total = span(all actually allowed shared-row U_ef, all endpoint-pullback forms E^T Y E)
where Y ranges over alternating forms on actual even-row endpoint image (basis computed from actual endpoint incidence). Local root orders fixed, baseline global order fixed as before. Every matrix in B0+L_total comes from a genuine free completion PLUS an arbitrary algebraic endpoint correction (the latter may not be any actual permutation). Exact 2^q_total poly solver gives minimum TOTAL RELAXED rank across all these free completions and algebraic corrections, not just minimizing A first and s afterwards (tradeoff possible). Recover full representative B* and solve its difference from B0 in labelled generators, separately identifying permitted shared-row free update terms and actual endpoint Y. Set B_free from those genuine free terms. Then B*=B_free+E^T Y E. Its rank is actual optimum relaxed over family; use preceding endpoint cohomology order test/tournament repair for this specific Y with B_free, giving true actual order if transitive or rank increase<=2b under measured bounded vertex deletion. If no real order of that correction found, don't claim actual completion at relaxed rank. This is a lower bound and constructive algebraic representative, not a universal order solver.

Similarly for a fixed chosen A, all free updates preserving A form the kernel of their actual cycle restriction linear map. On K0=rad A and endpoint complement W, monomer coupling C0 is a RECTANGULAR matrix (K0 basis ×W basis), affine in that linear kernel. Compute its exact allowed change span by projecting a basis of the kernel to the actual cross block. Minimize rank s over this explicit rectangular affine matrix family via same harmonic method: rank k iff sum of k rank-one outer products u v^T (sizes h=dim K0,w=dim W). For dual quotient basis corresponding matrices M_j of size h×w, syndrome of u v^T is u^T M_j v, character sum 2^(h+w-rank M(a)), so use identical k-fold counts and affine pin self-reduction. No factor2 in rectangular rank; k<=min(h,w). Recover chosen C0 by solving the actual kernel generator system, preserving chosen A and every permitted physical disjoint-pair coefficient. Exact deterministic 2^q_s poly when this rectangular quotient dimension small. This optimizes s among ALL actual free updates keeping that specific A. It does not choose globally optimal a/s tradeoff unless using the total relaxed algorithm above. The next polynomial constant-factor method doesn't require small q_s but applies to a more restricted useful update subclass.

## 5. Polynomial actual row-local cycle-neutral free updates and monomer menu LP
Fix any genuine legal completion B (in particular one from the cycle-rank solver if used). Put K=ker E, A=B|K, K0=rad A. Work in one connected actual row-pair component; other physical components factor independently. Then image E is full even-row space. For k∈K0 the linear functional x↦k^T Bx vanishes on K, hence factors through actual row endpoints E x. Choose actual base row o. For each row r, choose any actual path in row-pair graph from o to r, vector x_r in GF2 pair coordinates with E x_r=e_o+e_r; define baseline functional beta_r(k)=k^T B x_r on K0, beta_o=0. Choice of path irrelevant as difference lies in K. For EVERY x,

    k^T B x = sum_r (E x)_r beta_r(k).

These are explicit GF2 linear functionals represented by coordinate vectors in a basis of K0. The actual monomer s is affine span dimension of the set of beta_r (rank of differences to any base), because endpoint vectors even and cross map is generated by these differences. This is just the C0 rank in endpoint lemma.

Let E_r be column indicator vector of pair-edge IDs incident to actual row r (transpose of its E row). Choose ANY f_r∈GF2^p supported on those same actual pair-edge IDs. Add alternating row-local update

    Delta_r = E_r f_r^T + f_r E_r^T.

It is legal: can be nonzero only between two actual edges sharing physical row r, hence every prescribed disjoint-pair crossing unchanged, diagonal zero. Overlaps of such updates (e.g. parallel edge pair touching two rows) just XOR permitted entries. Since E_r·k=0 for all k∈K, every update preserves entire cycle restriction A (not merely radical dimension). For k∈K0 and any x,

    k^T Delta_r x = (k· f_r) (E x)_r.

Thus new monomer endpoint functional at row r is beta_r + f_r restricted to K0, independently for each row. Define true MENU

    M_r = beta_r + span{ coordinate restriction e_e^*|K0 :
                            actual pair edges e incident row r }.

Every menu point has an explicit f_r witness by enumerating/selecting incident coordinates; every such f_r yields one menu point. Actual row degree in pair graph <=3(d-1), so at most M=2^[3(d-1)] distinct menu entries, absolute constant for d fixed (even exact5 M<=4096). This holds for general B and K0, including root-clique radical vectors; no assumption f_r factors through physical port incidence. Multiple rows may choose different witnesses giving identical beta values. After independent choices at all rows construct actual Delta sum, recompute cross rank. Therefore minimizing s within this legal row-local subclass is EXACTLY minimizing affine span rank of one functional from each actual finite menu. No hidden target or guessed source state.

Polynomial constant-factor acquisition by rank/Lovasz LP:
* Augment each distinct menu vector beta by last coordinate1, v=(beta,1), over GF2. For any nonempty selected family, its linear rank equals one plus affine span dimension of corresponding betas (subtract a chosen base augmented vector to generate differences). Let k_* be smallest linear rank of an actual choice meeting every menu, so optimal monomer s_*=k_*-1 within this update subclass.
* Deduplicate actual augmented vector values across menus, retain provenance of a concrete f_r for each row where allowed. Let x_v∈[0,1], objective minimize z, require sum_(v in M_r) x_v>=1 for every physical row, and z>=sum_(v in I) x_v for EVERY linearly independent set I of augmented vectors. This is the max-weight-independent-set (Lovasz extension of linear matroid rank) epigraph. Polynomial exact separation: for given nonnegative rational x, sort by decreasing weight and greedily add a vector iff independent over GF2; standard linear matroid greedy exchange proves maximum sum. Check row constraints and compare maximum to z. Thus ordinary rational LP separation/optimization gives optimal fractional solution with polynomial bit complexity (0/1 coefficients, bounded x,z, polynomial dimension; feasibility x all1 and z rank full). No stochastic source assignment.
* Any actual integer hitting choice of rank k gives binary x and objective=k, since maximum independent subset among chosen vectors has size k; hence LP optimum z<=k_*. Threshold x_v>=1/M. Every menu contains a thresholded vector (at most M, sum>=1). Choose one per row from threshold set, actual f_r witness. For a linear basis I of ALL thresholded augmented vectors, objective inequality gives z>=|I|/M, so rank of chosen set<=M z<=M k_*. Therefore
    
      acquired s+1 <= M(s_*+1).

No arbitrary affine vector combinations are chosen unless actually a member of the row menu; reconstruction of every f_r and legal free updates explicit. This is deterministic polynomial for fixed d, constant-factor small-rank acquisition even when rectangular quotient q_s huge. It optimizes this row-local rank-preserving subclass only, not all free-entry changes that preserve A. The exact rectangular algorithm in §4 has wider scope when its quotient small. Coupling this menu LP with previous global endpoint correction yields relaxed rank a+2s, then actual verified tournament order/repair needed. Conditional QP if measured a, achievable s_* and needed tournament deletion small O(log²n), not general. For raw d=5 factor M constant (large numeric constant, no hidden n exponent).

For canonical ribbon completion, these updates include changing designated boundary corner, and more general GF2 combinations of incidence restrictions, but they need not arise from any rotation system. Thus one is no longer forced to respect the row-boundary genus representation; actual algebraic rank still measured. This does not prove that a raw balanced exact5 source has a favorable such menu choice.

## 6. Scope of parameters and actual structural limits
The harmonic quotient algorithms are exponential in TRUE dual quotient dimension, not in matrix rank or number of physical free erasures individually. In raw balanced exact5 row-pair graph, p=10n actual pair edges (each root degree5), m=5n/3 rows, cycle beta=p-m+c=25n/3+c. Actual free entries O(n) by bounded incidence of pair-edge endpoints. Hence for the full unrestricted cycle-coordinate Alt(beta) quotient q>=binom(beta,2)-O(n)=Theta(n²), even though special target might be representable by few wedges. One cannot infer small q on this raw class, or a universal useful projected CEGAR cap. Canonical root-clique kernel contraction or nonlinear region compression may change effective dimensions, but must preserve true source/phase semantics as separate proofs. Similarly total-relaxed and rectangular quotient dimensions need measurement. No generic NP inclusion.

There is still concrete progress: exact A=0/radical feasibility linear, exact rank when dual constraints small via finite-field bilinear counting (including full total-relaxed objective), projected lower+verified upper CEGAR, and polynomial monomer menu submodular acquisition independent of q. All updates preserve actual matching signs; true source SAT evaluation still the exact Fourier/Pfaffian/Walsh algorithm with acquired actual row order and rank. Nonrealizable algebraic Y yields only relaxed lower until real order repair.

## 7. Fixed independent proof-level finite control
Root independently used the already predeclared actual proper 4-variable/4-row source from the main Pfaffian identity verification (13 actual pair edges); no new stock or tuning. Actual endpoint cycle dimension beta=10, Alt coordinates45, actual free shared-row pair count64, free-wedge span GF2 rank41, dual dimension q=4; rank0 inconsistent. Root computed all16 quotient syllable/syndrome simple-wedge counts from the exact character sum and independently by enumerating each u and the exact linear map of v, all matched. Actual target syndrome encoded4. Minimum simple-wedge count1, thus exact minimum restricted cycle rank2 (strictly beyond A0 feasibility test). Actual free-entry representation recoverable; raw replay/fingerprints archived by root separately. This verifies the conceptual distinction on a genuine fixed actual source chart, not a general source rank bound. No repeated control or numerical run by this author.

These are algebraic geometry/secant, Walsh character and submodular matroid techniques directly on the actual physical source correction. No general runtime theorem beyond the stated measured conditions.
