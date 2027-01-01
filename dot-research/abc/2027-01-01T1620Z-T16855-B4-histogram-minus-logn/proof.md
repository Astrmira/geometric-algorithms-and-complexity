# B4: the −log n normalization correction to histogram-menu information

**Status: PROVED** for both original m=4n fixed-count shape targets (null uniform and weighted p=13/25). Sharpening previous additive O(log n) Lambert W packet:
 for any fixed 0<δ<1, log S_δ(n)=A_n−log n+o(log n),
 A_n=(1/2)Σ_{j≥0} log⁺(n e^−12 12^j/j!).
There exists a common menu covering 1−o(1) of both targets with this same precision. This resolves the coefficient of the log n additive correction relative to the exact positive-part Poisson sum, not relative to a Lambert approximation whose remainder already O(log n). Ordinary histogram/exchange model with unrestricted computation; not solution preserving, computational reduction, or any B2 statement.

The mechanism is concentration of the full Poisson histogram self-information at precision o(log n) under both actual laws, followed by the exact two-total occupancy normalization. For weighted class allocations we compare to a single uniform occupancy law using a hidden class-incidence count and hypergeometric anti-concentration. All arguments below independent of any numerical optimization.

## 1. Reference uniform occupancy distribution

Write L=ln n, λ=12 and μ_j=n e^−λ λ^j/j!. Let P_U denote histogram law of t=12n independent uniform endpoint draws on n vertices **allowing repeats within a slot**. This is only a reference allocation law. Under P_U, histogram H=(H_j) has law of independent Pois(μ_j) variables conditioned on ΣH_j=n and Σ jH_j=12n, as established in previous histogram packet `b4-histogram-menu-additive-log-lambert-law-proof.md` §2. Hence for any feasible integer histogram h (nonnegative, n counts, 12n total degree),
 P_U(h)=Q_P(h)/p_cond,  Q_P(h)=∏_j e^−μ_j μ_j^{h_j}/h_j!,
 p_cond=Pr(Pois(n)=n) Pr(Pois(12n)=12n).
The product over infinitely many j is well-defined: Σμ_j=n and only finitely many h_j>0. Stirling gives log p_cond=−L+O(1). Let I_P(h)=−log Q_P(h). We shall prove under both actual distinct-slot graph laws
            I_P(H)=A_n+o_P(L).                         (1)
Then on the same information-typical histograms, reference point self-information is A_n−L+o(L). This is a probabilistic typical-information result, not a max-atom bound (max atom is insufficient for the sharper correction).

## 2. Uniform degree histogram moments under tight class patterns

Uniform actual law arises from uniform reference draws conditioned each slot internally distinct; this has probability bounded below by constant. Weighted actual law given fixed truth and ordered per-slot class pattern consists of independently allocating endpoints within each corresponding class, then conditioning no internal repeat; as previous proof §1 this conditioning probability uniformly≥constant on typical class sizes.

Use a tighter high-probability window r_n=sqrt(log log n)→∞ (n large). Under true weighted plant, typical hidden high size H satisfies |H−pn|≤C√n r_n and high-position total T_H conditional on truth satisfies |T_H−12H|≤C√n r_n, with probability1−o(1). Prior Hoeffding gives first; conditional slot high count expectation is 3θ+O(|θ−p|+1/n) for θ=H/n (smooth finite-slot weights at p and limiting mean3p), so its aggregate mean differs from12H by O(√n r_n) on the label window; bounded independent slots Hoeffding with √n r_n deviation gives second. Low totals complementary. Conditional class sizes N_i are Θ(n), totals t_i=Θ(n), and λ_i=t_i/N_i=12+O(r_n/√n) uniformly. Null reference one class N=n,t=12n, λ fixed. We only need atypical probability o(1) here (unlike previous unconditional max-atom proof), because we prove an information-typical set and fixed-mass coverage.

In relaxed independent allocation of t_i draws to N_i vertices, one vertex load has binomial probability b_j^{(i)}, two distinct vertex loads both j have probability b_{jj}^{(i)}. For j≤J=O(L/log L), uniformly typical class,
 b_j = (t_i)_j/(j!N_i^j) (1−1/N_i)^(t_i−j),
 b_jj=(t_i)_(2j)/(j!² N_i^(2j)) (1−2/N_i)^(t_i−2j).
Compare to Poi(λ_i) mass (pi_j(λ_i)). Expanding finite products/log(1−a/N_i) for j=o(sqrt n) gives
 b_j/π_j(λ_i)=1+O((j+1)²/n),
 b_jj/b_j²=1+O((j+1)²/n).
All denominators positive for j≤J eventually. In the first ratio the falling-factorial log correction O(j²/t_i), exponential factors difference O((j+1)/N_i); in second falling-factorial terms O(j²/t_i), log(1−2/N_i) vs2log(1−1/N_i) times total O(1/n), additional j-terms O(j/n). Uniform constants because N_i,t_i=Θ(n). Also π_j(λ_i)/π_j(12)=1+O((j+1)r_n/√n) uniformly: log ratio exactly12−λ_i+j log(λ_i/12), tending0 uniformly. 

