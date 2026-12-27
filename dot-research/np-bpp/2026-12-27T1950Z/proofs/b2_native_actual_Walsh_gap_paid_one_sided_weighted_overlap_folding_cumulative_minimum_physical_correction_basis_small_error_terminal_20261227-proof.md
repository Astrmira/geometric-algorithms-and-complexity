# Fixed-gap paid one-sided Walsh overlap folding
2026-12-27 | B4 | Pure mathematics | Deterministic conditional primal solver

The earlier exact weighted spectral folding tree required both sign sides to have enough cancellation, or a verified target-safe forcing rule. For a fixed positive gap source we can instead pay for our chosen sign, preserving a near comparator by a cumulative parity correction lemma. This proof requires only total measured pair overlap (and possibly the zero-orbit coefficient), and follows one deterministic branch. It is an independent weighted method, not the same as the high-additive-energy distinct-support theorem.

## 1. True physical defect, spectrum and weighted error budget

Let x range over the full physical Boolean truth cube, or an explicitly verified initial affine chart \(x=x_0+L t\) containing the threshold comparator in question. Let D count actual failing physical rows, each of proper OR3/NAE3 or smaller arity. Every counted row refers to original truth bits and literal signs. For an actual source exact YES target use r0=0 and count actual OR failures, unless a different target-preserving chart/objective is separately proved. Each actual bit participates in at most c counted rows (c=5 for proper exact5). Let R>r0 be the permitted fixed-gap acceptance defect threshold.

At any current chart, compute its exact Walsh expansion
\[
 D(t)=\mu+\sum_{u\in A}a_u\chi_u(t),\quad
 \chi_u(t)=(-1)^{u\cdot t},\quad a_u\ne0,\ u\ne0,
\]
where A now excludes zero. Let \(L_1=\sum_{u\in A}|a_u|\) and let the preferred evaluation be \(b_u=-\operatorname{sgn}(a_u)\). Then for every assignment,
\[
 D(t)=\mu-L_1+2\sum_{u:\chi_u(t)\ne b_u}|a_u|.
\]
For the current target allowance r define
\[
 E=(r-\mu+L_1)/2.
\]
The condition D<=r is exactly that the incorrect-preference coordinates have total weight at most E. If E<0, the chart contains no such word. These quantities use rational exact arithmetic: each original proper ternary indicator has coefficients in (1/8)Z, and this denominator bound survives arbitrary affine substitution/folding. Thus every actual nonzero coefficient has weight at least 1/8, not a heuristic precision cutoff.

## 2. Cumulative parity correction, including preconditioned physical charts

Fix any GF2 matrix H_k of k independent pins on the original free parameters of the initial verified chart, with assigned right-hand sides h_k. On the full cube the free parameters are the physical truth coordinates. Choose k linearly independent columns of H_k. Their k by k submatrix is invertible, hence for ANY original truth word x* one can solve the discrepancy h_k-H_k x* by changing a subset of these k actual bits. All but at most ck distinct counted physical rows stay unchanged. In particular if the original full cube contains a word of defect at most r0, the pinned chart contains a word with defect at most r0+ck. The pin signs may be chosen adaptively, even adversarially, and the unknown target need not lie in any selected branch.

For a preconditioned chart, write its actual truth tangent coordinates as the columns of L (or use any supplied and verified actual tangent generator list spanning the initial affine tangent, evaluating it by the original free parameter pins). Each actual tangent generator g_j is a physical truth mask. Let
\[
 w_j=|\{r:\text{actual counted row }r\text{ touches }\operatorname{supp}(g_j)\}|.
\]
These are mechanically measured from original physical row incidence; no bound on them follows from GF2 rank alone. Let the evaluation column of g_j under the cumulative independent pins be B_k(:,j), with \(\operatorname{rank}B_k=k\). For a basis of k such independent columns, any discrepancy is corrected by the resulting subset of physical tangent directions. Its physical row footprint is contained in the union of the basis's actual row footprints and in particular has size at most the sum of the selected weights.

Use the minimum-sum actual column basis cost
\[
 C_k=\min\{\sum_{j\in J}w_j: |J|=k,\ B_k(:,J)\text{ is invertible}\}.
\]
It is computed by sorting the nonnegative actual weights and greedily retaining linearly independent evaluation columns (ordinary minimum-weight linear matroid basis). Set C_0=0. For every cumulative bank of independent parity pins and arbitrary consistent assigned signs, the existence of an initial-chart comparator D<=r0 implies
\[
 \min_{\text{current pinned chart}}D\le r_k:=r_0+C_k .
\]
The physical correction is made once relative to the original chart and the entire cumulative bank. It is not an assumption that earlier corrected target words remain true or are available to the algorithm. An initial chart that excludes all threshold targets cannot use this implication. In particular an arbitrary hard-parity W-only selection requires a separately proved feasible threshold comparator.

