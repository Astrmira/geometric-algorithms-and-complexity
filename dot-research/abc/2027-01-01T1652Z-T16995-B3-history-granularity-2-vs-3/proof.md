# B3 — sharp hidden-label degree-history granularity break at density four

**Theorem (original fixed-count distinct-triple experiment).** Use the original binary prior p=13/25, q=12/25, and the original planted weights f_j=1−(−q/p)^j, with exactly m iid slots conditional on the hidden labels, each slot an unordered triple of distinct vertex names, and with multiplicities retained. Suppose m/n→4. Partition the fixed slot indices into bins before seeing data or labels. Observe the full vector of named vertex degrees in each bin, with every occurrence counted.

1. If every bin has size 1 or 2 (allow an arbitrary deterministic mixture), there exists a test based only on these histories whose two error probabilities tend to zero.
2. If every bin has size at least 3 (allow arbitrary sizes, even growing with n), the hidden-label history laws have total variation o(1). Moreover every estimator measurable from the history has mean squared correlation o(1) with the centered, unit-normalized true label vector.

The conclusions also hold if the sizes violating the corresponding restriction occupy o(n) total slots. In part 2 the property remains true for enriched histories after refining the large bins into bins of size 3,4,5 and additionally revealing the triples of each refined bin containing a repeated name. The specific mixture threshold when positive fractions of slots have both small and large sizes is not asserted.

Thus the population's original density-four grouping question has an exact homogeneous boundary at two versus three slots per history bin. The proofs are information-theoretic; the positive test may search exponentially many candidate label vectors. No efficient decoding or broader computational claim is made. Part 2 is a strict strengthening of the qualitative large-bin guarantee in the main chapter 20-degrees.tex, Theorem Degree histories. References to existing equations below are to the original project, not new discoveries; the new step is the exact uniform overlap certificate down to M=3.

## 1. Small bins: strong detection using high-occurrence sums

Let P=(0,432,36,157)/625 and Q_j=binom(3,j)p^j q^(3−j). For a proposed label vector with high fraction theta satisfying |theta−p|≤n^(−2/5), a bin's total high occurrences S is computable from its named degree list, including repeated names. For a true typical label vector and a bin of size M=1,2, the S-law tends uniformly to P_M=P^{*M}; for any typical proposed vector and an actual null bin, it tends uniformly to Q_M=Q^{*M}. Indeed a single slot's high count is the appropriate hypergeometric count with internal distinctness; in the planted experiment multiply each type's probability by f_j and normalize, then take independent convolutions over slots. Typicality and fixed M imply the stated uniform limits. The null limiting law has every coordinate positive.

Let B_M be the number of size-M bins. In each small-size class with B_M≥n^(1/2), require the empirical S-profile to have sup distance at most n^(−1/10) from P_M. Ignore classes below this size, and any bins of other sizes. Accept if some typical label vector passes. Under planting the true vector passes with probability 1−o(1), by concentration of independent bin counts conditional on its typical labels. The o(1) correction between true and limiting profiles is O(n^(−2/5)+1/n), smaller than the tolerance.

For a fixed proposed vector under the null, independent multinomial type bounds give probability at most exp(−sum_{M=1,2} B_M D(P_M||Q_M)+o(n)), uniformly in the vector (ignored classes contribute o(n)). This follows because there are polynomially many types, all retained types tend to P_M, the finite null laws converge to the strictly positive Q_M, and entropy is continuous on the closed probability simplex. The number of typical candidate vectors is exp(n H(p)+o(n)) with H the binary entropy. Exact directed-interval arithmetic in the accompanying replay proves:

D(P_1||Q_1)=0.4876837735316984...,
D(P_2||Q_2)=0.4218061860364843...,
H(p)=0.6923469670899614... .

In particular 4 D(P_M||Q_M)/M−H(p)≥0.1512654 for both M. Since B_1+2B_2=m−o(n), the union bound is exponentially small. This proves strong detection without observing actual labels.

## 2. Large bins: exact finite-size symmetric moments

