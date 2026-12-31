# Exact one-dimensional additive Voronoi-window constant on line or circle, and the unique-conic-atom palette coefficient

## Result

Let f≥0 be a bounded integrable density of compact support on R (or a bounded periodic density on the circle in turns), with 0<∫f≤1. Each of n independent trials supplies a retained point with this subprobability density, otherwise supplies no point. On the line consider nonadjacent pairs of interior retained sites and the open sum of their two usual Voronoi intervals; on the circle use the actual nonadjacent doubled-axis sum windows. Let τ_n be their minimum hitting number and ν_n maximum disjoint packing (line τ=ν, circle ν≤τ≤ν+1).

Then for either domain,

    τ_n / n^(6/5) → c(f) in probability,
    E[(τ_n/n^(6/5))^u] → c(f)^u for every fixed u>0,

and the same limits for ν_n, where (ordinary or cyclic convolution)

    c(f) = [15^(1/5) Γ(6/5)]^(-1) ∫ [(f³*f³)(s)]^(1/5) ds.  (1)

Adjacent / line-endpoint pairs, if separately served as needed, cost at most O(n). The circle uniform special case is already established in the published T9335 uniform circle renewal proof; we adapt that full proof to the real line, bounded measurable density and subprobability retention. A previously published cyclic density extension is also consistent; we do not claim novelty there.

Application: if a fixed C² positively curved oval Γ has exactly ONE positive-arclength conic atom C, let f be the subprobability parameter density of μ|_(Γ∩C) after canonical conic normalization (angle turns on ellipse, t on parabola, log t on admissible hyperbola branch). Then the FULL physical free-SPD palette, with every actual outsider tested, has the limits

    E(P_n)/n^(6/5) → c(f) in probability,
    E[(E(P_n)/n^(6/5))^u] → c(f)^u.                      (2)

This follows by the actual full-outsider atom decomposition and exact conic scalar windows. Multiple-atom shape sharing remains unresolved; no additive/equal-max coefficient is claimed. Bounded f is valid for the retained subprobability law: its area measure on Γ∩C agrees as a 1D Hausdorff measure with the curve subset on the conic; affine transforms and the compact canonical conic parameter have bounded nonzero speed. The subset may be highly disconnected and f may vanish on intervals.

## 1. Local Poisson interval limit and density factors

Poissonize intensity n f(x) dx, h=n^(-6/5), M=h^-1. Work near a physical sum s₀ in the bounded sum domain. For each actual unordered nonadjacent pair of interior retained endpoints x,y take its four actual nearest half-gaps normalized by h,

    a=d_-(x)/(2h), b=d_+(x)/(2h),
    c=d_-(y)/(2h), d=d_+(y)/(2h).

Its scaled start v=(x+y−s₀)/h−a−c and scaled length ℓ=a+b+c+d give the actual window. On circle reduce start/sum modulo period before scaling in a fixed local block. A bounded length ℓ≤B automatically means every gap≤2B h; this controls collisions.

We prove the local interval process converges to a Poisson process of intensity

    Λ_(s₀)(dv,dℓ)=(4/3) (f³*f³)(s₀) ℓ³ dv dℓ.         (3)

Use the full factorial-moment proof of T9335, cited below, with the following explicit modifications. The multivariate Mecke formula in this finite intensity setting follows by conditioning on total Poisson count, expanding ordered chosen indices, and reindexing the remainder; it inserts n f at each specified point and independent original-intensity Poisson remainder. This holds directly for ∫f≤1.

Fix r pair labels with bounded mark test sets, null boundaries, as in T9335. Factorial counts require distinct unordered pair identities. In the leading matching separated case, 2r distinct selected endpoints pairwise farther than 4B h have disjoint 2B h neighborhoods and independent Poisson remainders there. The joint density of its two bounded scaled first half-gaps conditioned on site x is

    (2nh)^2 f(x−2ha) f(x+2hb)
           exp[−n ∫_(x−2ha)^(x+2hb) f(w)dw] da db.