The costs are monotone under adding an independent pin. B_{k+1} has B_k as its first k rows. Any optimal (k+1)-column basis projects to a full-rank k-row set, from which k independent columns can be chosen. Nonnegative weights give \(C_k\le C_{k+1}\). Conversely any old optimal basis remains independent in the enlarged row matrix and extends by one actual column, so
\[
 0\le\Delta C:=C_{k+1}-C_k\le \max_j w_j.
\]
In the full original physical cube retain its coordinate tangent basis, for which w_j<=c, so \(\Delta C\le c\). One may alternatively use the simpler allowance C_k=ck there. The exact measured minimum-sum evaluation-basis cost is independent of the newly assigned parity sign. When selecting a prospective new nonzero current parity z, lift it to the original free parameters with its offset by Gaussian elimination, append it to the existing original pins, and compute its prospective \(\Delta C_z\) before choosing either branch. Because z is nonzero on the current free tangent, this appended row is independent of the earlier original pins. No original variable or actual row is confused with a Fourier normal.

The directly measured union footprint can be smaller than its sum for a particular basis, and is a safe bound at that stage. The monotonicity assertion and the exact increment accounting in this proof specifically use minimum SUM cost (or the simple ck bound), not arbitrary changes of a basis's union cost.

## 3. Exact weighted folding identity and the inexpensive one-sided choice

In current free coordinates pick a nonzero z. Let a_z=0 when z is not in A. Excluding the zero orbit {0,z}, group the actual nonzero frequencies into disjoint pairs {u,u+z} whenever both are present. For such a pair let its weight be \(\min(|a_u|,|a_{u+z}|)\), and its preferred parity label be \(b_u b_{u+z}\in\{+1,-1\}\). Denote by C_+(z), C_-(z) the sums of these pair weights with the indicated labels. These C signs are local pair-collision weights, not the cumulative correction cost C_k. Write \(W_z=C_+(z)+C_-(z)\).

On the affine branch \(\chi_z=s\) (s=+1 or -1), the restricted pair coefficient merges with relative sign s, up to an overall representative sign irrelevant to its magnitude. If s equals the pair label the two coefficients reinforce; if s is opposite to the label their total magnitude decreases by twice their minimum weight. Unpaired coefficients stay unchanged and the old a_z moves to the constant. Consequently exactly,
\[
 \mu_s'=\mu+s a_z,\qquad
 L_{1,s}'=L_1-|a_z|-2C_{-s}(z).
\]
After the increased comparator allowance \(r_{k+1}=r_k+\Delta C_z\), the true spectral budget becomes
\[
 E_s'=E+\Delta C_z/2-\frac{|a_z|+s a_z}{2}-C_{-s}(z).
\]
Both branch slices are nonempty affine charts by z nonzero on the current free parameters. Recompute the true restricted normal coefficients after every fold, cancelling zero coefficients, so the formula is applied to the actual current spectrum.

Choose the branch maximizing the measured cancellation
\[
 G_s=\frac{|a_z|+s a_z}{2}+C_{-s}(z).
\]
The average over the two signs is \((|a_z|+W_z)/2\). Thus the one chosen branch guarantees
\[
 E'\le E-\frac{|a_z|+W_z-\Delta C_z}{2}.
\]
This uses TOTAL pair overlap, not the minimum of both directional label masses. The branch can be opposite to a hidden exact target because Section 2 supplies a corrected actual comparator with the increased allowance. That is the distinction from target-safe forced parities or the both-side contraction search.

All useful z are among the current nonzero actual frequencies and their nonzero pairwise differences. Hashing actual pairs computes W_z and both C weights exactly in polynomial time. For any prospective z obtain its actual original-pin correction increment by the basis algorithm above. There is no need to enumerate all exponential possible linear forms.

## 4. General measured one-chain progress theorem

Fix 0<eta<=1. At every positive-budget nonterminal, inspect the actual candidate z. If there is one with
\[
 |a_z|+W_z-\Delta C_z\ge 2\eta E,\qquad r_k+\Delta C_z\le R,
\]
take its best-cancellation sign and append the independent original pin. The spectral budget shrinks by factor at most 1-eta (eta=1 gives immediate nonpositive budget). If no such z exists, use another exact terminal or mark UNKNOWN. Negative E is an exact exclusion of the original threshold comparator when the correction hypotheses hold. For E=0 the desired labels must all be simultaneously attained, which is one Gaussian check. Small positive E also has an exact error-list terminal described below.