Every integer M≥3 is a sum of 3,4,5, so make a predetermined refinement into these small bin sizes. The coarse observation is a deterministic function of the refined observation by summing the degree vectors. Retain any exceptional size-1 or size-2 bins; their total slot count is assumed o(n). We prove both negative conclusions for the refined, enriched experiment.

First relax internal slot distinctness: each of its three ordered positions independently samples a uniform vertex name under the null. Under planting, each slot is tilted by f_j and normalized for the actual finite array. Restrict the label prior to the event |theta−p|≤Delta=n^(−2/5); the excluded prior probability is o(1). Define a=pq, B=(q/p)^3, and for a typical label array sigma of empirical mean theta define

u_sigma(i)=(sigma_i−theta)/sqrt(theta(1−theta)), nu=(theta−p)/p, gamma=sqrt(theta(1−theta))/p.
b_1=gamma nu^2/(1+nu^3), b_2=gamma^2 nu/(1+nu^3), b_3=gamma^3/(1+nu^3).

These are precisely the coefficients of the original normalized slot tilt
1+b_1 sum_i u_i+b_2 sum_{i<j}u_i u_j+b_3 u_1u_2u_3.
Here b_1=O(Delta^2), b_2=O(Delta), b_3→sqrt(B), uniformly. This is the original exact symmetric expansion in 20-degrees.tex.

For a bin of fixed size M≤5, let c_sigma,k be the coefficient of z^k in (1+3b_1 z+3b_2 z^2+b_3 z^3)^M. Conditional on bin degrees, all permutations of the iid ordered names are equally likely under the null, so the likelihood is sum_k c_sigma,k e_k/binom(3M,k), where e_k is the elementary symmetric polynomial of the 3M standardized values. For two typical arrays sigma,tau with empirical Pearson correlation r, independence of ordered names and centering make unequal index subsets orthogonal. Their exact cross moment is

C_sigma,tau,M(r)=sum_{k=0}^{3M} c_sigma,k c_tau,k r^k / binom(3M,k).

At the limiting empirical margins, only degrees divisible by three contribute:
A_M(r)=1+sum_{l=1}^M binom(M,l)^2 B^l r^(3l)/binom(3M,3l).
Moreover uniformly |r|≤1, for all five fixed sizes,
C≤1+O(Delta^4 |r|+Delta^2 r^2)+(K_M+o(1)) |r|^3,
where K_M=sum_{l=1}^M binom(M,l)^2 B^l/binom(3M,3l).
This follows because the degree-one coefficient is O(Delta^2), the degree-two coefficient O(Delta), and the higher-degree coefficient products converge uniformly to the displayed finite list. Also C≤A_M(|r|)+o(1) uniformly. From bounded finite-degree coefficients these estimates need no approximation in n beyond uniform continuity. The native replay separately obtains the limiting A_M(r) by summation over the multinomial count table of the four paired-label types: multiply the two bag likelihood ratios P_M(sigma_count)/Q_M(sigma_count) and P_M(tau_count)/Q_M(tau_count), sum over all count compositions, and compare with the closed expression as exact rational numbers. This independent control covers M=1,...,5 and eight rational overlaps, including positive and negative values and r=1 (12,760 count compositions).

## 3. Uniform overlap certificate at M=3,4,5

Let
u(r)=(q^2+ar, a(1−r), a(1−r), p^2+ar),
I(r)=D(u(r)||u(0)).
The limiting feasible interval is [−q/p,1]. For actual typical margins the hypergeometric type probability for independent prior draws, conditional on their respective sizes, is at most poly(n) exp(−n I_n(r)), where I_n is computed using their actual margins. Uniformly over feasible r, I_n equals the limiting I at the nearest feasible r plus o(1). Also I_n(r)≥(8a^2−o(1))r^2 by Pinsker, since the four differences from the product law are the two copies each of plus and minus sqrt(theta_sigma(1−theta_sigma)theta_tau(1−theta_tau))r.

