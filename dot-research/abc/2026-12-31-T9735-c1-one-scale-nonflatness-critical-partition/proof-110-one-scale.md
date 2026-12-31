# One-scale mass nonflatness is enough for linear true-ball strong nets

This modular refinement weakens the hypotheses of 108 and 109. Instead of an entire power-law absolute-decay estimate over every thinness factor, it suffices to exclude nearly total concentration in one fixed relative affine slab, with a fixed positive mass fraction outside it. Neither ordinary doubling nor any affine rank of every cylinder or chart is assumed. The result includes a finite truncated-count version, yielding a sharper necessary local collapse for expensive actual stocks.

## 1. Statements

Fix d≥2, \(0<\epsilon_0<1\), \(0<q_0<1\). Say a compact probability μ is uniformly mass-nonflat if for some r₀>0, every support center x, 0<r≤r₀ and affine hyperplane H satisfy
\[
 \mu(B(x,r)\cap H^{(\epsilon_0 r)})
    \le q_0\,\mu(B(x,r)).
 \tag{1}
\]
Only this **single fixed relative thickness and fraction** are imposed. There is no condition at smaller ε beyond monotonicity, no assumption that the full absolute-decay power law follows, and no doubling assumption. For such μ,
\[
 H(\mu,R)\le C_\mu R,\qquad
 \tau_k(P_N)\le C_\mu N/k
\]
almost surely on one iid sequence for every sufficiently large prefix N simultaneously at all integer 1≤k≤N. All queries are unrestricted true open Euclidean balls, and all selected points are actual support/label points.

For a finite distinct stock P of N points normalized to diameter≤1, replace (1) by its truncated version, for every actual stock center x, 0<r≤1, and arbitrary affine hyperplane H,
\[
 |P\cap B(x,r)\cap H^{(\epsilon_0 r)}|
     \le q_0 |P\cap B(x,r)|+M
 \tag{2}
\]
with integer M≥1. It suffices to demand it on balls containing at least M labels. Then
\[
 \tau_k(P)\le C_1 N/k
 \qquad(k\ge C_0 M),
 \tag{3}
\]
where C₀,C₁ depend only on d,ε₀,q₀. Below that count threshold use the trivial all-label net. This is a finite sufficient linear upper / inverse criterion, not the unrestricted C1/C2/C3 closure.

Consequently for any fixed ε₀>0,q₀<1 and a sequence whose τ_k/(N/k)→∞, with k→∞, there eventually exists a true ball centered at a stock point and an ordinary relative ε₀-affine slab with
\[
 |P\cap B\cap H^{(\epsilon_0 r)}|>
 q_0|P\cap B|+\lfloor k/C_0\rfloor .
\]
Use \(M=\lfloor k/C_0\rfloor\) in (3) (or reduce by a fixed factor) and its contrapositive. In particular stock mass-local flatness must get arbitrarily close to a **total mass fraction** in an arbitrarily thin fixed-relative slab, at some local cluster with Ω(k) actual labels for each fixed choice of the slab parameters. This is stronger than merely saying that one hard trace has a few low-rank points. It still does not say an arbitrary near-planar stock is hard: mass collapse by itself is only a necessary obstruction, not sufficient.

## 2. One-scale mass nonflatness is retained by interior normalized weak limits

Let ν_n be probability measures on the closed radius-2 ball whose compactly interior support-centered test balls satisfy (1) with the same ε₀,q₀, or its version with an additive error λ_n→0. Suppose ν_n converge weakly to ν. Then ν satisfies the same interior condition with ε₀ replaced by ε₀/2 (or any smaller fixed positive number) and the same q₀.

