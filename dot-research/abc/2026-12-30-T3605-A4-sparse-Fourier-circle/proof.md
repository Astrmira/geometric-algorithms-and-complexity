# A4/A5: logarithmic dimension universal exact transfer of a fixed hyperbolic circle to Euclidean progress

## Result

Consider actual fixed-source equal-radius stocks on a geodesic circle in the hyperbolic plane. The true common shell threshold is cosh(T)/(cosh(T)+1)=cos α, with angular half-width α∈(0,π/3). Thus normalized directions are θ∈R/(2πZ), and actual strict service is minor angular distance <α. This is the model of the fixed-radius circle gap proofs. We now prove:

For each α∈(0,π/3), there is a **single continuous unit-vector embedding** of the entire direction circle into Euclidean equal-radius directions in dimension
    D=O(log(π/α)),
such that for EVERY pair of directions, service in the actual fixed hyperbolic-radius circle holds iff their mapped Euclidean angular dot is >1/2. Angular boundary pairs with separation exactly α map to dot exactly 1/2 and remain nonservices. Hence every finite physical stock on this one hyperbolic circle, irrespective of cardinality and arbitrarily small gaps from threshold, has its entire exact comparison table preserved in a Euclidean equal-radius stock. The embedding is injective and real, not a separate assignment per input.

Conversely some finite stock needs dimension Ω(log(π/α)) even if arbitrary unequal Euclidean radii are allowed in its replacement. Thus the worst-case entire-table dimension order as the actual hyperbolic cap shrinks is exactly Θ(log(π/α)). This is a metric transfer with dimension growth, not equivalence of the unrestricted hyperbolic-plane and Euclidean-plane gaps. No such logarithmic universal map is claimed for higher-dimensional spheres or arbitrarily varying hyperbolic source radii. It is also not a claim of metric-distance or margin preservation of a particular value.

## 1. Desired positive Fourier kernel

It suffices to produce a normalized real positive cosine mixture
    f(θ)=c+(1−c) M^−1 ∑_{j=1}^M cos(k_j θ),    0≤c<1,
with positive integer frequencies k_j, satisfying f(α)=1/2, f(θ)>1/2 for 0≤|θ|<α and f(θ)<1/2 for α<|θ|≤π. Indeed the actual real map
    U(φ) = (sqrt(c),sqrt((1−c)/M) cos(k_1 φ),sqrt((1−c)/M) sin(k_1 φ),...,)
has unit norm and U(φ)·U(ψ)=f(φ−ψ), exactly. Equal unit-radius Euclidean coordinates have the strict progress threshold 1/2 (with source at the origin). Thus the table and its complete optimizer sets, etc., are transferred. Injectivity follows because the mixture will be strictly decreasing close to zero, f(0)=1, and far from zero f<1/2, so different circle directions never have dot one.

The new idea is to use a sparse randomly sampled frequency mixture, not all low frequencies or a tensor kernel of degree Θ(α^−2). Rotational invariance is retained exactly because each selected cosine comes from a matched sine/cosine coordinate pair; this makes exact threshold ties across the entire circle possible even with sparse samples.

## 2. A robust window at the target angle

First take 0<α≤1/100, and n=ceil(2/α)≥200. Then 2≤n α≤2.01<π. Let
    E_n(θ)=(1/n)∑_{k=1}^n cos(kθ).
At α, a monotone Riemann sum comparison on [0,nα] (cos decreasing there) gives
    sin(nα)/(nα) − 2/n ≤ E_n(α) ≤ sin(nα)/(nα).
The sinc function is decreasing on (0,π), and elementary sine Taylor bounds give sin(2.01)>0.9 and sin(2)<0.92. Since n≥200, these yield the conservative strict window
    0.43 < E_n(α) < 0.46.

On the entire far range π/n≤θ≤π, there is the uniform bound E_n(θ)<0.34. To verify: the cosine sum identity is
    E_n(θ)=sin(nθ/2) cos((n+1)θ/2)/(n sin(θ/2)).
For π/n≤θ≤2π/n, the first sine is nonnegative and the cosine nonpositive (its angle lies between π/2 and π+π/n<3π/2). Thus E_n≤0 there. For 2π/n≤θ≤π, the absolute value is ≤ 1/(n sin(π/n))<0.34 since n≥200 and sin x≥x−x³/6 with 3.14<π<4. This isolates a wide tail gap independent of n.

## 3. Uniform sparse sampling and exact threshold

Choose M independent samples k_j uniformly from {1,...,n}, and define the empirical cosine average P_n(θ). For any fixed θ each sample is bounded in [−1,1] with mean E_n(θ), so the standard bounded-variable exponential tail gives
    Pr(|P_n(θ)−E_n(θ)|>0.01) ≤ 2 exp(−c_0 M)
with a fixed c_0>0. This follows, for example, by applying exponential Markov to bounded independent samples and the elementary bounded-variable mgf estimate derived from convexity. Only a constant error target is needed.

Both P_n and E_n have absolute derivative bounded by n (average of k≤n), hence their difference is 2n-Lipschitz. Cover [−π,π] by a grid of step ≤0.005/n, with O(n) points. The union bound shows that for M=C log n with sufficiently large absolute C there exist integer frequency samples for which |P_n−E_n|≤0.01 at every grid point, and hence ≤0.02 everywhere. There is no dependence on a threshold margin of a particular input stock. We now freeze such a sample set for this α.

