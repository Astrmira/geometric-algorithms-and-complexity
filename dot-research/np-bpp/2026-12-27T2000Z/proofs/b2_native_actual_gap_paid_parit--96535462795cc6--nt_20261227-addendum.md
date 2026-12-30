# Gap-paid parity correction via a fractional column-matroid base and a minimax physical witness LP
2026-12-27 | B4 | Pure mathematics | Strengthening of the paid one-sided spectral folding theorem

The original correction lemma chooses an independent physical column basis for accumulated parity pins and pays its row footprint. This addendum combines the exact column matroid, a fractional signed-literal witness polytope, and an existential correction distribution. It gives a polynomially measurable (often smaller) worst-comparator allowance; no actual unknown target, basis sampling, or target-solving oracle is required.

## 1. Domain and actual physical signed witness polytope

Let a proper bounded-arity source consist of actual signed OR clauses r on actual Boolean truth bits x_v. Rows may carry nonnegative integer weights lambda_r if desired (the main application is unit physical rows). Let D(x) be the actual total weight of originally failing clauses. For each actual literal incidence (r,v), let its positive/negative sign be the one in the original input. The proof applies to any actual truth word x*, not only an exact word.

For the actual full truth cube define a fractional auxiliary truth phase q_v∈[0,1] for every physical variable, and a fractional witness allocation \(a_{rv}\ge0\) on each actual literal incidence, with constraints
\[
 \sum_{v\in r}a_{rv}\le\lambda_r,\qquad
 a_{rv}\le
 \begin{cases}
 \lambda_r q_v &\text{positive literal},\\
 \lambda_r(1-q_v)&\text{negative literal}.
 \end{cases}
\]
Call this nonempty bounded rational polytope \(\mathcal W\). The q variables are auxiliary variables of an upper-bounding optimization, not asserted true target marginals. For any actual truth word x*, choose q=x*, and for each of its satisfied physical rows assign all lambda_r to an arbitrary one of its ACTUAL TRUE literals; assign zero to every failing row. This is a point of \(\mathcal W\). Thus \(\mathcal W\) contains at least one genuine witness assignment of every actual word, without imposing exact satisfaction of all rows on the relaxation.

Put \(d_v(a)=\sum_{r\ni v}a_{rv}\). With \(P_v=\sum_{r\ni v,\,+}\lambda_r\), \(N_v=\sum_{r\ni v,\,-}\lambda_r\), we always have
\[
 0\le d_v(a)\le P_vq_v+N_v(1-q_v)\le c_v:=\max(P_v,N_v).
\]
Also \(\sum_vd_v(a)\le m_w:=\sum_r\lambda_r\). For unit balanced proper exact5 instances, c_v=3 for all v (or <=3 if lower-degree rows are retained), whereas total signed occurrence degree is 5. This distinction matters: to turn an oldgood OR row into a bad row one must destroy an originally TRUE literal witness. A changed false literal cannot cause its failure.

One simpler upper bound, not using coherent phase variables, uses any nonnegative allocation a with each row sum <=lambda_r. For a given nonnegative physical inclusion vector p it yields \(\sum_r\lambda_r \max_{v\in r}p_v\). The new \(\mathcal W\) is a subset of this relaxation and can be strictly more informative. We need neither a true assignment solver nor a test of which witnesses actually occur in any exact target.

## 2. Exact cumulative parity bank and fractional base

In the original full truth cube, let H_k be a bank of k independent actual GF2 parity constraints, with arbitrary consistent right hand side h_k. These are the cumulative constraints, lifted back from current free parameter coordinates as in the paid spectral folding theorem; independence means \(\operatorname{rank}H_k=k\), not merely that k labels were inspected.