Indeed take support centers y_n→y, a continuity radius r for ν with slightly larger ball compactly inside the domain, and test the open slab of width, say, ε₀ r/2. Intersect it with B(y,r). For large n this open set is contained in \(B(y_n,r+\delta)\cap H^{(\epsilon_0(r+\delta))}\). The assumed estimate gives its mass≤\(q_0 \nu_n(B(y_n,r+\delta))+\lambda_n\); Portmanteau lower bound for the open set and upper bound for the enclosing closed ball of radius r+2δ about y give the desired result after δ→0 and λ_n→0. Pass from continuity radii from below to every interior r, using for the closed target slab a slightly smaller width than the tested open one. For instance use open slabs of width \(3\epsilon_0 r/4\) in the preceding argument, then for nearby smaller continuity radii the desired closed width ε₀r/2 is contained in them. This ensures the final closed-slab statement. Thus the weak limit's local support is hyperplane diffuse, with a constant depending only on ε₀: at least positive mass is outside each tested thin slab because q₀<1.

This is the precise weakening needed in the normalized-limit proof of 107. There, one did **not** need full absolute-decay power after transfer in order to contradict a diffuse local limit on a convex boundary; one-scale nonflatness gives exactly that contradiction.

## 3. Null lemma and local semiconcave strip estimate with this weaker hypothesis

For a true measure satisfying (1), any local C¹ inverse image of a closed convex boundary has μ-mass zero. Repeat the null-lemma argument of 107 Section 3 with the preceding weak-limit transfer: if there were positive boundary mass, choose a density point y in the coordinate domain whose lower local dimension is at most d (the ambient covering proof works for any finite Borel measure). Infinitely many dyadic scales have \(\mu(B(y,r))\ge 2^{-(d+1)}\mu(B(y,2r))\); otherwise the lower dimension would exceed d. Normalize on those radius-2r balls and pass to a weak limit with positive probability in its closed unit ball. Density at y makes almost all normalized mass approach the local boundary set. Under a local C¹ diffeomorphism the rescaled boundary limits lie in the linear inverse image of the tangent convex cone's boundary (the derivative is invertible; interior simplex stability excludes interior boundary limits). Thus the limit has a nonempty support portion inside the radius-2 domain contained in a convex boundary. It is locally diffuse by Section 2. This is impossible by the finite lineality-growth tangent-cone argument of 104 Lemma A. Hence the null conclusion, in particular sphere-nullity, requires only (1).

The same compactness gives the quantitative local thin-layer estimate for semiconcave graphs under truncated counting condition (2). Put λ=M/N and \(\mu=P/N\). Given any desired target fraction θ₀>0 and fixed graph Lipschitz/semiconcavity bounds, there are δ₀>0,K₀<∞ such that if a small permitted local test B(x,2ρ) has mass≥K₀λ, then
\[
 \mu(B(x,\rho)\cap\{|z-f(v)|\le\delta_0\rho\})
    \le \theta_0\,\mu(B(x,2\rho)).
 \tag{4}
\]
For the true measure case take λ=0. Otherwise if no such constants existed, choose graph/measure/ball counterexamples with relative widths→0 and normalized additive errors λ/μ(B(x,2ρ))→0. Normalize the graphs and outer measures. The Lipschitz and semiconcavity constants on the fixed projected rectangle stay bounded (scale ratios are bounded as in 107/109). By uniform graph convergence, any weak measure limit gives positive mass to the limit graph inside the closed unit ball. Its interior local conditions include (1) with smaller ε₀ by Section 2. But the graph after subtracting the common quadratic is a concave graph, i.e. a local C¹ pullback of a closed convex hypograph boundary. The just-proved null lemma contradicts the positive mass. This proves (4) uniformly. No atomlessness of the original finite measure was used.