At α, P_n(α)∈(0.41,0.48), whereas for every θ∈[π/n,π], P_n(θ)<0.36. Moreover, regardless of the random frequency choice, P_n is strictly decreasing on the interval (0,π/n):
    P_n'(θ)=−M^−1 ∑ k_j sin(k_j θ)<0,
since 0<k_j θ<π there. Thus P_n(θ)>P_n(α) iff 0≤θ<α, with exact equality only at α among [0,π]. This argument requires no derivative concentration or infinitesimal approximation at the threshold.

Set
    c=(1/2−P_n(α))/(1−P_n(α)).
It lies strictly in (0,1). The mixture in §1 then satisfies f(α)=1/2 by exact algebra; since 1−c>0 it has exactly the strict comparison signs at all separations just proved. Its dimension is 1+2M=O(log n)=O(log(π/α)). Repeated samples can optionally be merged into weighted frequencies; this is not needed for the bound. The sampled frequencies all have integer values and the embedding is a fixed real analytic map given those constants. Existence of the sparse samples follows the union bound; we do not claim a fastest algorithm to find a deterministic sample set.

For 1/100≤α<π/3, a constant dimension independent of α suffices to complete the O(log(π/α)) statement. Write a=cos α≥1/2, and fix an odd integer p large enough that cos(1/100)^p≤1/2. For this a choose λ∈[0,1] with λ a+(1−λ)a^p=1/2. The function λ t+(1−λ)t^p is strictly increasing on [−1,1]. For a circle direction z∈S^1, the actual unit embedding (sqrt(λ) z,sqrt(1−λ) z^{⊗p}) realizes exactly this dot kernel and thus the same threshold. Its finite dimension is a constant because p is chosen once for this moderate α range. Since log(π/α)≥log 3>0, it obeys the stated uniform big-O bound. This auxiliary range does not affect the small-α logarithmic rate.

## 4. Necessary dimension by a genuine hard stock

For small α choose N=floor(2π/α) distinct equally spaced physical shell directions. Every pair's minor angular distance is at least 2π/N≥α, so every offdiagonal comparison is a nonservice, with no positive edge (exact boundary ties correctly nonserve).

If any Euclidean shared-site stock realizes this full empty-offdiagonal table, it may be inverted and each nonzero candidate direction normalized to unit. Even with unequal radii the comparison signs are symmetric: mutual misses imply normalized dot≤min(r_i/r_j,r_j/r_i)/2≤1/2. Thus the N normalized unit vectors have mutual Euclidean distances ≥1, and no coincident direction. Disjoint open balls of radius 1/2 around them fit in the radius-3/2 ball in dimension D, giving N≤3^D. Therefore D≥log_3 N=Ω(log(π/α)). If restricted to equal radii the same packing argument is immediate. Together with the single continuous sparse-Fourier map, this proves the exact worst-case dimension order for the entire fixed circle table, not just a class of optimal covers.

## 5. Independent exact replay, including continuous far-angle certification

Run:
    node A4-hyperbolic-circle-fourier-transfer-replay.js

The checker produces three concrete integer-frequency mixtures at n=256,512,2048, with exact α=2/n, M=384 samples each. It verifies the continuous far-angle inequality by more than a numerical grid: fixed-point complex rotations on a dense grid are enclosed using exact rational π (Machin alternating arctangent proof) and exact sine/cosine Taylor bounds for the initial rotation. Let B=10^14. The proposed initial complex rotation has each component error ≤2/B, Euclidean norm error <3/B. Iterating integer-divided complex multiplication gives a local rounding error <2/B. Hence the error E_j relative to the j-th exact unit rotation obeys E_{j+1}≤(1+3/B)E_j+5/B. By induction E_j≤8j/B for all j≤L (the code verifies L≪B/8). The stored cosine grid is therefore uniformly certified within 8L/B of the actual trigonometric values.

The grid has L=64n angular points, so every θ∈[π/n,π] has a nearest grid index j≥32 and interpolation error from empirical derivative≤n·π/L<1/16. The checker sums the cosine integer enclosures with the actual sampled integer frequencies and proves that the entire far interval is below a rational lower bound for P_n(α), computed independently by exact rational Taylor bounds for cos(kα), k≤n. It also verifies P_n(α)<1/2, so the true coefficient c is positive and well-defined. The actual mixture's exact threshold tie follows by defining c algebraically in the exact trigonometric value, not by assuming a near-floating identity. Strict monotonicity on the near interval is analytic as in §3.

As a second control each of the three mixed stock tables uses 144 physical directions at explicit rational multiples of π and evaluates all 62,208 ordered actual mapped dots (3,168 strict services including self, 59,040 strict misses), using the certified integer Fourier sum intervals and exact angular inequalities to α. There are also 90,019 far-grid checks with the above continuous error proof. The data includes the actual integer frequency lists, threshold and far bounds, and exact rational enclosures of the mixture weights. These concrete bank sizes are not used to infer the logarithmic existence bound; that bound was proved by the uniform sampling argument.

This is a direct sparse harmonic representation of a geometric comparison table, related to positive-definite trigonometric kernels but not a general assertion that arbitrary curved-space tables embed in fixed Euclidean dimension. It complements A4's earlier fixed hyperbolic circle exact gap analysis and A5 full-incidence dimensional questions, rather than changing those result scopes.
