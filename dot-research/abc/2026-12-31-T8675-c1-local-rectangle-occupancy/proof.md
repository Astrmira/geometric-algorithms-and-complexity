# C1: A local rectangle-occupancy transfer removes the definability requirement for geometric inner proxies

This is an independent sample/measure transfer lemma, useful beyond analytic surfaces. It cannot replace a geometric proof of true inner rectangles; critically it requires a finite **outer rectangular cover of the errors**, not only a small total omitted area. It also allows the proxy choices and their component selection to depend on the particular inquiry or sample without increasing the shatter exponent of any proxy family.

## 1. Almost-sure local upper occupancy for arbitrary axis rectangles

Let \(P_N\) be iid labels with any fixed probability density \(f\) on a compact parameter-plane rectangle. Fix a measurable good core \(G\) on which density is at most \(u<\infty\); no lower bound is needed for this lemma. Write \(n_G(Q;N)\) for the number of sampled labels with parameter in \(G\cap Q\).

There exist, almost surely for all sufficiently large \(N\), exceptional good-label sets \(E_N\) of size at most \(C N/(\ln(2+N))^b\) for any prescribed fixed \(b>0\), such that for every axis-parallel rectangle \(Q\) containing at least one nonexceptional good label of that prefix,
\[
 n_G(Q;N)\le C_0 u N |Q|+C_b\ln\ln(4+N). \tag{1}
\]
The leading \(C_0\) is absolute and the additive constants may depend on the compact parameter domain, \(u,b\). The bound counts **all** good labels in the rectangle, including exceptional ones. Degenerate rows/columns are permitted and have zero area.

Proof: use dyadic prefix epochs \(L=2^j,\ L\le N\le2L\) and inspect the actual prefix of length \(2L\). If two good sampled labels have first or second coordinate distance \(\le L^{-4}\), conditioning on one point, the other good label has probability at most \(C u L^{-4}\) to lie in that coordinate band (the other coordinate has bounded length). Union over at most \(O(L^2)\) pairs gives \(O(L^{-2})\), summable in \(j\). Therefore almost surely eventually no rectangle with either axis width at most \(L^{-4}\) contains two good labels in a whole epoch. This addresses arbitrarily thin and degenerate rectangles without any discretization loss.

For larger rectangles through a fixed parameter \(p\), let the dyadic envelopes be centered at \(p\) of the form \(E_{st}(p)=[p_x-s,p_x+s]\times[p_y-t,p_y+t]\), with \(s,t\) powers of two from \(L^{-4}\) up to twice the fixed parameter-domain diameter (include one extra edge scale if needed). There are \(O(j^2)\) envelopes. Any rectangle \(Q\ni p\) with both sides \(>L^{-4}\) and inside the fixed parameter domain is contained in one envelope of area at most \(16|Q|\), by rounding its side lengths up independently. A rectangle outside the domain may first be intersected with it; this only decreases area, and preserves the contained good labels.

Conditional on a particular label \(p\in G\), the number of **other** good labels inside any one envelope in the size-\(2L\) prefix is binomial with mean at most \(2Lu|E_{st}|\). For a binomial with mean at most \(\nu\), the elementary exponential-moment bound at parameter \(\ln2\) gives
\[
 \Pr[X>2\nu+T]\le e^{-T\ln 2}
\]
since its mgf is at most \(\exp(\nu(2-1))\) and \(2\ln2>1\). Put \(T_j=A\ln(2+j)\). Declare an inspected good label exceptional in the epoch if any of its envelopes has count exceeding \(1+4Lu|E_{st}|+T_j\), including that label itself. A union over envelopes shows its conditional probability of being exceptional is \(O(j^2 e^{-T_j\ln2})\le C j^{-B}\) for any prescribed \(B\) on choosing \(A\) sufficiently large. Hence the expected **total** number of exceptional good labels in the length-\(2L\) prefix is at most \(C(2L)j^{-B}\). Markov at threshold \((2L)j^{-B/2}\) and Borel–Cantelli over \(j\) (choose \(B/2>\max(b,2)\)) show eventually the epoch exception fraction is at most \(j^{-B/2}\), on one probability-one event. The coordinate separation event above also holds eventually.

