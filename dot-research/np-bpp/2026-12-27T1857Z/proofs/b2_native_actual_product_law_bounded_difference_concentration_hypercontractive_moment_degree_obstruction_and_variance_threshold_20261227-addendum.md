# Actual small-component product laws: concentration versus low-degree moment certificates
2026-12-27 | B4 | Pure mathematics | Method-specific boundary and variance target

This is a concise boundary for the exact signed moment/hypercontractive sampling bridge, not a lower bound on all algorithms. It identifies why increasing the moment degree slightly cannot generically rescue an independently activated small-component law whose true mean is a fixed positive distance above the desired source-defect threshold.

## 1. Exact actual component influence bound

Fix any actual proper arity-at-most-three source with m physical unit-defect rows, a current Boolean word, and a verified partition of its truth variables into components C. Independently choose activation bits and flip the union of activated components, as in the component-union theorem. Let D be the resulting ACTUAL number of false physical rows and write \(\mu=\mathbb E D\).

For each component define b_C to be the number of DISTINCT physical row IDs touching at least one variable of that component. This is mechanically counted from the actual source (not chosen as a hypothetical influence bound). Changing just its activation bit, while keeping all other bits fixed, changes D by at most b_C, since no other rows can be affected. Each physical row touches at most three distinct components, so
\[
 \sum_C b_C\le3m.
\]
If the source is exact-five and each component has size at most B actual variables, \(b_C\le 5B\). Hence
\[
 \sum_C b_C^2\le(\max_C b_C)\sum_Cb_C\le15Bm.
\]
All bounds are valid with duplicate physical rows counted separately. Fixed private rows or untouched rows have zero contribution and can only reduce the true influence; the method uses actual retained defect objective with verified backfill.

For any independent activation biases, the usual bounded-differences inequality gives
\[
 \Pr(D\le r)\le
 \exp\!\left(-\frac{2(\mu-r)^2}{\sum_C b_C^2}\right)
 \qquad(r<\mu).
\]
This follows by exposing the independent bits one at a time: the conditional expectation martingale increment at component C has conditional range length at most b_C (compare its two fixed-bit conditional expectations by coupling the other bits identically). The elementary Hoeffding lemma bounds its exponential moment by \(\exp(\lambda^2 b_C^2/8)\). Tensor/conditional multiplication of these bounds and Markov's inequality with optimized \(\lambda=4(\mu-r)/\sum b_C^2\) gives the displayed lower-tail bound. If every b_C=0 then D is constant, and when r<mu the probability is zero directly.

## 2. Combine with the exact hypercontractive certificate lower tail

For a fair product law, the independently proved B4 hypercontractive bridge states: if ANY signed polynomial P of degree d satisfies \(P(k/m)\le0\) for every bad integer \(k>r\) and \(\mathbb E P(D/m)>0\), then
\[
 \Pr(D\le r)\ge 2^{-9d-2}.
\]
Reason: D itself has degree at most three on the independent activation bits, so P(D/m) has degree at most 3d; the dimension-free positive-tail inequality for a degree-k fair product polynomial with positive mean gives >=2^{-3k-2}. There is no hidden expectation-margin assumption.

Combining the lower and upper bounds proves the necessary degree inequality
\[
 (9d+2)\ln 2
 \ \ge\ \frac{2(\mu-r)^2}{\sum_C b_C^2}.
\]
In particular if \(\mu-r\ge\epsilon m\) for fixed epsilon>0 and the components have size <=B on an exact-five source, any strictly positive signed moment certificate under this specific fair product law must have
\[
 \boxed{\qquad
 d\ \ge\ \frac{2\epsilon^2m/(15B\ln2)-2}{9}.
 \qquad}
\]
Thus for bounded-size or polylogarithmic-size components, whenever the true product mean misses a fixed relative threshold, a logarithmic-degree certificate is generally impossible in this quantitative sense (for B=o(m/log m), the lower bound grows faster than log m). In particular one cannot rely on the exact signed moment LP to recover an exponentially rare good word from such a concentrated product law merely by using degree O(log m): it is the geometry of the law, not just the strength of its expectation estimator, that must change.

For bounded biases away from zero/one, the bounded-bias hypercontractive lemma in the earlier note gives the corresponding constant depending on the bias range. No uniform such conclusion is claimed when the activation probabilities approach zero or one without retaining that dependence. And nothing here bounds a JOINT orientation-plus-activation law whose changes of one orientation bit may alter a huge global component partition. Such a law may have very different actual influences; the exact b_C argument above is for a fixed partition's independent activations.

This is solely a lower bound on the degree of positive polynomial certificates for this specific actual sampling law. It is not a lower bound on true SAT optimum, other product laws, correlated schedules, arbitrary algorithms, or the original NP target.

## 3. A direct variance target for degree two

Let Z=D/m in [0,1], write rho=E Z and tau=r/m. The degree-two polynomial
\[
 P(Z)=(\tau-Z)(1-Z)
\]
is nonpositive at every bad count Z>tau. Its exact expectation is
\[
 \mathbb E P(Z)
  =\operatorname{Var}(Z)-(\rho-\tau)(1-\rho).
\]
Thus whenever this quantity is strictly positive, the exact signed degree-two moment certificate directly succeeds. Equivalently if rho>tau and Var exceeds the maximum possible variance for a random variable supported in [tau,1] with mean rho, its measured first two moments already force genuine lower-tail mass. The signed-polynomial CE of the mother theorem then constructs a true threshold word; this is not merely a variance existence argument. A failure of this particular polynomial does not rule out other degree-two certificates or favorable laws.

This gives a concrete target for correlation constructions. Independent small-component laws with a fixed mean gap concentrate too strongly, as in Section 2. A correlated law might preserve local mean while creating global defect variability; its actual threshold mass or positive degree-two polynomial must still be verified. In particular variance amplification alone, far below this measured threshold, is not a fixed-gap solution.

## 4. Scope

No generic near-optimal mean, low-degree moment certificate, favorable correlated law, or NP inclusion is proved. The bound motivates a genuine change of structure (near-mean product construction or large-scale actual correlation) instead of repeated attempts to certify an ultra-rare lower tail of the same concentrated law. No new stock or experiment is used.
