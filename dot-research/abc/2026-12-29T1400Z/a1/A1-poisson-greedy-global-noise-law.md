# A1: global noise law and large-noise asymptotics for the critical greedy label and full path

**Scope.** Same homogeneous high-dimensional Poisson external-query, true directed kNN critical limit as preceding A1 packages, not arbitrary graph/data. In the sequential limit, fixed physical noise is first converted to the lognormal radial marks and common ER(p) graph, then its amplitude sigma is varied. This package is a different result from old-target true-nearest recall: it concerns old versus new **output** or **entire path** equality. First-order small-noise law was proved in A1-poisson-greedy-output-stability. We now obtain a global qualitative law (strict complete monotonicity in noise variance) and explicit opposite-end asymptotic.

Let T_i be the rank-one Poisson times, W_i=exp(sigma Z_i+sigma^2/2) iid, old order by T_i and new order by T_iW_i. The real undirected graph is shared ER(p), and virtual external start has common independent Bernoulli(u) edges. Both select earliest neighbor (then strictly earlier on each step), terminating at no earlier neighbor. Write q=1-p,v=1-u, and assume 0<p,u<1, as in finite critical beta,b with p=Phi(2 beta), u=Phi(2 beta-b). Denote terminal agreement R_F and full label-sequence agreement R_P. Define epsilon_sigma=phi(sigma/2)/sigma.

## Theorems

1. In variance time t=sigma^2, each of R_F(sqrt(t)), R_P(sqrt(t)) is a Laplace transform of a probability measure on (0,infinity). In particular each is continuous at 0 with value 1, strictly decreasing from 1 to 0, and strictly completely monotone on (0,infinity): (-1)^k times its kth derivative is positive for every nonnegative integer k.

2. As sigma tends to infinity,
\[
R_F(\sigma)\sim \epsilon_\sigma\big(u A_1^2+v A_0^2\big),\qquad
R_P(\sigma)\sim \epsilon_\sigma\frac{u\pi}{1-vq},
\]
where
\[
A_1=\sqrt{\frac{\pi}{1-vq}},\qquad
A_0=\sum_{n\ge0}\frac{\Gamma(n+1/2)}{n!}\,p q^{2n}
\sum_{i=n+2}^\infty u v^{i-2}\prod_{r=n+2}^{i-1}(1+pq^{r-1}).
\]
The large-noise coefficient for exact true-nearest label agreement is π (previous label-retention theorem). For all 0<p,u<1,
\[
0<\frac{u\pi}{1-vq}<uA_1^2+vA_0^2<\pi.
\]
Thus both greedy statistics are strictly less stably retained than the exact nearest at the large-noise end as well as infinitesimally at zero. The inequalities at these two ends do not establish an all-sigma ordering against nearest agreement.

Example p=u=1/2: normalized large-noise coefficients (divided by π) are nearest 1, terminal .86313062442, path 2/3. At p=.2,u=.05 they are 1, .50266931266, .20833333333 respectively.

## Proof 1: explicit reversible diffusion coupling

Build an actual variance-time process on positive positions by T_i(t)=T_i(0)exp(B_i(t)+t/2), with independent Brownian motions. Give each label a stationary unique iid uniform tag to track identity; its graph, start-edge mark and additional hash marks persist. One-time positions remain unit-intensity Poisson since E exp(-B(t)-t/2)=1. In log coordinate x=log T the diffusion is Brownian with drift +1/2 and invariant intensity e^x dx. Its transition density satisfies detailed balance with respect to that sigma-finite measure: multiply the Gaussian density of y-x-t/2 by e^x and obtain a symmetric expression in x,y. Equivalently, the two-time Poisson process of pairs (T_i(0),T_i(t)) is invariant under exchanging coordinates. Independently attach unchanged tags, Bernoulli start marks and ER graph edges, making the full two-time decorated state reversible; independent Brownian increments establish the Markov property.

