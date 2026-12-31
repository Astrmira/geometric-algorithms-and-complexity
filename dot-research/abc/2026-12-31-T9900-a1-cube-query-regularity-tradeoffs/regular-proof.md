# A1: cube rank contraction becomes polylog-space for bounded dynamic-range queries

This is a sharp qualitative separation from A1-hypercube-rank-entropy. That theorem proves a polynomial-in-n outdegree is necessary for all arbitrary real external queries, where n=2^d. Here the query is still genuinely external and arbitrary subject to a bounded ratio of its nonzero coordinates (after a common scale); it is not assumed to be a stock point, random, or tied to a particular source.

## Theorem

Fix C≥1 and θ∈(0,1/2] constants. On P={−1,+1}^d, there exists a common flip-mask library of size d^{O_{C,θ}(1)} which, at every source and for every real query q whose nonzero coordinate absolute values have ratio at most C, supplies whenever r_p(q)>0 an outgoing neighbor with strict rank ≤floor(θ r_p(q)). Zero coordinates are allowed in any positions. The greedy best-neighbor walk therefore returns an exact nearest site in at most floor(log_{1/θ}(2^d−1))+1=O_θ(d) hops for every such query and every start.

Equivalently the total directed edges are n·polylog(n) for this regular-query class. All constants may depend on C and θ; no bound is asserted for ratios growing with d. This is an existential randomized-library proof via exact finite trace counting, not a practical high-dimensional index construction-time guarantee or a measured query-time bound. Query components can be arbitrary real numbers; no probabilistic assumption about users' queries enters.

The key conclusion is a genuine semantic separation: arbitrary external cube queries require outdegree n^{log₂(5/4)+o(1)} for fixed θ, while bounded dynamic range (including all internal site queries, and many external ones) suffices with polylog(n). The hard unrestricted lower used outside weights growing with the active-coordinate count; it is excluded here.

## Reduction to probability of hitting the true accepted plateau

For a source p let signed gains a_i=−p_i q_i. Discard zero coordinates temporarily, leaving D≤d active coordinates; by common rescaling assume 1≤|a_i|≤C. Every active mask corresponds to 2^{d−D} full masks with identical gain, so all strict ranks multiply by that integer. The exact target-floor condition on full ranks is equivalent to the same condition on active ranks: for integers R,r, 2^{d−D}R≤floor(θ 2^{d−D}r) iff R≤floor(θr). With D=0 the source is already nearest. Work henceforth on D active bits.

Let S=sum_i a_i X_i with independent fair Bernoulli X_i. Positive masks have probability P(S>0)=r/2^D. The accepted rank family is a complete upper score block A, with |A|>θr, and only positive gains in A. Hence under fair masks its probability is >θP(S>0). More generally, any real t>0 satisfying P(S>t)≤θP(S>0) guarantees that every mask of gain≥t is accepted, since the strict rank count is at most the integer floor of θr. The equality convention at t is deliberate.

We prove: for every active signed weight vector with a positive gain, there exists an independent Bernoulli mask distribution (one common inclusion parameter s for all coordinates, possibly chosen for this proof depending on the weight vector), which hits the true accepted mask set with probability at least D^{-K} for some fixed K=K(C,θ). We sometimes first construct a uniform fixed-size mask and convert it to a Bernoulli distribution with at most a polynomial penalty. For the final library the distribution is not weight-dependent; a universal layer mixture dominates every such witness distribution.

## Case 1: nonnegative mean

If sum_i a_i≥0, S and sum_i a_i−S have the same fair-mask law. When the total is positive, at least half the mass is strictly positive. At total zero the symmetry is around 0 and P(S=0)≤1/2, because conditioning on all bits except one nonzero weight leaves at most one of its two outcomes equal to zero. Thus P(S>0)≥1/4. The fair mask already hits A with probability≥θ/4. No query with all weights nonpositive needs treatment if the source is nearest.

## Case 2 preliminary: a conditional positive-tail cutoff for negative mean

Suppose k≥1 of the D weights are positive, and let δ=−sum_i a_i/D>0 (so at least one negative weight). Put

p_i(t)=exp(t a_i)/(1+exp(t a_i)),   f(t)=sum_i a_i p_i(t).

At t=0, f(0)=−δD/2<0; as t→∞ it tends to the sum of positive weights >0, and its derivative is strictly positive. There is a unique t_*=l>0 with f(l)=0. The exponential tilt of the fair mask by exp(l S) is exactly the product Bernoulli law Q_l with inclusion probabilities p_i(l), so under it the gain S has mean zero.

Let P_+=sum_{positive} a_i p_i(l), N_−=sum_{negative}|a_i|p_i(l). They are equal and k/2≤P_+=N_−≤Ck. Negative weights have p_i(l)≤1/2. The variance σ² of S under Q_l satisfies

