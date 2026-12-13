# Adaptive star-access barrier for no-label planted triples

Use the original B3 law at \(p=13/25\), including its fixed number \(m=\lfloor cn\rfloor\) of independent draws **with replacement**, and distinct vertices within a draw. In particular take \(c=4\). Allow an adaptive observer to ask for all triples containing any selected vertex (a **star query**) or to inspect an arbitrary draw slot. A star answer even reports the original slot index of each returned triple; hence the observer learns exact multiplicities and which other slots do not meet the star. Choices can depend on the entire transcript and private random coins. Do not reveal global degrees or any other summary for unqueried vertices.

**Theorem.** For every fixed \(c>0\), the total variation distance between the entire planted and null transcripts tends to zero under every strategy using \(q=o(n^{2/3})\) queries in this mixed access model. This holds with no constraint on computation, nonlinearity, or adaptive choice of the next vertex or slot. For any fixed positive target distinction in transcript TV this implies an \(\Omega_c(n^{2/3})\) query lower bound. For sufficiently small fixed \(\varepsilon>0\) the same proof keeps TV bounded away from 1 at \(q=\lfloor\varepsilon n^{2/3}\rfloor\). It does **not** prove a matching upper bound or bar algorithms that read the full input, preprocess all vertex degrees for free, or use a different access model. It is not a low-degree polynomial lower bound, an impossibility claim at density four with full data, or a solution of the existing polynomial-time frontier.