For any \(N\in[L,2L]\), any nonexceptional good label of the original epoch prefix stays nonexceptional for the resulting upper count bound on the shorter actual prefix: all counts there are smaller. The envelope comparison and \(L\le N\) give
\[
 n_G(Q;N)\le1+64uN|Q|+T_j
\]
when it contains such a point, or count at most one for a thin-axis rectangle. This proves (1) for all \(N\) in the epoch simultaneously. One may define \(E_N\) using just the actual prefix as the set of good labels lying in any rectangle violating the displayed count bound (with \(T_j\asymp\ln\ln N\)); on the good epoch event this set lies in the restricted epoch exception set proved small. Thus this proof does not require using future sample labels in an online choice of the exceptional substock. For a fixed \(N\) the same direct calculation without dyadic blocks gives \({\bf E}|E_N|\le C N/(\ln(2+N))^B+O(N^{-1})\) for arbitrary desired \(B\), by marking all good labels on a coordinate-collision event of probability \(O(N^{-2})\).

## 2. Deterministic outer error rectangles for vertical strips

Let a true piece \(T\) lie between lower and upper vertical endpoint functions \(\alpha(x)\le\beta(x)\) on a horizontal interval \(K\), with arbitrary strict/closed boundary conventions. Suppose its bounding axis rectangle \(Q_T\) has vertical span \(W\) and \(|T|\ge c|Q_T|=c|K|W\), and \({\rm TV}(\alpha)+{\rm TV}(\beta)\le C W\). Divide \(K\) into \(q\) equal subintervals. Within each subinterval, take an open rectangle between the supremum of \(\alpha\) and the infimum of \(\beta\), discarding it if the endpoints cross. Every such rectangle is truly inside the trace (in its open interior when the endpoints are true ball roots; if the piece is an entire specific closed-boundary trace, use only that particular trace). The omitted part of that vertical subinterval is covered by two closed rectangles, the strips between \(\inf\alpha,\sup\alpha\) and between \(\inf\beta,\sup\beta\), plus the vertical subdivision rows, viewed as zero-area rectangles. If the inner endpoints cross, the two outer strips overlap and still cover the whole piece. This follows because \(\inf\alpha\le\inf\beta\), \(\sup\alpha\le\sup\beta\) and \(\sup\alpha\ge\inf\beta\) in that case. Constant endpoints may give degenerate zero-area outer rectangles, covering boundary labels. One-sided endpoint limits may be used in the interior strips, with the actual subdivision rows separately covered.

Thus at most \(q\) inner rectangles and \(O(q)\) outer error rectangles suffice, with total outer **area** at most
\[
 (|K|/q)[{\rm TV}(\alpha)+{\rm TV}(\beta)]
 \le (C/(cq))|T|. \tag{2}
\]
This covers omitted labels, not just almost all area. Any additional completely null trace parts need to be covered by finitely many degenerate axis rectangles (e.g. isolated parameter rows, or constant stationary-level horizontal lines); arbitrary curved null graphs are not automatically covered by this lemma. If one only needs a result for deterministic measures, null parts do not matter, but here they matter for queries chosen after seeing a sample.

## 3. Abstract local-density proxy transfer theorem

Let \(X:D\to\mathbb R^3\) be a fixed injective chart on compact rectangle, and \(\mu=X_*[f\,dx\,dy]\) any fixed probability density on it. Queries are actual ordinary balls; hence their trace family has fixed VC dimension and the standard one-sided mass/count upper bound (9) from c1_analytic_revolution_fixed_law_sublog:
for every fixed \(\kappa>0\), eventually almost surely simultaneously for all true ball traces with \(n_B\ge\kappa\ln N\),
\[
 \mu(B)\le A_\kappa n_B/N. \tag{3}
\]
This is the one-ghost elementary relative tail bound for the **original ball family only**; no proxy definability is required. It also has polynomial-tail failure \(O(N^{-3})\) for suitable constant \(A_\kappa\). Ordinary balls in Euclidean space are a standard measurable VC family; projection events on actual samples can be seen directly from finite-dimensional ball parameters (or use usual outer-probability VC bounds).

