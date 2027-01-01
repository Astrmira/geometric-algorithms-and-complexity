# B4: histogram menu size to additive O(log n), Lambert W law and simultaneous swap optimum

**Status: PROVED** sharpening of original RAT (main 20-transfer.tex) for the exact unordered fixed-count triple shape exchange model, both uniform and weighted p=13/25 targets, m=4n. For each fixed 0<δ<1, smallest menu with histogram coverage≥1−δ (equivalently TV≤δ with ≤12n legal endpoint swaps and unrestricted computation) has
 log S_δ(n) = A_n + O(log n),
 A_n=(1/2) ∑_{j≥0} [log(n exp(−12) 12^j/j!)]_+ .
There exists a menu of that log size up to O(log n) with error o(1), and the lower bound holds for any such sequence. Moreover with L=ln n, w=W(L/(12e)) (positive real Lambert W), 
 A_n = L²/(4w)+L²/(8w²)+O(L).
Writing ℓ=ln L, this yields exact second-order asymptotic
 log S_δ = (1/4)L²/ℓ + (1/4)(ln ℓ+ln12+3/2)L²/ℓ² + o(L²/ℓ²).
The same second-order leading optimum can be attained simultaneously with the sharp `(7+κ+o(1))n` swap rate from our independent incidence-cycle-rank theorem. This is purely the starting-shape/histogram/rewriting information model with unrestricted computation, not a solution-preserving worst-case reduction.

## 1. Conditioning on class patterns close to mean degree12

Original uniform target: m=4n independent unordered triples, distinct vertices within each slot; order endpoints randomly, then equivalently sample 12n independent uniform endpoint IDs conditioned on each slot's three distinct IDs. There is only one class, size N=n, total positions t=12n, mean λ=t/N=12.

Original weighted target: hidden IID labels p=13/25 conditional nonempty, f=(0,25/13,25/169,3925/2197), slot normalized by finite Z. Randomly order each slot. Conditional on a fixed truth, the pattern of high/low classes in every ordered slot has some law, and conditional on all these patterns, endpoint IDs are uniformly allocated within their corresponding classes, subject to distinctness of within-slot endpoints. This follows because f weight depends only on high count, conditional pattern all internally distinct choices have same probability and slots independent. Thus equivalently allocate each position independently uniform within its class then condition on no within-slot repetition. No independence of class patterns beyond conditional slot independence used.

With probability at least1−exp(−Ω(n^{1/3})), high and low class sizes N_H,N_L are pn+O(n^{2/3}), qn+O(n^{2/3}) and corresponding position totals t_H,t_L are 12pn+O(n^{2/3}), 12qn+O(n^{2/3}). First by IID Bernoulli Chernoff (nonempty conditioning negligible). Conditional that class fraction θ=p+O(n^-1/3), finite triple type probabilities are Q_j(θ)f_j/Z plus O(1/n), uniformly, smooth in θ near p with Z bounded positive. Expected high count per slot 3p+O(n^-1/3) since P limiting mean3p, and bounded independent slot counts concentrate by Hoeffding at n^{2/3}. Low totals complementary, and N both Θ(n). Thus for each typical pattern/class
 λ_i=t_i/N_i =12+O(n^-1/3),
uniformly. Atypical probability exp(−Ω(n^{1/3})) is much smaller than exp(−O((ln n)^2/log log n)). This exponentially strong failure control is important for **largest histogram atom** bound; mere probability1−o(1) of typical class sizes/totals would not suffice.

For any such typical full pattern and truth, conditioning on per-slot within-class distinctness has probability at least an absolute constant independent of n and chosen pattern: at most two prior same-class vertex IDs excluded per draw, each class size≥c n, across O(n) positions independent except within each triple. Product lower≥(1−C/n)^{12n}≥e^−C'. Same in null. Thus probabilities of events under actual allocations bounded above by a constant times their relaxed independent-allocation probabilities. This conditioning need not preserve independence across class histograms; we use independent convolution only **before** it, with the constant probability correction. Conditioning on labels and all class patterns is legitimate for both upper and lower histogram atom bounds, then average.

