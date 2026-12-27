# Actual adaptive biased phase law: uniform spectral safety, exact covariance coordinate updates, and strict finite local-stall/tail boundary

2026-12-27. Tail-acquisition work after universal balanced exact-five relaxed XOR owner-law sampler. Actual per-owner source-phase and witness weights can be varied within a verified row-safe domain while retaining uniform arbitrary-sign zero-free/sampling. Expected REAL original defect has exact linear-fractional dependence on each owner's weights and a covariance/reweighting identity. Use polynomial sampling to choose certified strict mean-decreasing coordinate updates, with a measurable local stationarity guarantee; this is target-free adaptive optimization, not a source SAT solution. Exact exhaustive finite control of all 32 proper balanced n3/m5 sign inventories and ALL 624 majority-owner SDR charts shows genuine improvement in 432 charts under strict endpoint coordinate descent, and 48 strict simultaneous improvements invisible at uniform to every one-coordinate move. Also disjoint SAT copies prove even adaptive bounded-bias whole-word sampling can retain an exponentially small low-defect tail. The useful arbitrary-epsilon/global YES signal remains unproved.

Dependencies: prior C3 universal source sign-token owner chart, bounded menus, actual relaxed XOR law and universal arbitrary-sign row-compression zero-free FPTAS/true-law sampler; C7 sign-token matching mother. This adaptive weighting uses only real option IDs and actual physical row failures, no fabricated target. Ordinary expectation gradient/reweight and coordinate linear-fractional optimization elementary; exact finite chart control new.

## 1. Uniformly sampleable bounded phase-bias domain

Fix ANY actual proper balanced exact-five source and a verified all-row sign-token matching saturating every majority token. As before each owner has two possible actual truth phases b. At a debt phase it has two ordinary actual witness choices, each original weight1, prescribed source label b and target bit t but relaxed XOR only. At single-owner no-debt phase it has one terminal choice weight2 fixing b. Thus for EVERY owner, total original option weight in EACH phase exactly2, and both phases together4. Double owners4 ordinary, single2 ordinary+terminal. Keep all actual option IDs/labels. Actual cause of source defect is still real owned row false, not option mismatch surrogate only.

For rational parameters u_i in [-a,a], a fixed small constant <1, multiply every option of owner i with actual source label b by

    1+s_b u_i,   s_b=+1 if b=1, -1 if b=0.

All weights positive; total for each owner remains 2(1+u_i)+2(1-u_i)=4. Baseline option probability exactly original w*(1+s u_i)/4, no additional per-coordinate normalization. Relaxed XOR/terminal constraints unchanged. True compatible selected policy/phase law q_u uses these actual weights times true compatible phase count, exactly as before. This phase bias is NOT an absolute pin constraint: it changes selection weights, can favor either source label while actual reconstructed bit may differ. We always measure real physical D.

Ordinary transition Q(u) entrywise <=(1+a) Q_0, where Q_0 unweighted of prior universal theorem. Its weighted Euclidean norm w_i=1 double,2 single obeys ||Q_0||_w<=alpha=sqrt(3)/2. For arbitrary real z, |Q(u)z| entrywise <=(1+a)Q_0|z|, hence

    ||Q(u)||_w <= (1+a) alpha.

Take fixed a=1/16. Then (17/16)*(sqrt(3)/2) < 19/20=lambda <1 (square compare exact: 867/1024 <361/400). Let actual positive rational h_u=(I-Q(u)/lambda)^(-1)1. Neumann convergence, h_u>=1, and Q(u) h_u=lambda(h_u-1) gives scaled ordinary row l1<lambda. Thus the universal arbitrary-cycle-sign row-compression proof gives uniform zero-free radius R=26/25>1 (R lambda=494/500<1) for every u in box, all cycle sign restrictions/vertex deletions. Cycle weights p_C now product actual rational normalized option probabilities, no longer uniform4^-length, but row compression applies exactly and bounded-degree coefficient/Taylor/cycle-conditioning sampler unchanged. Rational bit lengths polynomial when u actual rational/poly bits: per-owner common denominators, coefficient sum products of length O(log N) with polynomial bit sizes; across vertex subsets log coefficients likewise polynomial. All graph degrees/option arities retained. In particular entire bias box has deterministic FPTAS of true relaxed partition and randomized poly true-law sampling to inverse-poly TV accuracy; no new favorable p0/girth hypothesis.

