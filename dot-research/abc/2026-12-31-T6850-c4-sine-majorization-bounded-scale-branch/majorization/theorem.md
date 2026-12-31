# Weak supermajorization strengthens exact sine-product branches

Actual chord-length sine-cycle identities and projective sine cross-ratio identities are products of positive sines of angles in (0,1), measured in units of π. Existing branches compare matched individual acute angles. There is a strictly stronger classical convexity test: compare **ascending partial sums** of acute angles instead.

Let A=(a_1≤...≤a_k), B=(b_1≤...≤b_k), 0<a_i,b_i≤1/2. If for every j,

  Σ_(i≤j) a_i ≥ Σ_(i≤j) b_i,

and at least one is strict, then

  ∏ sin(πa_i) > ∏ sin(πb_i).

A short proof avoiding any unverified majorization convention: for t∈(0,1/2], the sum of truncated quantities is
  Σ min(a_i,t)=min_(0≤j≤k) [Σ_(i≤j) a_i+(k−j)t].
The prefix inequalities imply this quantity for A is pointwise ≥ that for B. Their difference is nonzero somewhere, because the piecewise-linear truncation function determines the sorted multiset by its one-sided derivatives (counts of a_i>t), and a strict prefix implies different multisets. Now f(x)=log sin(πx) has f'(1/2)=0, −f''(t)=π²csc²(πt)>0. Direct integration of the second derivative gives
  f(x)=f(1/2)+∫_0^(1/2) [min(x,t)−t]·(−f''(t)) dt.
There is no improper divergence for x>0 because integrand vanishes for t≤x. Summing and subtracting proves a strictly positive integral; exponentiate. Equalities in some prefixes are allowed, but at least one strict is essential.

For example A=(1/5,1/4,7/20), B=(1/10,3/10,3/10) has strictly larger ascending prefixes although the middle term is smaller. Thus the condition cannot be reduced to independently matching every numerator sine ≥ a denominator sine.

## Exact linear prefix branch

Given an actual product equality between k numerator raw-angle forms N_i and k denominator raw-angle forms D_i (each in (0,1)), select a sign bit for each numerator to form A_i=N_i or 1−N_i. Select a permutation putting these values in ascending order. The strict antecedents are:
1. each selected A_i<1/2 (so indeed the acute representative); if the raw complement is an exact constant 1/2, that equality can be verified identically instead;
2. each adjacent ascending difference is positive, skipping only identically zero linear forms (verified equality);
3. each ascending prefix sum of A_i exceeds that of a selected sequence B_j of the k denominator forms, with each B_j arbitrarily chosen as D_i or 1−D_i and each i used once. Identically zero prefix differences may be skipped, but at least one nonzero strict prefix is required.

We do not need denominator acute/sign or sort antecedents: every selected B_i is at least its actual acute minimum. A prefix of any j selected denominator forms is at least the sum of the j smallest true acute denominator forms. Hence the displayed conjunction implies actual sorted-prefix dominance and contradicts the sine-product equality. Every premise is rational linear in the chart variables. Their weak complements give the familiar exact prefix cover; ties and boundary cases are covered by equality alternatives. At most 3k−1 strict tests are needed (k numerator acute tests, k−1 order tests, k prefix tests), and literal-zero skips reduce it. The branch does not rely on approximate sine products.

The independent rational-angle controls enumerate all ascending tuples of lengths 3 and 4 on the 1/20 grid through 1/2, evaluate positive sine products via outward rational Taylor intervals, and verify all strict weak-supermajorization pairs. They separately count cases not termwise dominated. This is a classical majorization transfer into exact branch proof, not a standalone global contrast theorem.