Let H_j sum of class histogram counts. Classes independent in relaxed allocations. Conditional on typical sizes/totals, binomial and pair formula gives mean
 |E H_j−μ_j| ≤ C μ_j[(j+1) r_n/√n+(j+1)²/n],
and variance
 Var H_j ≤ C[μ_j + μ_j² (j+1)²/n].
Indeed for each class expected count N_i b_j, variance N_i b_j(1−b_j)+N_i(N_i−1)(b_jj−b_j²), and sum of class means compared via ratios, N_i sum=n. The upper bound holds regardless of covariance sign. Therefore
 Σ_{j≤J, μ_j≥1} E[(H_j−μ_j)²/μ_j]
   ≤ C[J + (1/n)Σ μ_j (j+1)² + (r_n²/n)Σ μ_j (j+1)² + (1/n²)Σ μ_j (j+1)^4]
   = O(J+r_n²)=o(L),                                    (2)
using finite Poisson moments and r_n²=ln ln n. The first J term from individual variance; all means comparison errors included. This is expectation in relaxed independent allocations conditional typical full patterns; all constants uniform. Within-slot distinctness conditioning probability≥c only multiplies nonnegative expectation upper by 1/c; hence Markov applies uniformly under actual laws. No need to condition on rare exact histogram margins with probability1/n for moment concentration, avoiding that loss.

Take cutoff J as previous proof: smallest j≥ceil(13e) with j log(j/(13e))≥3L, so J=O(L/log L); on typical classes λ_i≤13 eventually, max load>J has relaxed probability≤n(e13/J)^J≤n^-2 by binomial tail and union; actual same up to constant. All μ>1 terms contained below J for large n. For μ_j<1 and j≤J, same mean and variance bounds imply E H_j≤C μ_j and E H_j²≤C(μ_j+μ_j²) (since (j+1)²/n=o(1)), again robust to constant conditioning.

## 3. From moments to Poisson self-information

For any integer h≥0 and μ≥1, Stirling upper ln h!≤h ln h−h+0.5ln(h+1)+C (including h=0 convention), plus log x≤x−1, gives
 0.5 log μ−C' ≤ −log Pois_μ(h) ≤ 0.5 log μ+C'+C'(h−μ)²/μ .
Lower is the universal maximum Poisson atom bound; upper because generalized divergence μ−h+h ln(h/μ)≤(h−μ)²/μ and ln(h+1)≤ln μ+(h+1−μ)/μ, with remaining term bounded by constant+(h−μ)²/μ for μ≥1. Thus sum over μ≥1 differs upward from A_n by at most O(J) plus O(Σ (h−μ)²/μ), and downward by at most O(J). By (2) this is o_P(L).

For μ<1, self-information nonnegative and ≤ μ + h log(1/μ)+h² (log h!≤h², h=0 allowed). Tail of the fixed Poisson mean sequence after its largest μ≥1 index is decreasing with successive ratios λ/(j+1)≤1/2 eventually. Hence Σ_{μ<1} μ=O(1), Σ μ²=O(1), Σ μ log(1/μ)=O(1) (last by x log1/x≤C sqrt x for x≤1 and geometric sqrt tail). Together with tail H_j moments for j≤J, expected self-information there bounded O(1) under typical patterns and constant conditioning. Beyond J, H_j=0 w.h.p., so self-information equals tiny deterministic Σ_{j>J}μ_j on that event. Therefore additional tail contribution o_P(L). This proves (1) under actual uniform, actual weighted, and also relaxed uniform reference. Actual weighted graphs need not have exactly the reference histogram law; only self-information in reference product distribution concentrates, by genuine occupancy moments.

Also H_0,H_1≥a0 n w.h.p. for some a0>0, either from the same moments on j=0,1 or empirical Poi12 degree law. In particular degree-zero and degree-one populations are both positive fractions, albeit small. This will permit a uniform histogram likelihood comparison for prescribed hidden class totals.

## 4. Weighted relaxed histogram point-law comparison on the typical set

Consider reference uniform occupancy (all 12n endpoint IDs allowed repeated). Fix an H-subset of original vertices as high class, 0<H<n. Let T_H count total endpoint draws falling in this class. Under reference T_H~Bin(12n,H/n). Conditional on any complete high/low position pattern with T_H=t_H, allocations into each class independent uniform; histogram law depends only on H,t_H, not on position pattern. Thus relaxed histogram law in weighted model conditional on its own fixed truth and class pattern equals P_U(h | T_H=t_H), which can be written
 P_U(h | T_H=t_H)=P_U(h) Pr_U(T_H=t_H | histogram=h)/Pr_U(T_H=t_H).      (3)
Even though weighted pattern law differs, equation concerns only endpoint identity allocations conditional on its pattern. The comparison uses actual labels only in proof, not detector/menu.

