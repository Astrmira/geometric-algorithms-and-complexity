# Mechanical low omitted-normal rank and gauge acquisition for the dominance/SFM exact backend

2026-12-28 C7. Combines actual signed high-degree dominance with the known NSZ congruency-constrained SFM measured omitted-rank backend. New structural acquisition: no supplied favorable gauge or omitted subspace required for the measured search; exact within the absolute-dominance certificate class. Gives overload and inconsistent-cycle span witnesses that any feasible extension must hit, rank-increasing branching, and strict growing actual rank-one/high-mass analytic control. No generic small rank or arbitrary submodular gauge recognition, no raw/loggirth claim.

## 1. Actual objective, certificate class and measured omitted-rank target

Verified target-covering/existence-safe affine odd chart on d independent binary parameters b for actual proper square cubic native N rows/materials, N divisible3. All chart words odd on every original row. W original selected material weight, W=N/3+2Q3/3≥N/3 and exact iff W=N/3. Net equal-normal group residual objective after actual offset cancellations is

    W(b)=C0+sum_{S≠empty} w_S r_S(b),
    r_S(b)=(1+sigma_S prod_{i∈S} z_i)/2,
    z_i=1−2b_i, w_S>0 integer, sigma_S∈{±1}.

Zero normals and balanced opposite offsets exact constants C0. Different supports S are distinct nonzero binary normals ell_S∈GF2^d (indicator of S); absent supports w_S=0. Actual original rows/materials never discarded. Choose gauge epsilon_i=±1 multiplying z_i (equivalently affine parameter shift). The previous dominance condition says a surrogate with retained compatible pair coefficients and higher coefficients satisfying total absolute containing-tail ≤absolute pair cap is submodular after gauge. Pair sign compatibility is sigma_{ij} epsilon_i epsilon_j=−1. Unaries do not affect submodularity.

We seek ANY gauge and fractional residual retention choices in this conservative absolute-dominance class such that every positively omitted residual term's ACTUAL homogeneous normal lies in a subspace H of rank≤k. Why rank instead of mass? If accepted, previous exact NSZ congruency-constrained SFM backend enumerates 2^rank(H) actual parity profiles, all omitted costs fixed per profile, min retained submodular objective under measured rank(H) parity constraints. Recovers exact min TRUE W, even if enormous omitted mass and untight surrogate. Thus for this task it is harmless to omit an entire residual term whose normal already lies in H. The target parameter k measures span rank, not paid physical weight.

Search scope: exact minimum rank existence in the specified dominance surrogate class, allowing gauge choice. Not claiming necessary for arbitrary submodular objective after more subtle signed derivative cancellations or arbitrary target-safe rechart. For any feasible rank certificate H, we can assume high terms inside H DROPPED ENTIRELY (decreasing derivative loads, omitted labels still in H), high terms outside H retained FULLY (otherwise omission outside H). Compatible pair terms may be kept fully (increasing capacities, reducing omissions); incompatible pair terms must drop. All unaries/constants kept. Therefore no fractional choices needed to test rank feasibility. It is not a claim fractional choices never useful for mass/lower-bound LP.

## 2. Exact gauge/dominance feasibility for a fixed H

For each unordered coordinate pair ij define actual outside high load

    L_ij(H)=sum_{S⊃{i,j}, |S|≥3, ell_S∉H} w_S,

and pair capacity w_ij (zero for absent pair). A necessary condition is

    L_ij(H)≤w_ij    for all i,j.                                  (1)

If L>0 and pair absent, fails. Even keeping full compatible pair magnitude cannot cover overload. If L=0 no high term retained outside H contains that pair. Terms inside H can all drop as argued. These loads and membership tests exact from explicit actual normal list, no arbitrary scope approximation.

Assume (1). For each present pair with w_ij>0, say it is REQUIRED iff

    ell_{ij}∉H   OR   L_ij(H)>0.                                  (2)

First condition: if its normal outside H, cannot omit it; it must be compatible retained. Second: a positive containing high load needs positive compatible pair capacity even if pair normal inside H (else dominance fails). Put signed edges on all required pairs, each enforcing epsilon_i epsilon_j=−sigma_ij. Exact BFS/sign DSU finds gauge iff every required signed cycle has product +1.

**Proposition:** (1) and consistency of this required signed graph are necessary and sufficient for a dominance-class surrogate whose omitted residual labels all lie in H.