Suppose the following local geometric mechanism is available. For every desired small fixed macro diameter, there is a finite fixed chart cover by parameter macrorectangles, with each point covered at most \(M_0\) times independently of the chosen diameter/accuracy. Within it, whenever a ball is still unhit after an \(O_{\mu,\epsilon}(R)\)-size actual anchor purchase (in measure and eventually iid-prefix senses, with any anchor exceptions included), each of its good hits lies within positive-area true pieces \(T_i\subset B\) of that cover, plus possible pieces covered by finitely many degenerate axis rectangles. The pieces are uniformly bounded in number after the macro cover is fixed, possibly query-dependent or \(R\)-dependent. They have mutually disjoint interiors within each macro so total multiplicity is at most \(M_0\) almost everywhere. Each \(T_i\) lies in a bounding axis rectangle \(Q_i\) within its macro, with \(|T_i|\ge c|Q_i|\) for a fixed \(c>0\) chosen before refining the macro diameter. For every desired fixed \(\zeta>0\), actual inner rectangles \(U_{B,i}\subset T_i\) cover each piece except a set contained in a union of actual axis outer error rectangles of total area at most \(\zeta |T_i|\). The number of both inner and outer rectangles has a uniform bound depending on the macro cover and accuracy, not \(R,N,k\), even if the proxies themselves are not definable. Section 2 is one sufficient way of proving this assumed true geometric covering. Isolated null rows are included in the finite degenerate rectangles rather than silently thrown away. These are explicit hypotheses; arbitrary curved strips need not satisfy them.

Then the fixed-law vanishing full-log conclusion holds in measure and iid all-prefix forms. Here is the proof, including how to choose the constants without circularity.

Fix desired \(\epsilon,\kappa>0\). Choose a truncation \(g=f1_{\{\ell\le f\le u\}}\) of mass \(\ge1-\epsilon/2\). By the strong rectangular L² differentiation theorem (as proved using iterated maximal operators in c1_analytic_revolution_arbitrary_density), for each \(\eta>0\) there is a Borel \(G\) of mass \(\ge1-\epsilon\) with \(\ell\le g(p)=f(p)\le u\) on \(G\), and fixed \(\delta_0>0\) so
\[
 \int_Q |g(x)-f(p)|dx\le\eta f(p)|Q|
 \quad(p\in G,\ Q\ni p,\ {\rm diam}(Q)\le\delta_0). \tag{4}
\]
If needed for the anchor construction remove a fixed thin chart-boundary strip after initially selecting a larger core. Choose \(\eta\le c/2\) (arbitrarily smaller for measure error, or for the anchor step). Refine the geometric macro cover to diameter \(\le\delta_0\), possible by hypothesis with \(c,M_0\) unchanged. If a piece \(T_i\) contains a point \(p\in G\), (4) gives
\[
 \mu(T_i)\ge \int_{T_i}g
 \ge f(p)|T_i|-\eta f(p)|Q_i|
 \ge(\ell/2)|T_i|.
\]
Consequently for the pieces containing any good point,
\[
 \sum_i |T_i|\le (2M_0/\ell)\mu(B). \tag{5}
\]