Let P_t be this stationary reversible Markov semigroup. It is a symmetric contraction on L2. Strong continuity follows first for local cylinder functions: restrict to positions in [a,b] inside (0,infinity), bounded continuous functions of their coordinates and finite decorated induced graph plus marks. Each present atom moves continuously; expected number crossing a boundary into/out of the window tends to zero (stationarity and dominated convergence on the finite starting window make the incoming expectation equal the outgoing expectation). Thus local functions converge in L2. Such cylinders, allowing larger windows and finite local marks, generate the full labelled state; approximate in L2 and use contraction to extend strong continuity.

Add iid fair random signs, one per label, independent of graph and coordinates; for path use independently assigned fair signs indexed by all finite ordered sequences of labels (countable), included as persistent marks. For either outcome O define f(state) as the sign assigned to its output label/sequence. Then ||f||_2=1, and E[f(state_0) f(state_t)] is exactly outcome agreement because unequal outcomes carry distinct independent signs. The spectral representation of a strongly continuous self-adjoint contraction Markov semigroup gives
\[
R_O(\sqrt t)=\langle f,P_t f\rangle=\int_{[0,\infty)}e^{-t\lambda}\,d\mu_O(\lambda).
\]
The spectral measure is a probability. The large-noise limit zero proved below excludes mass at lambda=0. Differentiating for positive t is justified by boundedness of lambda^k exp(-t lambda) on [0,infinity); all alternating derivatives are strictly positive. No assumption about monotonic path length, fixed graph outcomes, or pointwise monotonicity in individual noise realizations is used.

## Proof 2: rare cross-points and exact Palm factorization

For sigma>0 the original/new paired atom process on positive x,y is Poisson with joint intensity
\[
\Lambda_\sigma(dx,dy)=\frac{\epsilon_\sigma}{\sqrt{xy}}\exp\!\left[-\frac{\log^2(y/x)}{2\sigma^2}\right]dxdy.
\]
This follows by expanding the lognormal density. Both marginals are Lebesgue measure, and the intensity is symmetric. Its mass I_sigma(x,y) in [0,x] times [0,y] is <=4 epsilon_sigma sqrt(xy) and <=min(x,y).

Under Palm conditioning on a designated common atom at (x,y), let g_e(x) be the probability that this atom, in the old marginal process alone with time x, becomes the terminal, given its start-edge bit e in {0,1}. For fixed x,y, old and new terminal-Palm events become independent conditional on the designated bit as sigma->infinity. Indeed for finite L>=max(x,y), partition all other atoms into being within the old [0,L] only, new [0,L] only, and both. These are independent Poisson restrictions; the both part has mean <=4 epsilon_sigma L, tending to zero. Old-only and new-only projections can be coupled to independent rate-one PPPs with probability loss at most that missing mass. On the no-other-common event, graph edges and start marks of respective finite sets are independent conditional on the designated atom's bit (all their internal pair-edge sets are disjoint). The events depend only on those restricted sets unless a first start neighbor is beyond L, with probability <=exp(-uL) even under Palm. First sigma->infinity then L->infinity yields the asserted conditional factorization.

Campbell/Mecke counts identical-terminal event by its unique common selected atom. Necessarily no other start-edge atom precedes x in old time or y in new time, since a later terminal cannot follow an earlier first hop. For each atom in the union of the two preceding sets this absence is an independent Bernoulli mark requirement. Thus the conditional joint terminal probability is no greater than exp[-u(x+y-I_sigma)] <= exp[-u(x+y)/2], uniformly in designated bit. Against dxdy/sqrt(xy) this is integrable. Dominated convergence in the Campbell integral, divided by epsilon_sigma, gives terminal coefficient
\[
u\left(\int_0^\infty x^{-1/2}g_1(x)dx\right)^2+
v\left(\int_0^\infty x^{-1/2}g_0(x)dx\right)^2.
\]

## Proof 3: evaluate the Palm integrals and upper bound by nearest

