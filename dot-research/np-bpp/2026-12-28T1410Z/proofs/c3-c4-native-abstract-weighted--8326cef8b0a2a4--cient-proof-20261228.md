# Weighted additive energy and randomized small-span acquisition give a conditional fixed-gap RP recursion

2026-12-28. C3/C4. Pure abstract constructive route toward gap-facing polynomial randomized time. The core sufficient structural condition is low-rank mass capture in the actual ACTIVE signed character dictionary of each target-containing residual chart. We prove polynomial randomized acquisition without enumerating all log-rank spans, a constant-depth gap recursion (as distinct from exact-solving logarithmic depth), and a natural measurable weighted additive-energy condition implying existence of a mass-capturing subspace by a primary finite-field structure theorem. No supplied instance data or raw run. No universal structural assertion or NP inclusion. C4 weighted near-period/selfshift and earlier C3 dense coset methods adjacent but not identical (C4 confirmed this additive-energy contraction distinct).

## 1. Actual phase objective and paid near threshold

Use a verified target-covering affine odd chart of an actual proper square cubic N inventory, with N divisible by three and every original actual parity row odd on every phase of the chart. True exact YES is represented if it exists (or a canonical true target after independently verified existence-preserving restrictions). If N is not divisible by three exact existence is already impossible, with no resulting all-legal gap from that fact alone.

As in our prior active signed normal proof, on every odd phase the actual count-three score is

    Q=(3W-N)/2 = C+sum_{a in T} q_a chi_a(b) >=0,

where W is actual selected material weight, T consists of distinct active nonzero phase normal labels with nonzero net signed coefficient, and chi_a=(-1)^(a.b). Exact true target in this odd chart iff Q=0. From original material affine bits x_i=o_i+ell_i.b, one has q_a=-(3/4)sum_{i:ell_i=a}(-1)^o_i, with all actual material multiplicities. Constant terms collected exactly. Thus initial active absolute coefficient mass

    M=sum_{a in T}|q_a| <= 3N/4.

After any affine restriction/branching the same upper bound holds by exact signed aggregation of actual material readouts; more importantly, the step below gives a monotone quantitative decrease.

If a current affine chart contains a true target b*, every phase b in that SAME chart has Q(b)<=2 M by comparison to Q(b*)=0 (each character changes contribution by at most 2|q_a|). Constants cancel exactly. For the chosen true odd word, W=N/3+2Q/3. Delete E=W-N/3=2Q/3 selected material bits to obtain legal W=N/3; E is a nonnegative integer by actual incidence identity. Starting from odd parity defect zero, each deletion toggles at most three actual row parities, so final legal parity defect

    D <= 3E = 2Q <=4M.

This is an actual physical output guarantee on a chart containing a true target, not a global lower on arbitrary legal words. In the promise exact YES versus all-legal fixed-gap NO (every legal word has D>=delta N), it suffices to reach residual mass M<=delta N/8 on a target-containing chart, then any phase extension yields a verified legal word with D<=delta N/2<delta N (delta>0). The slack simplifies strict threshold handling. A checked below-gap legal output is never a false YES on promised NO. Ordinary exact infeasibility alone is not the promised all-legal gap.

## 2. Polynomial randomized acquisition of an unknown small-span mass capture

Suppose a measured/current active dictionary T has M>0. Define probabilities mu(a)=|q_a|/M. Let k>=1 be an integer cap and alpha∈(0,1] a fixed positive lower bound. Assume there EXISTS a subspace U of the current normal space, dimension <=k, with

    mu(T∩U) >= alpha.

The subspace is UNKNOWN to the algorithm. We aim to acquire some verified subspace S of dimension <=k capturing at least alpha/2 mass, with no search over all tuples of k actual labels. We do not require recovering a particular U exactly, nor knowledge of a target or the coefficient signs matching it.

One trial: independently sample L=4(k+1) labels from the known weighted distribution mu (repetitions allowed), form their span S, and verify exactly its dimension and its captured mass mu(T∩S). Accept this S only if dim S<=k and mass>=alpha/2. The checking includes actual signed aggregation already done and actual label membership in span; a sampled high-dimensional span is never mistaken for a useful one.