This uniform domain is deliberately small, NOT arbitrary mismatch temperature tilt. Multiplying option weight by its SOURCE LABEL only changes probabilities of actual outgoing choices; multiplying by whether reconstructed actual bit matches label would change functional spin factors/true law and is not covered.

## 2. Exact coordinate reweighting, covariance update, and box corners

Let actual objective f(x)=D(x)/m in [0,1]. Write F(u)=E_(q_u) f. q_u includes actual compatible full policy/word pairs with option product weights and actual free phase law. For every compatible pair its unnormalized weight is product_i original_weight_i times (1+s_i u_i), where s_i is actual chosen option label sign. Compatibility and word-phase weights independent of u (only weights change). Thus the unnormalized objective numerator and partition denominator are each affine functions of a SINGLE varying coordinate u_i when all other coordinates fixed. Denominator strictly positive throughout box by true-law acyclic event/spectral and positive weights. Therefore the coordinate function F is linear-fractional with derivative of constant sign or identically zero. Its minimum on [-a,a] always attained at an endpoint (or every point if flat). In particular a global minimizer over compact box exists and can be moved coordinate by coordinate to a corner without increasing objective, so true box minimum attained at one of its 2^n corners. This does NOT make selecting best corner easy, and coordinate endpoint local optimum need not global.

Exact actual reweight identity. At current u, change one coordinate to v. On each selected policy/word pair the weight ratio is

    r_i = (1+s_i v)/(1+s_i u_i)
        = 1+(v-u_i) g_i,   g_i=s_i/(1+s_i u_i).

Hence

    F(u with i←v)= E_u[f r_i]/E_u[r_i],
    F(new)-F(u) =
       (v-u_i) Cov_u(f,g_i) / [1+(v-u_i) E_u g_i].             (1)

Denominator strictly positive (exact expectation of positive ratio). Covariance measured under true compatible relaxed law, not independent phase assumptions. At uniform u=0, g_i=s_i actual label sign. If |Cov_0(f,s_i)|>=c>0, choose endpoint v=-a sign covariance. Since denominator<=1+a, exact decrease in normalized mean >=a c/(1+a). This is a simple measurable strict improvement criterion. For general u use direction (v-u_i) opposite sign covariance and (1) gives actual guaranteed drop (if nonzero step). This uses actual row defects, source label only as sufficient statistic; mismatch objective could similarly be used, but source physical f stronger.

A finite collection of coordinate changes can be evaluated by product of their exact weight ratios on the same full-law samples. For k=O(log N) changed coordinates and bounded a, ratio range polynomial, so one can also estimate actual simultaneous block changes to inverse-poly additive accuracy with polynomial samples per candidate (enumerating many candidates may be QP). No guarantee such blocks capture all favorable directions.

## 3. Certified randomized adaptive descent and measured near-word consequence

Uniform sampler of §1 permits approximate polynomial-time estimation of all 2n coordinate endpoint candidates at a current point, by independent fresh samples from true relaxed q_u. No need separate partition computation per candidate:

For any such coordinate update, ratio r_i in [1/K,K], K=(1+a)/(1-a)=17/15 constant. Sample actual chart words and selected option labels from q_u. Evaluate f by direct actual original source rows. Then both bounded random quantities f r_i and r_i estimable from same samples for ALL candidates. True denominator >=1/K. If estimates of numerator and denominator each error <=eps0<=1/(2K), estimated candidate F error <=4K eps0: use a/b∈[0,1], b>=1/K, estimated b>=b/2, so

    |a_hat/b_hat-a/b| <= (|a_hat-a|+(a/b)|b_hat-b|)/b_hat
                       <=4K eps0.

