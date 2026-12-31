# Short-bit polynomial windows and fixed regular laws with full-log hardness at every scale

This is a conditional quantifier equivalence, strengthening packet 100 by combining its interleaving with the *same simultaneous* power-density and Fourier construction of packets 86/87. The input remains an unresolved ordinary spatial 3D ball-window lower, not a construction of that lower. Main's finite and rational-window equivalences A0603 are documented at main 30ca744ce3251170cdd352cbbcd6df7faa92c2836cbc3391988700bebf6b69ff, docs/advances/samples.md lines 9–23 (blob cd7729228fe9da91a359a6f73816f6467b590f6379e7db0455a32a17865baca1). Its line 23 explicitly leaves the fixed-law and all-threshold quantifiers to be checked. The prior main data-to-query precision transfer is in paper/geometric-transversals/chapters/11-product-precision.tex lines 54–57 (blob 5a7bf880bfb1224ef902bebce11005d3df6807d5d4d9d940c6b72bcc09f972e4), citing Theorem thm:precision-bridge. Packet 81 independently derives the directional strict rational LP needed below.

## 1. Statement

For a finite distinct-point stock P in R³ write τ_k(P) for its minimum strong k-net over all ordinary open Euclidean balls. For a compact probability μ write H(μ,R) for minimum number of support points meeting every open Euclidean ball of μ-mass at least 1/R, R≥1.

The following are equivalent as existence assertions:

* (A) For some fixed 0<a<b<1 and finite positive C,γ, **every sufficiently large integer** n admits one n-point stock of rational points, every coordinate numerator and denominator of height at most n^C, with τ_k(P_n)≥γ(n/k)ln(n/k) simultaneously for every integer n^a≤k≤n^b.
* (B) There is one compact probability with uniform positive-exponent normalized power anticoncentration \(\mu\{|a_2\|x\|^2-2b_2\cdot x+c|\le h\}\le C_0 h^\alpha\), for all a₂≥0, a₂²+|b₂|²=1, c∈R, 0<h≤1, and H(μ,R)≥c₁ R(1+ln R) for every sufficiently large real R.

In fact A implies the following strengthened B for **any prescribed** exponents s<3, σ<3, both positive. One compact atomless singular μ satisfies:

(i) μ(B(z,t))≤C_s t^s for every actual center and radius t>0;

(ii) the normalized power slab estimate in B with α=1, uniformly for every normalized sphere and plane;

(iii) \(|\widehat\mu(\xi)|\le C_\sigma(1+|\xi|)^{-\sigma/2}\) for all real frequency vectors;

(iv) H(μ,R)≥c₁R(1+lnR) for every sufficiently large real R;

(v) for one iid sequence from this same μ, almost surely **every sufficiently large prefix N**, simultaneously for every integer 1≤k≤N, has
\[
 \tau_k(P_N)\ge c_2\min\{N,(N/k)(1+\ln(N/k))\}.
 \tag{1}
\]
Here c₁,c₂ may deteriorate with s,σ, the finite data bit bound, and window constants. They are strictly positive fixed constants, not a maximal leading coefficient. In particular neither full lower local dimension 3 nor maximal coefficient 1 is asserted: packet 99 shows for such s-Frostman laws the coefficient is at most (3/s−1) (when s>2).

Conversely B implies A for *every* fixed 0<a<b<1, with uniform O(ln n) bits for both data and all selected strict true query witnesses. The direction A⇒B uses an all-large-size simultaneous-window input, not a sparse family, not data from just one threshold, and not only a conjectural critical C2 construction.

## 2. Common high-regularity construction and invariant schedule

Use the independently established physical bank embedding and parent-layout lemmas of 86 (c12_linear_power_density_hard_law, Sections 2–5) and 87 (c12_fourier_regular_hard_law, Sections 2–4), as follows.

By A and the prior fixed-dimensional strict query LP, for every sufficiently large n choose one bank of n distinct rational sites and one strict witnessing ordinary ball for every realized nonempty finite trace. These sites, centers and squared radii have uniformly polynomial height, and all strict signs have uniformly inverse-polynomial margin. A common inverse-polynomial homothety confines all sites and entire physical witness balls to the origin ball of radius 1/16. There is a fixed A₀≥1, uniform in n and in all traces and thresholds, such that the closed cubes of half side n^(−A₀) around the sites are disjoint with sup-norm gap at least 4n^(−A₀), lie inside the origin ball of radius 1/8, and preserve all those strict signs throughout their entirety. This is exactly the elementary power estimate used in 86 Section 2, with a uniform exponent because the data bit bound is uniform. In any parent the entire bank and all its witness balls will be translated/scaled together inside that parent.