For the Palm atom at original rank j=n+1, condition on its own start-edge bit. If e=1, it can be terminal only when it is the first start hop and no smaller real neighbor exists; probability w_(1,j)=(vq)^n. If e=0, first hop must have rank i>j, with conditional probability uv^(i-2). The probability of subsequently hitting j from i is
\(pq^{j-1}\prod_{r=j+1}^{i-1}(1+pq^{r-1})\).
This follows by descending-rank recursion: base hit from i=j+1 is pq^(j-1); extending i multiplies by 1+pq^(i-1). Independent lower edges of j must be absent, probability q^(j-1), to stop there. Hence
\[
w_{0,n+1}=p q^{2n}\sum_{i=n+2}^∞ u v^{i-2}\prod_{r=n+2}^{i-1}(1+pq^{r-1}).
\]
At time x the lower-rank count is Poisson(x), giving g_e(x)=exp(-x) sum_n w_(e,n+1) x^n/n!. Integrating termwise (nonnegative) gives A_e as claimed and g_1(x)=exp[-(1-vq)x].

For a strict upper bound, rewrite w_(0,n+1) using i=n+1+l:
\[
w_{0,n+1}=p(vq^2)^n\sum_{l\ge1}uv^{l-1}\prod_{r=1}^{l-1}(1+pq^{n+r}).
\]
Expand each product in q^n. All coefficients are nonnegative, their total sum is finite (products <=e, weighted geometric sum one). Thus g_0(x) is a nonnegative, summable mixture \(\sum_m a_m e^{-\ell_m x}\) with \(\ell_m=1-vq^{m+2}>0\). The same description for g_1 is a single exponential of mass one. For either,
\[
A_e^2=\pi\left(\sum_m a_m/\sqrt{\ell_m}\right)^2
\le\pi\left(\sum_m a_m\right)\left(\sum_m a_m/\ell_m\right)
=\pi g_e(0)\int_0^\infty g_e(x)dx.
\]
Here g_e(0) is the rank-one selection probability conditional on bit e. It is <=1, and g_0(0)<1 since, with positive probability, first hop rank2 and its edge to rank1 is absent; g_0 has positive integral since it may choose rank2 and reach rank1. Campbell on the unique terminal yields u int g_1+v int g_0=1. Therefore the weighted squared integrals are strictly below π. The path coefficient below equals u A_1^2, strictly below terminal due to A_0>0.

## Proof 4: full-path agreement is dominated by one-hop paths

If equal sequences have two or more real labels and both first hop times are <=M in their respective orders, there must be at least two common atoms in [0,M]^2. Their Poisson mean is <=4 epsilon_sigma M, so this event has probability O(epsilon_sigma^2 M^2). The chance either first-hop time exceeds M is <=2exp(-uM). Take M=2log(1/epsilon_sigma)/u; these contributions are o(epsilon_sigma). Thus only equal one-hop sequences contribute in the leading order. Under Palm on the common designated atom, this requires its start-edge bit to be one and every preceding atom in either order to have no start edge and no edge to the designated atom. Since the start and real edges are independently marked, this yields exact probability
\[
u\exp[-(1-vq)(x+y-I_\sigma(x,y))].
\]
Integrating against the paired intensity and using dominated convergence gives path constant u*(sqrt(π/(1-vq)))^2. This also proves both agreements vanish at infinity as used in the semigroup argument.

## Independent exact controls and numerical reproducibility

Literal enumeration of every graph and start mask through six real vertices: 2,131,016 total choices, 2,097,150 with nonempty start. Exact BigInt probabilities at p,u in {0,1/3,1/2,2/3,1} up through N=5 and p=u=1/2 for N=6 give 356 rank/probability cases checking start-bit 0, bit 1 and one-hop terminal equality against the closed formulas, plus total probability mass. Independent finite product expansion: 1,053 exact polynomial/mixture comparisons and 405 positive coefficients. Numerical constants use cutoff M and explicit analytic tail bound; w_0<=ep(vq^2)^n, Γ(n+1/2)/n!<=sqrt(π). Truncating the inner sum i<=M loses at most e v^(M-1), so the stated bound covers both truncations (not floating roundoff).

Files: A1-poisson-greedy-global-noise-law-replay.js and A1-poisson-greedy-global-noise-law-data.json. No inference to actual embedding corpora, beam navigation, noncritical graph regimes, or simultaneous large-sigma/large-d scaling.
