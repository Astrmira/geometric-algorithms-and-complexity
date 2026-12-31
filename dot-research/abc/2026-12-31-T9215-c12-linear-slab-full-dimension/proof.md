# Exact linear sphere-power anticoncentration and near-volume-dimensional fixed hard laws

This independently strengthens packets 81 and 85. We use random spatial placement only as an existence argument; every actual saved lower-bound query remains an ordinary ball with strict trace on the final support. No abstract product table, cryptographic task, or assertion of a solution of critical C2 is involved.

## 1. Statements

Write (R=n/k). For (0<\beta\le1), assume there are infinitely many finite ordinary three-dimensional ball stocks of distinct rational points with (O(\ln n)) coordinate bits, (k\asymp\ln n), and
\[
 \tau_k\ge c R(\ln R)^\beta.
 \tag{1}
\]
The constants in the bit and lower bounds are uniform. The conclusion holds also if (\ln R\asymp\ln n) and one has the corresponding finite lower bound without the critical threshold convention.

**Theorem A.** For every fixed (s<3), there is one compact atomless singular probability (\mu) in ordinary Euclidean (\mathbb R^3) with
\[
 \mu(B(z,t))\le C_s t^s \quad\hbox{for every actual center and radius},
 \tag{2}
\]
and the **sharp linear** uniform normalized power-slab estimate
\[
 \mu\{x:\big|a\|x\|^2-2b\cdot x+c\big|\le h\}\le C h,
 \quad a\ge0,\quad a^2+|b|^2=1,\quad c\in\mathbb R,\quad h>0 .
 \tag{3}
\]
It has actual support-point strong-net cost (\Omega(R(\ln R)^\beta)) at an unbounded sequence of mass scales. The same-order empirical lower holds almost surely along an unbounded sequence of threshold/sample-size pairs of one iid sequence from (\mu). This assertion is not all scales and does not assert the maximal leading coefficient. The exponent 1 in (3) cannot be increased: bounded coordinate range, partitioned into (O(1/h)) parallel slabs, forces at least one mass of order (h).

**Theorem B.** More strongly, for any positive function (g(R)\to\infty), one can impose (3) and local dimension exactly 3 at every support point, while obtaining the lower
\[
 \Omega\big(R(\ln R)^\beta/g(R)\big)
 \tag{4}
\]
at unbounded scales, including the almost-sure iid version. This law is singular despite having full Hausdorff dimension. The law can depend on (g). No maximal or positive unattenuated full-log coefficient is asserted for this full-dimensional variant.

Main's existing unit-aperture theorem (paper/geometric-transversals/chapters/11-aperture.tex, Theorem thm:unit-aperture) supplies actual primal (\Omega(R\sqrt{\ln R})), with (n=\lceil R\log_2(2R)\rceil) and (O(\ln R)) bits. Therefore Theorem A with \(\beta=1/2\) is unconditional, and Theorem B is unconditional at that same exponent. In particular even full local dimension and sharp linear power anticoncentration do not guarantee (O(R\ln\ln R)). For example take (g(R)=\ln\ln(16+R)). The \(\beta=1\) results still depend on the free critical short-bit question. The converse in 85 applies a fortiori to (3); thus critical C2 is also equivalent to fixed-law sparse full-log hardness under the sharper (2),(3), for any prescribed (s<3).

## 2. Real banks, cubes, and smooth majorizers

