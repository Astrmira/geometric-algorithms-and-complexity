# Actual native owner-cycle cohomology LP: dual-price rounded cuts and target-safe integer profile acquisition

2026-12-27. Companion to the independently audited actual owner-cycle interval law and joint LP proof `c4-benign-native-actual-owner-cycle-fractional-arc-gain-sync-joint-LP-majorizer-near-20261227-proof.md` (25,792 B, C7 independent §§2–6 PASS). This removes the need to assume an incumbent with favorable cohomology: mechanically acquire a sequence of candidate binary incumbents using globally target-safe dual cuts. The measured learned feature rank is the algorithmic parameter. No generic bound on that rank, no universal NP inclusion.

## 1. Actual LP and integer gain dictionary

Use the verified proper cubic native incidence A (N actual materials, N actual rows; N divisible by 3), owner perfect matching, nonowner even cycle/path gauge, retained rows R and paid odd-cycle rows P as in the companion. Write q=|P|<=N/g for actual Berge girth g. For each retained row r, a is its plus leaf, b its minus leaf, o its owner, C its leaf component and D its owner's component. Define the real gain
  g_r(p)=p_a if owner plus;
  g_r(p)=p_a+p_o-1 if owner minus.
There is a small integer matrix G with g(p)-g(x)=G(p-x) identically for any x,p, since the constant offsets cancel. Each plus material column occurs with coefficient +1 in at most two rows (its two nonowner leaf incidences); each minus material column occurs with +1 in at most one row (its owned row). Proper row indexing forbids double role within the same row. Paid rows can only decrease these counts. Thus column 1-norm <=2. Let J be the signed phase incidence matrix on the actual components, (J phi)_r=phi_D-phi_C, zero for self-loops. The original real box P0={p:Ap=1,0<=p<=1} is nonempty by uniform 1/3; all actual exact targets lie in it.

For ANY binary actual word x (no row feasibility required) define the computable convex cohomology distance
  L(x)=min_{p in P0,phi real} ||G(p-x)-J phi||_1.
Every exact target x* has L(x*)=0 by p=x*,phi=0. The companion proves deterministic actual arc rounding from an optimum with
  F_actual <= 2L(x)+4q/3,
  D_legal <= (8/3)L(x)+16q/9.
The second bound follows from the explicit overfull-row deletion trim ≤4F/3, not from assuming the rounded word already legal. A more conservative 2F bound also works. All physical rows and legal W directly verified. The cohomology LP is one exact rational LP even when x violates many true rows. No fixed favorable x is needed in the next algorithm.

## 2. Exact dual certificate and target-safe rounded count cut

For each actual edge-row residual, dual variable y_r in [-1,1]. The phase potentials are unconstrained in the underlying LP; stationarity yields J^T y=0, i.e. an actual signed circulation on the phase graph (loops have no balance column). Put c=G^T y. Linear optimization of c·p over Ap=1 and 0<=p<=1 has the valid dual lower certificate
  lambda unrestricted on actual A rows, mu>=0 on upper bounds,
  A^T lambda-mu <= c,
  alpha=1^T lambda - sum_v mu_v.
Indeed for every p in P0, c·p >=lambda·Ap-mu·p>=alpha. This keeps signs explicit.

The combined finite LP dual for L(x) maximizes alpha-c·x over precisely these y,lambda,mu. To see this directly, dualize the nonnegative absolute epigraph variables with +/- signs, eliminate real phi, then dualize p lower and upper bounds. Equivalently, the distance to im J in L1 is max_{|y|<=1,J^Ty=0} y·G(p-x); the compact convex minimax against P0 gives the same finite LP dual. Primal feasible finite optimum and standard exact rational LP strong duality apply. One can verify exact rational primal/dual objective equality and all inequalities; no floating numerical certificates are accepted. Bit lengths are polynomial in the raw input and actual binary x for rational LP. A dual feasible point provides a weaker valid lower cut even without equality; to ensure progress on a failed candidate use an optimal certificate.

