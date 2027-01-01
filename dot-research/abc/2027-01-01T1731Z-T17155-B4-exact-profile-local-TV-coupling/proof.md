# B4 — microcanonical exact-profile local TV stability and sparse coupling

This concerns the original weighted fixed-count m=4n experiment of 20-fixed-count.tex and the original full-profile exact projection theorem of 20-profiles.tex. Hidden binary prior p=13/25, raw slot weights f_j=1−(−q/p)^j, each unordered slot has three distinct named vertices, repetitions across slots retained. The graph G is fixed once observed. A labeling is a cover when it hits every slot, and its full profile is \(y=(H,M_1,M_2,M_3)\), where H is its number of highs and M_j its number of slots hit j times. All exact profile counts refer to the **entire** original slot stock, not a selected subsystem or any reduction.

Earlier B4 entropy stability proved that typical exact profiles and any locally covering sublinear pins have exponentially comparable counts of full extensions. We now prove a different stronger distributional result for sufficiently nearby exact profiles: the outside-reservoir label distributions converge in total variation and the full labels admit a coupling changing only a few randomly selected isolated components. The observed hypergraph itself need not be edited.

Let \(\delta_n\to0\) be deterministic with \(\delta_n\ge n^{-1/10}\), and let \(\mathcal F\) be the set of cover labelings in the full typical window \(|H/n-p|\le\delta_n,\ |M_j/(4n)-P_j|\le\delta_n\), with \(P=(0,432,36,157)/625\). For any admissible integer profile y in that window (sum M_j=4n), let \(\mu_y\) be uniform over its exact-profile full labelings. Put
\[
\xi_n=\sqrt{\delta_n\log(1/\delta_n)}.
\]
Let L_n≥1 be any deterministic sequence with \(L_n\xi_n\to0\), and note this also implies \(L_n^2/n\to0\) under the stated lower bound on delta.

**Theorem.** With probability 1−o(1) over the original planted graph, simultaneously for all such y,y' with
\[
L=\|y-y'\|_1\le L_n,
\]
both exact-profile sets are nonempty. Define the reservoir \(\mathcal R(G)\) to be every degree-zero vertex together with every isolated single-slot component (one slot whose three vertices all have degree one, distinct such components disjoint). Then:

1. The \(\mu_y\) and \(\mu_{y'}\) marginals on all vertices outside \(\mathcal R(G)\) have total variation tending uniformly to zero.
2. There exists a coupling matching *all outside labels simultaneously* with probability 1−o(1), and on this matching event except a further o(1) probability it changes at most \(3L+3L/2=O(L)\) reservoir vertex bits. Conditional on the first full assignment in its typical reservoir event and on the matching outside data, the altered isolated vertices/components are chosen uniformly within the relevant surplus classes.
3. For any sequence \(q_n\) with \(q_n L_n/n\to0\), the complete transcripts of **any common adaptive coordinate-reading rule** on the hidden labeling (at most q_n distinct coordinates; all repeats answered consistently), including both its chosen coordinates and their bits, have total variation tending uniformly to zero between \(\mu_y,\mu_{y'}\). The rule may use the entire observed graph and its own randomness, but is not separately told which target profile was selected; it can know both candidate targets as common auxiliary data. In particular every bounded exact-profile change is invisible in this sense to any sublinear coordinate transcript.

This is a statement about uniform exact-profile solution distributions within one actual random graph, and is not a claim that each such distribution approximates the entire Bayesian posterior, is uniform over arbitrary pins, or is close in TV as a distribution on full labels (different exact profiles themselves give disjoint full-label supports). No relation to worst-case-to-average-case hardness or computation is asserted.

## 1. Reservoir counts and an exponentially small posterior bad set

Let \(N_0\) be the number of isolated vertices, and \(N_1\) the number of isolated single slots. For any cover labeling \(\sigma\), let a be its number of high isolated vertices and \(b_j\), j=1,2,3, its isolated single-slot counts of type j. Thus \(\sum b_j=N_1\).

Under the original joint planting, there are fixed positive limit constants
\[
N_0/n\to e^{-12},\quad a/n\to p e^{-12},\quad
N_1/n\to 4e^{-36},\quad b_j/n\to4e^{-36}P_j.
\]
These are the original RAP reservoir counts. We need exponential concentration at small shrinking deviations, not merely convergence in probability.

For a truth array with empirical high margin \(\theta\) near p, the conditional per-slot incidence probability at a specified vertex is \((3+O(|\theta-p|+1/n))/n\), and at a specified pair O(n^-2). This follows from the bounded type weights, the explicit smooth dependence of the distinct-triple type probabilities and finite normalizer on theta, and the pairwise balance at theta=p. Thus the expected isolated-indicator count in each label class has normalized expectation equal to its displayed limit plus O(|theta-p|+1/n). For an isolated single slot of type j, first fix its three names. Each other independent slot hits their union with probability \((9+O(|\theta-p|+1/n))/n\), uniformly, by the incidence formula and union correction O(n^-2). The original conditional one-slot type law differs from P by O(|theta-p|+1/n). Therefore all the displayed normalized expectation errors are O(|theta-p|+1/n) uniformly. 

Changing one slot changes at most a fixed number of isolated vertices and isolated single-slot components (only the six removed/added endpoint names can affect old/new isolated incidences, each can touch at most one isolated component before or after the change). Hence bounded differences among the 4n independent slots conditional on labels gives tail \(\exp(-\Omega(n\varepsilon^2))\) for any sufficiently small absolute reservoir deviation \(\varepsilon n\). The prior high fraction itself has the same exponential concentration, so removing arrays with |theta−p| above a sufficiently small fixed multiple of epsilon yields, unconditionally under planting,
\[
\Pr\{\text{some normalized reservoir count deviates by }>\varepsilon\}
\le C_0 \exp(-c_0 n\varepsilon^2)
\]
whenever \(\varepsilon\to0\) with \(\varepsilon n\to\infty\). All constants are absolute for this model. The original prior's nonempty conditioning does not change the bound except by a harmless factor. In particular the reservoir totals \(N_0,N_1\) are at least fixed positive multiples of n with probability tending to one.

Bayes conditional on the actual graph, the truth posterior weight of a labeling \(\sigma\in\mathcal F\) is proportional to
\[
w_G(\sigma)=p^{H}q^{n-H} Z_\sigma^{-4n}\prod_{j=1}^3 f_j^{M_j},
\]
with exact distinct-triple normalizer \(Z_\sigma\) depending only on the high fraction (the global nonempty prior factor cancels). There is a fixed C such that these weights on \(\mathcal F\) have ratio at most \(e^{C n\delta_n}\), uniformly in G: all counts are in the specified windows, positive f_j are fixed, and the finite-array normalizer is bounded away from zero and smooth near p with variation O(delta_n+1/n). The truth lies in \(\mathcal F\) with probability1−o(1) by ordinary concentration. By conditional expectation and Markov, with probability1−o(1) over G, its posterior mass on \(\mathcal F\) is at least 1/2. For any chosen epsilon_n with n epsilon_n²→∞, also with probability1−o(1) its posterior mass on reservoir-bad labelings is at most \(\exp(-c_1 n\varepsilon_n^2)\). This follows by Markov from the unconditional exponential bound, reducing the constant exponent if needed. Consequently the fraction of **uniform** \(\mathcal F\) assignments that are reservoir-bad is at most
\[
2\exp(C n\delta_n-c_1 n\varepsilon_n^2)
\]
on a common graph event, by the uniform ratio bound on \(\mathcal F\) and its positive posterior mass. This step neither assumes that uniform fit assignments are Bayesian posterior draws, nor identifies their normalizers.

## 2. Uniform exact-profile set abundance at a quantitative rate

We recall and quantify the previous no-pins repair argument using only isolated components. Call a source labeling good if it lies in \(\mathcal F\) and has at least \(\eta n\) isolated vertices of each label, and at least \(\eta n\) isolated single slots of each positive type, where eta is a sufficiently small fixed positive constant. By the established exponential reservoir concentration and weight bound, the good sources occupy at least \(\frac12 e^{-C n\delta_n}|\mathcal F|\) with probability1−o(1) over G.

For any target y in the same window and any such source, the total slot-profile \(\ell_1/2\) discrepancy is at most \(12\delta_n n\). Transfer units from initially surplus types to deficits by recoloring isolated single-slot components of the surplus type; each remains covered and alters exactly that slot. Enough reserve components of every type exist for all these transfers for n large. Recolor at most \(36\delta_n n\) vertices in this step. Then fix the high count using isolated vertices, whose number of flips is at most \((2+36)\delta_n n\), since both source and target high totals are within delta_n n of pn. Thus each source maps to the required exact profile by at most \(74\delta_n n\) bit changes. For a fixed target use deterministic choices; the number of possible source preimages of a single target assignment is at most the binary Hamming-ball size of that radius, at most \(\exp(O(n\delta_n\log(1/\delta_n)))\) by the entropy bound on binomial sums, uniformly for large n. Consequently on the same graph event every admissible exact profile y has
\[
|\mathcal F_y|\ \ge\ |\mathcal F|\exp[-C_2 n\delta_n\log(1/\delta_n)]>0 .
\]
This bound is deterministic on the good graph event and applies to all profiles at once. It does not require individual profile counts to be near-typical truth realizations.

Combine with Section 1. Choose \(\varepsilon_n=A\xi_n\) for a sufficiently large fixed A depending only on the constants in the concentration and count bounds. Then for all large n,
\(c_1 n\varepsilon_n^2-C n\delta_n-C_2 n\delta_n\log(1/\delta_n)\ge c_2 n\xi_n^2\)
for some \(c_2>0\). Thus with probability1−o(1) over G, **every** \(\mu_y\) in the window gives reservoir-bad assignments mass at most \(\tau_n=\exp(-c_2 n\xi_n^2)\) for this same tolerance. Since the observed reservoir totals themselves are positive linear sizes, on the complementary typical event we have, uniformly,
\[
a/N_0=p+O(\xi_n),\qquad b_j/N_1=P_j+O(\xi_n).
\]
The constants here can depend on the fixed very small reservoir densities; they are finite independent of n. All target profiles share the same graph event.

## 3. Exact counting ratio for the outside marginal

Fix an outside assignment o of labels on all vertices not in \(\mathcal R(G)\). There are no slots between this outside set and an isolated component by definition. If an outside slot is uncovered, o has no completion under any y. Otherwise its outside high and hit counts are \(H(o)\) and \(M_j(o)\). The reservoir counts needed to complete o under y are uniquely
\[
b_j(y,o)=M_j-M_j(o),\quad a(y,o)=H-H(o)-\sum_j j b_j(y,o).
\]
They are feasible iff all b_j≥0, their sum N_1, and \(0\le a\le N_0\). The exact number of completions is
\[
C_y(o)=\binom{N_0}{a}\frac{N_1!}{b_1!b_2!b_3!}
\prod_{j=1}^3\binom3j^{b_j},
\]
and zero if infeasible. The multinomial chooses which distinct isolated slots have each type; each slot of that type has precisely \(\binom3j\) bit patterns, independently. The isolated vertex subset is uniform. Thus the outside marginal of \(\mu_y\) is exactly \(C_y(o)/|\mathcal F_y|\).

For targets y,y' put \(\Delta_j=M'_j-M_j,\ \Delta_a=H'-H-\sum_j j\Delta_j\). These are independent of o, satisfy \(\sum\Delta_j=0\), and \(|\Delta_a|\le3L,\sum|\Delta_j|\le L\). At a fixed outside assignment, the reservoir counts simply shift by these integers. If the counts are typical for either profile then they are feasible and within an enlarged typical tolerance \(O(\xi_n+L/n)=O(\xi_n)\) for the other. All counts are bounded below and away from their upper boundary by fixed multiples of n, except the fixed-sum constraints themselves, since p,q,P_j>0. This assertion is uniform over all target pairs in the specified range.

On this common outside domain, use the exact factorial ratios. For example, when \(\Delta_a\ge0\),
\(\binom{N_0}{a+\Delta_a}/\binom{N_0}{a}
=\prod_{i=0}^{\Delta_a-1}(N_0-a-i)/(a+i+1)\);
for a negative shift invert the reverse ratio. Every term's log differs from \(\log(q/p)\) by \(O(\xi_n+L/n)\). Likewise for \(b_j!/(b_j+\Delta_j)!\) each step incurs \(-\log N_1-\log P_j+O(\xi_n+L/n)\) with the sign corresponding to an increase/decrease. The \(-\log N_1\) terms cancel exactly because the shifts sum to zero. Hence
\[
\log\frac{C_{y'}(o)}{C_y(o)}=
r_\Delta+O(L\xi_n+L^2/n),\qquad
r_\Delta=\Delta_a\log(q/p)+\sum_j\Delta_j\log\!\left(\frac{\binom3j}{P_j}\right).
\]
The constant \(r_\Delta\) may grow with L, but it depends only on the two targets, not on o. Write \(\omega_n=C_3(L_n\xi_n+L_n^2/n)=o(1)\) for a uniform error bound.

Take the set \(\mathcal O\) of outside assignments feasible for at least one target with reservoir counts at the typical tolerance of Section 2 for at least one target. Both marginals give this set mass at least \(1-\tau_n\). On it both counts are feasible and satisfy the ratio bounds using the enlarged tolerance. Summing the inequalities between C counts over \(\mathcal O\), and using both marginal mass lower bounds, gives
\[
e^{r_\Delta-\omega_n}(1-\tau_n)
\le |\mathcal F_{y'}|/|\mathcal F_y|
\le e^{r_\Delta+\omega_n}/(1-\tau_n).
\]
Accordingly the normalized marginal likelihood ratio on \(\mathcal O\) is between \(e^{-2\omega_n}(1-\tau_n)\) and \(e^{2\omega_n}/(1-\tau_n)\). The outside marginal TV is \(O(\omega_n+\tau_n)\) uniformly, proving the first assertion. This logarithmic ratio argument does not replace the outside weight by an unproved closed-form distribution.

## 4. Sparse actual coupling in the reservoir

First maximally couple the outside labels of the two uniform exact-profile assignments. They match with probability at least \(1-O(\omega_n+\tau_n)\). Conditional on matching o with typical reservoir counts (failure at most an additional \(O(\tau_n)\) by the marginal concentration), construct a coupling of the two uniform reservoir completions as follows.

For isolated vertices, start from the first uniformly chosen a-element high subset. If \(\Delta_a>0\), select \(\Delta_a\) currently low vertices uniformly without replacement and switch them to high; if negative, select \(-\Delta_a\) current highs uniformly and switch them to low; if zero leave unchanged. By permutation symmetry of the choices the resulting subset is uniform of size \(a+\Delta_a\). At most \(|\Delta_a|\le3L\) bits change.

For isolated single slots, first couple the type vector. The old vector is uniformly distributed with counts b_j. For each source-surplus type j (Delta_j<0), select \(-\Delta_j\) of its components uniformly without replacement. Pool these selected components and assign the multiset of deficit types uniformly to their positions, with each deficit multiplicity exactly the corresponding positive Delta_j. All other type positions remain unchanged. This randomized map is equivariant under any permutation of the N_1 slot identities, and its input type vector is uniform; hence its output is uniform over type vectors with counts b_j+Delta_j. It changes at most \(\sum|\Delta_j|/2\le L/2\) components. Conditional on a type vector, its isolated slot bit choices are independent uniforms over the patterns of that type. Retain the old bits on unchanged components; resample each selected component uniformly in its new type, independently. Given the input type vector and all selected components, this produces independent uniform new bits conditional on the new type vector (old unchanged bit patterns were independent of the selection, and new ones are freshly sampled). Integrating over the unobserved input type vector keeps that property. Thus the complete target reservoir completion is exactly uniform. The total number of changed bits is at most \(3L+3L/2\).

For atypical matching outside counts one may independently sample uniform reservoir completions; for unmatched outside assignments do the same. This yields a genuine full coupling with the correct marginals. On its typical successful event the old full assignment fixes the surplus classes, and the selected vertices/component positions are uniformly sampled within these classes. This proves the second assertion and its conditional support property.

## 5. Uniform adaptive transcript stability

Fix any common coordinate-reading rule, with randomness independent of the hidden assignments and of our coupling choices. Couple this randomness identically. Given the old full assignment and that randomness, its entire eventual set W of at most q_n distinct coordinates is already determined (even though the rule itself discovers it adaptively); it does not depend on the later random surplus selections in our constructed coupling. On the event of an outside match and typical reservoir counts, every relevant surplus class of isolated vertices or isolated slots has at least a fixed positive multiple of n members. Therefore conditional on the old full assignment and the successful outside coupling, the probability that any selected reservoir position intersects W is at most \(C_4 q_n L_n/n\) by a union bound. For an isolated slot, count it as intersected whenever at least one of its three vertices lies in W; there are at most |W| such components. The same probability bound covers all possibly altered vertices.

If W does not intersect any changed position, the two adaptive executions give exactly the same transcript, by induction on query steps: the common randomness and equal previously seen bits force the same next queried coordinate, whose bit is unchanged. This works for optional stopping and repeated coordinates as well. Thus the coupled transcripts differ with probability
\[
O(\omega_n+\tau_n+q_n L_n/n)=o(1),
\]
uniformly over every such rule and target pair on the common graph event. By the coupling inequality their TV distance satisfies that bound. The rule must be common to the two comparisons and not learn the actual profile as separate auxiliary data, which would of course allow immediate distinction. The same proof covers arbitrary nonadaptive coordinate subsets subject to the size bound.

The theorem establishes a local **distributional**, not just support/extension-count, stability of adjacent exact profiles. It does not compare profiles at macroscopically different counts or compare null and plant. In a fixed typical window, arbitrary profiles farther apart than \(L_n\xi_n\to0\) may have substantially different outside marginals: we make no claim about that range.

## 6. Native finite controls and relation to existing work

Execute profile-local-tv-replay.js in Node.js. Its first branch enumerates all actual binary assignments on four small hypergraphs, including an outside stock with a repeated slot, several genuinely isolated vertices and slots, and connected outside components. For every exact full profile and every outside label assignment it checks the multinomial/binomial reservoir completion formula against the independent direct enumeration. The four graphs have 15–18 vertices, 248,136 cover assignments in total, and 596 distinct exact profiles. All 12,320 formula comparisons match; 4,436 nearby exact-profile pairs are recorded. 

The second independent branch exactly enumerates every type-vector uniform coupling transition for all source and destination type counts on at most five isolated slots (811 cases, 15,609 transition paths, 6,651 target uniformity checks), and the isolated-vertex add/remove coupling for subset sizes on at most eight vertices (284 cases, 19,170 paths, 4,096 target checks). Every target outcome has identical exact incoming count under the uniform source and symmetric random transition choices. This verifies the finite combinatorial coupling, while the asymptotic claims rely on the reservoir concentration, exact ratios and conditional probability bounds above. No assumption of a finite-time MCMC or algorithm of sampling arbitrary exact outside assignments is made.

The earlier RAP exact projection theorem proves local extension existence; the previous arbitrary sublinear-pin entropy theorem proves leading logarithmic counting stability. This theorem is a separate upgrade to total-variation stability for local reads and a few-component coupling across nearby exact profiles in the original fixed graph.
