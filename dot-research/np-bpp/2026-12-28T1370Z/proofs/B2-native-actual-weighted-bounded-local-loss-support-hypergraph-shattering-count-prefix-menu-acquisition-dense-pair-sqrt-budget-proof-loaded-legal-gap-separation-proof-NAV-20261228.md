# Bounded actual local loss: weighted support density controls complete prefix menus

NAV, frozen 2026-12-28. Analytic continuation of the prior actual affine support-hypergraph bounded-VC prefix theorem and actual physical proof-load lower certificates. No new raw inventory, target oracle or general B2 solver.

## 1. True local nonnegative penalty bank

Take a verified local Boolean basis with \(k\) actual state bits. For each designated local condition \(e\), its exact bit scope \(S_e\subseteq[k]\) and nonnegative rational penalty function
\[
\phi_e:\{0,1\}^{S_e}\longrightarrow \mathbb Q_{\ge0}
\]
are given or mechanically evaluated from actual expressions. Duplicate scopes or multiple penalties on one scope are allowed, with their own actual IDs and weights. They are not silently deduplicated when changing the objective. There may also be explicit hard local conditions (each again on a known scope).

Let \(\mu_e=2^{-|S_e|}\sum_{u\in\{0,1\}^{S_e}}\phi_e(u)\) be the exact uniform mean of that one local penalty. For an explicitly forbidden pattern of weight \(w_e\), charged iff all its scoped bits equal that pattern, \(\mu_e=w_e\,2^{-|S_e|}\) exactly. For a supplied finite truth table, the mean is acquired by summing it. More generally any verified rational lower bound \(0\le\underline\mu_e\le\mu_e\) suffices if computing the full mean would be expensive. We use exact nonnegative means below, or substitute these lower bounds throughout. No assumption that a full large-arity table can be evaluated exponentially many times in polynomial time is made.

Fix a rational budget \(B\ge0\). The desired local menu consists of all full assignments passing the hard conditions and having total \(\sum_e\phi_e(x_{S_e})\le B\). This may be a deliberately relaxed menu, and its interpretation as a physical cost or as a target cover is separate.

## 2. Uniform weighted shattering bound at every actual prefix

For prefix \(P_s=\{1,\ldots,s\}\), keep exactly the assignments that pass every hard condition fully scoped in \(P_s\) and whose total penalty from all fully scoped conditions is at most \(B\). Denote the retained family by \(\mathcal F_s(B)\). The family need not be extendible to the end; we do not ask a SAT oracle to determine extendibility. Since every penalty is nonnegative, a prefix with excess cost can never be repaired by adding later coordinates. Thus ordinary extension in both possible ways and testing newly exposed conditions computes precisely these families. Constant-scope conditions are checked at initialization.

Suppose \(T\subseteq P_s\) is shattered by this prefix family. For EVERY assignment \(u\in\{0,1\}^T\) there is a retained prefix with that restriction. Because all penalties are nonnegative, the sum of the penalties supported wholly inside \(T\) obeys
\[
\sum_{e:S_e\subseteq T}\phi_e(u_{S_e})\le B.
\]
Take the uniform average over all assignments on \(T\). Each scope restriction is itself uniform, so
\[
\sum_{e:S_e\subseteq T}\mu_e\le B. \tag{1}
\]
In addition, \(T\) cannot contain any support of an actual hard condition with a certified forbidden pattern (as in the zero-loss support theorem). Formula (1) remains necessary when some exact means are replaced by verified lower bounds.

Define the downward-closed collection
\[
\mathcal I_B=\left\{T\subseteq[k]:
\sum_{e:S_e\subseteq T}\mu_e\le B,\quad
T\text{ contains no certified hard forbidden support}
\right\}.
\]
It is downward closed because every mean is nonnegative. Every shattered set of every prefix family is in \(\mathcal I_B\), and its restriction to the prefix is in the induced collection there.

