# Independent typed cubic lift: GF2 rank-light expectation before repair

Frozen 2026-12-27. Pure finite random-lift mathematics. General connected proper cubic bipartite incidence base, n0 actual rows and n0 actual materials, with GF2 homogeneous nullity d0. Independently choose a uniform L-by-L permutation for every actual base incidence to obtain a typed lift, rows/materials N=n0 L. Assume n0 tends to infinity and L>=n0^64 (a fixed polynomial choice is permitted). The repeated base kernel is always a subspace of the lift kernel; let r be extra GF2 nullity.

**Theorem.** Before any girth repair,
       E[ 2^r ] <= 2+o(1).
Thus for any integer t>=0, Pr[r>=t] <= (2+o(1))2^(-t), in particular extra rank O(log N) with high probability and r<=1 with probability at least 1/2-o(1). This is not a claim of zero extra rank with high probability. It is pre-repair only; one needs an additional repair argument for a high-girth rank-light promise reduction. No new sample or stock.

All logarithms in the entropy estimates are natural. The base is connected, each base row three distinct incidence neighbors, each base material has exactly three incidences. The randomness is per base incidence independently, not one common permutation per base label.

## 1. Exact fiber profile expectation

For a lifted binary homogeneous word, define k_v number of ones in the L copies of base material v and p_v=k_v/L. Fix the actual k profile. For one base row with incident counts k_1,k_2,k_3, even parity in every lifted row position permits only bit triples 000,110,101,011. Its actual counts are necessarily
       n_12=(k_1+k_2-k_3)/2,
       n_13=(k_1+k_3-k_2)/2,
       n_23=(k_2+k_3-k_1)/2,
       n_0=L-n_12-n_13-n_23.
If any count is nonintegral/negative, that profile contributes zero. Otherwise, numbering row positions, uniform independent incidence permutations map each fixed set of selected copies into an independently uniform subset of the prescribed size in those row positions. Row parity probability is exactly
       multinomial(L;n_0,n_12,n_13,n_23) / prod_{i=1}^3 binom(L,k_i).
The permutation pools of different rows are independent even if their materials share a base vertex, because each incidence is independently randomized. Multiplying over base rows and multiplying by the number prod_v binom(L,k_v) of lifted words with the fixed profile, use degree three of every base material:
       E_profile =
         [prod_rows multinomial(L;n_0,n_12,n_13,n_23)] /
         [prod_v binom(L,k_v)^2].
All counts exact before any repair. Summing over all profiles gives expected total kernel cardinality.

Write q for one row's empirical even-triple distribution, with marginals X_i of one-probability p_i. Let h(p) denote binary entropy, H(q) joint entropy. Define
       D(q) = (2/3)sum_i h(p_i) - H(q).
Since even parity makes every pair of bits determine the third, H(q)=H(X_i,X_j) for every pair. Therefore
       D(q) = (1/3)sum_{i<j} I(X_i;X_j) >=0.
The logarithmic exponential part of E_profile is -L sum_rows D(q), by degree three.

## 2. Uniform entropy stability, connected-domain dichotomy

Write mu_i=E[(-1)^{X_i}]=1-2p_i. Even parity gives Y_iY_j=Y_k for Y_i=(-1)^{X_i}, so E Y_iY_j=mu_k. Pinsker and a bounded test function imply
       I(X_i;X_j) >= (mu_k-mu_i mu_j)^2 / 2.
Indeed |E Y_iY_j - product E Y_i E Y_j| <=2 TV(joint,product); standard natural-log Pinsker I>=2 TV^2. Thus D(q)>=(1/6)sum_k (mu_k-mu_i mu_j)^2, i,j the other two.

Let eta=L^(-1/8). If a row has D<=eta^2/6, every defect |mu_k-mu_i mu_j|<=eta. Put M0=max_i |mu_i|. For a maximizing index, M0<=M0^2+eta, hence M0(1-M0)<=eta. If M0<=1/2, M0<=2eta; otherwise M0>=1-2eta. In the latter case the product of the other two magnitudes is >=M0-eta>=1-3eta, so all three magnitudes are >=1-3eta. For eta sufficiently small, the sign product is positive: opposite signs in mu_k and mu_i mu_j would make their difference bounded below by a fixed positive constant, contradicting eta. Thus a row with small D is either:
  uniform-band, all |mu_i|<=2eta; or
  deterministic-band, all |mu_i|>=1-3eta with sign parity even.
These bands are disjoint. If EVERY base row has small D, a shared actual material must belong to the same band in all its incident rows. Connected base incidence graph forces a single band globally. In the deterministic band b_v defined by sign of mu_v (the nearest bit) is a base homogeneous codeword, because all row sign products are positive.

Otherwise at least one row D>eta^2/6. For those middle profiles, elementary type-count estimates yield
       E_profile <= (L+1)^(2n0) exp(-L sum D).
Here multinomial<=exp(LH(q)), and binom(L,k)>=exp(Lh(k/L))/(L+1) (the kth binomial type has maximum probability at parameter k/L and hence probability at least 1/(L+1)). Number of profiles at most (L+1)^n0. The entire middle contribution is at most
       (L+1)^(3n0) exp(-L eta^2/6)=o(1),
since L eta^2=L^(3/4) dominates n0 ln L under the stated polynomial lower bound. This uses no hidden rank assumption.

## 3. Deterministic-band contribution

In a deterministic-band profile, add the repeated base codeword b (which is a true homogeneous lift word). The result is still homogeneous and now each fiber weight k_v<=2eta L. We bound the expected count of all such sparse-fiber words.

