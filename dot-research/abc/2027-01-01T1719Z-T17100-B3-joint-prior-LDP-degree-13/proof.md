# B3 — full joint degree-conditioning prior LDP, first-order distortion, and exact critical degree 13 in the mean-four two-degree family

This answers a different question from conditional detection thresholds: how the hidden prior itself changes when one conditions the **original joint** planted fixed-count distinct-slot experiment on an exact degree vector. The original prior is iid Bernoulli(p), p=13/25, q=12/25, conditional on at least one high label. Each unordered slot is a triple of distinct named vertices, conditionally independent before imposing degrees, with raw planting weight \(f_j=1-(-q/p)^j\) for j high labels. Multiplicities across slots are allowed. The null is uniform on each distinct triple. No worst-case, reduction, algorithmic detection, or complexity-class conclusion is asserted.

Let nonnegative integer degrees d_i be bounded by some fixed K, with empirical degree frequencies \(\pi_{n,d}\to\pi_d\), mean \(\bar d_n\to\bar d>0\), and total \(D_n=\sum d_i\) divisible by three. Use \(m=D_n/3\) slots. For each positive limiting degree-class mass \(\pi_d>0\), let \(x_d\) be that class's fraction of high labels. Define
\[
c=\bar d/3,\qquad
\theta(x)=\sum_d\pi_d x_d,\qquad
t(x)=\frac{\sum_d d\,\pi_d x_d}{\bar d},\qquad
J_\pi(x)=\sum_d\pi_d D_{\rm Ber}(x_d\Vert p),\qquad
g(u)=1+((u-p)/p)^3 .
\]
Write \(Q_t(j)=\binom3j t^j(1-t)^{3-j}\) and
\[
\psi(t)=\max_{\substack{V_0=0,\ V_j\ge0,\ \sum V_j=1\\ \sum jV_j=3t}}
\left\{\sum_{j=1}^3 V_j\log f_j-D(V\Vert Q_t)\right\}.
\]
Set \(\psi(t)=-\infty\) for \(t<1/3\); terms at t=1 use their usual continuous convention on the supported counts. Define the potential
\[
F_\pi(x)=-J_\pi(x)+c\{\psi(t(x))-\log g(\theta(x))\}
\]
on the feasible domain t≥1/3, and −infty elsewhere.

**Theorem 1 (complete joint degree-conditioned prior LDP).** The vector of high fractions in all positive-frequency classes satisfies the large-deviation principle at speed n, under the original joint planted law conditioned on the prescribed degrees, with good rate function
\[
I_\pi(x)=\max_{y\in[0,1]^{\operatorname{supp}\pi}}F_\pi(y)-F_\pi(x).
\]
The same LDP holds if additionally requiring a simple hypergraph. This is not the per-truth conditioning law, which by definition retains its label prior. The exact \(g(\theta)\) factor in the potential is indispensable: using only the weighted mark-total exponent would miss the bias entirely.

**Theorem 2 (a first-order mechanism).** The homogeneous-label point x_d=p has F=0 and is always a uniformly strict local maximum in the weighted squared distance \(e=\sum_d\pi_d(x_d-p)^2\). More precisely for all degree laws bounded by K and mean \(\bar d\) bounded away from zero there is a fixed positive neighborhood (in e) on which F≤−e. Hence any competing nontrivial global maximizing prior is separated from the iid mean vector by a positive distance, uniformly in this degree-law class. In particular prior distortion cannot emerge by a nonzero maximizing vector continuously drifting out of p. This is a statement about the potential and large deviations, not assumed differentiability of a physical free energy or uniqueness of competing maxima.

**Theorem 3 (sharp integer prior-distortion transition).** In the family with degrees 3 and K of proportions \(1-1/(K-3)\) and \(1/(K-3)\), respectively, for fixed integers K≥5 and mean degree exactly four:
* At every K≤12, the joint degree-conditioned prior and the original iid label prior differ by o(1) in total variation (including after internal distinctness and simplicity).
* At every K≥13 the joint degree-conditioned prior is exponentially tilted away from p: for some epsilon_K>0 its weighted distance e from p exceeds epsilon_K with probability 1−o(1). The corresponding prior TV from iid tends to one.

For K=4 the ordinary constant-degree result already gives the first behavior. The transition at 13 concerns the **prior**, not a general detection threshold. Earlier independent results give actual detection/non-detection examples under particular degree laws; no identification of these transitions is claimed.