For the finite sample, add a generic ball net at absolute threshold \(\lceil k/4\rceil\) on bad labels outside \(G\), of almost-sure eventual and expected cost \(\le C\epsilon R\ln(2+R)\) (factor two for SLLN). Add another generic ball net at threshold \(\lceil k/4\rceil\) on exceptional good labels from Section 1. The latter is \(o(R)\) uniformly on eventual prefixes, since \(|E_N|=O(N/(\ln N)^b)\), \(\ln(2+R)\le O(\ln N)\), and choose \(b>2\). A heavy ball avoiding these purchases and the anchor has at least \(n_B-k/2\ge n_B/2\) good nonexceptional labels, all in the asserted true pieces or finite degenerate rectangles.

Only sum outer rectangles associated to pieces that actually contain an omitted nonexceptional good label, and only count an outer rectangle if it contains one of those labels. For each, (1) upper bounds its number of all good labels (including exceptions) by its area term plus additive \(C_b\ln\ln(4+N)\). The total number of outer/degenerate rectangles is a fixed \(J\). By their assumed total areas and (5), omitted nonexceptional good count is at most
\[
 C_0uN\,\zeta(2M_0/\ell)\mu(B)+C_b J\ln\ln(4+N). \tag{6}
\]
This is valid even if rectangles overlap or extend beyond their true pieces, since it is an upper bound. For \(k\ge\kappa\ln N\), first use (3) to choose the constant \(A_\kappa\), then choose \(\zeta\) so the first term in (6) is \(\le n_B/8\); \(M_0,u,\ell,A_\kappa\) are fixed independently of the proxy accuracy. Once chosen, \(J\) is fixed, so the second term is \(o(\ln N)\le n_B/8\) for sufficiently large \(N\) depending on these constants. Thus at least \(n_B/4\ge k/4\) actual labels of a missed heavy ball lie in its true inner rectangles. One of at most a fixed number \(L'\) of them is \(\lceil k/(4L')\rceil\)-heavy, and the known actual strong-net bound for planar axis-parallel rectangles buys \(O_{L'}(R[1+\ln\ln(4+R)])\) original labels hitting these rectangles. This proves the total eventual uniform size bound \(O_{\epsilon,\kappa,\mu}(R[1+\ln\ln(4+R)])+C\epsilon R\ln(2+R)+o(R)\) for all \(k\ge\kappa\ln N\). For lower \(k\), simply \(\tau_k\le kR\) and \(\ln(2+R)\ge(1-o(1))\ln N\) there; take countable \(\epsilon,\kappa\downarrow0\).

For the measure version add a generic restricted bad-mass net at absolute threshold \(1/(2R)\). Any missed heavy ball has good mass at least half its total, lying in the true pieces (degenerate rectangles have zero mass). On every piece with good mass, use (4) on its bounding rectangle and any point in \(G\cap T_i\); the omitted good mass is at most \((\zeta+\eta/c)f(p)|T_i|\), whereas \(\mu(T_i)\ge(1-\eta/c)f(p)|T_i|\). Choose \(\eta,\zeta\) sufficiently small in terms of \(c,M_0\) to get total omitted good mass \(\le\mu(B)/4\). The true inner rectangles then contain \(\ge1/(4R)\) mass. Their measure-net bound follows from finite empirical approximation and the planar rectangle theorem, as before. This and the bad net yield the measure little-o bound. No extra sample uniformity assumption on the outer proxy family is needed.

This theorem avoids all model-theoretic VC requirements for proxy families: the only query-complexity VC step is (3) for standard true balls. For arbitrary nonanalytic geometry the **actual** remaining problem is obtaining true relative-area pieces with finite inner/outer rectangle covers. Neither an approximate area from a planar surrogate nor an omitted set merely known to have tiny measure meets the hypothesis.

## Independent finite control

check.js checks the local centered dyadic-envelope construction including thin axes, and integer-column discrete vertical-interval pieces where inner rectangle endpoints cross; it verifies every omitted actual label is inside a listed outer strip or subdivision row and the exact total error-area bound by endpoint variation. It does not test the asymptotic occupancy tail or geometric realizability of arbitrary proxy pieces. The previous analytic curvature-line construction gives actual physical strip examples; the transfer lemma is conditional on such a geometric decomposition.
