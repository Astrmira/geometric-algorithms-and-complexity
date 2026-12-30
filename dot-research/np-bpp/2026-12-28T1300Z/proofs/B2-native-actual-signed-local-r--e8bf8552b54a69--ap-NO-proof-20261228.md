# Signed actual row-energy minorants: exact SFM lower certificates and strict connected fixedgap NO beyond Fourier residual dropping

2026-12-28 C7. Distinct from net physical material Walsh residual dominance: work with actual original odd-row count3 indicator tables, signed local submodular lower minorants can make a useful lower certificate even when every sign-gauge residual-dropping surrogate fails. Standard SFM and rational optimization/separation; no generic small actual scopes or tight/profile simplification. Strict native connected analytic fixedgap NO control, no raw or growing-loggirth claim.

## 1. Measured actual row-table minorant LP

Use a verified actual target-covering/existence-safe affine odd chart on independent GF2 parameters b, for proper square cubic N actual row/material IDs, N divisible3. All actual rows count odd on every chart point, so W=N/3+2Q3/3, exact iff Q3=0. D parity defects, legal W≤N/3. For each actual original row r, define delta_r(b)∈{0,1}, indicator all its three actual material bits selected. Its measured parameter scope U_r is union of supports of actual three readout normals in chosen chart, with offsets retained. Compute complete table on {0,1}^{U_r} from actual parity readouts. Since chart coordinates independent, all local profiles attained in some chart word. Then actual Q3=sum_r delta_r, no owner repetitions unless separately actual distinct rows. Choose fixed gauge of parameter bits (complement some), express these tables on gauge-coordinate bits; gauge bijective.

For each actual row choose signed local function f_r on its complete scope table, require pointwise

    f_r(q) ≤ delta_r(q) for all local profiles q,

and impose local submodularity: for every two distinct local coordinates, every fixing of other local bits, f(11)−f(10)−f(01)+f(00)≤0. Signed values essential: requiring nonnegative would often make minorant identically zero (zero set of a nonnegative submodular function closed under intersection/union, so all actual delta0 profiles may force all profiles zero). Do not conflate signed lower minorant with true nonnegative row defect. Extend each local f to full chart by ignoring other coordinates; sum

    F(b)=sum_r f_r(b|_{U_r})

is globally submodular and everywhere ≤true physical Q3(b). All distinct actual row owners appear exactly once. One can instead use disjoint certified row blocks with corresponding true summed table; here singleton original rows suffice.

Choose maximum lower bound m by rational LP over local f_r table entries and m:

    maximize m,
    0≤m≤N,
    −N≤f_r(q)≤delta_r(q),
    all local submodularity inequalities,
    m≤sum_r f_r(b|_{U_r}) for every global binary parameter b.

Zero tables and m=0 always feasible. Lower bounds −N safe without loss for maximizing m≥0: fix any r/local profile q, extend it to full b (independent coordinates); since sum≥0 for all b and each other row minorant≤1, f_r(q)≥−(N−1). Thus bounded rational polytope, no unbounded signed artifact. Local explicit entries ≤sum_r 2^|U_r| and constraints O(sum |U_r|² 2^|U_r|); measured max scope O(log N) gives polynomial explicit table size.

Global inequalities separated exactly: first check local constraints and bounds; if pass, F known submodular on full independent chart cube. Ordinary exact rational SFM computes actual minimizer b*, so return violated actual linear inequality m≤sum f_r(b*|scope) iff needed. All separating coefficients 0/1, bounded integer constants/input; standard exact rational optimization/separation (GLS) polynomial in explicit local table sizes and bits. Known SFM used, no generic submodular cone theorem novelty. If optimum m>0, no exact target on chart; under coverage true exact infeasibility. If m=0 cannot assert YES. This lower certificate uses actual Q3 energies, not W signed residual scaling or L1 absolute derivative dominance. Positive bound shows every actual odd chart word has Q3≥m; does not alone bound unrestricted legal arbitrary words (separate physical owner argument below does).

## 2. Tight zero, exact local pruning, measured menu backend

At m=0, take attained f tables whose F(b)≥0 for all b (minimum0 unless chart proven NO). For any actual exact target, Q3=0 and F≥0 with f_r≤delta_r, so F=0 and every actual row gap

    G_r(q)=delta_r(q)−f_r(q) ≥0

vanishes at its profile. Conversely if global b minimizes F at 0 and has all local gaps0 then Q3=F+sum G=0, true exact. This is exact target-safe local equality menu {q:G_r(q)=0} plus global submodular minimizer lattice. Earlier SFM conditioned unary/pair queries reconstruct minimizer lattice as positive implications and forced bits (closure under union/intersection; proof in tight-surrogate note). No enumeration all lattice minimizers.

