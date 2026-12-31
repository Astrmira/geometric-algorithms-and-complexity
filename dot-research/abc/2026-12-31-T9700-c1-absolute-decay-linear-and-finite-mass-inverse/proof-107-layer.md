# Absolutely decaying measures without doubling: physical ball strong nets lose at most a double logarithm

This strengthens the regularity direction of packet 104 by removing doubling/Federer altogether, at the cost of a double logarithm in the bound. The hypothesis is now the **measure** version of hyperplane decay, not merely geometric support diffuseness. The proof introduces (i) zero mass and uniform local layer decay for convex/semiconcave boundaries using density-point weak blowups, and (ii) random grid boundary avoidance to replace a missing mass comparability in the multiscale sum. This is an unconditional fixed-law result, not a closure of the unrestricted finite C1/C2/C3 originals.

## 1. Statement

Fix d≥2. Let μ be a compact probability on R^d with support S. Assume uniform absolute hyperplane decay: for some C,α,r₀>0, every x∈S and 0<r≤r₀, every affine hyperplane H and every ε>0,
\[
 \mu(B(x,r)\cap H^{(\epsilon r)})
 \le C\epsilon^\alpha\mu(B(x,r)),
 \tag{1}
\]
where \(H^{(\ell)}\) is the closed ℓ-neighborhood of H. There is **no** doubling assumption. Then
\[
 H(\mu,R)\le C_\mu R[1+\ln\ln(4+R)]\quad(R\ge1),
 \tag{2}
\]
for unrestricted ordinary open Euclidean balls, using actual support hitting points. On one iid sequence of μ, almost surely every sufficiently large N simultaneously at every 1≤k≤N satisfies
\[
 \tau_k(P_N)\le C_\mu (N/k)[1+\ln\ln(4+N/k)] .
 \tag{3}
\]
Consequently both fixed-law full-log leading coefficients vanish. The bound can be linear under the extra doubling hypothesis by packet 104. We do not claim a matching lower or a linear upper under (1) alone.