## 1. Derivation of the entire prior potential

As established in the preceding regular and heterogeneous degree packets, in the relaxed model permitting repeated names in an ordered slot the null, conditioned on the degrees, is the uniform multiset word law (d_i copies of each vertex). For a fixed label array with unweighted high fraction theta_n and weighted high fraction t_n, its mark pattern in that word is exactly a sequence of iid binary marks of mean t_n conditioned on total high mark count D_n t_n. Consequently the raw degree-word planting normalizer is
\[
Z_{\rm deg}(\sigma)=
 \frac{\mathbf E_{Q_{t_n}^{\otimes m}}[\prod_{\ell=1}^m f_{j_\ell}\,\mathbf 1_{\sum j_\ell=D_n t_n}]}
 {\Pr_{Q_{t_n}^{\otimes m}}(\sum j_\ell=D_n t_n)} .
\]
Here the null denominator is a binomial probability at its own integer mean, at least c'/sqrt n uniformly by Stirling, with degenerate endpoints interpreted as one. The original relaxed iid-slot weight normalizer is \(g(\theta_n)^m\), since the original draw positions are uniform *names*, not degree stubs. Thus the ratio of the per-truth probability of the degree event to the null probability of the same event is exactly \(Z_{\rm deg}(\sigma)/g(\theta_n)^m\). This uses the original per-truth normalizer before imposing degrees. It is not simply a conditional tilt at t_n with an unchanged prior.

If t_n<1/3, the numerator is zero because no slot of type zero is allowed by f_0=0. For t_n≥1/3, the numerator is a finite sum over the multinomial types \(V\) of the slot-count law, with integer counts and total high count exactly \(D_n t_n\). Each admissible type contributes
\[
\exp\{m[\sum_j V_j\log f_j-D(V\Vert Q_{t_n})]+O(\log n)\},
\]
using uniform multinomial type upper and lower bounds (zero-probability types contribute nothing). There are at most \((m+1)^4\) types. Hence the degree normalizer is at most poly(n) exp(m ψ(t_n)). For t_n converging to an interior t∈(1/3,1), the exponent is also asymptotically attained. Choose an admissible vector arbitrarily close to the maximizing vector with all of V_1,V_2,V_3 positive (the constrained feasible line contains interior points). Round its counts to nearby integers satisfying the exact total m and total highs D_n t_n; adjust the rounded counts by o(n) (indeed O(1) after continuously adjusting the mean to 3t_n). For example choose the count of type three near its target; the counts of types two and one are then determined by two integer equations and remain nonnegative for interior targets. The lower type bound now gives the desired exponent.

The function ψ is continuous on [1/3,1]. In the interior it is the maximum of a continuous expression on a compact one-dimensional feasible set, which varies continuously by mixing with the endpoint count types to adjust the mean. At t↓1/3 all feasible V tend to the mass at type1; the objective tends to \(\ln(Q_{1/3}(1)f_1)\). At t↑1, V_1+V_2≤3(1−t) while V_3→1, so even the terms containing \(\ln(1-t)\) vanish because their coefficients are O(1−t); ψ→ln f_3. The prior potential is therefore continuous on the compact feasible set, and extends as an upper-semicontinuous function by −infty elsewhere. On that set theta is bounded away from zero because \(t\le K\theta/\bar d\), so g(theta)>0 and no logarithmic singularity arises.

For class high fractions x_{n,d} the original independent-label probability of their exact values is \(\exp(-nJ_{\pi_n}(x_n)+O(\log n))\), with a constant depending only on K. There are polynomially many class-size types. Multiplying by the degree-event ratio above proves the upper large-deviation bound before dividing by the prior's conditional normalizing mean. For the lower bound at any feasible vector x, first approximate it by a vector whose class fractions lie strictly between zero and one and whose weighted t lies strictly between 1/3 and 1: mix x with the homogeneous vector p by a vanishing coefficient. This keeps the full potential arbitrarily close, by continuity. For a fixed such interior approximation, choose nearest integer class sizes in the finite degree classes, noting that degree classes with o(n) mass have o(1) effect on all margins and costs. Use the preceding exact type-weight lower bound. Polynomial counts and the logarithmic Stirling errors have zero rate. This establishes the unnormalized large-deviation bounds for all closed and open sets of positive limiting degree class fractions. In particular the conditional normalizer has exponential rate max F, and dividing by it gives Theorem 1 in the relaxed word model. Conditioning the iid original prior on at least one high changes none of these bounds; feasible degree-word label arrays always have positive weighted high mass.