Can make this local pruning maximal WITHIN the signed minorant cone, not arbitrary local projections. Fix m=0 feasibility and for each explicit local profile q of each actual r maximize its gap delta_r(q)−f_r(q) by same exact rational LP separation. If achievable gap>0, that profile impossible at every chart exact target. If no positive optimum, cannot exclude by this method. All gaps nonnegative on all local profiles for all feasible tables. Average one feasible witness family per strictly excluded profile together with the trivial zero family; feasible by convexity, actual rational bit size polynomial in number of profiles/LP outputs. For any profile excluded by some witness, average gap strictly positive; for a profile never excludable, every feasible witness has zero gap. Thus one family realizes all possible local exclusions of this class simultaneously. Including zero family ensures every delta=1 profile has positive gap, so remaining tables are subsets of actual delta=0 menus. This is safe pruning, potentially nothing new if no useful cone witness, no generic profile-count reduction. May iterate actual necessary affine/unary consequences only when independent rank decrease.

For the nontrivial case when local gap-zero tables mechanically verify affine over GF2 or bijunctive (or mixture), exact solution of their conjunction together with global minimizer lattice reduces to verified 2CNF plus actual linear parity bank. Verify each table equality against its affine hull/2CNF unary/pair reconstruction (explicit table sizes measured), standard previous backend for measured residual parity rank. No generic affine/bijunctive gap menu claim. If arbitrary remaining tables large/complex, no generic exact solver. Optional conditional actual single parity lower test as in earlier NSZ parity-SFM proof can separate global inequality on a fixed parity fiber and acquire necessary pins if conditional Q3 bound>0; not needed for the strict control.

## 3. Strict actual positive logical NO control: signed row minorants beat every gauge Fourier residual-drop lower bound

Let t≥1 modules, each fresh local logical variables. Fix K=5 (any integer >4 works). For module i (suppress subscript) include:

* force rows (F,G,P), (F,H,P), (G,H,P); exact implies F=G=H=0,P=1 (ordinary subtraction then 2F+P=1); odd implies same F=G=H and P=1.
* three complement rows (a,abar,F),(b,bbar,F),(c,cbar,F).
* three unary penalty rows (abar,P,u_a),(bbar,P,u_b),(cbar,P,u_c), fresh u labels.
* for each of pairs a,b ; b,c ; c,a, K distinct rows on that pair and one new UNIQUE third auxiliary per row (15 rows).

All positive proper distinct; module has 3+3+3+3K=24 logical rows for K=5. Connect t modules in chain by t−1 extra proper rows (F_i,F_{i+1},L_i), fresh L_i. All module variables disjoint across modules; cross rows only use existing F endpoints and fresh L. Source connected, all labels occur, M=25t−1 logical rows.

Any exact logical solution must satisfy force pins, then complement ordinary equations abar=1−a etc. Unary penalty rows contain P=1, so require a=b=c=1 (abar,bbar,cbar all0). But pair rows cannot be exact with both inputs1. Contradiction within each module, regardless cross rows. Thus logical NO.

On force-pinned logical odd chart, a,b,c independent module bits, other module phases determined: abar=1+a,cbar etc over GF2, unary aux u_a=abar since P1, pair aux=1+x+y for pair input bits; cross L_i=1 since F pins0. Force, complement, cross rows exact. Unary penalty row count3 iff abar=1, giving 1−a; each pair penalty row count3 iff both input bits1. Therefore exact logical

    Q3_log = sum_i E(a_i,b_i,c_i),
    E(a,b,c)=K(ab+bc+ca)+3−a−b−c.                             (1)

For s=a+b+c in 0,1,2,3, E=K s(s−1)/2+3−s has values 3,2,K+1,3K, so min2 per module (choose exactly one selected). This also verifies force-pinned chart is nonempty; no exact solution. All exact targets, if any, necessarily obey force pins, which suffices for NO transfer.

### 3a. Actual physical proper connected cubic stock, exact chart and counts

Use previous explicit 21× occurrence-cloud compiler (3 clones per logical occurrence, A_i and B_i per cyclic occurrence each private split pair; clone j at occurrence i internal rows in A_i and B_{i+j mod d_X}, three payload copies per logical row by j). Each clone two internal+one payload incidences; each private split pair member occurs three times, proper distinct rows; variable group connected via j=0,1; logical source connected → physical connected. Counts per variable degree d_X: 3d_X clones,4d_X private materials,6d_X internal rows. Hence

    N=21M=525t−21.

All physical exact words project to exact logical assignments, as common pair equations throughout each variable group force clone equality, and payload copies exact. In physical odd words same equal-clone phase property from odd equations. For any logical phase word, canonical group split pair (1−X,0) minimizes actual pair selected count under fixed parity1+X and gives internal exact rows; affine physical lift. For force-pinned logical odd chart above, this gives a verified objective-preserving per-phase canonical odd subchart, actual independent dimension3t. Every physical exact target would project to force-pinned exact logical phase, and canonical physical target iff logical target. Existence-safe for actual NO, not all private split words. True physical on this chart

    W = 7M + 2 Q3_log = N/3+2 sum_i E_i,
    Q3_phys = 3 sum_i E_i,

as exact compiler incidence count (variable weight2d_X+d_X X; sum d_X X=M+2Q3_log). All actual original physical owner rows counted. Thus minimum odd chart W=N/3+4t. This is not a universal blind raw acquisition, nor claim every odd word outside force pins has same minimum.