For positive r, both I(r) and A_M(r) increase on [0,1]. For negative r=−s, s≥0 in the feasible range, I(−s)≥I(s). To see this, write
I'(r)=a log((q^2+ar)(p^2+ar)/(a^2(1−r)^2)).
Then for 0<s<q/p the product of the two logarithm arguments at ±s is at most 1. Its denominator minus numerator is exactly a^2 s^2(p^2−q^2)^2≥0. Thus the derivative of I(−s)−I(s) is nonnegative; continuity handles the endpoint. Since A_M(−s)≤A_M(s), the positive certificates below suffice to dominate all negative overlaps bounded away from zero as well.

For each M=3,4,5, the exact directed-interval replay proves
I(r)−(4/M) log A_M(r)>0 for every r∈[1/8,1].
Specifically the output partitions [1/8,1] into 9,5,4 dyadic tiles respectively and proves I(lo)−(4/M) log A_M(hi)>0 per tile. The minimum lower margins over those tiles are respectively 0.0060526..., 0.0069316..., and 0.0072886.... There is a common fixed positive gap. It also certifies the three small-overlap inequalities
8a^2−(4/M) K_M /8>0,
with lower margins respectively 0.3922150..., 0.4359778..., and 0.4596686....

The file contains a single self-contained BigInt replay, not a plot or numerical search premise. All arithmetic intervals have scale 10^24, with multiplication and division rounded outward, and logarithms are bounded by the 36-term series 2 atanh((x−1)/(x+1)) with its positive geometric remainder after scaling into [1,2]. Each output tile is itself checked for continuity of coverage and strictly positive lower margin. The entropy and KL computations in part 1 likewise use outward intervals; zero summands are omitted exactly.

## 4. Enriching bins and returning to actual distinct triples

We must not assume that iid sampling within a slot and distinct sampling give the same full histories for linearly many bounded bins. Use the enrichment argument in the original 20-degrees.tex, given explicitly here.

In each refined bin of M≤5, in addition to its degree list reveal all ordered triples if there is any repeated name among the 3M positions. This makes E, the event that each slot internally has distinct names, observable. Let Ctilde be the enriched cross moment for this bin. Under the relaxed null the event of any repeat has probability O(1/n), and two or more equal pairs cost O(1/n^2). Conditional on exactly one equal pair in specified positions, the distinct names are uniform without replacement. Their pair types (sigma_i,tau_i) differ in total variation by O(|r|+1/n) from independent samples of the product of the empirical margins, since the empirical pair covariance is O(|r|), and at most 14 distinct names occur. All tilted products are bounded by a fixed constant because M≤5 and the empirical margins stay away from zero.

Replace the tilt in each replica by its empirical-centered cubic-only form, costing O(Delta) in the bounded likelihood product. With independent replica arrays on the distinct names, each expectation of a permutation-specific product of slot tilts equals 1. To prove this, expand it: every nonempty collection of selected disjoint-position triple terms has at least one centered coordinate appearing just once, since only one pair of positions shares a name. Its expectation therefore vanishes. This holds for every assignment of the names to slot positions, and hence also after averaging the permutations in each bag likelihood. Thus replacing bag-only likelihood products by fully revealed products on the collision event changes the conditional expectation by O(|r|+Delta+1/n), and multiplying by the collision probability shows

|Ctilde−C|=O((|r|+Delta+1/n)/n)

uniformly. The two-or-more equal pair contribution is included in this estimate. Independence between bins is preserved. In particular the total correction to the log-product upper bound is o(1) at small overlaps and O(1) uniformly: use Ctilde≤1+(C−1)+absolute error with log x≤x−1 where needed, or compare Ctilde to the strictly positive upper bound A_M(|r|)+o(1).

Finally P_null(E)→exp(−12), and P_plant(E|sigma) has the same limit uniformly at typical sigma. Under the null a slot's three possible equal-pair events each have probability 1/n with their overlaps O(1/n^2). Under the normalized empirical planted tilt, a single such pair event has probability (1+O(Delta))/n: the independent name of the remaining position has standardized centered mean zero, and the terms of degrees one and two in the normalized tilt are O(Delta); the cubic centered term integrates to zero over the independent remaining position, including if it may coincide by chance. All three-way collisions cost O(1/n^2) by bounded weights. Independence of slots proves the asserted limit. Conditioning both joint laws on E therefore keeps the typical prior asymptotically unchanged in total variation, since its conditional multiplier is uniformly 1+o(1). The conditioned per-truth observations are precisely the original distinct-within-slot laws, with multiplicity across slots and the original unordered names if order is forgotten.

