# Uniform-in-positive-weight symbolic capacity at the sharp aspect scale

The previous aspect theorem proved that the full true iid moving-average palette coefficient can be approximated at the sharp polynomial individual motif aspect k^(d−1). Its quantitative constant depended on one finite local law and hence could grow as some positive kernel coefficients vanish. The earlier fixed-arity discontinuity under tiny support activations used an unrestricted hierarchy, so it did not establish whether the same jump persists under a **fixed critical-aspect constant independent of the activated coefficient**.

This result fills that gap in the symbolic lower mechanism.

Fix d≥2 and a nonempty finite positive support S⊂{0,...,q−1}, normalized min S=0. Let η=η(S)>0 be the exact periodic binary erosion narrow-run-start rate proved earlier, and fix one attaining periodic binary word z of finite length L with P≥1 wide bits. Let Γ_d^-(C;S,w) and Γ_d^+(C;S,w) be the lower and upper large-k envelopes for iid motif laws subject to the individual aspect budget A(x)≤Ck^(d−1), as in the sharp aspect theorem.

**Theorem A.** There is a finite constant K_(d,S) depending on d and the chosen symbolic period but **not on any positive coefficient values** such that for every fixed strictly positive normalized w on S and every fixed C>0,
  Γ_d^-(C;S,w) ≥ η(S)^d/(1+K_(d,S)/C).                (1)
For example K_(d,S)=16d L·(2d·3^(d−1)) is valid. The order of limits matters: the bound is uniform in its right-hand side over positive w, but the motif sizes needed to approach that bound may grow as the smallest coefficient decreases.

If η(S) is close to 1/2, the lower in (1) is close to the overall universal maximum 2^(−d) for large fixed C. The power η^d need not equal the entire unrestricted Γ_d; no full uniform coefficient recovery is asserted for general supports.

**Theorem B (critical-aspect maximal jump).** For every fixed d≥2 and tolerance ξ>0 there exist a finite common-span kernel family w^(ε) and a single finite critical-aspect constant C, chosen independently of ε∈(0,1), such that
  ||w^(ε)−w^(0)||_1=2ε,
  Γ_d^+(C;w^(0))<ξ,
  Γ_d^-(C;w^(ε))>2^(−d)−ξ  for every 0<ε<1.           (2)
Thus the nearly maximal discontinuity of fixed arity survives even when every motif has aspect at most C k^(d−1), the sharp possible polynomial growth exponent. It does not require any supercritical aspect hierarchy, nor a diverging constant as the tiny added coefficients approach zero (after taking the large-size envelope at each fixed coefficient vector).

**Theorem C (arbitrary old kernels, upper regularization at critical aspect).** Fix an arbitrary finite normalized nonnegative kernel w_0, d≥2, and tolerance ξ>0. There is a finite C=C(w_0,d,ξ), independent of the radius of perturbation, such that every weighted coordinate ℓ1 neighborhood of w_0 (finite positive coordinate weights) contains positively augmented finite kernels v with
  Γ_d^-(C;v)>2^(−d)−ξ.
For d≥3 and weighted moment exponent α<d−2, the same neighborhoods contain kernels with Γ_d^+(C;v) arbitrarily small, by the previously proved dust mechanism and the constrained≤unrestricted bound. Therefore large fixed critical-aspect constants permit arbitrarily near maximal local oscillation too. We do not assert maximality at every sufficiently small C or a restricted limit at fixed C.

## 1. Physical lattice stocks with one independent random step per axis

Use the fixed binary periodic gap word z, extended forward on all integer positions. Wide bits denote larger gaps, narrow bits denote gaps exactly one. For a target k choose
  H=(C/4)k^(d−1), Q≥k^(d+1), Q≥2,