Clip small numerical estimates to [0,1] if needed. Universal sampler output distribution can have TV error/requested timeout inverse-poly; bounded expectation bias <=K times TV, or count timeout as failed estimation. Choose sample precision so bias small fraction of eps0. Independent successful/approx draws plus Hoeffding for bounded quantities yield polynomial sample count to estimate all candidates simultaneously to desired additive eta with any inverse-poly failure probability, union bound over O(n) estimates. Exact dyadic/rational parameter updates, actual source row evaluation, no hidden target.

One explicit adaptive rule:
1. start uniform u=0 (or any verified box point);
2. estimate current normalized F and every coordinate endpoint candidate within eta;
3. accept a candidate with estimated decrease >=4 eta (deterministic tie order). Then if estimation event correct, actual F decreases at least2 eta;
4. if no such candidate, halt, and on same correct estimation event no actual single-coordinate move can improve F by more than6 eta (all endpoint candidates considered; coordinate linear-fractional means interior no better than best endpoint).

At most ceil(1/(2 eta)) accepted steps by F∈[0,1]. Set a fixed polynomial round cap and allocate sampling failures across all possible rounds/estimates; each conditional history still valid box law, so adaptive union bound. Thus with arbitrarily high specified probability obtain monotone certified local descent and local additive stationarity, polynomial for inverse-poly eta. If only strict decreases measured, no claim smallest global F. Can also simply keep best actually verified physical sample among all draws; actual check always decisive.

If at some step true mean F<=r/m-epsilon for desired r>0, epsilon positive inverse-poly, then Markov gives true probability of D<=r at least 1-F/(r/m)>=epsilon/(r/m): event D>r implies f>r/m and nonnegative. Thus a measured sufficiently low mean plus universal sampler genuinely supplies near-word acquisition, not just gradient statistics. No proof descent attains such mean on every SAT or promised YES.

## 4. Stronger safe row-polytope optimization (not just phase biases)

Actual universal sampler extends beyond source-phase-only weights by maintaining a positive similarity certificate h. Fix rational h>0 and constant lambda<1, with original current ordinary Q satisfying Qh<=lambda h (e.g. h from earlier spectral inverse at smaller lambda0, so slack). For each owner i let p_i(o) be a probability distribution on its EXISTING actual option IDs (relaxed witness/terminal labels unchanged). Impose actual row polytope

    sum_o p_i(o)=1,
    p_i(o)>=kappa >0 (small positive prescribed floor, feasible baseline),
    sum_(ordinary o:i->j) p_i(o) h_j/h_i <= lambda.             (2)

The Cartesian product of these per-row polytopes keeps the signed arbitrary-cycle row-scaled l1 bound <=lambda, so exactly same universal zero-free/sampler for fixed R>1 with R lambda<1. This permits asymmetric witness weights as well as arbitrary source-phase bias within measured linear safety; no need universal Q norm after every update. Positive floor keeps every original actual option allowed (and importance ratios bounded); no claim about accidentally removed target. h checked rational, entries may vary; no need update h during descent. One may verify a new h separately to enlarge domain but no generic useful enlargement asserted.

For fixed other rows, unnormalized objective numerator and partition denominator each affine in whole row probability vector p_i (one selected option per owner, compatibility and phase count independent). Thus ratio's minimum over actual convex row polytope attained at a vertex: for convex combination of row vertices with positive denominators, ratio is denominator-weighted average of vertex ratios. With bounded actual option arity H<=4 (or any fixed H), each polytope has constant number of constraints and vertices, enumerate exactly by active sets and rational linear solve, reject invalid. Every coordinate update satisfying (2) retains true law sampling. Use same importance weighting from current law: candidate new row p'_i yields ratio r(o)=p'_i(o)/p_i(o), because all other row weights same. Bounded between kappa and 1/kappa; for inverse-poly kappa still polynomial sample estimation as §3. Entire row candidate family finite small per owner, strict certified local descent to approximate row-coordinate stationarity. No guarantee global low mean or useful tail.