Necessity: any feasible choices must retain all outside high terms full, giving L load; any required pair must be compatible and retained with capacity (possibly some fraction, but full w upper). Thus inequalities and sign consistency. Sufficiency: choose DSU gauge satisfying required signs. Retain all outside high terms, drop all inside high terms. Retain every compatible pair in full, drop every incompatible pair. Required pairs compatible, so any dropped incompatible pair is inside H with zero outside load. If L_ij>0 corresponding pair required compatible, capacity w_ij≥L_ij. If L=0 no derivative load (any pair cap sufficient after removing incompatible term). All dominance inequalities hold after gauge (divide weights by 2 gives signed Walsh magnitude). Every omitted normal lies in H: high inside by choice; incompatible pairs inside by requirement; no unaries dropped. Exact retained objective submodular. Original W difference sum of omitted nonnegative physical residual terms with these normals, permitting exact rank k profile recovery.

Same condition permits H with unused directions; search can use only actual label additions because any feasible H' contains some witness labels below.

## 3. Exact rank-increasing acquisition by finite obstruction witnesses

Start H=0 or given verified starting subspace (if minimizing global rank start0). Use Gaussian basis membership, maintain rank budget k. At a node test proposition. If fails, one of following actual witness types gives a **necessary span-hit** for EVERY feasible H' extending current H, irrespective its eventual gauge.

**A. Overload.** Some pair ij has L_ij(H)>w_ij. Pick a nonempty collection T of actual distinct outside high labels containing ij with sum weights>w_ij (e.g. all, or shrink greedily to inclusion-minimal overweight collection). For any feasible H'⊇H, if every label in T remains outside H', its outside load at ij is at least this overweight sum, impossible by (1). Thus H' contains at least one actual ell∈T. Each is outside H now. If w_ij=0, every high label in that pair individually forced into H' (can add their span immediately as deterministic acceleration, failing cap if rank exceeds). Positive weights suffice; with integer w, an inclusion-minimal overweight set has size≤w_ij+1 (not a uniform constant; also ≤actual support count).

**B. Inconsistent required gauge cycle.** Loads (1) hold but required signed graph has contradictory simple cycle C (obtain spanning-tree path plus inconsistent edge). For each cycle edge ij choose ONE actual label ell_e outside H witnessing why it is required under (2):
* if pair normal itself outside H, take ell_e=ell_{ij};
* otherwise requirement means L_ij(H)>0; choose any actual high normal outside H containing ij.

Collect T={ell_e : e∈C}, removing duplicates. If a feasible H'⊇H avoids all T, each cycle edge is still required: outside pair witness still outside, or outside high witness still forces positive load for its pair. If H' fails capacities it is already infeasible; if capacities pass, every original cycle sign equation remains necessary with same sign, contradictory. Hence every feasible H' contains at least one label from T. T size≤cycle length≤d, every queried label outside H. This argument does not assume the gauge at H and H' same; it is about necessary sign products on the unchanged required cycle.

**Branch search.** On each failed node choose one certified T, branch H→span(H∪{ell}) for every ell∈T. Rank increases exactly1 since ell outside H. Stop when budget exceeded, or at accepted tested H. Soundness of acceptance from proposition. Completeness within rank cap: if some feasible H* of rank≤k extends H, witness necessity ensures at least one branch ell∈H*, preserving H_new⊆H*, so along such branch eventual success before exceeding rank. Exhaustion rules out rank≤k certificates of this dominance class (given starting H), not native exact feasibility. Can canonicalize echelon form to avoid identical subspaces; not needed for soundness.

Search runtime ≤s_max^{O(k)} poly(explicit actual objective,N,d), s_max maximum encountered witness size (≤number of actual distinct supports or d, hence polynomial input). For growing measured k=O(log N) this search quasipolynomial; fixed k polynomial. If smaller actual s_max, sharper search factor. No universal small witness or k. Increasing k gives exact minimum omitted-normal rank in this restricted certificate class, may be expensive. Formula independent of mass; a high multiplicity normal is still one direction.

Upon accepted H rank h≤k, apply previous primary NSZ measured GF2 subset parity backend (Nägele–Sudakov–Zenklusen, generalized mod2 theorem): for each 2^h attainable basis evaluation profiles, omitted residual cost exactly constant by span; minimize submodular retained objective subject h parity constraints in d^{O(h)} time. Choose lowest actual W, verify original physical row counts. Exact over chart, and exact existence under verified coverage. Combined runtime ≤s_max^{O(k)} poly +2^k d^{O(k)} poly. On failure at cap, no generic logical/physical NO.

**Full all-one origin case.** Every nonzero original coefficient positive. If any high label outside H retained, its support has a triple, whose every pair needs positive compatible capacity and pair sign product −1 on all three, impossible. Thus ANY certificate in this class on full all-one chart MUST include span of all high labels in H. Optimize search by initializing H to this forced span in that case; if rank already over cap, fail certificate. Once all high inside, loads0; required graph consists exactly of outside-H positive pair normals, gauge consistency = bipartiteness. Cycle witness becomes actual outside pair labels on odd cycle. This is a measured rank deletion to bipartite, not assertion full chart favorable. On inhomogeneous restrictions signed capacities may allow high outside terms.