In particular each exact binary target x* satisfies c·x*>=alpha. A failed candidate x with L(x)>eta N, for fixed positive rational eta, has an exact dual certificate with alpha-c·x=L(x)>eta N. The c coordinates are rational but bounded uniformly: |c_v|<=||G_:v||_1<=2. We round the dual NORMAL, not its sign or a fractional target. Fix integer K>=ceil(2/eta). Let actual integer feature row a_v=nearest integer to K c_v (fixed tie, either choice valid). Then |a_v-Kc_v|<=1/2 and |a_v|<=2K+1. Every true target obeys the necessary actual integer count inequality
  a·x* >= t,   t=ceil(K alpha-N/2).
The N/2 worst-case rounding error bound uses only x*_v in {0,1}; legal W=N/3 would give an even smaller error, not needed. For the current failed binary word x,
  a·x <= K c·x+N/2
        = K alpha-K L(x)+N/2
        < K alpha-N/2,
because K L(x)>N. Thus it strictly violates t. No cut excludes a true exact target. The rounded vector need not itself be an exact circulation image; the adjusted right side and exact original dual certify its necessity. This finite integer coefficient bound avoids an exponential state range from the arbitrary denominators of rational dual prices. It is not a rounding of the actual primal feasible polytope or an assertion that all x satisfying the cut are close to cohomology.

For any specific sequence of measured failed candidates, record the original rational primal/dual certificates, the actual c and a rows, their rounding inequality and threshold. These can be verified independently of any hidden desired target.

## 3. A mechanical target-complete integer master, with adaptive rank

Maintain an ordered bank of the actual learned integer inequalities a^j·x>=t_j. The master seeks ANY binary word of actual weight N/3 satisfying them; it deliberately does not impose any other original row feasibility. Every exact target has this weight by cubic column sums, and satisfies every learned cut. The master may be very much easier than original exact-one rows.

Let r be the rank over Q of all learned integer normals a^j (not of augmented constants). Choose a maximal independent actual-row basis B with r rows by exact rational linear algebra. Keep its independent rows permanently when rank does not change; add an independent new actual row on rank growth. Every original learned a^j has explicit verified rational coefficients in B, so its left side on a master word is determined by the integer profile z=B x. Each coordinate is in [-(2K+1)N,(2K+1)N] independently of row denominators or hidden source values. Include actual selected weight w=sum x as one extra integer coordinate (even if dependent). Number of possible profiles is at most
  M_r=(N+1) [2(2K+1)N+1]^r.
Use elementary deterministic actual binary DP: from the zero vector, for each material v either leave state or add (1,B_:v); store one actual representative word (or predecessor pointers) per reachable state. Discard states with weight>N/3 (all increments nonnegative). At the end check w=N/3 and every learned inequality by its rational reconstruction from z. If any succeeds, reconstruct a genuine actual binary word with that profile. No invented integer point from an approximate hull and no exact-solution oracle. Time polynomial in input size and learned count times M_r (a conservative extra polynomial N factor for layers), memory same order. If none succeeds, no true exact word: every true would be among the DP profiles. This is an exact ordinary NO certificate, not by itself an arbitrary nonzero-gap lower bound outside a promised setting.

Initialize empty cut bank; choose deterministic representative from the master (e.g. natural-ID lexicographic DP). At each step:
1. If master empty, return ordinary exact NO, with bank and complete DP/profile certificate.
2. Compute exact L(x) on the selected physical binary x.
3. If L(x)<=eta N, use the actual arc law of the optimum to return a verified legal word with D<=8eta N/3+16q/9. When this is below the fixed promise gap, it is a certified YES. For q0 and L0 this is truly exact. For other settings, report only the actual verified near word.
4. Otherwise create the rounded target-safe cut of section 2. If its rank raises the bank beyond a predeclared cap r0, return UNKNOWN (save the valid new cut and certificate). Otherwise continue with the new bank.

Every failing iteration makes genuine progress in the measured master. If the new normal is dependent on the current B, its left side is the same for all words with current z, so the WHOLE previously returned profile is eliminated, not just one actual word. A violated constant cut (a=0) immediately makes master empty; a nonviolated one cannot be generated on failure. Within any fixed-rank stage, B remains fixed and previously eliminated profiles never reappear. If the new normal is independent, rank increases by one and the basis is extended; older cuts remain. Therefore at most sum_{r=0}^{r0} M_r dependent-cut failures, plus r0+1 independent rank increases, before success, empty master, or cap UNKNOWN. This counts all branches, not just a single favorable target; no random assumption. Combining per-iteration polynomial DP/LP with this finite count gives
  (K N)^{O(r0+1)} poly(input bit length)
