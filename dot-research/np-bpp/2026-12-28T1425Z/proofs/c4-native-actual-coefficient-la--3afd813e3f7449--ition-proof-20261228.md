# Arbitrary coarse latent state law as top-down resampling, direct L1 dispersion bound and factor-four state acquisition

C4. Strengthens arbitrary deterministic coarse-state coefficient law beyond kept/light coupling and extended-KL entropy penalty. The fitted LABEL marginal is literally a composition of local stochastic resampling kernels, enabling direct L1 telescoping in terms of original outside-profile dispersion with no parent-state consistency assumption or latent entropy penalty. Mechanical per-cut weighted k-median enumeration obtains factor-four of best hidden class-mean dispersion for given tree/cap. Conditional measured small comparator only, no generic. Applies to common-tree signed coefficient laws and rounded mode response previous proofs. No new raw/actual stock.

## 1. Setup and resampling kernel

Let mu be one positive finite sparse coefficient law on block label tuple v (sign side of actual signed Fourier bank), all probabilities exact. Supplied rooted binary block leaf tree. For each node S, ANY deterministic state q_S=f_S(v_S) on positive-marginal inside patterns a; may be arbitrary clustering, count states, exact/coarsened outside-profile classes. Fit latent tree law exactly as previous: root empirical state marginal; internal empirical child state pair distribution conditioned on parent state; leaf empirical label emission conditioned state. All measured over original mu. Parent state need NOT be determined by coarse child pair. Let nu be result's LABEL marginal (sum over all latent histories).

Define fixed Markov kernel K_S on FULL label tuples: preserve v_outside, resample v_S from original mu(V_S | q_S(current v_S)), independently of outside given that state. The distribution is exact original marginal conditional, NOT mu(V_S | outside) and NOT recomputed after earlier transforms. State q_S remains unchanged by its own resampling. For unseen inside patterns (marginal zero, state map undefined), define kernel identity on that input (or any fixed stochastic output); this makes a total stochastic kernel. Starting original mu and actual top-down process below never needs unsupported branch: each subtree at moment resampling has just been drawn as part of an original marginal conditional parent pattern, and sibling changes leave it unchanged. Defining kernel on unsupported states also makes contraction/telescoping valid for arbitrary intermediate signed measures.

## 2. Fitted label law exactly TOP-DOWN kernel composition

Start full tuple sampled from original mu. Root state has empirical distribution. Root kernel if applied leaves mu unchanged (resample from same mixture of true root conditional distributions), may omit. Visit every nonroot node once, TOP-DOWN (each ancestor before descendants; sibling order arbitrary); apply K_S to current full tuple. Claim final LABEL distribution equals fitted coarse latent law nu.

Proof by generative recursion / keeping track of states at time each node processed. Initially given root state, root original tuple drawn from true mu(V_root|state). At any visited parent S, its current subtree pattern was just drawn from that original conditional distribution given the state assigned at its resampling, independently of outside conditional on history. Read its two child states from that current pattern BEFORE resampling interiors; their joint distribution conditional parent state is exactly empirical mu(q_A,q_B|q_S). Resampling child A draws independent original mu(V_A|q_A), preserving its q_A, leaves B unchanged; resampling B draws independent original mu(V_B|q_B). These draws independent given child states because stochastic kernels use fresh conditional randomness ignoring outside. Child subtrees then each yield next empirical child split, inductively. At leaves resampling emits actual original conditional label given its state. This is precisely fitted latent model's top-down generative process with states recorded when chosen. If depth-first top-down, descendants of A affect only A, not B pattern or B state, same argument. Crucially parent coarse state computed from FINAL subtree labels may differ after child resampling: we do not assume latent history deterministic from final labels. Parent split was already chosen when pattern drawn, and latent model also keeps that history. Consequently LABEL law exact equality, not necessarily equality of deterministic state-augmented labels. 

This avoids extended KL penalty for parent state nondeterminism when bounding only observed coefficient-label distribution.

## 3. Exact local profile dispersion and global L1 telescoping

For any node S, write inside pattern a, outside u. All a of positive original marginal. After one K_S application to mu,
    (mu K_S)(a,u) = mu(q_S(a),u) mu(a|q_S(a))
                  = mu_S(a) mu(u|q_S(a)).
Consequently EXACT local displacement
    delta_S := ||mu K_S−mu||_1
              = sum_a mu_S(a) || mu(U|a) − mu(U|q_S(a)) ||_1
              = weighted average within-class outside-profile dispersion.
Class mean profile mu(U|q) is actual weighted mean of normalized rows with weights mu_S(a)/mu(q). All computation sparse original inside/outside row dictionaries; union of observed outside labels, absent entries0. No latent history distribution needed. Delta measured rational, no KL/log approximations. Root delta0 (outside empty), leave out if desired.