This stronger actual safe domain can exploit a measured h allowing more bias on particular successor choices than universal symmetric box; it does not claim existence of a low-defect law in it or solve arbitrary joint weight optimization. Boundary result below concerns specifically bounded phase box, not all such measured row polytopes.

## 5. Exact exhaustive finite controlled experiment: all n3 balanced sign inventories and all majority SDR charts

Predeclared complete finite class: n=3,m=5, every row proper on all three actual variables, five DISTINCT signed triples chosen from the eight possible sign patterns. Retain exactly the inventories for which each variable's positive count is2 or3 (balanced exact5). There are 32 actual inventories. Every such inventory SAT: each distinct proper full-scope clause forbids exactly one of the 8 assignments, so exactly three satisfying words remain. For each inventory enumerate EVERY assignment of actual row to one of its signed token IDs, retain unique token ownership and all actual majority tokens matched. This exhausts all valid majority-saturating SDRs, total624 actual charts. No selected seed or favorable ownership tuning.

For each chart exactly enumerate all8 actual truth words. For each owner i and word x compute

    W_i(x) = total original weight of compatible RELAXED local options,
    S_i(x) = sum compatible option weights times its actual label sign s_b.

At bias vector u actual row weight W_i+u_i S_i. Thus exact partition/objective ratio on this finite chart is

    Z(u)=sum_x product_i (W_i(x)+u_i S_i(x)),
    E_u[D]= [sum_x D(x) product_i (W_i+u_i S_i)] / Z(u).

D(x) computed by evaluating all five original proper OR rows for that actual word. Compatible terminal and actual XOR options tested, NOT original absolute pins (relaxed law). For endpoint parameters u_i=t_i/16, t_i∈{-1,0,+1}, scale every row factor by16 and compute integer numerator/denominator, compare by exact cross multiplication. Objective mean raw D (normalized f=D/5 same comparisons). This is independent finite exact truth enumeration control, no approximation error.

For each chart:
- uniform vertex t=(0,0,0);
- test all six single-coordinate sign-endpoint moves; classify stationary if none STRICTLY improves;
- enumerate all8 full endpoint corners, obtain global box best (proved corner property); count strict improvement vs uniform;
- perform exact deterministic best-strict-coordinate endpoint descent from uniform, lex loop-order tie; accept only strict true mean decrease, stop first no improving move; compare final to best corner.

Exact complete results, standalone replay companion:

    balanced signed source inventories                        32
    actual majority-SDR charts                               624
    uniform stationary (no single-coordinate strict gain)     192
    uniform stationary but strictly better simultaneous corner 48
    strict global corner improvement vs uniform               480
    exact coordinate descent strictly improves               432
    exact coordinate descent suboptimal vs true best corner    48

All 48 final suboptimal cases are the stationary-but-better-corner controls. Thus adaptive phase weights do exhibit actual measured physical mean defect improvement in a majority of this finite class, but local one-coordinate methods can fail to exploit actual available simultaneous gains even on tiny exact SAT. This is not a rate claim on larger/general sources, and no hierarchy tail gain inferred.

Explicit strict stall chart (one identity in exhaustive class, not separate parameter search). Actual signed rows in order

    (-,-,-), (+,-,-), (+,+,-), (+,-,+), (-,+,+)