## 2. Deterministic Poisson histogram scale

For N vertices and t allocated positions independently uniform, λ=t/N, occupancy histogram has distribution of independent Poisson variables Z_j of means μ_j=N e^−λ λ^j/j!, conditioned on Σ Z_j=N and Σ jZ_j=t. Proof: conditional first total gives multinomial counts of N IID Pois(λ) vertex loads; conditional on their sum t, the load vector is multinomial(t;1/N,...,1/N) exactly. Conditioning probability for both constraints is Pr(Pois(N)=N)Pr(Pois(t)=t), bounded below by c/n for N,t=Θ(n) by Stirling. This well-known poissonization is exact identity; no approximation of fixed slots or unlabeled histogram.

Write `μ^*_j=n exp(−12)12^j/j!`, A_n=(1/2)Σ log⁺ μ^*_j. Choose deterministic cutoff J=smallest integer≥ceil(13e) satisfying
  J log(J/(13e)) ≥ 3 log n.
For large n, J=O(L/ℓ) (take any sufficiently large fixed multiplier of L/ℓ, e.g. 4, for large ℓ). For every typical class λ≤13 eventually, factorial lower j!≥(j/e)^j implies μ_j≤n(13e/j)^j≤n^-2 at j=J and decreases thereafter, so all positive logs prior to J. The same for μ^*. Uniformly 0≤j≤J,
 log μ_j − log μ^*_j = log(N/n) + (12−λ)+ j log(λ/12)=O(1),
since N/n stays fixed away0 and λ differs by O(n^-1/3), j≤O(L/ℓ). Positive part is 1-Lipschitz. Therefore class Poisson histogram scale satisfies
 A_class=(1/2)Σ_j log⁺ μ_j = A_n + O(J).                      (1)
Both have at most J+1 positive log terms. This stronger comparison of *entire positive sum* is why the leading coefficient and second-order correction do not depend on whether labels are weighted p vs q (only total typical degree12). In null single class exactly μ^*.

## 3. Largest histogram atom bound

For Pois mean μ≥1, maximum probability of any atom ≤C/√μ (Stirling at floor μ, with constant for μ near1). For μ<1 bound1 suffices. Thus any joint atom of independent histogram Poissons has probability ≤exp(−A_class+O(J)). Conditioning on the two totals costs≤O(n), giving bound
 max_z Pr(class occupancy histogram=z) ≤exp(−A_n+O(J+L)) = exp(−A_n+O(L)).
Before within-slot restriction the two classes' allocations independent; the total histogram is their coordinatewise sum. Any atom of convolution ≤maximum atom probability of either class, by summing over other histogram (null one class trivial). Conditioning on within-slot distinctness costs a bounded factor by §1. Thus the uniform atom bound for total histogram is exp(−A_n+O(L)) conditional on all typical information, then unconditional after integrating atypical event exp(−Ω(n^{1/3})). The latter negligible because A_n=O(L·J)=O(L²/ℓ), so its mass may be absorbed into displayed exponential. This also holds if the target shapes forget vertex names and slot order, since histogram is unchanged.

Any menu of S shapes covers at most S different histograms; legal endpoint swaps preserve degree histogram, no matter how many. If approximation TV≤δ<1, target law's mass on menu histograms must be≥1−δ. Therefore
 log S≥A_n−O(L)+log(1−δ).
For any fixed δ, lower bound `A_n−O(L)`; for desired error o(1) same bound, pick e.g. fixed δ=.5 eventually. This lower uses the original unrestricted menu model, not a random menu adapted to target.

## 4. Typical histogram cover set and upper O(L) cost

For a typical class, before conditioning independent Pois vertex loads on their sum t, count of degree j is binomial with mean μ_j. Uniformly over j≤J,
 |hist_j−μ_j| ≤ C_1 (L sqrt(μ_j)+L²)