## 5. Mixture second moment and overlap

Let L be the relaxed enriched mixture likelihood for the truncated typical prior. Then E_0 L=1 and E_0 L^2 is the average over two independent prior draws of the product over bins of Ctilde_sigma,tau,M(r).

For |r|≤n^(−2/5), the sum of the nonconstant term upper bounds is
O(n Delta^4 |r|+n Delta^2 r^2+n |r|^3+|r|+Delta+1/n)=o(1).
Hence the cross product is at most 1+o(1) there.

For n^(−2/5)<|r|≤1/8, the refinement's total number of slots is m=(4+o(1))n. Write K_* = max_{M=3,4,5} K_M/M. The small-overlap bound on the product and the o(n) exceptional slots give log product ≤(4 K_*+o(1))n |r|^3+O(n Delta^4 |r|+n Delta^2 r^2+1). Since the positive small-overlap gap in Section 3 is uniform, this is ≤n I_n(r)−c_1 n r^2 for a fixed c_1>0 and all sufficiently large n. The O(1) term is absorbed by n r^2≥n^(1/5); the degree-one and degree-two errors are o(n r^2), uniformly on this range.

For |r|≥1/8 use each positive certificate and Ctilde≤A_M(|r|)+o(1). Uniform continuity handles the empirical feasible endpoints differing by o(1) from the limiting range. For any M=3,4,5, log Ctilde /M≤(I_n(r)−c_2)/4+o(1) with c_2>0 uniform. The o(n) exceptional slots have bounded cross moments and contribute o(n) to the exponential bound. Summing over all bins gives log product ≤n I_n(r)−c_3 n eventually. The hypergeometric type probability and at most n+1 overlaps conditional on any margins show that both the intermediate and large overlap contributions to the mixture second moment vanish, uniformly over the pair of typical sizes. Thus E_0 L^2≤1+o(1), with equality asymptotically from Jensen, and the portion weighted by r^2 tends to zero as well (or split at an arbitrary fixed epsilon>0 and send epsilon↓0).

Cauchy-Schwarz now yields TV=o(1) for the enriched relaxed hidden-label observations. For the overlap conclusion, let pi be their conditional posterior on the truncated prior, and v_sigma the Euclidean unit vector of empirically centered labels. The posterior second moment matrix T=E_pi v_sigma v_sigma^T has squared Hilbert-Schmidt norm E_{pi⊗pi} r^2. The preceding weighted second moment estimate is E_0 L^2 ||T||_HS^2=o(1). On L≥1/2, E_0 L ||T||_HS^2≤2 E_0 L^2 ||T||_HS^2; on L<1/2 its planted mass tends to zero because L→1 in null L2. Thus under planting E ||T||_HS^2=o(1). Its operator norm bounds the conditional squared correlation of every unit estimator; consequently every estimator has mean squared correlation o(1). 

Both negative conclusions survive conditioning on the observable E of positive limiting probability: TV by the elementary conditional-law inequality (and equal limiting probabilities of E), and squared overlap by boundedness and division by P_plant(E). Remove the prior truncation at o(1) cost, and forget enrichment and fine-bin separation; any coarse-history estimator is also a refined one. This completes the actual-model theorem.

## 6. Scope and source

Original model and fit conventions: main branch paper/geometric-transversals/chapters/20-fixed-count.tex, section A fixed number of observations. The exact symmetric expansion, enrichment/conditioning mechanism, and qualitative coarse-bin result being sharpened: paper/geometric-transversals/chapters/20-degrees.tex, theorem Degree histories.

Native certificate: granularity-replay.js, executable directly via Node.js; output granularity-native.json. No external package dependencies. The result does not determine the general mixed-size detection transition or any polynomial-time procedure.