time, including all accumulated cut inequalities and straightforward exact rank computations. For fixed eta and r0=O(log N) this is deterministic strict quasipolynomial time on every instance where the learned rank remains below that cap until resolution; constant r0 gives polynomial. For a fixed positive gap epsilon choose eta<3epsilon/16, and genuine highgirth large enough that 16/(9g)<epsilon/2. Then any success step gives actual legal D<epsilon N. Exact master emptiness decides NO under exact-YES versus fixed-gap-NO promise. If rank becomes large or actual threshold not reached, no conclusion. No universal guarantee of small learned rank, so no universal NP subset QP/BPP inclusion.

This is a deterministic target-safe cutting-plane acquisition over a *new actual cohomology objective*, not simply assuming a small-distance incumbent or enumerating all original variables. It uses actual row/circulation certificates and bounded rounded coefficients. It is related in spirit to prior feature-DP and owner-count rank methods, but here the master variables are only arbitrary binary words, the separation is an exact rational LP dual on the actual owner-cycle phase graph, and the finite integer feature bank is created by certified outer rounding. No matching or hidden solution query oracle is used.

## 4. A clean universal limitation of one prescribed wrap: Eulerian phase graph when q=0

If no odd rows were paid, every retained component is an original even nonowner cycle. Its number of outgoing phase edges is its number of nonowner edges, exactly its material count. Its incoming phase edges are one actual owned row per material in the component, also that same count. Hence the directed phase multigraph is Eulerian (including loops). The all-ones y is a circulation: J^T 1=0. For allzero incumbent 0,
  b_r=G_r p=g_r(p)-g_r(0)=p_a+1_{owner minus} p_o >=0.
For every p in P0 and every phi,
  ||J phi-b||_1 >= |sum_r (J phi-b)_r|=sum_r b_r;
equality attained by phi=0. Summing actual incidences, every plus vertex occurs as plus leaf in two rows, and every minus vertex owns a row once. Thus exactly
  L(0)=min_{p in P0} (2 sum_{plus v} p_v + sum_{minus v} p_v) >= N/3.
The last relation uses sum p=N/3. Uniform p=1/3 gives upper N/2 (each even cycle has equal plus and minus counts). This mechanism-specific bound applies even if the true input has many exact covers and highgirth. It generalizes the fixed m5 control's L(0)=15; it is not a native fixed-gap NO statement. The allzero word is not in the W=N/3 master, so this does not refute the adaptive master. If q>0, actual phase graph may not be Eulerian; do not use the sum equality without verifying balances.

More generally for q0 every cohomology-zero word x must match the same real global weighted count as some p in P0. The circulations +1 and -1 give the exact necessary interval
  min_P (2 P_plus+P_minus) <= 2 W_plus(x)+W_minus(x) <= max_P (2 P_plus+P_minus).
For legal weight exactly N/3 this is an interval on the selected plus count. The adaptive dual scheme automatically can learn such actual count cuts, but they alone do not enforce the remaining gain cycles. No assumption that global balance is sufficient.

## 5. Scope and controls

Companion proof §§7/9/10, with actual row lists and exact integer/rational certificates: (i) fixed 30-row, three even nonowner cycles, p=1/3, actual phase synchronization gives all 3 exact covers; (ii) same allzero real-wrap cohomology LP value 15, proved by fifteen actual opposite-edge gain pairs, despite exact YES; (iii) one predeclared owner swap, actual legal W9/F=D3 input has actual zero real-tension LP certificate (uniform p, scaled real phase [0,-1,1]), reconstructs exact W10, all original rows. Those tested the LP and global cohomology branches, not yet the adaptive rounded-cut rank algorithm. No claim about its measured small rank on arbitrary stock without a separate actual replay.