As in 109, iterate (4) to bound a whole strip, while explicitly charging low-mass tests. For target thickness h=δρ choose maximal ρ-separated actual support centers, cover by their 2ρ-balls and use (4) for those whose 4ρ-ball mass≥K₀λ; the others contribute at most K₀λ each. The 4ρ-balls have bounded overlap and lie in a larger thickness \(C_L\rho\) strip of the spatially enlarged region, by the graph's Lipschitz constant. Take θ₀ small enough that overlap times θ₀<1/2. There are at most C(r/ρ)^d centers in the fixed O(r) chart neighborhood. Thus
\[
 \mu(E_{\delta\rho}\cap Q)
 \le \tfrac12\mu(E_{C_L\rho}\cap Q^*)+C\lambda(r/\rho)^d ,
\]
and a geometric iteration in thickness up to a small fixed fraction of physical chart radius r yields
\[
 \mu(E_{Ch}\cap\text{chart})\le
       C[m(h/r)^\kappa+\lambda(r/h)^d] .
 \tag{5}
\]
Here m is the counting mass in the predetermined encompassing O(r)-ball around the coarse-cell center; top scales, projection domain and cumulative enlargement are as in 107/109, so all local test radii stay in the permitted range and within the enlarged chart. The additive geometric error sum is dominated by its finest-scale term. For λ=0 this gives the same polynomial true strip mass bound directly. For h comparable to r the trivial m bound is enough. The constants now depend on ε₀,q₀ rather than any absolute-decay exponent or power-law bound.

## 4. Local actual sphere atlas, unchanged with the larger hypotheses

Use the physical lower-sheet atlas of 102/104/107. In each coarse chart and signed-axis class, true lower sphere sheets for balls of radius≥r are uniformly Lipschitz, Hessian≤C_d/r. Their common infimum is semiconcave, so its residual O(h) vertical strip after choosing actual near-minimizing member balls in each projected h-cell obeys (5). Charts near edges use their fixed enlargement; arbitrarily large radii work by the lower-r bound on these derivatives. Both the number of chosen genuine member balls and their residual h-grid cells are ≤C(r/h)^(d−1), with at most C(r/h)^d candidate fine cells in the fixed statistical block.

For mass threshold η=1/R (true measure) or η=k/N (counting stock), take local encompassing ball mass m≥η, ratio z=m/η and fine scale
\[
 h=r z^{-1/(2d)} .
\]
The selected member count is ≤C√z. Exact-η balls contribute ≤Cη√z. The residual strip in (5) costs \(C[m z^{-\kappa/(2d)}+\lambda\sqrt z]\). With λ=0 or k≥M we have λ≤η, so the entire union of exact-η query traces in the local block has measure at most
\[
 C m z^{-\omega},\qquad \omega=\min(1/2,\kappa/(2d))>0.
\]
The ordinary local VC net at absolute threshold η therefore costs ≤\(C R m z^{-\omega}(1+\ln z)\), made of actual support or label points. These are exactly the local cost forms in 108/109. In the true measure iid case the atlas for an actual exact-k family uses ≤C√z original balls with exactly k labels plus residual fine cells of aggregate *true* mass ≤C m z^(−κ/(2d)), with no additive term; the total candidate fine cells are at most C√z, so the same or easier entropy bound as 107 applies.

For the measure existence proof, every heavy real ball can shrink continuously to exact η since the null lemma gave sphere-nullity. For finite P with distinct labels, shrink/perturb center to break ties and select an exact-k true subtrace as in 102/109 (no continuity of counting mass). The support block of scale r encloses the actual radius-[r,2r) trace. Terminal arbitrarily large radii are covered by the same atlas applied over the whole bounded support at a fixed scale.

## 5. Approximate reverse mass growth from a single thickness

For (1) or (2), hyperplanes through the support center give
\[
 \mu(B(x,\epsilon_0 r))\le q_0 \mu(B(x,r))+\lambda ,
 \tag{6}
\]
where λ=0 for a true fixed law. In the latter case this also gives atomlessness and a uniform ambient small-ball upper ≤C t^α for some α>0 by iteration from r₀; consequently the minimum pair separation of iid prefixes is eventually polynomially bounded below, as in 107. No reverse implication that full absolute decay follows from (6) is needed.

