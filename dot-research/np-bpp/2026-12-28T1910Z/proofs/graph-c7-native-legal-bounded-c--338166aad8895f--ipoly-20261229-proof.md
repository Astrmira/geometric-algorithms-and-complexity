# Relative entropy deficiency gives a low-profile conditional mean chart for arbitrary bounded factor banks

**Date:** 2026-12-29. General finite product lemma and application to explicit verified canonical mixed cubic readouts on the genuine legal product. No raw data, universal favorable basin, or NP containment. This extends the entropy-affine comparator theorem without any linear Fourier absolute-sum assumption.

## 1. Entropy chain-rule drop

Let U be uniform on a finite product of legal actual groups (binary or ternary); each factor i has a bounded finite profile map P_i(x), with at most M values for a fixed constant M, and a function f_i(P_i) in [0,1]. Let q(x)=sum_i w_i f_i(P_i(x)), w_i>=0, sum w_i=1. For a literal actual row risk factor, the profile may be a constant number of verified readouts sufficient to evaluate its actual bad event. The theorem does not need factors independent, distinct, or fixed degree for this section.

Assume an unknown probability law μ supported on q(x)<=tau, with natural-log entropy deficiency s=D_KL(μ||U) finite. The special case of uniform on a low-risk basin of mass gamma has s=ln(1/gamma). At a current chart E, defined by a conjunction of attained factor profiles, consider the normalized μ_E and U_E (condition both laws on E), assuming μ(E)>0. The restricted μ_E stays supported on q<=tau. Define d_E=D_KL(μ_E||U_E).

If E_{U_E}q<=tau+epsilon, stop. Otherwise the difference between the weighted means under U_E and μ_E exceeds epsilon, so at least one actual factor's mean under U_E exceeds its mean under μ_E by more than epsilon. For that factor's profile marginal distributions P,Q (under μ_E,U_E respectively), total variation distance exceeds epsilon: the mean difference of a function in [0,1] is bounded by TV. Pinsker's elementary inequality in natural logarithms gives D_KL(P||Q)>=2 TV²>2epsilon².

The exact relative entropy chain rule for that profile is

  d_E = D_KL(P||Q) + sum_b P(b) D_KL(μ_{E,b}||U_{E,b}).

Every b with P(b)>0 has Q(b)>0 because μ_E is absolutely continuous. Thus some attained profile b retaining positive μ mass has further deficiency at most d_E−2epsilon². All factors and all their profile values may be enumerated; the algorithm does not know μ or the chosen progress-factor index. A branch on that pair exists. Along compatible branches the deficiency is nonnegative and decreases by at least 2epsilon² at every nonterminal step. Hence at depth at most ceil(s/(2epsilon²))+1 there is a nonempty conditional chart with uniform mean <=tau+epsilon.

This works even when the sets of bad owners vary across the support and have large union. It need not be a common-good support polynomial or a fixed omitted set as in the separate C4 robust degree-drop theorem. It also does not assert that one can find a low-entropy-deficiency law from a sole exact target; the deficiency of a singleton on a d-bit uniform product is d ln2.

## 2. Deterministic acquisition with verified finite-profile probability oracle

The branch search enumerates every actual factor and every attained profile value at each node, depth cap L=ceil(s/(2epsilon²))+1. Each branch is a sequence of at most L profile constraints. There are at most (number of factors × M)^{O(L)} nodes. An upper bound on s is sufficient; cap failure is UNKNOWN unless the specified comparator is externally guaranteed.

Now assume every factor profile is given by at most a constant a actual verified canonical mixed GF2/GF3 polynomial readouts of degree <=3. This is an explicit model premise; the profile functions determine the risk exactly on the legal domain. A branch E is then joint fixed values of at most aL readouts. If it is nonempty, the earlier mixed isolated-cube density theorem gives

  Pr_U(E) >= alpha = 3^{-C(aL+1)^4}

for a sufficiently large universal constant C. A joint intersection with one more factor profile obeys the analogous bound when needed; estimating its probability does not require it to be nonempty. Every concrete actual policy mode prefix merely substitutes its fixed legal mode into each readout; degree does not increase, the remaining legal product is still independent, and the same alpha bound holds for any positive E in that residual product. This is crucial: we never assume the conditional chart E itself is an independent product.