### The actual original distinct-slot and simple restrictions

We must transfer this calculation to the observation law that was actually specified, even for atypical prior arrays. Let E denote internal-slot distinctness. The Bayes ratio between actual degree-event probabilities has the relaxed ratio derived above times
\[
\frac{\Pr_{\rm plant}(E\mid \text{degrees},\sigma)}{\Pr_0(E\mid \text{degrees})}
\frac{\Pr_0(E)}{\Pr_{\rm plant}(E\mid \sigma)}.
\]
The factors multiplying the relaxed ratio are uniformly bounded above, including at atypical arrays with positive likelihood. The null degree-word internal distinct probability stays positive because degrees are bounded: its equal-pair count has asymptotic Poisson law with parameter \(\sum_i d_i(d_i-1)/D_n=O(1)\), by stub factorial moments. The original iid-plant internal distinct probability is uniformly bounded below: for any unweighted high fraction theta>0, the raw expected slot weight is at least c theta since the positive f_j are bounded below, and the probability of a collision intersecting the event of some high name is O(theta/n), by union over the three position equalities and their two remaining independent name draws. The tilted slot collision probability is therefore O(1/n), and m=O(n) independent slots yield a positive uniform lower bound on its no-collision event. These bounds establish the same exponential upper estimate after the actual distinct restriction.

For the lower rate bound above, we use fixed interior approximations with both color stub masses of order n and fixed slot-type patterns. Under the null word law given such a pattern, the allocations of stubs of each color are uniform permutations in that color. Thus the probability of no within-slot collision is bounded below by a constant uniformly over these fixed patterns. Indeed if a color a has stub total D_a=Theta(n) and second factorial stub mass D_{2,a}=O(n), then an equal-pair event in that color has probability D_{2,a}/[D_a(D_a−1)]=O(1/n). Let N_a count the same-color position pairs in the fixed pattern; the limiting parameters \(\lambda_n=\sum_a N_a D_{2,a}/D_a^2\) are uniformly bounded. Every fixed factorial moment of the equal-pair count is \(\lambda_n^k+o(1)\), uniformly: for pairs in distinct slots, sequential stub exposure changes each next equality probability by O(n^−2) and thus their joint probability by O(n^(−k−1)); repeated-slot requests impose two coincident-name constraints in that slot and their corresponding total contribution is O(1/n). Compact subsequences or Bonferroni bounds give no-collision probability e^(-lambda_n)+o(1). The other factors in the Bayes ratio cannot suppress this lower bound exponentially. The same allocations show that any specified two slots have identical unordered name multisets with probability O(n^−3), so requiring no repeated entire triples changes the lower bound by only o(1), as there are O(n²) slot pairs. Under the null degree-word law the analogous estimates hold as well, so simplicity of the null conditioning has positive probability tending to the no-internal-collision probability. This supplies the actual distinct/simple rate bounds uniformly for the lower approximating patterns. Theorem 1 follows.

## 2. Structure of ψ and the jump mechanism

In the interior \(t\in(1/3,1)\), define \(W_j(t)=Q_t(j)f_j\), j=1,2,3. For any z>0, Gibbs' inequality gives
\[
\psi(t)\le \log[W_1(t)z+W_2(t)z^2+W_3(t)z^3]-3t\log z .
\]
The infimum over z attains equality, because the normalized z-tilted three-type law can realize every mean in (1,3) continuously and strictly increasingly. The exact positive z solves
\((3-3t)W_3 z^2+(2-3t)W_2 z+(1-3t)W_1=0\).
We need no optimal roots in the rigorous certificate below: any positive rational z proves an upper bound.

Unconditionally \(\sum_j W_j(t)=g(t)\), so ψ(t)≤log g(t). At t=p the normalized tilted law is \(P=(0,432,36,157)/625\) with mean 3p, giving ψ(p)=log g(p)=0. Thus F(p,...,p)=0.