The column matroid on the actual truth bits has bases \(J\subseteq[n]\) of size k for which H_k(:,J) is invertible. Denote its actual base polytope by
\[
 \mathcal P_k=\operatorname{conv}\{\mathbf1_J:J\text{ an actual column basis}\}.
\]
It consists precisely of those p satisfying
\[
 p\ge0,\quad p([n])=k,\quad
 p(S)\le\operatorname{rank}_{\mathbb F_2}H_k(:,S)
 \quad\text{for all }S\subseteq[n].
\]
For completeness, the rank constraints are valid for every basis indicator. Conversely, they give the same maximum of every linear functional as the basis convex hull. Sort the functional coefficients in decreasing order. Its value is a multiple of p([n]) plus a sum of nonnegative successive coefficient gaps times p of successive prefixes. The rank bounds replace each prefix sum by its rank; the greedy column basis reaches these ranks on every prefix, by keeping a column when it increases their rank. The last coefficient may be negative, but its contribution is fixed by p([n])=k. Thus every separating linear functional attains its polytope maximum at a basis indicator, proving the characterization.

For any p∈\(\mathcal P_k\), there exists a distribution on actual column bases with inclusion marginals p by the definition of convex hull. This is an existential distribution used for a comparator; we never need to sample it as part of the primal solver. In particular no unproved negative association or independence of the chosen basis columns is invoked.

## 3. Actual minimax correction allowance

Define the measured rational value
\[
 \Gamma_k=\min_{p\in\mathcal P_k}\ 
          \max_{(q,a)\in\mathcal W}
              \sum_v p_v\,d_v(a).
\]
The minimization is over the actual column matroid, and the inner maximization is over the polynomial-size actual signed witness polytope. The objective is nonnegative and both domains are compact. Equivalently we may minimize the convex piecewise-linear upper bound on physical witness harm over p. Set the integer allowance \(C_k=\lfloor\Gamma_k\rfloor\).