This is the ordinary nonhomogeneous independent left/right first-arrival density; it remains valid for merely bounded measurable f, using integrals, excluding no-arrival outcomes by the bounded mark event. In the matching separated case neighbors exist and the pair is nonadjacent.

Orient the unordered pair endpoints and divide by 2; change variables p=x, x+y=s₀+h(v+a+c) with Jacobian h dv (cyclic sum change measure-preserving on torus, fixed local output window). Per pair the prefactor including Mecke center intensities is (1/2)n²(2nh)^4 h=8, since n^6 h^5=1. The exponentials tend to one uniformly for bounded marks. Replace the product of the six density factors by f(p)^3 f(s₀−p)^3 in the integral. With bounded f, the product difference is bounded by a constant times six differences of one factor under shifts of magnitude O_(B,L)(h). Integrating in p bounds these uniformly in s₀ by sup_|z|≤Ch ||f(·+z)−f||_1→0. This is L¹ translation continuity, ordinary or cyclic; no pointwise smoothness/lower density bound needed. The center product integrates to c_f(s₀)=(f³*f³)(s₀), continuous and bounded by ordinary L¹-L∞ convolution (compact support in line).

Dropping the pairwise separation restriction from that main integral costs O(h) ABSOLUTELY, uniformly in s₀: conditional on all sums and marks, the remaining r oriented p variables run over fixed bounded domains with globally bounded product integrand. Within pair, a near equality of two endpoint positions constrains 2p minus its fixed sum; between two pairs a similar linear condition with coefficient ±1 in one variable. Each closeness interval has measure O(h) (finite wrap in cyclic case), and there are finitely many for fixed r. This does not require any relative divide by c_f(s₀), which may be zero.

Therefore leading mixed factorial moment contribution is product of per-pair integrals

    8 c_f(s₀) ∫ 1{(v,a+b+c+d) in test} dv da db dc dd.

The four-mark simplex has sum density ℓ³/6, giving (3). Convergence is uniform in the sum center s₀.

## 3. All overlapping/repeated-endpoint terms vanish, same rank estimate

For completeness the selected-site cluster proof of T9335 carries over as follows. A factorial row is a graph of r distinct selected pair edges on v distinct chosen site identities with every vertex incident. Make selected-site proximity clusters at threshold 4B h, number j; each cluster has bounded-r diameter O(h), with distinct clusters separated beyond threshold. Each chosen site has its true neighbor gaps≤2B h. The actual guard immediately before the leftmost selected site in each cluster and immediately after the rightmost selected site must be two distinct OTHER Poisson points outside the chosen vertices and distinct across clusters (otherwise the clusters would have selected sites within 4B h). For a line cluster these are valid true witnesses since every chosen endpoint is an interior site; on circle use its proper short local lift. Conditional on chosen positions, necessary witness probability ≤C(nh)^(2j) by expected count of ordered distinct witness tuples in their prescribed O(h) neighborhoods under independent remaining Poisson process, using bounded f. Exact nearest-guard requirements only shrink the event.

Choosing one position X_i per cluster leaves selected-location volume h^(v−j) for all other chosen vertices. Each pair's start in the bounded local window means its cluster representative sum X_i+X_j (or 2X_i for cluster loop) lies within C h of s₀. Let R be rank of these integer signless sum rows. Pick an R×R nonsingular row-column minor. On line, conditional on free coordinates, the R restricted sum variables' inverse linear change has constant-bounded volume factor, so selected representative volume O(h^R); remaining free coords range over fixed compact support. On circle use the full-rank integer torus map and Haar measure, precisely as T9335; modulo wrap is harmless. Other restrictions only reduce volume. Thus the contribution bound, including chosen Mecke factors, is

    C n^(v+2j) h^(v+j+R) = C h^[R+(v−4j)/6].