holds w.h.p. for sufficiently large fixed C_1, by Bernstein: deviation L√μ+L² gives tail exp(−Ω(L²)) for every μ, including small mean, and union over J=O(L/ℓ). Conditioning on total t costs O(√n), which is absorbed by this tail; if using earlier 2-total Poisson histogram description O(n) also enough. Further within-slot distinctness costs a bounded factor. Max load≤J w.h.p. by relaxed multinomial occupancy and standard binomial tail n(eλ/J)^J≤e^(−2L) since λ≤13, then bounded within-slot restriction; alternatively Poisson load tail plus sum conditioning O(√n) still negligible. Thus on typical class patterns actual total histogram vanishes above J w.h.p.

For each possible typical class size/total-position tuple, the total degree count interval at j≤J is centered at the sum of class means (one class null). Each class mean μ_j≤C μ^*_j by §2. Summing the two allowed deviations **before counting integer options** gives interval length at most O(L sqrt(μ^*_j)+L²). Number of integer values ≤C_2 L² max(1,sqrt(μ^*_j)), so log number possibilities for coordinate j ≤ (1/2)log⁺ μ^*_j+O(log L). Multiplying coordinate bounds over j≤J gives log count≤A_n+O(J log L)=A_n+O(L). The number of possible sizes/position totals is polynomial n (at most O(n^4), tighter not needed), so union over patterns' totals adds O(L) only. These typical histogram sets cover 1−o(1) target probability, and each has ≤exp(A_n+O(L)) histograms. The union for both target laws changes log size by≤log2, still same upper. Thus one common histogram menu suffices.

Choose one realizing shape per such histogram. Existing exact RAT interchange fact gives reachability between any same-histogram shapes with ≤12n swaps (align degrees/slot rows, alternate-cycle decomposition), so old menu target error exactly outside histogram mass. Combined §3, for fixed δ minimal log size A_n+O(L), and there is a menu of that leading precision achieving error o(1). We do not claim O(L) upper for an arbitrary prescribed extremely fast sequence δ_n→0; a vanishing error sequence is enough and proved. 
The key refinement over original RAT proof is to retain the exact sequence μ^*_j in atom and interval widths rather than replace by L−j log j+O(j), whose total O(J²) error is at the new second-order scale. Here error only O(L).

## 5. Exact asymptotic evaluation using Lambert W

Let λ_*=12, a=1+ln λ_*. Largest integer K with μ^*_K≥1 exists for sufficiently large n; μ_j sequence increases then decreases (successive ratio λ_*/(j+1)), μ_0→∞, so positive-log summands exactly initial range 0..K (zero allowed at boundary). At threshold log μ_K≥0 and log μ_{K+1}<0, difference ln(λ_*/(K+1)); hence log μ_K=O(log K). Stirling (ln j!=jln j-j+(1/2)ln j+O(1)) for j≥1 gives
 L=K(ln K−a)+O(ln K).
Let x solve x(ln x−a)=L on x>e^a. Put w=ln x−a, then w e^w=L e^−a=L/(e λ_*), so
 x=L/W(L/(e λ_*)).
As K→∞ the derivative of x(ln x−a) is Θ(ln K) on interval between K and its solution (e.g. first K/x→1 from comparison at (1±small)K). Threshold error O(ln K) then implies K=x+O(1) by mean value. Also K ln K=O(L).

Use Stirling inside exact sum:
 Σ_{j=0}^K log μ_j^*
 = (K+1)L − Σ_{j=1}^K j ln j + a Σ_{j=1}^K j − (1/2)Σ_{j=1}^K ln j +O(K+1).
Integral or Euler summation for j ln j gives Σ j ln j=(1/2)K² ln K−(1/4)K²+O(K ln K). The other first-order and log terms O(K ln K+L). Substitute threshold equation:
 Σ log μ^* = K L −(1/2)K²(ln K−a)+(1/4)K²+O(L)
           = (1/2)K L+(1/4)K²+O(L).
Thus
 A_n=K L/4+K²/8+O(L)
    = L²/(4 W(L/(12e))) + L²/(8 W(L/(12e))²) + O(L),
since K=x+O(1), x=O(L/ℓ). This explicit formula has the same O(log n) additive precision as menu bound.

For its expansion, write ℓ=ln L and solve K=(L/ℓ)(1+u). Substitution in L=K(ln K−a)+O(lnK) shows by monotonicity u=O(lnℓ/ℓ), then
 u=(lnℓ+a)/ℓ +O((lnℓ)²/ℓ²).
