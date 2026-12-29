# Signed multilinear random-field bridge: linear logarithmic small ball and bounded rational inputs

Pure abstract source partition statement. This is a conditional evaluator theorem, NOT a quasipolynomial algorithm for arbitrary instances.

## 1. Moment identity and logarithmic concentration
Let a nonzero real coefficient tensor a=(a_x), x in {0,1}^n, and
P(g)=sum_x a_x product_i g_{i,x_i}.
The n coordinate blocks have independent standard Gaussian two-vectors. Distinct x,y disagree in at least one block, and centered independent entries there give expectation zero. Equal x gives expectation one. Hence sigma^2=E P^2=sum_x a_x^2. P is a nonzero polynomial, so its zero set has measure zero under a continuous product law.

We prove E log|P| >= log sigma - n (a slightly smaller constant is possible). Write P=g_{n,0} P_0 + g_{n,1} P_1 where P_j uses n-1 blocks. Condition on those blocks. The last linear form is Gaussian with standard deviation (P_0^2+P_1^2)^{1/2}. A standard scalar G satisfies E log |G| >= -1: its negative-log part is at most sqrt(2/pi) integral_0^1 (-log u) du <1. Omit identically zero slices. Let sigma_j^2=E P_j^2 and p_j=sigma_j^2/(sum sigma_j^2). Jensen's inequality pointwise gives
log[(P_0^2+P_1^2)^{1/2}/(sum sigma_j^2)^{1/2}]
 >= sum_j p_j log(|P_j|/sigma_j).
Induction (constant polynomial base) therefore gives the result. Integrability is justified recursively: the positive log part has finite expectation by the second moment, and the lower Jensen bound and conditional scalar negative log bound keep the negative part finite.

Set Y=|P|/sigma. E Y^2=1, so E log^+Y <=1/2 because log y <=y^2/2 for y>=1. Consequently E log^-Y <= n+1/2. Markov gives Pr[log Y < -8(n+1/2)] <=1/8; the second moment gives Pr[Y>sqrt(8)] <=1/8. With probability at least 3/4, 2 log |P| differs from log(sum a_x^2) by at most a fixed linear function of n. This applies even to a tensor of support size one. Independent repetition and a median amplify the success probability.

## 2. Bounded uniform analogue
Now sample every entry independently from Unif[-1,1]. Orthogonality gives sigma^2=3^{-n} sum a_x^2. The conditional last-block linear form L=a_0 U_0+a_1 U_1 has L2 norm ||a||_2/sqrt(3). Conditional on the other entry, the coefficient of larger magnitude has |a_i|>=||a||_2/sqrt(2), so for s>=0
Pr[|L|<=s||a||_2] <= min(1,sqrt(2)s).
Integrating the negative-log tail yields
E log^-(|L|/||a||_2) <= integral_0^infty min(1,sqrt(2)e^{-u}) du
=1+log(2)/2.
Thus E log|L| >= log(||a||_2/sqrt(3))-2. Apply exactly the slice Jensen argument from section 1, now with sigma^2=(sigma_0^2+sigma_1^2)/3 and the extra conditional factor 1/sqrt(3). The result is E log|P| >= log sigma-2n. The same integrability justification applies. Again E log^-(Y)<=2n+1/2, and with probability >=3/4,
-8(2n+1/2)<=log Y<=log(8)/2.
In particular n log 3+2 log|P| estimates log(sum a_x^2) to additive O(n). No asymptotic normality, high entropy, lower bound on support size or hypercontractive low degree is required. The precise homogeneous-one-variable-per-block form matters.

## 3. Finite-bit inputs for a source partition
Let E(x) be a nonnegative integer number of violated factors, 0<=E(x)<=m, m=O(n), and Z_t=sum_x t^{E(x)}, t in (0,1). Choose a dyadic square t'=2^{-2q} with t'/t between 1/4 and 1. This changes log Z by at most m log 4=O(n). The coefficients a_x=(t')^{E(x)/2}=2^{-q E(x)} are rational with polynomial bit lengths if q is polynomial. In particular t=(log n)^(-A) for constant A has q=O(log log n).

Use exact uniform random bits to sample a dyadic midpoint grid coupled to continuous U, with every entry perturbed by at most delta. For each monomial product, telescoping the n entries gives error <= n delta (1+delta)^{n-1}; since 0<a_x<=1,
|P(U_grid)-P(U)| <= 2^n n delta(1+delta)^n.
Since at least one assignment contributes, sigma>=3^{-n/2}(t')^{m/2}. The lower event in section 2 gives |P(U)| >= exp[-8(2n+1/2)]3^{-n/2}(t')^{m/2}. Choose a dyadic delta small enough that the displayed perturbation is below one quarter of this explicit lower bound, for example delta<=2^{-100(n+qm+log_2(n+1)+1)}. This needs O(n+qm+log(n+1)) bits per entry. The same additive error budget for a numeric evaluator changes log|P| by only a constant on the event. Rounding and computing the logarithm can therefore be done with polynomial-bit precision; the evaluator must return an absolute precision exp[-O(n+qm)], stated explicitly. An exact rational evaluator would suffice. The Gaussian variant likewise admits finite precision by truncation to magnitude polynomial in n with constant high probability, a derivative bound 2^n n(R+1)^n, and exponential mesh with polynomial bit length. The bounded uniform variant avoids Gaussian sampling entirely.

## 4. Conditional complexity consequence and unresolved gap
Apply the result to the tensor a_x=t^{E(x)/2}. The random signed contraction P is the original local square-root-weight partition with independent signed unary fields. If this contraction on the stated bounded rational fields could be evaluated to the stated additive precision in randomized quasipolynomial time with constant sufficiently high success probability, then the median of n log3+2 log|P| would approximate log Z_t to additive O(n). A true zero-energy assignment gives Z_t>=1, while E(x)>=delta_0 m for every assignment gives log Z_t <= n log2 + delta_0 m log t. With m=Theta(n), constant delta_0>0 and t=(log n)^(-A), the latter is -Omega(n log log n), so the additive O(n) tolerance eventually separates them. This is only an evaluator bridge. No general evaluator is proved; the original signed local tensor contraction can still be computationally difficult. The exact orthogonality identity also shows E|P_a-P_b|^2=3^{-n}||a-b||_2^2; random fields alone do not guarantee small relative contraction error from coefficient truncation. A rank-one coefficient tensor already shows why exponentially rare configurations are not removed by naive positive sampling or tiny biased unary fields.

## 5. Independent finite arithmetic replay
The companion deterministic-seed floating-point replay uses explicit coefficient tensors in dimensions n=6,10,14, of four types: support-one, all-one, frustrated XOR ring and bounded-size sampled ternary clauses. The XOR/CNF tensors use coefficients 4^(-E(x)); no external data is used. Compute the full coefficient norm and signed contraction by successive exact-form pairwise arithmetic, and check the slice-Jensen inequality pointwise and bounded mesh telescoping. These are finite floating-point checks, not a proof or a second-moment accuracy guarantee. The 24,000 samples yield 24,000 passed Jensen checks, 240 bounded-mesh checks, and 23,673 within the conservative log/upper-second-moment interval of section 2 (the same loose interval on Gaussian draws). Empirical normalized second moments can be poor in dimension 14 because products have heavy tails; this is an honest feature and is why the proof uses negative log expectation, not empirical second-moment estimation. See exact replay and full results. No user data, no general partition algorithm.
