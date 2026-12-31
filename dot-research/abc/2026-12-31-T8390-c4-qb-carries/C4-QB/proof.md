# Thermodynamic pressure for correlated no-carry digit samples

**Theorem.** Let a finite integer digit alphabet \(D\subset\{0,\ldots,M\}\), \(|D|\ge2\), use integer base \(b>2M+1\). The digit sequence law need not be iid. Assume full cylinder support and a uniform quasi-Bernoulli constant \(C\ge1\):
\[
 C^{-1}p_u p_v\le p_{uv}\le C p_u p_v
\]
for all finite digit words \(u,v\), where \(p_u\) is the cylinder mass of prefix u. This includes every stationary finite-state Markov process on D with all transitions and stationary weights positive. Embed the random digit expansion into a sufficiently short arc of the circle and sample n independent such infinite sequences (the independence is between observations, not within their digit sequences).

For sum-word \(\mathbf s\in (D+D)^k\), define the weighted representation value
\[
 W_k(\mathbf s)=\sum_{u+v=\mathbf s}(p_u p_v)^3,
 \quad Z_k(q)=\sum_{\mathbf s} W_k(\mathbf s)^q,\quad
 \mathcal P(q)=\lim_{k\to\infty}\frac1k\log Z_k(q).
\]
Here the sums are coordinatewise, with no carries. The pressure exists, is continuous strictly decreasing on \(q\ge0\), and has a unique zero \(q_*\in[1/6,1/3]\). Let \(E(P_n)\) be the minimal number of actual SPD ellipse shapes to select every unordered pair strictly. Then
\[
 E(P_n)=n^{6q_*+o(1)}
 \quad\text{in probability and expectation}.
\]
For iid digits this reduces to the single-letter weighted pressure formula already proved in c4_cantor_pressure_palette_final/weighted-pressure.md. The shape ratios are entirely unrestricted for the lower, and may use one fixed nonround ratio for the upper. This advances the earlier broad C1 thermodynamic conjecture to all full-support quasi-Bernoulli no-carry laws; arithmetic carries and more general multifractal processes remain open.

## 1. Cylinder decay and almost-additive pressure

Full support and quasi-Bernoulli give each conditional next-digit probability at least \(C^{-1}p_a>0\), for every prefix and single digit a. Hence each next-digit probability is at most \(\rho<1\) uniformly, by subtracting the lower bounds of other digits. Similarly all are at least a fixed \(\delta>0\). Adjust constants for first digits if necessary; we may use \(\delta^k\le p_u\le\rho^k\) for length k words. Thus the sequence law is nonatomic and prefix cells shrink to distinct sample points almost surely.