By the elementary shattering-count inequality already proved in the earlier exact support theorem,
\[
|\mathcal F_s(B)|\le |\operatorname{Sh}(\mathcal F_s(B))|
\le |\{T\in\mathcal I_B:T\subseteq P_s\}|\le|\mathcal I_B|.
\]
In particular if every set in \(\mathcal I_B\) has size at most \(d_B\), then every prefix list has size at most \(\sum_{j=0}^{d_B}\binom{k}{j}\). This is the crucial intermediate-prefix statement, not merely a bound on the final number of low-loss words.

Acquire a cap on \(|\mathcal I_B|\) by ordered incremental enumeration of its subsets, testing (1) and the hard-support exclusion. Each successfully expanded node spawns at most \(k\) proposed additions. Downward closure ensures that the entire count is computed in \(|\mathcal I_B|\operatorname{poly}(\mathrm{input})\) bit time, or that a preset count cap is exceeded. A bound \(d_B\) can instead be verified by checking all \((d_B+1)\)-subsets. The actual penalty-prefix procedure may be small even if this outer cap is large; either procedure may be stopped at a measured budget, returning UNKNOWN if not completed.

Therefore the exact local bounded-loss menu is acquired in \(|\mathcal I_B|\operatorname{poly}(\mathrm{input})\) bit time, or \(k^{O(d_B+1)}\operatorname{poly}(\mathrm{input})\). Exact rational cost accumulation is polynomial in the supplied penalty/weight encoding sizes and number of conditions. An actual menu may then be optimized over any explicitly evaluable objective by scanning it. If the complete bounded-loss menu is empty, there is no such LOCAL assignment at this budget; failed caps alone are not infeasibility.

At \(B=0\) and for positive weighted forbidden-pattern conditions, (1) simply excludes any set containing one of their scopes, recovering the earlier zero-loss support theorem (without additional all-completions assumptions). Hard and soft restrictions can coexist. The present positive-loss condition is genuinely different.

## 3. Dense actual pair bank gives a square-root budget exponent

For every pair of distinct basis coordinates, suppose the actual verified bank contains at least one two-bit forbidden pattern of penalty at least \(w>0\). These patterns can be different, overlapping and arbitrarily signed; they need not be compatible with a common Boolean gauge. For any set \(T\) of size \(s\), every internal unordered pair contributes at least \(w/4\) to its mean mass. Equation (1) implies
\[
w\binom{s}{2}/4\le B,\quad\text{i.e.}\quad s(s-1)\le8B/w.
\]
Thus \(d_B\le\min\{k,\lfloor(1+\sqrt{1+32B/w})/2\rfloor\}\). One can use the exact integer inequality without evaluating irrational square roots. The complete menu at budget \(B\) is enumerable in \(k^{O(1+\sqrt{B/w})}\operatorname{poly}(\mathrm{input})\), quasipolynomial at \(B/w=O(\log^2 N)\) for \(k,\mathrm{input}\le\operatorname{poly}(N)\). There is no assertion that such a low budget or dense actual pair bank exists in general.

For the simple actual positive pair-sum logical bank \(s_{ij}=x_i+x_j\), relaxing each Boolean readout to permit its single forbidden pattern 11 at unit cost gives exactly \(\binom{r}{2}\) losses for an assignment of Hamming weight \(r\). These sums arise from the prior two positive rows \((x_i,x_j,\bar s_{ij}),(s_{ij},\bar s_{ij},f)\) at the certified force \(f=0\). The complete bounded-loss projected menu consists of all subsets of size \(r\) with \(\binom r2\le B\), an exact analytic example of the square-root budget scale (and not a growing hard raw family). Each unit forbidden-pattern penalty here is a deliberate local objective; physical near cost is not silently identified with this relaxed logical count.

