# B3 positive squared-correlation partial recovery at the improved exponential detection density
Status: PROVED information-theoretic partial recovery (a unit centered vector estimate, measured by expected squared correlation) for the original fixed-count binary planted model at m/n→c≥667/500=1.334. This is not exact labels, polynomial-time recovery, efficient search, or a full threshold characterization. Lower no-recovery density 1.198 from separate proof remains.

## 1. Exponential detection implies extensive observation KL in this model
Use original B3 p=13/25 fixed-count weighted IID unordered distinct triples. Let q=12/25, B=(q/p)^3=1728/2197. The preceding one-round orbit/leaf marginalization theorem gives, at c0=667/500, unnormalized typical-prior likelihood
 L_T(G)=E_prior[1_{T_n} ∏_e f_{j_e}]
with T_n={|̅sigma−p|≤n^-2/5}. Under true plant its logarithm per n is at least the positive certified gap g_*>1/4000 minus an arbitrarily small fixed error, with probability→1. This is the actual proved high-probability lower bound from the residual orbit and typical-mass proof, stronger than merely a consistent detector.
Work first under plant P_m^T with the same prior conditioned on T_n (nonempty high then automatic for large n). Its ordered-slot observation likelihood relative to uniform null is
 L_norm^T(G)= E_prior[1_{T_n}Z_sigma^(-m)∏_e f]/Pr_prior(T_n).
For typical arrays m log Z_sigma=o(1) uniformly, and Pr(T_n)→1. Thus multiplicative ratio L_norm^T/L_T =1+o(1) wherever nonzero, uniformly. Original plant and plant conditioned typical differ TV o(1). Therefore for every eta>0 the true P_m^T probability that log L_norm^T≥n(g_*−eta) tends1. Its negative log contribution to expectation is at most 1/e: for any nonnegative likelihood L against probability Q, ∫_{L<1}(−L log L)dQ≤1/e. Consequently
 liminf_n (1/n) D(P_m^T || P_{0,m}) ≥ g_*>1/4000.
The ordered list is only a convenient chain-rule representation; its posterior and likelihood are invariant under slot permutations, so the final estimator depends on the same unlabeled multiset with multiplicity.

## 2. Uniform predictive chi-square controlled by posterior overlap
Reveal slots one at a time only for this proof. Let pi_k be posterior on typical label arrays after first k slots. For each array let v_sigma=(sigma−̅sigma)/sqrt(n ̅sigma(1−̅sigma)) be its truly centered unit vector. Let r(sigma,tau)=<v_sigma,v_tau>. Define random PSD matrix
 M_k= E_{pi_k}[v_sigma v_sigma^T],
with trace1. The next-slot density given observed prefix, relative to a uniform unordered distinct triple e, is
 g_k(e)=E_{pi_k}[f_sigma(e)/Z_sigma].
Therefore E_uniform(g_k−1)^2=E_{pi_k⊗pi_k} K(sigma,tau), where
 K=B Cov_uniform(e)(∏ x_sigma(v),∏ x_tau(v))/(Z_sigma Z_tau),
 x_sigma(v)=(sigma_v−p)/sqrt(pq).
This is the same exact covariance formula used in RA7. Uniformly for typical arrays, K=B r^3+o(1). Indeed average of pointwise product x_sigma x_tau = r(1+o(1))+O(n^-4/5) from centered norm scaling; mean of each array O(n^-2/5). For a bounded array, distinct triple product mean differs from cube of its empirical mean by O(1/n) uniformly (or use the sharper cubic centered expansion). Apply to the pointwise product and individual arrays, take covariance, and divide by Z→1. Hence K≤B r²+o(1), uniformly including negative r∈[-1,1]. The error does not depend on k or the posterior since support remains inside T_n.
The conditional next-slot KL to uniform is bounded by its chi-square, using log z≤z−1:
 D(g_k||1)≤E_uniform(g_k−1)^2≤B E_{pi_k⊗pi_k}r²+o(1)=B||M_k||_F²+o(1).
This is an information upper bound, not a local algorithm or expansion assumption.

## 3. Chain rule and an explicit nonzero estimator correlation
Under the typical conditioned joint plant law, M_k=E[v_sigma v_sigma^T | first k slots] is a matrix-valued conditional-expectation martingale. By Jensen expected squared Frobenius norm nondecreasing in k. Chain rule for observation KL:
 D(P_m^T||P0,m)=∑_{k=0}^{m−1} E_{P_k^T} D(g_k||1)
             ≤m[B E||M_m||_F² +o(1)].
The null next slot is uniform independent of the prefix exactly, so all normalizations in chain rule are correct. Combining §1,
 liminf E||M_m||_F² ≥ (1/4000)/(c0 B)=2197/9220608 >1/5000.
Now choose a normalized eigenvector u(G) of M_m associated with largest eigenvalue, with deterministic tie rule. This may require intractable posterior computation, permitted for information-theoretic existence. Every v_sigma is centered, so M annihilates the all-ones vector and a nonzero top eigenvector is centered. Since M PSD and trace1, lambda_max(M)≥∑lambda_i²=||M||_F². Conditional expected squared correlation of u is exactly u^T M u=lambda_max(M). Hence mean squared correlation has liminf at least 2197/9220608 under typical plant. Restoring original prior loses only o(1) probability and this observable bounded1. 
If density c>c0, use uniformly subsampled floor(c0 n) slots ignoring the rest; conditional independent slots preserve original model and same guarantee. At c=c0 convergence in m/n applied directly. 
This provides a genuine partial-recovery upper density (nonvanishing squared overlap), not a guarantee of Hamming classification or sign orientation, not full labels and not efficient. A stronger positive correlation estimator, tight weak-recovery threshold, and polynomial methods are separate unresolved questions. It also identifies a general model-specific implication: any positive linear-rate observation KL gives nonzero information-theoretic squared overlap by the uniform predictive covariance calculation. Consistent testing with merely sublinear growing log likelihood would not suffice, so we explicitly use our proved exponential-rate likelihood bound.