In one construction tree use the radius/count logs L_ℓ=−ln r_ℓ and Q_ℓ=ln P_ℓ, where depth ℓ contains P_ℓ equal-mass disjoint cubes of half side r_ℓ, pairwise sup-norm gap≥4r_ℓ. Decompose L=L_b+L_h into initial/benign and hard contraction costs. Choose the smoothing/translation scales ζ_ℓ=10^(−3)(ℓ+1)^(−2). Benign steps divide each parent into q_ℓ³ equal subcubes, q_ℓ=ceil(exp(C₄√(ℓ+1))), select independent uniform centers in their central regions as in 86, and use one new original cube per subcube of half side ζ_ℓ r_(ℓ−1)/q_ℓ. They add
\[
 \ell_b=\ln q_\ell+\ln(1/\zeta_\ell)
 =O(\sqrt{\ell+1}),\qquad \Delta Q_b=3\ln q_\ell.
 \tag{2}
\]
These log increments are bounded below by a positive constant and their ratio ΔQ_b/ℓ_b tends to 3. The initial deterministic grid is chosen as in 86, sufficiently fine, with initial mass-state ratio Q₀/L₀≥s_b.

At a hard step for an n-bank, each parent independently shifts a homothetic copy of the whole bank by a translation uniformly in the allowed central parent cube, using scale ζ_ℓ r_(ℓ−1). The actual child half side is ζ_ℓ r_(ℓ−1)n^(−A₀). The hard log increments are
\[
 \Delta L_h=A_0\ln n+\ln(1/\zeta_\ell),
 \qquad \Delta Q_h=\ln n.
 \tag{3}
\]
Its actual balls lie wholly in their parent (not only their centers), and their strict signs hold on the whole chosen child cubes. Earlier ancestor signs continue to hold because descendants are nested in original cubes.

Choose a fixed benign ratio s_b<3 close to 3 and padding parameter δ>0 sufficiently small as required by 86/87 for both prescribed exponents s,σ. More explicitly the lower ratio s₀=s_b/(1+δ) satisfies s₀/(1+δ)>max(s,2), and one can find an internal Fourier exponent σ'<3 and small η>0, positive integer M with (1−2η)σ'>σ, Mη>σ/2, s₀>(1+δ)σ', and (1+δ)^M<(1−η)/(1−2η). Choose C₄ so ΔQ_b≥s_bℓ_b at every benign step, and select the initial grid large enough so every benign jump also obeys L_ℓ≤(1+δ)L_(ℓ−1).

For each prescribed hard size n, before its hard step insert the **minimum number** of additional benign steps until at the pre-hard index ℓ,
\[
 L_{h,\mathrm{prev}}+A_0\ln n+\ln(1/\zeta_{\ell+1})
 \le\delta L_{b,\mathrm{pre}} .
 \tag{4}
\]
This terminates because log benign length grows at least linearly with index whereas the added logarithmic width is O(ln(ℓ+1)). The invariant \(L_h\le\delta L_b\) holds at all finished generations; the next hard jump is likewise ≤δ L_pre. Regardless of the sizes prescribed, one obtains
\[
 s_0 L_\ell\le Q_\ell\le3 L_\ell,\qquad
 L_\ell\le(1+\delta)L_{\ell-1}.
 \tag{5}
\]