and sample T uniformly on a finite Q-point equally spaced grid of [H,2H]. Each motif is formed by assigning gap T at its wide positions and gap 1 at its tiny positions. All axes draw iid from this same finite law. For sufficiently large k at fixed C, H>1, and the individual gap ratio is ≤2H≤Ck^(d−1) in every sampled motif. This is a deterministic aspect constraint.

Write n_i for the number of wide bits at positions 0,...,i−1. Then the actual site's coordinate is
  x_i=i+(T−1)n_i.
For weights w the guard's two breakpoints are the moving averages
  y_i=i+ŝ+(T−1)A_i,    ŝ=Σ_s w_s s, A_i=Σ_s w_s n_(i+s).
The nondecreasing scalar A_i depends only on the fixed binary word and weights, not the sampled T. For every narrow guard (its entire support consists of tiny gaps), A_(i+1)−A_i=0, so its actual open interval has width exactly one.

Choose the actual starts of narrow runs, discarding any ambiguous first guard and partial end period. Denote the index set by I_k. It has η k+O_S(1) elements, all of width exactly one independent of T,w. Between any two distinct chosen run starts i<i′ there is at least one wide guard. Therefore A_(i′)−A_i≥μ=min_s w_s>0, because at least one of the intervening increments includes a positive coefficient of a wide bit. Additionally the literal period L with P≥1 wide bits implies
  n_(i+L)=n_i+P,    A_(i+L)=A_i+P.
For an index difference r=i′−i≥2L, monotonicity and the periodic identity yield
  A_(i′)−A_i≥P floor(r/L)≥r/(2L).                     (3)
This latter lower bound is completely independent of weight magnitude. We use μ only for *bounded* index differences r<2L, which are negligible asymptotically at every fixed positive w.

## 2. Exact open sum windows and ordinary graph conflict deletion

Consider every Cartesian tuple u of the chosen narrow run starts across d iid axes. There are N=|I_k|^d such tuples, asymptotic to η^d k^d. Each full physical Minkowski sum guard is an open interval of exact positive width d. Its left endpoint is the sum of the actual y_(u_j) above. Two different tuple windows can overlap only when their left endpoints differ by less than d. We conservatively define a conflict graph if the absolute difference is ≤d, including exact touch (so retained packs even have strict separation).

Fix different u,v, let r=max_j |u_j−v_j|, and choose deterministically an axis j with this maximal difference. Condition on all other axes' step variables. The difference of physical left endpoints depends affinely on T_j with coefficient A_(u_j)−A_(v_j). If r<2L, its magnitude is at least μ by distinct narrow-run starts. If r≥2L, it is at least r/(2L) by (3). The finite grid anti-concentration thus bounds the conditional conflict probability by
  2d/(H μ)+1/Q          if r<2L,
  4dL/(Hr)+1/Q         if r≥2L.                        (4)
This uses actual real moving-average endpoints. It does not jitter or perturb the guards themselves and does not assume independence of multiple collision events.

For each u at most (4L+1)^d other tuples can have r<2L (an overestimate includes lattice choices not eligible). For large r the number with max norm exactly r is at most c_d r^(d−1), c_d=2d·3^(d−1), as in the preceding sharp aspect theorem. Consequently the sum of probabilities over all v≠u is at most
  [(4L+1)^d 2d/(H μ)] + [4dL c_d k^(d−1)/H] + N/Q
  ≤ K_(d,S)/C + o_(d,S,w,C)(1),
  K_(d,S)=16dL c_d.
Here the first term tends to zero because H grows like k^(d−1) and μ is fixed positive; the last tends to zero by Q. The sum from the shells used Σ_(r=1)^k r^(d−2)≤(k+1)^(d−1), and one may instead use r≤k−1 to get exactly k^(d−1) as written. All constants in the asymptotic nonvanishing second term are independent of μ.

By expected edge count, the conflict graph has E[E]≤(N/2)[K/C+o(1)]. As previously, any graph's maximum independent set size is at least N/(1+2E/N) by random permutation independent-set selection and Cauchy–Schwarz. Taking expectation using convexity gives
  E[α]≥ N/[1+K/C+o(1)].