The substantive new route is learning *globally valid* integer count cuts from exact dual lower certificates whenever the actual phase reconstruction cannot reach the requested gap, then choosing a different actual legal-weight incumbent by low-rank count DP, rather than repeatedly modifying local phase policies. It can escape a single bad-wrap branch. Its controlling rank remains empirical/conditional. Highgirth controls the odd-cycle payments, not this learned cut rank. No general complexity breakthrough is claimed.

## 6. Predeclared adaptive master replay: honest rank-cap stall on the same actual YES stock

The parent approved one fixed replay before execution: original m5 raw 30-row control (not the later owner swap), exact weight 10, natural-ID lexicographically smallest master word, eta=1/100, K=200, cut-rank cap 4. No seed, threshold or rank-cap tuning. Companion `c4-benign-native-actual-owner-cycle-cohomology-dual-priced-rounded-integer-feature-cut-bank-target-safe-profile-DP-near-20261227-control.json` gives all actual selected IDs, exact dual circulation y, integer c/a normals, support alpha, thresholds, exact primal potentials and ranks. 

Exact finite independent primal/dual arithmetic: on this actual real rank-28 stock, p in Ap=1 is constant on the three disjoint color sectors, with probabilities alpha,beta,gamma summing one. The gain difference from uniform 1/3 is a real tension: along AB->BC->CA->AB, sum is -(beta-1/3)-(gamma-1/3)-(alpha-1/3)=0; all opposite parallel gains are exact negatives. Thus optimizing L(x) over p gives the same value as uniform p, and each actual circulation's support value is exactly c·(1/3)=sum c /3. This proof uses the earlier verified two-dimensional complete real affine chart, not a partial assumed target list. All three actual exact sector words were independently checked against each dual support equality and generated cut.

For each candidate, multiply gains by three. Optimize the absolutely bounded signed circulation on the three-component graph using integrality of the standard graph-incidence circulation with bounds [-1,1]. Orient each unordered pair cyclically (0->1,1->2,2->0); change signs of opposite actual edges. Conservation means the three total signed flows agree. For each group of ten actual edges, dynamic programming over each flow in {-1,0,1} computes exact max gain at each integer total -10..10; take best common total. Check all original actual dual balances and capacities. Independently enumerate intersections of every pair of nonparallel actual residual hyperplanes in the two unanchored potential coordinates. The objective is convex piecewise linear/coercive on the connected three-node graph, so a vertex of a cell attains the minimum. All such intersections here have integer coordinates after scaling by three. The resulting exact primal objective matched the exact dual objective on all five candidates. The actual cut normals c are integer in this control; a=200c, so DP uses equivalent integer normalized inequalities c·x>=ceil(t/200), no altered cut. Rank recomputed by exact fraction-free integer elimination. The master DP retains the natural-ID lex-smallest word per reachable independent count profile, then checks all actual cut inequalities; this equals lex-smallest feasible word because every learned cut is determined by its profile.

Observed sequence (all real W10; F and D checked directly on the 30 original rows):
- initial rank 0: D=20, F=20, L=10; master profiles 11 including partial weights; new cut rank 1.
- rank 1: D=12, F=12, L=6; 146 reachable end profiles (11 feasible full-weight); new rank 2.
- rank 2: D=8, F=8, L=4; 897 profiles (64 feasible); new rank 3.
- rank 3: D=12, F=12, L=6; 4,176 profiles (222 feasible); new rank 4.
- rank 4: D=8, F=8, L=2; 14,318 profiles (836 feasible); the fifth correct cut increases rank to 5, beyond cap.

Status **UNKNOWN_RANK_CAP**, cap 4 not raised. Five exact primal/dual equalities and all 15 exact-target-cut comparisons passed; no true target excluded. Initial real-gain residual reduced from 10 to 2 (nonmonotone), best actual candidate D improved 20->8; neither is proof of attaining the chosen gap or universal descent. Actual stock is easy exact YES for the separate fixed-circle phase gain algorithm, and short-girth d_R=2. This is important evidence that even a tiny actual real nullity does NOT force this adaptive master cut bank to have small rank: the master chooses arbitrary legal words outside that two-dimensional chart, and cuts constrain their external cohomology. The experiment is a method-specific finite stall, not a lower bound on all policies or algorithms. No further replay or tuning.