For lengths k,l, the no-carry representation matching and the quasi-Bernoulli bounds give
\[
 C^{-6} W_k(\mathbf s)W_l(\mathbf t)
 \le W_{k+l}(\mathbf s\mathbf t)
 \le C^6 W_k(\mathbf s)W_l(\mathbf t).
\]
Indeed concatenating each ordered pair representation is a bijection onto the longer representations, and \((p_{uv}p_{u'v'})^3\) changes by at most the displayed factors. Raising to \(q\ge0\) and summing gives
\[
 |\log Z_{k+l}(q)-\log Z_k(q)-\log Z_l(q)|\le 6q\log C.
\]
An almost-additive sequence with bounded defect K has a limiting normalized value P and satisfies \(|\log Z_k-kP|\le K\): adding/subtracting K gives respectively subadditive and superadditive sequences, whose normalized limits agree by Fekete, and evaluating multiples of k gives the bound. Thus the pressure exists with
\[
 |\log Z_k(q)-k\mathcal P(q)|\le 6q\log C.        \tag{1}
\]
Every sum word has at least one representation, so \(W_k(\mathbf s)\ge\delta^{6k}\). Also
\[
 W_k(\mathbf s)\le \max_{u,v}(p_up_v)^2\sum_{u,v}p_u p_v
 \le \rho^{4k}.
\]
For \(q'>q\), multiplying each term by \(W_k^{q'-q}\) and taking normalized logarithms proves
\[
 6(q'-q)\log\delta\le\mathcal P(q')-\mathcal P(q)
 \le4(q'-q)\log\rho<0;
\]
in particular continuity and strict decrease. At \(q=0\) we have \(\mathcal P(0)=\log|D+D|>0\). At \(q=1/6\), every diagonal prefix pair contributes \(p_u^6\) to its own distinct sum word \(2u\); hence \(Z_k(1/6)\ge\sum_u p_u=1\). At \(q=1/3\), taking the cube root of each sum of cubes of nonnegative pair masses is bounded by the sum of those pair masses, so \(Z_k(1/3)\le\sum_{u,v}p_u p_v=1\). Thus the unique zero lies in the stated interval.

## 2. Uniform hierarchy upper at the pressure zero

The geometric prefix hierarchy from c4_cantor_pressure_palette_final/proof.md applies unchanged to a nonuniform correlated law, because prefix intervals and their no-carry sums still have separated geometry. At level k call a cell active if it contains at least three observations. If the count of distinct represented sums of active cells is \(W_k^{\rm act}\), counting same-cell diagonal pairs too, the deterministic inequality is
\[
 E(P)\le C_b(1+\sum_k W_k^{\rm act}).
\]
Briefly, for each sample point take the least prefix level where its cell has at most two points. At least one cyclic adjacent gap then exits that cell and has length at least a constant times its mesh. For a pair, the coarser such level supplies a one-sided interval of allowable summed Voronoi angle, by the previously proved circular exact criterion. The two parent cells are active. A constant-sized local grid around their sum-prefix cell hits all these intervals, using any one chosen nonround aspect.

For distinct cells u,v, joint activity probability is at most \(C'n^6(p_up_v)^3\) by distinct observation-index union. Thus the chance sum string s has a representation by distinct active cells is at most \(\min(1,C'n^6W_k(\mathbf s))\). At \(q_*\), \(\min(1,z)\le z^{q_*}\) gives total expected distinct represented count at level k bounded by
\[
 C'' n^{6q_*} Z_k(q_*)=O(n^{6q_*})
\]
uniformly by (1). Diagonal cell contributions are at most n per level. Only \(O(\log n)\) levels are needed in mean: at finer levels the expected active-cell count is at most \(Cn^3\sum p_u^3\le Cn^3\rho^{2k}\), and the expected distinct-cell-pair activity count at most \(Cn^6(\sum p_u^3)^2\le Cn^6\rho^{4k}\). These tails sum negligibly beyond a sufficiently large multiple of \(\log n\). As \(6q_*\ge1\), the mean upper is \(O(n^{6q_*}\log n)\). Markov gives the asserted exponent upper with high probability.

## 3. Long-block tilt attains the pressure exponent under true correlated sampling

Fix a block length L. Regard length-L words as one integer digit in base \(b^L\); their maximum digit is at most \(M(b^L-1)/(b-1)<(b^L-1)/2\), so the two-term block sum has no carry. Assign each block its actual cylinder mass \(p_u\). The auxiliary iid block pressure root \(q_L\) is uniquely defined by \(Z_L(q_L)=1\), as in the weighted Bernoulli theorem. It lies in \((1/6,1/3)\). Equation (1) shows \(|\mathcal P(q_L)|\le6q_L\log C/L\), hence by the pressure slope bound \(q_L\to q_*\).

For this finite block alphabet take the Gibbs-tilted sum distribution \(\pi_s=W_L(s)^{q_L}\) and conditional ordered pair representation probability \(\rho_{u,v\mid s}=(p_u p_v)^3/W_L(s)\). The joint block pair distribution \(\theta\) is strictly positive and symmetric. Let
\[
 P_L=-\sum\theta_{u,v}\log p_u=-\sum\theta_{u,v}\log p_v,\quad
 H_c=H(u,v\mid s),\quad H_\pi=H(s),\quad
 A_L=\frac6{6P_L-H_c}.
\]
Using the explicit Gibbs weights, \(A_LH_\pi=6q_L\). Also \(H_c>0\), because some sum has a pair and its swapped representation. The other block is determined from the first block and its sum, so
\(H_c=H(u\mid s)\le H(u)\le P_L\);
the final inequality is nonnegative relative entropy against the actual block masses. From cylinder decay, \(P_L\ge L|\log\rho|\). Consequently
\[
 A_L\le6/(5L|\log\rho|)=O(1/L).                 \tag{2}
\]