Connected cluster-graph component with j₀≥2 clusters and v₀≥j₀ chosen vertices has rank≥j₀−1 by tree leaf-removal independence. Its exponent ≥(2j₀+v₀−6)/6, positive if j₀≥3, nonnegative for j₀=2, equal zero only at v₀=2. That zero case has two singleton clusters and exactly one original edge, since no repeated unordered original pair identities. Component j₀=1 must contain a loop (every chosen vertex belongs to an edge) with v₀≥2 chosen distinct sites and rank1, giving exponent≥2/3. Therefore only a union of matching edges between separated singleton clusters contributes order one. All remaining finitely many graph/cluster patterns are O(h^(1/6)) or smaller, uniformly over local sum centers. This controls shared endpoints, near-coincident distinct endpoints, shared guard possibilities and dependent sum equations; no independence of pair windows was assumed.

With §2 every mixed factorial moment for local counts in disjoint bounded continuity rectangles converges to those of independent Poisson counts with (3). The standard count-vector justification in T9335 applies directly: first moment tightness, bounded higher moments for uniform integrability of each fixed factorial moment, and determination by nonnegative expansion of generating functions ∏(1+t_i)^Z_i for t_i≥0 (the given factorial moments give finite exp(Σ intensity_i t_i)). Finite rectangular grids then yield finite-domain weak point-process convergence; tight total count and continuity of continuous test functions control grid refinement. These arguments do not require uniform positive limiting intensity.

## 4. Uniform local packings and integration over sum-coordinate blocks

Let Z_(n,s₀,L) be maximum disjoint actual windows wholly contained within the physical block [s₀,s₀+Lh] (cyclic if circle), for fixed L>0. These correspond to point-process atoms with scaled v≥0, ℓ>0 and v+ℓ≤L. Their count and packing functional converge to Z_L(c_f(s₀)), the maximum contained packing in a block of length L under limiting homogeneous intensity (4/3)c_f(s₀) ℓ³ dv dℓ. Indeed that limiting finite configuration a.s. has no equal endpoints or boundary hits, so all finite endpoint comparisons and the maximum packing are continuous there. The local counts have bounded second moments by the factorial estimates, giving uniform integrability of the packing number.

For exact uniformity of means in s₀, consider any sequence of centers in the fixed compact sum domain, take a converging subsequence, and use the already uniform factorial estimates and continuous c_f(s) to obtain convergence to the corresponding limit process along it. Expected Z_L(c) is continuous in scalar c (finite Poisson count in the block triangle and conditional positions independent of c, summed by the Poisson series with at most count growth). This gives by contradiction subsequence

    sup_s₀ |E Z_(n,s₀,L)−E Z_L(c_f(s₀))| →0.

No local differentiability of f or positive c_f is needed.

Partition the fixed line sum-support hull S₀ into full blocks of length Lh plus a possibly shorter remainder (on circle use the analogous periodic cuts). Union of contained packings across blocks is disjoint. In a global maximum packing, each packed interval not wholly contained in some block crosses at least one cut boundary in its OPEN interior; distinct packed open intervals cannot cross the same boundary. Thus the global packing differs from the sum of contained block optima by at most number of cut boundaries. This is deterministic, including arbitrarily long windows, and requires no long-arc tail estimate. The remainder block expected count is O_L(1) by the uniform local first moment. Dividing by M, taking n→∞ at fixed L, then Riemann summing the continuous limit mean gives

    (1/L)∫_(S₀) E Z_L(c_f(s)) ds
       ≤ liminf E ν_(Pois n)/M
       ≤ limsup E ν_(Pois n)/M
       ≤ (1/L)∫_(S₀) E Z_L(c_f(s)) ds+|S₀|/L.

## 5. The renewal density, with the same half-gap constant

