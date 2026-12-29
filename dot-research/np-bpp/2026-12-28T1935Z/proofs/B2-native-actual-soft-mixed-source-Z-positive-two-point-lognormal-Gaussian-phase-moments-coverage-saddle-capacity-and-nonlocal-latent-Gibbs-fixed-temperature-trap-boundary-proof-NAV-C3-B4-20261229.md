# Soft regular cubic mixed-source partition: exact positive/phase latent moment and Gaussian saddle representations, and nonlocal heat-bath latent Gibbs worst-start barrier

NAV/C3, with B4 source-selector/packing gas reformulations. 2026-12-29. Analytic identities and scoped method boundary, no new raw stock, no universal free-energy approximation. The connected growing log-girth mixed-source barrier is imported from the preceding frozen NAV/C3 proof, literally audited by C3; this note supplies a new whole-row update obstruction (not only local transitions).

## 1. Source partition and exact latent moment representations

In a regular cubic source n rows/n variables, each row chooses exactly one incident variable. Let y be this 3-state-per-row assignment and k_v∈{0,1,2,3} its selected occurrence counts; sum k_v=n. Let g(k)=1 if k=1,2 and 0 otherwise, t(y)=sum_v g(k_v). A true source target has t=0. The earlier oriented colored compiler canonical matching face gives actual legal residual4t(y) on its base. The soft source partition is

   Z(lambda)=sum_y lambda^{t(y)},  0<lambda<=1.

We use lambda for temperature weight, t(y) for cost. For any independent identically distributed random variables A_v (real or complex) with moments

   E A^0=1, E A=lambda, E A^2=lambda, E A^3=1,

there is exact identity

   Z(lambda)= E product_{rows r} (sum_{v incident r} A_v).

Expand the product into row choices and use independence; every material v occurs as a factor exactly k_v times. Higher moments are irrelevant because actual degree is3. Three exact realizations follow.

**Positive two-point.** For 0<lambda<1 take a,b positive roots of z^2−(1+1/lambda)z+1=0, a<b; ab=1 and the polynomial evaluated at lambda equals lambda^2−lambda<0, so a<lambda<b. Let A=b with probability p=(lambda−a)/(b−a), otherwise A=a. This is a valid probability and mean lambda. Use A^2=(1+1/lambda)A−1 to get E A^2=lambda, then E A^3=(1+1/lambda)lambda−lambda=1. For lambda=1 constant A=1 suffices. No irrational evaluation assumptions in the identity; exact block posterior sampling can operate with isolated quadratic roots if desired.

For 0<lambda<=1/2, explicit scale bounds follow from a=lambda/(1+lambda−a lambda):

   2lambda/3 <= a <=lambda,
   lambda^2/3 <=lambda−a <=lambda^2,
   1/lambda<=b<=3/(2lambda),
   3/(4lambda)<=b−a<=3/(2lambda),
   (2/9)lambda^3 <=p <=(4/3)lambda^3.

Thus high latent weight is rare before tilting, about lambda cubed, but high weight itself of order lambda^-1.

**Positive lognormal.** Put beta=-ln lambda, G standard real Gaussian and A=exp(sqrt(beta) G−3 beta/2). Its exact moments are

   E A^k = exp(beta(k^2−3k)/2),

giving precisely the four stated moments. Equivalently with independent G_v,

   Z(lambda)= exp(−3 beta n/2)
              E exp(sum_r log(sum_{v incident r} exp(sqrt(beta) G_v))).

Thus there is an exact positive Gaussian logsumexp integral with no signed cancellation. It is not generically logconcave at the desired growing beta, as shown below.

**Bounded complex phase.** Let omega=e^(2 pi i/3). Take A∈{1,omega,omega^2} with probabilities (1+2lambda)/3,(1−lambda)/3,(1−lambda)/3. Since omega+omega^2=−1, the first and second moments are lambda and the third is1. This representation also works at lambda=0 as the exact cube-root Fourier projector onto all-consistent degree patterns. It is bounded in magnitude but signed/complex cancellation is unavoidable. At lambda=0, writing F(A)=product_r sum A_v, orthogonality of independent uniform cube roots gives

   E |F(A)|^2 = #ordered row-choice pairs with identical degrees modulo3 >=3^n,
   E F(A) = #exact row choices.