Two direct consequences of (1) will be used repeatedly. A hyperplane through x contains \(B(x,\epsilon r)\) in its εr-neighborhood, hence
\[
 \mu(B(x,\epsilon r))\le C\epsilon^\alpha\mu(B(x,r)).
 \tag{4}
\]
This gives atomlessness and a uniform ambient upper \(\mu(B(z,t))\le C' t^\alpha\) for small t (use a fixed r≤r₀ for support-centered balls; any arbitrary ambient ball meeting S lies inside a twice-radius ball about one of its support points). Choosing fixed ε with Cε^α≤1/2 gives reverse doubling: there is a fixed integer J₀ such that
\[
 \mu(B(x,2^{-J_0}r))\le\tfrac12\mu(B(x,r))
 \quad(x\in S,\ r\le r_0).
 \tag{5}
\]
Unlike ordinary doubling, (5) places no upper bound on how rapidly mass may increase as radius grows.

## 2. Local absolute decay survives weak normalized restrictions

We first record a limit fact that needs no doubling.

Suppose \(\nu_n\) are probability measures on the closed radius-2 ball, whose restrictions to interior test balls have the same constants C,α in (1), for balls about their support centers that are compactly contained in the open radius-2 ball. Let \(\nu_n\Rightarrow\nu\). Then ν is locally absolutely decaying with those constants at its support points in the open radius-2 ball (only test balls compactly contained there).

To verify this, take y in the interior support of ν and choose y_n in the supports of ν_n tending to y (by weak convergence and positive mass of every neighborhood of y). For a radius r whose sphere has ν-mass zero and whose slightly enlarged ball still lies in the interior, fix an open affine slab \(G=B(y,r)\cap\{d(\cdot,H)<\epsilon r\}\). For any small δ>0 and all large n, G⊂B(y_n,r+δ)∩H^(εr), giving by assumption
\(\nu_n(G)\le C(\epsilon r/(r+\delta))^\alpha \nu_n(B(y_n,r+\delta))\).
Portmanteau for the open G lower-bounds its probability in the limit by liminf of the left side in the needed direction (\(\nu(G)\le\liminf\nu_n(G)\)). The right side has limsup bounded by \(C(\epsilon r/(r+\delta))^\alpha\nu(\overline B(y,r+2\delta))\) since y_n→y. Let δ→0 and use the continuity sphere to obtain (1) on this ball for the open slab. For a general radius approximate from below by continuity radii; use the fixed slab width εr relative to those radii, and then increase to the intended open ball. Closed slabs follow by slightly increasing their widths and continuity from above. This proves the claim. All arguments occur strictly inside the limiting domain, so no comparison of masses in boundary-truncated balls is used.

In applications \(\nu_n\) will be normalized restrictions of laws satisfying (1) to \(B(x_n,2r_n)\), rescaled by r_n≤r₀/4. Such measures satisfy the interior test condition because balls of fixed rescaled radius less than 4 and compactly contained in the original normalized domain correspond to test balls at permitted source radii.

## 3. Convex boundaries and their local C¹ pullbacks have measure zero

**Null lemma.** A probability locally satisfying absolute decay on an open set U gives zero measure to the portion in U of the boundary of any closed convex set, and also to the local inverse image of such a boundary under any C¹ diffeomorphism.

Here is a proof using the geometric noncontainment lemma of packet 104, whose tangent-cone lineality induction did not require doubling. Suppose the local preimage A of a convex boundary under a C¹ diffeomorphism Φ has positive measure in U. Choose a positive-measure portion compactly inside the domain. At μ-almost every point y of A, the Euclidean Besicovitch differentiation theorem gives
\(\mu(A\cap B(y,r))/\mu(B(y,r))\to1\).
We may also assume at y that the lower local dimension is at most d, a general fact for any finite Borel measure in Rd. For completeness, if all sufficiently small balls about each point of a set obey \(\mu(B(y,r))\le r^{d+\delta}\) with δ>0, on any bounded region first restrict to a set with one uniform small-scale cutoff. Cover using radius-O(r) balls about such points, one for each occupied ambient mesh cell; at most O(r^(−d)) cells suffice, each with mass O(r^(d+δ)). This bounds that set's mass by O(r^δ)→0. Countable cutoffs and positive rational δ establish the fact.

Consequently there are infinitely many dyadic \(r_n\downarrow0\) for this density point such that
\[
 \mu(B(y,r_n))\ge 2^{-(d+1)}\mu(B(y,2r_n)).
 \tag{6}
\]
Otherwise along all sufficiently small dyadic radii the ball mass would shrink on each inward doubling by at least \(2^{-(d+1)}\), forcing lower local dimension at least d+1 (interpolate radii by monotonicity), contradiction. Normalize μ on B(y,2r_n) and rescale by r_n about y. A weak limit ν_n⇒ν exists on the closed radius-2 ball. It has mass at least \(2^{-(d+1)}\) in the closed unit ball by (6) and Portmanteau, and is locally absolutely decaying on the interior radius-2 ball by Section 2.

The fraction of these normalized masses coming from A tends to one by differentiation. If \(C_*\) denotes the original convex set and \(u=\Phi(y)\in\partial C_*\), then any bounded limit of rescaled boundary points \(p_n\in A\), \((p_n-y)/r_n\to v\), satisfies
\[
 D\Phi(y)\,v\in\partial T_u C_* .
 \tag{7}
\]
Indeed \((\Phi(p_n)-\Phi(y))/r_n=D\Phi(y)((p_n-y)/r_n)+o(1)\). The convex sets rescaled at u converge to the closed tangent cone \(T_uC_*\), and limits of their boundary points are in its boundary by the interior-simplex argument of 104. If C_* has empty interior it is contained in a hyperplane and so are its tangent limits, with the same conclusion; if its boundary is empty there is nothing to prove. For every neighborhood in the interior normalized ball disjoint from the closed set in (7), no rescaled A-points lie there for all sufficiently large n (otherwise extract a convergent point in a compact smaller neighborhood). Because normalized A-mass tends to one, this implies the support of ν in that interior is contained in the boundary of the convex set \((D\Phi(y))^{-1}T_u C_*\). The derivative is invertible and the linear preimage preserves convexity and boundary.

Local absolute decay of ν implies local hyperplane diffuseness of its support (choose ε so the slab probability in (1) is less than full ball mass). Its positive mass in the closed unit ball supplies a nonempty interior support portion. This contradicts the convex-boundary noncontainment lemma 104, even if the cone is not strictly convex or has lower dimension. This proves the null lemma. The identity Φ includes convex boundaries themselves. In particular μ has zero mass on true sphere boundaries. This argument uses local doubling scales (6) at one density point, not a uniform doubling assumption.

## 4. Uniform local layer decay for semiconcave graphs

We need a more quantitative consequence, uniform over actual sphere-envelope graphs. Consider graphs \(z=f(v)\) over a (d−1)-rectangle, with uniformly bounded Lipschitz constant L, and such that \(f(v)-(b/(2r))|v-v_0|^2\) is concave on a slightly enlarged rectangle, for a fixed b and characteristic physical radius r≤2. In the interior their graph is the C¹-shear inverse image of the boundary of a closed convex hypograph, as in 104. Thus the null lemma applies to each such fixed graph, even its crease points. We now show uniform local relative layer decay, for tests inside the enlarged projection domain.

Fix a small physical support-centered test ball B(x,ρ), with ρ≤c r and \(4ρ\le r_0\), and with projections of its larger test neighborhood inside the enlarged graph domain. There is a function θ(ε)→0 depending only on the constants of (1), d,L,b, such that
\[
 \mu(\{(v,z): |z-f(v)|\le\epsilon\rho\}\cap B(x,\rho))
 \le \theta(\epsilon)\,\mu(B(x,2\rho)).
 \tag{8}
\]
The uniformity includes all such graphs, balls, scales, and measures obeying the specified absolute-decay constants.

Proof by compactness. If not, take counterexamples ε_n→0 with the fraction in (8) at least a fixed c>0. Normalize their measures on B(x_n,2ρ_n) and rescale by ρ_n as in Section 2. Translate the graph height by the vertical coordinate of x_n. On a fixed projected rectangle containing at least the projection of the numerator region with a margin, the normalized graphs \(f_n(v)= [f(v_{x_n}+ρ_n v)-z_{x_n}]/ρ_n\) have a common Lipschitz bound and a common semiconcavity parameter ≤b, since \(\rho_n/r_n\le c\). A graph near a point in the normalized unit ball (nonzero numerator) also gives a uniform bound on its height there, and hence on the whole fixed rectangle. By Arzelà–Ascoli take a uniformly convergent subsequence. The limit f is finite Lipschitz and semiconcave with the same fixed parameter; e.g. subtract a common quadratic so each function and its uniform limit are concave. The normalized probability measures converge weakly along a further subsequence on the closed radius-2 ball. The limiting measure is locally absolutely decaying on the interior by Section 2. It has mass at least c on the part of the limiting graph inside the closed unit ball: for any fixed ε'>0, the counterexample sets within the unit ball eventually lie inside the closed ε'-vertical-neighborhood of the limiting graph by uniform convergence, and use Portmanteau on these closed sets followed by ε'→0. But its graph is a local C¹ inverse image of a convex boundary after subtracting the common quadratic, contradicting the null lemma. This proves (8).

An elementary bounded-overlap iteration gives a polynomial bound for a whole local strip. Write \(E_h=\{p\in S:|p_z-f(p_v)|\le h\}\) in the chart's enlarged domain. For target \(E_{\epsilon\rho}\cap B(z,L_0)\), take a maximal ρ-separated finite set of centers in the target. Its 2ρ-balls cover it. Apply (8) at radius 2ρ to each, bounding the target mass there by θ(ε/2) times the mass of the respective 4ρ-ball. Those 4ρ-balls overlap only a fixed dimensional number of times and are contained, on the support, in \(E_{C_L\rho}\cap B(z,L_0+4\rho)\) because f is uniformly Lipschitz and their centers were in the ερ-strip. Choose once a sufficiently small ε so that C_d θ(ε/2)<1/2. Then
\[
 \mu(E_{\epsilon\rho}\cap B(z,L_0))
 \le\tfrac12\,\mu(E_{C_L\rho}\cap B(z,L_0+4\rho)).
 \tag{9}
\]
This argument does not compare mass of an inner ball to an enlarged ball by doubling; the enlarged masses are intentionally retained. Iterate from fine thickness h upward by the fixed factor C_L/ε until the next test radius exceeds a sufficiently small multiple of r (also bounded by r₀/4). The total spatial enlargement in this geometric series is at most a fixed multiple of that top radius. In the original coarse chart of side r/K_d, with sphere graphs defined on several times its projected rectangle by the atlas, choose the top factor small enough so every test projection, including the doubled test ball, stays inside the enlarged domain through all these enlargements. Because r≤2, the r₀ bound just changes the final constant. The result is
\[
 \mu(E_{C h}\cap Q^*)\le C' (h/r)^\kappa m
 \quad(0<h\le r)
 \tag{10}
\]
for some fixed κ>0, where Q^* is the coarse chart with its O(h) edge enlargement and m is the μ-mass of a fixed encompassing O(r) original ball about the local block center, large enough to contain the iteration region. The fixed constant C in the strip thickness changes C' only. If h is comparable to r or above the chosen top scale, the trivial bound by m gives (10) after increasing C'. This proves uniform strip decay with no doubling anywhere in Sections 2–4.

## 5. Adaptive actual sphere atlas on a block without doubling

Use the actual lower sphere-sheet geometry and representative selection from 102 and 104. For ray charts in a block of diameter O_d(r) and balls of radius at least r, the sphere sheet is (7) of packet 104, uniformly Lipschitz with Hessian ≤C_d/r by direct calculation. The common lower envelope in each signed-coordinate orientation class is thus semiconcave (subtract the common quadratic); its domain extends to the required fixed enlargement of the coarse projected charts. By (10), the residual strip near that envelope has true mass ≤C m(h/r)^κ. 

More explicitly, use fixed fine grid h. On each projected fine cell choose one actual member ball whose lower sheet height at one point is within h of the infimum. By the uniform Lipschitz estimate all other union points not hit by that chosen ball lie in an O(h) vertical strip about the lower envelope. Cover the residual with ordinary fixed ambient h-cells; their enlargement is still an O(h) vertical strip, so they have the same total bound (10). A block uses a bounded number of coarse charts and signed orientations, with one actual whole-chart covering ball if any exists. Thus for any actual family of radius≥r balls having their support trace inside this local block, the trace union is covered by at most \(C(r/h)^{d-1}\) true original balls plus at most the same number of fixed h-grid cells whose total true probability is ≤C m(h/r)^κ; the grid cells belong to a fixed O(r) enlarged rectangular statistical block. Fine cell and representative counts did not use any measure covering dimension. All possible candidate fine cells number at most C(r/h)^d by ambient volume. Chart edges and unbounded terminal radii work exactly as in the earlier atlas.

At threshold η=1/R and local block enveloping mass m≥η, put z=m/η and \(h=r z^{-1/(2(d-1))}\). If each original member has exact μ-mass η, its union inside the block therefore has mass
\[
 \le C m[\ z^{-1/2}+z^{-\kappa/(2(d-1))}\ ]
 \le C m z^{-\omega},\quad
 \omega=\min(1/2,\kappa/(2(d-1)))>0.
 \tag{11}
\]
The local VC strong-net cost at absolute threshold η is ≤\(C Rm z^{-\omega}(1+\ln z)\), using actual support points; m also bounds the true union. If z<1 no exact η-member trace wholly within that block is possible. This is the same local estimate as 104, now from absolute decay rather than doubling/diffuse.

## 6. A shifted-grid mass bracket replaces doubling in the global sum

Normalize compact support diameter≤1. For each dyadic physical scale r=2^(−j), j≥1, use a coarse grid of side r/K_d translated by a shift U_r. Around each occupied coarse cell Q choose its chart-aligned fixed enlarged block T_Q containing the whole support trace of any radius-[r,2r) ball hitting Q, plus a fixed rectangular statistical block \(\widetilde T_Q\) containing all candidate fine cells. Put \(D_Q=B(\xi_Q,C_d' r)\) with center \(\xi_Q\) the geometric coarse-cell center (not necessarily in the support) and fixed C_d' sufficiently large to contain the statistical block and all chart and convex-layer iteration regions used above. Let \(m_Q=\mu(D_Q)\) and \(z_Q=R m_Q\). These depend only on the law and chosen grid; their finiteness and containment are deterministic. The terminal band ≥1 uses one encompassing block with m=1 instead.

For a point x∈D_Q and boundary tolerance δ∈(0,r₀/2), call the incidence good if x is at distance at least δr from the complement of D_Q. Then
\[
 \mu(B(x,\delta r))\le m_Q\le\mu(B(x,2C_d'r)).
 \tag{12}
\]
At a fixed scale there are at most a dimensional constant number of D_Q containing any given x. Crucially (12) does not say these two masses are comparable. Instead fix any integer mass-ratio bucket v and consider good incidences of x with \(z_Q\in[2^v,2^{v+1})\) across any choices of shifts. If physical radii r_a≥r_b both contribute to this same bucket, then
\[
 \mu(B(x,\delta r_a))\le 2^{v+1}/R,
 \qquad
 \mu(B(x,2C_d'r_b))\ge 2^v/R.
\]
If \(r_a/r_b\) exceeded \(C/\delta\) for a sufficiently large fixed C, twice iterating (5) from δr_a to a smaller radius still containing \(2C_d'r_b\) would contradict these two inequalities. This uses δr_a≤r₀, ensured by the chosen δ and r_a≤1. Thus the span of dyadic scales in each bucket for these good incidences is at most \(C(1+\ln(1/\delta))\), regardless of any enormous mass jumps between them. This is the mass-clock bracket substitute for doubling comparability.

For any nonnegative weight W on (0,∞) whose dyadic upper envelopes
\(w_v=\sup_{2^v\le z<2^{v+1}}W(z)\)
sum to a finite number, integrating the good-incidence weights gives
\[
 \sum_{r,Q}\int_{D_Q:\,{\rm good}} W(z_Q)d\mu(x)
 \le C(1+\ln(1/\delta))\sum_v w_v .
 \tag{13}
\]
The estimate is deterministic for *every* grid shift choice. It follows by summing over each x, mass bucket and the bounded number of D_Q at a scale.

Use random uniform translation U_r of the coarse grid in its fundamental mesh cell for bad boundary incidences, where x∈D_Q lies within δr of its outer boundary. For each x the expected number of all such cell centers \(\xi_Q\) (even counting unoccupied cells) equals the coarse-grid density times the volume of the shell \(C_d'r-\delta r<|x-\xi_Q|\le C_d'r\), which is O_d(δ) in total. This is the usual translation averaging for a fixed lattice over its fundamental cell; no probabilistic independence between r scales is needed for linearity of expectation.

Pick a particular weight
\[
 W(z)=
 \begin{cases}
 z,&0<z<1,\\
 z^{-\xi}(1+\ln z)^2,&z\ge1,
 \end{cases}
 \quad
 0<\xi\le\min\{1/2,\omega,\kappa/(2(d-1))\}/2 .
 \tag{14}
\]
Its dyadic envelopes sum to a finite constant. It dominates, up to fixed factors, all low/intermediate/high weights needed for adaptive local nets and later iid costs. It is bounded. Since \(m_Q\le C_A r^\alpha\) for all centers by the uniform ambient small-ball upper from (4), at tiny scales \(R r^\alpha\ll1\) one even has \(W(z_Q)\le C_A R r^\alpha\). Therefore the expected bad-incidence weight sum, after integrating over x, is at most
\[
 C\delta\sum_{\text{dyadic scales}}\min(1,C_A Rr^\alpha)
 \le C'\delta(1+\ln R).
 \tag{15}
\]
This remains true over infinitely many tiny bands by summation of the geometric tail and Tonelli. Occupied cells have positive mass in D_Q because their support center has a neighborhood inside D_Q. The terminal single block adds only a fixed bounded weight.

Combine (13),(15), and use \(\int_{D_Q}W(z_Q)d\mu=m_QW(z_Q)\). The expected total block weight is at most \(C[1+\ln(1/\delta)+\delta(1+\ln R)]\). Hence there exists a choice of grid shifts (for each R) satisfying this bound up to a fixed factor. Choose δ=min(r₀/4,1/(2+ln R)) to obtain
\[
 \sum_{r,Q} m_Q W(Rm_Q)\le C_\mu[1+\ln\ln(4+R)] .
 \tag{16}
\]
The same conclusion holds for any finite scale inventory by the same estimates. For each N,k to be used later, one may select one deterministic set of successful shifts in advance from this existence argument; their choice depends on the law and N,k, not on random sample labels. Equation (16) is exactly where the logarithm of a logarithm is paid in place of the doubling-based uniform constant.

## 7. The global actual support net

Sphere boundaries have zero measure by Section 3, and μ has no atoms, so every heavy ball can be continuously shrunk at its own center to exact mass η=1/R while staying inside the original. Partition exact-mass balls into dyadic radius bands [r,2r), plus the terminal radius≥1. For each band ball with some support point in Q its entire support trace lies in T_Q, and m_Q≥η. Thus use the adaptive local union net of (11) on all band exact-mass balls assigned to Q. Their cost is at most \(CRm_Q W(Rm_Q)\) by (14), with zero cost for empty families. The terminal uses m=1 and the same unrestricted upper-radius atlas. Sum over scales and blocks using the deterministically chosen shifts satisfying (16). This proves (2). Notice that no sphere center restriction, isotropic averaging of queries, or generic position of the support was used.

## 8. IID empirical upper on all prefixes and thresholds

We adapt the exact-group probability argument of 104, spelling out which bounds survive without true doubling.

Uniform small-ball mass \(C t^\alpha\) from (4) implies, by conditioning on one label and a union bound over all pairs, that almost surely the minimum pair separation in all sufficiently large prefixes is ≥N^(−A_sep) for some fixed A_sep (choose A_sep α>5). Therefore for k≥2 every exact-k prefix ball lies in the deterministic inventory of O(ln N) dyadic radius bands with r down to \(2^{-\lceil A_{\rm sep}\log_2N+3\rceil}\), plus terminal. k=1 uses the trivial N-point net. Every other k-heavy finite trace reduces to a real exact-k subtrace by the strictifier/center perturbation/shrink established in 102/104.

For each N,k choose deterministic grid shifts satisfying (16) for this finite inventory, with R=N/k. Let \(z_Q=Rm_Q\) and \(\widetilde T_Q\) be the enlarged statistical block of Section 6. Its true mass is ≤m_Q. At each physical scale its fixed coarse block shape admits a dimensional finite coloring so blocks of one color are disjoint. Poissonize by an auxiliary Poisson(2N) number of iid labels, which contains the N-prefix with probability ≥1−e^(−cN). Within a color all functions of the label counts of its disjoint statistical blocks are independent. Every count upper bound below is monotone under adjoining labels and therefore passes to the original N-prefix on that event. We work with actual exact-k families of the N-prefix, not with exact counts of the auxiliary sample.

Use the fixed small a of 104 Section 7, and three true z regimes:

**Low z<a.** Take whole-block local VC net if its actual count W≥k, none otherwise. Its cardinality is ≤\(C X/k\) for \(X=W(1+\ln_+(W/k))\mathbf1_{W\ge k}\). For the Poisson count mean λ≤2kz the factorial estimate proves
\[
 \ln\mathbb E e^{X/2}\le C k z^2=C N m_Q z
 \quad(k\ge2,\ z<a)
\]
exactly as in (19) of 104: sum \( (2e^{3/2}z (k/b)^{1/2})^b\) over b≥k and choose a small enough. No property of the law's local doubling or dimension enters. Within each disjoint color at that scale Markov bounds the total numerator by \(C(N\sum m_Q z_Q+\ln N)\) with failure probability N^(−D_1) for any desired fixed D₁.

**Intermediate a≤z<1.** Use the full-block local VC net again. The same moment is bounded by \(e^{Ck}\) for Poisson mean≤2k (split b at a large multiple of k and use factorial tail), so the log bound is ≤\(C_a Nm_Q\). Group Markov bounds total numerator by \(C(N\sum m_Q+\ln N)\).

**High z≥1.** Use the exact-k family of band balls hitting that block's assigned Q in a sample label. All their traces lie within T_Q. Apply the geometric cover of Sections 4–5 at \(h=r z^{-1/(2(d-1))}\), independent of their own true mass: at most C√z actual member balls each with exactly k labels, and at most C√z fixed fine-grid residual cells of aggregate true mass≤\(C m_Q z^{-\kappa/(2(d-1))}\). Let \(\xi_1=\kappa/(2(d-1))\). For the observed count in any such adaptive strip subset use the deterministic maximum Z_Q over all allowed subsets with those size and true probability budgets. All candidate cells lie inside \(\widetilde T_Q\). As in 104, their number of candidate subsets is at most \(\exp(C\sqrt z(1+\ln z))\) since there are ≤C z^{d/(2(d−1))} possible cells. The Poisson exponential moment of any allowed subset count is at most \(\exp(CNm_Q z^{-\xi_1})\), so the log moment of the maximum obeys
\[
 \ln \mathbb E e^{Z_Q}
       \le C[\sqrt z(1+\ln z)+N m_Q z^{-\xi_1}].
 \tag{17}
\]
For the actual N-prefix union of exact-k ball labels of count u_Q, we therefore have \(u_Q\le C k\sqrt z+Z_Q\) pointwise and \(u_Q\le W_Q\) for the actual whole-block count W_Q. The local VC cost is bounded by
\[
 {C\over k}\left[(1+\ln z)(Ck\sqrt z+Z_Q)
                 + W_Q\ln_+(W_Q/K_Q)\right],
 \quad K_Q=C_0 k z ,
 \tag{18}
\]
zero if the union has fewer than k labels. Here C₀ ensures whole-block Poisson mean≤K_Q/e³, and the same convex residual moment as (14) of 102 gives
\(\mathbb E e^{W_Q\ln_+(W_Q/K_Q)/2}\le1+C e^{-cK_Q}\).
All statements use the upper bound μ(\(\widetilde T_Q\))≤m_Q, not any shape of μ in that block.

For each fixed physical scale/color, bucket large z by integer \(\lfloor\log_2z\rfloor\), so the (1+ln z) factors are comparable inside a bucket. Group Markov on (17) gives sum of Z_Q bounded by
\(C(\sum[\sqrt z(1+\ln z)+Nm_Q z^{-\xi_1}]+\ln N)\)
with probability failure N^(−D₁); multiplying by the comparable bucket log controls the weighted term in (18). The residual group's sum is at most \(C(\#\text{blocks}+\ln N)\) by its independent Poisson moment. These are separate monotone bound events, so no within-block independence is needed between residuals and strip maxima.

All principal deterministic terms in these sums are O(N times the block weight sum (16)). Explicitly the low weight is m_Q z, the intermediate weight m_Q (for z≥a bounded by a fixed multiple of m_Q W(z)), the high weights are \(m_Q z^{-1/2}(1+\ln z)^2,\ m_Q z^{-\xi_1}(1+\ln z)\), and \(m_Q/z\) for the number of high blocks, controlled by (14). The representative term \(k\sqrt z(1+\ln z)=Nm_Q z^{-1/2}(1+\ln z)\) as before, and k≥1 permits the same bound for the subset-count terms. By (16) their total cost numerator is no greater than \(C N[1+\ln\ln(4+R)]\).

Finally there are O((1+ln N)^2) groups per N,k, since O(lnN) cutoff scales, fixed colors, and at most O(lnN) z-buckets (z≤R≤N). All additive log terms, including multiplication by bucket logs, sum to O((1+lnN)^4)=O(N). Choose D₁≥8, union bound all groups/all k for each N and add the exponentially small Poisson domination failure; these failure probabilities are summable in N. Intersect the resulting Borel–Cantelli event with the separation event, and handle k=1 by N labels. On this one almost-sure event every sufficiently large original prefix and threshold has the local nets of total size \(\le C (N/k)[1+\ln\ln(4+N/k)]\). Each band exact-k ball is hit by its local net, hence every original heavy ball is hit via subtrace reduction. This proves (3), including arbitrary slow ratios and tiny k, without supposing that either μ or the empirical counts satisfy doubling.

## 9. Scope and sources

Absolute hyperplane decay is the standard geometric-measure hypothesis used in fractal Diophantine approximation (e.g. Kleinbock–Weiss, "Badly approximable vectors on fractals, and the dimension of intersections" https://people.brandeis.edu/~kleinboc/Pub/bad.pdf, separating absolute decay from Federer/doubling; and Kleinbock–Lindenstrauss–Weiss, https://people.brandeis.edu/~kleinboc/Pub/friendlyjournal.pdf). This derivation does not invoke an absolute decay theorem for arbitrary convex hypersurfaces: Sections 2–4 gave the required nullity and local layer transfer via absolute-decay weak limits and the tangent-cone lineality obstruction 104, even when convex or semiconcave graphs have nonsmooth crease sets. The new shifted-grid argument allows large mass jumps without replacing them by fictional doubling constants. Main's related regular measure upper results were checked in 102/104; this is a further proof track with genuine unrestricted ball traces. It does not imply uniform decay for arbitrary diffuse-but-nondoubling support, nor that (1) follows from positive local dimension, and it leaves unrestricted C1/C2/C3 open.
