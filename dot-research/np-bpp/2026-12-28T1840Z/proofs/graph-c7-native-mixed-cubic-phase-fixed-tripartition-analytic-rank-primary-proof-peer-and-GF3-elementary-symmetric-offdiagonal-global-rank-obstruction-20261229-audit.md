# Independent peer audit of the fixed-tripartition analytic-rank cubic phase route, with a strict boundary to naïve unpartitioned polarization

**Date:** 2026-12-29. Ordinary finite legal binary/ternary mode products, canonical mixed-field phase polynomials; no raw instance or generic basin assumption. This audits the root/C7 shared construction, not a separate original PRG claim.

## 1. Primary scope and fixed shared tripartition

Briët–Castro-Silva, *Random Restrictions of High-Rank Tensors and Polynomial Maps*, [primary PDF](https://homepages.cwi.nl/~jop/random_rank.pdf), Theorems 1.4 and 2.2, establishes exponential-tail preservation of natural tensor rank under independent fixed-probability coordinate restrictions. The paper explicitly lists analytic rank as a natural rank. Analytic rank here is minus the base-field logarithm of multilinear character bias. It is unchanged by invertible per-shore basis changes or zero extension; thus monotonicity under coordinate restriction extends immediately to arbitrary linear subspace restriction.

Lampert, *Slice Rank and Analytic Rank for Trilinear Forms*, Discrete Analysis 2025:25, [primary PDF](https://arxiv.org/pdf/2404.19704), Theorem 1.2, gives over every finite field of order q the bound srk <= 5 arank + 4 log_q(arank+1) + 29, sufficient for a constant-field linear low-rank dichotomy. A trilinear slice term is a linear form on one shore times a bilinear form on the other two.

Let the legal groups be binary {0,1} or ternary indicator pairs {00,10,01}, interpreted separately in GF2 and GF3. Assume a fixed, shared, verified partition into three shores such that every top cubic term in either field is transversal, with arbitrary lower canonical degree <=2 terms. Local complex weights of modulus <=1 are allowed. Use the already independently audited weighted mixed canonical quadratic PRG on each shore independently.

### High analytic rank

Applying box Cauchy--Schwarz in the three shores, the eighth power of mean modulus is bounded by the real nonnegative three-fold box average. All lower terms vanish in the mixed difference. Each local weight enters its pair copies as powers of the absolute value, each <=1. Integrating the output shore yields local squared Fourier means of those nonnegative weights times the mixed GF2/GF3 character. If a chosen-field coordinate frequency is nonzero, the local chosen-field character is nonconstant on its legal group; multiplying by the other prime character cannot make it constant. Weighted absolute mean is at most .9 (the maximum over local weights in [0,1] is at a subset indicator; proper subsets have mass <=2/3, and full sets satisfy the prior sixth-root bound). Thus squared factors are at most c=.81 on that event, and at most 1 otherwise.

Split the chosen-field tensor into its at most eight coordinate-type blocks, one choice of indicator coordinate per shore, omitting absent binary second coordinates. Subadditivity of analytic rank and zero extension imply one block rank at least one eighth of original. Keep only the selected output coordinate frequency test; expand c^(number nonzero) using an independent output Bernoulli mask of probability 1-c=.19 forcing selected frequencies to vanish.

The chosen-field input legal differences have exact mixture laws. GF2 binary is uniform; ternary pair is (8/9) uniform GF2^2 plus (1/9) zero. GF3 binary is (3/4) uniform GF3 plus (1/4) zero; ternary pair is the uniform mixture of uniform lines e1, e2, e1-e2. Conditional on these independent per-group subspace choices, differences are uniform on the selected subspaces. Each selected coordinate type line is contained with probability at least 1/3. Further independently thin to probability .19, producing independent coordinate restrictions of the chosen block on both input shores and the output mask. Foreign-field correlations no longer matter because the foreign phase has already been dropped by the pointwise bound before taking the chosen marginal.

Given input subspaces and output mask, the probability of zero selected output frequencies equals the trilinear character bias with uniform output on the selected coordinate subspace. Restricting the input subspaces to their retained type lines can only decrease analytic rank and increase bias. The random restrictions theorem therefore bounds the box expectation by C' exp(-kappa' R), where R is original analytic rank and constants depend only on field, fixed degree and .19. This proves high-rank damping independently of foreign lower terms or arbitrary local weights. The root's independent finite mixture and restriction replay is complementary; no raw data was read.

For the generated distribution, apply the same box Cauchy--Schwarz with the independent shore generators, then hybrid each of the six independent shore copies to uniform. With other copies fixed, the surviving multilinear character is linear in the chosen copy, and the local weights remain product factors; this is a bounded Fourier shape, hence fooled by the audited shore generator with error <=epsilon per hybrid. Choosing rank threshold O(log(1/tau)) and epsilon a sufficiently small fixed power of tau makes both uniform and sampled means small.

### Low ranks in both fields

Apply the primary Lampert theorem. Enumerate all values of one shore-linear form per slice term, in both fields. Fixing these values makes every top term quadratic. Each fixed-value profile indicator has normalized character expansion of coefficient absolute sum 1; multiplying by the quadratic phase retains canonical degree <=2. There are at most inverse-polynomial-in-tau many value profiles, by the linear slice-rank bound. Hybrid the three independent shore generators against uniform on each weighted quadratic term; precision epsilon inverse-polynomial in tau suffices. No computation of rank or slice decomposition is needed for this **existential distribution fooling proof**: the fixed generator works for every phase in the specified class. This is not a phase-dependent algorithm for producing a decomposition.

The resulting seed length is O(log(N/tau) (log log(N/tau))^2) using the earlier quadratic generator, up to constants. Inverse-polynomial accuracy is within the target quasipolynomial time when enumerating the seeds. Pure mathematical proof, not a software implementation of that generator. Conditional bounded-L1 risk tilt still requires a favorable basin of sufficient mass.

## 2. Strict obstruction to replacing tripartite rank with arbitrary global polarization rank

For a canonical GF3 cubic on n independent binary groups (also valid on full GF3 singleton variables), take the elementary symmetric polynomial

  P(x) = sum_{i<j<k} x_i x_j x_k.

Its full symmetric order-three coefficient/derivative tensor T has coordinates T_{ijk}=1 for all distinct indices and zero otherwise. Over GF3, write

  T = J - D12 - D13 - D23 + 2 Delta,

where J is all ones, D_ab is the tensor whose entry is 1 iff the two indicated indices coincide (independent of the remaining index), and Delta_{ijk}=1 iff i=j=k. The identity is immediate in each equality pattern: all distinct, exactly two equal, or all three equal. Each of J and the three D_ab is a single slice-rank-one term and has analytic rank at most one. The diagonal tensor 2 Delta has bias (5/9)^n: integrating the third coordinate of each independent coordinate triple yields zero unless the first two coordinates multiply to zero, of probability 5/9. Hence by subadditivity,

  arank(T) >= n log_3(9/5) - 4.

Nevertheless, for **every** three disjoint shore sets, the transversal tensor of P is all ones on the Cartesian product of their coordinates. Its slice rank is <=1 and analytic rank <=1 (zero if a shore is empty). Thus unbounded global polarization analytic rank does not imply high separated cut rank, even for squarefree degree-three legal mode polynomials. Independent uniform coordinate restrictions on all three copies of the full tensor, as in the natural rank theorem, cannot simply be replaced by disjoint group coloring restrictions.

This is a method-specific counterexample to that attempted proof extension, not a lower bound on PRGs, approximation, or solving. The polynomial might admit a different low-complexity representation; no claim to the contrary is made. The fixed/shared tripartition proof above is unaffected.

**Independent peer conclusion:** FULL PASS of the fixed-tripartition root/C7 route, including legal difference law, output mask, weighted box/copy hybrid and low slice rank primary theorem. The unpartitioned polarization shortcut fails as above.

## 3. Explicit easy additive-state realization of the strict counterexample

On independent binary bits the value of P is the integer binomial(weight,3) reduced modulo 3. If weight = 9a+3b+c with b,c in {0,1,2}, then in GF3[t], (1+t)^weight = (1+t^9)^a (1+t^3)^b (1+t)^c. Its coefficient of t^3 equals b. Thus P is exactly the second ternary digit of integer weight modulo 9. It admits a nine-state additive accumulator, updating by each bit and applying the terminal digit map; the exact phase mean follows by ordinary finite-state transfer in linear time. This control is intentionally not an algorithm lower bound, and explains why full polarization rank is the wrong sole diagnostic here.