Every stochastic kernel is contraction of L1 on signed finite measures: sum_y |sum_x f(x)K(y|x)| <=sum_x |f(x)| sum_y K(y|x)=||f||_1. Let top-down ordered nonroot nodes S_1,...,S_m, K_i=K_(S_i). Exact telescoping
    nu−mu = mu K_1...K_m−mu
           = sum_(i=1)^m (mu K_i−mu) K_(i+1)...K_m
(check successive cancellation; all compared to SAME original mu). Triangle/contraction gives
    ||nu−mu||_1 <= sum_i delta_(S_i).
No growth factor in tree depth, no additional parent nondeterminism penalty, arbitrary state maps. Contrast extended-KL criterion (also valid) bounds joint state+label model; this direct coupling/resampling bound controls label marginal only. For kept/light previously exact coupling union may be tighter (at each node merged-state dispersion <=2 marginal light mass, sum bound may double-count), but new formula handles arbitrary grouping of mutually APPROXIMATE outside profiles including no singleton kept. If profiles in class pairwise L1 distance <=epsilon, local dispersion <=epsilon times class mass by convexity; if within epsilon of center, <=2 epsilon. All actual coefficient labels valid; original sparse L1 validation by likelihood still available.

For both signed coefficient laws on COMMON tree, T=2W as earlier, sign-separated total eta =sum_sigma M_sigma ||mu_sigma−nu_sigma||_1 <=sum_sigma M_sigma sum_S delta_S^sigma, giving pointwise objective bound. Then rounded latent message DP of cap k gives actual W excess<=eta+M(2n−1)/(2K) vs exact YES, legal D<=3 excess+(N mod3). No generic small dispersion/cap.

## 4. Mechanical per-cut weighted k-median acquisition, factor four to hidden class-mean comparator

Fixed supplied tree and cap k>=1. At each node S, explicit actual normalized outside profiles r_a=mu(U|a) with weights p_a=mu_S(a), finite L1 metric. Optimize states independently per cut (top-down bound controls arbitrary state maps, no compatibility constraint on parent coarsening). Consider any hidden partition into <=k classes, with true class mean ~r_q=weighted r_a and local dispersion delta*=sum_a p_a ||r_a−~r_q||_1.

For each hidden class q of mass p_q>0, pick random center r_c within class with probability p_c/p_q. Expected weighted center cost in that class:
    E_c sum_(a∈q) p_a ||r_a−r_c||_1
       <=sum_a p_a ||r_a−~r_q||_1 + p_q E_c||r_c−~r_q||_1
       =2 delta_q.
So some actual profile center from each class achieves cost <=2 delta_q (finite averaging; no sampling in algorithm). At most k such centers; reassign each a to its nearest among these centers can only lower weighted cost. Thus optimal weighted k-median with centers chosen among ACTUAL profiles has cost <=2 delta*. 

Mechanically enumerate every <=k subset of distinct observed profiles (or all if fewer), assign each a to nearest center L1 distance (arbitrary deterministic ties), minimize exact rational sum weighted distances. Complexity m^{O(k)} where m explicit support size, distances from actual sparse rows. Define actual state grouping by chosen closest center (ignore empty classes). Denote class center c_q and actual resulting class mean rbar_q. Convexity
    p_q ||c_q−rbar_q|| <=sum_(a∈q)p_a ||c_q−r_a||.
Then total true class-mean dispersion <=sum_a p_a[||r_a−c_q||+||c_q−rbar_q||] <=2 chosen center cost <=4 delta*. This holds even if chosen center not an assigned member of resulting class. Exact rational comparisons; no metric LP or noninteger bit issue. For singleton/zero profiles trivial.

Do this independently for every cut/sign. If some hidden state maps with cap k achieve sum_S delta_S^* (weighted by physical sign masses) sufficiently small, mechanically acquired fitted law has total coefficient L1 <=4 that hidden aggregate via §3. No hidden maps/centers supplied, no parent compatibility condition. Then rounded response DP paired state dimension <=2k, grid polynomial for fixed near accuracy, time m^{O(k)} * poly(...) * K^{O(k)} ⇒ P for constant k and QP for k=O(log N) under this measured hidden comparator. This is an acquisition theorem for given tree, NOT proof every actual sparse law admits low atomic-dispersion state partitions, NOT global optimal tree guarantee. Actual local dispersion and exact sparse likelihood can be checked before paying bound. If measured inadequate, UNKNOWN or other solver, no generic exact/gap NO.

## 5. Pure replay

`../replay/c4-synthetic-sparse-profile-coarse-tree-topdown-resampling-local-dispersion-medoid-factor-four-telescoping-replay-20261228.js`. Six fixed sparse positive coefficient distributions on three categorical label coordinates. Supplied binary tree; cap2 exact actual medoid enumeration at nonroot nodes, hidden optimum mean-dispersion partitions independently exhausted at these small nodes, factor-four checks 24. For every node independently compute original mu after one stochastic resampling and verify exact local outside-profile dispersion expression. Explicit top-down kernel composition (all reached inside patterns supported) equals independently fitted latent label likelihood at all162 full tuple values. L1 telescoping bound verified. Pure finite algebra, no actual new stock. 