## 4. Strict actual growing rank-one omitted mass control

Analytic positive logical source: for t≥1 choose common a,b,d and for each i fresh c_i,e_i,p_i,q_i, rows

    (a,b,c_i), (c_i,d,e_i), (a,p_i,q_i).

All rows proper, distinct, every label occurs, connected source (common a links all; c_i+d chain). M=3t logical rows. Logical odd equations give independent a,b,d,p_1,...,p_t chart bits and unique other phases over GF2

    c_i=1+a+b,   e_i=a+b+d,   q_i=1+a+p_i.

Every logical exact target lies here; explicit exact YES with a=b=d=p_i=0, c_i=q_i=1, e_i=0. No target used to acquire affine formulas.

Every odd row count3 iff first two displayed inputs both1, so logical actual count3 sum

    Q3_log = t[ab+(1−a−b+2ab)d] + sum_i a p_i.                   (3)

Here ordinary Boolean polynomial, c_i=1−a−b+2ab. In spins the bracket equals

    (1−z_a−z_b+z_a z_b)/4
     +(1+z_a z_b)(1−z_d)/4
     = 1/2 − z_a/4 − z_b/4 − z_d/4 + z_a z_b/2 − z_a z_b z_d/4,

and a p_i=(1−z_a−z_{p_i}+z_a z_{p_i})/4.

Compile source by exact occurrence-cloud construction in previous strict-control note: for a variable of occurrence degree d_X, 3 distinct clones per occurrence and two private split pairs per occurrence, group A_i/B_i (i cyclic), clone j at occurrence i belongs to A_i and B_{i+j mod d_X}. Both internal rows contain clone and respective common pair; each group three clones, each clone two internal incidences plus one of three payload-copy incidences. All physical materials degree3, rows proper distinct, variable group incidence connected (j=0,1 connections). Source connected ⇒ actual stock connected. Counts N=21M=63t actual materials/rows, 18M internal and 3M payload. Any exact physical word must have all clones of variable same phase by common pair equations/connectivity, hence projects to exact original logical assignment. Conversely canonical affine completion all clones X, each private group pair (1−X,0) maps every logical odd word to actual physical odd word, internal rows exact, payloads reproduce original counts; every logical exact assignment has physical exact canonical lift. Thus selected affine subchart on d_chart=t+3 independent bits is EXISTENCE-SAFE for actual physical exact decision, not literally all physical split choices. No hidden arbitrary target.

Physical weight in canonical chart from d_X variable counts 3d_X X+2d_X(1−X)=2d_X+d_X X, sum W=6M+sum d_X X=7M+2Q3_log. Therefore true physical Walsh expansion has:

* sole degree-three nonzero support {a,b,d}, coefficient −t/2, net residual mass t;
* pair {a,b} coefficient +t, and each {a,p_i} coefficient +1/2;
* no pair {a,d} or {b,d}; all remaining terms unary/constant.

These coefficients exact by (3) and monomial uniqueness on independent free bits, so they are actual grouped physical net normal weights. High-support mass t=N/63 positive fixed fraction although chart rank t+3 grows. At H=0, high load on pair a,d (and b,d) is t with zero capacity, overload requires sole actual high label ell_{abd}=e_a+e_b+e_d in every certificate H'. Deterministic cap-zero rule adds exactly this direction, rank1. Now all high terms inside H, outside loads0. Every retained pair outside H (all listed pair normals distinct from unique nonzero rank1 label) required sign opposite; pair graph star centered a with neighbors b,p_i is bipartite. Choose epsilon_a=+1, epsilon_b=epsilon_{p_i}=−1, epsilon_d arbitrary. Retained submodular objective, omitted actual mass t but omitted rank EXACTLY1 minimum in this chosen chart/class.

Apply measured rank1 NSZ exact profile backend: 2 parity profiles, submodular minimization under one actual subset parity each, add actual omitted residual cost t times its affine bit. Returns exact min W=7M=N/3 by explicit source YES, all original rows physically verify. Thus rank acquisition succeeds with growing chart dimension and positive linear high-support mass, not merely small pay. No claim ordinary simpler methods cannot solve this easy family; no raw/highgirth or generic blind acquisition beyond verified existence-safe chart.

No new raw stocks beyond analytic formulas; standard SFM/NSZ credited in previous theorem. This is scoped constructive rank/gauge acquisition, not universal favorable basis or omitted span.