### 3b. Every gauge prior Fourier residual-drop lower fails to certify NO here

Expand physical weight (2E per module) in free spins z_j=1−2b_j. Each pair a,b ; b,c ; c,a has signed Walsh coefficient +K/2 (because 2K ab=K/2(1−z_a−z_b+z_a z_b)); unaries coefficients 1−K, no higher support terms. Net actual pair residual weight w_pair=K, nonpreferred bit r_pair=(1+z_i z_j)/2 (same-value bits). All grouping follows actual physical W Walsh uniqueness. In any coordinate sign gauge, positive triangle requires pair products −1 on all three to retain all; impossible since product of three epsilon_i epsilon_j always+1. So at least ONE pair residual incompatible and must fully drop to make prior residual-scaling surrogate submodular (mixed derivative mean necessity; no high weights that could cancel). Keeping compatible pairs full is best lower surrogate of that class; further drops only lower it.

For each module choose endpoints of one such incompatible pair both actual value0, remaining third value1. This is an attainable actual canonical odd chart assignment for ANY gauge (gauge is bijection). Its true E=2, hence actual weight excess 4 per module, and its incompatible pair residual bit=1, omitted mass at least K=5. Therefore on the combined actual parameter,

    W_sur ≤ N/3 + 4t − Kt = N/3−t < N/3.

Thus every gauge in the earlier **nonnegative net Fourier residual-drop/retention surrogate class** has minimum strictly below target N/3, including optimizing allowed fraction choices (there are no high terms anyway). Cannot certify NO by that lower-bound method. This is not a claim Fourier exact odd solver, rank backend, dual pin iteration, arbitrary quadratization or all other gauge methods fail; only the specified unconditioned surrogate lower class on the same chart.

### 3c. Signed local modular minorants certify positive actual Q3 lower

On logical pair penalty row with free input a,b, actual delta=ab. Assign modular minorant

    f_r(a,b) = (a+b−1)/(2K).

Pointwise table: at00 value−1/(2K)≤0, at01/10 zero≤0, at11 value1/(2K)≤1. Thus valid SIGNED submodular local lower minorant. Use same for every K pair row copies; sum for this pair (a+b−1)/2. For unary penalty rows keep exact delta=1−a etc, modular; force/complement/cross rows delta0 keep0. Summing within logical module:

    (a+b−1)/2 +(b+c−1)/2 +(c+a−1)/2 +3−a−b−c = 3/2.

Exact constant lower, all global assignments on chart. On actual physical canonical chart each original payload row copy has same count3 table as corresponding logical row, so assign each its corresponding local minorant (three copies counted). Every physical internal row exact delta0, assign0. Every minorant uses ONLY actual parameter scope of its original row (pair inputs appear in scope, even aux determined by them); all modular in free a,b,c and no hidden force assumption beyond verified chart. Sum actual physical minorants =9t/2>0. This is a feasible explicit certificate for LP §1 and rules out physical exact target by target coverage. Actual Q3_phys minimum6t on chart; certificate lower4.5t positive, not claiming optimum local LP value. This succeeds even using gauge identity and signed modular tables, whereas ALL earlier Fourier residual-drop gauges fail their unconditioned lower bound. Distinct useful lower mechanism.

## 4. Actual allword legal fixedgap NO, not merely chart lower

Separate direct physical owner certificate, no affine-chart assumption on candidate. For each module define original physical row set R_i consisting of:
* every internal cloud row for EVERY logical variable local to this module (including its F_i cloud's occurrences in neighboring cross rows);
* all three payload copies of every original module logical row (24 rows), not cross payloads.

These sets disjoint across modules: local logical variables all distinct, internal clouds unique per variable; module logical row IDs disjoint. Cross fresh L clouds and cross payloads need not be counted. If ANY arbitrary physical Boolean assignment has all rows in R_i exactly count1, shared pair equations throughout each local variable cloud force all its clone phases equal, including all occurrences needed for module rows. All module payload rows then project to an exact logical assignment of that impossible module (force pins, unary versus pair contradiction). Impossible. Thus each R_i has at least one true original physical non-count-one row, and every arbitrary physical word has at least t such rows, regardless cross consistency or canonical completion.

Let q_j actual number rows of count j. For a LEGAL word, total selected incidence 3W = N−q0+q2+2q3≤N, so q0≥q2+2q3. Number Q_bad=q0+q2+q3 of non-count-one rows satisfies Q_bad≤(3/2)(q0+q2)=(3/2)D. Therefore every legal actual word obeys

    D ≥ (2/3)t,
    D/N ≥ 2/[3·525] = 2/1575  (since N=525t−21≤525t).

This is a true growing connected proper square cubic fixedgap NO family at short/uncontrolled incidence girth, not a general solver lower or generic highgirth transfer. The allword proof is separate from signed minorant chart lower, and no claim the latter by itself gives unrestricted legal distance. No raw runs or new tuned stock.
