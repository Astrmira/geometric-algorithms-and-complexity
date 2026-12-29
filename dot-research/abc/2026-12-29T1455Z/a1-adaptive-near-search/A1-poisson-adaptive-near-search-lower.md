# A1: adaptive neighborhood-search obstruction and approximation/expansion tradeoff below critical degree

**Scope and related work.** Homogeneous Poisson points in Euclidean dimension d, external fixed query, exact directed kNN graph, arbitrary adaptive local label-list expansion; this is ordinary geometric ANN, not general complexity. Recent directly related preprint [Sharp Limits of Graph-Based Nearest Neighbor Search on the Sphere, arXiv:2611.07603v1](https://arxiv.org/html/2611.07603v1) establishes much of the fixed-parameter spherical problem: Theorems 5.1/5.3/5.5/5.9 give stronger exact-neighbor query-cost results in a near-threshold band, Lemma 5.4 uses symmetrized two-radius exponents, and Corollary 5.10 a greedy stopping-rank upper bound. We therefore do **not** claim a new or strongest global exact-ANN exponent. The results here specify the homogeneous spatial Poisson model, approximate target-radius vs expansion-budget frontier over the entire fixed subcritical range, a short weighted-deferred-revelation proof generalizing the symmetrization to approximate targets and low degree, and a moving-critical-window moderate-deviation law not in the fixed-parameter statements just compared. This is a lower bound on neighborhood-list expansions from revealed labels, not all query algorithms or actual embedding data.

## Model

Let the query be origin, PPP of intensity \(\lambda_d\) in \(\mathbb R^d\), k=k_d, \(R=(k/(\lambda_d v_d))^{1/d}\), with \(v_d\) unit-ball volume. Initially give the algorithm only a fixed deterministic added seed s of norm at most CR and outside the desired target ball; no extra global data. It may adaptively expand any already seen vertex, revealing the exact k nearest other labels and their coordinates and distances. Algorithms may use arbitrary computation/randomness on their history; output must be a revealed label. Remove redundant repeated expansions. We will grant the stronger oracle revealing **all** PPP labels within fixed radius \(r_+R\) of a chosen known label, \(r_+=1+d^{-2}\). No fresh arbitrary geometric-centre queries, no database side information, no global preprocessing access; those are critically different models.

## Theorem A: one-step lens bound, all fixed subcritical degrees

Suppose \(\log k/d\to\alpha\in(0,\log(2)/2)\), write \(m=e^{-\alpha}\), \(c_*=1/(2\sqrt{1-m^2})\). For any fixed \(m<b<c_*\), let
\[
J(b)=\log\frac{m}{\sqrt{1-1/(4b^2)}}>0.
\]
Any adaptive algorithm with budget at most exp(kappa d+o(d)) expansions, fixed kappa<J(b), starting outside B(0,bR), reveals no point in that ball with probability 1-exp[-Omega(d)] (uniformly in its strategy). In particular exact nearest requires an expansion exponent at least J(m) in this sense, by choosing b just above m. For a fixed budget exponent kappa>=0, the necessary target radius is at least
\[
b_{\kappa}=\frac{1}{2\sqrt{1-m^2e^{-2\kappa}}}
\]
when kappa<J(m); b below m is itself empty with high probability. Especially **no subexponential expansion algorithm can enter a fixed radius below c_***. Earlier A1 greedy-approach upper bound attains c_*+epsilon from outer starts with a bounded number of steps for each fixed epsilon. Thus in this revealed-label model the limiting fixed approximation radius barrier is intrinsic, not merely a failure of the greedy rule. A fixed artificial seed outside c_* has the same one-hop progress above the barrier by the PPP lens estimate and does not affect the ordinary all-source upper bound for subsequent PPP vertices.

Basic proof: first use Lemma 1 below to dominate true kNN by fixed-radius revelation. Conditional on history, unrevealed PPP remains Poisson on complement of all previously revealed balls. At the first target discovery the expansion centre has norm >=bR. The volume of its exposure ball's intersection with target ball is maximized at centre separation bR, because axial interval-overlap lengths decrease with centre separation at every orthogonal slice. In scaled R units, the boundary circles at centre b have axial intersection \(a=(2b^2-r_+^2)/(2b)>0\) for large d. The largest perpendicular slice radius is
\[
M_{b,r_+}=\sqrt{b^2-a^2}=\sqrt{r_+^2-r_+^4/(4b^2)}.
\]
Indeed on either side of the intersection plane the smaller squared cross section is respectively increasing or decreasing toward that plane. The lens volume is at most \(2b v_{d-1}M_{b,r_+}^{d-1}\) (in R units). Its PPP expected count is exp[d(alpha+log M_(b,1)+o(1))]=exp[-d(J(b)+o(1))]. A conditional union bound over all attempted expansions proves the claim. J decreases in b and vanishes at c_*. The actual nearest lies inside B(0,bR) with probability 1-exp(-e^{Omega(d)}) when b>m, since its mean count is kb^d. These are discovery probabilities, no independence of successive strategy choices assumed.

## Lemma 1: auxiliary radius domination and deferred revelation

Let expansion budget L_d<=exp(O(d)), initial seed norm<=CR. With probability 1-exp[-e^{Omega(d)}], every actual kNN list needed by any such exploration is contained in its ball of radius r_+R. To see it, first ensure this inclusion for all PPP vertices in B(0,(C+(L_d+1)r_+)R) and for the fixed seed. The number of candidates has expected count k(C+(L_d+1)r_+)^d with logarithm O(d^2). Under Palm at a candidate, count of other PPP points within r_+R has mean k r_+^d>=k(1+1/d), so Chernoff bounds the insufficient-count probability by exp(-c k/d^2). With k exponential in d, Campbell and union bound prove the claimed exceptional probability. The fixed seed also has this unconditioned Poisson bound. Induct over successive expansions; any revealed neighbor displacement is <=r_+R until the first possible failure, so all relevant centres stay in the deterministic containing ball.

To avoid conditioning on this high-probability event (which would bias the PPP), run the auxiliary deterministic-radius exposure process separately. At each step the centre is measurable from exposed labels/coordinates and internal randomness. Conditional on a completed history, the still-unrevealed process on complement of the exposed union is Poisson with the initial intensity there: the base case is fixed seed, and one further measurable ball is deterministic given that history, with independent Poisson restrictions inside it and outside it. The induction remains valid at any finite adaptive stopping step. If a kNN list cannot be reconstructed, stop exceptionally; under the radius domination event all original operations can be reconstructed, and the auxiliary algorithm is only stronger. This justifies all conditional expectations and gives no authority to query an arbitrary nonlabel centre.

## Theorem B: stronger weighted expansion obstruction, far initial entry, all fixed alpha

Restrict initial seed to norm >=c_*R (a far initial entry). Normalize all physical radii by mR instead of R; write
\[
M=e^\alpha,\quad L=\frac{M^2}{2\sqrt{M^2-1}}=c_*/m,
\quad 1\le B=b/m<L .
\]
Use \(w(x,y)=(x^2+y^2-M^2)/(2xy)\). For x,y>=1 put
\[
f(x,y)=xy[1-w(x,y)^2]_+,\qquad
Q_B=\max_{B\le x\le L}f(x,B).
\]
(In this range w>0, so positive part is needed only for impossible angular edges.) Then any expansion exponent kappa below
\[
E(B)=\frac12\log\frac{L}{B Q_B}
\]
fails to reveal target B(mR) with probability tending to one exponentially. For B=1 interpret exact-nearest restriction through B>1 tending to 1. This strictly strengthens Theorem A for every B<L, and it is explicit:
\[
Q_B=f(x_B,B),\quad x_B=\min\!\left(L,\sqrt{\frac{B^2+M^2+2\sqrt{B^4-B^2M^2+M^4}}{3}}\right).
\]
No matching upper bound is claimed for positive kappa in this model. At the near-threshold band L<=M, x_B=L. For B=1 the expression reduces algebraically to the direct-jump exponent of the cited spherical paper; our contribution is not reasserting that already known result.

Example alpha=.02: exact-target one-step lens lower exponent .1306895, weighted far-entry exponent .5890157; alpha=.10: .0821741 vs .1880464; alpha=.20: .0333694 vs .0473534. These are bounds on number of completed expansions, not evaluated distances or software speed.

### Proof: subcritical weighted revelation

For finite d take \(m_d=k^{-1/d}\) to make the normalized radial PPP intensity exactly \(d y^{d-1}dy\); true auxiliary ball radius in these units is \(M_d=r_+/m_d\to M\). Fix any L' strictly between B and L. The seed begins outside L' for all large d. Call labels with radial coordinate in [B,L'] internal. Choose weight \(h(x)=x^{-(d-1)/2}\). Define finite-d f_d using M_d in place of M. For x,y in [B,L'] the angular threshold is positive, bounded away from zero uniformly in large d, because 2B^2>M^2. For 0<w<1 the spherical cap probability is at most
\[
\frac{c_d}{(d-1)w}(1-w^2)^{(d-1)/2},
\]
by integrating density \(c_d(1-z^2)^{(d-3)/2}\) over z in [w,1] and inserting z/w; \(c_d=O(\sqrt d)\). Edges impossible at w>=1 contribute zero.

Uniformly on internal radii, \(f_d\le q_*<1\) for all large d. Proof at the limit: writing s=(x+y)/2 and u=((x-y)/2)^2, the factor
\[
f(x,y)=\frac{(M^2-4u)_+(4s^2-M^2)}{4(s^2-u)}
\]
is at most f(s,s), since the u-dependent factor has derivative proportional to M^2-4s^2<0 when positive. The diagonal f(s,s)=M^2-M^4/(4s^2) increases and reaches one exactly at L. Hence fixed L'<L yields a uniform strict gap; compactness handles M_d. Multiplying the cap probability by radial intensity and h(y)/h(x), expected fresh internal weight per internal expansion at x is <=\(a_d h(x)\) with \(a_d\le C\sqrt d\,q_*^{(d-1)/2}\to0\). Indeed the exponent is exactly \([xy(1-w^2)]^{(d-1)/2}\), not a loose Cartesian union bound. By monotonicity of angular threshold in the farther source radius x>=L'>=y, an outside expansion injects at most \(a_d h(L')\) fresh internal weight. All these expectations hold conditionally by Lemma 1.

Let S be total h-weight of all internal vertices actually expanded before target discovery or the imposed budget T. Each such vertex was previously revealed, and with duplicate expansions removed can charge it only once. Therefore taking conditional expectations stepwise gives
\[
E S\le T a_d h(L')+a_d E S,
\quad E S\le T a_d h(L')/(1-a_d).
\]
No branching independence is assumed; this is a weighted accounting inequality along an arbitrary adaptive history.

For a centre with x>=B, the target-ball intersection maximal perpendicular radius is \(B\sqrt{1-w(x,B)^2}\) when feasible; both axial derivative signs hold since x>=B and 2B²>M_d². Consequently its expected target count is at most \(C\sqrt d\,h(x)B^{(d-1)/2} f_d(x,B)^{(d-1)/2}\), from the same lens-slice volume bound as in Theorem A (intensity normalized to 1/v_d). For internal x use \(Q_{B,d}'=\max_{B\le x\le L'} f_d(x,B)\). Outside x>=L' use monotone lens volume to replace x by L', so expectation at most the same expression with h(L'). Summing target expectations over outside and internal expansions, and substituting bound for E S, gives discovery probability at most
\[
\frac{C\sqrt d\,T}{1-a_d}\left(\frac{B Q'_{B,d}}{L'}\right)^{(d-1)/2}
\]
plus auxiliary exceptional probability. Since L' arbitrary close to L and Q'_B<=Q_B, this proves E(B). More formally use target norm B m_d R (rather than B mR) and choose arbitrary fixed slightly enlarged B if exact fixed physical radius is desired; m_d->m and strict margins absorb this.

To maximize f(x,B), on feasible x interval expand
\[
4B f(x,B)=-x^3+2(B^2+M^2)x-(B^2-M^2)^2/x.
\]
Its derivative has the sign of \(-3x^4+2(B^2+M^2)x^2+(B^2-M^2)^2\). The unique positive maximum root is the squared-radius expression in the theorem; derivative positive at x=B, negative before the zero at x=B+M, and single maximum. Therefore the constrained maximum uses x_B. At x=M the derivative is positive (when in domain), implying x_B=L if L<=M. Finally for feasible x>=B, angular threshold strictly increases with x, so f(x,B)<(x/B)f(B,B) for x>B. At x=B equality holds but x/L<1. Compactness implies Q_B<(L/B)f(B,B) for B<L, and E(B)>-.5 log f(B,B)=J(b). This proves strict improvement over the simple first-entry bound in fixed-degree far-start regime.

## Theorem C: moving-critical moderate-deviation budget/approximation tradeoff

Let \(\log k=\tfrac d2\log2-a_d\sqrt d\) with \(a_d\to\infty\), \(a_d=o(\sqrt d)\). Here new scalar a_d denotes distance below critical window, not the small contraction constant of proof B. Let \(m_d=k^{-1/d}\), \(b_d=m_d\exp[(\ell a_d^2+a_d)/d]\) for fixed \(0\le\ell<2\). If expansion budget is at most exp(kappa*a_d^2+o(a_d^2)) with kappa>=0 and kappa+ell<2, every adaptive exploration from a bounded outer seed outside target B(0,b_d R) fails to reveal any label in target with probability at least \(1-\exp[-(2-\ell-\kappa-o(1))a_d^2]\) for large d (plus the negligible radius exceptional probability). For ell=0 the target contains the true nearest with probability tending to 1: its mean is e^(a_d). The critical trap radius c_*/m has log asymptotic 2a_d^2/d, since 4m_d²(1−m_d²)=1−(2m_d²−1)^2. Thus this is a quantitative moving-window version of the same barrier, not a mere fixed-alpha substitution with uncontrolled prefactors.

Proof. Radius lemma works because k still exponential, log budget=o(d). Target mean is exactly exp(ell*a_d²+a_d). To upper-bound fraction of the target intersecting an exposure ball centered at distance >=b_d, use spherical radial decomposition inside target. For r<=b_d exp(-3a_d²/d), radial mass fraction is exp(-3a_d²). For r in remaining shell, angular cosine threshold at source distance c>=b_d is
\[
(c^2+r^2-r_+^2)/(2cr)\ge (b_d^2+r^2-r_+^2)/(2b_d r).
\]
The function on the right differs from its r=b_d value by O(a_d²/d), by bounded derivatives (all radii on this shell converge to 1/sqrt(2)). At r=b_d threshold is
\[
1-r_+^2/(2b_d^2)=(2+o(1))a_d/\sqrt d,
\]
since m_d²=0.5 exp(2a_d/sqrt d) and a_d²/d=o(a_d/sqrt d). For uniform direction U, \(E e^{sU_1}\le e^{s^2/(2d)}\), as seen from its exact even moments \((2j-1)!!/[d(d+2)\cdots(d+2j-2)]\); Chernoff gives cap at threshold t probability <=exp(-dt²/2). Thus shell cap fraction at most exp[-(2-o(1))a_d²], with no polynomial prefactor requiring a_d²>>log d. Add inner fraction, multiply by target mean, and each conditional exploration discovers target with probability at most exp[-(2-ell-o(1))a_d²]. Union bound over budget proves C. Exact nearest existence in target is the elementary Poisson empty-ball event exp(-e^a_d). All errors are uniform in adaptive choice, not in unbounded simultaneous arbitrary point distributions.

## Independent exact controls

A1-poisson-adaptive-near-search-lower-replay.js and -data.json:
- 32 rational subcritical radii; 281 lens banks, 2,529 exact predicted cross-section maxima and 164,385 literal rational axial-slice tests.
- 415 weighted rational parameter banks, 7,269 exact strict contraction checks, 7,269 fixed-sum diagonal comparisons, 1,323 derivative-root and angular-monotonic comparisons.
- Independent finite discrete analog, NOT evidence for asymptotic PPP itself: 20 small planar Bernoulli-cell point banks, exact DP over all adaptive histories and allowed known-centre expansions, 8,991 states, 69,076 branching outcomes; 100 budget/group optima satisfy the independent conditional first-hit union bound. These controls exercise adaptivity and conditioning instead of merely straight greedy walks.
- Numeric evaluations illustrate formulas only. The asymptotic results rely on the proofs and their stated oracle model; no claim of an exact sharp low-degree positive-budget exponent or arbitrary-data guarantee.