Put \(e=\sum_d\pi_d(x_d-p)^2\). Pinsker gives \(J_\pi(x)\ge2e\). Also
\[
|\theta-p|\le\sqrt e,\qquad |t-p|\le \sqrt{\mathbf E_\pi d^2}\,\sqrt e/\bar d\le\sqrt{K/\bar d}\sqrt e.
\]
Because log g(u)=O(|u−p|³) near p, and the multiplicative constant can be taken fixed on a neighborhood, we get uniform constants depending only on K and the positive lower mean bound:
\(F_\pi(x)\le -2e+C e^{3/2}\).
For \(e\) sufficiently small this is ≤−e. This proves Theorem 2. In particular the maximum potential is always nonnegative, and any nonhomogeneous maximizer lies outside this common small neighborhood. In a continuously parameterized family of bounded degree spectra of positive lower mean, a prior-distortion transition can have coexisting maxima at equality, but cannot have a maximizing branch that starts infinitesimally close to p. No assertion about how many nontrivial maxima exist or their actual geometry is needed.

## 3. Monotonicity of the mean-four two-degree family

Let \(\pi=1/(K-3)\) be the fraction of degree K vertices, x the fraction high in degree3, y the fraction high in degree K. Then
\(\theta=(1-\pi)x+\pi y\) and \(t=(3/4)\theta+y/4\).
In the coordinates (theta,y), the second margin t is independent of K. For fixed feasible theta,y, define
\[
J_\pi(\theta,y)=(1-\pi)D_{\rm Ber}(x\Vert p)+\pi D_{\rm Ber}(y\Vert p),\quad x=(\theta-\pi y)/(1-\pi).
\]
If pi decreases, feasibility expands: the new x is a convex combination of the old x and theta, so lies in [0,1]. In the interior the derivative with respect to pi is
\[
-D(x\Vert p)+D(y\Vert p)+(x-y)\partial_x D(x\Vert p)
= D_{\rm Ber}(y\Vert x)\ge0.
\]
The last equality is the Bregman identity for binary KL, and the monotonicity extends to endpoints by continuity. Consequently the entropy cost is nonincreasing as K increases for every fixed feasible (theta,y), while the other terms of F stay exactly the same. The maximal potential is nondecreasing in K. A positive explicit witness at one K is also an admissible witness for each larger K. Conversely if F≤0 uniquely at p for one K, the same holds at every smaller K>4: all its points map to feasible points of the larger K with at least as large a potential; the common theta=y=p point is precisely the homogeneous point.

The critical K is thus determined by a negative/unique-optimum certificate at one K and a positive witness at its next integer. We now prove this at 12 and 13, respectively.

## 4. Exact K=12 global certificate

Here pi=1/9, so \(\theta=(8x+y)/9\) and \(t=(2x+y)/3\). The infeasible region is 2x+y<1. Consider first the central square \([0.46,0.58]^2\). Put \(e=(8/9)(x-p)^2+(1/9)(y-p)^2\). Both margins lie in that square's scalar interval, and \(|\theta-p|\le\sqrt e\), \(|t-p|\le\sqrt{3/2}\sqrt e\) because the degree second moment is 24. Therefore
\[
F\le -2e+\frac{4}{3}\frac{1+(3/2)^{3/2}}{p^3[1-(0.06/p)^3]}e^{3/2}\le -0.3e.
\]
The first inequality uses ψ≤ln g, the elementary bound \(|\ln(1+u)|\le |u|/(1-|u|)\), and Pinsker. The second uses \((3/2)^{3/2}<15/8\) and \(\sqrt e\le0.06\); the exact native arithmetic verifies a gap >0.3617300. This proves strict negativity there except at (p,p).

Outside the central square, the replay supplies 774 closed rational rectangles (82 fully infeasible). For clarity these are a finite rigorous branch-and-bound proof, not a numerical grid extrapolation. Each rectangle is specified by rational x,y intervals and one positive rational z. It upper-bounds ψ(t) using the inequality in Section 2 for that z, bounding the cubic \(\sum W_j(t)z^j\) by the maximum of its four Bernstein coefficients on the attainable t interval (clipped below at 1/3). Those coefficients are obtained exactly from endpoint and trisection values. The affine part −3t ln z is bounded at its maximizing endpoint. The term −ln g(theta) is bounded using monotonicity of g and the minimum rectangle margin theta≥max\{(8x_lo+y_lo)/9,1/9\}, the latter because \(t=3\theta/4+y/4\ge1/3\) and y≤1. The entropy costs of x and y are each lower-bounded by their binary relative entropy at the point of the corresponding interval nearest p. All quantities use outward BigInt intervals with unit 10^(−24) and a 36-term series with positive geometric remainder for logarithms after scaling into [1,2]. For every feasible rectangle the rigorously checked upper bound on F is strictly negative, with common maximum \(-0.000003106782002685510128\). For an infeasible rectangle the upper bound on t is strictly below 1/3. Thus even the region bordering the all-high-count constraint is included.