k/4 ≤ σ² ≤ (5/4)C² k.

Indeed the negative-part variance is at least (1/2)N_−, using |a_i|≥1 and 1−p_i≥1/2, and at most C N_−; the positive-part variance is at most C² k/4. Centered summands have absolute value≤C, so sum of their third absolute moments is at most Cσ².

We use the classical independent non-identically-distributed Berry–Esseen inequality in its standard form
sup_x |Q_l(S/σ≤x)−Φ(x)| ≤ C_BE sum_i E|Y_i−EY_i|³/σ³ = O_C(1/√k).
A convenient primary exposition including the general independent-summand theorem is R. Vershynin, *A Friendly Proof of the Berry–Esseen Theorem*, https://www.math.uci.edu/~rvershyn/papers/berry-esseen.pdf. No sharp constant is used. Choose a sufficiently large fixed L_0 depending on C. For k≥K_0(C), the normal probability from zero to L_0/σ is at least c L_0/√k (since σ=Θ_C(√k) and L_0/σ≤1 for large k); subtracting twice the Berry–Esseen error gives

Q_l(0<S≤L_0) ≥ c_0/√k,

for a positive c_0 depending on C. This argument handles atom/tie mass at zero because it uses the exact difference of closed CDF values at L_0 and zero, i.e. precisely the strict lower endpoint. Finite small k will be handled directly with pure positive masks.

Write K(l)=ln E exp(l S) under the fair mask. Change of measure gives

P(S>T) = exp(K(l)) E_{Q_l}[exp(−l S)1_{S>T}] ≤ exp(K(l)−lT),
P(S>0) ≥ exp(K(l)−l L_0) c_0/√k.

Consequently any mask of gain at least
T=L_0 + l^{-1} ln(√k/(θ c_0))
is accepted. The expression is positive after harmlessly decreasing c_0≤1. In particular T=O_{C,θ}(1+log(2+D)/l).

We also need elementary bounds on l:

- l≥2δ/C², because f'(t)≤C² D/4 and f(l)−f(0)=δD/2.
- l≤ln(2C D/k), because N_−≥k/2 but every negative inclusion is ≤exp(−l) and each absolute weight ≤C.
- l≥C^{-1} ln[(D−k)/(2C k)], when the logarithm is positive, because each negative inclusion is at least (1/2)exp(−Cl) while N_−≤Ck.

No asymptotic approximation of the tilt parameter is needed.

## Case 2a: few positive coordinates

If k<K_0, choose the exact pure positive mask M of all positive coordinates. It is a rank-zero nearest destination, and a uniform k-mask selects it with probability C(D,k)^{-1}≥D^{-K_0}. Thus assume k≥K_0. Choose a small constant ε>0 depending on C such that k≤ε D implies ln[(D−k)/(2Ck)]≥(1/2)ln(D/k), e.g. ε≤min(1/2,(4C)^{-2}). Then l≥(1/(2C))ln(D/k) and the accepted cutoff above has ceiling j=ceil(T)=O_{C,θ}(1+log(2+D)/log(D/k)).

If j≤k/2, a uniformly random j-subset entirely inside the k positive coordinates has gain≥j≥T, hence is accepted. Its probability is at least (k/(2D))^j, whose logarithmic reciprocal is O_{C,θ}(log(2+D)), since j times log(2D/k) has this bound. If j>k/2, choose the whole positive mask of size k; its probability under a uniform k-mask is C(D,k)^{-1}≥(k/(eD))^k, and k<2j makes its logarithmic reciprocal O(log(2+D)) as well. The mask M is always accepted even if T exceeds its gain. Thus in all regimes of few positive coordinates a uniform fixed-cardinality distribution hits with polynomial probability.

## Case 2b: many positive coordinates and fixed negative drift

Now k≥εD. For any fixed δ_0>0, if δ≥δ_0 then l≥2δ_0/C² and T=O_{C,θ,δ_0}(log(2+D)). A uniform ceil(T)-subset, entirely positive, then hits with probability at least (ε/2)^{ceil(T)}≥D^{-K} for large D, since ceil(T)≤k/2. Bounded D are covered by increasing the constant. We may fix δ_0≤1/6 and only need smaller δ in what follows.

## Case 2c: intermediate negative drift, a sparse exponential-tilt witness via KL

Assume k≥εD, δ≤δ_0 and δ≥B sqrt(log D /D) for a sufficiently large constant B to be set. The cutoff T above is bounded by C_1 log D/δ for large D, using l≥2δ/C². Select constants A≫C_1 and B²≥2A. Set s=A log D/(D δ²)∈(0,1/2]. The reference distribution P_s selects each bit independently with probability s. To lower bound its hit probability, introduce an auxiliary sign-biased independent law Q with probabilities s(1+η sgn(a_i)), η=3δ≤1/2. Every probability lies in (0,1). Its mean gain obeys