For a fixed c>0 the interval process has intensity (4/3)c ℓ³ dv dℓ. Earliest-finish greedy is optimal for disjoint interval packing on a line: replace the earliest chosen interval in an optimal ordered packing by the global earliest-finish interval, no subsequent compatibility lost; iterate. At current boundary S_j choose eligible interval with start≥S_j and smallest endpoint. Precisely as T9335 §6 the greedy right endpoints are stopping times under the START-coordinate filtration: an eligible right endpoint at most t only depends on intervals starting≤t. The marked Poisson future starts beyond this stopping time are fresh independent marked processes by the independent-increment strong Markov argument (round up the stopping time on dyadic grids, and restrict to countably many finite-intensity length bands). All chosen starts/end coincidences have probability zero by continuous intensity and a countable exhaustion. Thus successive right-end increments T_c are iid with

    Pr(T_c>t)=exp[−(4/3)c ∫_0^t (t−ℓ)ℓ³ dℓ]
             =exp(−c t⁵/15).

E T_c=(15/c)^(1/5) Γ(6/5). The contained-block count is the renewal count up to L. Strong law gives density 1/E T_c; expectation convergence follows from uniform integrability of count/L: choose a>0 with positive probability T_c≥a; N_L≥m entails at most L/a of the first m increments≥a, hence binomial lower-tail exp(−c' m) for m≥C L. This bounds normalized second moments uniformly for L≥1. For c=0 the Poisson process is empty.

Thus E Z_L(c)/L→c^(1/5)/(15^(1/5)Γ(6/5)). Since c_f is upper bounded on the whole sum domain, couple by Poisson thinning to one maximal-intensity process to dominate all normalized expectations uniformly in L≥1. Dominated convergence in the block inequalities, letting L→∞ only AFTER n→∞, yields E ν_(Pois n)/M→c(f) of (1). This is precisely the old uniform circle coefficient at f=1 and extends it to arbitrary bounded measurable compact line density.

## 6. De-Poissonization and normalized moments, including absent trials

The line guarded window packing ν is inclusion monotone when adding retained sites: every existing interior nonadjacent pair remains so, while its Voronoi intervals shrink, preserving each prior disjoint packing. For identical reason circle is monotone, as established earlier. Line hitting number equals packing for finite OPEN intervals: earliest-end greedy yields disjoint optimal packing and choose a hitting point just BEFORE each minimum right endpoint, sufficiently near it to hit all intervals with lower endpoint strictly below that end deleted at that step; finite strict lower bounds allow such a point. Intervals starting at that end survive for later. Cycle hitting and packing differ by ≤1 per previous theorem. All positive retentions can be coupled to n iid trials, with no-site outcomes when absent, and independent Poisson trial counts of means (1±ε)n; thinned retained PPP intensity is (1±ε)n f. Inclusion monotonicity and deterministic bound 1+N² show exponentially small errors on the opposite Poisson count tails. Compare the Poisson mean limit at these two intensities and take ε→0. Hence the fixed-n mean coefficient is c(f).

For concentration on line give a direct deletion-loss proof as in earlier circle self-bounding. Choose one optimal disjoint packing for a realized distinct retained stock. Each chosen pair window depends on at most six original sites (two endpoints and their immediate two-sided guards). Deleting one site p may invalidate/enlarge only packed windows using p among these; others retain identical endpoints/guards and remain interior/nonadjacent (if the sole separating outsider or a boundary guard was removed, it would be among the six and thus counted). If Δ_p=ν(P)−ν(P minus p)≥0, then Σ_p Δ_p≤6ν(P). Further each affected window involves at least one selected endpoint equal to p or one of p's two immediate neighbors in the original stock, giving Δ_p≤3n. An absent trial has loss zero. For independent replacement of trial i, compare both stocks to their common deletion stock; the squared difference of the two nonnegative deletion losses is at most the sum of their squares. Efron–Stein and exchangeability yield

    Var ν_n ≤ Σ_i E Δ_i² ≤ 18 n E ν_n = O(n^(11/5))
              = o(n^(12/5)).

Thus ν_n/M→c(f) in probability (and τ since difference zero or ≤1). Circle same variance known distribution-free.

Uniform higher moments needed for normalized moment convergence follow from the prior circle dyadic occupancy proof, which on a bounded line works identically: for windows at dyadic h' with length in [h',2h'), anchor-grid occupied cells ≤min(C/h', A_(h')²), where A_(h') counts sites with both adjacent gaps O(h'). Fixed-size local mesh hits all windows within their anchored cell enlargement. At coarse h'≥n^-6/5 sum C/h'; at fine scales Poisson(2n f) local block counts with at least three points have m-th truncated moment ≤C_m(nh')³ by bounded f and small Poisson mean. Color bounded-overlap blocks, expand independent sums over distinct block labels, get ||A_(h')||_m≤C_m[n³h'²+(n³h'²)^(1/m)]. Sum geometric fine dyadics with m≥2u for u≥1. This yields O(n^(6/5)) norm for all fixed u≥1, smaller moments by Jensen, and fixed-size upper via Poisson(2n) inclusion/tail coupling. Absent trials only change means via f. Thus every fixed normalized power is uniformly integrable by using a higher moment, giving expectation convergence to c(f)^u. No uniform lower bound on f was assumed.

## 7. Apply to the original physical unique-conic-atom oval

Use c4_conic_atom_leading_decomposition_final/proof.md. With exactly one positive-mass conic C the actual full physical palette satisfies ||E(P_n)−E_C(P_n)||_u=o(M) for every u>0, nonnegative difference. Its retained-stock palette is exactly the circular hitting law for ellipse, or up to O(n) adjacent/line-endpoint pairs agrees with the real-line guarded interval model for parabola/hyperbola. The affine changes preserve actual SPD palette costs. A hyperbola atom occupies only one branch by strict convexity. Thus the retained f subprobability theorem applies directly without an extra approximation of binomial retained count. Adding the o(M) full-outsider difference preserves probability and all fixed moment limits: for u≥1 use Minkowski and uniform integrability, for 0<u≤1 |x^u−y^u|≤|x−y|^u. This proves (2) even for an atom contact subset of empty interior.

For unit uniform density on a real interval of any finite positive length, transform it to [0,1]; f³*f³ is the triangular function s on [0,1] and 2−s on [1,2]. Thus ∫(f³*f³)^(1/5)=2·5/6=5/3 and the line uniform coefficient is (5/3)c_*≈1.0561071770, compared to c_*≈0.6336643062 for uniform full circle. Uniform retained density of mass m on a real parameter interval gives coefficient (5/3)c_* m^(6/5). This is a concrete case of the actual full unique parabola/hyperbola atom coefficient (or short ellipse arc without cyclic sum wrap), not a general density assertion.

Formula (1) is invariant under constant affine rescaling of its real-line parameter: if v=a u+b, f_v(v)=f((v−b)/a)/|a|, then f_v³*f_v³ at scaled sum is |a|^-5 times the old convolution, so 1/5 power times sum-coordinate Jacobian cancels. Circle angle shifts/reflections similarly do not affect it. If f=m f_cond then c(f)=m^(6/5)c(f_cond), explicitly encoding retained mass. For more than one atom, (1) gives their individual retained coefficients but global full shape sharing remains unresolved; no sum or maximum equality is asserted.

Attribution/dependencies: directly adapt published dot branch path dot-research/abc/2026-12-31-T9335-c4-uniform-circle-renewal-constant/proof.md (especially selected-site proximity witness rank bound, block packing and start-time renewal proof). Related exact circle window characterization and uniform all-moment proofs are its dependencies. The real-line/density/subprobability transfer and unique-conic full physical application use c4_conic_atom_leading_decomposition_final/proof.md. No novelty claim about the earlier uniform circular constant or an already published cyclic density extension.