From a finite bank in (1), use the fixed-dimensional strict rational LP of packet 81 (`c12_polybit_anticoncentrated_law_equivalence/proof.md`, Section 2; main's data/query precision bridge gives a corresponding prior result) to give each designated heavy trace a true ball with uniformly polynomial-height centers and squared radii and strict polynomial power gaps. By a common sufficiently strong polynomial homothety, put all sites and whole witness balls in the origin ball of radius (1/16). For a fixed integer (A\ge1), independent of the bank size, every site carries a closed cube of half side (n^{-A}); choose (A) large enough that these cubes are mutually separated in sup norm by at least (4n^{-A}), lie inside the origin ball of radius (1/8), and each designated true ball has its original strict sign on each entire cube. This follows from the polynomial gap, polynomial pairwise site separation, and the elementary power variation estimate; increase (A) if necessary. The actual witness balls will always be confined inside the enclosing parent cube. Similarities preserve the signs.

Use equal-mass cubes at each generation; their common half side is (r_j\), their number is (P_j\). Distinct cubes of that generation have sup-norm gap at least (4r_j\). All lie in the root cube ([-1,1]^3). For a cube (C=p+[-r,r]^3), let (u_C) denote its uniform probability density. For (0<\zeta<1/100), choose a nonnegative smooth mass-one kernel supported in ([-\zeta r,\zeta r]^3) by scaling a fixed smooth bump; convolve it with the uniform density on (p+[-(1+2\zeta)r,(1+2\zeta)r]^3). Denote the resulting density by (v_{C,\zeta}). It has support in the cube enlarged by (1+3\zeta) and satisfies the exact majorization
\[
 u_C\le (1+2\zeta)^3v_{C,\zeta}.
 \tag{5}
\]
Indeed the expanded uniform convolution is constant equal to the expanded cube density throughout the original cube. Also
\[
 \|v_{C,\zeta}\|_\infty\le C_0r^{-3},\qquad
 \|\nabla v_{C,\zeta}\|_\infty\le C_0\zeta^{-1}r^{-4}.
 \tag{6}
\]
The second estimate differentiates the kernel and uses its scaled (L^1) derivative bound.

At each generation, denote the uniform-cube mixture by \(\mu_j^U\) and the corresponding smooth majorizer mixture with that generation's \(\zeta_j\) by \(\mu_j^S\). Both assign mass (1/P_j) per component. We do not require the smooth support itself to be nested. Placements below keep all expanded cubes in the root, and actual final support will come from the nested original cubes.

There are two kinds of transition, with independent random choices in different parents.

* **Benign.** Divide a parent cube of half side (r) into (q^3) equal subcubes of half side (r/q). In each choose one center uniformly from the concentric subcube of half side ((1-8\zeta)r/q); use one child cube of half side (r'=\zeta r/q). Children have equal conditional mass (q^{-3}). Their enlarged supports stay inside their subcubes, and adjacent original cubes have sup-norm gaps at least (14 r'). The random smooth child density is the convolution of the uniform center density with a probability kernel. Its expectation is bounded pointwise by ((1-8\zeta)^{-3}) times the uniform density of that subcube. Summing the equal weights, the expected entire smooth child law inside this parent is dominated by ((1-8\zeta)^{-3}u_C).

* **Hard.** At an available normalized bank of (n) sites, scale the whole bank by (\zeta r) and translate by a random vector (w) uniform in the concentric cube of half side ((1-8\zeta)r). Use the (n) original child cubes of half side (r'=\zeta r n^{-A}); they have equal conditional mass (1/n), remain separated, and all enlarged cubes and all actual witness balls stay inside the parent. Strict signs on all original children and earlier ancestor traces persist. The expected smooth child law is the convolution of the uniform translation density with the deterministic finite mixture of the smooth bank kernels at their offsets. Hence it is bounded pointwise by ((1-8\zeta)^{-3}u_C), just as above.

Across different parents the inherited old gap implies the new gap (4r') since (r'<r). The child's radius, mass, and number are nonrandom. The displayed expected density domination holds for any successful or unsuccessful allowed placement history, with no independence assumption on different earlier generations. In particular
\[
 \mathbb E(\mu_j^S\mid\mathcal H_{j-1})\le d_j\mu_{j-1}^S,\qquad
 d_j=(1-8\zeta_j)^{-3}(1+2\zeta_{j-1})^3.
 \tag{7}
\]
This is domination of actual measures, following from (5) and the convolution inequalities. It does not assert independence among the child power values inside a hard parent.

## 3. Uniform density and regularity of normalized power pushforwards

For normalized \(\omega=(a,b)\), (a\ge0,a^2+|b|^2=1\), put (T_\omega(x)=a|x|^2-2b\cdot x\). For any compactly supported (C^1) probability density (f) in the root cube, its pushforward under (T_\omega) has an everywhere continuous density (G_f(\omega,u)). Uniformly for \(\omega\) in the compact normalized parameter hemisphere and real (u\) in a fixed interval ([-10,10]) containing all images of the root cube,
\[
 |G_f(\omega,u)|\le C_1\|f\|_\infty,quad
 |G_f(\omega,u)-G_f(\omega',u')|
 \le C_1(\|f\|_\infty+\|\nabla f\|_\infty)\,\|(\omega,u)-(\omega',u')\|^{1/2}.
 \tag{8}
\]
The density is zero outside that interval. Here and below constants do not depend on the underlying bank.

For completeness, for (a\ge1/100) set (p=b/a) and (v=\sqrt{[(u+|b|^2/a)/a]_+}). The density is
\[
 G_f(\omega,u)=\frac{v}{2a}\int_{S^2}f(p+v\theta)\,d\theta
\]
above its minimum power level and is zero below; at the minimum the formula gives zero. This is spherical polar integration and a one-variable change of variable. With (a\) bounded below, (p,v\) are bounded on the compact parameter domain, (p\) is Lipschitz and (v\) is uniformly (1/2)-Hölder (taking positive part before square root). The formula gives (8), including the minimum level without a singularity.

For (0\le a\le2/100), write coordinates (x=w+te\), (e=b/|b|\), (w\in e^\perp). In these coordinates (T=a(|w|^2+t^2)-2|b|t\). For (|w_i|\le2,|u|\le10\), the interval ([-10,10]) in (t) covers the required power range by a strictly decreasing function with derivative (2at-2|b|<-1). The unique inverse (t=t(a,|b|,w,u)\) is uniformly Lipschitz in all arguments by this derivative bound and bounded coefficients. On each of finitely many neighborhoods of directions (e\), choose a Lipschitz orthonormal frame of (e^\perp). The density is the integral over (w\in[-2,2]^2) of (f(w+te)/(2|b|-2at)\). The support of (f\) is inside these integration bounds in any such frame. This gives a uniform Lipschitz estimate locally in the parameters and hence the weaker global Hölder estimate. The finite direction neighborhoods can be taken with a uniform Lebesgue number. The two regimes overlap in (a\); pairs farther apart than the overlap or frame neighborhood size are controlled by the uniform sup bound. This proves (8) including actual planes and all offset choices.

A much sharper component-wise magnitude bound is needed. On a child of half side (r\le1\) at (p\), restriction of (T_\omega\) to normalized coordinates (x=p+rz\) has quadratic/linear coefficients
\[
 A'=ar^2,\quad B'=r(b-ap),\quad \Lambda=\sqrt{(A')^2+|B'|^2}\ge c_2r^2.
 \tag{9}
\]
Indeed (a=A'/r^2,b=B'/r+ap\), and (p\) is bounded, so (1\le C((A')^2+|B'|^2)/r^4\). The normalized scaled bump in (5) is supported in a fixed bounded cube and has uniformly bounded sup density. The magnitude bound in (8), with that slightly larger fixed cube and interval, then applied after dividing the power by \(\Lambda\), gives
\[
 \sup_{\omega,u}G_{v_{C,\zeta}}(\omega,u)\le C_2/r^2 .
 \tag{10}
\]
Its constant is independent of the smoothing width. Translation of the power offset merely translates the target density. The same bound holds for the equal-weight mixture of any number of child bumps inside one parent (all share the half side (r\)). In contrast, the regularity bound for a whole generation from (6),(8) may use the larger constant (K_j=C_3\zeta_j^{-1}r_j^{-4}\); it is uniform for every realized layout, and also for the conditional expectation of that layout.

## 4. Bernstein selection of a single sequence of layouts

Suppose the parent distribution's smooth power densities are bounded by (M_{j-1}). At any fixed (\omega,u\), let (Y_p) be the contribution of parent (p\) to (G_{\mu_j^S}(\omega,u)\); it includes its mass (1/P_{j-1}\). Conditional on the already fixed earlier layout, these variables are independent, nonnegative, and by (10)
\[
 0\le Y_p\le b_j=\frac{C_2}{P_{j-1}r_j^2}.
 \tag{11}
\]
From (7) the sum of their means is at most (d_j M_{j-1}\), and the sum of variances is at most (b_jd_jM_{j-1}\). Domination of the pushforward densities holds pointwise: (7) implies it almost everywhere in (u\) for each fixed \(\omega\), and both smooth densities/conditional density expectations are continuous by (8). Thus if (M_{j-1}\le M\) for a fixed finite (M\), Bernstein's inequality gives, for (0<\epsilon_j\le1\),
\[
 \Pr\{G_{\mu_j^S}-\mathbb EG_{\mu_j^S}>\epsilon_j/2\mid\mathcal H_{j-1}\}
 \le\exp(-c_M\epsilon_j^2P_{j-1}r_j^2).
 \tag{12}
\]
Only independent parents are counted. Taking a union over the compact parameter hemisphere times ([-10,10]) causes no divergence at arbitrarily thin slabs: by (8), the functions of \((\omega,u)\) and their means are uniformly Hölder with constant (K_j\). A mesh of radius ((\epsilon_j/(16K_j))^2\) has cardinality at most a fixed polynomial in (K_j/\epsilon_j\) (ambient parameter dimension five). Success at all mesh points with the threshold in (12) implies pointwise deviation at most \(\epsilon_j\) everywhere, by the two Hölder bounds. The log of the union-bound multiplier is (O(1+|\ln r_j|+|\ln\zeta_j|+|\ln\epsilon_j|)\). This is why controlling continuous densities, rather than estimating separately at each tiny slab width, is essential.

Use (\zeta_j=\epsilon_j=10^{-3}(j+1)^{-2}\) for (j\ge1\). The product of all (d_j\) in (7) is finite for a fixed initial (\zeta_0<1/100\), and the sum of the \(\epsilon_j\) is finite. Start with any fixed benign grid of a very large (q_0^3\) equally weighted cubes, each half side (r_0=\zeta_0/q_0\), centered at the subcube centers of the root. Its smooth mixture has ordinary spatial density bounded independently of (q_0\): enlarged supports are disjoint and component mass divided by cube volume is (O(\zeta_0^{-3})\). By (8), (M_0\) can therefore be chosen independently of (q_0\). Let
\[
 M=M_0\prod_{j\ge1}d_j+\sum_{j\ge1}\epsilon_j\prod_{i>j}d_i<\infty.
 \tag{13}
\]
If the schedule satisfies
\[
 \epsilon_j^2P_{j-1}r_j^2\gg_M 1+|\ln r_j|+\ln(j+1)
 \tag{14}
\]
with sufficiently large constant at every step, the failure probability for the mesh is less than (1/2\). We may choose one successful layout at each step, giving the recurrent bound (M_j\le d_jM_{j-1}+\epsilon_j\le M\) for the actual chosen smooth laws. This is a deterministic existence construction by successive finite positive-probability choices. No probability statement about the entire infinite random layout is required.

## 5. A feasible high-dimensional schedule, including the hard lower

Write (L_j=-\ln r_j\), (Q_j=\ln P_j\). Decompose (L_j=L_{b,j}+L_{h,j}\) into initial/benign and hard logarithmic contractions. At a benign step use (q_j=\lceil\exp(C_4\sqrt{j+1})\rceil), with (C_4\) a sufficiently large fixed constant. Its log contraction is (\ell_j=\ln q_j+\ln(1/\zeta_j)=O(\sqrt{j+1})\), bounded below by a positive constant. Its log mass branching is (3\ln q_j\). Given the desired (s<3\), choose (s_b<3\) sufficiently close to 3 and (\delta>0\) small so that
\[
 s_0=\frac{s_b}{1+\delta},\quad
 s_0/(1+\delta)>s,\quad s_0>2(1+\delta).
 \tag{15}
\]
Choose (C_4\) so large that (3\ln q_j/\ell_j\ge s_b\) for all (j\), which is possible since (\ln(j+1)/\sqrt{j+1}\) is bounded. The initial (q_0\) likewise satisfies (Q_0/L_0\ge s_b\).

Before the next hard bank of size (n\) choose it so large among the actually available sizes that (\ln n\) exceeds all prior logarithmic costs and the current index. Choose it also large enough to require at least one new benign step. Insert the minimum number of additional benign steps until
\[
 L_{h,pre}+A\ln n+\ln(1/\zeta_{j+1})\le\delta L_{b,pre}
 \tag{16}
\]
where (j\) is the last benign index immediately before the hard step. This is attainable: benign total log length grows at least linearly with index, versus logarithmic variation of the final shift cost. At the hard step its new log contraction is (A\ln n+\ln(1/\zeta_{j+1})\), and its log mass branching is (\ln n\). The invariant (L_h\le\delta L_b\) holds at every completed generation. Also
\[
 s_0L_j\le Q_j\le3L_j.
 \tag{17}
\]
The lower follows by ignoring the hard mass log and using benign mass log at least (s_b L_b\); the upper holds for each step separately.

Every hard step increases (L\) by at most (\delta L_{pre}\) by (16). Every benign step does so as well by choosing (q_0\) sufficiently large: (L_{j-1}\ge L_0+c(j-1)\) since all steps have a positive minimum log contraction, and (\ell_j=O(\sqrt{j+1})\). Thus (L_j\le(1+\delta)L_{j-1}\). From (15),(17),
\[
 P_{j-1}r_j^2=\exp(Q_{j-1}-2L_j)
 \ge\exp((s_0-2(1+\delta))L_{j-1}).
 \tag{18}
\]
This makes (14) hold simultaneously at all stages by making the initial (L_0\) large enough, because the positive exponent in (18) dominates the polynomial loss (\epsilon_j^{-2}\) and the linear logarithmic mesh count. More formally (L_{j-1}\ge L_0+c(j-1)\) bounds the polynomial in (j\) by a polynomial in (L_{j-1}\), and then the exponential dominates for all (L_{j-1}\ge L_0\). The constants in (13) were independent of (q_0\), so there is no circular bootstrap.

The minimal benign padding does **not** destroy the logarithmic scale of the hard lower. Just before its last benign addition (16) failed; this upper-bounds (L_{b,pre}\) by
\[
 \delta^{-1}(L_{h,prev}+A\ln n+O(\ln(j+1)))+O(\sqrt{j+1}).
\]
Throughout the padding the invariant still held, so the total log length was at most ((1+\delta)L_b\) and at least a constant times the index. The failure inequality therefore gives (j=O_\delta(\ln n)\) (absorb the logarithmic term); the prior hard cost was at most (\ln n\) by the size choice. Hence (L_{pre}=O_\delta(\ln n)\) and (Q_{pre}\le3L_{pre}=O_\delta(\ln n)\). No density of available successful bank sizes is assumed.

The nested original cubes of diameter tending to zero and positive gaps define one compact address law with every depth-(j\) cube mass (P_j^{-1}\). It is atomless. The uniform and enlarged smooth finite mixtures converge weakly to this same law: couple by the depth-(j\) address, and both finite and limiting points have distance (O(r_j)\) from its center. Thus the uniform density estimate (13) for every fixed (T_\omega\) passes to the limit. Indeed for every open interval (I\), weak convergence gives (\mu(T_\omega\in I)\le\liminf \mu_j^S(T_\omega\in I)\le M|I|\); enlarge closed intervals arbitrarily little. This proves (3), simultaneously for every choice of parameters since the finite bounds and the limiting law were fixed independently of them.

For an arbitrary actual ambient ball of radius (r_j\le t<r_{j-1}\), its diameter is below the gap of the depth-((j-1)\) original cubes. It meets at most one such cube, and therefore
\[
 \mu(B(z,t))\le P_{j-1}^{-1}\le \exp(-s_0L_{j-1})
 \le r_j^{s_0/(1+\delta)}\le C_s t^s.
\]
The finitely large radii cost only a constant. This proves (2) for all ambient centers. The support has zero Lebesgue measure: the total child-to-parent volume ratio at each benign step is (\zeta_j^3\), and at a hard step it is (\zeta_j^3 n^{1-3A}\le\zeta_j^3\). The nested union volumes tend to zero.

At a hard step with local threshold (k\) and (R_{loc}=n/k\), every actual saved local ball is physically contained in its enclosing parent, and its final-support trace is exactly the corresponding local child slots. Each such slot has mass (1/(P_{pre}n)\). Thus at (R_{glob}=P_{pre}R_{loc}\) every saved heavy ball has mass at least (1/R_{glob}\). A support-point transversal must project within every parent to a net for its original local finite bank, since labels from other parents cannot hit it and original child strict signs are inherited. By (1),
\[
 H(\mu,R_{glob})\ge P_{pre}\tau_k\ge c R_{glob}(\ln R_{loc})^\beta
 \ge c' R_{glob}(\ln R_{glob})^\beta,
\]
using (Q_{pre}=O(\ln n)\) and (\ln R_{loc}\asymp\ln n\). This is a true lower against every support-point choice, not just against child representative centers.

For its iid version, for each hard step choose deterministic increasing (N_i\) so large that every one of the finitely many actual hard child cells has at least ((1-\eta_i)N_i/(P_{pre}n)\) labels, with failure probability at most (2^{-i}\) by binomial Chernoff and a union bound; take (\eta_i\downarrow0\) and (\eta_i N_i/R_{glob}\to\infty\). Borel–Cantelli applies to the prefixes of the single iid sequence. At (k'_i=\lfloor(1-\eta_i)N_i/R_{glob}\rfloor\) the same physical balls are heavy, and any selected actual labels must hit the precise same local slots. The same lower follows, with (N_i/k'_i=(1+o(1))R_{glob}\). All geometry and density bounds concerned the deterministic law chosen before sampling.

## 6. Full local dimension and arbitrary slow loss

Retain the same initial constants that ensure (15),(18) for some (s>2\), but at hard phase (i\) replace \(\delta\) in (16) by a prescribed positive \(\delta_i\downarrow0\), all at most \(\delta\). The invariant with the original fixed \(\delta\) throughout, and all the density concentration arguments, are unchanged. During successive benign padding the hard fraction (L_h/L_b\) is nonincreasing; just after each hard step it is at most \(\delta_i\). Hence (L_h/L_b\to0\). Also (3\ln q_j/\ell_j\to3\) and each benign jump is (o(L_{j-1})\); each hard jump is at most \(\delta_iL_{pre}\). Therefore
\[
 Q_j/L_j\longrightarrow3,\qquad L_j/L_{j-1}\longrightarrow1 .
 \tag{19}
\]
The upper side of (17) is still valid; the lower asymptotic follows from the benign branching ratios and the vanishing hard length fraction.

For any support point x and the first generation with r_j ≤ t < r_(j−1), the preceding ambient upper argument gives the ratio ln μ(B(x,t))/ln t at least Q_(j−1)/L_j → 3 by (19), so its liminf is at least 3. Conversely take the first j with 2√3 r_j < t. The entire depth-j cube containing x lies in that actual Euclidean ball, so its mass is at least P_j^−1 ≥ r_j³. By minimality, t ≤ 2√3 r_(j−1). Thus the dimensional ratio is at most 3L_j/[L_(j−1)−ln(2√3)] → 3 by (19). The local dimension is exactly 3 at every support point. The support volume is still zero.

At phase (i\), the minimal padding calculation gives (L_{pre}\le C\delta_i^{-1}\ln n_i\) for an absolute phase-independent (C\), once (n_i\) is chosen sufficiently large relative to the previous schedule and current (\delta_i\). Indeed the same failure inequality gives (j=O(\delta_i^{-1}\ln n_i)\) after requiring ln n_i to dominate 1+ln(1/δ_i) and absorbing the logarithmic term; its square-root overshoot is smaller than that same order. Consequently (\ln R_{loc}/\ln R_{glob}\ge c\delta_i\). The retained lower is at least (c' \delta_i^\beta R_{glob}(\ln R_{glob})^\beta\), and similarly for iid. For the particular prescribed (g(R)\to\infty\), choose the available (n_i\) so huge that (g(R)\ge \delta_i^{-\beta}\) for every (R\ge R_{loc}/2\), in addition to the other requirements. This is possible by divergence of (g\) and unbounded available sizes. Both (R_{glob}\) and the empirical ratio eventually exceed (R_{loc}/2\). This proves (4) at the asserted scales.

## 7. Exact scope

The mathematical novelty here is replacing the deterministic fixed-five-point small-power exponent by a uniform bounded density of *every* normalized sphere/plane power via spatially independent parent banks and Bernstein variance at the appropriate (r^{-2}\) scale. Hoeffding without the mean-sensitive variance bound would incorrectly demand dimension greater than 4. The parameter net works at the smooth pushforward density level, not by choosing a minimum slab width. The density passes to a single singular limit law, as do all actual strict bank signs. Physical lower at one scale remains tied to the assumed finite-bank family; positive full-log is conditional on C2, and no claim of universal sublog or full all-scale hardness is made.

## 8. Independent exact controls

`check.js` is a deliberately small rational diagnostic: 65,892 assertions, including normalized coefficient/restricted-power identities and lower bounds, exact uniform-kernel convolution toys for the pointwise mean domination, radial polynomial and planar pushforward density controls, and genuine nested rational cubes and ordinary balls with all parent/ancestor strict signs and inter-parent exclusion verified on entire child cubes. It does not simulate the infinite construction, certify the probabilistic selection by experiment, or replace the proofs in Sections 2–6. The controls' exact output is `results.json`.