E_Q S = s[-δD+η sum_i |a_i|] ≥ 2sδD = 2A log D/δ ≥2T.

Its variance is at most (3/2)C² sD. By Chebyshev, Q(S≥T)≥1/2 for all sufficiently large D: the relative failure bound is O_C(1/(sδ²D))=O_C(1/log D).

Each Bernoulli KL divergence D_KL(Ber(p_i)||Ber(s)) is at most (p_i−s)²/[s(1−s)], by log x≤x−1. Add across coordinates: D_KL(Q||P_s)≤2sDη²=18A log D. For any event E, applying the elementary binary relative-entropy bound gives
D_KL(Q||P_s)≥Q(E)ln(1/P_s(E))−ln 2.
Thus Q(E)≥1/2 implies P_s(E)≥exp(−2[D_KL(Q||P_s)+ln2]). At E={S≥T}, this is ≥D^{-K}, as required. The KL comparison is for proof of probability only, not a graph query-time change of distribution.

## Case 2d: tiny negative drift

If 0<δ<B sqrt(log D/D), use the fair reference distribution P_{1/2}. Let η=A_0(δ+D^{-1/2}) for a sufficiently large constant A_0≥4C, so η≤1/2 for all large D; choose sign-biased independent probabilities (1+η sgn a_i)/2. Its mean gain is at least D(η−δ)/2≥A_0√D/2, and its variance is at most C²D/4. Chebyshev gives Q(S>0)≥1/2 when A_0 is large (strict >0 and weak ≤0 complement). The KL divergence from the fair reference is at most D η²=O_{C,θ}(log D) by the bounded δ range. Apply the same event inequality to E={S>0}; fair masks have positive gain with probability≥D^{-K}. Their accepted fraction is greater than θ of the positive count, so they hit A with polynomial probability.

These four negative-mean cases (small k; many k with δ≥δ_0; intermediate; tiny) cover all remaining situations for sufficiently large D, with finite D absorbed into constants. Proof uses only bounded nonzero magnitudes, not any ordering or discreteness of actual q coordinates beyond that.

## A single query-independent distribution; zeros restored

For the uniform j-subset witnesses in Cases 2a and 2b, the independent Bernoulli parameter s=j/D has probability at least 1/(D+1) of selecting exactly j bits: j is a mode of Bin(D,j/D), so its mass is at least the reciprocal of the number D+1 of possible cardinalities. This also holds at endpoints j=0,D with degenerate law; only positive j are required here. Conditional on that size the mask is a uniform j-subset. Therefore each witness can be replaced by a Bernoulli law with only a polynomial probability loss.

Restore zero coordinates. Applying the same Bernoulli parameter to all d coordinates gives the required independent law on the D active coordinates, and choices of zero-weight coordinates do not affect strict rank acceptance (proved in the reduction). Consequently for every regular query some Bernoulli(s) full-mask distribution hits with ≥d^{-O_{C,θ}(1)}. Now use the universal distribution U that chooses size j uniformly in 0,...,d, then a uniform j-subset. For every mask F of size j and every s∈[0,1],
P_s(F)=Pr_{Bin(d,s)}(j)/C(d,j) ≤1/C(d,j)=(d+1)U(F).
Thus U dominates every Bernoulli probability up to the d+1 factor, simultaneously for every event. This makes the actual library sampling distribution independent of the unknown query.

Every accepted trace is an affine halfspace trace on the 2^d cube flip masks. Including ties by a tiny threshold shift, there are 2^{O(d²)} such traces (hyperplane arrangement in d+1 parameter coordinates). Draw d^{K+O(1)} independent U masks, union bound miss probability over all accepted traces from the regular class, and deduplicate/nonempty masks. With positive probability one library hits all true regular-query traces simultaneously. Since a_i=−p_i q_i again merely changes signs, the same library applies to every source. The resulting all-query semantics is exact within the regular class, and the previously proved strict rank recurrence gives its deterministic hop bound.

## Limits and interpretation

The proof gives a qualitative polynomial exponent depending on gain ratio and fixed target fraction; it is not optimized. Zero weights are allowed, but arbitrary nonzero dynamic range is not. In particular the arbitrary-weight cube rank lower bound does not transfer here, and this upper does not apply to arbitrary normalized vectors with tiny/huge nonzero coordinate ratios. Internal target queries have equal absolute weights and are covered, yet their special structure admits a sharply smaller O(d log d) library proved separately. This is a mathematical explanation of why internal-query tests or suitably regular external workload classes can produce radically easier navigation than adversarial external queries, not a blanket performance claim.