The script independently checks coverage: every rectangle lies in the unit square, avoids the interior of the central square, has positive area, and has interior disjoint from every other rectangle. All denominators divide a common integer lattice denominator 13,107,200. Their sum of areas in squared lattice units is exactly 169,324,790,677,504, which is precisely the unit-square area minus the central-square area. Because the rectangles are closed and finite, this also proves coverage of every point of the closed complement, not merely almost everywhere: a missing point in that complement has a relative open neighborhood of positive area. The central square itself is handled analytically above. Therefore (p,p) is the unique global maximizer for K12 and its value is zero.

## 5. Exact K=13 positive witness and the law-level conclusions

At K=13, pi=1/10. Choose x=1/50 and y=1. Then theta=0.118 and t=0.3385. A feasible slot-type vector uses only types one and two, with \(V_2=3t-1=0.0155,\ V_1=1-V_2\). Its objective value lower-bounds ψ. Using exactly these rational fractions, the native interval calculation proves
\[
F_{K=13}(x,y)>0.02049820258610765>0.02 .
\]
By Section 3 the maximal potential is positive for every integer K≥13. Theorem 1 now implies exponential concentration on the globally maximizing set, and Theorem 2 gives a fixed weighted positive distance of that set from p. More explicitly in a sufficiently small neighborhood of p the potential is at most zero, while the maximum is strictly positive, so the conditional probability of that neighborhood is exponentially small. The original iid prior assigns mass tending to one to such a fixed neighborhood. This proves TV→1 for the priors.

At K≤12 the unique-global-maximum result plus the LDP gives concentration near p, but we need a sharper estimate to claim TV equivalence of the entire array prior, rather than just concentration of its empirical margins. On a small box about p use the same bound as the K12 central proof, now with \(\mathbf E d^2=K+12\le24\), to bound the **positive log-g amplification alone** by, for example, \(1.7 e\) when each class margin differs from p by at most 0.06. This is strictly less than the prior entropy cost \(J_\pi\ge2e\). The tilted mark-total ratio is at most polynomial by Stirling. Therefore any label class fractions inside that box but outside the typical \(n^{-2/5}\)-scale event (or the classwise equivalent) have exponentially small unnormalized conditional mass, using the prior type probability and polynomial type count. Outside the small box, compactness and the unique global maximizer give a uniform negative potential margin. The uniform type upper bounds in Section 1 yield exponentially vanishing mass there also. The same constant upper factors handle original distinct slots and simplicity.

On typical arrays, both weighted and unweighted high margins differ from p by O(n^−2/5); the relaxed relative degree-event probability is 1+o(1) uniformly, since its g-ratio tends to one and its single-label total-count local limit ratio tends to one (as proved in the previous heterogeneous/regular packets). The iid and degree-word collision-free probability ratios tend uniformly to one at typical labels by the corresponding pair-collision factorial moment proofs: two-position mark marginals are unchanged at the original p tilt; each color's second factorial stub mass is its prior proportion up to o(n). Optional full-triple simplicity also holds with probability 1−o(1). Thus the actual relative degree-event probabilities, including any simple restriction, are uniformly 1+o(1) on typical labels. Combining the negligible atypical mass and this uniform ratio proves joint prior TV equivalence to the original iid prior. This proves the claimed exact 12/13 integer transition. The K4 constant-degree case follows by the earlier exact regular result.

## 6. Reproduction and scope

Run prior-transition-replay.js in Node.js (no dependencies). It rechecks all 774 listed rectangles, independent exact common-lattice coverage and pairwise interior separation, analytic central-box margin, and K13 explicit positive witness. prior-transition-native.json contains the resulting rigorous margins and the exact area. The certificate only uses the positive rational z multipliers provided, not any floating point approximately solved roots. The preceding heterogeneous and regular packets supply independently checked finite degree-word controls and explicit within-slot conditioning proofs; this packet gives the new all-spectra large-deviation structure and the exact first-order threshold. It is not a claim that degree distributions with distorted priors are always easily detectable, nor that undistorted priors imply impossible detection. Those remain distinct statistical questions.