The general argument needs only actual local penalty means, not the AMO form of this example. The earlier omitted-tail and top-coefficient scope acquisition can furnish valid forbidden-pattern banks from actual affine readout identities. Arbitrary masks that are not genuinely forbidden cannot be inserted as target restrictions without proof.

## 4. Separate direct physical legal-cover and gap lower via actual row loads

A useful conditional application concerns the original actual proper cubic square inventory, with Boolean selected materials \(z\), physical row counts \(n_r\in\{0,1,2,3\}\), and the legal weight condition \(\sum_v z_v\le N/3\). Let \(q_i\) count rows with count \(i\), and \(D=q_0+q_2\) be the actual complement-parity residual. Cubicity gives
\[
q_0-q_2-2q_3=N-3\sum_vz_v\ge0,
\quad
\sum_r|n_r-1|=q_0+q_2+2q_3\le2D. \tag{2}
\]
No odd repair or assumed true affine parametrization of this arbitrary legal word is needed for (2).

For each forbidden pattern \(e\), suppose an actual physical proof load has been independently verified:
\[
\mathbf 1_e(z)\le\sum_r L_{er}|n_r-1|,\quad L_{er}\ge0, \tag{3}
\]
for EVERY physical Boolean word, where the left side tests its actual basis/representative bits. In particular, a physical readout identity
\[
z_i=c+\sum_j a_j z_{v_j}+\sum_r\lambda_r(n_r-1)
\]
can be checked by ordinary rational coefficient comparison on actual material indices and the constant term. If a projected pattern on \(T\) has positive omitted-tail-margin
\[
m_e=\operatorname{dist}(\bar y_T,\{0,1\})-r_T>0
\]
against the true bit values, the identity and triangle inequality imply that a word having that pattern must have \(\sum_r|\lambda_r||n_r-1|\ge m_e\), since \(z_i\) is actually a bit irrespective of its parity. Thus (3) holds with \(L_{er}=|\lambda_r|/m_e\). This is the earlier physical proof-load principle applied to the newly acquired projected clauses. Any additional equations/pins used for the identity must themselves have such a verified actual physical proof or be included as actual row residual combinations; arbitrary target-selecting pins do not justify (3).

Choose nonnegative weights \(w_e\), take the actual projected clause penalties \(\phi_e=w_e\mathbf 1_e\), and compute
\[
\Lambda_r=\sum_e w_e L_{er},\qquad \Lambda=\max_r\Lambda_r.
\]
Equation (2) yields
\[
\sum_e\phi_e(z)\le\sum_r\Lambda_r|n_r-1|\le 2\Lambda D. \tag{4}
\]
All actual overlapping row charges are included in the sum; no disjointness is assumed. One may use sharper previously proved row-count-dependent loads in place of (4), if separately verified.

For a proposed true legal gap threshold \(D_0\), enumerate the projected bounded-loss menu at \(B=2\Lambda D_0\). Use here only actual basis bits, penalties with (3), and hard restrictions that are necessary for ALL admissible arbitrary legal words under consideration (not merely exact affine solutions). Equation (4) proves that every legal word with \(D\le D_0\) projects into this menu. Consequently if this outer menu is completely enumerated and empty, no legal word has \(D\le D_0\); this is a genuine physical gap lower certificate using the bounded-loss acquisition. If nonempty, one only obtains a necessary projected cover. Correct physical backfill, any source solution, and near output require their own verified constraints and reconstruction; a candidate projected state need not be a true physical word.

An analogous exact local reconstruction/near upper can use the acquired menu under the original tolerant/chart hypotheses, but the present theorem supplies neither a global coordination algorithm nor a uniform small physical proof-load \(\Lambda\). At fixed positive normalized gap, the budget in (4) can be large; the dense-pair condition alone does not force quasipolynomial runtime. This scope separation is essential.

No raw experiment was made. The result is an exact output-sensitive bounded-local-loss acquisition theorem with a conditional true legal-gap-cover application, not a general NP inclusion or an optimizer lower bound.