For a row put l=(k_1+k_2+k_3)/2, the number of nonzero even patterns. Validity of the three pair counts gives l>=max_i k_i. Its pattern multinomial is at most binom(L,l)3^l <= (3eL/l)^l (with l=0 term1): choose the l nonzero positions and assign one of three possible pair patterns. The denominator obeys binom(L,k)>=(L/k)^k for k>0, term1 for k=0, from the product formula each factor (L-j)/(k-j)>=L/k.

Let W=sum_v k_v. Since each k_v counted in three actual base rows, sum_rows l=3W/2. Also
       l ln(L/l)=(1/2)sum_i k_i ln(L/l)
                 <=(1/2)sum_i k_i ln(L/k_i)
with zero terms omitted, since l>=k_i. Therefore
       ln E_profile
         <= -(1/2)sum_v k_v ln(L/k_v) + (3W/2) ln(3e).
For every nonzero k_v<=2eta L, ln(L/k_v)>=(1/8)ln L-ln 2. Hence E_profile <= (C L^(-1/16))^W for an absolute constant C. Sum over every sparse-fiber profile including invalid profiles (overcount):
       expected nonzero sparse words
       <= (1-C L^(-1/16))^(-n0) - 1 = o(1).
The zero sparse word has expected count exactly one. Since adding each repeated base homogeneous word maps the lifted kernel to itself, the entire deterministic-band contribution, bounded by the union of the 2^d0 shifted sparse bands, is at most 2^d0(1+o(1)). No distinctness of these shifted bands needed for upper bound.

## 4. Near-uniform contribution: prefactor and parity lattice

For every uniform-band profile all p_v=1/2+delta_v with |delta_v|<=eta. For a row its four q probabilities are 1/4 plus deviations Delta_j given by the four signed half-sums of delta_1,delta_2,delta_3:
       q_000=1/4-(delta_1+delta_2+delta_3)/2,
       q_12=1/4+(delta_1+delta_2-delta_3)/2,
and analogous other two. The sign matrix columns are orthogonal with norm one after division by two, so sum_j Delta_j^2=sum_i delta_i^2. All q bounded away from zero for small eta.

Natural-log Taylor estimates uniformly in this band:
       h(1/2+delta)=ln2-2delta^2+O(eta delta^2),
       H(q)=ln4-2 sum_j Delta_j^2+O(eta sum_j Delta_j^2).
They follow from the explicit second derivatives and bounded third derivatives on the indicated intervals (linear terms vanish at uniform distributions). Therefore
       D(q) >= (2/3-O(eta)) sum_i delta_i^2.
Summing over degree-three rows gives
       sum D >= (2-C_1 eta) sum_v delta_v^2
for an absolute C_1.

We retain the Stirling prefactor, not merely entropy. Uniformly in these bounded-away-from-zero profiles, Stirling gives:
       multinomial(L;Lq)
         = (2 pi L)^(-3/2) (prod_j q_j)^(-1/2)
                       exp(L H(q)) exp(O(1/L));
       binom(L,Lp)^2
         = (2 pi L)^(-1) (p(1-p))^(-1)
                       exp(2L h(p)) exp(O(1/L)).
All integers valid here. The row factor product inverse square root <=16 exp(O(eta)) (each q within O(eta) of 1/4), and the denominator inverse factor p(1-p)<=1/4. Thus, using n0 rows and n0 labels, the exact profile expectation is bounded by
       [4/sqrt(2 pi L)]^(n0) exp(O(n0 eta+n0/L))
            * exp(-(2-C_1 eta)/L * sum_v (k_v-L/2)^2).
This 4 prefactor per variable is important; ignoring the parity class restriction below would leave an unwarranted exponential factor.

Integer feasibility of every row pairing profile requires k_1+k_2+k_3 even in each base row. Hence k mod2 belongs to the base homogeneous GF2 kernel, with exactly 2^d0 possible parity vectors. (Additional triangle/count conditions can only reduce the sum.) For each parity vector the above Gaussian weight factors by actual variables. For either parity b in {0,1}, extending the restricted k interval to all integers of that parity,
       sum_{k congruent b mod2} exp(-c (k-L/2)^2/L)
          <= 2 + (1/2) sqrt(pi L/c),   c=2-C_1 eta>0.
This standard one-dimensional bound follows by comparing the two monotone halves of the unimodal Gaussian with step-two Riemann integrals, retaining at most one endpoint term per half. It is uniform in any shift of the maximum, hence works also for odd L. Multiply this by 4/sqrt(2 pi L):
       <= sqrt(2/c) + O(L^(-1/2))
       = 1 + O(eta+L^(-1/2)).
The cancellation of constants is explicit, and uses parity-indexed lattice spacing two, not the full integer lattice. Thus the uniform-band sum is bounded by
       2^d0 exp(O(n0(eta+L^(-1/2)))) = 2^d0(1+o(1)).
All constants absolute, and n0 eta tends to zero under L>=n0^64.

## 5. Conclusion and exact scope

Every feasible profile lies in one of the preceding three categories, except possibly a middle profile we already bounded (use the row entropy threshold classification). Summing bounds gives expected total kernel cardinality <=2^d0(2+o(1)) + o(1). Since repeated base codewords are always in the lifted kernel, its cardinality is 2^(d0+r), proving E 2^r<=2+o(1). Markov gives the stated tail and the constant probability of r<=1 (use threshold 4).

This is an independently uniform **pre-repair** rank-light result. The random high-girth promise lift in the parent compiler is repaired by same-type incidence switches; a single 2switch is a rank-one GF2 update and can increase nullity by one. A growing number of arbitrary switches can therefore destroy the present estimate unless separately controlled. Nothing in this proof by itself gives post-repair rank-light, rank equality, or exact source solving. A rank-light fiber quotient would merely permit the previously proved conditional raw recovery of the original hard source chart. No general NP inclusion. Independent mathematical audit requested.
