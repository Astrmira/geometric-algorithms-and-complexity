# A full-input sublinear-seed obstruction for exact cluster message passing

Use the original B3 with-replacement triple generator at \(p=13/25\) and \(m=\lfloor cn\rfloor\), for any fixed \(c>0\), in particular \(c=4\); vertices in each triple are distinct. A message-passing algorithm may see the **entire observed graph**, choose seeds after reading it (even obtain their exact hidden labels for free), and reblock the graph arbitrarily at each update. For any cluster of \(o(n)\) observed edge occurrences it can compute exact **single-vertex** likelihood messages from an arbitrary product of incoming single-vertex beliefs. No amount of such scheduling or exact local computation can turn sublinear initial seed support into linear support of non-prior marginals.

More precisely, for any fixed \(\epsilon\in(0,1/10)\) there is a constant \(\alpha_\epsilon>0\) so that with probability \(1-o(1)\) under both planted and null, uniformly over all strategies and all \(s=o(n)\) adaptive seeds, every run with clusters at most \(\alpha_\epsilon n/2\) edge occurrences ever marks at most
\[
 s+(1+2\epsilon)\frac{s+O_{\mathbb P}(1)}{1-3\epsilon}+O_{\mathbb P}(1)
\]
vertices. The tight-probability remainder can be chosen from a single graph-level random variable independent of the strategy. Consequently any deterministic \(s_n\to\infty,\ s_n=o(n)\) allows an upper bound \((2+o_{\mathbb P}(1))s_n\) uniformly for budget at most \(s_n\) and per-update \(o(n)\) cluster sizes. Bounded seed counts give \(O_{\mathbb P}(1)\) activated vertices. A loose path gives asymptotic factor-two sharpness for **number of nonprior marginals**, not their amplitudes or supervised accuracy. This is a restriction on a full-data inference interface, not a general lower bound for polynomial recovery/detection.

## Exact class of updates

Start with neutral Bernoulli-p messages on all but \(s\) seeded vertices. A seed may have arbitrary vertex-wise beliefs and can be selected adaptively, with the total union of initially/injected nonneutral vertices bounded by s. An arbitrary cluster update at target v may choose any subset \(C\) of input edge occurrences, including repeats by slot, and any product law \(\prod_i\nu_i\) on the relevant vertices. A vertex at which no previous message (nor an oracle seed) has differed from the prior must have \(\nu_i=\operatorname{Bernoulli}(p)\). At target v compute its normalized posterior probability after multiplying the product law by precisely the chosen factor potentials. Permit arbitrary processing of already-nonneutral messages and direction/cavity bookkeeping; e.g., a factor-to-variable likelihood is evaluated with target prior set to Bernoulli p to determine whether its contribution is neutral. Multiple unary outputs of one cluster can be considered separately. Only updates with positive normalizer are defined. The graph may control when, where and how to do these updates; it may not inject an independent analytic statistic as a new nonneutral unary except through the counted seed budget. A zero-normalizer alarm is not a unary marginal.