Starting r0<=R=O(m), with m actual counted rows, the constant and absolute coefficient sums are O(m), hence E_0=O(m); in fact summing the absolute coefficients of the expanded individual indicators gives a fixed constant times m. All chosen steps retain r_k<=R and the physically counted bounded-arity common denominator. For integer thresholds and integer correction cost, E lies in (1/16)Z, so there are at most O(eta^{-1} log(m+1)) positive-budget reducing steps before E reaches zero/negative or a chosen small terminal. This number is also the cumulative original independent parity rank (up to any separately verified initial pins already absorbed into the starting chart). Total work per step is polynomial in actual input size, including the prospective basis evaluations. The possible large cost of a prospective direction is measured before committing; no generic small correction increment is claimed in a restrictive chart.

At any reached chart, if its true allowance-feasibility D<=r_k is established by exact backfill, the result is a genuine original physical word of defect <=R. If an exact terminal proves no word in the chart satisfies the allowance, the original r0-comparator did not exist under the initial-chart and correction hypotheses. If the progress/terminal tests fail, there is no inferred NO.

## 5. Simpler bounded-occurrence full-cube rule and exact small-error terminal

In the original full cube with c>=1, the uniform bound \(\Delta C_z\le c\) gives a useful weaker condition. At budget \(E>c/\eta\), if some actual z satisfies
\[
 |a_z|+W_z\ge2\eta E,
\]
then the stronger-cancellation sign yields
\[
 E'\le E-\eta E+c/2\le(1-\eta/2)E.
\]
The weaker W_z-only inequality suffices as well. Only total overlap is needed; all of one sign may cancel while the other side is poor. Follow that one sign and never have to guess whether it respects the original true target.

At \(0\le E\le c/\eta\), every allowable word has at most \(\lfloor8E\rfloor\le \lfloor8c/\eta\rfloor\) incorrect preferred frequency coordinates, since each actual nonzero coefficient weight is at least 1/8. Enumerate ALL such subsets J of actual current nonzero coefficient normals with total weight <=E, assign the sign opposite to b_u on J and b_u elsewhere, and solve the resulting affine GF2 equations in the current free parameters. If feasible, Gaussian elimination gives an actual truth word; recompute its original physical defect and accept only if allowed. If all subsets fail, no current allowance-feasible word exists. This is an exact threshold-feasibility terminal, not necessarily the globally smallest defect over the original cube. It can also return the best weight among the enumerated subsets if desired. For zero budget only the empty subset is tested.

The terminal costs at most \((M+1)^{O(1+c/\eta)}\operatorname{poly}(N)\), where M=|A| is at most a constant times m. At each large-budget step we reduce E by at least factor 1-eta/2, hence the number of chosen independent original pins is O(eta^{-1}log(m+1)). Consequently
\[
 C_k\le ck=O(c\,\eta^{-1}\log(m+1)).
\]
For fixed c,eta this is a conditional deterministic polynomial primal solver; for eta=Omega(1/log N) it is conditional strict quasipolynomial (polynomially many actual per-step operations and terminal enumeration exponent O(log N)). The total paid perturbation is O(log N) or O(log²N) respectively, negligible against a fixed positive linear source gap as N grows with m=Theta(N). For arbitrary measured c,eta keep the explicit dependence. The algorithm may precheck r0 plus the displayed worst-case pin allowance against R, or simply enforce r_k<=R at each prospective step.

The same terminal may be used for the general weighted-basis method whenever E is measured small, with the explicit \((M+1)^{O(1+8E)}\) cost. Independently, small measured frequency rank or small evaluation-code excess admits the exact enumeration/syndrome terminals of the earlier spectral proof; none assumes favorable overlap.

## 6. Scope and comparison

This is a deterministic paid one-sided construction on an actual physical bounded-occurrence defect. In a fixed-gap YES/NO source, a verified physical word below the stipulated NO threshold certifies YES. If every YES in a specified family satisfies the measured one-chain progress condition down to its exact small-error terminal, and the cumulative paid bound is below the fixed gap, the procedure with rejection of UNKNOWN is a correct promise distinguisher for that family. This theorem does not establish that favorable condition on all original SAT, all Petrank or alternative compiler images, all hard W-only charts, or all high-girth B2.

Unlike the separate high-additive-energy single-popular-direction theorem, this argument contracts weighted ERROR budget rather than unweighted frequency support; it may work even if the high-energy support statistic fails. Unlike the earlier both-side overlap tree, the stronger sign is always enough if the measured total cancellation exceeds its physical correction price. No hidden target sign, stock-specific tuning, probability of a correct branch or generic low overlap distortion is assumed. In particular a low measured overlap or expensive affine tangent correction is an explicit barrier for this particular rule, not a source impossibility or general algorithm lower bound.
