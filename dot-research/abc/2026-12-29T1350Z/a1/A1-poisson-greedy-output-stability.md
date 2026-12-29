# A1: critical old-output and path stability under fine physical quantization

**Scope.** This is a followup to the homogeneous isotropic high-dimensional Poisson, true directed kNN, external-query greedy navigation critical-window and marked radial-reordering results, not a general model of real embeddings. It concerns **agreement of the old and new greedy output labels**, not the previous probability that the new output equals the old actual nearest label. Sequential limit: first the critical high-dimensional geometric limit at fixed noise parameter, then that parameter tends down to zero. Under independent bounded diffuse jitter or the previously proved actual common anisotropic diffuse scalar grid, use their respective relative-noise normalizations. This is not a finite-dimension uniform expansion.

In the limiting model, the ordered atoms \(0<T_1<T_2<\cdots\) of rate-one Poisson process on (0,infinity) acquire iid marks \(W_i=e^{\sigma Z_i+\sigma^2/2}\) (Z_i standard normal). Old order is by T and new order by TW. Use one common independent undirected ER(p) graph on the labels, and common independent start edges of probability \(u\). Here the previous pair of geometry theorems identifies \(p=\Phi(2\beta),u=\Phi(2\beta-b)\), for growing first-hop starts with finite \(b\ge0\); write \(q=1-p,v=1-u\). The virtual start chooses the earliest neighbor, and each real vertex greedily chooses its earliest smaller neighbor, stopping when none exists. Both traversals use the same graph but their respective orders. Denote terminal labels by F_0,F_sigma and full label sequences by P_0,P_sigma. For finite beta,b, both p,u lie strictly between zero and one.

## Theorem