For a source with a unique or small number of exact row choices, this right-side scale is exponentially larger than the squared mean. This is a variance observation against direct unstructured averaging, not a complexity lower bound for all estimators or probability of near solutions.

## 2. Coverage energy, coarse partition and exact Gaussian saddle bottleneck

For the positive two-point model condition on the high-weight subset S of variables. Let Gamma(S) be actual rows touched by S. Row sum is between a and3a if no high, between b and3b if at least one high. (Three actual incident variables.) Thus its product is within factor3^n of a^(n−|Gamma|) b^|Gamma|. Multiplying the subset probability p^|S| (1−p)^(n−|S|), the uniform bounds above show both upper and lower within exp(O(n)) of

   lambda^(n−2|Gamma(S)|+3|S|).

The constant in O(n) is absolute for lambda<=1/2 and does not grow with beta. Summing nonnegative terms preserves these bounds. If q_j(S) is the actual count of source rows meeting exactly j selected variables, then

   n−2|Gamma(S)|+3|S| = q0+q2+2q3 = sum_r |count_r(S)−1|.

Indeed 3|S|=q1+2q2+3q3. Consequently

   log Z(lambda) = log sum_{S⊂variables} lambda^{q0(S)+q2(S)+2q3(S)} + O(n).

This is coarse equivalence to the absolute row-discrepancy source gas (B4's selector-style formulation adjacent). An elementary alternative optimum identity: t(y)=min_{logical bit vector z} sum_occurrences |y_occurrence−z_v|, since min(k,3−k) is 0,1,1,0. At fixed z, independently choose each row label minimizing mismatch; its contribution |count_r(z)−1|. Thus min_y t(y)=min_z absolute discrepancy. The positive moment representation is stronger than just the optimum equivalence, giving the partition equivalence and exact continuous/finite latent integrals.

This also gives the nonmonotone submodular coverage ground objective max_S [2|Gamma(S)|−3|S|]. It does not make its global maximization trivial (minimizing the corresponding negation is supermodular). B4's disjoint star-cluster pruning gives a related coarse weighted packing gas; no universal small activities at lambda=log^(-A)n, and no generic approximation inferred.

For the Gaussian representation define exponent, including the Gaussian density part but omitting its normalizing constant,

   Psi(G)=−||G||^2/2 + sum_r log(sum_{v incident r} exp(sqrt(beta) G_v))
                         −3 beta n/2.

At G=0 each row softmax is uniform. Its Hessian is

   Hess Psi(0)=−I+beta (I−A^T A/9),

where A is the actual incidence matrix, because each variable has three incidences and each row probability vector (1/3,1/3,1/3) yields covariance diag(1/3)−11^T/9 on those slots. If the source has any exact cover, its centered vector x−1/3 lies nontrivially in ker A. On that subspace the Hessian eigenvalue is beta−1. In particular beta>1 (as in beta=A log log n eventually) makes the density **not logconcave**, already at the symmetric point. A generic log-concave integration theorem therefore cannot be invoked for this exact transform. This does not rule out another transform or nonconvex global optimization.

Moreover the global Gaussian saddle is already equivalent in coarse scale to the discrete ground energy. For any G, replace each row logsumexp by its maximum exponent, changing the sum by between 0 and n log 3. The max-exponent sum is max_y sqrt(beta) k(y)·G. Interchange maxima over finite y and Euclidean G; maximizing sqrt(beta)k·G−||G||²/2 gives beta||k||²/2 at G=sqrt(beta)k. Since k has sum n, g(k)=(3k−k^2)/2, so ||k(y)||²=3n−2t(y). With t*=min_y t(y),

   −beta t* <= sup_G Psi(G) <= −beta t*+n log3.

Directly by the partition sum,

   −beta t* <= log Z <= −beta t*+n log3.

Thus these two quantities differ by at most n log3. An O(n)-accurate global saddle would suffice for the coarse logZ goal, but its ground energy is exactly the same hard target-selection issue. One cannot replace it by an arbitrary stationary point or assume the symmetric integral has a favorable basin. The exact Gaussian mixture is a useful formulation, not a solution.

For completeness the ordinary positive-polynomial capacity also misses the general low-temperature gap. Write f_lambda(x,y,z)=1+lambda(e1+e2)+e3 on each logical variable's three actual row occurrence slots. Then Z is coefficient of the product of all row variables in product_v f_lambda (every row chosen once). In a regular cubic source the log-capacity optimization of this product divided by product_r z_r is convex in log z. A uniform z_r=s>0 with

   3 lambda s^2 +2s^3 =1

is a stationary point: f(s,s,s)=1+3lambda s+3lambda s^2+s^3, s f'(s)/f(s)=1, so each occurrence has expected exponent1/3 and each source row occurs in three variable factors. Thus it is global minimizer and capacity=[f(s,s,s)/s]^n, depending only on n,lambda, not source. For lambda∈(0,1], s lies between1/2 and 2^(-1/3), giving log-capacity O(n). The diagonal polynomial factors as (1+z)(z²+(3lambda−1)z+1); for 0<lambda<1 its quadratic has nonreal roots, so the factor is not real stable. Fixedgap source NO with t*>=delta n has logZ<=n log3−beta delta n, so the log-capacity gap can be order n loglog n at beta=A loglog n. Consequently no universal exp(O(n))-tight bound based just on this ordinary product capacity / real-stable product method follows. This is a scoped relaxation barrier, not a statement against all coefficient approximation.

## 3. Imported actual regular log-girth source energy band

Use the previously frozen NAV/C3 proof:

  B2-native-actual-regular-cubic-source-mixed-objective-disjoint-correction-mincut-connected-loggirth-forest-local-exchange-trap-IID-lift-smallset-sparse-linear-energy-barrier-lowtemp-stationary-mixing-obstruction-proof-NAV-C3-20261229.md

with C3 literal Sections 1–6 PASS. It constructs connected true logarithmic-girth regular cubic YES source sequences, a true exact T partition, old P packing covering all but U rows with |U|=theta n for fixed theta>0, and an actual trap row assignment y0 choosing all covered rows' full P and distinct donor non-P variables on U. Every non-P material touches at most one U. Thus t(y0)=|U|. For any row-choice y let r(y) be the number of covered rows changed from their old P choice. Near t(y)<=|U|/2 requires r(y)>=|U| (each newly full variable covering U must switch its other two covered rows). The exchange-graph proof uses marked-neighbor forest identities and small-set sparsity in a type-preserving IID lift repaired with o(n) switches. It gives an energy barrier linear in n whenever r is in a fixed small linear band. Its proof extends immediately to a wider constant-ratio band: choose

   eta<=min(zeta/32,theta/16)

where zeta is its sparse-subset size fraction. For eta n<=r<=8eta n the exchange graph has V between2r/3 and2r<=16eta n<=zeta n, so exactly the same marked separation and universal small-set edge estimate apply. Small components are forests, large components give positive linear cost minus one global o(n) repair error. Therefore for some fixed kappa>0,

   t(y)>=|U|+kappa n whenever eta n<=r(y)<=8eta n.

This is not a new unverified geometry hypothesis: only the upper interval radius in the already proved estimate changed, eta accordingly smaller. All actual source roles, independent lift, repair and mark arguments are imported with their audited scopes; no finite new lift is run.

For lambda=(log n)^(-A0) with any fixed A0>0, beta=A0 log log n. Stationary law pi(y)=lambda^{t(y)}/Z. An exact T word gives Z>=1, so pi(t>|U|/2)<=3^n lambda^{|U|/2}=exp(−Omega(n loglog n)). Nearly all stationary mass lies near t<=|U|/2, which requires r>=theta n>8eta n. For any fixed-temperature kernel (or deterministic sequence of kernels individually preserving the same pi), stationarity gives for arbitrary s and z,

   Pr(y_s=z | y0)<=pi(z)/pi(y0)=lambda^{t(z)-|U|}.

Thus through any fixed-exponent quasipolynomial number Q(n) of steps, chance to ever visit the barrier band is at most Q(n) 3^n lambda^{kappa n}=exp(−Omega(n loglog n)). This did not require step locality or detailed balance. The preceding theorem used local step size to force visits. Below we handle **global whole-row updates** from natural latent-variable heat-bath samplers by showing that a one-step skip over the wide band is also extremely unlikely from its inside region. This is a new nonlocal-batch method boundary, not a conclusion on arbitrary exact stationary kernels.

## 4. Exact latent pin/free heat bath: nonlocal batch update yet rare band skips

Write each logical variable factor as lambda+(1−lambda)1[all three occurrence choices equal], or equivalently latent tag free with weight lambda, pinned0 with weight1−lambda if all absent, pinned1 with weight1−lambda if all selected. The joint measure summing tags gives exactly pi(y). Conditional on y:
- if variable all equal, pin it to that common bit with probability1−lambda or leave free with probability lambda, independently across variables;
- if mixed, must be free.

Conditional on tags, each source row independently chooses uniformly among its actual labels consistent with the pins: pinned1 at that row forces that variable, pinned0 forbids; if two pinned1 would conflict, that tag assignment had zero joint weight and cannot be generated from current valid y. At least the old choice remains feasible, so conditional distribution well-defined. These alternating exact conditionals preserve the true marginal pi on y (indeed the two-block y-chain satisfies detailed balance). One transition updates all tags and then all source row choices simultaneously; it is not a local single-site chain.

Suppose r(y)<eta n. At most r(y) old P variables have been broken (not all their three covered rows currently choose P); their covered rows total at most3eta n. Every other old P is fully selected in y. If such a P is pinned1 in the new tags, none of its covered rows can change away in the next global row update. Only those unpinned, independently with probability lambda, may lose rows. Thus for J the number of unpinned previously full old P variables,

   r(y') <=3 r(y)+3J.

A skip from r<eta n to r'>8eta n requires J>(5/3)eta n. J is binomial with at most n trials and probability lambda (domination suffices), so uniform over all such y,

   Pr(skip | y) <= 2^n lambda^{(5/3)eta n} = exp(−Omega(n loglog n)).

The simple sum bound is union over subsets of that size (round ceilings harmless). Across QP steps the union remains negligible. A path from r0 to >8eta n either visits the energy band or has such a skip; no third possibility (boundaries included in band). The stationary QP visit bound of Section 3 plus this uniform skip tail implies from the exhibited y0 the chain fails to reach the pi-high-mass near region through arbitrary fixed-QP time. Total variation distance at those times tends to one. This is exact fixed-temperature worst-start Gibbs; larger tags encoding other structures or coupled updates are not covered.

## 5. Exact two-point and lognormal latent heat baths: same worst-start barrier

### Two-point multiplicative weights

For the positive two-point identity, define joint law of row choices y and independent prior latent weights A by density proportional to product_v (prior(A_v) A_v^{k_v(y)}). Summing latent weights gives pi(y) exactly by moments. Conditional on y, the A_v are independent and posterior high probability for a variable of degree k selected is p b^k/m_k where m_0=1,m_1=m_2=lambda,m_3=1. Conditional on A, all rows choose labels independently proportional to their positive A weights. Both conditional draws exact, hence preserve pi. From Section 1 bounds at lambda<=1/2:
- k<=1: probability high <=2lambda (k=0 bound (4/3)lambda^3, k=1 bound(4/3)lambda^3*(3/(2lambda))/lambda=2lambda).
- k=3: probability low (1-p)a^3<=lambda^3.
No promise for k=2, treat it as potentially high.

Given any y with r(y)<eta n, at most r old P variables broken. Also at most r non-P variables have k>=2: each non-P touches at most one U row, so every such variable needs at least one changed-covered row currently choosing it, distinct across variables. Declare all covered rows incident to broken old P or to these high-degree non-P variables deterministic-risky; at most6r rows. For remaining variables, declare a rare latent event when a fully selected old P weight is low or a non-P with k<=1 is high. There are at most n independent such tests conditional on y, each probability <=2lambda; let J=#rare events. Their affected row count <=3J. Any remaining safe covered row has old P high b and both alternative variables low a, so conditional probability choosing away from its old P is <=2a/b=2a^2<=2lambda^2. Given all A, these row draws independent; let Lbad count safe mismatches. Therefore

   r(y') <= 6 r(y)+3J+Lbad.

A skip above8eta n from r<eta n requires either J>eta n/3 or Lbad>eta n (if J<=eta n/3 then 3J<=eta n). Independent conditional latent and row tails give

   Pr(skip | y) <= 2^n (2lambda)^{eta n/3} + 2^n (2lambda^2)^{eta n}
                 = exp(−Omega(n loglog n)).

For the second term use the bound uniformly conditional on latents; deterministic-risk set size arbitrary <=n. This proves the same QP worst-start stationary TV obstruction as pin/free, despite simultaneously refreshing all latent weights and all rows. It is not a numerical underflow issue, and does not rule out non-heat-bath proposals.

### Lognormal Gaussian weights

For A=exp(X), prior X~Normal(−1.5 beta,beta), posterior conditioning on k occurrences multiplies density by exp(k X), so X|k~Normal((k−1.5)beta,beta) exactly and independently. Conditional on all X, row choices independent proportional exp(X). This is the exact Gaussian integral Gibbs law, hence same pi.

Declare rare full P event X<beta (mean1.5 beta) and rare non-P k<=1 event X>0 (mean<=−.5 beta). Gaussian tail <=exp(−beta/8)=lambda^(1/8) in both cases. As above old broken P plus nonP k>=2 cover at most6r deterministic-risk rows, each rare variable affects <=3 rows, all other safe rows have old P weight >=exp(beta) and both alternative weights <=1. Thus conditional safe mischoice probability <=2 exp(−beta)=2lambda. Same r' bound and union tails with lambda^(1/8),2lambda instead of the former values. Since beta=A0 loglog n, even the weaker constant exponent gives exp(−Omega(n loglog n)) jump probability. Combined with Section 3, the full Gaussian-latent global heat bath also fails worst-start mixing within any fixed-exponent QP time on these actual YES sources.

All probabilities here are for exact mathematical samplers with the specified conditional distributions; no empirical mixing-rate claim and no reliance on finite precision or local infeasibility. A mixing algorithm with annealing temperatures varying over time does not preserve this final-temperature pi at every step, and can potentially avoid the trap before cooling. Initialization near a target, tempering with nonlocal exchange, global free-energy approximation without sampling, or radically different representations not excluded. The conclusions therefore **only** refute these natural fixed-temperature worst-start Gibbs routes and ordinary capacity/logconcavity shortcuts as universal coarse logZ arguments.

## 6. Finite identity/control checks and scope

The moment and posterior formulas are exact algebra/calculus. No new random native lift or sample chain was required. A companion deterministic mathematical replay evaluates the two-point recurrence in its exact rational quadratic field, bounded phase probabilities in the exact rational cube-root field, the Gaussian moment exponents [0,-1,-1,0], and small fixed source partitions via independent row-choice and latent expansions. These checks are not evidence of asymptotic Gibbs mixing. For n=6 cyclic source offsets 0,1,2 (three exact row choices), all 729 choices give Z=10881/1024 at lambda=1/4 and 289837/65536 at 1/8. For offsets 0,1,3 (exact NO, t*=2, no fixedgap claim), Z=31617/4096 and 375985/262144. Both exact latent expansions agree in all four cases; absolute-energy minimum and degree-norm saddle identity checked. This is a fixed algebraic identity control, not a raw stock experiment. The earlier literal regular-source control and C3 peer proof establish the actual exchange energy geometry used here.

In the intended fixedgap setting, a uniform quasipolynomial procedure approximating log Z(lambda) within O(n) at lambda=(log n)^(-A0) would indeed distinguish exact YES from mixed t*≥delta n NO, because beta delta n dominates n log3. The exact Gaussian saddle relation shows this target is equivalent, at that error scale, to globally finding an O(n/beta) additive approximation to the mixed optimum. Neither the representations nor the negative sampler/capacity observations provide such a global optimizer. Nonlocal entropy methods, target-safe reductions and warm-start global techniques remain open. We do not claim NP subset BPTIME(n^{O(log n)}) or NP subset BPP or a lower bound against them.