Use the latest independently audited deterministic arbitrary mixed canonical cubic additive phase oracle, with time exp(O(log²(1/eta))) poly(N) for phase error eta, or any fixed-exponent polylog precision version. A joint profile indicator has normalized character expansion of coefficient absolute sum one across the two fields; each phase is still degree<=3. Enumerating at most exp(O(aL)) characters estimates its probability to absolute eta. Thus exact zero/nonzero chart feasibility is decidable by estimate error <alpha/4 and threshold alpha/2. This uses the proven density margin, not an approximate zero reported as exact NO.

For a positive chart, compute conditional mean

  E_{U_E}q = [sum_i w_i sum_b f_i(b) Pr_U(E and P_i=b)] / Pr_U(E).

Estimate every intersection probability and denominator to absolute eta. Since 0<=f_i<=1, sum_i w_i=1 and at most M values per factor, numerator error <=M eta; denominator true >=alpha and estimated denominator >=alpha/2 if eta<=alpha/2. The resulting ratio error <=2(M+1)eta/alpha, using numerator <=denominator. Set eta <= alpha delta/[4(M+1)] to obtain desired additive conditional-mean error delta. All arithmetic and feasibility thresholds have explicit rational or certified real precision; no conditional independence is used.

Search with terminal threshold on the estimated mean tau+2epsilon, using delta<=epsilon/2. If nonterminal, true mean >tau+epsilon, so the KL progress proof still applies. If terminal, true mean <=tau+(5/2)epsilon. Use concrete policy-mode conditional expectation to obtain a full actual word: for each remaining independent group enumerate its legal modes and use the exact feasibility test to discard empty E children. At least one child is positive. Uniform conditional mean on E is the weighted average of child true means, with actual conditional child probabilities not necessarily equal. Thus a smallest true child mean is no larger than parent. A smallest estimated child loses at most 2delta_step; choose delta_step=epsilon/[4(n_groups+1)] using the same positive mass bound for every prefix. The accumulated loss is <=epsilon/2. The full actual q is therefore at most tau+3epsilon. Verify all supplied original readouts and actual physical backfill. If only phase profiles have been certified but no legal mapping supplied, report that scope rather than a physical conclusion.

For s=polylog N and epsilon constant or inverse-polylog, depth L=polylog N. At every prefix log(1/eta)=O((aL+1)^4+log(N/epsilon)), so the arbitrary cubic phase oracle, exponential profile character enumeration, and all branch/profile/CE calls are within exp((log N)^C') for some fixed exponent C'. This is a deterministic quasipolynomial positive-basin solver without expanding high powers of the risk or requiring bounded Fourier L1 of the full risk. If epsilon inverse-polynomial or deficiency linear, this argument need not be quasipolynomial. It does not give a universal low-risk basin or a generic fixed-gap decision.

## 3. Independent finite controls and moving-error scope

Generated 120 independent small mixed legal products with four through six binary/ternary groups and bounded factors depending on at most three group modes, nonnegative normalized weights, 14,345 complete actual policies. Fixed lower-tail thresholds determined the basin exactly. On a compatible path, explicitly computed both profile marginals, KL chain identity and every conditional deficiency, confirming 181 progress drops >=2epsilon², 531 profile comparisons, and termination within depth. These floating entropy computations were diagnostic controls of the analytic proof; actual profile counts were enumerated exactly, and means were computed from nonnegative integer factor weights with fixed numerical tolerance. An independent factor-profile search using only the actual conditional means visited 14,892 nodes, found a terminal in every case, and 591 concrete-mode conditional expectation choices verified low actual final risk. In 96 of the 120 cases the union of bad factors on the entire chosen basin had total weight exceeding tau: a fixed omitted set of weight tau cannot cover that entire basin. No claim that some smaller subset of it lacks a fixed-omission certificate.

These finite controls do not implement the large-scale cubic phase oracle; they independently check the profile-branch and conditional mean mechanism on explicit legal products. The asymptotic probability backend is the previously proved arbitrary mixed cubic additive phase estimator and the independently audited degree-three mixed profile density margin. Actual physical applications must retain the original target-safe policy/backfill and normalized nonnegative objective as explicit premises.

**Conclusion:** a high-entropy low-risk law can be converted mechanically into a low-mean conditional profile chart in quasipolynomial time for otherwise arbitrary bounded verified cubic factor banks. This generalizes the affine mean comparator via KL chain rule, handles moving bad sets, and avoids a favorable low-degree support certificate assumption. The open uniform issue is still proving that arbitrary YES admits a policy law of small entropy deficiency, or a different structural comparator. No NP inclusion follows.