on actual variables 1,2,3. Actual owner signed literals [-1,-2,-3,+1,+3]. All unique, majority tokens -1,-2,-3 each saturated (negative counts3). At uniform scaled Z=196608, objective numerator F=98304, mean D=1/2. Each coordinate candidate exact mean flat (by stationary test and affine ratio; if neither endpoint strictly improves, coordinate constant). Exact best strict descent halts immediately. Simultaneous endpoint t=(-1,-1,+1) gives scaled Z=194688, numerator97276, mean=97276/194688 ≈0.4996507232 strictly smaller. Actual source SAT with three true exact words, but this gain tiny and does not prove arbitrary near.

Explicit prior positive chart from universal sampler proof: lines (+++),(-++),(+-+),(++-),(---), ownership [+1,+2,+3,-3,-1]; baseline relaxed true partition44 and source pin7. It is included in the exhaustive class and no special weighting tuned for it. Full replay reports aggregate counts and a representative strict improving chart if desired. No raw random stock rerun or seed selection.

## 6. Honest bounded-bias useful-tail obstruction on disjoint exact SAT copies

This strengthens the earlier FIXED-law disjoint-copy tail boundary to the entire above bounded phase-bias box. Use any fixed verified SAT source chart with positive true RELAXED law probability of actual defect at least1 at uniform (e.g. prior n3 positive chart, exact normalizer44; actual D1 rows' truth weights6+4=10 so p_bad=10/44>0). Let n0 be its fixed root count (n0=3 here). For every u in [-a,a]^(n0), each compatible policy/word weight changes from uniform by factor product_i (1+s_i u_i) between (1-a)^n0 and (1+a)^n0. Hence after normalization,

    Pr_(q_u)[actual D>=1] >=
       p_bad * ((1-a)/(1+a))^n0 =: p_min >0,

a fixed constant independent of u. All actual options kept positive and compatible support unchanged. This does not require coordinate-descent stationarity.

Take T disjoint actual copies, all SAT, same verified majority chart per component, but ALLOW ARBITRARILY DIFFERENT bias vector per copy chosen by any adaptive method within the whole box. True relaxed law factors over disconnected actual components (weights, cycles and phase words independent). Thus for a fixed global bias choice, component bad indicators independent Bernoulli with probabilities each >=p_min. Actual total D >= sum of bad indicators. Coupling to i.i.d Bernoulli p_min or elementary Chernoff gives

    Pr[total D <= (p_min/2) T] <= exp(-p_min T/8).

Since each copy has fixed m0=5 (for n3), this is a FIXED relative threshold epsilon=p_min/(2m0)>0 in the entire SAT family. Uniform bound for every vector in box. Even an ADAPTIVE procedure sampling polynomially many WHOLE words from these biased chart laws, choosing next vector based on prior data, has exponentially small probability of a draw meeting this threshold (condition on prior history then union bound), provided draws truly from these laws. Approximate sampler precision can be made inverse-poly but cannot be used to claim an exponentially accurate bound against arbitrary altered samples; true-law statement exact, and TV delta adds at most delta per draw. This is a strict method-specific limitation: it does NOT rule out solving each disconnected component separately and composing exact words, deterministic/structural repair of sampled words, other charts, stronger weight domains of §4, arbitrary paid weights or arbitrary algorithms. It rules out universal inverse-poly useful near-tail of the stated bounded-bias whole-law family even with optimal/adaptive bias choices on these SAT copies.

Thus new adaptive descent is meaningful measured improvement and local optimization, not a universal low-defect law or arbitrary-epsilon procedure. To reach NP⊆BPP on real reduction images one still needs stronger target-independent tail acquisition or a different exact/near solver. No generic implication.

## 7. Scope

Universal row-safe phase weight family and stronger measured row-polytopes remain exactly sampleable relaxed functional XOR owner laws. Exact coordinate ratio/covariance plus certified sampling estimates yields honest adaptive local mean improvement. Exhaustive finite actual chart control and disjoint bounded-box tail obstruction prove limits, not algorithmic hardness. No source-pin partition tilt assumed, no generic useful tail, no NP inclusion. Independent audit requested.
