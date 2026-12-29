# Native actual random-linear-LP basin obstruction and norm-ascent absorbing fractional blocks, with conditional rank-safe log-girth repetition

NAV, C3 conceptual peer (distinct from scalar circle/one arbitrarily chosen LP extreme trap). 2026-12-29. Analytic growing connected YES family, two fixed deterministic physical controls, and conditional application of the already audited rank-preserving lift. Not a generic algorithm lower bound, not a high-girth raw replay.

## 1. Logical equations and proper cubic occurrence realization

For m>=1 independent logical block indices j, use variables a_j,b_j,c_j,d_j and shared g,h. The positive logical rows are

   (a_j,c_j,b_j), (a_j,d_j,g), (c_j,d_j,g) for j=1,...,m,
   (g,g,h).

Each row means sum of its three occurrence values =1. The repeated logical slot g is allowed in this intermediate syntax; its two occurrences become distinct actual clone materials in the incidence compiler below. There are R=3m+1 logical rows and 4m+2 logical variables. Real solutions in the box [0,1] are exactly

   a_j=c_j=t_j,
   b_j=1−2t_j,
   d_j=1−g−t_j,
   h=1−2g,
   0<=g<=1/2, 0<=t_j<=1/2 independently.

Subtract second and third rows to get a_j=c_j. The first and last give the other formulas. These values automatically in [0,1]. Binary exact logical word is unique: t_j=g=0, a_j=c_j=g=0, b_j=d_j=h=1. The shared g makes the logical incidence connected. The logical row matrix has rank R over both reals and GF(2): each b_j occurs only in its first row, h only in final row; after those rows the remaining two rows of each block are independent via their unique a_j/c_j slots. Thus the real and GF2 homogeneous dimensions equal (4m+2)-(3m+1)=m+1, not inferred from integer coefficients alone.

Use the verified ordinary 21-fold occurrence compiler (arbitrary d logical degree, including d=1,2). For each logical occurrence produce three distinct payload replica clone materials. For its variable of d occurrences, take d left and d right group vertices, with the three replicas of occurrence a joining L_a to R_{a+r mod d} for r=0,1,2. Each group receives three clone incidence slots (parallel group-graph edges permitted because actual clone IDs are distinct); connected by shifts 0 and1. In each group introduce two private materials p,q and three genuine rows (clone,p,q), one for each incident clone. Each payload row in each replica has its three distinct clone materials even when two logical occurrence names agree. Each clone has degree3 (one payload and two group rows), each private has degree3 (the three group rows). All rows contain distinct materials and no repeated actual incidence. All rows are distinct (payload IDs separate from private-group rows; group rows use distinct clone IDs or privates). Native incidence connected by shared g and connected clouds. Counts: 9R clones, 6R groups, 12R private materials, 3R payload rows+18R group rows. Total N0=21R=63m+21 on each shore. This is an actual proper ordinary cubic short-girth base; no forbidden assertion pairwise-linearity of private twins.

In any real solution, subtracting group equations forces its three clones equal, hence every clone of a logical variable has one value z. The group private sum p+q=1−z. Conversely every logical solution has precisely these real extensions, choosing one private real coordinate freely per group subject to box. Over GF(2) the same equality and sum argument applies. Therefore both homogeneous kernels have dimension m+1+6R=19m+7. On binary words, every group with logical value zero chooses exactly one of p,q, and groups with value one choose neither. All exact physical target words are over the unique logical target above, with only independent private choices. In particular every target has the same physical clone values.

If needed the earlier three-dual-color partition also applies: payload r color r, left equality row for clone r color r+1, right r−1 mod3. Each group sees exactly one clone of each r. So the base has the inherited supplied color roles; this proof uses only the actual LP equations.

## 2. Random independent linear objective: all LP optima forced fractionally far on many disjoint blocks

Consider the ordinary physical exact row relaxation

   P={x in [0,1]^{N0}: Ax=1}

(nonnegativity plus actual exact-one rows already gives upper bound1). Maximize arbitrary linear objective sum_e w_e x_e. Given logical values, optimize every private pair independently: its fixed nonnegative sum 1−z is allocated to the larger private weight. This remains true for tied or negative weights. Thus optimized objective is a constant plus sum_v L_v z_v, with effective coefficient

   L_v = sum_{clones of v} w_e − sum_{groups of v} max(w_p,w_q).

This exact elimination is valid over all feasible private choices; it is not an assumption that a particular private bit was fixed. For fixed g, the coefficient of t_j in the optimized physical objective is

   s_j=L_{a_j}+L_{c_j}−2L_{b_j}−L_{d_j}.