Choose an integer factor L₁≥1/ε₀ and a fixed n₀ with \(q_0^{n_0}\le1/8\). Whenever the parent radii are allowed, iterate (6) to obtain
\[
 \mu(B(x,s))\le q_0^{n_0}\,\mu(B(x,L_1^{n_0}s))
                          +\lambda/(1-q_0).
 \tag{7}
\]
Let \(a(x,p)=\inf\{r>0:\mu(B(x,r))\ge p\}\). In the nonatomic measure a>0 for p>0; in the finite case use only p≥η=k/N≥C₀λ and k≥2, so p>1/N and again a>0. We require merely \(\mu(B(x,2a))\ge p\), which holds even at actual atomic mass jumps by the definition of infimum. With \(L_*=2 L_1^{n_0}\), if \(L_* a\le r_0\) (or ≤1 in the finite case), then apply (7) at s=2a. Choose C₀ so that \(p\ge2\lambda/(1-q_0)\) for the finite case. This gives
\[
 \mu(B(x,L_*a))\ge 4p .
 \tag{8}
\]
For λ=0 this follows immediately for all p>0 with that scale condition. If 4p>1, the admissibility of this larger radius is necessarily false; the large-first-radius case is precisely the harmless finite-scale fallback.

## 6. Constant mass-quantile shell summation, hence linear global upper

Use translated coarse grids in every dyadic radius band and their fixed encompassing **lattice-centered** balls \(D_Q=B(\xi_Q,C_d r)\) as in 108 and 109. Fix a support point x and a mass bucket \(m_Q\in[p,2p)\), \(p=2^v/R\), v≥0. If x∈D_Q then \(r\ge a(x,p)/(2C_d)\). When \(L_* a\) is within the allowed scale, (8) implies x must be within distance L_*a of its ball's boundary (otherwise this D_Q contains an open mass≥4p ball about x, impossible). A uniform lattice translation gives expected number of all possible centers in that shell at scale r at most \(C_d\min(1,L_*a/r)\) by shell volume divided by mesh volume. Sum dyadic r≥a/(2C_d): O(1) per mass bucket. If \(L_*a>r_0\) (or >1), r has a fixed positive lower bound, so only fixed finitely many large physical scales contribute and the same result holds. This is unaffected by the actual occupancy of lattice cells because all centers were counted, and by atomic jumps because (8) used the larger radius 2a.

Integrate over x and use summable dyadic envelopes of \(z^{-\omega}(1+\ln z)\) for z≥1 (and zero below) to choose shifts making the sum of local costs divided by R bounded uniformly. The terminal block contributes O(1) in that scale sum. This proves (3) and the true measure linear upper. For the true law's empirical proof use the larger summable-envelope weight \(W(z)=z\) for 0<z<1 and \(z^{-\xi}(1+\ln z)^2\) for z≥1, with sufficiently small fixed ξ. The shell estimate just proved using λ=0 is valid for **all** p>0, including negative mass buckets, so its same integration controls low/intermediate block weights in the empirical argument. For each N,k choose deterministic shifts before sampling in the finite separation-cutoff inventory. The Poisson low-overfull, intermediate, and high deterministic-strip-subset / convex residual grouped mgf arguments of 107/108 now apply with layer exponent \(\kappa/(2d)\), with all principal weights summing O(1). Their log-additive groups still total O((ln N)^4)/k=O(N/k); all-event union and Borel–Cantelli give the genuine iid linear net upper at every sufficiently large prefix and every k≥2, and k=1 is trivial. This uses no empirical nonflatness claim about those iid samples: only the source law satisfies (1), exactly as in the preceding packets.

The sole geometrically needed nonflatness threshold is one mass fraction q₀<1 at one relative width ε₀>0. We have not invoked an equivalence of this condition with full absolute decay without doubling. The original free C1/C2/C3 questions are not settled by identifying this sufficient and necessary-violation regime; the key remaining challenge is understanding hard geometry in stocks/laws whose actual mass almost entirely collapses toward an affine subspace at selected local scales.