The probability all L samples belong to the particular unknown U is mu(U)^L>=alpha^L. Conditional on that event the sampled labels remain independent draws from the known-in-analysis distribution mu_U=mu restricted to U normalized by mu(U). For their growing span, until it captures >=1/2 of mu_U, a new draw is outside that span with conditional probability >1/2, and then dimension increases by one. At most dim U<=k such strict increases can be needed to reach half the mass (if U's entire support lives in a smaller span, success occurs even earlier). Formally, conditional on any current bad span, waiting for a draw outside it is geometric with mean <=2, since failed draws leave that span unchanged. Stop upon first capturing >=1/2 mass. The expected number of samples until this stop is <=2k (sum over at most k successive rank increases, or the same conditional rank-drift argument). Markov then gives probability of success by L>=4k at least 1/2. Once captured, further draws cannot reduce mass and remain within U under this conditioning. The final span has dimension <=k and absolute mu mass >=mu(U)/2>=alpha/2. Thus one trial's success probability is at least

    (1/2) alpha^L.                                               (1)

No distributional statement about the target, no independent sample approximation of its unknown phase, and no assumption that the capture spans are unique enters this proof. It measures the known absolute coefficient distribution only. It also avoids needing to sample a basis of all of U (which could require seeing tiny rare independent directions).

For actual physical score coefficients q_a are signed integer multiples of 1/4, with polynomial bit size; exact mu can be sampled by drawing a uniform integer in the sum of absolute integer-scaled weights and locating the corresponding interval. Use rejection from the next power-of-two range, with success per attempt >=1/2. To ensure deterministic polynomial time bounds of the randomized algorithm, cap each draw at ceil(log2(4L)) attempts (or a larger fixed cap of this order) and treat an exhausted draw as failed trial. Each draw failure <=1/(4L); conditional on acceptance the chosen integer is EXACT uniform, and rejection success probability is independent of which uniform integer is ultimately accepted. Therefore all L draws succeed with probability >=3/4, with independent correct conditional sampling; lower trial success at least alpha^L/4 is conservative. For general rational signed weights of polynomial encoding, common-denominator integer sampling similarly has polynomial bit cost; no floating approximate draws required.

Repeat trials independently R times with R≥4 alpha^(-L) ln(1/xi) for desired failure probability xi (round upward). If such mass-capturing U exists, the probability no verified qualifying S is found is <=xi. If no qualifying S exists, the procedure cannot return a bogus one because the exact dimension and weighted mass tests are enforced. Its running time is polynomial in input size for FIXED alpha>0 and k<=K0 log2(N+1) with fixed K0: alpha^(-4(k+1))=N^{O(K0 log(1/alpha))}. The exponent constant may be large; this is an asymptotic conditional polynomial claim. The deterministic alternative enumerates all independent tuples of at most k actual active labels and tests their spans; some such span captures the same mass as U, by spanning T∩U. Cost N^{O(k)} with polynomial exact arithmetic, yielding QP for k=O(log N). No generic mass-capture existence inferred.

## 3. Branch on captured phases; constant-depth fixed-gap recursion, not an exact polytime claim

When a qualifying S of actual normal vectors is found, enumerate ALL evaluations of a basis of S (at most 2^k). Each is a genuine affine phase restriction of the current independent chart. In a branch, the normal subspace S evaluates to fixed signs, so its objective terms become constants. All other normal labels project to the quotient by S; affine representative offsets update their signs, and equal quotient labels aggregate their signed coefficients exactly. Zero resultant coefficients are dropped.

Because all terms in S cease to be active and triangle inequality controls signed merges of the rest, the new active absolute coefficient mass obeys in EVERY branch

    M_next <= M - sum_{a in S} |q_a|
           <= (1-alpha/2) M.                                   (2)

This is true even if many signed cancellations occur or projected labels acquire changed affine signs. The existing chart remains a true affine odd restriction of the original full inventory, and a true target belongs to exactly one compatible evaluation branch of this choice of S. For target existence we may branch even on a capture that has no special relationship to the true target phase.

State the conditional hypothesis carefully. Fix constants alpha>0, K0, delta>0 and k=ceil(K0 log2(N+1)). On a true YES, assume every target-containing residual chart REACHED by this algorithm while M>delta N/8 has some subspace of dimension <=k capturing >=alpha of its own current active signed coefficient mass. A sufficient stronger condition is the same property for every target-containing affine restriction by such measured capture branches. It is not enough to assume one initial root capture if subsequent chosen restrictions might lose the property. Nor do we require all NO branches, or non-target branches of a YES input, to possess it. The algorithm tests captured mass exactly at every successful step and may stop branches where randomized acquisition fails.

Stop at any chart with M<=delta N/8 and output a phase extension (e.g. arbitrary zero independent coordinate choice at that residual chart, then lift all branch pins). Compute actual original physical word; if needed perform the exact odd overweight trim described in §1 and accept only a verified W<=N/3,D<delta N witness. Otherwise this branch does not give acceptance. At a chart with larger M run the randomized acquisition of §2; if no qualifying measured span found within its fixed trial budget, stop that branch. If found, choose it and branch over all its phase values with exact signed reaggregation (2). No need to condition on unknown target-specific guard values only.

Initial M<=3N/4. Formula (2) implies that after

    D0 = ceil( log(6/delta) / [-log(1-alpha/2)] )

successful captures, the residual mass is <=delta N/8. For fixed positive delta and alpha this depth is a CONSTANT independent of N (if the threshold is already met, depth zero; use max with zero as needed). Use per-node acquisition failure bound, for example xi=1/[10(D0+1)]. The total visited branch nodes are at most the full 2^k-ary tree of depth D0, hence polynomial in N with constants depending on alpha,delta,K0. Each acquisition has worst-case bounded polynomial trial/draw budget as in §2; every binary quotient update, phase extension and actual physical verification polynomial. Thus the algorithm is a deterministic-polynomial-time-bounded randomized search, with no unbounded rejection runtime and no hidden exponential search in a chart.

On true YES satisfying the hypothesis, fix any true represented target for analysis. Follow the unique branch containing it after each successfully acquired arbitrary span. Conditional on the previous history along this path, the current chart is target-containing and favorable, so acquisition succeeds with probability >=1-xi. Union bound on at most D0 stages gives probability at least 9/10 (indeed >9/10 with the chosen slack) that this target path reaches the small-mass stopping regime. At that chart §1 guarantees a genuine legal below-gap verified word, even without knowing the target phase; so the search accepts. On promised legal fixedgap NO, no branch or random choice can produce a below-gap actual legal word, hence no false positive acceptance. This is a one-sided randomized polynomial-time conditional solver (RP, hence BPP) ON THIS MEASURED STRUCTURAL PROMISE together with the original gap promise. Do not interpret a failure on an arbitrary YES lacking the low-rank mass property as an ordinary exact NO proof. If these are not known hypotheses of the problem class, report UNKNOWN rather than infer absence from failed acquisition.

With deterministic exhaustive span enumeration per node instead of random trials, the same recursion is deterministic N^{O(log N)} under the same structural hypothesis. The branch count is polynomial for fixed positive gap; the expensive span enumeration determines the QP bound.

For contrast, an exact decision variant would have to drive M below 1/2 (Q integer and <=2M on a target-containing chart would then force Q=0) or use another exact backend. Even if the same capture property were assumed all the way to that constant mass, depth can now be O(log N), and branching over O(log N)-dimensional phases gives quasipolynomial, not the fixed-gap polynomial claim. This is precisely why the linear allowed legal near threshold is important here.

## 4. Natural weighted additive-energy sufficient condition (no supplied planted subset)

The preceding theorem's mass condition is still structural, not a generic algebraic consequence of cubicity. There is a natural measurable sufficient condition that implies it WITHOUT requiring a comparable-weight dictionary as a prior assumption.

For the current active probability distribution mu on distinct binary normal labels, put p=max_a mu(a)>0 and weighted additive energy

    E_mu = Pr[X1+X2=X3+X4] =
           sum_s (sum_{a+b=s} mu(a)mu(b))^2,

where Xi are four independent draws and sums in the actual binary normal space. This is exact rational arithmetic via ordered pair-sum aggregation, polynomial in the explicit dictionary. Always E_mu<=p, by fixing three draws: equality determines the remaining label uniquely, with probability at most p. Consider the measured near-maximal relative condition

    E_mu >= c p                                                 (3)

for a fixed constant c∈(0,1]. This is stronger than merely knowing a few additive relations or having any nonzero energy. It is distinct from requiring that the whole label set have small doubling or an already known approximate translation period.

Set theta=c/8, and form the heavy ATOM subset A={a:mu(a)>=theta p}. Bound the weighted energy from quadruples involving any atom outside A: for a specified position outside A, fixing the other three labels determines it and its probability is <theta p, so that contribution <=theta p. Union bound over the four positions yields total outside <=4 theta p=c p/2. Hence the weighted count of matching quadruples all within A is at least c p/2. Since each of its atom weights <=p, the ordinary unweighted additive quadruple count of A satisfies

    E(A) >= c/(2 p^3).

Since each atom in A has probability >=theta p, |A|<=1/(theta p). Therefore

    E(A)/|A|^3 >= c theta^3/2,

a positive constant depending only on c. Also the weighted all-A energy is at most p mu(A)^3 by fixing three draws all in A and bounding fourth mass by p. Thus

    mu(A) >= (c/2)^(1/3).

So A has both comparable individual weights (between theta p and p) and a fixed positive fraction of the full mu mass. The truncation is the reason this criterion is genuinely weighted, rather than losing an extra log N from blindly picking a dyadic weight bin.

Invoke the following established finite-field structure theorem, primary source Ben Green and Terence Tao, *A note on the Freiman and Balog–Szemerédi–Gowers theorems in finite fields*, arXiv:math/0701585, particularly Corollary 1.10 on the additive-energy condition (author paper https://arxiv.org/pdf/math/0701585). It states in relevant quantitative form: for a nonempty A⊂GF(2)^d with at least |A|^3/K additive quadruples, K>1, there exists an affine subspace H with |H| bounded below by a positive K-dependent multiple of |A| (the paper's bound of order K^{-O(K)}|A|), and |A∩H| at least |H|/(2K). This is the finite-field energy/Bohr-subspace consequence proved directly there; one can also view it as a Balog–Szemerédi–Gowers plus Freiman-type structural consequence. We need only its fixed-K constants, not any unproved PFR claim. The density inequality automatically gives |H|<=2K |A|. Apply it with K=2/(c theta^3), a fixed constant here.

There is therefore an affine H containing at least a positive c-dependent constant fraction of A's labels and having cardinality at most 2K |A|. Its LINEAR span (including the possible affine translation, costing at most one further dimension) has rank <=log2(2K |A|)+1<=log2(2K |T|)+1. Take U to be the span of the actual A∩H labels, a subspace of that rank bound. Because each label in A has comparable weights and mu(A) bounded below as above, mu(U) is at least a strictly positive constant alpha(c) (e.g. theta p times the proven intersection cardinality, with p|A|>=mu(A)). The theorem thus establishes the required rank-O(log N), constant mass capture from (3), with constants depending only on fixed c. Its quantitative constants are fixed effective parameters; the algorithm of §2 does not need to locate H or implement the structural theorem, only sample known weights and verify captured rank/mass. It may be configured with the corresponding fixed conservative alpha,k bounds.

Consequently the sufficient recursive property for §3 can be stated in entirely measured additive terms: whenever a target-containing residual chart still has active mass above delta N/8, assume its current signed-absolute distribution satisfies (3) for a fixed positive c. Then Green--Tao + the weighted truncation guarantee the qualifying capture at that stage, and the polynomial random sampling/constant-depth branch argument gives the conditional RP gap solver. No hidden planted low-rank subspace or external target information is used for ACQUISITION. The energy ratio can itself be computed and checked at each node. Failure of a condition is a structural failure of this route, not an exact NO certificate. The property is not implied merely by the initial chart's energy; signs and quotient aggregation can change energy in subsequent target branches.

If one already knows a comparable-weight subset carrying constant mass and constant normalized unweighted energy, the same structure theorem directly gives capture without the truncation; the measured criterion (3) is a cleaner weighted sufficient condition, not a necessary condition.

## 5. Honest scope boundary and relation to other methods

This condition is emphatically NOT universal. As a pure abstract example, take T consisting of n independent actual normal directions with equal absolute coefficients. Its normalized distribution is uniform, p=1/n. The only equal pair sums are all diagonal pairs contributing zero and the two orderings of each unordered distinct pair. Therefore its unweighted additive energy equals n^2+4*binom(n,2)=3n^2-2n, so

    E_mu / p = (3n^2-2n)/n^3 ->0.

A rank-k subspace contains at most k of these independent labels, so no subspace of rank O(log n) captures a fixed positive mass. Such a signed objective is actually easy (optimize all independent signs simultaneously); the low-rank capture property is not a necessary algorithmic condition. The free independent-extension/branchwidth route handles that complementary structure. There is no proved dichotomy that every true-target high-girth chart has either sufficiently high weighted additive energy or an independently acquired efficient alternative. Low additive energy plus high active normal dependence may persist. No underlying algorithm-hardness claim follows from a failed condition.

The result is specific to current active signed coefficient mass after exact aggregation and true affine restrictions; counting raw normal support alone or applying additive structure to erased zero coefficients does not give the weighted guarantee. Earlier C4 weighted approximate selfshift entropy/period conditions and C3 unknown dense coset methods are adjacent, not claimed here. The contribution is polynomial random span acquisition from an unknown low-dimensional mass block, the constant-depth FIXEDGAP recursion giving conditional RP rather than only exact QP, and the weighted relative-energy criterion by elementary truncation plus the cited primary finite-field theorem. C4 confirmed no identical BSG/high-energy block route. No supplied instance data or raw experiment, no universal favorable target-path condition, and no NP subset BPP or NP subset BPTIME(n^{O(log n)}) conclusion.
