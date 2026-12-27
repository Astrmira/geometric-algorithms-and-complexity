# Blind primal structure of random tripartite native inventory: entropy GF2 rank and rank-one girth repair

This is a positive primal-side result on the actual random tripartite cubic balanced-partition model used in the preceding primal/dual separation theorem. It gives polynomial blind exact solve BEFORE high-girth switching and a conditional very small-power subexponential bound after a logarithmic-girth repair. It does not claim the final repaired high-girth inventory has polylogarithmic rank defect. No arbitrary NP reduction or general NP inclusion.

Let N=3m, with three named material colors of m materials, independent uniform color-to-row balanced triple assignments as before. Each row has one material of each color, each degree three. Primal exact S exists by selecting any whole color (the algorithm below need not know this color partition).

## 1. Expected size of full GF2 kernel is polynomial

Consider the actual N×N incidence matrix A over GF2. A material bit vector z in ker A means every row has even parity: its three color bits are one of 000,011,101,110. For a fixed material vector z with a,b,c one-bits in the three colors, the induced row bit vectors in each color are independent uniform subsets of rows of sizes 3a,3b,3c respectively, since balanced row-slot assignment is random. There are C(m,a)C(m,b)C(m,c) choices of material vector with these counts.

If compatible with even row patterns, their row pattern frequencies n_000,n_011,n_101,n_110 are uniquely determined by these three marginals and total N. For example the three nonzero pattern counts solve n_101+n_110=3a, n_011+n_110=3b, n_011+n_101=3c. If not nonnegative integers summing correctly, probability is zero. Otherwise the probability of row parity even equals
    multinomial(N;n_000,n_011,n_101,n_110) / [C(N,3a) C(N,3b) C(N,3c)].
Let P be normalized row pattern distribution on GF2^3, with marginal bit entropies H_1=H(a/m), H_2=H(b/m), H_3=H(c/m), natural logs. Its support even parity means any two coordinates determine the third, so for each pair (i,j) joint entropy H(P)=H(pair_i,j)≤H_i+H_j. Adding the three inequalities gives 3H(P)≤2(H_1+H_2+H_3).

The multinomial is at most exp(N H(P)). Each numerator material binomial C(m,a)≤exp(m H_1), etc. Each denominator C(N,3a)≥exp(N H_1)/(N+1), since probability mass at the mean of Bin(N,a/m) is a mode and at least 1/(N+1); endpoints a=0,m hold trivially. Hence expected number of kernel vectors with the given color counts is at most
    (N+1)^3 exp(N H(P)−(N−m)Σ_i H_i)
    = (N+1)^3 exp(N[H(P)−(2/3)Σ_i H_i])
    ≤ (N+1)^3.
Sum over (m+1)^3 count triples:
    E |ker_GF2 A| ≤ (m+1)^3 (N+1)^3 ≤ (N+1)^6.
Thus Markov gives |ker A|≤(N+1)^8 with probability ≥1−(N+1)^−2, i.e. binary nullity d≤8log2(N+1). This is a genuine raw rank property, not assuming recovered planted labels, no uniform distribution of kernel words used in algorithm. No claim exact nullity2 or that full kernel consists only of color constants.

Given just the actual rows of such a random base, solve A x=1 by exact GF2 elimination. It is consistent because actual primal color covers exist. Enumerate its affine coset of at most (N+1)^8 words and verify actual exact-one rows (or legal W≤N/3, which together with row odd parity forces exact). Thus a polynomial blind primal solver on the high-probability unconditioned random base subclass, independent of knowledge of colors or any target solution. It is not a general result for arbitrary native cubic YES.

## 2. Initial random connectivity with high probability

For a connected component, there are equal numbers of row vertices and material vertices since cubic bipartite, and its row size is 3s for some s, with exactly s whole materials of each color: each row has one incidence of that color and each contained material has all three rows inside. If graph disconnected, some component has at most N/2 rows, so there exists a nonempty closed row set of size3s with 1≤s≤m/2. Conditional on S partition, row sets of that size closed under S are C(m,s) unions of s triples. Probability a fixed such set is closed under the independent A partition equals C(m,s)/C(3m,3s), and likewise B. Thus expected closed sets of size3s =C(m,s)^3/C(3m,3s)^2. Combinatorially C(3m,3s)≥C(m,s)^3 by choosing exactly s from each of three arbitrary size-m blocks. Hence this expectation ≤1/C(m,s)^3≤m^−3 for 1≤s≤m/2. Sum gives O(m^−2). By first moment initial graph is connected with probability 1−O(m^−2).

This can be combined with the initial kernel event and the random dual packing deficit/short-cycle events of the previous theorem by union bound, without any independence between those favorable events.

## 3. Logarithmic-girth repair costs rank at most one per swap

Fix a constant β∈(0,1]. Take g=floor(β log2 N /100) for sufficiently large N. The previous short-cycle proof gives expectation ≤g36^g=N^{O(β log2(36)/100)}, specifically ≤g N^{0.052...β}; Markov yields at most N^{β/2} short incidence cycles with probability 1−o(1). Same-color far switching repair remains valid: forbidden donor edges ≤18·2^{2g}+2g N^{β/2}=o(N). Each chosen bad cycle destroyed, no new short cycles, so at most t≤N^{β/2} same-color two-edge switches. This preserves three primal covers and all degrees. Each such switch changes two rows r,r' and two material columns a,a'; over GF2 its matrix difference is exactly
    (e_r+e_r')(e_a+e_a')ᵀ,
rank at most one. Therefore binary nullity can increase by at most one per switch. Do not infer rank preservation.

Since the initial graph is connected on the favorable event, after t switches it has at most 1+2t components: removing two edges can increase component count by at most two, adding two edges cannot increase it. Repair final connectivity by the previous same-color cross switches between nonbridge incidences of separate cubic bipartite components; each merges two comps without creating short cycles. At most 2t additional switches, also rank-one differences. Total switches≤3t, changed rows≤6t=o(N). Thus the previous physical dual packing deficit if desired is preserved for large N, but that negative fact is not needed for this primal solver.

Final binary nullity ≤8log2(N+1)+3N^{β/2}. True connected linear cubic inventory has actual Berge girth ≥floor(β log2 N/100), and primal three color covers maintained. Blind exact solver on its raw actual matrix by GF2 affine enumeration therefore takes 2^{O(N^{β/2}+log N)} polynomial time overhead. β can be any fixed positive constant (≤1), so exponent power arbitrarily small at the cost of a smaller positive logarithmic girth constant. This is a scoped high-girth positive family and sharper than generic 2^{O(N/log N)} there, but NOT quasipolynomial and not a rank-safe repair theorem. Pre-repair polynomial solve and post-repair small-power subexponential solve must not be conflated. No universal small kernel or NP inclusion is inferred. A genuinely rank-safe donor repair preserving O(log N) final nullity remains open in this proof.