Choose a small fixed \(\epsilon_0>0\). Use \(a=(1-\epsilon_0)A_L\) and take \(k=\lfloor a\log n\rfloor\) blocks. Approximate the joint block-pair distribution \(\theta\) by integer type counts at length k, and its sum marginal accordingly. For each sum string with this type, the specified representation class contains \(\exp(k H_c-O(\log k))\) ordered block-prefix pairs, by conditional type-class counting. All use distinct cells because the target type is positive on off-diagonal pairs, hence sufficiently large k has some off-diagonal positions in every such representation. Unordered representations form a matching (each prefix determines its sum complement), losing at most a factor two. For every such pair the products of **auxiliary iid block masses** of each whole k-block prefix are \(\exp(-kP_L+O(1))\) by type marginals.

The real quasi-Bernoulli law differs from a product of block masses by at most a factor \(C^{k-1}\) in either direction, via iterated concatenation inequality. In particular the actual real cell mass is at least \(\exp(-k(P_L+\log C)-O(1))\) for every cell used in the selected type comparisons. Poissonize the n observations at mean n/2. Disjoint real prefix counts are independent even though the digits within each observation may be correlated. Here declare activity as **at least three observations**, not exactly three; this event is monotone in the Poisson mean and its probability is bounded below by \(c\min(1,\lambda^3)\) for \(\lambda>0\). With real mean at least
\(\lambda_0=\Theta(n \exp(-k(P_L+\log C)))\),
each matching edge (two cells) has independent activity probability at least \(c'\min(1,\lambda_0^6)\).

If \(\lambda_0\) is bounded below, the number of matching edges itself increases to infinity (H_c>0). If \(\lambda_0\to0\), the mean number of active matching edges is at least
\[
 n^6 \exp(k(H_c-6(P_L+\log C))-O(\log k))
 =n^{6\epsilon_0-6a\log C-o(1)} .
\]
For fixed \(\epsilon_0\), take L sufficiently large; (2) makes \(a\log C=O(1/L)\), so this exponent is positive. In both cases the probability that the matching has no active edge tends to zero, uniformly over the sum strings of the designated type (independence of the disjoint cells). The number of those strings is
\[
 \exp(kH_\pi-O(\log k))
 =n^{(1-\epsilon_0)\,6q_L-o(1)}.
\]
Their expected unrepresented fraction tends to zero, hence with high probability at least half are represented. For each choose an active matched distinct cell pair; in each cell choose a middle observation with immediate neighbors in the same cell, possible whenever occupancy ≥3. Its open angular Voronoi interval is contained in the cell. The exact circular physical criterion requires the shape double-axis direction in the appropriate sum-prefix interval. Different represented sum strings have disjoint intervals by no-carry separation, so each actual shape hits at most one of these demands.

Couple the Poisson sample size of mean n/2 to iid size n via one infinite sequence and monotonicity on adding points. For any prescribed exponent slack, first choose \(\epsilon_0\) small and then L large so \((1-\epsilon_0)6q_L>6q_*-\text{slack}\) and the activity divergence condition above holds. Thus the lower exponent in probability and mean is at least \(6q_*\), completing the proof.

## Interpretation

The true pressure can detect long-range correlations, not only one-letter representation multiplicities. This gives a thermodynamic quantity, a limit over blocks rather than a finite digit histogram, whose critical zero determines the geometric ellipse-palette exponent. No assertion is made that an arbitrary Markov law with zero transitions, a non-quasi-Bernoulli measure, an overlapping code, or any carry-containing digit sum satisfies this exponent formula.