For clarity the estimates in the proof of 86/87 that ensure **simultaneous** successful parent-layout selections depend only on (5), not on superfast growth of n. The per-parent normalized power pushforward smooth density is bounded by C/(P_(ℓ−1)r_ℓ²), while the expectation of the whole smooth density is dominated by the preceding smooth density times d_ℓ=1+O(ζ_ℓ+ζ_(ℓ−1)). The conditional variance sum is bounded by that same per-parent bound times the previous uniform density bound, permitting Bernstein on the compact normalized power-direction/offset mesh at failure probability <1/4. Indeed
\[
 P_{\ell-1}r_\ell^2
 \ge \exp((s_0-2(1+\delta))L_{\ell-1})
\]
dominates all polynomial stage losses. The conditional Fourier center multipliers have \(|m_\ell(\xi)|\le\min(1,C/(r_\ell|\xi|))\); independent parent Hoeffding on the frequency mesh \(|\xi|\le r_\ell^{-2}\) permits the uniform error \(r_\ell^{\sigma'/2}\), also with failure probability <1/4, since
\[
 P_{\ell-1}r_\ell^{\sigma'}
 \ge \exp((s_0-\sigma'(1+\delta))L_{\ell-1}).
\]
At each generation choose one actual layout satisfying both bounds. As in 86 the product ∏d_ℓ is finite and summable density deviations give a uniform density bound for every normalized power; smooth cube laws converge to the original nested address law. The original cubes have gap≥4r_ℓ, so every Euclidean ball of radius r_ℓ≤t<r_(ℓ−1) meets at most one depth-(ℓ−1) cube, giving the ambient s-Frostman bound by (5). Original nested volume tends to zero because benign child volume fraction ζ_ℓ³ tends to zero and hard child volume fraction ζ_ℓ³ n^(1−3A₀) is no larger. The finite M-block Fourier damping argument of 87 gives exponent σ: at a large frequency T there are M successive indices in [(1−2η)ln T,(1−η)ln T] for L, each damper ≤CT^(−η) and error ≤T^(−(1−2η)σ'/2), followed by summable smaller errors. This is one jointly selected singular law, not a mixture of incompatible regularities.

## 3. Minimal benign padding with prescribed geometric log-bank sizes

Choose λ>1 (later made close to 1), and a fixed large integer J. Use J separated root cubes, each assigned mass 1/J, each carrying a separate construction tree above. Initially all trees have identical count/radius state. At global hard stage j=0,1,2,... act only on the tree j mod J, prescribing its current hard bank
\[
 n_j=\lfloor\exp(M_j)\rfloor,\qquad M_j=M_*\lambda^j .
\]
The all-large-size input A allows this deterministic choice when M_* is large enough. Earlier hard banks of the same tree have log sizes M_(j−mJ)+o(1). Put θ=1/(λ^J−1). Therefore its current previous hard count cost is
\[
 Q_{h,\mathrm{prev}}=(\theta+o(1))M_j.
 \tag{6}
\]

We check the asymptotic benign cost instead of assuming a large separation between successive global sizes. Fix one tree and enumerate its hard phases i=0,1,...; its M_i grow by the fixed factor λ^J. Let ℓ_i be its pre-hard generation index. If the current phase uses at least one new benign step, (4) failed immediately before the last such step. The extra last-step log increment is O(√(ℓ_i+1)), and the two prospective hard ζ terms differ by O(ln(ℓ_i+2)). Thus
\[
 L_{b,\mathrm{pre}}\le
 \delta^{-1}\big(L_{h,\mathrm{prev}}+A_0 M_i+O(\ln(\ell_i+2))\big)
       +O(\sqrt{\ell_i+1}).
 \tag{7}
\]
At all these pre-hard states invariant (5) implies \(c\ell_i\le L_\mathrm{pre}\le(1+\delta)L_{b,\mathrm{pre}}\), with c>0 fixed. Also
\[
 L_{h,\mathrm{prev}}
 \le A_0\sum_{h<i}M_h + C i\ln(\ell_i+2)+O(i),
\]
because earlier stage indices are no larger than ℓ_i. Here \(\sum_{h<i}M_h=O(M_i)\) and \(i=O(\ln M_i)\). Combining with (7) yields
\[
 \ell_i\le C'\{M_i+(1+\ln M_i)\ln(\ell_i+2)+\sqrt{\ell_i+1}\}.
\]
For large M_i this forces ℓ_i=O(M_i): if ℓ_i/M_i were arbitrarily large, divide by ℓ_i and use the decreasing function ln(x+2)/x for large x, whose value at x=M_i gives O(ln² M_i/M_i)=o(1). All constant initial states are absorbed. If a phase uses no benign padding, its index is simply the previous completed phase's index plus the fixed bookkeeping convention; the same O(M_i) bound follows by induction since M_i/M_(i−1)>1. In particular every hard width log is O(ln M_i), and the sum of earlier such logs is O(i²)=o(M_i).

Consequently
\[
 L_{h,\mathrm{prev}}=(A_0\theta+o(1))M_j .
 \tag{8}
\]
The padding criterion eventually requires at least one new benign step every hard phase: at the last phase which had actual padding its excess \(\delta L_b-L_h\) immediately after the hard bank was O(√ℓ_i+ln(ℓ_i+2))=o(M_i) by (7),(4). Through subsequent padding-free hard phases it only decreases. The next prospective hard cost A₀M_(i+1) dominates that excess. There must be infinitely many phases with actual padding (otherwise fixed finite L_b would have to dominate divergent hard cost), and after sufficiently large such phase every following phase needs padding by the same reasoning. Hence the upper (7) and lower (4) asymptotically squeeze
\[
 L_{b,\mathrm{pre}}=\big(A_0(1+\theta)/\delta+o(1)\big) M_j.
 \tag{9}
\]
As the benign ratios in (2) approach 3 and cumulative benign log length diverges, their log-count total is (3+o(1)) times L_b, by the weighted-average limit. Initial grid log costs are fixed. The global pre-hard count of parents in the active tree, denoted P_j, thus satisfies
\[
 \ln P_j=(C_\theta+o(1))M_j,\qquad
 C_\theta=3A_0(1+\theta)/\delta+\theta .
 \tag{10}
\]
This control is why minimal padding matters; a much larger arbitrary benign schedule could destroy all the inverse-mass window ratios.

## 4. All logarithmic inverse-mass thresholds are covered

Let c₀=1−b,d₀=1−a, so 0<c₀<d₀<1. At hard stage j the available local inverse masses n_j/k span log interval [c₀M_j+o(1),d₀M_j+o(1)], with gaps o(1) as k ranges over its consecutive integer thresholds. Because a full child slot in that tree has μ-mass 1/(J P_j n_j), the stage's global threshold parameter is
\[
 R_j(k)=J P_j n_j/k.
\]
Its endpoint logs are \((C_\theta+c_0+o(1))M_j,\ (C_\theta+d_0+o(1))M_j\).

First pick λ sufficiently close to 1 that
\(\lambda(C_0+c_0)<C_0+d_0\) for \(C_0=3A_0/\delta\). Then choose fixed J sufficiently large that
\[
 \lambda(C_\theta+c_0)<C_\theta+d_0 .
 \tag{11}
\]
This is possible since θ→0 as J→∞, with δ already fixed. The log intervals of successive global stages overlap eventually with margin proportional to M_j. Their left endpoints are eventually increasing and unbounded (their relative errors tend to zero and λ>1), and their interior threshold meshes have gaps o(1). Therefore for *every sufficiently large real* R some stage j and local integer k have R/4≤R_j(k)≤R/2, with
\[
 \ln(n_j/k)\ge c_0M_j+o(1)
 \ge c_3\ln R\quad(c_3>0\text{ fixed}).
 \tag{12}
\]
For example cover ln(R/3) by these intervals and choose a mesh value within o(1); the constant factors 4 and 2 absorb all rounding. All J root laws satisfy the same prescribed regularities in Section 2. Their disjoint finite mixture does also: translate/scale compact root copies (under a fixed similarity normalized power coefficients change by a fixed invertible triangular map before normalization; the factor is bounded above/below), and add Fourier bounds using the exact phase factor for translations. Singularity, atomlessness and ambient Frostman are preserved.

Each local finite witness having at least k old sites in its trace yields an actual ball physically confined within its one parent and with μ-mass at least 1/R_j(k)≥2/R. Any chosen support-point net for threshold 1/R must meet all those true balls. Since every point in a parent projects to its unique child slot and other parents are physically excluded, the number needed is at least \(P_j\tau_k(P_{n_j})\). The finite-window assumption and (12) give
\[
 H(\mu,R)\ge \gamma P_j(n_j/k)\ln(n_j/k)
 \ge \gamma R\, c_3\ln R/(4J).
 \tag{13}
\]
This is a positive fixed coefficient, possibly very small as δ and J vary. It supplies (iv) and not any maximal leading coefficient.

For iid all-prefix transfer, fix N and integer K with R=N/K sufficiently large. The deterministic stage/window choice from (12) uses at most \(P_j O(n_j^4)\) true designated balls, since finite ordinary balls in R³ have VC dimension 4 (any fixed polynomial trace bound suffices). By (10),(12), their number is at most \(e^{C_4' M_j}\le R^{C_5}\le N^{C_5}\) for fixed constants. Their expected occupancies are ≥2K in an iid N-prefix. For K≥C₆ ln N, Chernoff and a union bound over all N integer threshold choices and their designated finite families yield failure probability ≤N^(−3) by a fixed sufficiently large C₆. Borel–Cantelli gives simultaneous success for all sufficiently large N on one iid sequence. Distinct sample labels hold almost surely by atomlessness. On success each designated physical ball has ≥K labels; any selected labels project to its old child slots, so the identical lower (13) holds for the actual finite net. Bounded R uses the trivial lower 1, with constant adjusted. For K<C₆ ln N compare to K₀=ceil(C₆ ln N) by monotonicity of τ_K in K. Its proven bound is at least cN for sufficiently large N because R≈N/(C₆ lnN), and this is enough for the required capped expression in (1). This proves (v) with all quantifiers on the same law and all sufficiently large actual prefixes, not a separate distribution for each N or R.

## 5. Reverse implication, quantitative simultaneous data/query precision

Assume B (arbitrary fixed α>0). Translate/scale the compact support into a bounded cube; its normalized sphere/plane power slab condition remains true up to its constant, by the fixed coefficient map just used. Fix any 0<a<b<1, not necessarily the earlier window. Let N grow through all sufficiently large integers. Choose ε=N^(−D) with fixed Dα>2, and for each normalized genuine ball power F(x)=a₂|x|²−2b₂·x+c, a₂>0, use the strict inward range \(F<-2\epsilon\). Every original ball B={F<0} of μ-mass ≥2k/N for k≥N^a loses at most C₀(2ε)^α=o(N^(a−1)), so its inward range has mass ≥(3/2)k/N for large N, uniformly in every radius and center. Both inward ranges and original ones are true ordinary open balls or empty (the inward range of such a heavy ball is nonempty). Their VC dimension is bounded independent of F and N. The usual relative VC approximation bound with a fixed small multiplicative error and minimum mass m_N=N^(a−1) needs O(m_N^(−1)ln(1/m_N)) iid labels, which is o(N). More explicitly apply it to relative error 1/4 on every inward ball of mass≥m_N. With probability 1−o(1), every one of these inward ranges from every original ball heavy at ≥2k/N, for all k in [N^a,N^b], has at least (9/8)k original sample labels, hence at least k. This is a single event for the whole range class and entire window.

Round all N iid points to one dyadic grid mesh \(h\le c\epsilon\), with a fixed polynomial exponent made still larger if needed. Because the support is bounded and coefficients normalized, F changes by at most ε/2 uniformly for all F under each such rounding; additive offsets do not enter the change. The true inward rounded query \(\widetilde B=\{F<-\epsilon\}\) therefore contains those ≥k inward original labels and its entire rounded trace maps back to original points in B. For distinctness, the plane slab condition gives every ambient ball of radius t mass ≤C't^α; conditioning on one iid point and union bounding all pairs implies probability of a collision after rounding ≤CN²h^α=o(1) when h has sufficiently large fixed exponent. Thus some chosen sample realization gives one distinct rational rounded N-stock with all coordinate heights polynomial in N and all the inward traces simultaneously valid.

A strong k-net of this stock maps back to support-point labels and intersects every original ball of mass ≥2k/N. Its cardinality is thus at least \(H(\mu,N/(2k))\). Since for the chosen fixed b<1 the ratios N/(2k) tend to infinity uniformly in the entire window, B gives
\[
 \tau_k(P_N)\ge c_1{N\over2k}(1+\ln(N/(2k)))
 \ge c'(N/k)\ln(N/k)
\]
simultaneously for every N^a≤k≤N^b. The rounding and sampling exponent choices depend on α and the fixed window, not on N or k separately. This is existence at each sufficiently large N, not only infinitely many N. All resulting strict query traces can, additionally, be witnessed by O(ln N)-bit true balls via the previously cited fixed-dimensional strict LP (81 Section 2; main transfer prior). No simplex sign table or arbitrary lifted halfspace substitutes for the physical balls here.

## 6. Scope

The new implication is that actual short-bit same-stock polynomial-window hardness, if it holds, is equivalent to existence of a *fixed*, very regular singular 3D law with full-log strong-net order at **every** mass scale and every sufficiently long iid prefix. The proof combines no previously available hard finite window construction; it would not justify upgrading a single-threshold lower or a sparse C2 sequence to a full-window property. All regularity can coexist with a positive but possibly arbitrarily small constant. The converse does give genuinely short-bit finite data and real ball witnesses via a single relative approximation event for all thresholds. It is an existence reduction for the original ordinary C1/C3 window and precision-strengthened C2/C1 setting, not closure of those originals. B2 and manual Q2/Q7 are not involved.