This also follows from elementary asymptotic of W; no special-function numerical approximation needed. Therefore
 A_n = (1/4)L²/ℓ + (1/4)(lnℓ+a+1/2)L²/ℓ² + o(L²/ℓ²)
     = (1/4)L²/ℓ + (1/4)(lnℓ+ln12+3/2)L²/ℓ² + o(L²/ℓ²).
O(L) menu errors negligible on this scale. This expansion converges very slowly; the exact positive-part sum or Lambert W expression is substantially more informative at moderate formal L. We do not use the series truncated to two terms for finite n probability estimates.

## 6. Simultaneous refined information and cycle-rank swap rate

Our preceding independently proved `b4-incidence-cycle-rank-sharp-swap-information-tradeoff-proof.md` shows at m=4n original target component density κ=x−8x³, x smallest fixed point x=e^(−12(1−x²)), and any menu of subexp(n ln n) shapes cannot use swap rate<7+κ. It attained rate 7+κ with leading-optimal histogram menu by fragmenting degree-marked incidence spanning forests. Replace its histogram covering sets by the refined ones in §4. For fixed small desired cut fraction ε choose fixed degree cutoff D and fixed postorder fragment size k as there; extra record consists of multiset of finitely many M(D,k) bounded forest component types, and high-degree isolates encoded by histogram. Extra log menu size ≤M(D,k) log(5n+1). This is O(L) for fixed ε, while graph w.h.p. permits swap budget (7+κ+O(ε))n by cycle-rank bound plus cuts.
For simultaneous sharp leading swap rate, choose ε_j↓0 slowly by deterministic diagonal thresholds so (a) target component/degree-tail tests succeed with failure→0 and (b) M_j log(5n+1)=o(L²/ℓ²) along chosen j(n), possible because for each fixed j M_j finite and L/ℓ²→∞. Then total extra information is o(second-order scale), and swap cuts o(n). Thus one common menu has
 log S = (1/4)L²/ℓ + (1/4)(lnℓ+ln12+3/2)L²/ℓ²+o(L²/ℓ²),
 swaps=(7+κ+o(1))n, TV o(1) to either target.
By lower bounds both these rates/second-order information are optimal at their stated scales. This **does not** prove additive O(L) menu precision simultaneously with zero o(n) swap rate slack: M_j grows in diagonal. For any fixed positive ε swap-rate slack, fixed fragmentation does preserve O(L) additive information precision. Distinguish these statements. No algorithmic or solution-preserving transfer.

All proofs also work for fixed c>0, m=⌊cn⌋, replacing λ_*=3c, typical class λ_i=3c+O(n^-1/3), suitable fixed cutoff constant >3c, interchange allowance 3m, in the same pairwise-balanced weighted/uniform models. The original B4 headline is c=4.

## 7. Reproducible native controls

replay.js independently enumerates assignments of t endpoint positions to N=2..5 vertices, t≤8 (default), obtains exact occupancy histogram atom counts and verifies each against integer formula N! t! / [∏ h_j! ∏ (j!)^{h_j}], summing N^t exactly. Convolves pairs of such independent distributions and checks exact maximum atom bound vs either marginal. Default 36 stocks, 586,014 allocations, 108 convolution cases; small 28 stocks and70 pairs. Separately actual independent labeled slots under both laws, conditional hidden class label/endpoint totals, degree histograms at n up to200k, signs of exact typical-cutoff formula and interval control. Default 18 true stocks, maximum observed degree36, typical λ range11.94068…12.05303; deterministic conservative cutoff based on j log(j/(13e))≥3log n always≥56. Also numerically compute the exact finite positive-part sum via recurrence log μ_j, and Lambert W formula for formal L=10,…,1e6 (not sample sizes n=e^L). At formal L=1e6, A≈3.2247823520×10^10, Lambert expression≈3.2248684536×10^10, difference/L≈−.8610; loglog expansion slower. Numeric controls illustrate scale; proof is analytic exact, not fitting data or estimating finite menu probability. 