The single-edge weight on binary labels is exactly
\[
 f_e(z)=1+p^{-3}\prod_{i\in e}(z_i-p),
\]
the same rescaled \(0,25/13,25/169,3925/2197\) weights as B3. The actual posterior for the fixed-count normalized generator also has a label-dependent *global* normalization factor \(Z(z)^{-m}\). This theorem concerns product-belief message updates through observed edge factors, **not** an assertion that these updates compute the original posterior or include its global factor. In particular an exact full posterior, clusters with joint correlated messages, or dense external initialization are outside the interface. For general factor-graph and reconstruction context see [Mossel, Sly and Sohn, STOC 2025](https://arxiv.org/abs/2406.15957); the argument below is a direct certificate for bounded local-factor sets and arbitrary sparse correlated seed placement, not a use of an inference threshold from a different model.

## Deterministic subset witness for any new nonprior output

Keep a monotone set A containing every vertex at which an output has ever been nonneutral, plus possible bookkeeping vertices defined below. Fix an unmarked target v (whose input is the prior). Its output differs from p only if
\[
 \mathbb E\left[(z_v-p)\prod_{e\in C}\left(1+p^{-3}\prod_{i\in e}(z_i-p)\right)\right]\ne0
\]
under the product of incoming beliefs. Expand over edge subsets \(F\subseteq C\). The empty term is zero and any nonzero term must use v. Moreover every other vertex of degree one in this \(F\) must belong to A: otherwise there is an independent factor \(\mathbb E(z_i-p)=0\). Thus some witness \(F\) contains v and all its unmarked vertices other than v have degree at least two in \(F\). This is a leaf condition, not just an ordinary connectivity rule, and holds without restrictions on factor signs in individual terms. On such an update mark **all** vertices of \(F\), not only v, for analysis. Record its edges in a cumulative set E, marked by draw identity. For adaptive seeds one can place the whole eventual seed set into A at time zero in this analysis; this only enlarges the closure and avoids changing s mid-proof.

On an update let \(F'=F\setminus E\) be the newly used edges, \(f=|F'|\), and u the number of newly marked vertices. A newly marked vertex is in no old E edge by construction. There is at least one new edge, because v was not marked. Every new mark other than possibly v has degree at least two within \(F'\), and v has degree at least one. Let b count the already marked vertices touched by \(F'\); they each contribute at least one incidence. Hence
\[
 3f\ge2u-1+b=u-1+|V(F')|.
\]
If \(|V(F')|\ge(2-\epsilon)f\), this gives \(u\le(1+\epsilon)f+1\). Also if \(u>f\), the same displayed inequality gives \(|V(F')|\le2f\). In particular an inefficient small update must spend a bounded dense witness, not just pick an arbitrary fixed cluster identifier.

## Uniform small-set expansion and rare bounded exceptions

Under the original planted prior typical labels have high-label frequency bounded in a fixed neighborhood of p. Given any such labels, the probability for one sampled edge to lie in any prescribed vertex set of size v is at most \(C(v/n)^3\); the edge kernel is bounded, its global normalizer is bounded below (the positive all-high triples alone suffice), and draw slots are conditionally independent. The uniform null has the same bound. For any specified f and \(f\le v\le 2f\), the union bound on selecting a vertex set and f slots is
\[
 \binom nv\binom mf[C(v/n)^3]^f
 \ \le\ [C'(f/n)^{2-v/f}]^f .
\]
Use \(v=\lceil(2-\epsilon)f\rceil-1\) to count possible violations of \(|V(F)|\ge(2-\epsilon)|F|\) (small impossible widths contribute zero). Fixed f go to zero since \(2-v/f>\epsilon\). For a sufficiently small fixed \(\alpha_\epsilon\), every \(f\le\alpha_\epsilon n\) has \(C'\alpha_\epsilon^\epsilon<1/2\); summing using the fixed-f limit and the summable tail proves uniform expansion w.h.p. Atypical labels have vanishing prior probability. Separately, for each fixed integer \(K\), the number \(Z_K\) of nonempty edge sets \(F\) with \(|F|\le K,\ |V(F)|\le2|F|\) is \(O_{\mathbb P}(1)\), since the same union bound with \(v=2f\) has fixed finite expectation for each \(f\le K\). These are statements about actual present sampled slots and permit repeated triples.

Take \(K=\lceil1/\epsilon\rceil\). If \(f\ge K\), then \(u\le(1+2\epsilon)f\). At \(f<K\), an exception \(u>f\) contributes at most \(3K\) marks and consumes a member of the counted \(Z_K\) family, distinct at every such update because sets of newly used edge slots are disjoint. Therefore, uniformly across all rounds and all choices of clusters,
\[
 |A|\le s+(1+2\epsilon)|E|+3KZ_K .
\]
While \(|E|\le\alpha_\epsilon n\), expansion and \(V(E)\subseteq A\) imply
\[
  (1-3\epsilon)|E|\le s+3KZ_K.
\]
The condition on E is self-enforcing. If the cumulative edge count first exceeds \(\alpha_\epsilon n/2\), it cannot jump over \(\alpha_\epsilon n\) in one update since each update uses at most \(\alpha_\epsilon n/2\) edges. But the last inequality bounds this first crossing by \(o_{\mathbb P}(n)\) for sublinear seeds, a contradiction with high probability. This proves the claimed uniform result. For fixed \(\epsilon\) all estimates are high probability/tight remainders uniform over strategies; subsequently take \(\epsilon\) arbitrarily small to obtain the factor-two limsup for a diverging sublinear seed budget, without claiming a fixed rate on \(\alpha_\epsilon\).

An estimator that outputs a common baseline at untouched vertices and uses genuine unary departures only at marked vertices cannot weakly recover on this mechanism: for any centered normalized score vector with support restricted to \(o(n)\) marked vertices (subtracting a common baseline first), its correlation with the bounded population-centered hidden-spin vector normalized by \(\sqrt n\) is at most \(O(\sqrt{|A|/n})\) by Cauchy–Schwarz. No restriction is claimed for vertex-specific scores synthesized directly from the full topology, for detecting zero-normalizer events, or for recovering by changing the allowed messages.

## Sharpness for support, and a warning about zero seeds

On a loose path with edges \(\{v_{i-1},s_i,v_i\}\) for \(i=1,\ldots,\ell\), seed \(v_0,s_1,\ldots,s_\ell\) all high. Sequential singleton edge updates create exactly one additional nonneutral marginal at each step. In standardized coordinates the fresh target mean is \(\beta m_{v_{i-1}}m_{s_i}\ne0\), because no other incoming factor is used, the fresh target begins neutral, and its prior second moment is one. Thus \(s=\ell+1\) seeds can mark \(2s-1\) vertices. The magnitudes may decay; this is not global detection or accuracy. Under the fixed planted law restrict to triples entirely within the high class. With high probability there are \(\Theta(n)\) such slots, and conditional on the class and the set of such slots they are independent uniform draws on that class. The fixed-\(\ell\) path exists w.h.p. there, and likewise in the full null graph: count injective vertex and slot embeddings, whose expectation is \(\Theta(n)\). Embeddings with disjoint slot sets are independent; if they share \(q>0\) slots and are compatible then at least \(2q+1\) distinct vertex identifications are forced by the loose-path subforest, giving \(O(n)\) total for each fixed overlapping pattern after multiplying by \(O(n^{-3(2\ell-q)})\). Thus variance is \(O(n)\). A sequence of lengths growing sufficiently slowly is available by diagonalizing the fixed-length statements. This demonstrates that a universal leading constant below two is impossible for support, even with genuine planted-true seeds.

Conversely a finite **Pasch** four-edge core can generate nonneutral output even with no seeds in one exact cluster update at biased p: the all-edge term contributes the third centered moment \(p(1-p)(1-2p)\) at the target and second moments elsewhere. So a zero-seed exact-block algorithm does **not** remain identically at the prior on every finite graph, unlike singleton BP; the tight random graph bound above is the correct scope. This also explains why simply transferring a singleton BP fixed-point theorem to arbitrary exact local reblocking would be unsound.

## Replay

Run python3 -B check.py. Exact rational marginals on finite product-prior clusters independently verify the subset witness, the genuine unseeded Pasch response (with neutral singleton controls), and the sharp support count for a 12-edge loose path. Finite replays are not the random graph asymptotic argument.