Thus s_j>0 forces t_j=1/2 at **every** global LP optimum regardless of the optimal g or other blocks.

Suppose material objective weights independently have continuous distributions symmetric around zero (identically distributed suffices; independence and sign probability1/2 are all we use). For block j let E_j be the sign event:

   all clones of a_j,c_j positive, both privates of every group of a_j,c_j negative;
   all clones of b_j,d_j negative, both privates of every group of b_j,d_j positive.

Then L_a,L_c>0 and L_b,L_d<0, so s_j>0. Logical degrees are a:2, c:2, b:1, d:2. Each logical occurrence contributes three clones and four private materials per its cloud size, giving 7*(2+2+1+2)=49 objective weights in the disjoint block. Thus Pr(E_j)=2^(−49)=p, positive fixed. No weight of the shared g,h enters an event, so all E_j independent. Exact physical target clone values require t_j=0. Consequently

   Pr(any exact physical target is an optimizer) <=(1−p)^m<=exp(−p m).

This includes the entire (possibly enormously many) private-bit target family, not a bound for one selected target. If any E_j occurs, **every** LP optimizer is fractional on that block. More strongly let J=#E_j. The elementary multiplicative Chernoff bound yields Pr[J<p m/2]<=exp(−p m/8). On every optimizer and every true binary target, each E_j block yields at least 12 clone-coordinate L1 distance: a,c each have 6 clones at1/2 vs0, total 6; b has3 clones at0 vs1, distance3; d has6 clones at1/2−g<=1/2 vs1, distance>=3. These supports are disjoint. So with probability at least 1−exp(−p m/8), every LP optimum has distance >=6 p m from **all** exact targets, even ignoring private coordinates. Since N0=63m+21, this is a fixed positive normalized distance for growing m (constant tiny but nonzero). Ordinary coordinate thresholding at a positive threshold in (0,1] certainly misses the three b clones of each event block (value0 vs target1); thus Hamming distance after such threshold is also at least3J, before any stronger global recovery. This does not obstruct arbitrary specialized rounding or solving the easy source. It specifically rejects a universal favorable basin from random independent linear LP objectives, even among exact targets with many private phase alternatives.

## 3. Absorbing blocks for iterative convex norm ascent (even with small objective perturbations)

A common attempt is to repair a fractional LP point by repeatedly maximizing the linear score from its current coordinates (gradient of squared Euclidean norm), perhaps taking a damped update and adding small perturbations. On this family every forced t_j=1/2 block is absorbing for that entire procedure.

Let x be **any** feasible LP state with one block t_j=1/2, arbitrary g in its valid interval, and arbitrary private mass split (not necessarily a vertex). In a logical variable of degree d and value z, under next objective w_e=x_e, clone sum is 3d z and each private-pair max is between (1−z)/2 and1−z. Consequently

   d(5z−2) <= L_v <= d(4z−1).

For a,c degree2 and z=1/2, L_a,L_c>=1; for b degree1 and z=0, L_b<=−1; for d degree2 and z=1/2−g<=1/2, L_d<=2. Therefore s_j>=1+1+2−2=2. Every exact LP maximizer of the current linearization has t_j=1/2 again. (Using gradient 2x just doubles the strict margin.) Even if an algorithm takes any damped convex combination of the current point and such a maximizer, t_j remains1/2 since the point's t is an affine clone value. Repeat indefinitely; no tie breaking assumption.

The same holds if weights w_e=x_e+noise_e with |noise_e|<=1/40 on every material. For degree d, effective L_v changes by at most5d max|noise|, because there are3d clone terms and2d max-private terms, each 1-Lipschitz in max norm. Thus s_j perturbation bounded by 5(2+2+2*1+2) max|noise|=40 max|noise|<=1, leaving strictly positive margin. This is a deterministic statement for every perturbation satisfying the bound, not an average argument. So a random initial LP as in Section 2 followed by arbitrarily many exact norm-gradient linear optimizations, damped updates and such small perturbations retains at least12J clone L1 distance, with the same overwhelming-probability basin event. Larger or target-aware changes, nonlocal nonlinear rounding, other objective schemes and arbitrary solvers are outside this claim.

## 4. Conditional high-girth rank-safe transfer (not a new raw lift)

Use the earlier verified deterministic cyclic rank-preserving log-girth exact lift of an arbitrary connected ordinary proper cubic base, archived at

  dot-research/np-bpp/2026-12-28T0255Z/proofs/c3-native-actual-deterministic-digitwise-3power-cyclic-rank-preserving-edge-local-voltage-halving-polynomial-loggirth-exact-lift-structural-matroid-transfer-proof-20261228.md