Given reference histogram h, by exchangeability the degree values on the fixed H-subset form a uniform sample without replacement from the multiset of n loads with histogram h. Thus T_H is its sum. On h_0,h_1≥a0 n and H/n bounded away0,1, its maximum integer atom is ≤C/√n. Proof: condition on which sampled vertices/entries of degree≥2 (and their degree sum). Remaining sample uniformly chosen from the h0+h1 entries of degrees0,1, of some size s. The unconditional s distribution is hypergeometric with mean (H/n)(h0+h1); with probability1−exp(−Ω(n)), s is bounded away from0 and h0+h1 by fixed positive fractions, by sampling-without-replacement concentration. Conditional such s and the sample among higher entries, the remaining sum is # degree1 entries drawn, hypergeometric(pop h0+h1, successes h1, draws s). Its maximum atom O(1/√n) uniformly: exact mass ratios imply mode within O(1) of s h1/(h0+h1), at which all four cell counts are Θ(n) given fractions; Stirling in ratio of two binomial counts to population binomial gives O(1/√(h0+h1)) (standard entropy exponent≤0). Sum per conditioned high-degree sample, plus exponentially small exceptional s. This works even if high-degree parts of h are irregular; only the two linear populations matter. It does not assert normal approximation or equality of class-pattern law.

On tight typical H,t_H window §2, denominator in (3) ≥c n^−1/2 exp(−C r_n²) by binomial local Stirling: both success and failure counts Θ(n), quadratic upper KL deviation for |t_H−12H|=O(√n r_n). Thus reference conditional law on good h bounded pointwise by exp(O(r_n²)) P_U(h), with r_n²=ln ln n=o(L). Actual within-slot distinctness conditioning costs bounded constant. Consequently for any specified typical weighted class pattern and truth, and good h, 
        P_actual_weighted(h | pattern,truth) ≤ exp(o(L)) P_U(h)       (4)
uniformly. The o(L) deterministic and uniform on this typical window. Null actual likewise bounded by constant × P_U(h). We do not need a matching *lower* likelihood ratio; typical-information concentration independently supplies cover support. Nor do we transfer o(1) exceptional sets from null merely multiplying by exp(o L), which would not generally suffice.

## 5. Refined optimal menu

By (1) and abundance of degree0/1, choose deterministic ε_n→0 such that the same histogram set
 G_n={h with feasible totals, h0,h1≥a0 n, |I_P(h)−A_n|≤ε_n L}
has probability1−o(1) under both actual laws. This is deterministic data-independent set. For every h∈G_n, exact normalization yields
 exp(−A_n+L−ε_n L−O(1)) ≤ P_U(h) ≤ exp(−A_n+L+ε_n L+O(1)).
Since Σ P_U(h)=1, |G_n| ≤ exp(A_n−L+o(L)); choose one realizing shape per actual-attainable histogram in G_n (both laws only use attainable ones). Existing RAT same histogram reachability ≤12n swap budget gives TV o(1) to either, same menu. This proves refined upper.

Conversely any menu hist set Γ of S distinct histograms covering ≥1−δ target mass has at least 1−δ−o(1) mass in G_n and in the tight class pattern event (weighted; null no such pattern needed). For every such weighted pattern, (4) and reference atom upper bound imply its conditional mass on Γ∩G_n ≤S exp(−A_n+L+o(L)); same null via constant bound. Integrate over patterns. Thus S≥(1−δ−o(1))exp(A_n−L−o(L)), log S≥A_n−L−o(L) for fixed δ, also δ=o(1). This is a fixed-mass menu lower, not claiming unconditional largest single histogram atom exact at this precision. Combining proves statement. 
Previous Lambert W approximation captures A_n up to O(L), so this −L term is an exact correction relative to the *explicit Poisson sum*, not necessarily that particular W expression alone. An even more refined next-order expansion of A_n itself (or of fluctuations at scale sqrt J) remains separate. 
Combined with previous cycle-rank/forest-fragment theorem, for any fixed small positive swap-rate slack above 7+κ, menu fragmentation exp(O(L)) generally uses an extra O(L) coefficient, so this exact −L correction is not asserted jointly with that swap bound. Previous simultaneous second-order larger scale remains valid. 

## 6. Controls

replay.js verifies the exact class-incidence change-of-measure identity at small stocks by enumerating all endpoint arrays (allowing repeats), then enumerating uniform H-subsets of actual degree multisets and comparing exact BigInt joint counts. It checks `joint_count(hist,T_H=t) * binom(N,H) = hist_count * (# H-subsets of that histogram with sum t)` and binomial count incidence law. Also independently verifies exact hypergeometric mode location and largest atom via BigInt binomials at finite population, and prints actual fixed-slot sampled histograms' Poisson self-information/conditioning correction for both targets. These are actual controls of finite identities/mode, not numerical proof of asymptotic self-information concentration. In finite n up to200k, positive correction (I_P−A_n)/L can still be several units because many degree bins compared to log n and very slow asymptotic regime; reported honestly. Mathematical proof controls expectation O(J+lnln n)=o(L), not small finite-n correction.

Default exact class-allocation cases70, 462,964 endpoint arrays across cases, 2,215 verified histogram/class-sum identity rows; 45 hypergeometric mode checks, max sampled √N·atom2.29893 (finite control only). Eighteen original fixed-slot degree histograms; finite (I_P−A_n)/L range3.2367…4.8158, explicitly not evidence of finite vanishing. Small18 hypergeom and 50 class cases/780 exact rows. 
