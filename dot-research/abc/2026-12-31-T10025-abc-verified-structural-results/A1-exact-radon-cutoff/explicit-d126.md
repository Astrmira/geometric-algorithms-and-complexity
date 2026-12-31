# Explicit exact cutoff for d≥126, via rigorous interval concavity certificate

The analytic exact-large-d-cutoff.md proves the exact complete-mandatory transition for all sufficiently large dimensions using strict compact-continuity arguments for the Radon weight function and balanced factor. This addendum makes the dimension range explicit: **the exact theorem holds for every N=d+2≥128, i.e. d≥126**, with k_N the unique solution f_floor(N/2)(k) f_ceil(N/2)(k)=1 on (0,2/N).

## Explicit domain of Radon Jensen

In the only necessary upper-bound regime k≤2/N, preceding proof gives τ≤8/N. For N≥128, k≤1/64 and A₂,B₂∈[1/2−τ,1/2] imply η=B₂/A₂∈[7/8,8/7], as does its reciprocal. The relevant g(a;k,η) is the exact explicit expression of exact-large-d-cutoff.md, with a∈[0,1]. The attached concavity-verify.mjs rigorously encloses its second a derivative **uniformly throughout the entire continuous box**

    a∈[0,1], k∈[0,1/64], η∈[7/8,8/7].

It is a computer-assisted interval proof, not sampling or floating-point evidence. Use fixed-point intervals scaled by S=2^54. Each elementary arithmetic operation is an outward enclosure: add/sub exact; multiply and divide bound all endpoint products/quotients with integer floor/ceil; division is permitted only with denominator lower bound >0; square uses a dedicated interval square; square-root bounds are integer floors/ceils of the scaled endpoint square roots. The integer square root algorithm returns floor sqrt (Newton decreasing from a power-of-two upper bound).

For automatic differentiation each intermediate expression is a triple of interval enclosures (f,f′,f″) with derivative in a only. Constants k,η have zero derivatives; the variable a starts with derivative 1, second derivative 0. The program applies exact product, square, reciprocal and square-root derivative identities, including

    (1/f)″=2(f′)²/f³−f″/f²,
    (sqrt f)″=f″/(2 sqrt f)−(f′)²/(4 f sqrt f).

By induction along the finite expression, every resulting interval encloses all real values of the indicated derivative on its box. All required denominator signs and radical lower bounds are tested inside the operations. Partition the a range into 128 outward-rounded equal intervals, k range into 4, η range into 16, enlarging any endpoint as needed. These 8,192 Cartesian boxes cover the full domain, including all boundaries. The largest upper numerator over all certified second derivative intervals is −6938579972525492, with common denominator 18014398509481984. Every interval is therefore strictly below −3/8; the verifier checks this integer inequality and fails if any box is not certified.

Thus g is strictly concave on [0,1] for every k,η in the actual domain. This supplies the needed Jensen inequality without an unspecified small-parameter neighborhood. The pure analytic compactness proof remains independently valid.

## Explicit balance and root conditions without interval arithmetic

For 0≤k≤1/64, x∈[0,1] let C=1+2x+k²−2k sqrt(2(1+x)). Positivity follows from C≥1−4k>0. Also C_x=2−sqrt(2)k/sqrt(1+x)>0 and C_xx≥0. The numerator of 2H_x+x H_xx for H=log(C/(1−k²)) is

    C_x(2C−x C_x)+ x C_xx C.

Here 2C−x C_x≥2−8k>0, by the displayed expression for C and the positivity of the x-dependent terms. Hence the balancing property is rigorously strictly convex/decreasing for the whole interval and every integer group size ≥2.

For balanced p=m or n, k=2/N, the condition f_p(k)<1 is k²+1/(p−1)<b_p k. Since p≥(N−1)/2, b_p≥sqrt 2>7/5 and

    N[k²+1/(p−1)] ≤ 4/N+2N/(N−3) < 14/5

for every N≥128. Thus both factors are positive and <1 at k=2/N, and their product starts >1 at 0 and decreases strictly. The unique exact root is in (0,2/N). All remaining geometric upper/lower arguments are exactly those of exact-large-d-cutoff.md.

This explicitly closes the maximum complete-mandatory cardinality d+1 plateau threshold for every dimension d≥126, independent of any asymptotic approximation. Smaller dimensions remain outside this certified range (not asserted false). The finite box data certify the derivative sign, not arbitrary geometric stocks by enumeration; the geometric conclusion follows from the analytic Radon argument.