whose uniform polynomial-size bound and exact GF(2) repeated-kernel property were verified by root for growing base size. Specifically final width L and N=N0 L<=N0^{O(1)}, girth Omega(log N), odd words base-repeated. We import this already audited theorem only within its stated scope; do not claim arbitrary covers or all other repair schemes preserve rank. If an exact real repeated-kernel lift is directly given, that is also sufficient.

Here exact real repetition follows from the **both-field rank equality** of this base: rank_F2(B_base)=N0−d=rank_R(B_base). In the lifted matrix rank_F2(B_lift)=N−d by the exact repeated GF2 kernel, and for an integer matrix rank_R>=rank_F2 (an odd determinant minor is nonzero over reals). Base real kernel repeats into lift real kernel, a d-dimensional subspace. Thus real nullity exactly d and full lift real kernel equals fiber repetitions. The uniform vector 1/3 solves the affine row system in both bases, so every lift real feasible LP word is base-repeated and conversely. This is not justified by GF2 alone without the verified base rank equality, and no fixedgap NO transfer needed here (the family is YES).

For independent continuous symmetric random physical objectives on lift materials, objective restricted to repeated words is simply the base linear objective with weights equal to sums over disjoint material fibers. These sums are independent continuous symmetric and have sign probabilities1/2. The same p=2^(−49) event per base block therefore holds, all lifted optima repeat and force t_j=1/2, and clone L1 distance grows by fiber width L. Normalize by N=N0 L: the distance fraction does not vanish. Since m>=N^beta for some fixed beta>0 by uniform polynomial lift size, a union of even exp(O((log N)^k)) independent or arbitrarily correlated *restarts with the stated marginal random independent objectives* (fixed k) has success probability at most exp(O((log N)^k)−p m)=o(1) of containing any exact LP optimizer. The union bound does not require independence between restart events; it does require each restart objective satisfy the symmetric-independent material law, so no claim for adaptive target-informed weights.

For subsequent gradient objectives on repeated states, averaging fiber weights yields repeated base gradient. If per-material perturbations bounded by1/40 then their fiber-averaged perturbations also bounded; Section 3 applies. Thus the same basin obstruction extends analytically to connected true high-girth inputs with both real and parity repetition. No finite lifted raw inventory was generated or run in this note, and no general algorithm hardness statement follows.

## 5. Fixed deterministic finite actual controls

Companion V8 constructs the actual incidence inventories for m=8 and20, checks row distinctness/degree, material degree3, full incidence connectivity, computes exact GF2 rank of both logical and physical matrices with BigInt elimination, and checks every physical row of explicitly optimized half-integer LP words and a best exact word for the weighted objectives. It uses reproducible mixed-sign costs with the sign criterion forced on a specified subset, as arithmetic replay—not a random inference for the p probability. Real rank and global LP optimum are verified by the affine cloud/box formulas and exact objective coefficient elimination, not an uncertified numerical LP. For each true binary target, private phase highest objective can be selected independently; nearest target L1 is computed by exact per-group min of its two private phase distances plus the common clone distance. Eight further exact gradient linearizations are evaluated by the same affine formulas and every actual row checked.

  m=8, R25, N0=525:
    logical rank25, d_log9, physical GF2 rank366, real/F2 nullity159 by proof,
    150 groups, exact private family 2^100,
    8 event blocks, 8 positive t slopes, g=1/2,
    half-unit LP objective11042/2=5521, best exact−9288/2=−4644,
    clone distance300/2=150, nearest exact full L1=500/2=250,
    all525 actual rows checked,
    8 gradient steps all keep clone L1=150.

  m=20, R61, N0=1281:
    logical rank61, d_log21, physical GF2 rank894, real/F2 nullity387,
    366 groups, exact private family 2^244,
    10 event blocks, 16 positive t slopes, g=1/2,
    LP objective22052/2=11026, best exact−3566/2=−1783,
    clone L1=636/2=318, nearest exact full L1=1060/2=530,
    all1281 actual rows checked,
    8 gradient steps all keep clone L1=318.

These controls corroborate exact arithmetic, not the tiny constant p via sampling. The analytical proof permits arbitrary m. The physical base has a unique logical exact assignment and many private phases, so it is an especially simple YES instance; indeed the logical formula exposes an easy solution once its structure is acquired. The point is to eliminate a proposed universal favorable **random LP linear-objective / local norm-ascent basin** hypothesis, not to claim this class itself is difficult. A stronger global chart acquisition, nonlinear repairs or other methods may bypass it. It does not prove NP subset BPTIME(n^{O(log n)}) or NP subset BPP, nor a lower bound against those inclusions.