**Correction lemma.** For ANY original actual truth word x*, there is a word x' with H_k x'=h_k and
\[
 D(x')\le D(x^*)+C_k.
\]

Proof. Take an optimal marginal vector p and any distribution on actual bases with these marginals. Fix the unknown x* for purposes of the proof. For each basis J solve H_k(:,J) e_J=h_k-H_kx* over GF2, and flip precisely its nonzero discrepancy coordinates, a subset of J. This is well-defined for every J and gives a word in the desired affine slice. For every originally satisfied actual row choose one actual true literal witness in x*. If that row becomes false under the correction, its chosen witness bit must have been flipped, hence must belong to J. This implication is true even if several other literals flip and even if a formerly false row gets repaired. Thus its weighted probability of loss is at most its weight times the marginal p of its chosen witness. Sum this bound over originally good rows:
\[
 \mathbb E D(x')-D(x^*)
 \le \sum_v p_v\,d_v(a^*)
 \le \max_{\mathcal W}\sum_vp_vd_v(a)
 =\Gamma_k,
\]
where a* is the actual witness allocation constructed in Section 1. Some basis correction has integer defect at most \(D(x^*)+\lfloor\Gamma_k\rfloor\), proving the lemma. The proof upper-bounds the loss of an UNKNOWN comparator; it does not identify its truth witnesses or produce it without a chart solver.

In particular an initial exact source YES has a word with D<=C_k in ANY selected cumulative rank-k parity slice. An initial target D<=r0 has a word with D<=r0+C_k. This is stronger than a sum of all incident row footprints.

## 4. Exact mechanical LP and bit complexity

Although the minimax display has a bilinear objective, it is solved by one exact rational LP with polynomial-size witness dual and standard matroid rank-polytope separation.

Write \(\mathcal W=\{y\ge0:My\le b\}\), including the phase upper bounds, all actual witness capacities and row sums. The coefficients are literal-incidence data and row weights with polynomial bit lengths. The inner objective is \(c(p)^Ty\), where c(p) is linear in the actual marginals (coefficient p_v on a_{rv}, zero on q_v). Strong LP duality applies because \(\mathcal W\) is nonempty and bounded. Thus the inner maximum equals
\[
 \min_{\xi\ge0}\{b^T\xi: M^T\xi\ge c(p)\}.
\]
Consequently \(\Gamma_k\) is the exact optimum of the single LP
\[
 \min b^T\xi,\qquad
 p\in\mathcal P_k,\quad \xi\ge0,\quad
 M^T\xi\ge c(p).
\]
The added dual dimension and its explicit inequalities are polynomial in actual row incidence. Separate the only implicit family, the matroid rank inequalities, by minimizing the submodular function \(f(S)=\operatorname{rank}_{\mathbb F_2}H_k(:,S)-p(S)\) using standard polynomial-time submodular minimization, with actual Gaussian rank and exact rational weights. If its minimum is negative, its actual S gives a violated inequality; if not, all rank inequalities hold (also explicitly verify p>=0 and p([n])=k). Alternatively the linear functional optimization oracle of the previous section is exact greedy, and the usual optimization/separation equivalence supplies the needed matroid polytope oracle.

Standard exact rational linear programming with this separation oracle yields the optimum and optimal p with polynomial bit complexity. To make the bit claim precise, all rank inequalities have 0/1 coefficients and integer RHS bounded by k; all explicit dual inequalities have polynomial bit-length coefficients. In the total polynomial-dimensional LP, any required rational vertex is determined by a polynomially sized linearly independent subset, hence has polynomial bit length by determinant bounds. The nonnegative dual region has no lineality together with the bounded base polytope, and an attained finite optimum can be taken at a vertex (one may enlarge to a rigorously adequate rational box using that determinant bound). The standard exact rational optimization via separation therefore applies, not a numerical near-solution or arbitrary SDP oracle. For unit rows all witness coefficients are small integers.

The output needed by the paid folding method is only the exact scalar C_k, computed from this LP; no decomposition into actual bases is algorithmically required. The existence of that decomposition was proved from the column matroid.

## 5. Monotone correction increments and uniform density

Suppose H_{k+1} appends one independent parity to H_k. Its right hand side may be chosen later; the two column matroids and all costs depend only on the parity normals.

First fix any distribution on (k+1)-column bases attaining some p'. The restriction of each enlarged basis to the old k-row matrix has rank k, so select from it a k-column old basis by greedy Gaussian elimination. This gives a distribution on old bases with marginals p<=p' coordinatewise. Every d_v(a)>=0, so the inner worst-harm value is monotone coordinatewise. Minimizing over p' proves \(\Gamma_k\le\Gamma_{k+1}\).

Conversely take a minimizing old marginal distribution. Every old basis stays column-independent in the enlarged row matrix and extends to an enlarged basis by one actual column. Choose any such extension for each actual old basis, independently of any comparator. The increase of its marginal vector is nonnegative and has total mass one. Therefore for every (q,a)∈\(\mathcal W\), the increase in cost is at most \(c_{\max}=\max_v c_v\). Maximizing then minimizing yields
\[
 0\le\Gamma_{k+1}-\Gamma_k\le c_{\max},\qquad
 0\le C_{k+1}-C_k\le c_{\max}
\]
for integer weights (floor preserves this inequality with integer c_max). On balanced proper exact5 unit sources c_max=3, improving the elementary full footprint bound of 5. In fact \(\Gamma_k\le\min_{J\text{ basis}}\sum_{v\in J}c_v\), since the point mass at any basis is allowed. This deterministic signed occurrence bound also holds without the fractional LP.

A stronger geometric condition is that the actual column matroid is uniformly dense at its current rank, namely
\[
 \operatorname{rank}H_k(:,S)\ge k|S|/n
 \quad\text{for every }S\subseteq[n].
\]
It is a measured condition, checked by the same SFM rank-polytope separation on p_v=k/n. If it holds, the uniform inclusion marginals p=k/n are feasible. Since every witness allocation has total mass <=m_w, this gives
\[
 \Gamma_k\le m_w k/n .
\]
For unit proper exact5, m=5n/3, so \(C_k\le\lfloor5k/3\rfloor\). No uniform density of actual parity banks is assumed. For example a few selected independent coordinate pins can create many loops and violate it; the full minimax LP still applies.

These inequalities are cumulative, for arbitrary adaptive parity signs and normals. The desired total near-defect comparison is obtained by a SINGLE correction relative to the original truth word, not a sum of assumed actual iterative repairs. The costs remain monotone with all prospective independent normal additions, which is exactly the requirement in paid spectral folding.

## 6. Verified initial affine chart and actual tangent generators

The same method extends to a genuine initial affine truth chart \(x=x_0+L t\) with a supplied verified spanning list of actual truth tangent masks g_j in its tangent. The starting comparator must lie in this chart. Evaluate each tangent generator under the cumulative free-parameter pins to form the actual k-row evaluation columns B_k(:,j), spanning GF2^k. Use their column matroid with marginal vector p_j. The discrepancy is corrected by xor of some selected generator masks in an independent actual basis, so it stays within the initial chart.

For fixed witness allocation define
\[
 d_j(a)=\sum_{v\in\operatorname{supp}g_j}d_v(a).
\]
If a given original true witness is flipped by the final xor correction, at least one selected generator containing its actual bit was used, and hence was in the chosen basis. A union bound and the same expectation argument show expected loss <=\(\sum_jp_jd_j(a^*)\). Therefore the allowance
\[
 \Gamma_k^{\rm tangent}
 =\min_{p\in\mathcal P(B_k)}\max_{(q,a)\in\mathcal W}
    \sum_j p_jd_j(a)
\]
is valid, computed by the same polynomial rational LP using its actual generator incidence masks. The coefficient on an actual a_{rv} is now \(\sum_{j:v\in\operatorname{supp}g_j}p_j\), still linear. Since each row allocation sum is at most its weight,
\[
 d_j(a)\le w_j=\sum_{r:\,r\text{ touches }\operatorname{supp}g_j}\lambda_r.
\]
Thus the same monotonicity proof applies, with increment at most \(\max_j w_j\), and the new optimum is at most the earlier minimum-sum actual row-footprint basis bound. Large tangent masks can still be expensive. A chart not containing the needed comparator cannot invoke this theorem.

The union bound can overpay a physical witness touched by several generators, but never underpays it. No independence of generator selections or of their literal effects is assumed.

## 7. Substitution into the one-sided paid spectral folding theorem

At each prospective independent new parity z (lifted to the original chart), compute the new exact LP value and use the integer allowance \(r_k=r_0+C_k\) with \(\Delta C_z=C_{k+1}(z)-C_k\). The sign choice does not affect any of these costs. All hypotheses of the exact weighted folding identity remain the same:
\[
 E_s'= E+\Delta C_z/2-(|a_z|+s a_z)/2-C_{-s}(z).
\]
Here C_{-s}(z) denotes the earlier actual opposite-label frequency pair weight; it is unrelated to the cumulative correction value C_k. Choosing the stronger actual cancellation sign guarantees
\[
 E'\le E-(|a_z|+W_z-\Delta C_z)/2 .
\]
Thus any measured overlap condition with the new LP increment certifies the previous true near-comparator contraction. In the simpler full cube rule replace the occurrence sensitivity 5 by 3 for balanced exact5. If the selected cumulative bank happens to be uniformly dense, use its stronger actual verified total allowance <=5k/3 instead of a row-touch allowance. The standard small-error terminal and physical original row verification are unchanged.

The theorem is an exact comparator guarantee from a joint convex/matroid construction, not a new general low-error source primal solver by itself. The actual Walsh progress may fail, the tangent generators may have large physical supports, or an initial restrictive chart may exclude the required comparator. No generic small correction allowance beyond the stated occurrence and measured rank conditions is claimed.