For j>=1 set n=j-1 and recursively define
\[
K_0=0,\qquad K_{n+1}=(1+2p q^n)K_n+p^2q^{2n}.
\]
Let
\[
D_j=pq^{j-1},\quad E_j=1-K_{j-1},\quad
G_j=\sum_{i=j+2}^{\infty}uv^{i-1}\prod_{r=j+2}^{i-1}(1+pq^{r-1}).
\]
Empty products equal one. Define
\[
S_j=v^{j-1}(2uvD_j+u^2E_j)
       +G_j q^{j-1}(2pqD_j+p^2E_j).
\]
Let H_j be the same expression with E_j replaced by 1. Then
\[
\Pr(F_\sigma\ne F_0)=\frac{\sigma}{\sqrt\pi}\sum_{j\ge1}jS_j+o(\sigma),
\qquad
\Pr(P_\sigma\ne P_0)=\frac{\sigma}{\sqrt\pi}\sum_{j\ge1}jH_j+o(\sigma).
\]
Both series converge absolutely, since \(0\le S_j\le H_j\le v^{j-1}\).
Moreover, for every 0<p,u<1,
\[
1<\sum_{j\ge1}jS_j<\sum_{j\ge1}jH_j.
\]
Thus the critical greedy terminal is *strictly more* infinitesimally noise-sensitive than the actual nearest label (the latter's slope is 1/sqrt(pi)), and the full greedy path is strictly more sensitive still. This does not contradict the previous strict improvement over naive factorization for old-target recall: that is a different outcome.

For p=u=1/2, the exact-series numerical slopes are nearest .56418958355, terminal .72951801170, and path .93110083259. For p=.2,u=.05 the respective slopes are .56418958, 1.20867609, 1.46895611. These are derivatives at zero, not linear extrapolations to O(1) noise.

## Proof 1: exact adjacent-swap exposure

Swap only labels a=j and b=j+1 of the old order. Both paths coincide above these ranks until they first enter the prefix of length L=j+1. Choices involving a lower rank than a cannot differ.

For a start step that enters the pair, all n lower start edges are absent, and exactly a, exactly b, or both pair edges are present with probabilities v^n uv, v^n uv, v^n u^2. If the original first hop has rank i>L, prior to entering the prefix the greedy paths are identical. For any real current rank i>L, the probability h_i of eventually entering the prefix follows
\[
h_{L+1}=1-q^L,\quad h_i=1-q^L+\sum_{r=L+1}^{i-1}pq^{r-1}h_r,
\]
so \(h_i=(1-q^L)\prod_{r=L+1}^{i-1}(1+pq^{r-1})\). At the actual first prefix entrance the prefix-edge vector is independent Bernoulli(p) conditioned on nonempty. This follows from independent ER edges: after selecting a smaller rank, earlier revelations were incident to higher visited vertices, never to edges among the remaining smaller ranks. Prefix edges previously found absent concern different higher vertices. Therefore total mass for entering through a pair-only configuration from above is G_j q^n times its unconditioned pair probabilities (pq,pq,p^2). The lower graph and the pair's own edges are independent of this entrance event.

If only a is chosen in both orders, disagreement occurs precisely when a has no lower neighbor among [n] and edge ab exists; in that event the new order forces a to leave and the old order stops at a. The probability is D_j. Same for b. If both are available, old chooses a and new chooses b; these are the respectively lower pair labels. They agree at terminal precisely when both independently select a lower neighbor and those two endpoints have the same terminal in the common graph on [n]. If \(c_i=pq^{i-1}\), put \(K_n=\sum_{i,r\le n}c_ic_r\Pr(F(i)=F(r))\), with F(i) the greedy terminal from label i. A new vertex n+1 chooses lower i with probability c_i independently of their induced graph. Hence the cross-term in K_(n+1) is exactly 2 c_(n+1) K_n, self-term c_(n+1)^2, proving the recurrence. Terminal disagreement in the both-selected case is E_j; full-path disagreement is certain. This proves S_j,H_j. An adjacent swap cannot affect either path if a start edge to rank less than j exists, proving the exponential bound. In a finite N-label graph the same formula holds with G_j truncated at i=N. An all-absent start is an identical empty result, included by that truncation.

## Proof 2: the first-order coefficient and the infinite rank tail

For fixed j, the original adjacent pair crosses exactly when the independent exponential gap T_(j+1)-T_j is less than T_j(e^(sigma(Z_j-Z_(j+1)))-1)_+. Conditional on T_j and the marks its probability is one minus the negative exponential of that length. Since E T_j=j and E(Z-Z')_+=1/sqrt(pi), dominated convergence gives crossing probability sigma*j/sqrt(pi)+o(sigma).

For any fixed K, the probability of a nonadjacent inversion whose lower original index i is at most K is O_K(sigma^2): condition on T_i=t, Z_i. By Poisson Campbell, the expected number of future inverted atoms with an intermediate atom at gap smaller than their gap g is bounded by integrating g times the inversion probability over g>=0. This is at most t^2 E[(e^(sigma(Z_i-Z'))-1)_+^2]/2. The Gamma moment of t and Gaussian exponential moments give O(sigma^2). The probability of two or more adjacent inversions whose lower indices are <=K is o_K(sigma): truncate T_(K+1) to O_K(log(1/sigma)), the finitely many |Z_i| to O(sqrt(log(1/sigma))), with bad probability o(sigma), then two distinct independent exponential gaps must both be O_K(sigma log^(3/2)(1/sigma)). Consequently, head inversions are to first order individual adjacent swaps; graph independent of all marks.

For the infinite tail, sort by standard insertion sort on original ranks, inserting label j into the already sorted first j-1 labels by TW. Each inverted old pair (i,j), i<j, is exchanged exactly once. Let L_i count the old earlier labels h<i with T_hW_h<T_iW_i. At its exchange, label i has current rank r>=1+L_i, since all those labels are before i. Conditional on all times/marks and the swap, exchangeability of the independent common graph gives either statistic's disagreement probability at most v^(r-1)<=v^L_i. Sorting the whole infinite list is legitimate: only finitely many atoms have TW below the new first start-neighbor's time, since under the mapping TW the process is again rate one (E[1/W]=1). Once those are inserted the new finite descending path is stable.

At a typical original atom (t,w) define
\[
b_\sigma(w)=E\min(1,w/W'),\qquad a_\sigma(w)=E(w/W'-1)_+.
\]
Earlier atoms for which their new time is smaller have Poisson number L of mean tb; earlier atoms failing that test have independent Poisson number O of mean t(1-b); later inverted atoms have independent Poisson number of mean ta. Original rank i>K iff L+O>=K. Thus the expected count of disagreement-capable swaps with lower old index i>K is bounded, by Mecke and the elementary exponential tilt of a Poisson random variable, by
\[
\int_0^\infty tE[a_\sigma(W)e^{-utb_\sigma(W)}\Pr(\operatorname{Pois}(t)\ge K)]\,dt.
\]
Indeed E[v^L 1_(L+O>=K)]=exp(-utb) Pr(Pois(t(vb+1-b))>=K), which is no greater. The expression divided by sigma tends to zero uniformly in sufficiently small sigma as K tends to infinity. For a uniform integrable bound for 0<sigma<=1, write w=exp(sigma z+sigma^2/2). Then a/sigma <= E[(|z|+|Z'|)e^(|z|+|Z'|)] and b>=exp(-|z|-E|Z'|) by Jensen. Integration in t of t exp(-utb) gives 1/(u^2 b^2), so Gaussian z makes the product integrable. Dominated convergence in K applies to the Poisson tail. This argument controls infinite rank crossings without a finite-prefix assumption or an exchange of unproved infinite sums.

For a fixed K, if the only head inversion is adjacent (j,j+1), insertion swaps it at rank j, before any swaps with lower original index >K could occur. Tail swaps may change the chosen statistic only on the union event just bounded. The triangle inequality for disagreement probabilities, plus the O_K(sigma^2)/o_K(sigma) head-multiplicity errors, gives the finite sum through K plus a tail o_K(1)*sigma. First taking sigma down to zero and then K to infinity proves both expansions.

## Proof 3: strict comparison with exact nearest and entire path

Let pi_j be the old terminal rank distribution. Swapping order positions j and j+1 exchanges their terminal-label probabilities and fixes the others, by exchangeability. Any coupling therefore has disagreement probability at least |pi_j-pi_(j+1)|. With pi_j<=v^(j-1), summing j(pi_j-pi_(j+1)) telescopes to 1. This gives sum jS_j>=1. Strictness already occurs at j=2: with positive probability start chooses both orders' a=2 (no start edges to labels 1,3, yes to 2); a has no edge to label1, edge ab present, b adjacent to label1. Old terminal a, new terminal1. Marginal mass of label1 is unchanged, so disagreement involving it forces the coupling cost strictly greater than the total variation, which is supported only at a,b. Hence S_2>|pi_2-pi_3|.

For path versus terminal, at j=2 with positive probability the start has edges to both a,b and none to rank1; both a and b have edges to label1. Old path visits a then 1, new visits b then 1. Terminals coincide, full sequences differ, so H_2>S_2. All other H_j>=S_j. Strict inequalities proved for the entire finite-critical parameter range, not just numerics.

## Independent exact replay

The paired terminal and path formulas were checked by literal graph and start-mask enumeration for every graph on N=2,3,4,5,6 labels. All adjacent swaps computed independently by direct min-smaller-neighbor walks. For N<=5 probabilities p,u in {0,1/3,1/2,2/3,1}; for N=6 p=u=1/2. BigInt rational weighting gives exact equality for 255 probability/position cases of each of the two statistics; 10,620,040 literal same-graph/mask/swap comparisons, including 193,980 path-only differences. The numeric infinite sums are approximations with analytic tail bounds; the proof and finite exact checks, not floating approximations, establish strictness.

Files: A1-poisson-greedy-output-stability-replay.js, A1-poisson-greedy-output-stability-data.json. No claim about arbitrary kNN graphs, real embeddings, finite-dimensional rate, beam, or an unrestricted high-dimensional query distribution.