Related context: [Huleihel, Mazumdar and Pal, JMLR 2024](https://www.jmlr.org/papers/volume25/22-0395/22-0395.pdf) consider adaptive **adjacency-entry** access for a different planted dense-subgraph model. Their query primitive and planting law do not give this result. The present proof uses a special property of the pure centered third-order kernel, not just counting raw collisions or the density of the alternative.

## Exact conditional transcript probability

Let \(t_i=(\sigma_i-p)/\sqrt{p(1-p)}\), where hidden \(\sigma_i\) are iid Bernoulli p before excluding the empty cover, and \(\beta=((1-p)/p)^{3/2}\). The relative weight of a triple is \(f_\sigma(e)=1+\beta \prod_{i\in e}t_i\). Its values for zero through three high labels are \(0,25/13,25/169,3925/2197\), as in the original B3 generator after constant rescaling. Write \(\mathcal B=\binom n3\), and let \(Z_\sigma=\mathcal B^{-1}\sum_e f_\sigma(e)\). For a realized transcript \(\tau\), let \(S\) be the set of vertices asked in star queries, \(R\) its list of actually exposed triples (with distinct slot identities, and with possible repeated triple contents), \(r=|R|\), and \(U=[n]\setminus S\). Conditional on the strategy's random coins, a transcript is a deterministic function of the input. For any given transcript in the null support:

* Exactly the slots shown in \(R\) have contents fixed to the values displayed in the transcript;
* Each unshown slot must avoid \(S\); there are no further constraints on its content.

To verify sufficiency, feed the fixed visible slots and arbitrary avoiding slots to the strategy in chronological order. Each star or slot answer will reproduce the transcript, so each adaptive next choice is identical. Consequently the exact conditional likelihood ratio is
\[
 L_\sigma(\tau)=
 \left(\prod_{e\in R} f_\sigma(e)\right)
 \frac{\left(1+\beta\,e_3((t_i)_{i\in U})/\binom{|U|}{3}\right)^{m-r}}{Z_\sigma^m},
 \qquad
 e_3(t)=\sum_{i<j<k}t_it_jt_k .
\]
In particular the infinite collection of zero-count answers is **not dropped**. Its entire likelihood correction is the elementary symmetric sum on unqueried vertices. Null supports every possible transcript of the conditional planted graph.

## Uniform control of the negative information

Fix \(t\ge1\) as a tail parameter, and condition the label prior on event \(\mathcal A=\{n/3\le\sum_i\sigma_i\le2n/3,\ |\sum_i t_i|\le C_1\sqrt{nt}\}\), where \(C_1\) is a fixed sufficiently large constant. Write \(\rho=\Pr(\mathcal A^c)\) under the **unconditioned iid** labels, so \(\rho=O(e^{-t}+e^{-c_1 n})\) by bounded sum concentration. Conditioning on this event changes the original nonempty-label model by \(O(\rho)\) in TV. For any queried set \(S\) of size at most q, typical labels in \(\mathcal A\) have
\[
 \left|\sum_{i\in U} t_i\right|\le C_2(\sqrt{nt}+q),\quad
 \sum_{i\in U}|t_i|^2+\sum_{i\in U}|t_i|^3=O(n).
\]
Newton's identity \(6e_3=S_1^3-3S_1S_2+2S_3\) gives
\[
 |e_3((t_i)_{i\in U})|\le C_3(q+\sqrt{nt})^3.
\]
The same bound applies to the complete array. Take \(q+\sqrt{nt}\le c_2 n\) for a sufficiently small model constant (as happens eventually in the limit of interest). Then the denominators \(\binom{|U|}{3}\) and \(\mathcal B\) are of order \(n^3\) and the logarithms of their normalized weights are bounded by twice their deviations from 1. For **all** transcripts, all typical labels, and all adaptively produced queried sets, the multiplicative correction in the likelihood formula is at most
\[
 e^{\eta},\qquad \eta=C_4(q+\sqrt{nt})^3/n^2 .
\]
Its reciprocal obeys the same bound. No concentration statement about an adaptively chosen set of labels is assumed; its entire label sum is bounded by subtracting at most q bounded summands from the typical global sum.

## Positive information is peelable with high probability

Name each newly queried vertex, and name all vertices in an exposed triple immediately after reading that slot for the first time. Read genuinely new star slots in increasing slot order, after first announcing the new slot indices of the batch. This extra ordering convention does not decrease the given oracle's power. Call the transcript good if each new exposed triple has at least one fresh vertex (not named before this exposure; a just-queried star pivot is already named). On a good transcript each new positive factor has a vertex that appears in no earlier factor. Integrating backward in this ordering under **unconditioned iid** labels, the last factor integrates to 1 since \(\mathbb E t_i=0\) at that fresh vertex; continue inductively. Thus \(\mathbb E_{\rm iid}\prod_{e\in R} f_\sigma(e)=1\) exactly for every good transcript. The product is nonnegative, so
\[
 \mathbb E_{\sigma\mid\mathcal A}\prod_{e\in R}f_\sigma(e)\le\frac1{1-\rho}.
\]
This distinguishes a loose hypergraph collision from an actually nonpeelable family. A triple with one reused other vertex can still be peeled, and arbitrary repeated pairs of labels cause no issue as long as one vertex is new.

Here are uniform bounds on the probability of failing the sufficient good-transcript condition. Conditional on any fixed typical labels and on the prior transcript, the unexposed slots are independent and each is conditioned solely on avoiding the previously queried stars. For a new star pivot \(v\), its incident probability in one such slot is at most \(C_5/n\): the kernel is bounded, there are \(O(n^2)\) triples containing v, while \(\Omega(n^3)\) avoiding triples have weight bounded away from zero (e.g. all high). The number of new slots has an adapted Binomial mgf upper bound \(\mathbb E e^{\Delta r}\le \exp(C_5 m(e-1)/n)\). Direct slot queries reveal at most one new entry. Iterating conditional mgfs gives
\[
 \Pr(r>R_0)\le e^{-t},\qquad R_0=\lceil C_6 q+t\rceil
\]
for fixed \(C_6\). The same holds under the uniform null.

At the start of a star batch announce its slot identities but not contents; conditional on these identities, the contents are iid according to the law additionally conditioned on containing v. For a genuinely new slot read in that star, the chance its **two other vertices** are in a set of \(K\) already named vertices is at most \(C_7 K^2/n^2\): the numerator has \(O(K^2)\) bounded-weight choices and the denominator has \(\Omega(n^2)\) choices with two high unqueried endpoints (either possible pivot label gives strictly positive weight there). This bound holds even conditional on preceding contents in the same batch. For a direct scan of one previously unexposed slot, the chance that **all three** vertices are already named is at most \(C_8(K/n)^3\), using the avoiding-slot law, no larger at these budgets. Stop analytically at \(R_0\) exposures so at most \(q+3R_0\) vertices are named. A union bound in the sequential, conditionally valid exposure process gives under either null or typical-label planting
\[
 \Pr(\text{not good})\le e^{-t}+C_9 R_0(q+3R_0)^2/n^2 .
\]
This controls the actual planted probability of bad transcripts, not just their null probability.

## Finite bound and statistical consequence

On the good transcripts, the typical-mixture likelihood ratio is at most \(e^\eta/(1-\rho)\), by the exact peel identity and the uniform correction bound. The total positive mass of the likelihood excess on bad transcripts is at most their **planted** probability. Adding the label truncation error gives a bound of the form
\[
 {\rm TV} \le
 O(\rho)+\left(\frac{e^\eta}{1-\rho}-1\right)
 + e^{-t}+ C_9 R_0(q+3R_0)^2/n^2.
\]
The constants can depend on fixed \(p,c\), and the expression can always be capped at 1. The same estimate holds after conditioning on and then averaging the strategy's random tape, uniformly in the strategy. For \(t=2\log n\), all the terms vanish at \(q=o(n^{2/3})\). For \(q=\lfloor\varepsilon n^{2/3}\rfloor\), the limiting upper bound is at most \(e^{C_4\varepsilon^3}-1+O_c(\varepsilon^3)\), giving the claimed positive-advantage lower bound and excluding strong detection at sufficiently small constants. Passing to unordered adjacency lists by forgetting slot indices can only decrease variation.

### Higher-order scope

The mechanism also works for a fixed r-uniform analogue, \(r\ge3\), with a bounded nonnegative pure rank-one kernel \(1+\beta\prod_{i=1}^r t_i\) from a bounded centered finite-alphabet prior, assuming normalizers exist on an event of probability \(1-o(1)\). At fixed linear draw density the same argument gives TV convergence for \(q=o(n^{1-1/r})\). In fact under a bounded typical sum bound, each Newton power sum \(S_j=O(n)\) for \(j\ge2\) is at most a constant times \((q+\sqrt{nt})^j\), so \(|e_r|\le C_r(q+\sqrt{nt})^r\) and the correction exponent is \(O((q+\sqrt{nt})^r/n^{r-1})\). The star denominators are \(\Omega(n^{r-1})\) uniformly under typical labels: given any pivot spin, the average product over the other \(r-1\) distinct avoiding coordinates is \(e_{r-1}/\binom{|U|-1}{r-1}=o(1)\) by the same bound, hence the mean kernel weight is \(1+o(1)\); the all-avoiding normalization is bounded similarly. A no-fresh star event requires all \(r-1\) other vertices to be already named and has probability \(O((K/n)^{r-1})\). Backward leaf integration is unchanged. The assumption r≥3 is material for this reasoning: the global typical-sum correction is \(O(n^{1-r/2}t^{r/2})\) and need not vanish at r=2.

## Replay

Run python3 -B check.py. The standard-library exact rational test compares exhaustive transcript laws against the displayed likelihood formula on \(n=6,m=2\), for a fully adaptive two-star policy and two different mixed slot/star policies (including an adaptive star selected after a slot read). It independently verifies four positive-factor identities: fresh-leaf peeling, reusable pairs, a Pasch core, and a repeated triple. These small controls verify the law and show why deleting the peeling hypothesis would be invalid; the asymptotic proof uses the analytic bounds above.