Every independent set supplies pairwise strictly separated actual sum-windows. Divide by k^d and take the liminf to obtain (1).

Notice the crucial difference from a hierarchy whose largest required ratio explicitly involves 1/μ: in this construction all wide gaps share one random scale on an axis. Weight sensitivity affects only nearby narrow-run indices (bounded max index difference), whose contribution vanishes at large k. Long-distance differences have a periodic integer drift and their anti-concentration is genuinely uniform in positive coefficients. The coefficient independence is therefore an actual analytic statement about the asymptotic bound, not an omitted tolerance.

## 3. Fixed critical-aspect constant and kernel activation discontinuity

Use the earlier explicit family S_0={0,...,p−1}, S_1={p+1,p+3,...,p+2M−1}, S=S_0∪S_1, span q=p+2M. The positive weights are (1−ε)/p on S_0 and ε/M on S_1. Their difference from ε=0 is exactly 2ε in l1 norm. The periodic binary word of length L=p+2M with one wide gap has exactly M isolated narrow residues after erosion because complement of S contains precisely those isolated alternating suffix positions. Thus it supplies a witnessed rate r=M/(p+2M). The proof of (1) works for *any* fixed periodic word with positive narrow-run-start rate r, whether or not it attains η, yielding the same bound with r in place of η and its explicit period constant.

At ε=0 the reduced uniform p-tap coefficient is ≤(p+1)^(−(d−1)) by the improved exact contiguous-tap theorem, hence so is the critical-aspect constrained upper envelope. Trailing zero support offsets are discarded as in that theorem; the bound also follows directly by ignoring the unused trailing sites, and cannot be increased by an aspect restriction.

For fixed d and tolerance ξ, choose p with (p+1)^(−(d−1))<ξ. Then choose finite M so that r^d>2^(−d)−ξ/2 (or use a smaller tolerance if ξ is large). Finally choose C so large that r^d/(1+16dL c_d/C)>2^(−d)−ξ. These choices depend on d,ξ but not on ε. For every ε>0 the complete support S and period L are unchanged, so the uniform bound applies for exactly this C. This proves (2). All kernels in the family have the same declared finite support span, the limiting aspect growth is the exact critical power, and the order of limits is explicit (k→∞ first at fixed ε).

For an arbitrary old finite kernel w_0 with final positive index p−1, attach the same sparse suffix S_1 while shrinking its old support masses by 1−ε. The M prescribed suffix residues remain isolated narrow positions in the erosion of the one-wide periodic word, regardless of holes in the prefix; the last old positive and last new positive positions preserve separation at the boundaries. This gives rate at least r, so the same choice of M,C gives (1)'s near maximal lower for every positive ε. At fixed finite p,M the weighted coordinate l1 distance is ε times a finite constant for any fixed finite coordinate weights, so ε can make it smaller than any desired radius without changing C. The dust lower-envelope proof in the prior maximal-oscillation theorem bounds unrestricted Γ_d arbitrarily close to zero in weighted moment topology α<d−2, d≥3; hence the constrained upper envelope is no larger. This proves the asserted near-maximal local oscillation at large fixed C and all stated scope limitations.

## 4. Exact controls

The standard-library checker reconstructs actual site stocks and weighted guards for periodic words, verifies the width-one identity and A-period drift with rational weights including coefficients as small as 10^−12, checks every close/far index separation of (3), actual aspect constraints, true width and left-end formulas, actual conflict counts, independent block choices and strictly disjoint full sum-window packs. Finite exact anti-concentration checks cover the affine T dependence and the stated weight sensitivity for close versus distant differences. These controls are tests of the analytic arguments; the asymptotic coefficient lower is not inferred by extrapolating one finite stock.

No uniform convergence rate in weights, no exact restricted coefficient, and no unrestricted higher-dimensional ellipse trace identification is asserted.
