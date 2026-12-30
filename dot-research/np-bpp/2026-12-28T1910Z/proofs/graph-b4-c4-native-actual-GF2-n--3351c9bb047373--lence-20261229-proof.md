# Entropy deficiency gives a low-dimensional affine mean comparator for actual Fourier-L1 risk

**Date:** 2026-12-29. Actual verified binary odd phase chart, nonnegative normalized risk. Conditional basin/mean equivalence, not universal favorable basin or NP containment. This connects B4's mean-comparator acquisition and C4 entropy ideas to the previously assumed low-risk basin.

## 1. Fourier and entropy facts, exact constants

On an actual binary odd affine chart of independent phase dimension d, each original row count-three indicator q_i is the indicator of a single affine profile of rank 0,1 or2 (or constant impossible). The normalized Fourier transform of a nonempty affine-flat indicator of codimension r has coefficient magnitude 2^{-r} on its annihilator and zero outside, hence total absolute sum one. The impossible event has sum zero. With nonnegative row weights summing to one, the actual risk q=sum_i w_i q_i is nonnegative and <=1, and Fourier coefficient absolute sum <=1. Its support has at most 1+3N frequencies for N actual physical row owners (coincident profiles may merge). This includes original row multiplicities and does not require generic row rank two. More generally the following proof works for any verified real Fourier risk q≥0 with nonconstant Fourier absolute sum L.

Let μ be any probability law on the phase chart supported on points q<=tau (the affine-span argument below only needs E_μ q<=tau). Let s=d−H_2(μ) be its entropy deficiency in bits. For a uniform low-risk basin of mass gamma, s=log_2(1/gamma). Put theta=epsilon/L if L>0; if L=0 q is constant. If theta>1 the mean discrepancy is already <=epsilon and no normals are needed. Otherwise greedily take a maximal independent set of normals alpha whose parity bias |E_μ (−1)^{alpha·x}|>=theta. Let H be their span of rank r.

For each such parity, if its bias is b, the binary entropy deficit is

  1−h_2((1+b)/2) >= b²/(2 ln 2).

This follows by differentiating the natural-log expression for the deficit: its value and first derivative vanish at b=0 and second derivative is 1/(ln2 (1−b²))>=1/ln2; continuity handles |b|=1. Extend the independent parity normals to a full linear coordinate basis. By subadditivity of entropy and the remaining d−r bits each having entropy <=1,

  s >= r theta²/(2 ln2), hence r<= 2 ln2 · s L²/epsilon².

This is the elementary entropy version of the heavy-character span bound. No algorithm observes μ; this step proves existence. Maximality implies every normal outside H has absolute μ-bias strictly below theta.

Construct ν by retaining exactly the H-profile marginal distribution of μ and choosing uniformly within each profile fiber. Then ν has the same Fourier evaluation as μ for every normal in H, and zero Fourier evaluation for every normal outside H. Thus

  E_ν q <= E_μ q + theta sum_{alpha outside H}|hat q(alpha)| <= tau+epsilon.

The left side is an average of uniform-affine-fiber means. At least one affine H fiber has mean <=tau+epsilon. This derives a low-dimensional affine mean comparator from a high-entropy low-risk law, without assuming beforehand a comparator, affine target set, Fourier support period, or fixed omitted row set.

Conversely if some affine fiber of codimension r has uniform mean <=tau for a nonnegative q, then Markov gives within that fiber mass >=epsilon/(tau+epsilon) for q<=tau+epsilon (if tau=0, all mass has q=0). Its mass in the original uniform chart is at least 2^{-r} epsilon/(tau+epsilon). This establishes a conditional equivalence, with additive tolerances and a rank overhead O(L² log(1/gamma)/epsilon²), between a favorable basin and an affine low-mean law. It does not establish either property for arbitrary YES.

## 2. Mechanical acquisition by actual supported normals

For completeness there is a direct deterministic search: assume a hidden affine extension of current chart has remaining codimension <=k and its uniform mean is <=b. If current mean already <=b, stop and use exact conditional expectation on the actual coordinates. Otherwise some nonzero currently supported Fourier normal lies in the hidden normal subspace. Indeed if none did, the constant term would remain the only term with nonzero uniform mean after restricting to the hidden affine extension; the mean would be unchanged, contradiction.

Enumerate every currently supported nonzero normal and both affine values, restrict the actual chart and merge Fourier coefficients with the exact signs, recurse one rank deeper. A compatible hidden branch exists by the preceding argument. No period or basis of the hidden law is needed. The support never increases, so K^{O(k)} poly(N) search for K initial support, K=O(N) for actual rank<=2 row events. The terminal conditional mean can be minimized by successively fixing current independent phase coordinates to whichever child's exact mean is smaller; the actual row flat probabilities on affine restrictions are 0,1/4,1/2,1, rational exact, or equivalently the constant Fourier coefficient. Verify the actual final risk and physical word. A cap failure is UNKNOWN unless an external promise guarantees such comparator for every YES.

With b=tau+epsilon and k=ceil(2 ln2 · L² log_2(1/gamma)/epsilon²), the entropy construction proves completeness under a favorable basin gamma. For fixed gap tolerance epsilon and gamma>=exp(−polylog N), the search has fixed-exponent quasipolynomial time. Even epsilon inverse-polylog is allowed if k remains polylog; inverse-polynomial epsilon in general does not. This does not contradict the earlier strict code and canonical schedule rare basins, which can have linear entropy deficiency at small risk. It is a solver under a genuine distributional hypothesis, not a universal bridge to NP.

## 3. Independent finite controls

Generated 150 nonnegative normalized weighted banks of literal affine-flat indicators of rank <=2 on binary charts of dimensions four through seven. Chose fixed lower-tail thresholds and tolerances; enumerated the basin exactly, all parity biases, independent heavy span and all induced fiber means. Verified Fourier L1<=1, rank bound, maximality of heavy span, and existence of a low-mean fiber in every case. 8,874 individual heavy-bias checks; total selected heavy rank 808 (across cases), 8,672 affine fiber means. 148 cases had initial mean above chosen target threshold. The independent supported-normal search visited 67,162 recursive nodes and 33,783 candidate normals; terminal conditional-expectation comparisons of explicitly enumerated integer-weight sums, using fixed numerical tolerance for normalized means, yielded a real low-risk point in all cases (130 coordinate fixes). These are pure finite mathematical controls, no raw inputs. Risk of the actual row charts satisfies the same proven algebra premise.

**Credit and distinction:** the affine mean acquisition is adjacent to B4's prior hidden mean comparator branching; the new link is automatic existence of a small affine mean comparator from low entropy deficiency via the heavy-parity span and matching marginal law. This does not require a support polynomial of small degree or a fixed omitted bad-owner set. It also does not infer a high-entropy low-risk law from one exact target.
